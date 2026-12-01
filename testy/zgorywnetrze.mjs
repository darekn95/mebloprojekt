// Makieta „Z góry”: wnetrze szafek i przelacznik „Blat” / „Wieniec” (uzytkownik 2026-12-01: „widok z góry jest nieprawdziwy —
// nie ma widocznych … podziałów szuflad” — chodzilo o przegrody miedzy szufladami; po zrzutach wariant B: „gdy nie ma blatu,
// powinien być wieniec, i wtedy albo widzimy, co jest w środku od góry, albo nie … albo zasłania wszystko, albo nie”;
// „w przypadku braku wyposażenia nie powinno być przycisku od wyposażenia”).
import pw from './pw.mjs';
const { chromium } = pw;
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await (await browser.newContext({ viewport: { width: 1500, height: 1100 } })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message));
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';

const PL = { on: true, height: 100, mode: 'under', setback: 0 };
const D = () => ({ h: 'auto', front: null, handle: true });
// szafka z wiencem, trzy kolumny szuflad (dwie przegrody miedzy szufladami)
const SZ = (o = {}) => ({ cab: { name: 'Komoda', W: 1500, H: 800, D: 500, legs: { on: false }, plinth: PL, back: 'hdf',
  levels: [{ h: null, cols: [0, 1, 2].map(() => ({ kind: 'drawers', w: null, drawers: [D(), D()] })) }], ...o }, runId: 'c1', offset: 0 });
const RUN = (o = {}) => ({ id: 'c1', name: 'Ściana 1', wallW: null, gap: 0, mountY: 0, H: 800, D: 500, plinth: PL, worktop: false, corner: null, ...o });
const seed = async (items, run, blat = true) => {
  await page.evaluate(({ items, runs, blat }) => {
    localStorage.clear();
    localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'Z', active: 0, prices: {}, runs, items }));
    localStorage.setItem('mp-tryb', 'szczegolowa');
    localStorage.setItem('mp-mak-przel', JSON.stringify({ zgory: true, gorny: true, dolny: true, fronty: true, kolory: true, wymiary: true, blat }));
  }, { items, runs: [run], blat });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
};
const przel = () => page.evaluate(() => [...document.querySelectorAll('[data-el="mak-przel"] [data-p]')].map((b) => [b.getAttribute('data-p'), b.textContent.trim()]));
const ile = (sel) => page.evaluate((sel) => document.querySelectorAll(`[data-el="makieta"] ${sel}`).length, sel);

await page.goto(URL, { waitUntil: 'networkidle' });

console.log('\n== ciąg bez blatu: przełącznik „Wieniec” ==');
await seed([SZ()], RUN());
let p = await przel();
ok('bez blatu roboczego przełącznik nazywa się „Wieniec”', p.some(([k, t]) => k === 'blat' && t === 'Wieniec'), JSON.stringify(p));
ok('bez wyposażenia nie ma przełącznika „Wyposażenie”', !p.some(([k]) => k === 'agd'), JSON.stringify(p));
ok('„Wieniec” włączony: wieniec zasłania wszystko, wnętrza nie widać', (await ile('[data-el="gora-z-gory"][data-kryje]')) >= 1 && (await ile('[data-el="wnetrze-z-gory"]')) === 0);
await page.locator('[data-el="mak-przel"] [data-p="blat"]').click(); await page.waitForTimeout(500);
ok('„Wieniec” wyłączony: wieniec półprzezroczysty, nad nim wnętrze', (await ile('[data-el="gora-z-gory"][data-kryje]')) === 0 && (await ile('[data-el="wnetrze-z-gory"]')) >= 1);
ok('widać obie przegrody między szufladami', (await ile('[data-el="przegroda-z-gory"]')) === 2, String(await ile('[data-el="przegroda-z-gory"]')));
ok('widać skrzynki szuflad z prowadnicami w każdej kolumnie (V-BOX — dwa pasy na kolumnę)', (await ile('[data-el="szuflada-z-gory"]')) >= 6, String(await ile('[data-el="szuflada-z-gory"]')));

console.log('\n== ciąg z blatem i wyposażeniem ==');
await seed([SZ({ H: 720, top: { mode: 'rails' }, blatWyciecia: [{ typ: 'plyta' }] })], RUN({ H: 720, worktop: true }));
p = await przel();
ok('z blatem roboczym przełącznik zostaje „Blat”', p.some(([k, t]) => k === 'blat' && t === 'Blat'), JSON.stringify(p));
ok('z płytą w blacie jest przełącznik „Wyposażenie”', p.some(([k]) => k === 'agd'), JSON.stringify(p));

console.log('\nBLEDY:', errors.length ? errors.join('; ') : '(brak)');
if (errors.length) bledy++;
await browser.close();
process.exit(bledy ? 1 : 0);
