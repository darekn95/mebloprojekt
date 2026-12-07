/* N348: akcja Uwagi przenosi do widocznego pola głębokości także w Makiecie. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
try {
  for (const tryb of ['prosta', 'szczegolowa', 'techniczny']) {
    const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
    await page.addInitScript(mode => {
      localStorage.setItem('mp-tryb', mode);
      localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'QA fokus', active: 0,
        items: [{ cab: { name: 'A', W: 640, H: 720, D: 70, back: 'hdf', legs: { on: true, height: 100 },
          levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }],
        } }] }));
    }, tryb);
    await page.goto(URL, { waitUntil: 'networkidle' });
    if (tryb !== 'techniczny') await page.locator('[data-el="makieta"] nav [data-zakl="polki"]').click();
    await page.getByRole('button', { name: 'Popraw głębokość', exact: true }).first().click();
    const sel = tryb === 'techniczny' ? '[data-el="pole-glebokosc"] input' : '[data-el="makieta"] input[data-pole="D"]';
    await page.waitForFunction(s => document.activeElement?.matches(s), sel, {timeout: 2000}).catch(() => {});
    const active = await page.evaluate(s => {
      const a = document.activeElement; return !!a?.matches(s) && a.getClientRects().length > 0;
    }, sel);
    ok('N348 ' + tryb + ': fokus na widocznym polu głębokości i tryb bez zmian',
      active && await page.evaluate(() => localStorage.getItem('mp-tryb')) === tryb);
    if (active) {
      await page.locator(sel).fill('170');
      await page.locator(sel).press('Tab');
      await page.waitForFunction(() => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.D === 170);
      ok('kontrola ' + tryb + ': wpis z pola zapisuje się w modelu', true);
    }
    await page.close();
  }
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
