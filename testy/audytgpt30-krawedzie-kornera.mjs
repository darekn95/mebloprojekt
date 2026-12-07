/* N340: dwa boki są odróżnialne, a opis zgadza się z kolumnami Kornera. */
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
      name: 'QA krawędzie', active: 0,
      items: [{ cab: { name: 'A', W: 580, H: 720, D: 560, back: 'hdf',
        levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [200, null] }] }] },
        mat: { board: { name: 'Płyta', thickness: 18, color: '#d8c3a0' } } }],
    }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.locator('[data-el=korner-otworz]').first().click();
  await page.locator('[data-el=korner-tekst]').click();
  const marker = page.locator('[data-el="sloje-formatki"][data-nazwa^="Półka"]').first();
  const row = marker.locator('xpath=ancestor::tr');
  const label = await marker.getAttribute('data-nazwa');
  const chips = row.getByRole('button', { name: /^bok / });
  const a = chips.first(), b = chips.nth(1);
  const a0 = await a.innerText(), b0 = await b.innerText();
  ok('N340 etykiety boków są różne', a0 !== b0, a0 + ' / ' + b0);
  const csv = async () => {
    const txt = await page.locator('[data-el=korner-csv]').inputValue();
    return txt.trimEnd().split(/\r?\n/).map(x => x.split(';')).find(x => x[4] === label);
  };
  await marker.locator('[data-sloje=dl]').click();
  const p0 = await csv();
  await a.click();
  const p1 = await csv();
  await a.click();
  await b.click();
  const p2 = await csv();
  const delta = (x, y) => [5, 6, 7, 8].filter(i => x[i] !== y[i]).join(',');
  ok('N340 przy słojach wzdłuż boki odpowiadają górze i dołowi CSV',
    p0?.length === 28 && delta(p0, p1) === '7' && delta(p0, p2) === '8'
    && /górna/.test(await a.getAttribute('title')) && /dolna/.test(await b.getAttribute('title')));
  await b.click();
  await marker.locator('[data-sloje=szer]').click();
  const q0 = await csv();
  await a.click();
  const q1 = await csv();
  ok('kontrola: obrót słojów aktualizuje opis boku i nadal zmienia wyłącznie lewą kolumnę',
    q0?.length === 28 && delta(q0, q1) === '5' && /lewa/.test(await a.getAttribute('title')));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
