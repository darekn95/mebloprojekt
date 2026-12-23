// Listwa montazowa do zawieszek przy wiecej niz 9 kawalkach: pierwszy pasujacy kupowal odcinek za duzo
// (Claude 2026-12-23, przy odbiorze A22-01). 11 kawalkow, 6 266 mm: wystarcza 8 m, wczesniej 9 m.
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../szafki.jsx', import.meta.url), 'utf8');
const body = src.slice(src.indexOf('const LISTWA_ODCINKI ='), src.indexOf('const RZAZ_UCHWYTU ='));
const { listwaZakup } = new Function(body + ';return {listwaZakup}')();
const kaw = (ls) => ls.map((dl) => ({ dl, gdzie: '' }));
const sprawdz = (ls, oczek) => {
  const z = listwaZakup(kaw(ls));
  assert.deepEqual(z.sztangi.flatMap((q) => q.kawalki.map((k) => k.dl)).sort((a, b) => a - b), [...ls].sort((a, b) => a - b));
  assert.ok(z.sztangi.every((q) => q.kawalki.reduce((s, k) => s + k.dl, 0) <= q.dl), JSON.stringify(z.sztangi));
  assert.equal(z.zakup, oczek, JSON.stringify(z.sztangi.map((q) => [q.dl, q.kawalki.map((k) => k.dl)])));
};
sprawdz([525, 1036, 499, 796, 451, 838, 611, 655, 516, 875, 839], 8000);
sprawdz([510, 544, 638, 856, 651, 272, 430, 593, 906, 632, 383, 492], 7000);
// skracanie (`min`) dalej dziala przy duzej liczbie kawalkow
const z = listwaZakup([...kaw([900, 900, 900, 900, 900, 900, 900, 900, 900]), { dl: 1100, min: 1000, gdzie: '' }]);
assert.equal(z.zakup, 10000);
// czas: 60 kawalkow liczy sie od razu
const t0 = performance.now();
listwaZakup(kaw(Array.from({ length: 60 }, (_, i) => 250 + ((i * 137) % 800))));
assert.ok(performance.now() - t0 < 500);
console.log('  OK   Listwa zawieszek: ponad 9 kawałków bez zbędnego odcinka (8 m zamiast 9 m).');
