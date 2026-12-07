/* N338: etykieta nie powinna wyjść poza swoją formatkę na ekranie ani w wydruku. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await page.addInitScript(() => {
    window.__mpKartyOsobno = false;
    localStorage.setItem('mp-tryb', 'techniczny');
    localStorage.setItem('szafki:projekt', JSON.stringify({
      name: 'QA podpisy', active: 0,
      items: [{ cab: { name: 'A', W: 580, H: 720, D: 560, back: 'hdf', grainMatters: true,
        extraParts: ['Maskownica kuchenna prawa pod zabudowę z gniazdkiem', 'Wypełnienie szerokie pod okap wiszący prawa strona', 'Kontrola'].map(
          name => ({ name, a: 390, b: 170, qty: 1, matKey: 'board', edges: {} })).concat(
            { name: 'Kontrola dłuższego podpisu', a: 600, b: 170, qty: 1, matKey: 'board', edges: {} }),
      } }],
    }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  const wymiary = sel => page.locator(sel).evaluateAll(els => els.map(el => {
    const rect = el.parentElement.querySelector(':scope > rect'), labels = [...el.querySelectorAll('text')];
    const nazwa = labels.find(e => /^(Maskownica|Wypełnieni|Kontrola)/.test(e.textContent.trim()));
    if (!rect || !nazwa) return null;
    const r = rect.getBoundingClientRect(), l = nazwa.getBoundingClientRect();
    return { text: nazwa.textContent, w: r.width, over: Math.max(r.left - l.left, l.right - r.right), wymiary: labels[0].textContent };
  }).filter(Boolean));
  await page.locator('#rozkroj').getByText('Płyty do zamówienia', { exact: true }).waitFor();
  const screen = await wymiary('#rozkroj [data-el=podpis-formatki]');
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  await page.emulateMedia({ media: 'print' });
  const pdf = await wymiary('.print-only [data-el=podpis-formatki]');
  for (const [label, rows] of [['ekran', screen], ['wydruk', pdf]]) {
    const long = rows.filter(r => /Maskownica|Wypełnieni/.test(r.text));
    ok('N338 ' + label + ': długie podpisy pozostają w obrębie formatki',
      long.length === 2 && long.every(r => r.w > 0 && r.over <= 1), JSON.stringify(long));
    ok('kontrola ' + label + ': krótka nazwa i wymiary pozostają czytelne',
      rows.some(r => r.text === 'Kontrola' && /390×170/.test(r.wymiary) && r.over <= 1));
    ok('kontrola ' + label + ': średnia nazwa na 600 mm nie jest niepotrzebnie skracana',
      rows.some(r => r.text === 'Kontrola dłuższego podpisu' && /600×170/.test(r.wymiary) && r.over <= 1));
  }
  ok('kontrola: pełne nazwy pozostają w tabelach wydruku',
    /Maskownica kuchenna prawa pod zabudowę z gniazdkiem/.test(await page.locator('.print-only').textContent()));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
