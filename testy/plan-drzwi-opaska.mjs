/* Typy i wymiary drzwi oraz opaska w planie (uzytkownik 2026-12-13 / 14, `DECYZJE.md`: „Nie można mieszać drzwi przylgowych
   z bezprzylgowymi”, „Powinno być ostrzeżenie”, opaska domyslnie 60 mm, opaski mozna wylaczyc):
   - przylgowe / bezprzylgowe „60”–„100”: szerokosci startowe skrzydlo / otwor / obrys (645/680/750 i 635/695/755 dla „60”, +100 mm
     na rozmiar), „Przywróć szerokości startowe”;
   - reczne wymiary maja pierwszenstwo: 720 mm w otworze „60” w tolerancji, w skrzydle — podpowiedz „70”, „Popraw wymiar” wraca do pola,
     „Zmień rozmiar na …” nie nadpisuje wpisanych liczb; skrzydlo szersze od otworu / obrysu — czerwone, nie zapisuje sie;
   - obrys z opaskami: zasieg opaski z boku = (obrys − otwor) / 2 (950 / 880 → 35 mm: szafka 20 mm od otworu — kolizja 15 mm);
   - opaska domyslna 60 (o 40 mm), wylaczona (bez komunikatu, „bez opasek”), 80 (o 60 mm), 300 — blad pola; odstep 60 — bez uwagi;
   - gorna szafka obok drzwi, dol 20 mm nad otworem — „podnieś szafkę o 40 mm”;
   - zapis: `skrzydlo.typ`, `rozmiar`, reczne skrzydlo, `obrysW`, `opaska`. */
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

console.log('\n== presety dwóch typów oraz ręczne pomiary ==');
await drzwi({ rozmiar: '80', w: '800' });
const typ = dlg.locator('[data-el="plan-drzwi-typ"]');
const rozmiar = dlg.locator('[data-el="plan-drzwi-rozmiar"]');
const skrzydlo = pole('Szerokość skrzydła (mm)');
const otwor = pole('Szerokość otworu (mm)');
const obrys = pole('Szerokość obrysu z opaskami (mm)');
const ostrz = (pole) => dlg.locator('[data-el="'+pole+'"]');
for (const [t, values] of [['przylgowe',[645,680,750]],['bezprzylgowe',[635,695,755]]]) {
  await typ.selectOption(t);
  for (const n of [60,70,80,90,100]) {
    await rozmiar.selectOption(String(n));
    await btn('Przywróć szerokości startowe').click();
    const actual = await Promise.all([skrzydlo,otwor,obrys].map(q=>q.inputValue()));
    ok(t+' „'+n+'”: wszystkie trzy szerokości', values.every((v,i)=>actual[i]===String(v+(n-60)*10)), actual.join('/'));
  }
}
await typ.selectOption('przylgowe');
await rozmiar.selectOption('60');
await btn('Przywróć szerokości startowe').click();
await otwor.fill('720');
ok('720 mm w otworze „60” mieści się w tolerancji', (await ostrz('plan-drzwi-otwor-inny').count())===0);
await skrzydlo.fill('720');
ok('720 mm w skrzydle „60” podpowiada 70', /„70”/.test(await ostrz('plan-drzwi-skrzydlo-inne').innerText()));
await ostrz('plan-drzwi-skrzydlo-inne').getByRole('button',{name:'Popraw wymiar'}).click();
ok('Popraw wymiar wraca do pola skrzydła', await skrzydlo.evaluate(e=>document.activeElement===e));
await ostrz('plan-drzwi-skrzydlo-inne').getByRole('button',{name:'Zmień rozmiar na 70'}).click();
ok('przycisk podpowiedzi zmienia kategorię na 70', (await rozmiar.inputValue())==='70');
ok('zmiana kategorii nie nadpisuje ręcznego skrzydła i otworu', (await skrzydlo.inputValue())==='720'&&(await otwor.inputValue())==='720');
await skrzydlo.fill('850');
ok('850 mm w skrzydle „70” podpowiada 80', /„80”/.test(await ostrz('plan-drzwi-skrzydlo-inne').innerText()));
await ostrz('plan-drzwi-skrzydlo-inne').getByRole('button',{name:'Zmień rozmiar na 80'}).click();
ok('850 mm pozostaje po zmianie kategorii na 80', (await skrzydlo.inputValue())==='850'&&(await rozmiar.inputValue())==='80');
await btn('Przywróć szerokości startowe').click();
await otwor.fill('800');
ok('otwór 800 mm dla „80” podpowiada „70”', /„70”/.test(await ostrz('plan-drzwi-otwor-inny').innerText()));
await obrys.fill('830');
const wymiary = dlg.locator('[data-el="plan-drzwi-skrzydlo-kolizja-wymiarow"]');
ok('na żywo: skrzydło 845 szersze od otworu 800 i obrysu 830', /800 mm.*830 mm/.test(await wymiary.innerText()));
await wymiary.getByRole('button',{name:'Popraw szerokość skrzydła'}).click();
ok('ostrzeżenie fizyczne kieruje do skrzydła', await skrzydlo.evaluate(e=>document.activeElement===e));
await obrys.fill('950');
await btn('Dodaj otwór').click();
ok('fizycznie szersze skrzydło nie zapisuje się', /nie szersze niż otwór/.test(await dlg.innerText()));
await otwor.fill('880');
await skrzydlo.fill('850');
ok('niewielka korekta skrzydła nie usuwa kategorii', (await rozmiar.inputValue())==='80'&&(await ostrz('plan-drzwi-skrzydlo-inne').count())===0);
await btn('Dodaj otwór').click();
ok('na liście: typ, rozmiar, ręczny wymiar', /drzwi „80”, przylgowe, skrzydło 850 mm/.test(await dlg.locator('[data-el="plan-otwor-skrzydlo"]').first().innerText().catch(()=>'')));
let u = await uw();
ok('obrys 950 i otwór 880: zasięg 35 mm, przy odstępie 20 kolizja 15 mm', /obrys 950 mm\) o 15 mm/.test(u), u);
await dlg.getByRole('button',{name:'Edytuj',exact:true}).first().click();
await obrys.fill('920');
await btn('Zaktualizuj otwór').click();
ok('obrys 920: styk na 20 mm nie zgłasza kolizji', !/opaskę drzwi/.test(await uw()));
await dlg.getByRole('button',{name:'Edytuj',exact:true}).first().click();
await obrys.fill('');
await btn('Zaktualizuj otwór').click();

console.log('\n== opaska domyślna 60 mm: szafka 20 mm od otworu ==');
u = await uw();
const OP = (mm, na, dom) => new RegExp(`Kolizja fizyczna: Ściana 1: szafka „Dolna” \\(Ściana A, 0–720 mm\\) wchodzi na opaskę drzwi \\(${mm} mm${dom ? ', domyślna — zmień przy otworze' : ''}\\) o ${na} mm — odsuń szafkę o ${na} mm od otworu albo przytnij opaskę\\.`);
ok('czerwone: wchodzi na opaskę (60 mm, domyślna) o 40 mm — odsuń o 40 mm', OP(60, 40, true).test(u), u);
ok('komunikat na czerwono', await dlg.locator('[aria-live="polite"] p', { hasText: 'opaskę drzwi' }).first()
  .evaluate((e) => /rgb\((1[5-9]\d|2\d\d), ?\d{1,2}, ?\d{1,2}\)/.test(getComputedStyle(e).color) || /red|rose/.test(e.className)).catch(() => false));

console.log('\n== opaska 0 i 80 ==');
await dlg.getByRole('button', { name: 'Edytuj', exact: true }).first().click();
ok('edycja wczytuje rozmiar 80 i skrzydło 850', (await dlg.locator('[data-el="plan-drzwi-rozmiar"]').inputValue()) === '80' && (await pole('Szerokość skrzydła (mm)').inputValue()) === '850');
const toggle = dlg.getByRole('checkbox',{name:'Opaski przy otworze'});
await toggle.uncheck();
ok('bez opasek: pola opaski i obrysu znikają, szerokość otworu pozostaje', !await pole(OPASKA).count()&&!await obrys.count()&&(await otwor.inputValue())==='880');
await btn('Zaktualizuj otwór').click();
u = await uw();
ok('opaska 0 — bez komunikatu o opasce', !/opaskę drzwi/.test(u), u);
ok('lista: bez opasek', /bez opasek$/.test((await dlg.locator('[data-el="plan-otwor-opaska"]').first().innerText().catch(() => '')).trim()));
await dlg.getByRole('button', { name: 'Edytuj', exact: true }).first().click();
ok('edycja wczytuje wyłączone opaski', !(await toggle.isChecked()));
await toggle.check();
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
await typ.selectOption('bezprzylgowe');
await skrzydlo.fill('831');
await obrys.fill('960');
await btn('Dodaj otwór').click();
await btn('Zapisz plan').click();
await page.waitForFunction(() => (JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan?.openings || []).length === 1, null, { timeout: 5000 }).catch(() => {});
const plan = await page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan);
const o = plan && plan.openings[0];
ok('w zapisie: typ, rozmiar 80, własne skrzydło i obrys, opaska 80', !!o && o.skrzydlo?.rozmiar === 80 && o.skrzydlo?.w === 831 && o.skrzydlo?.typ === 'bezprzylgowe' && o.obrysW === 960 && o.opaska === 80, JSON.stringify(o));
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
