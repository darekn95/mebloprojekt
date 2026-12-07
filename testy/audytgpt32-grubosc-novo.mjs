/* N367: płyta wypełnienia ma pasować do wybranego profilu NOVO S (18). */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const fixture = gr => ({ name: 'QA NOVO', active: 0, items: [{ cab: { name: 'Szafa', W: 1800, H: 2200, D: 600, back: 'hdf',
  frontSameAsBoard: false, przesuwne: { on: true, n: 2 },
  levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }],
}, mat: { front: { name: 'Płyta QA frontu', thickness: gr, color: '#b48766' } } }] });
try {
  const cases = [];
  for (const [gr, korpus] of [[25, 18], [18, 18], [18, 25]]) {
    const page = await browser.newPage({ viewport: { width: 1500, height: 1250 } });
    const model = fixture(gr);
    model.items[0].mat.board = { name: 'Korpus', thickness: korpus, color: '#d8c3a0' };
    await page.addInitScript(project => {
      window.__mpKartyOsobno = false;
      localStorage.setItem('mp-tryb', 'techniczny');
      localStorage.setItem('szafki:projekt', JSON.stringify(project));
    }, model);
    await page.goto(URL, { waitUntil: 'networkidle' });
    const text = await page.locator('body').innerText();
    await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    const pdf = await page.locator('.print-only').textContent();
    cases.push({ text, pdf });
    await page.close();
  }
  const msg = /płyta 25 mm.*NOVO S.*płytę 18 mm/i;
  ok('N367 płyta 25 mm: błąd z propozycją udokumentowanej płyty 18 mm',
    msg.test(cases[0].text));
  ok('N367 wydruk: ostrzeżenie o niezgodnym wypełnieniu również w zestawieniu',
    msg.test(cases[0].pdf));
  ok('kontrola: płyta 18 mm bez ostrzeżenia, wypełnienie i okucia jak wcześniej',
    !/nie pasuje do profilu/.test(cases[1].text + cases[1].pdf)
    && /Wypełnienie drzwi przesuwnych/.test(cases[1].pdf) && /A-R18NOVS-270/.test(cases[1].pdf));
  ok('kontrola: korpus 25 mm z osobnym frontem 18 mm nie jest niezgodnym wypełnieniem',
    !/nie pasuje do profilu/.test(cases[2].text + cases[2].pdf));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
