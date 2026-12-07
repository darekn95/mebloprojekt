/* N347: brak prowadnicy nie może drukować planu jej montażu. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await page.addInitScript(() => {
    localStorage.setItem('mp-tryb', 'techniczny');
    const szafka = (name, D) => ({ cab: { name, W: 580, H: 720, D, back: 'hdf',
      levels: [{ h: null, cols: [{ kind: 'drawers', drawerMode: 'overlay', drawers: [{ system: 'vbox', h: 'auto', nl: null }] }] }],
    } });
    localStorage.setItem('szafki:projekt', JSON.stringify({
      name: 'QA NL', active: 0, items: [szafka('Płytka QA', 150), szafka('Pełna QA', 560)],
    }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  const print = page.locator('.print-only');
  const tabela = name => print.locator('[data-el="wiercenia-druk"]').filter({ hasText: name + ' — wiercenia' });
  const aRows = await tabela('Płytka QA').locator('tr').allTextContents();
  const bRows = await tabela('Pełna QA').locator('tr').allTextContents();
  const tor = /prowadnic\w*[^.]{0,100}NL [1-9]/i;
  ok('N347 płytka szafka nie drukuje żadnego wiersza prowadnicy NL 0', aRows.length > 0 && !aRows.some(x => /NL 0/.test(x)));
  ok('N347 wydruk ostrzega, że nie dobrano prowadnicy', /nie dobrano prowadnicy/i.test(await print.textContent()));
  ok('kontrola: wykonalna prowadnica ma nadal wiercenia z dodatnim NL', bRows.some(x => tor.test(x)), JSON.stringify(bRows.filter(x => /prowadni/i.test(x))));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
