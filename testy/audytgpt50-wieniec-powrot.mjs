/* N334 — wyłączenie wspólnej góry przywraca uprzednią konstrukcję szafek. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e='') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — '+e : '')); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await page.addInitScript(() => { localStorage.setItem('mp-tryb', 'techniczny'); });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => {
    const cab = (name, j) => ({ name, W: 600, H: 720, D: 560, joints: { topL: j, topR: j }, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, shelfTargets: [null] }] }] });
    localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'QA', active: 0, runs: [{ id: 'a', name: 'A', worktop: false }],
      items: [{ cab: cab('A bez wieńca', 'none'), runId: 'a' }, { cab: cab('B z wieńcem', 'between'), runId: 'a' }] }));
  });
  await page.reload({ waitUntil: 'networkidle' });
  const click = async on => {
    await page.getByText('Wspólny wieniec z płyty na całym ciągu', { exact: true }).first().click();
    await page.waitForFunction(on => !!JSON.parse(localStorage.getItem('szafki:projekt')).runs[0].wspolnyWieniec === on, on);
    return page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));
  };
  const wl = await click(true);
  ok('N334 kontrola: oba korpusy korzystają ze wspólnej płyty', wl.items.every(it => it.cab.top.zCiagu));
  await page.reload({ waitUntil: 'networkidle' });
  const po = await click(false);
  ok('N334: brak wieńca wraca po ponownym wczytaniu', po.items[0].cab.joints.topL === 'none' && po.items[0].cab.joints.topR === 'none');
  ok('N334 kontrola: indywidualny wieniec sąsiada nadal jest między bokami', po.items[1].cab.joints.topL === 'between' && po.items[1].cab.joints.topR === 'between');
  const list = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Formatki do zamówienia', exact: true }) }).first();
  const rows = await list.locator('tbody tr').allTextContents();
  ok('N334: formatki A bez wieńca, boki na pełne 720 mm', rows.some(x => /^Bok.*720.*560/.test(x)) && !rows.some(x => /^Wieniec/.test(x)), JSON.stringify(rows));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
