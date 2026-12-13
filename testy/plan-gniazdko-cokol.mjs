/* Gniazdko pod szafka dolna — strefa nozek i cokolu (uzytkownik 2026-12-13, decyzja „uwaga o dostępie”):
   - punkt pod dnem, za cokolem, nie siega nozki ani cokolu → zolta uwaga „dostęp po zdjęciu cokołu” (nie „Kolizja fizyczna”);
   - punkt siegajacy nozki albo plaszczyzny cokolu → czerwona „Kolizja fizyczna” (nozka / cokol ciagu);
   - nozki bez cokolu → uwaga „pod szafką (bez cokołu) — sprawdź dostęp”;
   - cokol w obrysie (boki do podlogi) → punkt na boku i glebiej niz tyl korpusu to kolizja z bokiem;
   - punkt czesciowo pod dnem i czesciowo w korpusie → dalej kontrola korpusu (dno). */
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

const dolna = (plinth, legs) => ({ name: 'Dolna', W: 600, H: 720, D: 560, plinth, legs,
  levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] });
const projekt = (cab) => ({ name: 'Gniazdka pod szafką', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }],
  runs: [{ id: 'A', name: 'Ściana A', roomId: 'p1', wallW: null, gap: 0, mountY: 0, worktop: false, corner: null }],
  items: [{ offset: 0, runId: 'A', roomId: 'p1', cab }] });
const NOZKI = { on: true, height: 100, color: '#3f3f46', shape: 'box' };

const otworz = async (P) => {
  const ctx = await b.newContext({ viewport: { width: 1360, height: 1000 } });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, P);
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.getByText('Zapisz do pliku').first().waitFor();
  await page.waitForTimeout(600);
  const btn = (n) => page.getByRole('button', { name: n, exact: true });
  const dlg = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
  return { page, ctx, errors, btn, dlg, uw: async () => (await dlg.locator('[aria-live="polite"] p').allInnerTexts()).join(' / ') };
};
const gniazdko = async (o, [os, z, d, opis]) => {
  await o.dlg.getByLabel('Rodzaj elementu').selectOption('socket');
  await o.dlg.getByLabel('Oś punktu od wybranej krawędzi (mm)').fill(String(os));
  await o.dlg.getByLabel('Oś punktu nad gotową podłogą (mm)').fill(String(z));
  await o.dlg.getByLabel('Wysunięcie ze ściany (mm)').fill(String(d));
  await o.dlg.getByLabel('Opis punktu').fill(opis);
  await o.btn('Dodaj element').click();
};
const plan = async (o, gn, odsun = 0) => {
  await o.btn('Plan pomieszczenia').click();
  await o.btn('Prostokąt 4 × 3 m').click();
  await o.dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });
  await o.dlg.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption('A');
  await o.dlg.getByLabel('Odsunięcie ciągu (mm)').fill(String(odsun));
  await o.btn('Przypnij do wybranej ściany').click();
  for (const g of gn) await gniazdko(o, g);
};

console.log('\n== nóżki 100 + cokół ciągu: za cokołem / w nóżkę / w cokół ==');
{
  const o = await otworz(projekt(dolna({ on: true, height: 100, mode: 'under', setback: 0 }, NOZKI)));
  // nozki: x 40–80 i 520–560 od lewej, tylny rzad 40 mm od tylu korpusu; cokol ciagu przy licu
  await plan(o, [[300, 50, 40, 'srodek'], [60, 50, 120, 'noga'], [300, 50, 600, 'gleboko']]);
  const u = await o.uw();
  ok('punkt pod dnem, między nóżkami, za cokołem — uwaga „dostęp po zdjęciu cokołu”',
    /Gniazdko · srodek: pod „Dolna” \(Ściana A\), za cokołem — dostęp po zdjęciu cokołu\./.test(u) && !/Kolizja fizyczna: Gniazdko · srodek/.test(u), u);
  ok('punkt sięga tylnej nóżki — „Kolizja fizyczna … wchodzi w nóżkę”',
    /Kolizja fizyczna: Gniazdko · noga \(120 mm od ściany\) wchodzi w nóżkę „Dolna” \(Ściana A\) — tył nóżki \d+ mm od ściany\./.test(u), u);
  ok('punkt sięga płaszczyzny cokołu — „Kolizja fizyczna … wchodzi w cokół ciągu”',
    /Kolizja fizyczna: Gniazdko · gleboko \(600 mm od ściany\) wchodzi w cokół ciągu pod „Dolna” \(Ściana A\) — tył cokołu \d+ mm od ściany\./.test(u), u);
  ok('pod szafką bez starego „wchodzi w obrys”', !/wchodzi w obrys/.test(u), u);
  ok('czerwone: dwie kolizje (nóżka, cokół), uwaga o dostępie żółta', (await o.dlg.locator('[data-el="plan-kolizja-fizyczna"]').count()) === 2);
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

console.log('\n== same nóżki bez cokołu; punkt częściowo w korpusie ==');
{
  const o = await otworz(projekt(dolna({ on: false, height: 100, mode: 'under', setback: 0 }, NOZKI)));
  await plan(o, [[300, 50, 40, 'nozki'], [300, 100, 40, 'dno']]);
  const u = await o.uw();
  ok('nóżki bez cokołu — „pod szafką (bez cokołu) — sprawdź dostęp”', /Gniazdko · nozki: pod „Dolna” \(Ściana A\) \(bez cokołu\) — sprawdź dostęp\./.test(u), u);
  ok('punkt 60–140 mm: część w korpusie — kontrola korpusu (plecy / dno), nie uwaga o cokole',
    !/Gniazdko · dno: pod/.test(u) && /Gniazdko · dno/.test(u), u);
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

console.log('\n== cokół w obrysie: plecy do podłogi, otwór; bez pleców — boki do podłogi ==');
{
  const o = await otworz(projekt(dolna({ on: true, height: 100, mode: 'inbody', setback: 0 }, { ...NOZKI, on: false })));
  await plan(o, [[300, 50, 40, 'srodek']]);
  let u = await o.uw();
  ok('cokół w obrysie: plecy schodzą do podłogi — najpierw „Kolizja z plecami: potrzebny otwór”',
    /Kolizja z plecami: potrzebny otwór — Gniazdko · srodek \(40 mm od ściany\)/.test(u) && !/Gniazdko · srodek: pod/.test(u), u);
  await o.dlg.locator('[data-el="plan-dodaj-otwor"]').click();
  u = await o.uw();
  ok('po otworze w plecach: punkt za cokołem w obrysie — „dostęp po zdjęciu cokołu” (nie „dno”)',
    /Gniazdko · srodek: pod „Dolna” \(Ściana A\), za cokołem — dostęp po zdjęciu cokołu\./.test(u) && !/Kolizja/.test(u), u);
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}
{
  const o = await otworz(projekt({ ...dolna({ on: true, height: 100, mode: 'inbody', setback: 0 }, { ...NOZKI, on: false }), back: 'none' }));
  // ciag odsuniety 300 od lewej: lewy bok 300–318; punkt os 310 (270–350) zahacza bok
  await plan(o, [[310, 50, 40, 'bok'], [600, 50, 40, 'srodek']], 300);
  const u = await o.uw();
  ok('bez pleców: punkt na boku stojącym na podłodze — „Kolizja fizyczna … wchodzi w bok”',
    /Kolizja fizyczna: Gniazdko · bok \(40 mm od ściany\) wchodzi w bok „Dolna” \(Ściana A\) — przy cokole w obrysie boki stoją na podłodze\./.test(u), u);
  ok('bez pleców: między bokami, za cokołem w obrysie — uwaga „dostęp po zdjęciu cokołu”',
    /Gniazdko · srodek: pod „Dolna” \(Ściana A\), za cokołem — dostęp po zdjęciu cokołu\./.test(u), u);
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

await b.close();
console.log(bledy ? `\n${bledy} BŁĘDÓW` : '\nWszystko OK');
process.exit(bledy ? 1 : 0);
