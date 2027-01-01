// A01, 2027-01-01. Uruchom node audyt/proby-a01.mjs. Wyłącznie dane testowe.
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
const G = new Function(
  code + ';return {loadProject,projektDoZapisu,naprawProjekt,dolaczJakoPomieszczenia,kluczCenyPlyty,tozsamoscPlyty};',
)();
const load = (raw) => G.naprawProjekt(G.loadProject(raw));
const save = (p) => load(JSON.parse(G.projektDoZapisu(p)));
const doc = (id, thick, label, stock, code, color = '#333333') =>
  load({
    wersja: 2,
    items: [{ cab: { name: id, W: 550, H: 720, D: 560 }, mat: { board: { plyta: id } } }],
    plyty: [{ id, nazwa: label, grubosc: thick, kolor: color, arkusz: { w: 2800, h: 2070 }, cena: thick * 10 }],
    korner: code ? { ['plyta:' + id]: { kod: 'K' + thick } } : {},
    resztki: stock ? [{ id: 'rk123', w: 1800, h: 1200, matId: 'plyta:' + id, matLabel: label, qty: 1 }] : [],
  });
const add = (a, b) => save(G.naprawProjekt(G.dolaczJakoPomieszczenia(a, b)));
let n = 0;
for (const name of ['Dąb', 'Miedź', 'Dąb (2)'])
  for (const sameid of [true, false])
    for (const code of [true, false])
      for (const thickness of [16, 18, 25])
        for (const otherName of [true, false]) {
          const x = doc(sameid ? 'b' : 'a', thickness, otherName ? 'Osobna' : name, false, code),
            y = doc('b', 22, name, true, code);
          const xy = add(x, y);
          assert.equal(xy.resztki.length, 1);
          for (const dir of ['XY+Y', 'Y+XY']) {
            const q = dir === 'XY+Y' ? add(xy, y) : add(y, xy);
            assert.equal(q.items.length, 3);
            assert.equal(q.plyty.length, 2);
            assert.equal(q.resztki.length, 1);
            assert.equal(q.resztki[0].qty, 1);
            const target = q.plyty.find((p) => p.grubosc === 22);
            assert.equal(q.resztki[0].matId, 'plyta:' + target.id);
            assert.equal(q.items.filter((i) => i.mat.board.plyta === target.id).length, 2);
            n++;
          }
        }
assert.equal(n, 144);
console.log('  OK   Dwa kierunki importu z jednym zapasem, kombinacji', n);

// Automatyczna zmiana nazwy po raz drugi musi zachować pierwotne pochodzenie.
const y = doc('b', 22, 'Dąb', true, false);
const xy = add(doc('a', 18, 'Dąb', false, false), y);
const zxy = add(doc('c', 25, 'Dąb (2)', false, false), xy);
assert.deepEqual(zxy.plyty.find((q) => q.grubosc === 22).zPliku, { id: 'b', nazwa: 'Dąb' });
for (const q of [add(y, zxy), add(zxy, y)]) {
  assert.equal(q.resztki.length, 1);
  assert.equal(q.plyty.length, 3);
}
const clash = add(doc('b', 22, 'Dąb', true, true), { ...xy, korner: { 'plyta:b': { kod: 'INNY' } } });
assert.equal(clash.plyty.length, 3);
assert.equal(clash.resztki.length, 2);
console.log('  OK   Wielokrotna zmiana nazwy i sprzeczne kody');

const fixtures = JSON.parse(fs.readFileSync(new URL('../testy/dane/a01.json', import.meta.url)));
const grafit = fixtures['03a-Grafit-stary'];
for (const [wpis, wynik] of [
  [0, 0],
  [null, null],
  [300, 300],
  [-1, 555],
  [undefined, 555],
]) {
  const p = load({ ...grafit, prices: { ...grafit.prices, 'plytaw:m': wpis } });
  assert.deepEqual(p.prices, { 'plytaw:m': wynik });
  assert.deepEqual(save(p).prices, p.prices);
}
assert.deepEqual(load({ ...grafit, prices: { 'plyta:Grafit QA 22': 0 } }).prices, { 'plytaw:m': 0 });
console.log('  OK   Dawna cena płyty własnej, jawne zero, wyczyszczenie, uszkodzony wpis i ponowny zapis');

const top = load({
  ...fixtures['06-Blat'],
  prices: { 'plyta:Blat roboczy': 320, 'plyta:Blat roboczy · arkusz 1200': 590 },
});
const id = G.tozsamoscPlyty(top.items[0].mat.worktop);
assert.equal(top.prices[G.kluczCenyPlyty(id, 'Blat roboczy')], 320);
assert.equal(top.prices[G.kluczCenyPlyty(id, 'Blat roboczy · arkusz 1200')], 590);
assert.deepEqual(save(top).prices, top.prices);
console.log('  OK   Niezależne ceny arkuszy blatu 600 i 1200 mm');
