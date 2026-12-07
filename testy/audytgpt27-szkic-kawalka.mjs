/* N362: niezapisany kawałek płyty należy tylko do bieżącego projektu. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const project = name => ({ name, active: 0, items: [{ cab: { name, W: 580, H: 720, D: 560, back: 'hdf' },
  mat: { board: { name: 'Płyta', thickness: 18, color: '#d8c3a0' } } }] });
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1250 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(proj => {
    window.__mpKartyOsobno = false;
    localStorage.setItem('mp-tryb', 'techniczny');
    localStorage.setItem('szafki:projekt', JSON.stringify(proj));
  }, project('Źródłowy'));
  await page.goto(URL, { waitUntil: 'networkidle' });
  const rozkroj = page.locator('#rozkroj');
  const draft = rozkroj.locator('[data-el="resztka-formularz"]');
  const nowy = async (w, h) => {
    await rozkroj.getByRole('button', { name: '+ mam własny kawałek tej płyty', exact: true }).first().click();
    await draft.getByTitle('długość', { exact: true }).fill(w);
    await draft.getByTitle('szerokość', { exact: true }).fill(h);
  };
  const importuj = async () => {
    await page.locator('[data-el="wczytaj-plik"] input').setInputFiles({
      name: 'qa-projekt.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(project('Docelowy'))),
    });
    await page.locator('[data-el=import-oferta]').waitFor();
  };
  await nowy('1000', '800');
  await importuj();
  await page.locator('[data-el=import-anuluj]').click();
  ok('kontrola: anulowanie importu zachowuje szkic', await draft.getByTitle('długość', { exact: true }).inputValue() === '1000');
  await importuj();
  await page.locator('[data-el=import-zastap]').click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('szafki:projekt') || '{}').name === 'Docelowy');
  await rozkroj.getByText('Płyty do zamówienia', { exact: true }).waitFor();
  const n = await draft.count();
  ok('N362 zastąpienie projektu usuwa stary szkic, mimo tej samej płyty', n === 0);
  if (n) await draft.getByRole('button', { name: 'Anuluj', exact: true }).click();
  await nowy('1200', '850');
  await draft.getByRole('button', { name: 'Dodaj', exact: true }).click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('szafki:projekt') || '{}').resztki?.length === 1);
  const piece = await page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')).resztki[0]);
  ok('kontrola: nowy kawałek daje się zapisać normalnie', piece.w === 1200 && piece.h === 850 && piece.qty === 1, JSON.stringify(piece));
  ok('brak błędów JS', !errors.length, errors.join(' | '));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
