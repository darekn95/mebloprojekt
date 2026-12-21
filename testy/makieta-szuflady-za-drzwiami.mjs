// Makieta szczegółowa — szuflady za drzwiami na zawiasach (zgłoszenie Darka 2026-12-21: „zaznaczyłem … trzy szuflady
// i szuflady za drzwiami. Metalowe V-box, cichy domyk … wyświetlają się szuflady z uchwytami, a nie widać, żeby miały drzwi”).
// Przy włączonych „Szufladach za drzwiami” liczba 1–4, system i „usuń szuflady” dotyczą szuflad za drzwiami; drzwi zostają.
// Zwykła kolumna z drzwiami — „3” dalej daje szuflady z frontem, a szuflady za drzwiami znikają razem z drzwiami.
import pw from './pw.mjs';
const { chromium } = pw;
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await (await browser.newContext({ viewport: { width: 1500, height: 1000 } })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message));
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (c || !e ? '' : ' — ' + e)); };
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const KOL = `p.items[p.active].cab.levels[0].cols[0]`;
const start = async (src) => {
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!localStorage.getItem('szafki:projekt'), null, { timeout: 10000 });
  await page.evaluate((src) => {
    const p = JSON.parse(localStorage.getItem('szafki:projekt'));
    const w = p.items[0]; w.runId = null; w.cab.name = 'Szafka salon'; p.runs = []; p.items = [w]; p.active = 0;
    new Function('p', src)(p);
    localStorage.setItem('szafki:projekt', JSON.stringify(p));
    localStorage.setItem('mp-tryb', 'szczegolowa');
    localStorage.setItem('mp-mak-zoom', JSON.stringify({ pow: false, z: 1 }));
  }, src);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
};
const zakl = async (k) => { const b = page.locator(`[data-el="makieta"] nav [data-zakl="${k}"]`);
  if ((await b.getAttribute('aria-pressed')) !== 'true' || !(await page.locator('[data-el="mak-karta-panel"]').count())) await b.click(); await page.waitForTimeout(300); };
const czekaj = async (f) => { await page.waitForFunction((src) => { const p = JSON.parse(localStorage.getItem('szafki:projekt')); try { return new Function('p', 'return ' + src)(p); } catch (e) { return false; } }, f, { timeout: 8000 }).catch(() => null);
  return page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt'))); };
const kol = (p) => p.items[p.active].cab.levels[0].cols[0];
const wcisniety = async (el, v) => (await page.locator(`[data-el="${el}"][data-v="${v}"]`).first().getAttribute('aria-pressed').catch(() => null)) === 'true';

try {
  await start(`p.items[0].cab.H = 1400; p.items[0].cab.levels = [{ h: null, cols: [{ kind: 'doors', doors: 1, hinge: 'left', shelfTargets: [700, null] }] }];`);
  await zakl('szuflady');
  await page.locator('[data-el="mak-szuflady-wewn"]').click();
  let p = await czekaj(`${KOL}.szuflWewn && ${KOL}.szuflWewn.n === 1`);
  ok('„Szuflady za drzwiami” — 1 szuflada, drzwi zostają', kol(p).kind === 'doors' && kol(p).szuflWewn?.n === 1, JSON.stringify(kol(p)));
  ok('wiersz liczby nazywa się „szuflady za drzwiami”, przyciski 1–4', /szuflady za drzwiami/.test(await page.locator('[data-el="mak-kolumna"]').first().innerText())
    && (await page.locator('[data-el="mak-szuflady"]').count()) === 4);
  await page.locator('[data-el="mak-szuflady"][data-v="3"]').click();
  p = await czekaj(`${KOL}.szuflWewn && ${KOL}.szuflWewn.n === 3`);
  ok('„3” — trzy szuflady za drzwiami, kolumna dalej z drzwiami (bez szuflad z frontem)', kol(p).kind === 'doors' && kol(p).szuflWewn?.n === 3 && !(kol(p).drawers || []).length, JSON.stringify(kol(p)));
  ok('„3” wciśnięte', await wcisniety('mak-szuflady', '3'));
  ok('system szuflad za drzwiami w szczegółowej: boki, prowadnice, otwieranie', (await page.locator('[data-el="mak-szuf-boki"]').count()) === 2
    && (await page.locator('[data-el="mak-szuf-otwieranie"]').count()) === 2);
  await page.locator('[data-el="mak-szuf-boki"][data-v="plyta"]').click();
  p = await czekaj(`${KOL}.szuflWewn.system === 'dxs'`);
  ok('„z płyty” — szuflady za drzwiami na DXS-3D', kol(p).szuflWewn.system === 'dxs', JSON.stringify(kol(p).szuflWewn));
  await page.locator('[data-el="mak-szuf-boki"][data-v="metal"]').click();
  p = await czekaj(`${KOL}.szuflWewn.system === 'vbox'`);
  ok('„metalowe”, V-BOX, cichy domyk — szuflady za drzwiami na V-BOX', kol(p).szuflWewn.system === 'vbox' && kol(p).kind === 'doors' && await wcisniety('mak-szuf-otwieranie', 'domyk'), JSON.stringify(kol(p).szuflWewn));
  await page.locator('[data-el="mak-szuf-otwieranie"][data-v="push"]').click();
  p = await czekaj(`${KOL}.szuflWewn.system === 'vbox-push'`);
  ok('push to open — V-BOX PUSH II', kol(p).szuflWewn.system === 'vbox-push');
  await page.locator('[data-el="mak-szuflady-usun"]').click();
  p = await czekaj(`!${KOL}.szuflWewn`);
  ok('„usuń szuflady” — znikają szuflady za drzwiami, drzwi zostają', kol(p).kind === 'doors' && !kol(p).szuflWewn, JSON.stringify(kol(p)));

  // zwykła kolumna z drzwiami: „3” daje szuflady z frontem (bez zmian)
  await page.locator('[data-el="mak-szuflady"][data-v="3"]').click();
  p = await czekaj(`${KOL}.kind === 'drawers'`);
  ok('bez szuflad za drzwiami „3” daje 3 szuflady z frontem', kol(p).kind === 'drawers' && kol(p).drawers.length === 3 && !kol(p).szuflWewn);
  ok('„fronty szuflad”: jak szafka / nakładane / wewnątrz korpusu, wciśnięte „jak szafka”', (await page.locator('[data-el="mak-szuf-montaz"]').allInnerTexts()).map((t) => t.trim()).join('|') === 'jak szafka (nakładane)|nakładane|wewnątrz korpusu'
    && await wcisniety('mak-szuf-montaz', 'inherit'), (await page.locator('[data-el="mak-szuf-montaz"]').allInnerTexts()).join('|'));
  await page.locator('[data-el="mak-szuf-montaz"][data-v="inset"]').click();
  p = await czekaj(`${KOL}.drawerMode === 'inset'`);
  ok('„wewnątrz korpusu” — fronty szuflad wewnątrz', kol(p).drawerMode === 'inset');
  await page.locator('[data-el="mak-szuf-montaz"][data-v="inherit"]').click();
  p = await czekaj(`!${KOL}.drawerMode || ${KOL}.drawerMode === 'inherit'`);
  ok('„jak szafka” — bez własnego montażu', !kol(p).drawerMode || kol(p).drawerMode === 'inherit');
  ok('przy szufladach z frontem nie ma przycisku „Szuflady za drzwiami”', (await page.locator('[data-el="mak-szuflady-wewn"]').count()) === 0);

  // Darek 2026-12-21: „tam nie powinno być półek … półki się powinny usunąć” — szafka 900 z 3 półkami (światła ok. 200 mm)
  await start(`p.items[0].cab.H = 900; p.items[0].cab.levels = [{ h: null, cols: [{ kind: 'doors', doors: 1, hinge: 'left', shelfTargets: [null, null, null, null] }] }];`);
  await zakl('szuflady');
  await page.locator('[data-el="mak-szuflady-wewn"]').click();
  p = await czekaj(`${KOL}.szuflWewn && ${KOL}.szuflWewn.n === 1`);
  ok('1 szuflada za drzwiami mieści się w świetle ok. 200 mm — półki zostają', kol(p).shelfTargets.length === 4, JSON.stringify(kol(p).shelfTargets));
  await page.locator('[data-el="mak-szuflady"][data-v="3"]').click();
  p = await czekaj(`${KOL}.szuflWewn.n === 3`);
  const st = kol(p).shelfTargets;
  ok('„3” — półki, na które wchodzą szuflady, znikają (światło na 3 × 170 z luzami)', st.length < 4 && Number(st[0]) >= 3 * 170 && kol(p).kind === 'doors', JSON.stringify(st));
  await page.waitForTimeout(500);
  ok('bez błędu „nie mieszczą się wybrane fronty”', !/nie mieszczą się wybrane fronty/.test(await page.evaluate(() => document.body.innerText)));

  // klocek z palety na kolumnie z szufladami za drzwiami — zmienia ich liczbę, drzwi zostają (rada Ziutka 2026-12-21)
  await start(`p.items[0].cab.H = 1400; p.items[0].cab.levels = [{ h: null, cols: [{ kind: 'doors', doors: 1, hinge: 'left', shelfTargets: [700, null],
    szuflWewn: { n: 1, pole: 0, listwa: 60, front: 170, cof: 3, system: 'vbox' } }] }];`);
  await zakl('szuflady');
  await page.locator('[data-el=mak-klocki-karty] [data-el=mak-klocek][data-id="szu-2"]').click();
  await page.locator('[data-el=mak-wybrany-teraz]').click();
  p = await czekaj(`${KOL}.szuflWewn && ${KOL}.szuflWewn.n === 2`);
  ok('klocek „2 szuflady” — 2 szuflady za drzwiami, drzwi zostają', kol(p).kind === 'doors' && kol(p).szuflWewn?.n === 2 && !(kol(p).drawers || []).length && !kol(p).segmenty, JSON.stringify(kol(p)));
  ok('bez błędów JS', errors.length === 0, errors.join('; '));
} finally { await browser.close(); }
if (bledy) process.exitCode = 1;
