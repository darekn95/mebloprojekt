/* N370: dokładność długości nie jest grubością taśmy. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await page.addInitScript(() => {
    window.__mpKartyOsobno = false;
    localStorage.setItem('mp-tryb', 'techniczny');
    localStorage.setItem('szafki:projekt', JSON.stringify({
      name: 'QA obrzeże', active: 0, items: [{ cab: { name: 'A', W: 580, H: 720, D: 560, back: 'hdf' } }],
    }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  const title = page.getByRole('heading', { name: 'Wycena', exact: true }); await title.click();
  const c = page.locator('section').filter({ has: title });
  const e = c.locator('tr').filter({ hasText: /Obrzeże 22 × 2 mm/ });
  const front = (await e.locator('td').first().innerText()).replace(/\s+/g, ' ');
  ok('N370 rozróżnia taśmę 2 mm i dokładność pomiaru długości 1 mm',
    /22 × 2 mm/.test(front) && /długość.*z dokładnością do 1 mm/.test(front) && !/materiał do 1 mm/.test(front), front);
  const a = front.match(/([\d.,]+) mb krawędzi.*\((\d+) bok/);
  const num = s => Number(s.trim().replace(',', '.').match(/^[0-9.]+/)?.[0]);
  const mb = num(await e.locator('td').nth(1).innerText());
  ok('kontrola: metry nadal są sumą krawędzi i 9 cm na bok',
    !!a && Math.abs(mb - (num(a[1]) + Number(a[2]) * 0.09)) < 0.0011, String(mb));
  const service = c.locator('tr').filter({ hasText: /^Oklejanie prostoliniowe/ }).first();
  const svc = num(await service.locator('td').nth(1).innerText());
  ok('kontrola: usługa nadal jest osobnym wierszem i pełnymi metrami w górę', svc === Math.ceil(mb - 1e-9), String(svc));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
