/* N339 — zmiana podświetlonej opcji klawiaturą nie przenosi szafki. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await page.addInitScript(() => {
    localStorage.setItem('mp-tryb', 'techniczny');
    const item = (name, roomId) => ({ roomId, cab: { name, W: 580, H: 720, D: 560, back: 'hdf' } });
    localStorage.setItem('szafki:projekt', JSON.stringify({
      name: 'QA przenieś', active: 0, rooms: [{ id: 'p1', name: 'Pracownia' }, { id: 'p2', name: 'Sypialnia' }, { id: 'p3', name: 'Kuchnia' }],
      items: [item('Przenoszona', 'p1'), item('Zostaje', 'p1'), item('B', 'p2'), item('C', 'p3')],
    }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  const control = page.getByRole('combobox', { name: 'Przenieś do pomieszczenia' });
  if (!(await control.isVisible())) await page.locator('[data-el=pasek-pokoi]').click();
  const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')).items.filter(it => ['Przenoszona', 'Zostaje'].includes(it.cab.name)).map(it => it.roomId));
  await control.focus();
  await control.press('ArrowDown');
  await page.waitForTimeout(1400);
  const a = await state();
  ok('N339 strzałka jedynie wybiera Sypialnię, nie przenosi szafki', a.join() === 'p1,p1' && await control.inputValue() === 'p2', a.join());
  if (a[0] === 'p1') {
    await control.press('ArrowDown');
    await page.locator('[data-el=przenies-do-pokoju-potwierdz]').click();
    await page.waitForTimeout(1400);
    const b = await state();
    ok('kontrola: zatwierdzenie przenosi tylko wybraną szafkę do Kuchni', b.join() === 'p3,p1', b.join());
  }
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
