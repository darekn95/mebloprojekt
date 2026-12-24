// A24. Próby dodatkowe bez interfejsu. Uruchomienie z katalogu repozytorium:
// node audyt/proby-a24.mjs (wymaga tych samych bibliotek co testy/build-artifact.mjs).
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
const { loadProject, projektDoZapisu, przeniesKolorLakieru, lakierGrubosc } = new Function(
  code + ';return {loadProject, projektDoZapisu, przeniesKolorLakieru, lakierGrubosc};',
)();

// Niezależne maski. Bit 32 (elementy niewidoczne) działa tylko przy korpusie (8).
const mask = (m) => (m & 8 ? m : m & 31);
const sample = (m, source) => ({
  roomId: 'p',
  cab: {
    name: source ? 'A' : 'B',
    lakier: {
      fronty: !!(m & 1),
      opaski: !!(m & 2),
      cokol: !!(m & 4),
      korpus: !!(m & 8),
      polki: !!(m & 16),
      ukryte: !!(m & 32),
      kolor: source ? 'RAL 5012' : 'RAL 9001',
      hex: source ? '#337788' : '#eeccee',
    },
  },
});
let n = 0;
for (let a = 0; a < 64; a++)
  for (let b = 0; b < 64; b++)
    for (const field of ['kolor', 'hex']) {
      const p = { rooms: [{ id: 'p', name: 'P' }], runs: [], items: [sample(a, true), sample(b, false)] };
      const copy = structuredClone(p);
      const w = przeniesKolorLakieru(p, 0, 'pokoj', field);
      const expected = mask(a) !== 0 && mask(a) === mask(b);
      assert.deepEqual(p, copy);
      if (expected) copy.items[1].cab.lakier[field] = p.items[0].cab.lakier[field];
      assert.equal(w.n, Number(expected));
      assert.deepEqual(w.projekt, copy);
      const repeat = przeniesKolorLakieru(w.projekt, 0, 'pokoj', field);
      assert.equal(repeat.n, 0);
      assert.equal(repeat.projekt, w.projekt);
      n++;
    }
console.log('  OK   Zgodność pól, brak mutacji i powtórzenie bez zapisu, prób', n);

const groups = ['fronty', 'polki', 'korpus'];
const keys = ['front', 'shelf', 'board'];
const dims = [22, 16, 19];
let steps = 0;
for (const frontSameAsBoard of [true, false])
  for (const shelfSameAsBoard of [true, false]) {
    for (const order of ['012', '021', '102', '120', '201', '210']) {
      const mat = Object.fromEntries(
        keys.map((k) => [k, { plyta: 'm', thickness: 18, color: '#eeddaa', name: 'Płyta' }]),
      );
      let p = loadProject({
        name: 'Próba',
        rooms: [{ id: 'p', name: 'Pokój' }],
        runs: [],
        active: 0,
        plyty: [{ id: 'm', nazwa: 'Własna', kolor: '#eeddaa', grubosc: 18, arkusz: { w: 2400, h: 1200 }, cena: 380 }],
        items: [
          {
            roomId: 'p',
            mat,
            cab: {
              name: 'M',
              W: 600,
              H: 720,
              D: 550,
              frontSameAsBoard,
              shelfSameAsBoard,
              lakier: { fronty: true, polki: true, korpus: true },
            },
          },
        ],
      });
      const done = new Set();
      for (const digit of order) {
        const i = Number(digit);
        const old = structuredClone(p);
        const it = lakierGrubosc(p.items[0], groups[i], dims[i]);
        assert.deepEqual(p, old);
        p = loadProject(JSON.parse(projektDoZapisu({ ...p, items: [it] })));
        done.add(i);
        for (const [j, key] of keys.entries()) {
          const m = p.items[0].mat[key];
          assert.equal(m.thickness, done.has(j) ? dims[j] : 18);
          assert.equal(m.plyta, done.has(j) ? undefined : 'm');
          assert.equal(m.arkusz?.w, done.has(j) ? undefined : 2400);
        }
        assert.deepEqual(p.plyty, old.plyty);
        steps++;
      }
    }
  }
console.log('  OK   Kolejność edycji i dziedziczenie płyty korpusu, zapisów i wczytań', steps);
