/* N379: realne pobrania z długim tytułem i dwiema podobnymi nazwami pokoju. */
import pw from './pw.mjs';
import { readFile } from 'node:fs/promises';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => {
  if (!c) bledy++;
  console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
};

try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1250 }, acceptDownloads: true });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    window.__mpKartyOsobno = false;
    localStorage.setItem('mp-tryb', 'techniczny');
    localStorage.setItem('szafki:projekt', JSON.stringify({
      name: 'Projekt kuchni i biura duża realizacja Osiedle Słoneczny Zakątek dokumentacja produkcyjna QA', active: 0,
      rooms: [{ id: 'p1', name: 'Żar' }, { id: 'p2', name: 'Zar' }],
      items: ['p1', 'p2'].map((roomId, i) => ({ roomId, cab: {
        name: i ? 'Biuro 920' : 'Żar', W: i ? 920 : 580, H: 720, D: 560, back: 'hdf',
        grainMatters: true, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }],
      } })),
    }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  const select = name => page.locator('[data-el=zakres-formatki]').getByRole('button', { name, exact: true }).click();
  const room = async id => {
    const b = page.locator(`[data-pokoj="${id}"] button`).first();
    if (!(await b.isVisible())) await page.locator('[data-el=pasek-pokoi]').click();
    await b.click();
  };
  const pobierz = async () => {
    const panel = page.locator('[data-el=korner]');
    if (!(await panel.isVisible())) await page.locator('[data-el=korner-otworz]').first().click();
    await panel.locator('[data-el=korner-tekst]').click();
    const podglad = await panel.locator('[data-el=korner-csv]').inputValue();
    const [download] = await Promise.all([page.waitForEvent('download'), panel.locator('[data-el=korner-pobierz]').click()]);
    const bytes = await readFile(await download.path(), 'utf8');
    await panel.locator('[data-el=korner-tekst]').click();
    const rows = bytes.trimEnd().split(/\r?\n/).map(x => x.split(';'));
    return { file: download.suggestedFilename(), rows, bytes, zgodne: bytes.replace(/\r\n/g, '\n') === podglad };
  };
  await select('Pomieszczenie');
  const a = await pobierz();
  await select('Szafka');
  const szafka = await pobierz();
  await room('p2');
  await select('Pomieszczenie');
  const b = await pobierz();
  await select('Projekt');
  const p = await pobierz();
  const all = [a, b, p, szafka];
  ok('N379 cztery różne nazwy mimo długiego projektu i podobnych nazw zakresu',
    new Set(all.map(x => x.file)).size === 4, all.map(x => x.file).join(' | '));
  ok('N379 czytelny zakres pokoju i szafki pozostaje po skróceniu tytułu',
    /-pokoj-1-Zar\.csv$/.test(a.file) && /-pokoj-2-Zar\.csv$/.test(b.file) && /-szafka-1-Zar\.csv$/.test(szafka.file));
  ok('N379 treść zgodna co do bajtu z podglądem poza normalizacją CRLF pola tekstowego', all.every(d => d.zgodne));
  const szt = d => d.rows.reduce((s, row) => s + Number(row[3]), 0);
  ok('kontrola: zakres z dwoma pokojami nadal zawiera sumę obu i format 28 kolumn', szt(p) === szt(a) + szt(b)
    && szt(a) === szt(szafka) && a.bytes !== b.bytes && all.every(d => d.rows.every(row => row.length === 28)));
  await page.getByTitle('Nazwa całego projektu — kliknij i wpisz dowolną').locator('input').fill('Kuchnia Łódź');
  const short = await pobierz();
  ok('kontrola: krótka nazwa projektu i dane zostają jak wcześniej', short.file === 'formatki-korner-Kuchnia-Lodz.csv' && short.bytes === p.bytes);
  ok('brak błędów JS', !errors.length, errors.join(' | '));
} finally {
  await browser.close();
}
process.exitCode = bledy ? 1 : 0;
