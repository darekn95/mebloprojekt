/* N354: puste pole nie może zmienić wymiaru całego ciągu. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => {
  if (!c) bledy++;
  console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
};

try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1250 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    localStorage.setItem('mp-tryb', 'techniczny');
    localStorage.setItem('szafki:projekt', JSON.stringify({
      name: 'QA N354', active: 0,
      runs: [{ id: 'c1', name: 'Ściana 1', wallW: 2600, gap: 0, H: 720, D: 560 }],
      items: Array.from({ length: 4 }, (_, i) => ({
        ...(i < 3 ? { runId: 'c1' } : {}),
        cab: { name: 'S' + (i + 1), W: 580, H: 720, D: 560, back: 'hdf' },
      })),
    }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  const card = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Ciąg meblowy', exact: true }) });
  const h = card.getByRole('spinbutton', { name: /^Wysokość/ });
  const d = card.getByRole('spinbutton', { name: /^Głębokość/ }).filter({ visible: true }).first();
  const state = () => page.evaluate(() => {
    const p = JSON.parse(localStorage.getItem('szafki:projekt'));
    return [p.runs[0].H, p.runs[0].D, p.items.map(it => [it.cab.H, it.cab.D])];
  });
  const expected = (H, D) => [H, D, [[H, D], [H, D], [H, D], [720, 560]]];
  const check = async (label, H, D) => {
    const s = await state();
    ok(label, JSON.stringify(s) === JSON.stringify(expected(H, D)), JSON.stringify(s));
  };
  await h.fill('');
  await h.press('Tab');
  await page.waitForTimeout(1400);
  await check('N354 wyczyszczenie wysokości nie zapisuje 1 mm', 720, 560);
  await d.fill('');
  await d.press('Tab');
  await page.waitForTimeout(1400);
  await check('N354 kontrola głębokości: wyczyszczenie nie zmienia szafek', 720, 560);
  await h.fill('800');
  await h.press('Tab');
  await d.fill('525');
  await d.press('Tab');
  await page.waitForTimeout(1400);
  await check('ważne wymiary nadal zmieniają cały ciąg, ale nie szafkę niezależną', 800, 525);
  ok('brak błędów JS', !errors.length, errors.join(' | '));
} finally {
  await browser.close();
}
process.exitCode = bledy ? 1 : 0;
