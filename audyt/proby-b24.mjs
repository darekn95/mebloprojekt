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
const { loadProject, projektDoZapisu, zakresElementow, slojeFormatki, geoZProjektu, hdfZaKorpusem } = new Function(
  code + ';return {loadProject,projektDoZapisu,zakresElementow,slojeFormatki,geoZProjektu,hdfZaKorpusem};',
)();
// Z katalogu repozytorium: node audyt/proby-b24.mjs. Te same zależności co testy/build-artifact.mjs.
// Trzy pary wariantów. 0 oznacza stary projekt bez zaznaczenia, 1 i 2 wskazują wyceniany wariant.
let cases = 0;
for (const a of [0, 1, 2])
  for (const b of [0, 1, 2])
    for (const c of [0, 1, 2]) {
      const choices = [a, b, c];
      const rooms = Array.from({ length: 7 }, (_, i) => ({
        id: 'p' + i,
        name: 'Pokój ' + i,
        ...(i < 6
          ? {
              grupaWariantow: 'w' + (1 + (i >> 1)),
              nazwaGrupyWariantow: 'Para ' + (i >> 1),
              wariantDoWyceny: choices[i >> 1] === (i % 2) + 1,
            }
          : {}),
      }));
      const runs = rooms.map((r, i) => ({ id: 'c' + i, roomId: r.id, name: r.name }));
      const items = rooms.flatMap((r, i) =>
        [0, 1, 2].map((j) => ({
          roomId: r.id,
          runId: j === 2 ? null : runs[i].id,
          cab: { name: r.name + '-' + j, W: 600, H: 720, D: 550 },
        })),
      );
      const p = loadProject(JSON.parse(projektDoZapisu(loadProject({ name: 'B24', rooms, runs, items, active: 0 }))));
      for (let i = 0; i < items.length; i++) {
        const current = Math.floor(i / 3);
        const chosen = [...choices.map((v, k) => (current >> 1 === k ? current : 2 * k + Number(v === 2))), 6];
        for (const z of ['szafka', 'ciag', 'pokoj', 'projekt']) {
          const expected = items.flatMap((it, j) => {
            const room = Math.floor(j / 3);
            if (z === 'projekt') return chosen.includes(room) ? [j] : [];
            if (z === 'pokoj') return room === current ? [j] : [];
            if (z === 'ciag' && i % 3 !== 2) return room === current && j % 3 !== 2 ? [j] : [];
            return j === i ? [j] : [];
          });
          assert.deepEqual(
            zakresElementow(p, i, z).map(([, j]) => j),
            expected,
            'wybory ' + choices + ' / aktywna ' + i + ' / ' + z,
          );
          cases++;
        }
      }
    }
console.log('OK zakresy po zapisie i wczytaniu', cases);
// Wyjątek formatki ma pierwszeństwo. Nazwa ręcznego dodatku nie rozstrzyga o jego przeznaczeniu.
let grain = 0;
for (const grainMatters of [false, true])
  for (const slojeFronty of [null, 'dl', 'szer'])
    for (const exception of [null, 'dl', 'szer', 'dow'])
      for (const frontMode of ['overlay', 'inset']) {
        const name = frontMode === 'overlay' ? 'Drzwi nakładane' : 'Drzwi wpuszczane';
        const cab = {
          name: 'Test',
          W: 600,
          H: 720,
          D: 550,
          frontMode,
          grainMatters,
          slojeFronty,
          sloje: exception ? { [name]: exception, '#dodatkowa:d0': 'dl' } : {},
          levels: [{ cols: [{ kind: 'doors', doors: 1, shelfTargets: [null] }] }],
          extraParts: [
            { name, id: 'd0', a: 390, b: 215, qty: 1, matKey: 'board' },
            { name: 'Drzwi zapasowe', id: 'd1', a: 345, b: 235, qty: 1, matKey: 'board' },
          ],
        };
        const p = loadProject(
          JSON.parse(
            projektDoZapisu(
              loadProject({
                name: 'Rysunek',
                rooms: [{ id: 'p', name: 'Pokój' }],
                runs: [],
                items: [{ roomId: 'p', cab }],
                active: 0,
              }),
            ),
          ),
        );
        const g = geoZProjektu(p, 0),
          saved = p.items[0].cab;
        const panel = g.panels.find((q) => q.name === name && !q.klucz);
        assert.ok(panel, name);
        const normal = grainMatters ? 'dl' : 'dow';
        assert.equal(slojeFormatki(panel, saved), exception || slojeFronty || normal);
        const dir = exception || slojeFronty;
        assert.equal(g.doors[0].teksturaSlojow, dir === 'dl' ? 'v' : dir === 'szer' ? 'h' : undefined);
        for (const id of ['d0', 'd1'])
          assert.equal(
            slojeFormatki(
              g.panels.find((q) => q.klucz === '#dodatkowa:' + id),
              saved,
            ),
            exception && id === 'd0' ? 'dl' : normal,
          );
        grain++;
      }
console.log('OK drzwi i formatki po zapisie i wczytaniu', grain);
let matches = 0;
for (const custom of [true, false])
  for (const same of [true, false])
    for (const decor of ['', 'Dąb', 'HDF własny']) {
      const back = { color: same ? '#111111' : '#333333', decor, thickness: 3 };
      const project = (board) => ({ items: [{ cab: { back: 'hdf' }, mat: { board, back: { ...back } } }] });
      const result = hdfZaKorpusem(
        project({ color: '#222222', decor: 'Klon', plyta: custom ? 'm' : undefined }),
        project({ color: '#111111', decor: 'Dąb' }),
      ).items[0].mat.back;
      assert.equal(result.color, same ? '#222222' : '#333333');
      assert.equal(result.decor, !same || decor === 'HDF własny' ? decor : custom ? '' : 'Klon');
      assert.equal(result.thickness, 3);
      matches++;
    }
console.log('OK zmiana dopasowanego koloru i dekoru HDF', matches);
