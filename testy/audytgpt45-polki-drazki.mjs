/* N345 — wyrównanie półek nie przenosi i nie usuwa drążków. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c) => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l); };
try {
  for (const [tryb, blokada] of [['prosta', false], ['szczegolowa', false], ['szczegolowa', true]]) {
    const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
    await page.addInitScript(([t, b]) => {
      localStorage.setItem('mp-tryb', t);
      const kol = (shelfTargets, drazki = []) => ({ kind: 'doors', doors: 1, shelfTargets, drazki });
      const cab = { name: 'QA szafa', W: 1150, H: 1900, D: 560, levels: [{ h: null,
        cols: [kol([510, 530, null], b ? [0,2] : [0,1]), kol(b ? [555, null] : [555, 575, null])] }] };
      localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'QA', active: 0, items: [{ cab }] }));
    }, [tryb, blokada]);
    await page.goto(URL, { waitUntil: 'networkidle' });
    await page.locator('[data-el="makieta"] nav [data-zakl="polki"]').click();
    await page.locator('[data-el="mak-kol-wybor"] [title="kolumna 1"]').click();
    const rowno = page.locator('[data-el="mak-polki-rowno"][data-v="1"]');
    if (blokada) {
      ok('N345: mniej wnęk i drążek w ostatniej — blokada z wyjaśnieniem',
        !await rowno.count() && /zabraknie wnęki na drążek/.test(await page.locator('[data-el="mak-kolumna"]').first().innerText()));
    } else {
      await rowno.click();
      await page.waitForFunction(() => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0].shelfTargets[0] === 555);
      const k = await page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0]);
      ok(tryb + ': półki wyrównane do 555/575', JSON.stringify(k.shelfTargets) === '[555,575,null]');
      ok(tryb + ': oba drążki nadal w pierwszej i drugiej wnęce', JSON.stringify(k.drazki) === '[0,1]');
    }
    await page.close();
  }
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
