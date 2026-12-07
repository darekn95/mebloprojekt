/* N373 — jeden ruch, jedno Cofnij/Ponów; Esc nadal wybiera tylko tę szafkę. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const item = (name, runId) => ({ runId, roomId: 'p1', cab: { name, W: 580, H: 720, D: 560, back: 'hdf' } });
const seed = { name: 'QA N373', active: 1, rooms: [{ id: 'p1', name: 'Kuchnia' }],
  runs: [{ id: 'd', roomId: 'p1', name: 'Ściana 1', H: 720, wallW: 3000, tier: 'dolny' },
    { id: 'g', roomId: 'p1', name: 'Górny', H: 720, wallW: 3000, tier: 'gorny', wall: 'd', clearance: 120 }],
  items: [item('Dolna', 'd'), item('G1', 'g'), item('G2', 'g')] };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(project => {
    localStorage.setItem('mp-tryb', 'prosta');
    localStorage.setItem('mp-mak-zoom', JSON.stringify({ pow: false, z: 1 }));
    localStorage.setItem('szafki:projekt', JSON.stringify(project));
  }, seed);
  await page.goto(URL, { waitUntil: 'networkidle' });
  const state = () => page.evaluate(() => {
    const p = JSON.parse(localStorage.getItem('szafki:projekt'));
    return [p.runs.find(r => r.id === 'g').H, ...p.items.map(it => it.cab.H)].join(',');
  });
  const pole = page.locator('[data-pole="H"]').first();
  const edycja = async v => { await pole.fill(String(v)); await pole.press('Enter'); };
  const dialog = page.getByRole('dialog', { name: 'Wysokość w ciągu' });
  await edycja(850);
  await dialog.locator('[data-wys=ciag]').click();
  await page.waitForTimeout(1400);
  const po = await state();
  ok('N373 obie górne i ciąg mają 850; dolna nadal 720', po === '850,720,850,850', po);
  await page.keyboard.press('Control+z');
  await page.waitForTimeout(1400);
  const undo = await state();
  ok('N373 jedno Cofnij przywraca obie wysokości i wysokość ciągu', undo === '720,720,720,720', undo);
  await page.keyboard.press('Control+Shift+z');
  await page.waitForTimeout(1400);
  const redo = await state();
  ok('N373 jedno Ponów odtwarza całą operację', redo === po, redo);
  await edycja(800);
  await dialog.waitFor();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(1400);
  const esc = await state();
  ok('kontrola: Esc nadal zatwierdza tylko zaznaczoną szafkę', esc === '850,720,800,850', esc);
  ok('brak błędów JS', !errors.length, errors.join(' | '));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
