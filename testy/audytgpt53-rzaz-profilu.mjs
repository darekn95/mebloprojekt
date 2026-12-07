/* N368 — trzy dokładne odcinki 1000 mm nie mieszczą się z rzazem w pręcie 3000 mm. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e='') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — '+e : '')); };
try {
  for (const [W, qty] of [[3127,3],[3007,2]]) {
    const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
    await page.addInitScript(W => {
      localStorage.setItem('mp-tryb', 'techniczny');
      const cab = { name: 'QA szafa', W, H: 2200, D: 600, back: 'none', przesuwne: { on: true, n: 3 },
        plinth: { on: false }, legs: { on: false }, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, shelfTargets: [null] }] }] };
      localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'QA', active: 0,
        items: [{ cab, mat: { board: { name: 'QA duża', thickness: 18, color: '#777777', arkusz: { w: 3500, h: 2100 } } } }] }));
    }, W);
    await page.goto(URL, { waitUntil: 'networkidle' });
    const przed = await page.locator('tr').filter({ hasText: 'A-K18-300' }).allInnerTexts();
    await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    const druk = await page.locator('.print-only tr').filter({ hasText: 'A-K18-300' }).allInnerTexts();
    const zgodne = rows => rows.some(x => new RegExp(qty + '\\s+szt\\.?').test(x) && (qty === 2 || /1000 mm.*2 pełne odcinki\/pręt/.test(x)));
    ok('N368: lista, W' + W + ', profilów ' + qty, zgodne(przed), JSON.stringify(przed));
    ok('N368: PDF, W' + W + ', profilów ' + qty, zgodne(druk), JSON.stringify(druk));
    await page.close();
  }
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
