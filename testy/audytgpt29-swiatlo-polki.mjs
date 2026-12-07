/* N343: wpis powyżej dostępnego światła nie jest po cichu korygowany. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    localStorage.setItem('mp-tryb', 'prosta');
    localStorage.setItem('mp-mak-zoom', JSON.stringify({ pow: false, z: 1 }));
    localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'QA N343', active: 0,
      items: [{ cab: { name: 'Półki', W: 580, H: 720, D: 560, back: 'hdf',
        levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [200, null] }] }],
      } }] }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.locator('[data-el="makieta"] nav [data-zakl="polki"]').click();
  const shelf = page.locator('[data-el="makieta-szafka"] [data-u="polka"][data-k="0"]').first();
  const dialog = page.locator('[data-el="mak-swiatlo"]');
  const otworz = () => shelf.click({ button: 'right' });
  const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0].shelfTargets[0]);
  await otworz();
  const bottom = dialog.locator('[data-el="mak-swiatlo-pole"]'), top = dialog.locator('[data-el="mak-swiatlo-nad"]');
  const suma = Number(await bottom.inputValue()) + Number(await top.inputValue());
  const initial = await state();
  ok('N343 przed wpisem pokazuje dopuszczalny zakres', /60\s*[–-]\s*606 mm/.test(await dialog.innerText()));
  await bottom.fill('900');
  await dialog.getByRole('button', { name: 'OK', exact: true }).click();
  await page.waitForTimeout(1400);
  const stayed = await dialog.count();
  const after = await state();
  ok('N343 zbyt duży wpis przez OK pozostaje do poprawy i nie jest zapisywany',
    stayed === 1 && after === initial && await dialog.getByRole('alert').count() === 1, String(after));
  if (!stayed) await otworz();
  // Poprawna wartość nad półką nadal zmienia wyłącznie położenie półki.
  await top.fill('310');
  await top.press('Enter');
  await page.waitForTimeout(1400);
  const afterTop = await state();
  ok('kontrola: Enter przy poprawnym świetle nad półką zachowuje drugą część sumy', afterTop === suma - 310, String(afterTop));
  await otworz();
  await top.fill('1');
  await top.press('Enter');
  await page.waitForTimeout(1400);
  ok('N343 za małe światło nad półką także odrzucone po Enter',
    await dialog.getByRole('alert').count() === 1 && await state() === afterTop);
  ok('brak błędów JS', !errors.length, errors.join(' | '));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
