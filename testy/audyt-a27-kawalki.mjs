/* A27, 2026-12-27. Darek „Ok szukamy nowych błędów”.
   - Dwa projekty, w których program już rozwiązał konflikt numerów kawałków.
   - Powtórne dołączenie po zapisaniu i odświeżeniu nie powiększa zapasu. */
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

  return warning;
}
const file = (name, w) => {
  const data = doc(name, [pl('a', 'Klon')], ['KLON'], ['rk1']);
  data.resztki[0].w = w;
  return data;
};
const base = file('Baza', 900);
const widths = async () =>
  (await read()).resztki
    .map((q) => q.w)
    .sort((a, b) => a - b)
    .join(',');
try {
  await page.goto(url);
  await seed(base);
  await add(file('Wschód', 1100));
  const east = await read();
  await seed(base);
  await add(file('Zachód', 1200));
  const west = await read();
  check(
    east.resztki[1].id === west.resztki[1].id && east.resztki[1].id !== base.resztki[0].id,
    'oba pliki mają automatycznie nadany ten sam drugi numer',
  );
  await add(east);
  check(
    (await widths()) === '900,1100,1200',
    'po połączeniu wspólny kawałek jest jeden, oba różne są w zapasie',
    await widths(),
  );
  await page.reload();
  const notice = await add(east);
  check((await widths()) === '900,1100,1200', 'po ponownym dołączeniu nadal trzy kawałki', await widths());
  check(notice.includes('2 własne kawałki'), 'uwaga wymienia oba pominięte kawałki', notice);
  await add(file('Wschód', 1100));
  check((await widths()) === '900,1100,1200', 'pierwotny plik też nie powiększa zapasu', await widths());
  check(!errors.length, 'brak błędów JS', errors);
} finally {
  await b.close();
}
