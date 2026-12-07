/* N351 — podpis arkusza nie zmienia ręcznie wybranych kodów Kornera. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e='') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — '+e : '')); };
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await page.addInitScript(() => {
    window.__mpKartyOsobno = false;
    localStorage.setItem('mp-tryb', 'techniczny');
    const cab = (name, W) => ({ name, W, H: 720, D: 560, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, shelfTargets: [null] }] }] });
    const board = { name: 'Płyta', color: '#d8c3a0', thickness: 18 };
    localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'QA', active: 0, items: [{ cab: cab('A', 580), mat: { board } }, { cab: cab('B', 650), mat: { board } }],
      korner: { 'Płyta|#d8c3a0||18': { kod: 'QATESTPLATE', obrzeze: 'QATESTEDGE' },
        'Istniejąca|#d8c3a0||18': { kod: 'QAOTHER', obrzeze: 'QAOTHEREDGE' } } }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.locator('[data-el="zakres-formatki"]').getByRole('button', { name: 'Projekt', exact: true }).click();
  await page.locator('[data-el="korner-otworz"]').first().click();
  await page.waitForTimeout(500);
  await page.locator('[data-el="korner-tekst"]').first().click();
  const csv = async () => (await page.locator('[data-el="korner-csv"]').inputValue()).split(/\r?\n/).map(x => x.split(';'));
  const check = (rows, code, edge, cabinet) => rows.some(x => x[0] === code && x.slice(5,9).includes(edge) && x[16] === cabinet);
  const rename = async name => {
    if (!await page.locator('[data-el="mat-nazwa"][data-k="board"]').count()) await page.locator('#karta-plyty').getByRole('button', {name:/Płyty/}).first().click();
    const field = page.locator('[data-el="mat-nazwa"][data-k="board"]');
    await field.fill(name); await field.press('Enter');
    await page.waitForFunction(n => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].mat.board.name === n, name);
  };
  ok('N351 kontrola: oba pierwotne korpusy używają ręcznych kodów', check(await csv(), 'QATESTPLATE', 'QATESTEDGE', 'A') && check(await csv(), 'QATESTPLATE', 'QATESTEDGE', 'B'));
  await rename('Korpus roboczy');
  ok('N351: po zmianie nazwy A zachowuje kod płyty i obrzeża', check(await csv(), 'QATESTPLATE', 'QATESTEDGE', 'A'));
  ok('N351 kontrola: niezmieniona szafka B zachowuje kody', check(await csv(), 'QATESTPLATE', 'QATESTEDGE', 'B'));
  await rename('Istniejąca');
  ok('N351: istniejący wpis docelowy nie jest nadpisany', check(await csv(), 'QAOTHER', 'QAOTHEREDGE', 'A') && check(await csv(), 'QATESTPLATE', 'QATESTEDGE', 'B'));
  ok('N351: przy istniejącym innym kodzie jest informacja', /Nowa nazwa ma już własne ustawienia Kornera/i.test(await page.locator('body').innerText()));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
