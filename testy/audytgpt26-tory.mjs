/* N357: niemożliwa docinka nie trafia do list zakupowych ani wydruku. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const szafa = (name, W, n) => ({ cab: { name, W, H: 2400, D: 600, back: 'hdf',
  plinth: { on: true, height: 100, mode: 'inbody' }, legs: { on: false },
  przesuwne: { on: true, n, podwBoki: { L: true, R: true } },
  levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }],
} });
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1250 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(project => {
    window.__mpKartyOsobno = false;
    localStorage.setItem('mp-tryb', 'techniczny');
    localStorage.setItem('mp:zakresZam', 'projekt');
    localStorage.setItem('szafki:projekt', JSON.stringify(project));
  }, { name: 'QA tory', active: 0, items: [szafa('Za szeroka', 6500, 4), szafa('Poprawna', 6000, 6)] });
  await page.goto(URL, { waitUntil: 'networkidle' });
  const card = name => page.locator('section').filter({ has: page.getByRole('heading', { name, exact: true }) }).first();
  const rozwin = async c => { const t = c.locator('header button[title="Rozwiń sekcję"]').first(); if (await t.count()) await t.click(); };
  const produkty = card('Produkty do zamówienia');
  await rozwin(produkty);
  const tory = txt => (txt.match(/(?:Tor górny GTV|Tor dolny EVO|Maskownica toru dolnego EVO)/g) || []).length;
  const z = await produkty.innerText();
  const rows = (await produkty.locator('tbody tr').allTextContents()).filter(r => tory(r));
  ok('N357 projekt: trzy pozycje tylko z wykonalnej szafy i brak docinki do 6464', rows.length === 3 && rows.every(r => !/6464/.test(r)), JSON.stringify(rows));
  ok('N357 projekt: lista wskazuje nazwę szafy i przyczynę braku torów', /Za szeroka/.test(z) && /6464.*6000/s.test(z));
  await produkty.locator('[data-el=zakres-produkty]').getByRole('button', { name: 'Szafka', exact: true }).click();
  const cab = await produkty.innerText();
  ok('N357 szafka: niemożliwe trzy pozycje pominięte, pozostałe okucia widoczne', tory(cab) === 0 && /Rączka NOVO S/.test(cab));
  const uwagi = card('Uwagi');
  await rozwin(uwagi);
  ok('kontrola: nadal jest przycisk podziału i limit 6000 mm',
    /tor GTV ma najwyżej 6000 mm/.test(await uwagi.innerText()) && await uwagi.getByRole('button', { name: /Podziel.*dwie szafy/i }).count() > 0);
  const quote = card('Wycena');
  await rozwin(quote);
  ok('N357 wycena wprost mówi o niepełnej liście', /Bez torów i maskownicy/.test(await quote.innerText()));
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  const pdf = await page.locator('.print-only').textContent();
  ok('N357 wydruk: brak niewykonalnej docinki, obecna informacja o pominięciu',
    !/dociąć do 6464/.test(pdf) && /pominięto tory i maskownicę/i.test(pdf));
  ok('N357 wydruk: wykonalny komplet i pozostałe okucia nadal dostępne', /Tor górny GTV/.test(pdf) && /Rączka NOVO S/.test(pdf));
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  ok('brak błędów JS', !errors.length, errors.join(' | '));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
