/* Drzwi standardowe i opaska w planie (uzytkownik 2026-12-13: „trzeba patrzeć na standardy drzwi … 60 70 80 90 100 … ościeżnica …
   opaska … samo skrzydło”; odpowiedzi: skrzydlo = nominal + 44 mm z mozliwoscia zmiany, opaska domyslnie 60 mm, zmiana przy otworze):
   - wybor rozmiaru „80” wpisuje skrzydlo 844 mm, podpowiedz pokazuje typowy otwor w murze 900–920 × 2060–2080 mm,
     otwor 800 mm — ostrzezenie „inny niż typowy”; wpisana inna szerokosc skrzydla wraca rozmiar na „inne”;
   - szafka 20 mm od otworu (bez odstepu na opaske 60 mm) — czerwone „wchodzi na opaskę … o 40 mm … odsuń szafkę o 40 mm”,
     z dopiskiem „domyślna”; opaska 0 — bez komunikatu; opaska 80 — „o 60 mm”, bez dopisku;
   - gorna szafka obok drzwi, dol 20 mm nad otworem: naroznik opaski nad otworem — „podnieś szafkę o 40 mm”;
   - zapis: `skrzydlo.rozmiar` 80, `opaska` tylko gdy wpisana; lista „drzwi „80”, skrzydło 844 mm …”, „opaska 60 mm (domyślna)”. */
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

// dolna szafka 600 mm od lewego konca sciany 1 (0–600 mm), drzwi od 620 mm — 20 mm odstepu
const P = { name: 'Drzwi i opaska', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }],
  runs: [{ id: 'A', name: 'Ściana A', roomId: 'p1', wallW: null, gap: 0, mountY: 0, worktop: false, corner: null }],
  items: [{ offset: 0, runId: 'A', roomId: 'p1', cab: { name: 'Dolna', W: 600, H: 720, D: 560 } }] };

const ctx = await b.newContext({ viewport: { width: 1360, height: 1000 } });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, P);
await page.goto(URL, { waitUntil: 'networkidle' });
await page.getByText('Zapisz do pliku').first().waitFor();
await page.waitForTimeout(600);
const btn = (n) => page.getByRole('button', { name: n, exact: true });
const dlg = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
const uw = async () => (await dlg.locator('[aria-live="polite"] p').allInnerTexts()).join(' / ');
await btn('Plan pomieszczenia').click();
await btn('Prostokąt 4 × 3 m').click();
await dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });
await dlg.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption('A');
await dlg.getByLabel('Odsunięcie ciągu (mm)').fill('0');
await btn('Przypnij do wybranej ściany').click();
await dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });

const usun = async () => { while (await dlg.getByRole('button', { name: 'Usuń', exact: true }).count()) await dlg.getByRole('button', { name: 'Usuń', exact: true }).first().click(); };
const pole = (n) => dlg.getByLabel(n, { exact: true });
const OPASKA = 'Opaska (mm), puste = 60';
const drzwi = async ({ at = '620', w = '900', opaska = '', rozmiar = '', zawiasy = 'lewe' } = {}) => {
  await dlg.getByLabel('Typ otworu').selectOption('przejście');
  await dlg.getByLabel('Mierz poziomo od').selectOption('left');
  await dlg.getByLabel('Od lewej krawędzi (mm)').fill(at);
  await dlg.getByLabel('Szerokość otworu (mm)').fill(w);
  await dlg.getByLabel('Wysokość otworu (mm)').fill('2070');
  await dlg.locator('[data-el="plan-skrzydlo-zawiasy"]').selectOption(zawiasy);
  if (zawiasy) { await dlg.locator('[data-el="plan-skrzydlo-kierunek"]').selectOption('na-zewnatrz'); await dlg.locator('[data-el="plan-drzwi-rozmiar"]').selectOption(rozmiar); }
  await pole(OPASKA).fill(opaska);
};

console.log('\n== rozmiar „80”: skrzydło 844, typowy otwór w murze ==');
await drzwi({ rozmiar: '80', w: '800' });
ok('„80” wpisuje skrzydło 844 mm', (await pole('Szerokość skrzydła (mm)').inputValue()) === '844');
let t = await dlg.locator('[data-el="plan-drzwi-podpowiedz"]').innerText();
ok('podpowiedź: otwór w murze zwykle 900–920 × 2060–2080 mm', /Drzwi „80”: otwór w murze zwykle 900–920 × 2060–2080 mm\./.test(t), t);
ok('otwór 800 mm — „inny niż typowy dla „80””', /Wpisany otwór 800 mm — inny niż typowy dla „80”; sprawdź wymiar\./.test(await dlg.locator('[data-el="plan-drzwi-otwor-inny"]').innerText().catch(() => '')));
await dlg.getByLabel('Szerokość otworu (mm)').fill('910');
ok('otwór 910 mm — bez ostrzeżenia', (await dlg.locator('[data-el="plan-drzwi-otwor-inny"]').count()) === 0);
await pole('Szerokość skrzydła (mm)').fill('800');
ok('wpisane inne skrzydło (800) — rozmiar wraca na „inne”', (await dlg.locator('[data-el="plan-drzwi-rozmiar"]').inputValue()) === '');
await dlg.locator('[data-el="plan-drzwi-rozmiar"]').selectOption('80');
await dlg.getByLabel('Szerokość otworu (mm)').fill('900');
await btn('Dodaj otwór').click();
ok('na liście: drzwi „80”, skrzydło 844 mm', /drzwi „80”, skrzydło 844 mm, zawiasy z lewej, na zewnątrz/.test(await dlg.locator('[data-el="plan-otwor-skrzydlo"]').first().innerText().catch(() => '')));
ok('na liście: opaska 60 mm (domyślna)', /opaska 60 mm \(domyślna\)/.test(await dlg.locator('[data-el="plan-otwor-opaska"]').first().innerText().catch(() => '')));

console.log('\n== opaska domyślna 60 mm: szafka 20 mm od otworu ==');
let u = await uw();
const OP = (mm, na, dom) => new RegExp(`Kolizja fizyczna: Ściana 1: szafka „Dolna” \\(Ściana A, 0–720 mm\\) wchodzi na opaskę drzwi \\(${mm} mm${dom ? ', domyślna — zmień przy otworze' : ''}\\) o ${na} mm — odsuń szafkę o ${na} mm od otworu albo przytnij opaskę\\.`);
ok('czerwone: wchodzi na opaskę (60 mm, domyślna) o 40 mm — odsuń o 40 mm', OP(60, 40, true).test(u), u);
ok('komunikat na czerwono', await dlg.locator('[aria-live="polite"] p', { hasText: 'opaskę drzwi' }).first()
  .evaluate((e) => /rgb\((1[5-9]\d|2\d\d), ?\d{1,2}, ?\d{1,2}\)/.test(getComputedStyle(e).color) || /red|rose/.test(e.className)).catch(() => false));

console.log('\n== opaska 0 i 80 ==');
await dlg.getByRole('button', { name: 'Edytuj', exact: true }).first().click();
ok('edycja wczytuje rozmiar 80 i skrzydło 844', (await dlg.locator('[data-el="plan-drzwi-rozmiar"]').inputValue()) === '80' && (await pole('Szerokość skrzydła (mm)').inputValue()) === '844');
await pole(OPASKA).fill('0');
await btn('Zaktualizuj otwór').click();
u = await uw();
ok('opaska 0 — bez komunikatu o opasce', !/opaskę drzwi/.test(u), u);
ok('lista: opaska 0 mm (bez dopisku)', /opaska 0 mm$/.test((await dlg.locator('[data-el="plan-otwor-opaska"]').first().innerText().catch(() => '')).trim()));
await dlg.getByRole('button', { name: 'Edytuj', exact: true }).first().click();
ok('edycja wczytuje opaskę 0', (await pole(OPASKA).inputValue()) === '0');
await pole(OPASKA).fill('80');
await btn('Zaktualizuj otwór').click();
u = await uw();
ok('opaska 80 — o 60 mm, bez „domyślna”', OP(80, 60, false).test(u), u);
await dlg.getByRole('button', { name: 'Edytuj', exact: true }).first().click();
await pole(OPASKA).fill('300');
await btn('Zaktualizuj otwór').click();
ok('opaska 300 — komunikat „Opaska: od 0 do 200 mm”', /Opaska: od 0 do 200 mm \(0 — bez opaski\)\./.test(await dlg.innerText()));
await btn('Anuluj edycję otworu').click().catch(() => {});

console.log('\n== szafka 60 mm od otworu — bez kolizji z opaską ==');
await usun();
await drzwi({ at: '660', w: '900', zawiasy: '' });
await btn('Dodaj otwór').click();
u = await uw();
ok('odstęp 60 mm = opaska — bez komunikatu', !/opaskę drzwi/.test(u), u);

console.log('\n== zapis ==');
await usun();
await drzwi({ rozmiar: '80', w: '900', opaska: '80', at: '1000' });
await btn('Dodaj otwór').click();
await btn('Zapisz plan').click();
await page.waitForFunction(() => (JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan?.openings || []).length === 1, null, { timeout: 5000 }).catch(() => {});
const plan = await page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan);
const o = plan && plan.openings[0];
ok('w zapisie: skrzydlo z rozmiarem 80, w 844, opaska 80', !!o && o.skrzydlo?.rozmiar === 80 && o.skrzydlo?.w === 844 && o.opaska === 80, JSON.stringify(o));
ok('bez błędów JS', !errors.length, errors.join(' / '));
await ctx.close();

console.log('\n== górna szafka nad drzwiami: pas opaski nad otworem ==');
{
  // drzwi 620–1520 × 2000 mm; gorna szafka 0–600 mm (obok drzwi) podniesiona tak, ze jej dol jest 20 mm nad otworem (opaska 60 → 40 mm za nisko)
  const G = { name: 'Opaska nad drzwiami', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia', plan: { v: 1, closed: true,
    points: [[0, 0, 'a'], [4000, 0, 'b'], [4000, 3000, 'c'], [0, 3000, 'd']].map(([x, y, id]) => ({ id, x, y, h: 2600 })), fixtures: [],
    openings: [{ id: 'dz', wallId: 'a', kind: 'przejście', at: 620, w: 900, z: 0, h: 2000 }], mounts: [{ runId: 'R', wallId: 'a', at: 0, reverse: false }] } }],
    runs: [{ id: 'R', roomId: 'p1', name: 'Dolny', wallW: 4000, ceiling: 2600, worktop: false },
      { id: 'G', roomId: 'p1', tier: 'gorny', wall: 'R', name: 'Górny', wallW: 4000, clearance: 550, worktop: false }],
    items: [{ roomId: 'p1', runId: 'R', cab: { name: 'Dolna', W: 600, H: 720, D: 560, legs: { on: true, height: 100 }, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null }] }] } },
      { roomId: 'p1', runId: 'G', cab: { name: 'Górna nad drzwiami', W: 600, H: 520, D: 350, dolGorny: 650, legs: { on: false }, plinth: { on: false }, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null }] }] } }] };
  const c2 = await b.newContext({ viewport: { width: 1360, height: 1000 } });
  const p2 = await c2.newPage(); const e2 = []; p2.on('pageerror', (e) => e2.push(e.message));
  await p2.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, G);
  await p2.goto(URL, { waitUntil: 'networkidle' });
  await p2.getByText('Zapisz do pliku').first().waitFor();
  await p2.waitForTimeout(500);
  await p2.getByRole('button', { name: 'Plan pomieszczenia', exact: true }).click();
  const d2 = p2.getByRole('dialog', { name: 'Plan pomieszczenia' }); await d2.waitFor(); await p2.waitForTimeout(400);
  const u2 = (await d2.locator('[aria-live="polite"] p').allInnerTexts()).join(' / ');
  ok('górna szafka obok drzwi, dół 20 mm nad otworem: „podnieś szafkę o 40 mm albo przytnij opaskę”',
    /Kolizja fizyczna: Ściana 1: szafka górna „Górna nad drzwiami” \(Dolny, 2020–2540 mm\) wchodzi na opaskę drzwi \(60 mm, domyślna — zmień przy otworze\) o 40 mm — podnieś szafkę o 40 mm albo przytnij opaskę\./.test(u2), u2);
  ok('dolna obok drzwi: „odsuń o 40 mm”', /szafka „Dolna” \(Dolny, 0–820 mm\) wchodzi na opaskę drzwi \(60 mm, domyślna — zmień przy otworze\) o 40 mm — odsuń szafkę o 40 mm od otworu/.test(u2), u2);
  ok('bez błędów JS', !e2.length, e2.join(' / '));
  await c2.close();
}

await b.close();
console.log(bledy ? `\n${bledy} BŁĘDÓW` : '\nWszystko OK');
process.exit(bledy ? 1 : 0);
