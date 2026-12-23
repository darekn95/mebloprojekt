// Audyt „w każdej sekcji programu”, 23.12.2026.
// Powtarzalne próby przekrojowe bez przeglądarki. Dane są fikcyjne.
// Sprawdzamy niezależne warunki poprawności na wielu układach, w tym
// zachowanie liczby formatek, powiązań w planie i wyboru wariantu do produkcji.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const Babel = createRequire(import.meta.url)('./vendorpkg/node_modules/@babel/standalone');
const src = fs
  .readFileSync(new URL('../szafki.jsx', import.meta.url), 'utf8')
  .replace(
    /^import React[^\n]*\n/,
    'const React={}; const useState=()=>{},useEffect=()=>{},useMemo=()=>{},useCallback=()=>{},useRef=()=>{};\n',
  )
  .replace('export default function App', 'function App');
const code = Babel.transform(src, {
  presets: [['react', { runtime: 'classic' }]],
  compact: true,
  filename: 'szafki.jsx',
}).code;
const F = new Function(
  code +
    ';return {packSheets,loadProject,projektDoZapisu,itemsInRoom,utworzWariantPokoju,activeRoomOf,grupyWariantow,ustawWariantDoWyceny,projektWariantowDoWyceny,przeniesSystemSzuflad,wariantyWSzafce,MAK_SYSTEMY_SZUF,defaultCab,defaultMaterials,computeGeo,ustawSystemIPush,newDrawer,wspolneNL};',
)();

{
  const { packSheets } = F;
  let seed = 231226,
    n = 0,
    nd = 0,
    nr = 0;
  function rnd(k) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((seed * k) / 4294967296);
  }
  for (let i = 0; i < 1500; i++) {
    const sheetW = rnd(2200) + 600 + 0.2,
      sheetH = rnd(1300) + 600 + 0.2,
      eps = 1e-6;
    const P = Array.from({ length: 3 + rnd(11) }, (_, j) => ({
      name: 'P' + j,
      a: 50 + rnd(1440),
      b: 50 + rnd(1050),
      qty: 1 + rnd(3),
      rotatable: rnd(2) == 0,
    }));
    const q = packSheets(P, { sheetW, sheetH }),
      qty = P.map((x) => x.qty);
    function ok(c) {
      if (!c) {
        console.log(JSON.stringify({ i, sheetW, sheetH, P, q }));
        throw Error('uklad ' + i);
      }
    }
    for (let r of q.rejected) {
      ok(r.w > sheetW || r.h > sheetH);
      ok(!r.rotatable || r.h > sheetW || r.w > sheetH);
      qty[r.src]--;
      nr++;
    }
    for (let s of q.sheets) {
      nd++;
      for (let [j, f] of s.parts.entries()) {
        let m = P[f.src];
        qty[f.src]--;
        n++;
        ok(
          m.name === f.name &&
            (!f.rot || m.rotatable) &&
            f.w === (f.rot ? m.b : m.a) &&
            f.h === (f.rot ? m.a : m.b),
        );
        ok(f.x >= 0 && f.y >= 0 && f.x + f.w <= sheetW + eps && f.y + f.h <= sheetH + eps);
        for (let p of s.parts.slice(j + 1))
          ok(
            f.x + f.w + 3 <= p.x + eps ||
              p.x + p.w + 3 <= f.x + eps ||
              f.y + f.h + 3 <= p.y + eps ||
              p.y + p.h + 3 <= f.y + eps,
          );
      }
    }
    ok(qty.every((x) => x === 0));
  }
  console.log('  OK   1500 rozkrojów. Ułożone formatki, arkusze i odrzucone formatki', n, nd, nr);
}

{
  const {
    loadProject,
    projektDoZapisu,
    itemsInRoom,
    utworzWariantPokoju,
    activeRoomOf,
    grupyWariantow,
    ustawWariantDoWyceny,
    projektWariantowDoWyceny,
  } = F;
  const raw = JSON.parse(fs.readFileSync(new URL('./dane/start.json', import.meta.url), 'utf8'));
  let z = 231223;
  const rand = (n) => {
    z = (Math.imul(z, 1664525) + 1013904223) >>> 0;
    return Math.floor((z * n) / 4294967296);
  };
  const zap = (p) => loadProject(JSON.parse(projektDoZapisu(p)));
  for (let i = 0; i < 120; i++) {
    let p = loadProject(structuredClone(raw));
    let old = p.items.length;
    for (let j = 0; j < 5; j++) {
      const src = p.rooms[rand(p.rooms.length)],
        names = itemsInRoom(p, src.id).map((a) => a.it.cab.name),
        prev = projektDoZapisu(p);
      const c = utworzWariantPokoju(p, src.id);
      assert.equal(prev, projektDoZapisu(p));
      assert.equal(c.rooms.length, p.rooms.length + 1);
      const id = activeRoomOf(c);
      assert.deepEqual(
        itemsInRoom(c, id).map((a) => a.it.cab.name),
        names,
      );
      if (rand(2)) p = ustawWariantDoWyceny(c, id);
      else p = c;
      const q = zap(p);
      for (const g of grupyWariantow(q.rooms).values())
        assert.equal(g.filter((r) => r.wariantDoWyceny).length, 1);
      assert.equal(new Set(q.runs.map((r) => r.id)).size, q.runs.length);
      for (let r of q.rooms)
        for (let m of r.plan?.mounts || [])
          assert.ok(q.runs.some((run) => run.id === m.runId && run.roomId === r.id));
      const prod = projektWariantowDoWyceny(q);
      assert.equal(prod.items.length, old);
      assert.equal(prod.rooms.length, raw.rooms.length);
      assert.equal(prod.runs.length, raw.runs.length);
      p = q;
    }
  }
  console.log('  OK   120 projektów po pięć kopii pomieszczeń. Powiązania, produkcja i zapis.');
}

{
  const {
    przeniesSystemSzuflad,
    wariantyWSzafce,
    MAK_SYSTEMY_SZUF,
    defaultCab,
    ustawSystemIPush,
    newDrawer,
  } = F;
  const variants = MAK_SYSTEMY_SZUF.map(([v]) => v);
  const cab = (v, nl) => ({
    ...structuredClone(defaultCab),
    W: 600,
    H: 720,
    D: 700,
    levels: [
      {
        cols: [
          {
            kind: 'drawers',
            nl,
            drawers: [ustawSystemIPush(newDrawer(), v), ustawSystemIPush(newDrawer(), v)],
          },
        ],
      },
    ],
  });
  let n = 0;
  for (const a of variants)
    for (const b of variants)
      for (const length of [null, 450, 500, 550]) {
        const rooms = [
          { id: 'p1', name: 'A', grupaWariantow: 'a' },
          { id: 'p2', name: 'B', grupaWariantow: 'a', wariantDoWyceny: true },
          { id: 'p3', name: 'C' },
        ];
        const items = ['p1', 'p1', 'p2', 'p3'].map((roomId, i) => ({
          roomId,
          cab: cab(i ? b : a, length),
          runId: i <= 1 ? 'r' : null,
        }));
        const p = { rooms, runs: [{ id: 'r', roomId: 'p1', name: 'R' }], items, active: 0 };
        for (const zakres of ['ciag', 'pokoj', 'projekt']) {
          const prev = JSON.stringify(p);
          const w = przeniesSystemSzuflad(p, 0, zakres, a);
          assert.equal(prev, JSON.stringify(p));
          assert.deepEqual(w.projekt.items[2], p.items[2]);
          assert.deepEqual(wariantyWSzafce(w.projekt.items[1].cab), [a, a]);
          assert.equal(w.projekt.items[1].cab.levels[0].cols[0].nl, length);
          assert.deepEqual(wariantyWSzafce(w.projekt.items[3].cab), zakres === 'projekt' ? [a, a] : [b, b]);
          const w2 = przeniesSystemSzuflad(w.projekt, 0, zakres, a);
          assert.equal(w2.n, 0);
          n++;
        }
      }
  console.log('  OK   Powtórzenie zmian i niezależność wariantów. Liczba prób', n);
}

{
  const { defaultCab, defaultMaterials, computeGeo, ustawSystemIPush, newDrawer, wspolneNL } = F;
  const catalogs = {
    vbox: [250, 270, 300, 350, 400, 450, 500, 550, 600],
    dxs: [250, 300, 350, 400, 450, 500, 550, 600],
    tbx: [270, 300, 350, 400, 450, 500, 550, 600],
    'tbx-65': [450, 500, 550, 600, 650],
  };
  catalogs.tandem = catalogs.vbox;
  const variants = Object.keys(catalogs).flatMap((v) => [v, v + '-push']);
  const cat = (v) =>
    v === 'dxs-push' ? [250, 300, 350, 400, 450, 500, 550] : catalogs[v.replace(/-push$/, '')];
  const sizes = [249, 253, 272, 273, 303, 352, 353, 403, 450, 453, 503, 553, 603, 653, 700];
  let n = 0;
  for (let v of variants)
    for (let w of variants)
      for (let D of sizes) {
        const drawers = [v, w].map((t) => ustawSystemIPush(newDrawer(), t));
        const cab = {
          ...structuredClone(defaultCab),
          W: 600,
          H: 720,
          D,
          back: 'none',
          levels: [{ cols: [{ kind: 'drawers', drawers }] }],
        };
        const g = computeGeo(cab, defaultMaterials),
          a = g.levels[0].cols[0].drawers;
        const expected = [v, w].map(
          (t) =>
            cat(t)
              .filter((x) => x + 3 <= D)
              .at(-1) ?? null,
        );
        n++;
        const actual = a.map((d) => d.nl);
        assert.deepEqual(actual, expected, JSON.stringify({ v, w, D, expected, actual }));
        assert.deepEqual(
          wspolneNL(a),
          cat(v).filter((x) => cat(w).includes(x)),
        );
        assert.ok(!g.msgs.some((m) => /nie ma takiej długości/.test(m.text)), JSON.stringify({ v, w, D }));
      }
  console.log('  OK   Dobór prowadnic dla mieszanych kolumn. Liczba prób', n);
}
