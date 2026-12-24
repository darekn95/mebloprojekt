import { chromium } from './pw.mjs';
const url =
  process.env.PLAN_URL ||
  (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });
const check = (v, title, detail = '') => {
  if (!v) process.exitCode = 1;
  console.log((v ? '  OK   ' : '  BLAD ') + title, detail);
};
// Otwarte K1 (wyceniane K2), wyceniane S2, biuro bez wariantów. Zakres projektu to indeksy 0, 3 i 4.
const rooms = ['K1', 'K2', 'S1', 'S2', 'Biuro'].map((name, i) => ({
  name,
  id: 'p' + i,
  ...(i < 4
    ? {
        grupaWariantow: i < 2 ? 'w1' : 'w2',
        nazwaGrupyWariantow: i < 2 ? 'Kuchnia' : 'Salon',
        wariantDoWyceny: i % 2 === 1,
      }
    : {}),
}));
const color = '#d8c3a0',
  old = 'Stary dąb',
  door = 'Drzwi nakładane';
const extras = ['Drzwi zapasowe', 'Front lodówki zapasowy', door];
const item = (roomId, i, back = 'hdf') => ({
  roomId,
  mat: {
    board: { name: 'Płyta', color, decor: old, thickness: 18 },
    back: { name: 'HDF', color: '#333333', thickness: 3 },
  },
  cab: {
    name: 'M' + i,
    W: 600,
    H: 720,
    D: 550,
    frontMode: 'overlay',
    back,
    grainMatters: true,
    texture: true,
    textureDir: 'v',
    levels: [{ cols: [{ kind: 'doors', doors: 1, shelfTargets: [null] }] }],
    extraParts: extras.map((name, j) => ({ name, id: 'd' + j, matKey: 'board', a: 390, b: 215, qty: 1 })),
  },
});
const errors = [];
async function open(p, t = 'techniczny') {
  const page = await b.newPage({ viewport: { width: 1600, height: 1100 } });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(
    ({ p, t }) => {
      window.__mpBezZwijania = true;
      window.__mpKartyOsobno = false;
      if (!localStorage.getItem('szafki:projekt')) {
        localStorage.setItem('mp-tryb', t);
        localStorage.setItem('szafki:projekt', JSON.stringify(p));
      }
    },
    { p, t },
  );
  await page.goto(url);
  return page;
}
const read = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')).items);
const mask = (items, f) => items.map((x) => +!!f(x)).join('');
const scope = (items, f, label) => {
  const actual = mask(items, f);
  check(actual === '10011', label, actual);
};
try {
  const page = await open({ name: 'B24', active: 0, rooms, runs: [], items: rooms.map((r, i) => item(r.id, i)) });
  const undo = () => page.getByTitle('Cofnij (Ctrl+Z)', { exact: true }).click();
  const formatki = async () => {
    await page.getByRole('heading', { name: 'Struktura wnętrza', exact: true }).waitFor();
    if (!(await page.locator('[data-el=sloje-szafki]').isVisible()))
      await page
        .getByRole('heading', { name: /^Formatki/ })
        .first()
        .click();
    await page.locator('[data-el=sloje-zakres] [data-zakres=projekt]').click();
  };
  await formatki();
  const count = await page.locator('[data-el=sloje-szafki] .text-stone-400').first().innerText();
  check(count.includes('3 szafki'), 'B24-01 licznik zakresu', count);
  const selected = (name, dir) =>
    page.locator('[data-el=sloje-formatki][data-nazwa="' + name + '"] [data-sloje=' + dir + '].bg-teal-700').count();
  const manual = async (label) => {
    for (const name of extras) check((await selected(name, 'dl')) === 1, label + ' — ' + name);
  };
  await page.locator('button[data-sloje-szafki=fronty-szer]').click();
  await page.waitForFunction(
    () => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.slojeFronty === 'szer',
  );
  const savedRooms = await page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')).rooms);
  check(
    savedRooms.map((r) => r.grupaWariantow).join(',') === 'w1,w1,w2,w2,' &&
      mask(savedRooms, (r) => r.wariantDoWyceny) === '01010',
    'B24-01 zapis zachowuje obie grupy i wybór do wyceny',
  );
  scope(await read(page), (x) => x.cab.slojeFronty === 'szer', 'B24-01 słoje frontów');
  check((await selected(door, 'szer')) === 1, 'B24-02 właściwe drzwi w poprzek');
  await manual('B24-02 fronty pomijają ręcznie dodaną płytę');
  const drawn = () => page.locator('#rysunek [data-sloje-drzwi=h][fill^="url(#grh"]').count();
  check((await drawn()) > 0, 'B24-03 poziome słoje frontów na rysunku');
  await undo();
  await page.waitForFunction(() => !JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.slojeFronty);
  check(!(await read(page)).some((x) => x.cab.slojeFronty), 'B24-01 Cofnij przywraca wszystkie warianty');
  await page.locator('[data-el=sloje-tylko-drzwi][data-v=szer]').click();
  await page.waitForFunction(
    (k) => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.sloje?.[k] === 'szer',
    door,
  );
  scope(await read(page), (x) => x.cab.sloje?.[door] === 'szer', 'B24-01 Tylko drzwi');
  await manual('B24-02 Tylko drzwi pomija ręcznie dodaną płytę');
  check((await drawn()) > 0, 'B24-03 kierunek po Tylko drzwi');
  await page.reload();
  await formatki();
  scope(await read(page), (x) => x.cab.sloje?.[door] === 'szer', 'B24-01 wczytanie');
  await manual('B24-02 po wczytaniu');
  const hdf = (name) =>
    page
      .getByRole('button', { name: name + ' — cały projekt', exact: true })
      .first()
      .click();
  await hdf('HDF jak korpus');
  await page.waitForFunction(
    (c) => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].mat.back.color === c,
    color,
  );
  scope(await read(page), (x) => x.mat.back.color === color, 'B24-04 HDF jak korpus');
  await undo();
  await page.waitForFunction(
    (c) => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].mat.back.color !== c,
    color,
  );
  check(
    (await read(page)).every((x) => x.mat.back.color === '#333333'),
    'B24-04 Cofnij HDF',
  );
  await hdf('Zostaw HDF');
  await page.waitForFunction(() => !!JSON.parse(localStorage.getItem('szafki:projekt')).items[0].mat.back.kolorOk);
  scope(await read(page), (x) => x.mat.back.kolorOk, 'B24-04 Zostaw HDF');
  await page.close();
  const run = { id: 'c1', roomId: 'p0', name: 'Ciąg', wallW: 3200, H: 720, D: 550 };
  const mak = await open(
    {
      name: 'B24',
      active: 0,
      rooms: [{ id: 'p0', name: 'Biuro' }],
      runs: [run],
      items: ['hdf', 'hdf', 'none', 'board'].map((back, i) => ({ ...item('p0', i, back), runId: run.id })),
    },
    'szczegolowa',
  );
  const nav = mak.locator('[data-el=makieta] nav [data-zakl=plyty]');
  await nav.waitFor();
  if (!(await mak.locator('[data-el=mak-plyta-hdf-korpus]').isVisible())) await nav.click();
  await mak.locator('[data-el=mak-plyta-hdf-korpus]').click();
  await mak.waitForFunction(
    (c) => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].mat.back.color === c,
    color,
  );
  const changed = mask(await read(mak), (x) => x.mat.back.color === color);
  check(changed === '1100', 'B24-05 tylko dwie szafki z HDF', changed);
  check((await read(mak))[0].mat.back.decor === old, 'B24-06 dekor dopasowany przed zmianą');
  await mak
    .locator('[data-el=mak-karta-panel] [data-el=mak-plyta][data-k=board]:not([data-v="' + color + '"])')
    .first()
    .click();
  await mak.waitForFunction(
    (c) => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].mat.board.color !== c,
    color,
  );
  const [a, other] = await read(mak);
  check(a.mat.board.color === a.mat.back.color, 'B24-06 dopasowanie koloru HDF');
  check(!a.mat.board.decor && !a.mat.back.decor, 'B24-06 zmiana koloru usuwa poprzedni dekor HDF', a.mat.back.decor);
  check(other.mat.back.decor === old && other.mat.back.color === color, 'B24-06 sąsiednia szafka zachowała dekor');
  // Jeden rysunek z czterema różnymi frontami. Wyjątek tylko na szufladzie.
  const mixed = item('p0', 0);
  mixed.cab.H = 1300;
  mixed.cab.levels = [
    { h: 360, cols: [{ kind: 'doors', doors: 1, klapa: 'gora', shelfTargets: [null] }] },
    { h: 200, cols: [{ kind: 'drawers', drawers: [{ h: 'auto', front: null, handle: true }] }] },
    {
      h: null,
      cols: [
        {
          kind: 'doors',
          doors: 1,
          shelfTargets: [null],
          fix: { side: 'left', w: 100, mode: 'overlay', support: true },
        },
      ],
    },
  ];
  mixed.cab.slojeFronty = 'szer';
  mixed.cab.sloje = { 'Front szuflady': 'dl' };
  const drawing = await open({
    name: 'Fronty',
    rooms: [{ id: 'p0', name: 'Pokój' }],
    active: 0,
    runs: [],
    items: [mixed],
  });
  await drawing.getByRole('heading', { name: 'Struktura wnętrza', exact: true }).waitFor();
  await drawing.locator('#rysunek svg').first().waitFor();
  const patterns = await drawing
    .locator('#rysunek [data-sloje-drzwi]')
    .evaluateAll((rs) => rs.map((r) => [r.dataset.slojeDrzwi, r.getAttribute('fill'), r.getAttribute('height')]));
  check(
    patterns.filter(([d, f]) => d === 'h' && f.startsWith('url(#grh')).length === 3,
    'B24-03 drzwi, fix i klapa w poprzek',
    patterns,
  );
  check(
    patterns.filter(([d, f]) => d === 'v' && f.startsWith('url(#grv')).length === 1,
    'B24-03 indywidualny wyjątek szuflady',
  );
  check(!errors.length, 'Brak błędów aplikacji', errors);
} finally {
  await b.close();
}
