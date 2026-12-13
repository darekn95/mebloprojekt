/* Plan a cokol lokalny szafki (GPT #56, `cab.plinth.local`): szafka z wlasnym ustawieniem cokolu w ciagu ze wspolnym cokolem.
   - elewacja planu rysuje strefe pod szafka lokalna (nie jest „cokolem ciagu”);
   - gniazdko pod szafka bez cokolu lokalnie — „pod szafką (bez cokołu)”, pod sasiadem ze wspolnym cokolem — „za cokołem”. */
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });
const PL = { on: true, height: 100, mode: 'under', setback: 0 }, NOZKI = { on: true, height: 100, color: '#3f3f46', shape: 'box' };
const cab = (name, plinth) => ({ name, W: 600, H: 720, D: 560, plinth, legs: NOZKI, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] });
const P = { name: 'Cokół lokalny', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }],
  runs: [{ id: 'A', name: 'Ściana A', roomId: 'p1', wallW: null, gap: 0, mountY: 0, worktop: false, corner: null, plinth: PL }],
  items: [{ runId: 'A', roomId: 'p1', cab: cab('Lewa', PL) }, { runId: 'A', roomId: 'p1', cab: cab('Środek', { ...PL, on: false, local: true }) },
    { runId: 'A', roomId: 'p1', cab: cab('Prawa', PL) }] };
const ctx = await b.newContext({ viewport: { width: 1360, height: 1000 } });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, P);
await page.goto(URL, { waitUntil: 'networkidle' });
await page.getByText('Zapisz do pliku').first().waitFor();
const btn = (n) => page.getByRole('button', { name: n, exact: true });
const dlg = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
await btn('Plan pomieszczenia').click();
await btn('Prostokąt 4 × 3 m').click();
await dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });
await dlg.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption('A');
await dlg.getByLabel('Odsunięcie ciągu (mm)').fill('0');
await btn('Przypnij do wybranej ściany').click();
for (const [os, opis] of [[300, 'lewa'], [900, 'srodek']]) {
  await dlg.getByLabel('Rodzaj elementu').selectOption('socket');
  await dlg.getByLabel('Oś punktu od wybranej krawędzi (mm)').fill(String(os));
  await dlg.getByLabel('Oś punktu nad gotową podłogą (mm)').fill('50');
  await dlg.getByLabel('Wysunięcie ze ściany (mm)').fill('40');
  await dlg.getByLabel('Opis punktu').fill(opis);
  await btn('Dodaj element').click();
}
const u = (await dlg.locator('[aria-live="polite"] p').allInnerTexts()).join(' / ');
ok('pod sąsiadem ze wspólnym cokołem — „za cokołem — dostęp po zdjęciu cokołu”', /Gniazdko · lewa: pod „Lewa” \(Ściana A\), za cokołem — dostęp po zdjęciu cokołu\./.test(u), u);
ok('pod szafką z lokalnym „bez cokołu” — „pod szafką (bez cokołu)”', /Gniazdko · srodek: pod „Środek” \(Ściana A\) \(bez cokołu\) — sprawdź dostęp\./.test(u), u);
// elewacja: strefa pod szafka lokalna rysowana osobno (szary prostokat od korpusu do podlogi)
const strefy = await dlg.locator('svg rect[fill="#cbd5e1"]').count();
ok('elewacja planu: osobna strefa pod szafką z lokalnym cokołem (1)', strefy === 1, String(strefy));
ok('bez błędów JS', !errors.length, errors.join(' / '));
await b.close();
console.log(bledy ? `\n${bledy} BŁĘDÓW` : '\nWszystko OK');
process.exit(bledy ? 1 : 0);
