/* N356 — ręczne słoje wypełnienia NOVO S, bez oklejania krawędzi w profilach. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c) => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1250 } });
  await page.addInitScript(() => {
    window.__mpKartyOsobno = false;
    localStorage.setItem('mp-tryb', 'techniczny');
    const cab = { name: 'Szafa QA', W: 1800, H: 2200, D: 600, grainMatters: true, przesuwne: { on: true, n: 2 },
      levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, shelfTargets: [null] }] }] };
    localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'QA', active: 0, items: [{ cab }] }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  const nazwa = 'Wypełnienie drzwi przesuwnych';
  const wiersz = page.locator('tr').filter({ has: page.getByRole('button', { name: nazwa, exact: true }) }).first();
  const sloj = v => wiersz.locator('[data-sloje="' + v + '"]');
  const csvWyp = async () => {
    const csv = page.locator('[data-el="korner-csv"]');
    if (!await page.locator('[data-el="korner"]').count()) { await page.locator('[data-el="korner-otworz"]').first().click(); await page.locator('[data-el="korner-tekst"]').first().waitFor(); await page.waitForTimeout(500); }
    if (!await csv.count()) await page.locator('[data-el="korner-tekst"]').first().click();
    return (await csv.first().inputValue()).split(/\r?\n/).map(x => x.split(';')).find(x => x[4]?.startsWith(nazwa));
  };
  const przed = await csvWyp();
  ok('N356 kontrola: domyślnie wzdłuż', /bg-teal-700/.test(await sloj('dl').getAttribute('class')));
  await sloj('szer').click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.sloje?.['Wypełnienie drzwi przesuwnych'] === 'szer');
  ok('N356: po zmianie aktywne „w poprzek”', /bg-teal-700/.test(await sloj('szer').getAttribute('class')));
  ok('N356: zamiast niedziałających przycisków jest zasada okleiny NOVO S',
    /Bez okleiny — krawędzie w profilach NOVO S/.test(await wiersz.innerText())
    && !await wiersz.locator('button[title*="aby okleić"]').count());
  const po = await csvWyp();
  ok('N356: CSV zamienia osie zgodnie ze słojami i nie dodaje obrzeży',
    !!przed && !!po && +po[1] < +po[2] && przed[1] === po[2] && przed[2] === po[1] && po.slice(5,9).every(x => x === ''));
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  const wydruk = page.locator('.print-only tr').filter({ hasText: nazwa });
  ok('N356: wydruk pokazuje nowe usłojenie', (await wydruk.allTextContents()).some(t => /w poprzek/i.test(t)));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
