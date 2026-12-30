/* A30, 2026-12-30. Darek „Ok szukaj następnych błędów”.
   - Przenoszenie szafki wolnostojącej między pokojami, Cofnij, Ponów, odczyt zapisu.
   - Podłączenie do ciągu i odłączenie bez odświeżenia i z odświeżeniem.
   - Przeniesienie przy usuwaniu pokoju i starszy zapis z nieaktualną ścianą.
   - Import po ponownym użyciu numeru pokoju obok prawidłowej szafki przy ścianie. */
import pw from './pw.mjs';
import assert from 'node:assert/strict';
const url =
  process.env.PLAN_URL ||
  (process.env.STD
    ? 'http://127.0.0.1:5199/standalone-local.html'
    : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });
const errors = [];
function check(label, got, want) {
  try {
    assert.deepEqual(got, want);
    console.log('  OK   ' + label);
  } catch {
    process.exitCode = 1;
    console.log('  BLAD ' + label, JSON.stringify(got), 'oczekiwano', JSON.stringify(want));
  }
}
const room = (id, name) => ({
  id,
  name,
  plan: {
    v: 1,
    closed: true,
    points: [
      [0, 0],
      [4000, 0],
      [4000, 3000],
      [0, 3000],
    ].map(([x, y], i) => ({ id: 's' + i, x, y, h: 2600 })),
    mounts: [],
    openings: [],
    fixtures: [],
  },
});
const item = (roomId, name) => ({ roomId, cab: { name, W: 580, H: 720, D: 560 } });
const anchor = { roomId: 'p1', wallId: 's3', od: 'right' };
const project = {
  wersja: 2,
  name: 'Przeprowadzka',
  active: 0,
  rooms: [room('p1', 'Kuchnia'), room('p2', 'Biuro')],
  runs: [{ id: 'c1', roomId: 'p1', name: 'Zabudowa', wallW: 4000 }],
  items: [{ ...item('p1', 'Kredens'), planWolna: anchor }, item('p1', 'Zostaje'), item('p2', 'Regał')],
};
const p = await b.newPage({ viewport: { width: 1650, height: 1100 }, locale: 'pl-PL' });
p.on('pageerror', (e) => errors.push(e.message));
await p.addInitScript(() => {
  window.__mpKartyOsobno = false;
  window.__mpBezZwijania = true;
  localStorage.setItem('mp-tryb', 'techniczny');
});
const el = (k) => p.locator('[data-el="' + k + '"]');
const read = () =>
  p.evaluate(() => JSON.parse(localStorage['szafki:projekt']).items.find((it) => it.cab.name === 'Kredens'));
const saved = async (room, run = null) => {
  await p.waitForFunction(
    ([room, run]) => {
      const it = JSON.parse(localStorage['szafki:projekt']).items.find((it) => it.cab.name === 'Kredens');
      return it?.roomId === room && (it.runId || null) === run;
    },
    [room, run],
  );
  return read();
};
const load = async () => {
  await p.reload();
  await el('wczytaj-plik').first().waitFor();
};
async function seed(f = project) {
  await p.evaluate((d) => {
    localStorage.clear();
    localStorage.setItem('szafki:projekt', JSON.stringify(d));
  }, f);
  await load();
}
async function move(to) {
  const box = p.getByRole('combobox', { name: 'Przenieś do pomieszczenia' });
  if (!(await box.isVisible())) await el('pasek-pokoi').click();
  await box.selectOption(to);
  await el('przenies-do-pokoju-potwierdz').click();
  return saved(to);
}
async function assign(to) {
  const card = p
    .locator('section')
    .filter({ has: p.getByRole('heading', { name: 'Ciąg meblowy', exact: true }) })
    .last();
  const box = card.locator('select').first();
  if (!(await box.isVisible())) await card.getByRole('heading', { name: 'Ciąg meblowy', exact: true }).click();
  await box.selectOption(to);
  return saved('p1', to || null);
}
async function plan() {
  await p.getByRole('button', { name: 'Plan pomieszczenia', exact: true }).click();
  const dlg = p.getByRole('dialog', { name: 'Plan pomieszczenia' });
  await dlg.locator('[data-plan-sciana]').first().waitFor();
  const titles = await dlg.locator('[data-el="plan-2d-szafka"] title').allTextContents();
  await dlg.getByRole('button', { name: 'Zamknij bez zapisu', exact: true }).click();
  return titles.filter((t) => t.includes('Kredens'));
}
try {
  await p.goto(url);
  await seed();
  check('Stan początkowy na planie', await plan(), ['Kredens · wolnostojąca']);
  const moved = await move('p2');
  check('Po przeniesieniu nie ma ściany Kuchni', moved.planWolna, undefined);
  check('Identyczny numer ściany Biura nie przypina szafki', await plan(), []);
  await p
    .getByRole('button', { name: /Cofnij/ })
    .first()
    .click();
  check('Cofnij przywraca ścianę i stronę', (await saved('p1')).planWolna, anchor);
  await p.getByRole('button', { name: /Ponów/ }).first().click();
  await saved('p2');
  await load();
  await move('p1');
  check('Zwykły powrót do pokoju nie zajmuje ponownie starej ściany', await plan(), []);
  for (const reload of [false, true]) {
    await seed();
    check('Ciąg nie dziedziczy starej ściany, odświeżenie ' + reload, (await assign('c1')).planWolna, undefined);
    if (reload) await load();
    await assign('');
    check('Odłączona szafka bez dawnej ściany, odświeżenie ' + reload, await plan(), []);
  }
  await seed();
  await p.locator('[data-pokoj="p1"] button[title^="Usuń pomieszczenie"]').click();
  await p.getByRole('button', { name: 'Przenieś i usuń pomieszczenie', exact: true }).click();
  check('Usunięcie pomieszczenia usuwa przypisanie do jego ściany', (await saved('p2')).planWolna, undefined);
  await seed({ ...project, items: [{ ...project.items[0], roomId: 'p2' }, ...project.items.slice(1)] });
  await move('p1');
  check('Stary zapis nie wznawia nieaktualnego przypisania', await plan(), []);
  // Po usunięciu p2 ze starego projektu może zostać jego ściana przy szafce z p1.
  // W docelowym projekcie numer p2 jest wolny. Oba plany mają ścianę s3.
  await seed({ ...project, rooms: [project.rooms[0]], runs: [], items: [item('p1', 'Baza')] });
  const other = {
    ...project,
    rooms: [project.rooms[0]],
    runs: [],
    items: [
      { ...project.items[0], planWolna: { ...anchor, roomId: 'p2' } },
      { ...item('p1', 'Na ścianie'), planWolna: anchor },
    ],
  };
  await el('wczytaj-plik')
    .locator('input')
    .setInputFiles({
      name: 'stary.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(other)),
    });
  await el('import-dolacz').click();
  check('Dołączenie nie ożywia ściany o numerze nowego pokoju', (await saved('p2')).planWolna, undefined);
  const pinned = await p.evaluate(() =>
    JSON.parse(localStorage['szafki:projekt']).items.find((it) => it.cab.name === 'Na ścianie'),
  );
  check('Dołączenie zachowuje prawidłowe przypisanie', pinned.planWolna, { ...anchor, roomId: 'p2' });
  check('Brak błędów JS', errors, []);
} finally {
  await b.close();
}
