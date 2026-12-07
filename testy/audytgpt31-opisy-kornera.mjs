/* N360: długie, różne opisy nie zlewają się w eksportowanej liście. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const prefix = 'Maskownica dekoracyjna prawa nad wysoką zabudową kuchenną — ';
const names = [prefix + 'NAD OKNEM', prefix + 'POD OKNEM', 'Kontrola prosta'];
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await page.addInitScript(names => {
    window.__mpKartyOsobno = false;
    localStorage.setItem('mp-tryb', 'techniczny');
    localStorage.setItem('szafki:projekt', JSON.stringify({
      name: 'QA opisy', active: 0,
      items: [{ cab: { name: 'A', W: 580, H: 720, D: 560, back: 'hdf',
        extraParts: names.map(name => ({ name, a: 390, b: 170, qty: 1, matKey: 'board', edges: {} })) } }],
    }));
  }, names);
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.locator('[data-el=korner-otworz]').first().click();
  await page.locator('[data-el=korner-tekst]').click();
  const csv = (await page.locator('[data-el=korner-csv]').inputValue()).trimEnd().split(/\r?\n/).map(x => x.split(';'));
  const long = csv.filter(x => x[4].startsWith('Maskownica dekoracyjna'));
  ok('N360 dwa oddzielne wiersze z rozróżnialną widoczną nazwą',
    long.length === 2 && long[0][4] !== long[1][4] && long.every(x => x[4].length <= 30), JSON.stringify(long.map(x => x[4])));
  const legenda = page.locator('[data-el=korner-skroty]');
  if (await legenda.count()) await legenda.locator('summary').click();
  ok('N360 legenda łączy oba skróty z pełnymi nazwami', await legenda.count() === 1 &&
    names.slice(0, 2).every(name => name.length > 50)
    && (await page.locator('[data-el=korner-skroty]').innerText()).includes('NAD OKNEM')
    && (await page.locator('[data-el=korner-skroty]').innerText()).includes('POD OKNEM'));
  ok('N360 panel nie obiecuje pełnego Info2 ponad limit',
    /Info2.*50/.test(await page.locator('[data-el=korner-dlugie]').innerText()));
  ok('kontrola: format 28 kolumn, ilości i krótki opis bez zmian', csv.every(x => x.length === 28) &&
    csv.some(x => x[4] === names[2] && Number(x[3]) === 1 && x[17] === '') && long.every(x => x[17].length <= 50));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
