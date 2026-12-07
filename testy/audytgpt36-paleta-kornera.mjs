/* Ustalenie 2026-12-07: własna płyta nie staje się potwierdzoną po wpisaniu kodu. */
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
    const custom = { id: 'pqa', nazwa: 'Własna QA', kolor: '#d8c3a0', grubosc: 18, arkusz: { w: 2400, h: 1200 } };
    const cab = name => ({ name, W: 580, H: 720, D: 560, back: 'hdf' });
    localStorage.setItem('szafki:projekt', JSON.stringify({
      name: 'QA paleta', active: 0, plyty: [custom],
      items: [
        { cab: cab('A'), mat: { board: { plyta: custom.id, name: custom.nazwa, color: custom.kolor, thickness: 18 } } },
        { cab: cab('B'), mat: { board: { name: 'Płyta', color: '#d8c3a0', thickness: 18 } } },
      ],
    }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  const button = page.locator('[data-el=korner-otworz]').first();
  const badge = page.locator('[data-el=korner-katalog-zapowiedz]');
  ok('ostrzeżenie widoczne w Formatkach przed otwarciem eksportu', await badge.count() === 1);
  await page.locator('[data-el=zakres-formatki]').getByRole('button', { name: 'Projekt', exact: true }).click();
  await button.click();
  const own = page.locator('[data-el=korner-plyta]').filter({ hasText: /Własna QA/ });
  const known = page.locator('[data-el=korner-plyta]').filter({ hasText: /Płyta Dąb sonoma/ });
  const warning = own.locator('[data-el=korner-poza-paleta]');
  const check = () => warning.count();
  ok('własna płyta o kolorze Sonoma nadal oznaczona jako niepotwierdzona', await check() === 1);
  ok('kontrola: standardowa Sonoma 18 mm zostaje rozpoznana',
    await known.locator('[data-el=korner-poza-paleta]').count() === 0
    && await known.locator('[data-el=korner-kod]').inputValue() === 'WDCWIOLAM0295');
  await own.locator('[data-el=korner-kod]').fill('KODTESTOWY18');
  ok('sam wpis kodu nie ukrywa ostrzeżenia', await check() === 1);
  await page.locator('[data-el=korner-tekst]').click();
  const csv = page.locator('[data-el=korner-csv]');
  ok('kontrola: ostrzeżenie nie zmienia wpisanego kodu ani formatu pliku',
    (await csv.inputValue()).split(/\r?\n/).some(x => x.startsWith('KODTESTOWY18;') && x.split(';').length === 28));
  await own.getByRole('button', { name: 'Mam taką własną płytę' }).click();
  const modal = page.getByRole('dialog', { name: 'Mam taką własną płytę' });
  ok('formularz dotyczy dokładnie wybranej płyty', /Własna QA/.test(await modal.innerText()));
  await modal.getByTitle('długość', { exact: true }).fill('1900');
  await modal.getByTitle('szerokość', { exact: true }).fill('850');
  await modal.getByTitle('szt.', { exact: true }).fill('2');
  await modal.getByRole('button', { name: 'Dodaj', exact: true }).click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('szafki:projekt') || '{}').resztki?.length === 1);
  const piece = await page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')).resztki[0]);
  ok('kawałek jest zapisany pod właściwym materiałem i widoczny w eksporcie', piece.matId === 'plyta:pqa'
    && piece.w === 1900 && piece.h === 850 && piece.qty === 2
    && /1900 × 850 mm · 2 szt./.test(await own.locator('[data-el=korner-wlasny-stan]').innerText()));
  await page.waitForFunction(() => window.__audytRozkroj?.aktualny);
  const plan = await page.evaluate(() => window.__audytRozkroj.groups.find(g => g.matIds.includes('plyta:pqa')));
  ok('Rozkrój wykorzystuje własny stan bez zmiany eksportu', plan?.zWlasnych > 0
    && await own.locator('[data-el=korner-plik]').isChecked()
    && /(^|\n)KODTESTOWY18;/.test(await csv.inputValue()));
  await own.locator('[data-el=korner-plik]').click();
  ok('wyłączenie płyty z pliku nie usuwa ostrzeżenia przy jej nazwie', await check() === 1
    && !/(^|\n)KODTESTOWY18;/.test(await csv.inputValue()));
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
