/* Audyt GPT N197–N200 (`AUDYT_GPT.md` na galezi gpt/audyt-2026-10-16, seria 2026-12-05) — przez interfejs:
   - N197 „Dodaj jako nowe pomieszczenie” z plikiem, w ktorym wlasna plyta ma ten sam identyfikator, a inne dane i kod Kornera:
     szafka z pliku zostaje na swojej plycie (22 mm, QATEST22) zaraz po dolaczeniu i po przeladowaniu; ramka z uwaga;
   - N198 dwa kawalki o tym samym identyfikatorze — po dolaczeniu „Usuń ten kawałek” usuwa tylko jeden;
   - N199 trzy razy ten sam pokoj — „(2)”, „(3)”;
   - N200 przesuniecie otworu w „Elementach kolizyjnych” nie gubi slojow „w poprzek” i oklejania tylu (tabela, zapis, tekst Kornera).
   Te same zasady na funkcjach — suita `funkcje`. */
import pw from './pw.mjs';
import fs from 'fs';
import os from 'os';
import path from 'path';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const ok = (l, c, e = '') => console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ctx = await b.newContext({ viewport: { width: 1500, height: 1300 } });
await ctx.addInitScript(() => { window.__mpKartyOsobno = false; });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.goto(URL, { waitUntil: 'networkidle' });

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'mp-audyt17-'));
const seed = async (q) => {
  await page.evaluate((p) => { localStorage.clear(); localStorage.setItem('szafki:projekt', JSON.stringify(p)); localStorage.setItem('mp-tryb', 'techniczny'); }, q);
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
};
const zap = async () => { await page.waitForTimeout(1200); return page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt'))); };
const przeladuj = async () => { await page.waitForTimeout(1200); await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500); };
const dolacz = async (proj, nazwa) => {
  const plik = path.join(TMP, nazwa + '.json');
  fs.writeFileSync(plik, JSON.stringify(proj));
  await page.locator('input[type="file"]').first().setInputFiles(plik); await page.waitForTimeout(600);
  await page.locator('[data-el="import-dolacz"]').click(); await page.waitForTimeout(800);
};
const sekcja = (re) => page.locator('section').filter({ has: page.locator('h2', { hasText: re }) }).first();
const otworz = async (re) => { const s = sekcja(re); if ((await s.innerText()).length < 120) { await s.locator('h2').click(); await page.waitForTimeout(500); } return s; };
const zakres = async (l) => { await page.locator('[data-el="zakres-formatki"]').getByRole('button', { name: l, exact: true }).click(); await page.waitForTimeout(600); };
const korner = async () => {
  if (!(await page.locator('[data-el="korner"]').count())) { await page.locator('[data-el="korner-otworz"]').first().click(); await page.waitForTimeout(400); }
  if (!(await page.locator('[data-el="korner-csv"]').count())) { await page.locator('[data-el="korner-tekst"]').click(); await page.waitForTimeout(300); }
  return (await page.locator('[data-el="korner-csv"]').inputValue()).split(/\r?\n/).filter(Boolean).map((l) => l.split(';'));
};

const pl = (kolor, grubosc) => ({ id: 'pwqa', nazwa: 'Płyta QA', kolor, grubosc, arkusz: { w: 2800, h: 2070 }, cena: 100 });
const szafka = (name, p) => ({ cab: { name, W: 600, H: 720, D: 560, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] },
  mat: { board: { name: p.nazwa, color: p.kolor, thickness: p.grubosc, plyta: p.id } } });
const projekt = (nazwa, cab, p, kod, resztka) => ({ name: nazwa, active: 0, prices: {}, plyty: [p], korner: { 'plyta:pwqa': { kod } },
  resztki: resztka ? [{ id: 'rkqa', matLabel: 'Płyta QA', matId: 'plyta:pwqa', ...resztka, qty: 1 }] : [], items: [szafka(cab, p)] });

console.log('== N197: ta sama płyta (identyfikator) z innymi danymi i kodem Kornera ==');
{
  await seed(projekt('A', 'SzA', pl('#eeeeee', 18), 'QATEST18'));
  await dolacz(projekt('B', 'SzB', pl('#333333', 22), 'QATEST22'), 'B');
  const uw = page.locator('[data-el="import-uwagi"]');
  ok('ramka po dołączeniu: płyta z pliku dodana osobno jako „Płyta QA (2)”', (await uw.count()) === 1
    && /płyta „Płyta QA” z pliku ma grubość 22 mm, inny kolor niż płyta „Płyta QA” w projekcie — dodana osobno jako „Płyta QA \(2\)”/.test(await uw.innerText()),
    await uw.innerText().catch(() => 'brak'));
  const kodyW = async () => { await zakres('Projekt'); const w = await korner();
    const k = (re) => [...new Set(w.filter((r) => re.test(r[16] || '') && /^QATEST/.test(r[0])).map((r) => r[0]))];
    return { a: k(/SzA/), b: k(/SzB/) }; };
  let k = await kodyW();
  ok('zaraz po dołączeniu: formatki SzA z QATEST18, SzB z QATEST22', JSON.stringify(k) === '{"a":["QATEST18"],"b":["QATEST22"]}', JSON.stringify(k));
  let z = await zap();
  const mB = z.items.find((it) => it.cab.name === 'SzB').mat.board;
  ok('zapis: SzB na płycie 22 mm, ciemnej, innej niż SzA', mB.thickness === 22 && mB.color === '#333333' && mB.plyta !== 'pwqa' && (z.plyty || []).length === 2, JSON.stringify(mB));
  await page.locator('[data-el="import-uwagi-ok"]').click(); await page.waitForTimeout(300);
  ok('„OK” zamyka ramkę', (await uw.count()) === 0);
  await przeladuj();
  z = await zap();
  const mB2 = z.items.find((it) => it.cab.name === 'SzB').mat.board, mA2 = z.items.find((it) => it.cab.name === 'SzA').mat.board;
  ok('po przeładowaniu: SzB nadal 22 mm i ciemna, SzA 18 mm i jasna', mB2.thickness === 22 && mB2.color === '#333333' && mA2.thickness === 18 && mA2.color === '#eeeeee',
    JSON.stringify([mA2, mB2]));
  k = await kodyW();
  ok('po przeładowaniu: kody bez zmian (SzA QATEST18, SzB QATEST22)', JSON.stringify(k) === '{"a":["QATEST18"],"b":["QATEST22"]}', JSON.stringify(k));
}

console.log('\n== N198: dwa własne kawałki o tym samym identyfikatorze ==');
{
  await seed(projekt('A', 'SzA', pl('#eeeeee', 18), 'QATEST18', { w: 900, h: 600 }));
  await dolacz(projekt('B', 'SzB', pl('#eeeeee', 18), 'QATEST18', { w: 1100, h: 500 }), 'B2');
  let z = await zap();
  ok('po dołączeniu: dwa kawałki, różne identyfikatory, ta sama płyta (bez drugiej)', (z.resztki || []).length === 2 && new Set(z.resztki.map((q) => q.id)).size === 2
    && (z.plyty || []).length === 1, JSON.stringify(z.resztki));
  await przeladuj();
  const rk = await otworz(/^Rozkrój/);
  await page.waitForTimeout(1500);
  const r900 = rk.locator('[data-el="resztka"]').filter({ hasText: /900\s*×\s*600/ }).first();
  ok('w rozkroju oba kawałki', (await rk.locator('[data-el="resztka"]').count()) === 2, String(await rk.locator('[data-el="resztka"]').count()));
  await r900.getByTitle('Usuń ten kawałek').click();
  z = await zap();
  ok('„Usuń ten kawałek” przy 900 × 600 — zostaje 1100 × 500', (z.resztki || []).length === 1 && z.resztki[0].w === 1100, JSON.stringify(z.resztki));
  // ten sam plik jeszcze raz — kawalek 1100 × 500 juz jest, nie dochodzi drugi raz
  await dolacz(projekt('B', 'SzB', pl('#eeeeee', 18), 'QATEST18', { w: 1100, h: 500 }), 'B3');
  z = await zap();
  ok('ten sam plik jeszcze raz: kawałek nie dochodzi drugi raz, ramka o tym mówi', (z.resztki || []).length === 1
    && /1 własny kawałek z pliku już jest w projekcie/.test(await page.locator('[data-el="import-uwagi"]').innerText().catch(() => '')), JSON.stringify(z.resztki));
}

console.log('\n== N199: trzy razy ten sam pokój ==');
{
  const pokoj = { name: '', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia QA' }], items: [{ cab: { name: 'S', W: 600, H: 720, D: 560 }, roomId: 'p1' }] };
  await seed(pokoj);
  await dolacz(pokoj, 'K1'); await dolacz(pokoj, 'K2');
  const z = await zap();
  ok('pomieszczenia: „Kuchnia QA”, „Kuchnia QA (2)”, „Kuchnia QA (3)”', JSON.stringify((z.rooms || []).map((r) => r.name)) === '["Kuchnia QA","Kuchnia QA (2)","Kuchnia QA (3)"]',
    JSON.stringify((z.rooms || []).map((r) => r.name)));
}

console.log('\n== N200: przesunięcie otworu nie gubi słojów i oklejania ==');
{
  await seed({ name: 'O', active: 0, prices: {}, items: [{ cab: { name: 'O', W: 600, H: 720, D: 560, grainMatters: true,
    obstacles: [{ on: true, side: 'left', w: 80, d: 80, fromSide: 30, fromBack: 120, fullHeight: true, otwory: true, mask: false }],
    levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] } }] });
  const wiersz = () => page.locator('tr').filter({ has: page.locator('[data-el="sloje-formatki"][data-nazwa^="Dno / wieniec — otwór"]') }).first();
  const stan = async () => { const w = wiersz();
    return { nazwa: await w.locator('[data-el="sloje-formatki"]').getAttribute('data-nazwa').catch(() => null),
      sloje: await w.locator('[data-el="sloje-formatki"] button.bg-teal-700').getAttribute('data-sloje').catch(() => null),
      tyl: await w.getByRole('button', { name: /^tył / }).getAttribute('title').catch(() => null) }; };
  const kornerDna = async () => (await korner()).filter((r) => /^Dno \/ wieniec/.test(r[4] || '')).map((r) => r.slice(1, 9).join(';'));
  const s0 = await stan();
  ok('formatka „Dno / wieniec — otwór … 120 mm od tyłu”, słoje wzdłuż, tył bez obrzeża', /120 mm od tyłu/.test(s0.nazwa || '') && s0.sloje === 'dl' && /^Bez obrzeża/.test(s0.tyl || ''), JSON.stringify(s0));
  await wiersz().locator('[data-sloje="szer"]').click(); await page.waitForTimeout(400);
  await wiersz().getByRole('button', { name: /^tył / }).click(); await page.waitForTimeout(400);
  const s1 = await stan();
  ok('ręcznie: w poprzek i oklejony tył', s1.sloje === 'szer' && /^Oklejona/.test(s1.tyl || ''), JSON.stringify(s1));
  const k1 = await kornerDna();
  const el = await otworz(/^Elementy kolizyjne/);
  const odTylu = el.locator('label', { hasText: /^Od tyłu/ }).locator('input').first();
  await odTylu.fill('140'); await odTylu.press('Enter'); await odTylu.blur().catch(() => {}); await page.waitForTimeout(800);
  const s2 = await stan();
  ok('po zmianie „Od tyłu” 120 → 140: nazwa z nowym położeniem, słoje w poprzek i tył oklejony zostają', /140 mm od tyłu/.test(s2.nazwa || '') && s2.sloje === 'szer' && /^Oklejona/.test(s2.tyl || ''),
    JSON.stringify(s2));
  const k2 = await kornerDna();
  ok('tekst dla Kornera: ten sam wymiar, układ i obrzeża formatki dna / wieńca', k1.length === 1 && JSON.stringify(k1) === JSON.stringify(k2), JSON.stringify([k1, k2]));
  const z = await zap();
  ok('zapis: wyjątki pod stałym kluczem „Dno / wieniec — z otworem”', (z.items[0].cab.sloje || {})['Dno / wieniec — z otworem'] === 'szer'
    && ((z.items[0].cab.edgeOverrides || {})['Dno / wieniec — z otworem'] || {}).a2 === true, JSON.stringify([z.items[0].cab.sloje, z.items[0].cab.edgeOverrides]));
}

ok('bez błędów strony', errors.length === 0, errors.join(' / '));
fs.rmSync(TMP, { recursive: true, force: true });
await b.close();
