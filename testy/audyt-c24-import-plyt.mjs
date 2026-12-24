/* C24, 2026-12-24. Darek: „Ok popraw je na swojej gałęzi”.
   - Ponowne dołączenie po kolizji nazwy i ID oraz ceny w rozkroju.
   - Dwa kody Kornera w jednym pliku, puste pole, czytelne ostrzeżenia.
   - Usunięta płyta nie przekazuje kodu ani ceny nowemu materiałowi. */
import pw from './pw.mjs';
const url =
  process.env.PLAN_URL ||
  (process.env.STD
    ? 'http://127.0.0.1:5199/standalone-local.html'
    : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });
const errors = [];
function check(v, title, detail = '') {
  if (!v) process.exitCode = 1;
  console.log((v ? '  OK   ' : '  BLAD ') + title, detail);
}
const pl = (id, nazwa, grubosc = 22) => ({
  id,
  nazwa,
  grubosc,
  kolor: '#333333',
  arkusz: { w: 2800, h: 2070 },
  cena: grubosc * 10,
});
const cab = (name, p) => ({
  cab: {
    name,
    W: 600,
    H: 720,
    D: 560,
    levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }],
  },
  mat: { board: { name: p.nazwa, color: p.kolor, thickness: p.grubosc, plyta: p.id } },
});
const doc = (name, plyty, codes, stock = []) => ({
  name,
  active: 0,
  prices: {},
  items: plyty.map((p, i) => cab(name + i, p)),
  plyty,
  korner: Object.fromEntries(plyty.map((p, i) => ['plyta:' + p.id, { kod: codes[i] }])),
  resztki: stock.map((id, i) => ({
    id,
    matId: 'plyta:' + plyty[i].id,
    matLabel: plyty[i].nazwa,
    w: 1800,
    h: 1300,
    qty: 1,
  })),
});
const A = doc('SzA', [pl('m', 'Dąb', 18)], ['TEST18']),
  B = doc('SzB', [pl('m', 'Dąb')], ['TEST22'], ['rk1']);
const C = doc('SzC', [pl('x', 'Dąb'), pl('y', 'Dąb (2)')], ['TESTX', 'TESTY'], ['rkX', 'rkY']);
const page = await b.newPage({ viewport: { width: 1650, height: 1200 } });
page.on('pageerror', (e) => errors.push(e.message));
await page.addInitScript(() => {
  localStorage.setItem('mp-tryb', 'techniczny');
  window.__mpKartyOsobno = false;
  window.__mpBezZwijania = true;
});
const el = (k) => page.locator('[data-el="' + k + '"]');
const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));
async function seed(data) {
  await page.evaluate((d) => {
    localStorage.clear();
    localStorage.setItem('szafki:projekt', JSON.stringify(d));
  }, data);
  await page.reload();
  await el('wczytaj-plik').first().waitFor();
}
async function add(data) {
  let count = (await read()).items.length + data.items.length;
  await el('wczytaj-plik')
    .locator('input')
    .setInputFiles({
      name: data.name + '.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(data)),
    });
  await el('import-dolacz').click();
  await page.waitForFunction((n) => JSON.parse(localStorage.getItem('szafki:projekt')).items.length === n, count);
  const warning = (await el('import-uwagi').count()) ? await el('import-uwagi').innerText() : '';
  if (warning) await el('import-uwagi-ok').click();
  check(
    !/undefined|plyta:/.test(warning),
    'C24-06. Komunikat bez kluczy technicznych i brakujących wartości',
    warning,
  );
  return warning;
}
const scope = async () =>
  el('zakres-formatki').first().getByRole('button', { name: 'Projekt', exact: true }).click();
async function panel() {
  if (!(await el('korner').count())) await el('korner-otworz').first().click();
}
async function csv() {
  await scope();
  await panel();
  if (!(await el('korner-csv').count())) await el('korner-tekst').first().click();
  return (await el('korner-csv').first().inputValue())
    .split(/\r?\n/)
    .filter(Boolean)
    .map((l) => l.split(';'));
}
async function cost() {
  await scope();
  if (!(await el('wycena-razem').count()))
    await page
      .locator('h2')
      .filter({ hasText: /^Wycena$/ })
      .first()
      .click();
  await page.waitForFunction(() => window.__audytRozkroj?.aktualny);
  return el('wycena-razem').first().innerText();
}
try {
  await page.goto(url);
  await seed(A);
  await add(B);
  await page.reload();
  await add(B);
  await page.reload();
  const twice = await read();
  check(
    twice.items.length === 3 &&
      twice.plyty.length === 2 &&
      twice.items[1].mat.board.plyta === twice.items[2].mat.board.plyta,
    'C24-01. Trzy szafki, dwie płyty',
  );
  check(
    twice.resztki.length === 1 && twice.resztki[0].qty === 1,
    'C24-01. Jeden kawałek po dwukrotnym dołączeniu',
  );
  const sum = await cost();
  const groups = await page.evaluate(() =>
    window.__audytRozkroj.groups.filter((g) => g.matLabel.startsWith('Dąb (')).map((g) => [g.kupic, g.zWlasnych]),
  );
  check(JSON.stringify(groups) === '[[1,1]]', 'C24-01. Jeden arkusz do kupienia i jeden z zapasu', groups);
  console.log('Wycena trzech szafek:', sum);
  await seed(A);
  const warning = await add(C);
  await page.reload();
  const pair = await read(),
    rows = await csv();
  check(
    pair.plyty.length === 3 && new Set(pair.resztki.map((q) => q.matId)).size === 2,
    'C24-02. Dwie różne płyty z pliku i osobne zapasy',
  );
  check(
    rows.some((r) => r[0] === 'TESTX' && r[16].includes('SzC0')) &&
      rows.some((r) => r[0] === 'TESTY' && r[16].includes('SzC1')) &&
      !rows.some((r) => r[0] === 'TESTX' && r[16].includes('SzC1')),
    'C24-02. CSV zachowuje oba kody przy właściwych szafkach',
  );
  check(warning.includes('Dąb') && warning.includes('22 mm'), 'C24-06. Nazwa i grubość płyty w ostrzeżeniu');
  for (const kod of ['ORZECH22', '']) {
    await seed({ ...A, prices: { 'plytaw:m': 777, formatowanieArkusza: 51 } });
    if (!(await el('plyta-wlasna').count()))
      await page
        .locator('h2')
        .filter({ hasText: /^Płyty$/ })
        .first()
        .click();
    await el('plyta-wlasna')
      .first()
      .getByTitle(/Usuń z listy/)
      .click();
    await page.waitForFunction(() => !(JSON.parse(localStorage.getItem('szafki:projekt')).plyty || []).length);
    const removed = await read();
    check(
      !removed.korner?.['plyta:m'] &&
        removed.prices['plytaw:m'] == null &&
        removed.prices.formatowanieArkusza === 51,
      'C24-03/04. Usunięto tylko dane skasowanej płyty',
    );
    await page.reload();
    await add(doc('N', [pl('m', 'Orzech')], [kod]));
    await page.reload();
    const orders = await csv();
    check(
      orders.some((r) => r[0] === (kod || 'Orzech') && r[16].includes('N0')) &&
        !orders.some((r) => r[0] === 'TEST18'),
      'C24-03. Nowy materiał bez starego kodu',
      kod,
    );
    await cost();
    const price = await page
      .getByLabel('Cena brutto: Orzech', { exact: true })
      .first()
      .evaluate((e) => [e.value, e.placeholder, e.closest('tr').innerText]);
    check(
      price[0] === '' && price[1] === '220' && /220[.,]00/.test(price[2]),
      'C24-04. Orzech po 220 zł za arkusz',
      price,
    );
  }
  for (const reload of [false, true]) {
    await seed(A);
    await panel();
    await page.locator('[data-el=korner-plyta][data-mat="Dąb"] [data-el=korner-kod]').first().fill('');
    await page.waitForFunction(() => !JSON.parse(localStorage.getItem('szafki:projekt')).korner?.['plyta:m']?.kod);
    if (reload) await page.reload();
    await add(doc('SzD', A.plyty, ['TESTD']));
    check(
      (await csv()).some((r) => r[0] === 'TESTD' && r[16].includes('SzD0')),
      'C24-05. Kod z pliku po wyczyszczeniu pola, odświeżenie: ' + reload,
    );
  }
  check(!errors.length, 'Brak błędów JS', errors);
} finally {
  await b.close();
}
