// A30, 2026-12-30. Uruchom node audyt/proby-a30.mjs. Wyłącznie dane testowe.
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
  code +
    ';return {loadProject,projektDoZapisu,naprawProjekt,dolaczJakoPomieszczenia,usunPokoj,activeRoomOf,utworzWariantPokoju,projektWariantowDoWyceny,ustawWariantDoWyceny,przeniesDoPokoju,mpPlanUklad};',
)();
const load = (raw) => G.naprawProjekt(G.loadProject(raw));
const save = (p) => load(JSON.parse(G.projektDoZapisu(p)));
// Oba pokoje mają te same identyfikatory ścian. Zmieniamy kierunek obrysu,
// kolejność pokoi, ścianę i stronę szafki. W drugim pokoju stale stoi regał.
const room = (id, reverse) => ({
  id,
  name: 'Pokój ' + id,
  plan: {
    v: 1,
    closed: true,
    points: [
      [0, 0],
      [4200, 0],
      [4200, 3000],
      [0, 3000],
    ].map(([x, y], i) => ({ id: 's' + i, x: reverse ? y : x, y: reverse ? x : y, h: 2600 })),
  },
});
const item = (roomId, name, wallId, od) => ({
  roomId,
  planWolna: { roomId, wallId, od },
  cab: { name, W: 600, H: 720, D: 560 },
});
const drawn = (p, id) =>
  G.mpPlanUklad(p, id, p.rooms.find((r) => r.id === id).plan)
    .bryly.filter((q) => q.wolna && q.co === 'szafka')
    .map((q) => q.nazwa);
let n = 0;
for (const reverse of [false, true])
  for (const src of ['p1', 'p2'])
    for (const wall of ['s0', 's1', 's2', 's3'])
      for (const od of ['left', 'right']) {
        const dst = src === 'p1' ? 'p2' : 'p1';
        const p = load({
          wersja: 2,
          active: 0,
          rooms: [room('p1', reverse), room('p2', reverse)],
          items: [item(src, 'Szafa', wall, od), item(dst, 'Regał', wall, od)],
        });
        const anchor = { roomId: src, wallId: wall, od };
        const before = G.projektDoZapisu(p);
        assert.deepEqual(drawn(p, src), ['Szafa']);
        const moved = G.naprawProjekt(G.przeniesDoPokoju(p, 0, dst), p);
        assert.equal(moved.items[0].planWolna, undefined);
        assert.deepEqual(drawn(moved, dst), ['Regał']);
        const back = save(G.naprawProjekt(G.przeniesDoPokoju(save(moved), 0, src)));
        assert.deepEqual(drawn(back, src), []);
        assert.deepEqual(drawn(back, dst), ['Regał']);
        const deleted = save(G.naprawProjekt(G.usunPokoj(p, src, dst), p));
        assert.equal(deleted.items.length, 2);
        assert.deepEqual(drawn(deleted, dst), ['Regał']);
        const copy = save(G.naprawProjekt(G.utworzWariantPokoju(p, src), p));
        const id = G.activeRoomOf(copy);
        assert.equal(id, 'p3');
        assert.deepEqual(copy.items.find((it) => it.roomId === id).planWolna, { ...anchor, roomId: id });
        assert.deepEqual(drawn(copy, id), ['Szafa']);
        assert.deepEqual(drawn(copy, src), ['Szafa']);
        const priced = G.projektWariantowDoWyceny(G.ustawWariantDoWyceny(copy, id));
        assert.deepEqual(priced.items.map((it) => it.roomId).sort(), [dst, id].sort());
        assert.deepEqual(drawn(priced, id), ['Szafa']);
        // Z projektu usunięto jeden pokój. Jego numer dostanie importowana kopia.
        const raw = G.loadProject({
          wersja: 2,
          rooms: [room(dst, reverse)],
          items: [{ ...item(dst, 'Luźna', wall, od), planWolna: anchor }, item(dst, 'Na ścianie', wall, od)],
        });
        const joined = save(G.naprawProjekt(G.dolaczJakoPomieszczenia(deleted, raw)));
        assert.equal(joined.items.find((it) => it.cab.name === 'Luźna').planWolna, undefined);
        assert.deepEqual(drawn(joined, src), ['Na ścianie']);
        assert.deepEqual(drawn(joined, dst), ['Regał']);
        assert.equal(G.projektDoZapisu(p), before);
        n++;
      }
console.log('  OK   Przenoszenie, usuwanie, zapis, wariant, wycena i ponowne użycie numeru pokoju. Kombinacji', n);
