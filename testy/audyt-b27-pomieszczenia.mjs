/* B27, 2026-12-27. Darek „Ok napraw te błędy i szukaj następnych”.
   - Dołączenie pliku z pustym pierwszym pokojem oraz usunięcie aktywnego pokoju.
   - Numery szafek z innego projektu, historia i oznaczenia formatek po wczytaniu.
   - Utworzenie wariantów, gdy nazwy pierwszego i drugiego są zajęte. */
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
const item = (roomId, name, nr) => ({ roomId, nr, cab: { name, W: 550, H: 720, D: 560 } });
const doc = (rooms, items, nrSzafekMax = items.length) => ({
  wersja: 2,
  name: 'Próba B27',
  active: 0,
  nrSzafekMax,
  rooms: rooms.map((name, i) => ({ id: 'p' + (i + 1), name })),
  items,
});
const initial = doc(['Salon'], [item('p1', 'Witryna', 1)]);
const p = await b.newPage({ viewport: { width: 1650, height: 1100 }, locale: 'pl-PL' });
p.on('pageerror', (e) => errors.push(e.message));
await p.addInitScript(() => {
  window.__mpKartyOsobno = false;
  window.__mpBezZwijania = true;
  localStorage.setItem('mp-tryb', 'techniczny');
});
const el = (k) => p.locator('[data-el="' + k + '"]');
const read = () => p.evaluate(() => JSON.parse(localStorage['szafki:projekt']));
async function seed(f) {
  await p.evaluate((d) => {
    localStorage.clear();
    localStorage.setItem('szafki:projekt', JSON.stringify(d));
  }, f);
  await p.reload();
  await el('wczytaj-plik').first().waitFor();
}
async function rooms(n) {
  await p.waitForFunction((count) => JSON.parse(localStorage['szafki:projekt']).rooms.length === count, n);
  return read();
}
async function offer(other) {
  await el('wczytaj-plik')
    .locator('input')
    .setInputFiles({
      name: 'dodatkowy.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(other)),
    });
}
async function join(other) {
  const n = (await read()).rooms.length + other.rooms.length;
  await offer(other);
  await el('import-dolacz').click();
  const saved = await rooms(n);
  if (await el('import-uwagi-ok').count()) await el('import-uwagi-ok').click();
  return saved;
}
const names = (d) => d.items.map((it) => it.cab.name);
const nums = (d) => d.items.map((it) => it.nr);
const undo = () =>
  p
    .getByRole('button', { name: /Cofnij/ })
    .first()
    .click();
const redo = () => p.getByRole('button', { name: /Ponów/ }).first().click();
try {
  await p.goto(url);
  await seed(initial);
  const incoming = doc(['Pusta', 'Kuchnia'], [item('p2', 'Dolna', 1)]);
  const joined = await join(incoming);
  check('B27-01. Import nie dopisuje szafki do pustego pokoju', names(joined), ['Witryna', 'Dolna']);
  check('Wybrany zostaje pierwszy dołączony pokój z szafką', joined.items[joined.active].cab.name, 'Dolna');
  await undo();
  check('Cofnięcie dołączenia', names(await rooms(1)), ['Witryna']);
  await redo();
  check('Ponowienie nie dopisuje szafek', names(await rooms(3)), ['Witryna', 'Dolna']);
  await seed(doc(['Pusta', 'Kuchnia', 'Biuro'], [item('p2', 'Dolna', 1), item('p3', 'Regał', 2)]));
  await p.locator('[data-pokoj="p2"] button[title^="Usuń pomieszczenie"]').click();
  await p.getByRole('button', { name: 'Usuń razem z szafkami', exact: true }).click();
  const after = await rooms(2);
  check('B27-02. Po usunięciu Kuchni w projekcie zostaje tylko Regał', names(after), ['Regał']);
  check('Otwiera się Biuro, a pusty pokój nadal jest pusty', after.items[after.active].roomId, 'p3');
  await undo();
  check('Cofnięcie przywraca wyłącznie usunięte szafki', names(await rooms(3)), ['Dolna', 'Regał']);
  await seed(doc(['Salon'], [item('p1', 'Stara', 1), item('p1', 'Usuwana', 2), item('p1', 'Zostaje', 3)]));
  await p.locator('header button[title="Usuń szafkę"]').nth(1).click();
  await p.waitForFunction(() => JSON.parse(localStorage['szafki:projekt']).items.length === 2);
  check('Po usunięciu S2 zostają S1 i S3', nums(await read()), [1, 3]);
  const other = doc(['Garderoba'], [item('p1', 'Nowa', 2), item('p1', 'Druga', 90)], 90);
  const merged = await join(other);
  check('B27-03. Dołączone szafki dostają kolejne numery projektu', nums(merged), [1, 3, 4, 5]);
  check('Wysoki numer z obcego projektu nie zmienia licznika', merged.nrSzafekMax, 5);
  await p.reload();
  await el('wczytaj-plik').first().waitFor();
  await el('zakres-formatki').first().getByRole('button', { name: 'Szafka', exact: true }).click();
  check('Po odświeżeniu numer pierwszej formatki to S4-01', await el('formatka-id').first().innerText(), 'S4-01');
  await offer(other);
  await el('import-zastap').click();
  const replaced = await rooms(1);
  check('Zastąpienie całego projektu zachowuje numery pliku', nums(replaced), [2, 90]);
  check('Zastąpienie przywraca również licznik pliku', replaced.nrSzafekMax, 90);
  await seed(
    doc(
      ['Kuchnia', 'Kuchnia · Wariant 1', 'Kuchnia · Wariant 2'],
      [item('p1', 'A', 1), item('p2', 'B', 2), item('p3', 'C', 3)],
    ),
  );
  await p.locator('[data-pasek="pomieszczenia"] [data-el="utworz-wariant"]').click();
  const v = await rooms(4);
  check(
    'B27-04. Po utworzeniu wariantu wszystkie nazwy pokoi są różne',
    new Set(v.rooms.map((r) => r.name)).size,
    4,
  );
  check(
    'Nazwy obu istniejących pokoi pozostają bez zmian',
    v.rooms.slice(1, 3).map((r) => r.name),
    ['Kuchnia · Wariant 1', 'Kuchnia · Wariant 2'],
  );
  check(
    'Oryginał zostaje w wycenie, kopia otwarta',
    [v.rooms.filter((r) => r.wariantDoWyceny).map((r) => r.id), v.items[v.active].roomId],
    [['p1'], v.rooms[3].id],
  );
  check(
    'Pierwsze wolne numery wariantów to 3 i 4',
    [v.rooms[0].name, v.rooms[3].name],
    ['Kuchnia · Wariant 3', 'Kuchnia · Wariant 4'],
  );
  await seed(incoming);
  await p.locator('[data-pokoj="p2"] button[title^="Usuń pomieszczenie"]').click();
  await p.getByRole('button', { name: 'Usuń razem z szafkami', exact: true }).click();
  const last = await rooms(1);
  check(
    'Po usunięciu wszystkich szafek w projekcie pozostaje jedna startowa',
    [last.items.length, last.items[last.active]?.roomId],
    [1, 'p1'],
  );
  check('Brak błędów strony', errors, []);
} finally {
  await b.close();
}
