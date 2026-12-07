/* N332–N333: edycja sufitu i bezpieczna propozycja blendy. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c) => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await page.addInitScript(() => {
    localStorage.setItem('mp-tryb', 'techniczny');
    const cab = (name, H) => ({ name, W: 600, H, D: 560, hangerMode: 'listwa', legs: { on: false },
      plinth: { on: false }, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, shelfTargets: [null] }] }] });
    localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'QA sufit', active: 1,
      runs: [{ id: 'a', name: 'Ściana A', ceiling: 2600 }, { id: 'g', tier: 'gorny', wall: 'a', clearance: 0, ceiling: 2600 },
        { id: 'b', name: 'Ściana B', ceiling: 2400 }],
      items: [{ cab: cab('A1', 720), runId: 'a' }, { cab: cab('G1', 350), runId: 'g' }, { cab: cab('B1', 700), runId: 'b' }] }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  const field = page.locator('#ciag-meblowy label').filter({ hasText: 'Wysokość pomieszczenia' }).locator('input');
  const save = async h => {
    await field.fill(String(h));
    await field.press('Tab');
    await page.waitForFunction(h => JSON.parse(localStorage.getItem('szafki:projekt')).runs.some(r => r.id === 'g' && r.ceiling === h), h);
    return page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));
  };
  const nisko = await save(900);
  ok('N332: Techniczny zapisuje tę samą wysokość górze i dołowi', nisko.runs[0].ceiling === 900 && nisko.runs[1].ceiling === 900);
  ok('N332: niezależna ściana B nie zmienia wysokości', nisko.runs[2].ceiling === 2400);
  await save(1080);
  const msg = page.getByText(/Nie ma miejsca na automatyczną blendę 100 mm bez kolizji z dołem/);
  ok('N333: 10 mm luzu nie daje przycisku na niewykonalne 100 mm', await msg.count() > 0
    && await page.getByRole('button', { name: /Blenda 100 mm do sufitu — szafki górne niżej/ }).count() === 0);
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
