/* N352: przycisk poprawy zmniejsza rzeczywistą szczelinę, nie pogarsza jej. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await page.addInitScript(() => {
    localStorage.setItem('mp-tryb', 'techniczny');
    const col = { kind: 'doors', doors: 1, w: null, shelfTargets: [null] };
    localStorage.setItem('szafki:projekt', JSON.stringify({
      name: 'QA szczelina', active: 0,
      items: [{ cab: { name: 'A', W: 1100, H: 720, D: 560, back: 'hdf', frontMode: 'overlay', gaps: { divOverlay: 4 },
        levels: [{ h: null, cols: [col, col] }] }, mat: { board: { thickness: 18, color: '#d8c3a0', name: 'Płyta' } } }],
    }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  const note = page.locator('li').filter({ hasText: /Szczelina nad przegrodą to 10 mm/ }).first();
  const buttons = await note.getByRole('button').allTextContents();
  ok('N352 przy 10 mm jest jedna korekta do 7 mm nałożenia', buttons.filter(x => /nałożenie/.test(x)).length === 1
    && buttons.some(x => /Zwiększ nałożenie do 7 mm/.test(x)) && !buttons.some(x => /Zmniejsz nałożenie/.test(x)), JSON.stringify(buttons));
  const b = note.getByRole('button', { name: 'Zwiększ nałożenie do 7 mm', exact: true });
  if (await b.count()) await b.click();
  const h = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Uwagi', exact: true }) }).first();
  await page.waitForTimeout(1400);
  const ov = await page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.gaps.divOverlay);
  const txt = await h.innerText().catch(() => '');
  ok('kontrola: po kliknięciu zostaje szczelina 4 mm (18 − 2 × 7), uwaga znika',
    18 - 2 * ov === 4 && !/Szczelina nad przegrodą.*powyżej/.test(txt), String(ov));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
