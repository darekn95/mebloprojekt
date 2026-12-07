/* N361 — osie kołków nie mogą leżeć na samej krawędzi ani na sobie. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await page.addInitScript(() => {
    localStorage.setItem('mp-tryb', 'techniczny');
    const szafka = (name, D, distance) => ({ cab: { name, W: 580, H: 720, D, back: 'hdf', shelfMount: 'pins',
      shelfPin: { dFront: distance, dBack: distance },
      levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null, null] }] }],
    } });
    localStorage.setItem('szafki:projekt', JSON.stringify({
      name: 'QA kołki', active: 0, items: [szafka('Krawędź QA', 560, 0), szafka('Płytka QA', 120, 59), szafka('Kontrola QA', 560, 50)],
    }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  const pdf = page.locator('.print-only'), rows = name => pdf.locator('[data-el="wiercenia-druk"]')
    .filter({ hasText: name + ' — wiercenia' }).locator('tr').allTextContents();
  const edge = await rows('Krawędź QA'), close = await rows('Płytka QA'), good = await rows('Kontrola QA');
  ok('N361 przy 0/0 nie drukuje osi kołków na krawędzi płyty', edge.length > 0 && !edge.some(x => /kołek półki/.test(x)));
  ok('N361 PDF wyjaśnia, dlaczego pominięto wiercenia kołków', /Wiercenia kołków pominięto/i.test(await pdf.textContent()));
  const dist = rows => rows.flatMap(x => {
    const m = /kołek półki.*?⌀5, (\d+) i (\d+) mm/.exec(x); return m ? [[+m[1], +m[2]]] : [];
  });
  ok('kontrola: płytka półka z 59/59 nadal używa dotychczasowej korekty rozstawu', dist(close).length >= 2
    && dist(close).every(([a,b]) => a >= 20 && b <= 100 && b-a >= 10), JSON.stringify(dist(close)));
  ok('kontrola: poprawny wymiar 50/50 nie zmienia się', dist(good).some(([a,b]) => a === 50 && b === 510), JSON.stringify(dist(good)));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
