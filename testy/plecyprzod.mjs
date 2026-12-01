// Plecy widziane z przodu (uzytkownik 2026-12-01: „tak było, że w otwartych szafkach kolor plecówki nam się nie zmieniał?”;
// decyzja: „z włączonymi kolorami płyt [kolor pleców], bez kolorów płyt jasne, tak żeby dało się rozróżnić, co jest plecami,
// a co bokiem czy półką”): tlo otwartego wnetrza w kolorze plecow w trybie technicznym i w makiecie, bez plecow — brak.
import pw from './pw.mjs';
const { chromium } = pw;
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await (await browser.newContext({ viewport: { width: 1500, height: 1100 } })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message));
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';

const HDF = '#5b4636', KORPUS = '#e8e6e1';
const PL = { on: true, height: 100, mode: 'under', setback: 0 };
const SZ = (name, o = {}) => ({ cab: { name, W: 600, H: 1800, D: 400, legs: { on: false }, plinth: PL, back: 'hdf',
  levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [null, null] }] }], ...o },
  mat: { board: { name: 'Płyta', thickness: 18, color: KORPUS }, back: { name: 'HDF', thickness: 3, color: HDF, kolorOk: true } }, runId: 'c1', offset: 0 });
const RUN = { id: 'c1', name: 'Ściana 1', wallW: null, gap: 0, mountY: 0, H: 1800, D: 400, plinth: PL, worktop: false, corner: null };
const seed = async (tryb, kolory = true, items = [SZ('Regał'), SZ('Bez pleców', { back: 'none' })]) => {
  await page.evaluate(({ items, runs, tryb, kolory }) => {
    localStorage.clear();
    localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'P', active: 0, prices: {}, runs, items }));
    localStorage.setItem('mp-tryb', tryb);
    localStorage.setItem('mp-mak-przel', JSON.stringify({ zgory: false, gorny: true, dolny: true, fronty: true, kolory, wymiary: true }));
  }, { items, runs: [RUN], tryb, kolory });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
};
const plecy = (sel) => page.evaluate((sel) => [...document.querySelectorAll(`${sel} [data-el="plecy-z-przodu"]`)]
  .map((r) => ({ f: r.getAttribute('fill'), w: Math.round(+r.getAttribute('width')), h: Math.round(+r.getAttribute('height')) })), sel);

await page.goto(URL, { waitUntil: 'networkidle' });

console.log('\n== techniczny: rysunek szafki z przodu ==');
await seed('techniczny');
let p = await plecy('#rysunek');
ok('otwarty regał: plecy HDF w swoim kolorze za półkami', p.length >= 1 && p.every((q) => q.f === HDF) && p.some((q) => q.w > 500 && q.h > 1500), JSON.stringify(p));
// swiatla polek rysuja sie w widoku otwartym
{ const b = page.getByRole('button', { name: 'Otw.', exact: true }); if (await b.count()) { await b.first().click(); await page.waitForTimeout(500); } }
const obw = await page.evaluate(() => [...document.querySelectorAll('#rysunek text[data-obwodka]')].length);
ok('wymiary we wnętrzu z jasną obwódką', obw >= 1, String(obw));

console.log('\n== makieta szczegółowa ==');
await seed('szczegolowa', true);
p = await plecy('[data-el=makieta-rysunek]');
ok('„Kolory płyt” włączone: plecy w kolorze HDF, tylko szafka z plecami', p.length === 1 && p[0].f === HDF, JSON.stringify(p));
await seed('szczegolowa', false);
p = await plecy('[data-el=makieta-rysunek]');
ok('„Kolory płyt” wyłączone: plecy jasnoszare (#d3d8dc), inne niż boki i półki', p.length === 1 && p[0].f === '#d3d8dc', JSON.stringify(p));
const boki = await page.evaluate(() => [...new Set([...document.querySelectorAll('[data-el=makieta-rysunek] rect')].map((r) => r.getAttribute('fill')))]);
ok('w szarej palecie boki / półki mają inny kolor niż plecy', boki.includes('#f1f1f0') && boki.includes('#d3d8dc'), boki.join(','));
await seed('prosta');
p = await plecy('[data-el=makieta-rysunek]');
ok('makieta prosta: plecy jasne (#e0d9cf)', p.length === 1 && p[0].f === '#e0d9cf', JSON.stringify(p));

console.log('\n== plecy z płyty ==');
await seed('szczegolowa', true, [SZ('Plecy z płyty', { back: 'board' })]);
p = await plecy('[data-el=makieta-rysunek]');
ok('plecy z płyty w środku — kolor płyty półek / korpusu', p.length === 1 && p[0].f === KORPUS, JSON.stringify(p));

console.log('\nBLEDY:', errors.length ? errors.join('; ') : '(brak)');
if (errors.length) bledy++;
await browser.close();
process.exit(bledy ? 1 : 0);
