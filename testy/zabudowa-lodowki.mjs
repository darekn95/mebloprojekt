// Zabudowa lodowki (uzytkownik 2026-12-15, DECYZJE.md): „lodówka nie powinna być nigdy w słupku tylko ewentualnie w zabudowie gdzie
//   ma tylko boki i górę i wzmocnienie z tyłu na dole w pionie żeby utrzymać szerokość rozstawu płyt i 1 lub 2 drzwi”; „Bez cokołu,
//   drzwi nisko”; „B: wnęka z karty lodówki”; dol drzwi „10 mm”; wzmocnienie „100 mm”; stare projekty — „Ostrzeżenie + przycisk”.
// Sprawdza: kafel „Lodówka” w palecie Makiety — montaz „do zabudowy” wstawia zabudowe lodowki do ciagu (nie do slupka), jej dane
// (bez dna, plecow, cokolu i nozek, wzmocnienie 100 z tylu na dole, drzwi 10 mm nad podloga), Uwagi bez bledow; karta lodowki —
// rodzaj „do zabudowy (zabudowa lodówki)”; slupek z lodowka (stary projekt) — ostrzezenie „Lodówka w słupku” z przyciskiem
// „Zamień na zabudowę lodówki” (ustawienia lodowki zostaja); lodowka wolnostojaca w slupku (6 runda: „Ostrzeżenie że nie powinna być
// w słupku tylko w zabudowie do lodówki i wtedy są opcje że z drzwiami lub bez drzwi ale domyślnie bez drzwi”) — zabudowa bez drzwi
// pod lodowke z luzami, w karcie „Front lodówki” z drzwiami / bez drzwi zmienia wymiary zabudowy.
import pw from './pw.mjs';
const { chromium } = pw;
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await (await browser.newContext({ viewport: { width: 1500, height: 950 } })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message));
page.on('console', (m) => { if (m.type() === 'error' && !/favicon|404|\[BABEL\] Note/.test(m.text())) errors.push('[console] ' + m.text()); });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const start = async (zmien, tryb = 'prosta') => {
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!localStorage.getItem('szafki:projekt'), null, { timeout: 10000 });
  await page.evaluate(([src, tryb]) => {
    const p = JSON.parse(localStorage.getItem('szafki:projekt'));
    if (src) new Function('p', src)(p);
    localStorage.setItem('szafki:projekt', JSON.stringify(p));
    localStorage.setItem('mp-mak-zoom', JSON.stringify({ pow: false, z: 1 }));
    localStorage.setItem('mp-mak-przel', JSON.stringify({ zgory: false, gorny: true, dolny: true, fronty: true, kolory: true, wymiary: true }));
    localStorage.setItem('mp-tryb', tryb);
  }, [zmien || '', tryb]);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
};
const proj = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));
const zakl = async (k) => { const b = page.locator(`[data-el="makieta"] nav [data-zakl="${k}"]`);
  if ((await b.getAttribute('aria-pressed')) !== 'true' || !(await page.locator('[data-el="mak-karta-panel"]').count())) await b.click(); await page.waitForTimeout(300); };
const dodajAgd = async () => { await zakl('dodaj');
  const sw = page.locator('[data-el="mak-dodaj"] [data-dodaj="agd"]'); if (await sw.count() && (await sw.getAttribute('aria-expanded')) !== 'true') await sw.click().catch(() => {});
  await page.waitForTimeout(300); };
// zapis projektu jest odroczony — czekaj na warunek w zapisanym projekcie
const czekaj = (fn, arg) => page.waitForFunction(([src, a]) => { try { return new Function('p', 'a', src)(JSON.parse(localStorage.getItem('szafki:projekt')), a); } catch (e) { return false; } },
  [fn, arg], { timeout: 5000 }).catch(() => {});
const uwagi = async () => (await page.locator('[data-el="makieta-uwagi"]').innerText().catch(() => '')).replace(/\s+/g, ' ');
// ciag kuchenny z blatem (2 szafki 600) i slupek 2000 (jak `slupek-agd-szuflady`), slupek zaznaczony
const SLUPEK = (dodatek = '') => `const w = p.items[0];
  p.runs = [{ id: 'r1', name: 'Ściana 1', roomId: w.roomId || 'p1', worktop: true }];
  p.items = [0, 1].map((i) => { const it = JSON.parse(JSON.stringify(w)); it.cab.name = 'Szafka ' + (i + 1); it.cab.W = 600; it.cab.levels = [{ h: null, cols: [{ ...it.cab.levels[0].cols[0], doors: 1, w: null }] }]; it.runId = 'r1'; return it; });
  const s = JSON.parse(JSON.stringify(p.items[1])); s.cab.name = 'Słupek'; s.cab.H = 2000; s.cab.slupek = true;
  s.cab.levels = [{ h: null, cols: [{ ...s.cab.levels[0].cols[0], doors: 2, w: null, shelfTargets: [null, null, null, null, null, null, null] }] }];
  ${dodatek}
  p.items.push(s); p.active = 2;`;

console.log('== paleta: „Lodówka” do zabudowy — zabudowa lodówki w ciągu, nie w słupku ==');
await start(SLUPEK());
await dodajAgd();
await page.locator('[data-el="mak-agd"][data-id="lodowkaM"]').click(); await page.waitForTimeout(300);
ok('montaż lodówki: „Do zabudowy (zabudowa lodówki)”, bez „w słupku”', (await page.locator('[data-el="mak-agd-montaz-v"][data-v="zabudowa"]').count()) === 1
  && (await page.locator('[data-el="mak-agd-montaz-v"][data-v="slupek"]').count()) === 0,
  (await page.locator('[data-el="mak-agd-montaz-v"]').evaluateAll((es) => es.map((e) => e.dataset.v))).join());
await page.locator('[data-el="mak-agd-montaz-v"][data-v="zabudowa"]').click(); await page.waitForTimeout(300);
await page.locator('[data-el="mak-wybrany-teraz"]').click(); await page.waitForTimeout(500);
await czekaj('return p.items.some((it) => it.cab.zabudowaLodowki);');
{
  const p = await proj(), i = p.items.findIndex((it) => it.cab.zabudowaLodowki), c = i >= 0 ? p.items[i].cab : null;
  ok('nowa pozycja „Zabudowa lodówki” w ciągu, słupek bez lodówki', !!c && c.name === 'Zabudowa lodówki' && p.items[i].runId === 'r1'
    && !p.items[2].cab.levels.some((lv) => lv.cols.some((k) => k.sprzet)), JSON.stringify(p.items.map((it) => [it.cab.name, it.runId])));
  if (c) {
    const k = c.levels[0].cols[0], r = (k.rails || [])[0] || {};
    ok('zabudowa: wnętrze z karty lodówki (1781 + wieniec = 1799), jedna kolumna z lodówką', c.H === 1799 && c.levels.length === 1 && k.sprzet && k.sprzet.typ === 'lodowka', JSON.stringify([c.H, c.levels.length, k.sprzet]));
    ok('zabudowa: bez dna i pleców, bez cokołu i nóżek', c.back === 'none' && c.joints.botL === 'none' && c.joints.botR === 'none' && !c.plinth.on && !c.legs.on,
      JSON.stringify([c.back, c.joints, c.plinth && c.plinth.on, c.legs && c.legs.on]));
    ok('zabudowa: pionowe wzmocnienie 100 mm z tyłu na dole, drzwi 10 mm nad podłogą', r.orient === 'front' && r.pos === 'bottom' && r.fromBack && r.h === 100 && c.gaps.bottom === 10,
      JSON.stringify([r, c.gaps.bottom]));
  }
  await page.evaluate((i) => { const p = JSON.parse(localStorage.getItem('szafki:projekt')); p.active = i; localStorage.setItem('szafki:projekt', JSON.stringify(p)); }, i);
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1200);
  const t = await uwagi();
  ok('Uwagi zabudowy: bez „Lodówka w słupku” i bez uwag o wnęce lodówki', !/Lodówka w słupku|wnęka na lodówkę/.test(t), t.slice(0, 300));
  // stoi w ciągu jak lodówka wolnostojąca (na podłodze, własna wysokość) — bez uwag zgodności z ciągiem
  ok('Uwagi zabudowy: bez „nie zgadza się z ciągiem” (wysokość, cokół) i bez uwag o nóżkach', !/nie zgadza się z ciągiem|Cokół tej szafki|nóżk/.test(t), t.slice(0, 300));
}

console.log('== zabudowa w ciągu o głębokości 550 — głębokość ciągu jak słupek (lico w linii, blat nie głębszy) ==');
await start(SLUPEK('p.runs[0].D = 550; p.items.forEach((it) => { it.cab.D = 550; }); s.cab.D = 550;'));
await dodajAgd();
await page.locator('[data-el="mak-agd"][data-id="lodowkaM"]').click(); await page.waitForTimeout(300);
await page.locator('[data-el="mak-agd-montaz-v"][data-v="zabudowa"]').click(); await page.waitForTimeout(300);
await page.locator('[data-el="mak-wybrany-teraz"]').click(); await page.waitForTimeout(500);
await czekaj('return p.items.some((it) => it.cab.zabudowaLodowki);');
{
  const p = await proj(), it = p.items.find((x) => x.cab.zabudowaLodowki), szp = it && it.wallGap && it.wallGap.bottom === 0;
  // na końcu ciągu przy ścianie: głębokość ciągu + szpara ciągu, własna szpara 0 (jak słupek, 2026-11-22); w środku — głębokość ciągu
  ok('zabudowa: głębokość ciągu (550; na końcu przy ścianie + szpara), nie 600 ze wzoru', !!it && it.cab.D !== 600 && (szp ? it.cab.D >= 550 : it.cab.D === 550),
    JSON.stringify(it && [it.cab.D, it.wallGap]));
  const t = await uwagi();
  ok('Uwagi: bez „Blat wychodzi … głębszy od szafek pod blatem”', !/głębszy od szafek pod blatem/.test(t), t.slice(0, 300));
}

console.log('== słupek z lodówką (stary projekt) — ostrzeżenie i „Zamień na zabudowę lodówki” ==');
await start(SLUPEK(`const k0 = s.cab.levels[0].cols[0];
  s.cab.levels = [{ h: 87, cols: [{ ...k0, doors: 1, shelfTargets: [null] }] },
    { h: 1781, cols: [{ ...k0, doors: 1, shelfTargets: [null], sprzet: { typ: 'lodowka', fronty: 2, dolny: 700, montaz: 'staly' } }] },
    { h: null, cols: [{ ...k0, doors: 2, shelfTargets: [null] }] }];
  s.cab.name = 'Słupek lodówka';`));
{
  const t = await uwagi();
  ok('Uwagi słupka: „Lodówka w słupku … Zamień słupek na zabudowę lodówki”', /Lodówka w słupku — lodówkę do zabudowy stawiamy w osobnej zabudowie/.test(t), t.slice(0, 300));
  const b = page.getByRole('button', { name: 'Zamień na zabudowę lodówki', exact: true });
  ok('przycisk „Zamień na zabudowę lodówki”', (await b.count()) === 1);
  if (await b.count()) { await b.first().click(); await page.waitForTimeout(600); }
  await czekaj('return p.items[2].cab.zabudowaLodowki;');
  const c = (await proj()).items[2].cab, sp = c.levels[0].cols[0].sprzet || {};
  ok('po kliknięciu: „Zabudowa lodówki” 1799, jeden poziom, lodówka z tymi samymi ustawieniami (2 fronty, dolny 700, na stałe)',
    !!c.zabudowaLodowki && c.name === 'Zabudowa lodówki' && c.H === 1799 && c.levels.length === 1 && sp.fronty === 2 && sp.dolny === 700 && sp.montaz === 'staly',
    JSON.stringify([c.name, c.H, c.levels.length, sp]));
  const t2 = await uwagi();
  ok('ostrzeżenie „Lodówka w słupku” zniknęło', !/Lodówka w słupku/.test(t2), t2.slice(0, 300));
}

console.log('== lodówka wolnostojąca w słupku — ostrzeżenie, zabudowa domyślnie bez drzwi, w karcie z drzwiami / bez ==');
await start(SLUPEK(`const k0 = s.cab.levels[0].cols[0];
  s.cab.levels = [{ h: 1950, cols: [{ ...k0, doors: 1, shelfTargets: [null], sprzet: { typ: 'lodowka', montaz: 'brak' } }] },
    { h: null, cols: [{ ...k0, doors: 2, shelfTargets: [null] }] }];
  s.cab.name = 'Słupek lodówka';`));
{
  const t = await uwagi();
  ok('Uwagi słupka: „Lodówka wolnostojąca w słupku — … nie powinna stać w słupku … bez drzwi”', /Lodówka wolnostojąca w słupku — lodówka nie powinna stać w słupku/.test(t)
    && /bez drzwi \(lodówka ma swoje\), wnęka 700 × 1950 mm/.test(t), t.slice(0, 400));
  const b = page.getByRole('button', { name: 'Zamień na zabudowę lodówki', exact: true });
  ok('przycisk „Zamień na zabudowę lodówki”', (await b.count()) === 1);
  if (await b.count()) { await b.first().click(); await page.waitForTimeout(600); }
  await czekaj('return p.items[2].cab.zabudowaLodowki;');
  const c = (await proj()).items[2].cab, sp = c.levels[0].cols[0].sprzet || {};
  ok('po kliknięciu: zabudowa bez drzwi 736 × 1968 (lodówka 600 × 1850, 50 z boków, 100 nad nią), lodówka dalej bez frontu',
    !!c.zabudowaLodowki && c.W === 736 && c.H === 1968 && c.levels.length === 1 && sp.montaz === 'brak', JSON.stringify([c.W, c.H, c.levels.length, sp]));
  const t2 = await uwagi();
  ok('Uwagi zabudowy: bez „Lodówka … w słupku” i bez uwag o wnęce (luz z boku / nad lodówką)', !/w słupku|wokół lodówki zostaje|nad lodówką zostaje|wnęka na lodówkę/.test(t2), t2.slice(0, 300));
  // karta lodowki (lista „W projekcie”): „Front lodówki” — ślizgowo (z drzwiami) i z powrotem bez frontu
  await dodajAgd();
  await page.locator('[data-el="mak-agd-lista"] [data-el="mak-agd-wybierz"]', { hasText: 'Lodówka' }).first().click(); await page.waitForTimeout(400);
  const karta = page.locator('[data-el="makieta-karta-agd"]');
  ok('karta lodówki: „Front lodówki” z „bez frontu (wolnostojąca)” zaznaczonym', (await karta.locator('[data-el="agd-lod-montaz-v"][data-v="brak"]').getAttribute('aria-pressed').catch(() => null)) === 'true',
    await karta.innerText().catch(() => '—'));
  await karta.locator('[data-el="agd-lod-montaz-v"][data-v="slizg"]').click(); await page.waitForTimeout(500);
  await czekaj('return p.items[2].cab.W === 600;');
  const cD = (await proj()).items[2].cab;
  ok('„ślizgowo” (z drzwiami): zabudowa 600 × 1799 — wnęka lodówki do zabudowy', cD.W === 600 && cD.H === 1799 && !cD.levels[0].cols[0].sprzet.montaz, JSON.stringify([cD.W, cD.H, cD.levels[0].cols[0].sprzet]));
  const t3 = await uwagi();
  ok('Uwagi zabudowy z drzwiami: bez uwag o wnęce lodówki', !/wnęka na lodówkę|wokół lodówki|nad lodówką zostaje/.test(t3), t3.slice(0, 300));
  await karta.locator('[data-el="agd-lod-montaz-v"][data-v="brak"]').click(); await page.waitForTimeout(500);
  await czekaj('return p.items[2].cab.W === 736;');
  const cB = (await proj()).items[2].cab;
  ok('„bez frontu” z powrotem: 736 × 1968', cB.W === 736 && cB.H === 1968, JSON.stringify([cB.W, cB.H]));
}

ok('brak błędów strony', errors.length === 0, errors.slice(0, 3).join(' | '));
await browser.close();
console.log(bledy ? `\n${bledy} BLAD` : '\nWSZYSTKO OK');
process.exit(bledy ? 1 : 0);
