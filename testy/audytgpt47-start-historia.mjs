/* N365 — automatyczny podział i sufit szafy są stanem początkowym projektu. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c) => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Nowy projekt', exact: true }).first().click();
  await page.locator('[data-pole="start-szer"]').fill('4650');
  await page.locator('[data-pole="start-wys"]').fill('2550');
  await page.locator('[data-el="start-rodzaj"][data-v="szafa"]').click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('szafki:projekt'))?.items.length === 2);
  const p = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));
  const przed = await p(), cof = page.getByRole('button', { name: /Cofnij/ }).first();
  ok('N365 kontrola: kreator nadal dzieli szafę na 2325/2325 i dopasowuje wysokość', przed.items.every(x => x.cab.W === 2325 && x.cab.H > 2100 && x.cab.H < 2550));
  ok('N365: przed pierwszą własną edycją Cofnij jest nieaktywne', await cof.isDisabled());
  const nazwa = page.locator('[data-pole="nazwa"]').first();
  await nazwa.fill('Nazwa QA'); await nazwa.press('Enter');
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('szafki:projekt'))?.items[0].cab.name === 'Nazwa QA');
  ok('N365 kontrola: po edycji Cofnij jest aktywne', await cof.isEnabled());
  await cof.click();
  await page.waitForFunction(name => JSON.parse(localStorage.getItem('szafki:projekt'))?.items[0].cab.name === name, przed.items[0].cab.name);
  ok('N365: Cofnij odtwarza gotową geometrię i nie cofa do szafy 4650', JSON.stringify((await p()).items.map(x => x.cab)) === JSON.stringify(przed.items.map(x => x.cab)));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
