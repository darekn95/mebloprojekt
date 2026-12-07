/* N335 — lokalne osie wierceń na formatce półki nad klapą. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e='') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — '+e : '')); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await page.addInitScript(() => {
    localStorage.setItem('mp-tryb', 'techniczny');
    const cab = { name: 'QA szafka', W: 1160, H: 840, D: 560, shelfMount: 'confirmat',
      levels: [{ h: null, cols: [
        { kind: 'doors', doors: 1, shelfTargets: [null] },
        { kind: 'doors', doors: 1, shelfTargets: [410, null], podzial: [0],
          segmenty: [{ doors: 1, klapa: 'gora', silowniki: 2 }, { kind: 'doors', doors: 0 }] },
      ] }] };
    localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'QA', active: 0, items: [{ cab }] }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  const tabela = page.locator('.print-only [data-el="wiercenia-druk"]');
  const zap = await tabela.locator('tr').filter({ hasText: /Półka 1 kolumny 2 \(stała, nad klapą\).*zawias klapy/ }).allTextContents();
  ok('N335: zawiasy na prawej półce mają lokalny punkt odniesienia', zap.length > 0 && zap.every(x => /od lewej krawędzi tej półki/.test(x)), JSON.stringify(zap));
  const coords = await tabela.locator('tr').filter({ hasText: /Półka 1 kolumny 2 \(stała, nad klapą\).*zawias klapy/ }).locator('td').allTextContents();
  ok('N335: na półce 553 mm osie są w polu formatki', coords.includes("93, 469"), JSON.stringify(coords));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
