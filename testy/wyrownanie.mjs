// Wyrownanie szafek o roznej glebokosci w ciagu (uzytkownik 2026-12-01: „a kto powiedział, że mają mieć wspólne lico, a nie plecy?”;
// „powinno być do wyboru … czy korpusy mają być równo, czy fronty”): przelacznik w karcie ciagu (techniczny) i w makiecie (zakladka Ciąg),
// zapis `run.wyrownanie`, polozenie szafek w rzucie z gory, informacja przy glebszej szafce przy plecach przy scianie.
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
const SZ = (name, D, o = {}) => ({ cab: { name, W: 600, H: 2000, D, legs: { on: false }, plinth: PL,
  levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }], ...o }, runId: 'c1', offset: 0 });
const RUN = { id: 'c1', name: 'Ściana 1', wallW: null, gap: 0, mountY: 0, H: 2000, D: 600, plinth: PL, worktop: false, corner: null };
const seed = async (tryb, active = 1, run = RUN) => {
  await page.evaluate(({ items, runs, tryb, active }) => {
    localStorage.clear();
    localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'W', active, prices: {}, runs, items }));
    localStorage.setItem('mp-tryb', tryb);
  }, { items: [SZ('Słupek', 600), SZ('Biurko', 620, { frontMode: 'inset' }), SZ('Słupek 2', 600)], runs: [run], tryb, active });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
};
const proj = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));

await page.goto(URL, { waitUntil: 'networkidle' });

console.log('\n== techniczny: „Wyrównanie szafek o różnej głębokości” w karcie ciągu ==');
await seed('techniczny');
const pole = page.locator('[data-el=wyrownanie-ciagu]');
ok('przełącznik w karcie ciągu: korpusy / fronty / plecy', (await pole.count()) === 1
  && JSON.stringify(await pole.locator('button').allInnerTexts()) === JSON.stringify(['korpusy w linii', 'fronty w linii', 'plecy przy ścianie']));
const info0 = await page.evaluate(() => document.body.innerText);
ok('domyślnie korpusy w linii (podpowiedź: głębsza odsuwa pozostałe)', /Korpusy w jednej linii \(głębsza szafka odsuwa pozostałe od ściany\)/.test(info0));
await pole.locator('button', { hasText: /^plecy przy ścianie$/ }).click();
await page.waitForTimeout(1300);
let P = await proj();
ok('„plecy przy ścianie” zapisane w ciągu', P.runs[0].wyrownanie === 'plecy', JSON.stringify(P.runs[0].wyrownanie));
const uw = await page.evaluate(() => (document.body.innerText.match(/Głębokość 620 mm — o 20 mm głębsza[^\n]*/) || [''])[0]);
ok('uwaga przy biurku: wystaje frontem o 20 mm, nic się nie odsuwa od ściany', /plecy przy ścianie, więc ta szafka wystaje frontem o 20 mm przed pozostałe — nic się nie odsuwa/.test(uw), uw.slice(0, 200));
// pierwszy przycisk w <label> pola ma nazwe od etykiety — klik po tekscie
await pole.locator('button', { hasText: /^korpusy w linii$/ }).click();
await page.waitForTimeout(1300);
P = await proj();
ok('powrót do „korpusy w linii” — pole zdjęte z ciągu', !('wyrownanie' in P.runs[0]));

console.log('\n== makieta: „Wyrównanie szafek” w zakładce Ciąg, rzut z góry ==');
await seed('prosta');
const zak = page.locator('[data-el="makieta"] nav [data-zakl="ciag"]');
if (await zak.count()) { await zak.click(); await page.waitForTimeout(400); }
const przyc = page.locator('[data-el=mak-wyrownanie]');
ok('makieta: trzy przyciski wyrównania', (await przyc.count()) === 3, String(await przyc.count()));
// rzut z gory: y szafek (tyl przy scianie) — slupki przed zmiana 20 mm od sciany
const tyly = () => page.evaluate(() => [...document.querySelectorAll('[data-el=mak-zgory] [data-el=makieta-szafka]')]
  .filter((g, i, a) => a.findIndex((h) => h.getAttribute('data-idx') === g.getAttribute('data-idx')) === i)
  .map((g) => { const m = /translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(g.getAttribute('transform') || ''); return m ? Math.round(+m[2]) : null; }));
const przed = await tyly();
await page.locator('[data-el=mak-wyrownanie][data-v=front]').first().click();
await page.waitForTimeout(1300);
P = await proj();
const po = await tyly();
ok('„fronty w linii” zapisane, rzut się zmienia (słupki wracają do ściany)', P.runs[0].wyrownanie === 'front' && JSON.stringify(przed) !== JSON.stringify(po),
  `przed ${przed.join(',')} po ${po.join(',')}`);

console.log('\n== maskownice przy biurku (zgłoszenie 2026-12-01): głębokość od słupka, różne ustawienia, ręczna głębokość ==');
const MASK = (sp, D = 620) => ({ cab: { name: 'Maskownica boku', W: 18, H: 2100, D, legs: { on: false }, plinth: PL,
  levels: [{ h: null, cols: [{ kind: 'open', w: null }] }], sprzetCiagu: { typ: 'maskownica', kolor: 'korpus', ...sp } }, runId: 'c1', offset: 0 });
await page.evaluate(({ items, runs }) => { localStorage.clear(); localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'W', active: 3, prices: {}, runs, items }));
  localStorage.setItem('mp-tryb', 'prosta'); },
  { items: [SZ('Słupek', 600), MASK({ gl: 'front', glWyb: true }), SZ('Biurko', 620, { frontMode: 'inset', H: 250 }), MASK({ gl: 'korpus' }), SZ('Słupek 2', 600)], runs: [{ ...RUN, wyrownanie: 'front' }] });
await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1600);
P = await proj();
ok('po wczytaniu maskownice mają głębokość słupka (600), nie biurka (620)', P.items[1].cab.D === 600 && P.items[3].cab.D === 600, `${P.items[1].cab.D} / ${P.items[3].cab.D}`);
const zakS = page.locator('[data-el="makieta"] nav [data-zakl="szafka"]');
if ((await zakS.count()) && (await zakS.getAttribute('aria-pressed')) !== 'true') { await zakS.click(); await page.waitForTimeout(400); }
const uwM = await page.evaluate(() => (document.body.innerText.match(/Maskownice w tym ciągu mają różną głębokość[^\n]*/) || [''])[0]);
ok('uwaga: maskownice w ciągu mają różną głębokość', /ta do lica korpusu, druga do lica frontów/.test(uwM), uwM.slice(0, 160));
const takSamo = page.locator('[data-el=mak-maskownica-tak-samo]');
ok('przycisk „tak samo w całym ciągu”', (await takSamo.count()) >= 1);
if (await takSamo.count()) {
  await takSamo.first().click(); await page.waitForTimeout(1300);
  P = await proj();
  ok('po kliknięciu obie maskownice tak samo (do lica korpusu)', P.items[1].cab.sprzetCiagu.gl === 'korpus' && P.items[3].cab.sprzetCiagu.gl === 'korpus',
    `${P.items[1].cab.sprzetCiagu.gl} / ${P.items[3].cab.sprzetCiagu.gl}`);
}
// reczna glebokosc: pole Glebokosc w karcie maskownicy
const poleD = page.locator('input[data-pole="D"]').first();
ok('pole głębokości w karcie maskownicy', (await poleD.count()) === 1);
if (await poleD.count()) {
  await poleD.fill('580'); await poleD.blur(); await page.waitForTimeout(1300);
  P = await proj();
  ok('głębokość wpisana ręcznie zostaje (580, „wpisana ręcznie”)', P.items[3].cab.D === 580 && P.items[3].cab.sprzetCiagu.dReczna === true, `${P.items[3].cab.D}`);
  const auto = page.locator('[data-el=mak-maskownica-dauto]');
  ok('przycisk powrotu „jak „Słupek 2””', (await auto.count()) === 1 && /Słupek 2/.test(await auto.innerText()));
  if (await auto.count()) { await auto.click(); await page.waitForTimeout(1300); P = await proj();
    ok('po powrocie głębokość jak słupek (600)', P.items[3].cab.D === 600 && !P.items[3].cab.sprzetCiagu.dReczna, String(P.items[3].cab.D)); }
}

console.log('\nBLEDY:', errors.length ? errors.join('; ') : '(brak)');
if (errors.length) bledy++;
await browser.close();
process.exit(bledy ? 1 : 0);
