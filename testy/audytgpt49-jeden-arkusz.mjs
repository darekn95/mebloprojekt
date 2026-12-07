/* N337 — sześć formatek na jednym arkuszu w zestawieniu do druku. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e='') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — '+e : '')); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await page.addInitScript(() => {
    localStorage.setItem('mp-tryb', 'techniczny');
    const material = { id: 'mqa', nazwa: 'Arkusz QA jedyny', kolor: '#805f59', grubosc: 18, arkusz: { w: 1000, h: 800 } };
    const extraParts = [[120,202],[178,202],[143,555],[155,555],[656,121],[656,636]].map(([a,b], i) => ({ id: 'e'+i, name: 'QA '+i, a, b, qty: 1, matKey: 'shelf' }));
    const cab = { name: 'QA szafka', W: 580, H: 720, D: 560, grainMatters: true, shelfSameAsBoard: false, extraParts,
      levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, shelfTargets: [null] }] }] };
    localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'QA', active: 0, plyty: [material],
      items: [{ cab, mat: { shelf: { plyta: material.id, name: material.nazwa, thickness: 18, color: material.kolor } } }] }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  const cell = page.locator('.print-only tr').filter({ hasText: 'Arkusz QA jedyny' }).locator('[data-el="pdf-arkuszy"]');
  const szt = await cell.allTextContents();
  ok('N337: PDF pokazuje jeden arkusz wybranej płyty', szt.length === 1 && szt[0].trim() === '1', JSON.stringify(szt));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
