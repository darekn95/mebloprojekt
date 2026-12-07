/* N355 — oba końce powiązania projektu wczytanego z pliku. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e='') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — '+e : '')); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await page.goto(URL, { waitUntil: 'networkidle' });
  const w = (name, runId) => ({ cab: { name, W: 580, H: 720, D: 560 }, runId });
  const P = { name: 'QA import', active: 0, runs: [{ id: 12, name: 'A' }, { id: 0, name: 'B' }, { id: 's', name: 'C' }],
    items: [w('Dwanaście',12),w('Zero',0),w('Tekst','s'),w('Brak','nie-ma'),w('Wolna',null)] };
  await page.locator('[data-el="wczytaj-plik"] input').setInputFiles({ name: 'qa.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(P)) });
  const btn = page.locator('[data-el="import-zastap"]');
  await btn.waitFor({ timeout: 1800 }).then(() => btn.click(), () => {});
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('szafki:projekt'))?.name === 'QA import');
  const po = await page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));
  ok('N355: liczby 12 i 0 wczytane jako powiązania z właściwymi ciągami', po.items[0].runId === '12' && po.items[1].runId === '0', JSON.stringify(po.items.map(x => x.runId)));
  ok('N355 kontrola: tekst pozostaje, brakujące i puste powiązania stają się wolnostojące', po.items[2].runId === 's' && po.items[3].runId === null && po.items[4].runId === null);
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
