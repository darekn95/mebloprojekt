import fs from 'node:fs';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const babel = createRequire(import.meta.url)('../testy/vendorpkg/node_modules/@babel/standalone');
const src = fs
  .readFileSync(new URL('../szafki.jsx', import.meta.url), 'utf8')
  .replace(
    /^import React[^\n]*\n/,
    'const React={}; const useState=()=>{},useEffect=()=>{},useMemo=()=>{},useCallback=()=>{},useRef=()=>{};\n',
  )
  .replace('export default function App', 'function App');
const code = babel.transform(src, {
  presets: [['react', { runtime: 'classic' }]],
  compact: true,
  filename: 'szafki.jsx',
}).code;
const { loadProject, projektDoZapisu, dolaczJakoPomieszczenia, opisKluczaKornera } = new Function(
  code + ';return {loadProject,projektDoZapisu,dolaczJakoPomieszczenia,opisKluczaKornera};',
)();
// C24 • node audyt/proby-c24.mjs. Zmiana kolejności materiałów nie może przesuwać kodów ani powielać zapasu.
const board = (id, nazwa, grubosc = 22) => ({
  id,
  nazwa,
  grubosc,
  arkusz: { w: 2800, h: 2070 },
  kolor: '#333333',
  cena: 220,
});
const fixture = (boards, stock = true) =>
  loadProject({
    name: 'Kontrola importu',
    active: 0,
    prices: {},
    plyty: boards,
    items: boards.map((p) => ({ cab: { name: p.id, W: 600, H: 720, D: 560 }, mat: { board: { plyta: p.id } } })),
    korner: Object.fromEntries(boards.map((p) => ['plyta:' + p.id, { kod: 'K' + p.id, obrzeze: 'O' + p.id }])),
    resztki: stock
      ? boards.map((p) => ({
          id: 'r' + p.id,
          w: 1800,
          h: 1300,
          qty: 1,
          matLabel: p.nazwa,
          matId: 'plyta:' + p.id,
        }))
      : [],
  });
const reload = (p) => loadProject(JSON.parse(projektDoZapisu(p)));
let cycles = 0;
for (const name of ['Dąb', 'Dąb (2)', 'Dąb (3)'])
  for (const id of ['a', 'b', 'x'])
    for (const reverse of [false, true])
      for (const saved of [false, true])
        for (const collideStock of [false, true]) {
          const original = fixture([board(id, name, 18)], collideStock);
          original.prices['plytaw:' + id] = 0;
          let p = original;
          const boards = [board('a', 'Dąb'), board('b', 'Dąb (2)'), board('c', 'Dąb (3)')];
          for (let i = 0; i < 3; i++) {
            const order = !!(i % 2) === reverse ? boards : [...boards].reverse();
            const input = fixture(order),
              notes = [];
            p = dolaczJakoPomieszczenia(p, input, notes);
            if (saved) p = reload(p);
            assert.equal(p.plyty.length, 4);
            assert.equal(new Set(p.plyty.map((q) => q.nazwa)).size, 4);
            assert.equal(p.resztki.length, 3 + Number(collideStock));
            assert.equal(new Set(p.resztki.map((q) => q.id)).size, p.resztki.length);
            assert.equal(p.items.length, 1 + 3 * (i + 1));
            assert.equal(p.prices['plytaw:' + id], 0);
            for (const it of p.items.slice(-3)) {
              const key = 'plyta:' + it.mat.board.plyta;
              assert.equal(p.korner[key].kod, 'K' + it.cab.name);
              assert.equal(p.korner[key].obrzeze, 'O' + it.cab.name);
              assert.equal(p.resztki.filter((q) => q.matId === key).length, 1);
              assert.equal(it.mat.board.thickness, 22);
              assert.equal(opisKluczaKornera(key, p.plyty), it.mat.board.name + ' 22 mm');
            }
            assert.ok(notes.every((n) => !/undefined|plyta:/.test(n)));
            cycles++;
          }
          assert.equal(original.plyty.length, 1);
          assert.equal(original.resztki.length, Number(collideStock));
        }
console.log('  OK   Powtórne dołączenia, zmiana kolejności, zapis, kolizje nazw i numerów:', cycles);
const single = fixture([board('m', 'Orzech')]);
for (const field of ['kod', 'obrzeze'])
  for (const empty of ['', '  ', undefined])
    for (const saved of [true, false]) {
      const p = fixture([board('m', 'Orzech')]);
      p.korner['plyta:m'][field] = empty;
      p.korner['plyta:m'].plik = false;
      const q = dolaczJakoPomieszczenia(saved ? reload(p) : p, single);
      assert.deepEqual(q.korner['plyta:m'], { kod: 'Km', obrzeze: 'Om', plik: false });
      assert.equal(q.plyty.length, 1);
    }
console.log('  OK   12 prób pustych kodów i obrzeży z wyłączonym eksportem');
for (const stale of ['kod', 'cena', 'oba']) {
  const p = fixture([board('a', 'Dąb')]);
  if (stale !== 'kod') p.prices['plytaw:m'] = 777;
  if (stale !== 'cena') p.korner['plyta:m'] = { kod: 'OLD' };
  const q = reload(dolaczJakoPomieszczenia(reload(p), single));
  const id = q.items.at(-1).mat.board.plyta;
  assert.notEqual(id, 'm');
  assert.equal(q.korner['plyta:' + id].kod, 'Km');
  assert.equal(q.prices['plytaw:' + id], undefined);
  assert.equal(q.plyty.find((x) => x.id === id).cena, 220);
}
console.log('  OK   Starszy projekt z osieroconym kodem, ceną lub oboma wpisami');
const oak = fixture([board('m', 'Dąb')]);
for (const field of ['kod', 'obrzeze']) {
  const other = fixture([board('m', 'Dąb')]);
  other.korner['plyta:m'][field] = 'INNY';
  const q = dolaczJakoPomieszczenia(reload(dolaczJakoPomieszczenia(oak, other)), other);
  assert.equal(q.plyty.length, 2);
  assert.equal(q.resztki.length, 2);
  assert.equal(q.korner['plyta:' + q.items[2].mat.board.plyta][field], 'INNY');
}
console.log('  OK   Sprzeczny kod płyty lub obrzeża rozdziela materiały także po odczycie');
