// B27, 2026-12-27. Uruchom node audyt/proby-b27.mjs. Wyłącznie dane testowe.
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
    ';return {loadProject,projektDoZapisu,naprawProjekt,dolaczJakoPomieszczenia,usunPokoj,activeRoomOf,utworzWariantPokoju,projektWariantowDoWyceny};',
)();
const load = (raw) => G.naprawProjekt(G.loadProject(raw));
const save = (p) => load(JSON.parse(G.projektDoZapisu(p)));
const add = (a, b) => save(G.naprawProjekt(G.dolaczJakoPomieszczenia(a, b)));
const room = (id, name) => ({ id: 'p' + id, name });
const item = (i, nr) => ({ roomId: 'p' + i, nr, cab: { name: 'Mebel ' + i, W: 530, H: 720, D: 560 } });
const base = load({ name: 'Salon', rooms: [room(1, 'Salon')], active: 0, nrSzafekMax: 7, items: [item(1, 1)] });
let imports = 0,
  deletions = 0;
// Wszystkie niepuste podzbiory czterech pokoi. Kolejność pozycji w pliku
// nie musi odpowiadać kolejności pomieszczeń. Powtórz po zapisie i odczycie.
for (let mask = 1; mask < 16; mask++)
  for (const reversed of [false, true])
    for (const withRun of [false, true])
      for (const firstNr of [1, 3, 200]) {
        const rooms = [1, 2, 3, 4].map((i) => room(i, 'Pokój ' + i));
        const occupied = rooms.filter((_, i) => mask & (1 << i));
        const items = occupied.map((r, j) => ({
          ...item(Number(r.id.slice(1)), firstNr + j),
          ...(withRun ? { runId: 'c' + j } : {}),
        }));
        const runs = withRun
          ? items.map((it) => ({ id: it.runId, roomId: it.roomId, wallW: 2600, name: 'Ściana 1' }))
          : [];
        const file = load({ rooms, items: reversed ? items.reverse() : items, runs, active: 0 });
        let p = base;
        for (let repeat = 1; repeat <= 2; repeat++) {
          const before = G.projektDoZapisu(p);
          const merged = add(p, file),
            start = p.rooms.length;
          assert.equal(G.projektDoZapisu(p), before);
          assert.equal(merged.items.length, 1 + repeat * items.length);
          assert.equal(merged.rooms.length, start + 4);
          assert.equal(G.activeRoomOf(merged), merged.rooms[start + rooms.indexOf(occupied[0])].id);
          assert.deepEqual(
            merged.items.map((it) => it.nr),
            [1, ...Array.from({ length: repeat * items.length }, (_, k) => 8 + k)],
          );
          assert.equal(merged.nrSzafekMax, 7 + repeat * items.length);
          assert.deepEqual(
            merged.items.slice(-items.length).map((it) => it.cab.name),
            items.map((it) => it.cab.name),
          );
          imports++;
          const active = G.activeRoomOf(merged);
          for (const target of [null, merged.rooms[0].id]) {
            const q = save(G.usunPokoj(merged, active, target));
            assert.deepEqual(
              q.items.map((it) => it.nr),
              merged.items.filter((it) => target || it.roomId !== active).map((it) => it.nr),
            );
            assert.equal(q.rooms.length, merged.rooms.length - 1);
            assert.ok(q.items.every((it) => q.rooms.some((r) => r.id === it.roomId)));
            assert.equal(G.activeRoomOf(q), merged.rooms[0].id);
            deletions++;
          }
          p = merged;
        }
      }
console.log('  OK   Dołączenia', imports, 'usunięcia z wyposażeniem i przeniesienia', deletions);
// Po utworzeniu kopii sprawdź zapis, dotychczasowe nazwy i skład zamówienia.
for (let mask = 0; mask < 32; mask++) {
  const rooms = [room(1, 'Kuchnia')];
  for (let i = 1; i <= 5; i++) if (mask & (1 << (i - 1))) rooms.push(room(i + 1, 'Kuchnia · Wariant ' + i));
  let p = load({ rooms, items: [item(1, 1)], active: 0, nrSzafekMax: 8 });
  for (let i = 1; i <= 3; i++) {
    p = save(G.naprawProjekt(G.utworzWariantPokoju(p, 'p1')));
    assert.equal(new Set(p.rooms.map((r) => r.name)).size, p.rooms.length);
    assert.deepEqual(
      p.rooms.slice(1, rooms.length).map((r) => r.name),
      rooms.slice(1).map((r) => r.name),
    );
    assert.deepEqual(
      G.projektWariantowDoWyceny(p).items.map((it) => it.nr),
      [1],
    );
    assert.equal(p.items[p.active].nr, 8 + i);
  }
}
console.log('  OK   32 układy zajętych nazw po trzy kopie, wycena i trwałe numery');
