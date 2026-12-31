/* A27, 2026-12-27. Darek „Ok szukamy nowych błędów”.
   - Zmiana jedynych drzwi w projekcie i powrót do poprzedniego zawiasu.
   - Stawki z dawnego pliku, ich widoczność, zerowanie i kasowanie po odświeżeniu.
   - Dwie szerokości ABS, płyta własna i okucia. */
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
    W: 550,
    H: 720,
    D: 560,
    levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }],
  },
  mat: { board: { name: p.nazwa, color: p.kolor, thickness: p.grubosc, plyta: p.id } },
});
const board = pl('m', 'Grafit QA');
const first = cab('Szafka A', board);
const base = { wersja: 2, name: 'A27', active: 0, items: [first] };
async function quote(p) {
  const q = p
    .locator('section')
    .filter({ has: p.getByRole('heading', { name: 'Wycena', exact: true }) })
    .last();
  if (!(await q.locator('[data-el=wycena-razem]').isVisible()))
    await q.getByRole('heading', { name: 'Wycena', exact: true }).click();
  await q.locator('[data-el=wycena-razem]').waitFor();
  await p.waitForFunction(() => window.__audytRozkroj?.aktualny);
  return q;
}
async function open(f) {
  const p = await b.newPage({ locale: 'pl-PL', viewport: { width: 1500, height: 1000 } });
  p.setDefaultTimeout(15000);
  p.on('pageerror', (e) => errors.push(e.message));
  await p.addInitScript((f) => {
    window.__mpKartyOsobno = false;
    window.__mpBezZwijania = true;
    localStorage.setItem('mp-tryb', 'techniczny');
    if (!localStorage.getItem('szafki:projekt')) localStorage.setItem('szafki:projekt', JSON.stringify(f));
  }, f);
  await p.goto(url);
  return [p, await quote(p)];
}
const row = (q, re) => q.getByRole('row').filter({ hasText: re });
const field = (r) => r.locator('[data-el=pole-ceny]');
async function edit(r, v) {
  await field(r).fill(v);
  await field(r).blur();
}
async function verify(r, v, amount, title) {
  const input = await field(r).inputValue(),
    sum = await r.locator('td').last().innerText();
  check(input === v && sum === amount, title, JSON.stringify({ input, sum }));
}
try {
  const [p, q] = await open({ ...base, plyty: [board] });
  const overlay = row(q, /^Zawias\s*nakładany/),
    inset = row(q, /^Zawias\s*wpuszczany/);
  await edit(overlay, '199');
  await verify(overlay, '199', '398.00', 'cena własna zawiasu nakładanego');
  const body = p
    .locator('section')
    .filter({ has: p.getByRole('heading', { name: 'Korpus', exact: true }) })
    .last();
  const switchTo = (n) => body.getByRole('button', { name: n, exact: true }).click();
  if (!(await body.getByRole('button', { name: 'Wewnątrz', exact: true }).isVisible()))
    await body.getByRole('heading', { name: 'Korpus', exact: true }).click();
  await switchTo('Wewnątrz');
  await verify(inset, '', '6.00', 'wpuszczany nie przejmuje ceny po zniknięciu nakładanego');
  await p.getByText('Na korpusie', { exact: true }).click();
  await verify(overlay, '199', '398.00', 'powrót zachowuje własną cenę');
  await p.close();
  const [legs, lq] = await open({
    ...base,
    plyty: [board],
    items: [
      { ...first, cab: { ...first.cab, legs: { on: true, height: 120, color: '#3f3f46', shape: 'round' } } },
    ],
    prices: { 'okucie:Nóżka regulowana|kwadratowa, 100 mm, grafit': 99 },
  });
  await verify(row(lq, /^Nóżka regulowana/), '', '9.20', 'okrągłe nóżki nie przejmują ceny kwadratowych');
  await legs.close();
  const items = [28, 38].map((t) => ({
    cab: {
      ...first.cab,
      name: 'Szafka ' + t,
      top: { mode: 'blat', material: 'worktop', overL: 0, overR: 0, overFront: 0, overBack: 0 },
    },
    mat: { worktop: { name: 'Blat roboczy', color: '#8d7b68', thickness: t, depth: 600 } },
  }));
  const [p2, q2] = await open({ ...base, items, prices: { obrzezeBlat: 27, 'okucie:Zawias|stary opis': 15 } });
  const small = row(q2, /^Obrzeże ABS 33 /),
    wide = row(q2, /^Obrzeże ABS 43 /),
    hinge = row(q2, /^Zawias\s*nakładany/);
  await verify(hinge, '15', '60.00', 'stara cena okucia wyświetla się przy naliczonej kwocie');
  await edit(hinge, '0');
  await verify(hinge, '0', '—', 'zero wyłącza koszt');
  await edit(hinge, '');
  await verify(hinge, '', '12.00', 'usunięcie stawki przywraca domyślną cenę zawiasu');
  await verify(small, '27', '35.10', 'dawna stawka ABS 33');
  await edit(small, '55');
  await edit(small, '');
  await verify(small, '', '8.68', 'wyczyszczenie stawki ABS 33 przywraca 6,68 zł/mb');
  await verify(wide, '27', '35.10', 'ABS 43 zachowuje dawną cenę');
  await p2.waitForFunction(() => JSON.parse(localStorage['szafki:projekt']).prices['obrzezeBlat:33'] === null);
  await p2.reload();
  await quote(p2);
  await verify(small, '', '8.68', 'ABS po ponownym otwarciu');
  await verify(hinge, '', '12.00', 'zawias po ponownym otwarciu');
  await p2.close();
  const [p3, q3] = await open({ ...base, plyty: [board], prices: { 'plyta:Grafit QA': 555, 'plytaw:m': -8 } });
  const mat = row(q3, /^Grafit QA/);
  await verify(mat, '555', '555.00', 'dawna cena płyty po nazwie');
  await edit(mat, '333');
  await edit(mat, '');
  await verify(mat, '', '220.00', 'usunięcie stawki przywraca cenę katalogową płyty');
  const editBoard = p3
    .locator('[data-el="plyta-wlasna"]')
    .first()
    .getByTitle(/Zmień tę płytę/);
  if (!(await editBoard.isVisible()))
    await p3.getByRole('heading', { name: 'Płyty', exact: true }).first().click();
  await editBoard.click();
  const form = p3.locator('[data-el=plyta-formularz]');
  await form.locator('label', { hasText: 'Nazwa' }).locator('input').fill('Noc QA');
  await form.getByRole('button', { name: 'Zapisz', exact: true }).click();
  await p3.waitForFunction(() => JSON.parse(localStorage['szafki:projekt']).plyty[0].nazwa === 'Noc QA');
  await p3.reload();
  await quote(p3);
  await verify(row(q3, /^Noc QA/), '', '220.00', 'zmiana nazwy i ponowne otwarcie nie wskrzeszają dawnej ceny');
  await p3.close();
  check(!errors.length, 'brak błędów JS', errors);
} finally {
  await b.close();
}
