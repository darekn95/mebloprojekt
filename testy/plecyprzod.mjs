// Plecy widziane z przodu (uzytkownik 2026-12-01: „tak było, że w otwartych szafkach kolor plecówki nam się nie zmieniał?”;
// decyzja: „z włączonymi kolorami płyt [kolor pleców], bez kolorów płyt jasne, tak żeby dało się rozróżnić, co jest plecami,
// a co bokiem czy półką”; po zrzutach wariant A — przyciemnione; potem: „plecy nie mogą być jak lustro, mogą być białe jak kiedyś …
// kolory z wyłączonymi kolorami płyt mają być tak, jak były wcześniej w technicznym, tylko włączanie miało dodatkowo kolorować plecy”):
// plecy w kolorze o 10 % ciemniej tylko z „Kolorami płyt” w makiecie szczegolowej; bez nich, w prostej i w technicznym — jasne tlo.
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
// wariant A (2026-12-01, po zrzutach): plecy w swoim kolorze o 10 % ciemniej (najpierw 35 %, uzytkownik: „trochę jaśniejsze”)
const ciemniej = (hex, f = 0.10) => { const n = parseInt(hex.slice(1), 16); return '#' + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => Math.round(c * (1 - f)).toString(16).padStart(2, '0')).join(''); };
const HDF_C = ciemniej(HDF), KORPUS_C = ciemniej(KORPUS);
const PL = { on: true, height: 100, mode: 'under', setback: 0 };
const SZ = (name, o = {}) => ({ cab: { name, W: 600, H: 1800, D: 400, legs: { on: false }, plinth: PL, back: 'hdf',
  levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [null, null] }] }], ...o },
  mat: { board: { name: 'Płyta', thickness: 18, color: KORPUS }, back: { name: 'HDF', thickness: 3, color: HDF, kolorOk: true } }, runId: 'c1', offset: 0 });
const RUN = { id: 'c1', name: 'Ściana 1', wallW: null, gap: 0, mountY: 0, H: 1800, D: 400, plinth: PL, worktop: false, corner: null };
const seed = async (tryb, kolory = true, items = [SZ('Regał'), SZ('Bez pleców', { back: 'none' })], fronty = true) => {
  await page.evaluate(({ items, runs, tryb, kolory, fronty }) => {
    localStorage.clear();
    localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'P', active: 0, prices: {}, runs, items }));
    localStorage.setItem('mp-tryb', tryb);
    localStorage.setItem('mp-mak-przel', JSON.stringify({ zgory: false, gorny: true, dolny: true, fronty, kolory, wymiary: true }));
  }, { items, runs: [RUN], tryb, kolory, fronty });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
};
const plecy = (sel) => page.evaluate((sel) => [...document.querySelectorAll(`${sel} [data-el="plecy-z-przodu"]`)]
  .map((r) => ({ f: r.getAttribute('fill'), w: Math.round(+r.getAttribute('width')), h: Math.round(+r.getAttribute('height')) })), sel);

await page.goto(URL, { waitUntil: 'networkidle' });

console.log('\n== techniczny: rysunek szafki z przodu ==');
await seed('techniczny');
let p = await plecy('#rysunek');
ok('techniczny: plecy niekolorowane — jasne tło wnętrza jak dawniej', p.length === 0, JSON.stringify(p));

console.log('\n== makieta szczegółowa ==');
await seed('szczegolowa', true);
p = await plecy('[data-el=makieta-rysunek]');
ok(`„Kolory płyt” włączone: plecy w kolorze HDF o 10 % ciemniej (${HDF_C}), tylko szafka z plecami`, p.length === 1 && p[0].f === HDF_C && p[0].w > 500 && p[0].h > 1500, JSON.stringify(p));
// wymiary wnetrza (swiatla) rysuja sie przy wylaczonych frontach, przy zaznaczonej szafce
await seed('szczegolowa', true, undefined, false);
const obw = await page.evaluate(() => [...document.querySelectorAll('[data-el=makieta-rysunek] text[data-obwodka]')].length);
ok('wymiary we wnętrzu z jasną obwódką (czytelne na ciemnych plecach)', obw >= 1, String(obw));
await seed('szczegolowa', false);
p = await plecy('[data-el=makieta-rysunek]');
ok('„Kolory płyt” wyłączone: plecy niekolorowane (białe jak dawniej)', p.length === 0, JSON.stringify(p));
const boki = await page.evaluate(() => [...new Set([...document.querySelectorAll('[data-el=makieta-rysunek] rect')].map((r) => r.getAttribute('fill')))]);
ok('„Kolory płyt” wyłączone: boki i półki w kolorze płyty jak w technicznym, bez szarości', boki.includes(KORPUS) && !boki.includes('#f1f1f0') && !boki.includes('#aab3bb'), boki.join(','));
await seed('prosta');
p = await plecy('[data-el=makieta-rysunek]');
ok('makieta prosta: plecy niekolorowane (jak dawniej)', p.length === 0, JSON.stringify(p));

console.log('\n== plecy z płyty ==');
await seed('szczegolowa', true, [SZ('Plecy z płyty', { back: 'board' })]);
p = await plecy('[data-el=makieta-rysunek]');
ok('plecy z płyty w środku — kolor płyty półek / korpusu przyciemniony', p.length === 1 && p[0].f === KORPUS_C, JSON.stringify(p));

console.log('\nBLEDY:', errors.length ? errors.join('; ') : '(brak)');
if (errors.length) bledy++;
await browser.close();
process.exit(bledy ? 1 : 0);
