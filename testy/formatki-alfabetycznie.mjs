/* Kolejność wierszy w formatkach (Darek 2026-12-21: „W formatkach mamy lekki bałagan. Trzeba by było to sortować
   alfabetycznie”, `sortujFormatki`):
   - grupy płyt jak dotąd — blat na górze, fronty, korpus, HDF na dole;
   - w grupie po nazwie alfabetycznie (polskie litery, liczby po kolei: „Półka 2” przed „Półka 10”);
   - ta sama nazwa — od większej długości, potem szerokości;
   - tak samo w formatkach szafki (kolumna „Nr” idzie po nowej kolejności) i całego projektu.
   Obie wersje: artefakt (5205) i STD=1 (standalone, 5199). */
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (!c && e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

const PL = { on: true, height: 100, mode: 'under', setback: 0 };
const dod = (id, name, a, b, matKey = 'board') => ({ id, name, a, b, qty: 1, matKey, edges: {} });
const dol = (name, cols, o = {}) => ({ cab: { name, W: 600, H: 720, D: 570, plinth: PL, legs: { on: true, height: 100 },
  levels: [{ h: null, cols }], ...o }, runId: 'A', roomId: 'p1', offset: 0 });
const P = { name: 'Sortowanie', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }],
  runs: [{ id: 'A', name: 'Ściana A', roomId: 'p1', wallW: null, gap: 0, mountY: 0, H: 720, D: 570, plinth: PL, worktop: true, corner: null }],
  items: [
    dol('D1', [{ kind: 'doors', doors: 2, w: null, shelfTargets: [null, null] }], { extraParts: [
      dod('x1', 'Żabka', 300, 100), dod('x2', 'Listwa 10', 500, 60), dod('x3', 'Listwa 2', 400, 60),
      dod('x4', 'Ażur', 200, 100), dod('x5', 'Łącznik', 300, 80), dod('x6', 'Listwa 2', 700, 60),
      dod('x7', 'Zaślepka', 250, 100, 'back'), dod('x8', 'Atrapa', 250, 100, 'front') ] }),
    dol('D2', [{ kind: 'drawers', drawers: [{ h: 'auto' }, { h: 'auto' }, { h: 'auto' }] }]),
  ] };

const KOL = new Intl.Collator('pl', { numeric: true, sensitivity: 'base' });
// czy wiersze idą po nazwie (a przy tej samej nazwie — od większej długości) w każdym ciągłym kawałku tej samej płyty
const posortowane = (w) => {
  const zle = [];
  for (let k = 1; k < w.length; k++) {
    const x = w[k - 1], y = w[k];
    if (x.plyta !== y.plyta) continue;
    const c = KOL.compare(x.name, y.name);
    if (c > 0 || (c === 0 && Number(x.a) < Number(y.a))) zle.push(`${x.name} ${x.a} > ${y.name} ${y.a}`);
  }
  return zle;
};

const ctx = await b.newContext({ viewport: { width: 1400, height: 1100 } });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, P);
await page.goto(URL, { waitUntil: 'networkidle' });
await page.getByText('Zapisz do pliku').first().waitFor();
await page.waitForTimeout(800);

const num = (s) => Number(String(s).replace(/\s/g, '').replace(',', '.'));
const wierszeSzafki = () => page.locator('[data-el="formatka-id"]').evaluateAll((els) => els.map((td) => {
  const c = td.closest('tr').cells; const nz = c[0].querySelector('[data-el="formatka-nazwa"], [data-el="formatka-nazwa-reczna"]');
  return { id: td.textContent.trim(), name: (nz || c[0]).innerText.trim(), plyta: c[1].innerText.trim(), a: c[2].innerText.trim(), b: c[3].innerText.trim() };
}));

console.log('\n== formatki szafki D1 ==');
let w = (await wierszeSzafki()).map((r) => ({ ...r, a: num(r.a), b: num(r.b) }));
const opis = (t) => t.map((r) => `${r.id} ${r.name} ${r.a}×${r.b} [${r.plyta}]`).join(' | ');
ok('D1 ma wiersze', w.length >= 8, opis(w));
ok('w każdej płycie alfabetycznie (polskie litery, liczby po kolei)', posortowane(w).length === 0, posortowane(w).join('; ') + ' :: ' + opis(w));
const idx = (n, a) => w.findIndex((r) => r.name === n && (a == null || r.a === a));
ok('„Ażur” przed „Bok”, „Łącznik” po „Listwa”, „Żabka” po „Wieniec” (ta sama płyta korpusu)',
  idx('Ażur') >= 0 && idx('Ażur') < w.findIndex((r) => /^Bok/.test(r.name)) && idx('Łącznik') > idx('Listwa 10')
    && w.findIndex((r) => /^Wieniec/.test(r.name)) < idx('Żabka'), opis(w));
ok('„Listwa 2” przed „Listwa 10”; dwie „Listwa 2” — 700 przed 400', idx('Listwa 2', 700) >= 0 && idx('Listwa 2', 700) < idx('Listwa 2', 400) && idx('Listwa 2', 400) < idx('Listwa 10'), opis(w));
ok('grupy płyt zostają: front „Atrapa” przed korpusem, HDF „Zaślepka” po korpusie',
  idx('Atrapa') < idx('Ażur') && idx('Zaślepka') > idx('Żabka'), opis(w));
const plecy = w.findIndex((r) => /^Plecy/.test(r.name));
ok('HDF na dole: „Plecy” i „Zaślepka” po wszystkich płytach korpusu', plecy > idx('Żabka') && plecy < idx('Zaślepka'), opis(w));
ok('kolumna „Nr” po nowej kolejności: S1-01, S1-02…', w.every((r, k) => r.id === `S1-${String(k + 1).padStart(2, '0')}`), opis(w));

console.log('\n== formatki szafki D2 (szuflady) ==');
await page.getByRole('button', { name: 'D2', exact: true }).first().click(); await page.waitForTimeout(600);
w = (await wierszeSzafki()).map((r) => ({ ...r, a: num(r.a), b: num(r.b) }));
ok('D2: alfabetycznie w każdej płycie', w.length >= 5 && posortowane(w).length === 0, posortowane(w).join('; ') + ' :: ' + opis(w));

console.log('\n== formatki całego projektu ==');
const zakres = page.locator('[data-el="zakres-formatki"]').first();
if (await zakres.count()) {
  await zakres.getByRole('button', { name: /Projekt/ }).first().click(); await page.waitForTimeout(800);
}
const tab = page.locator('table').filter({ has: page.locator('th', { hasText: /^Szafka$/ }) }).first();
const wp = (await tab.locator('tbody tr').evaluateAll((trs) => trs.map((tr) => ({ name: tr.cells[0].innerText.trim(),
  plyta: tr.cells[2].innerText.trim(), a: tr.cells[3].innerText.trim() })))).map((r) => ({ ...r, a: num(r.a) }));
ok('lista projektu ma wiersze obu szafek (Ażur i Front szuflady)', wp.some((r) => r.name === 'Ażur') && wp.some((r) => /^Front szuflady/.test(r.name)),
  wp.map((r) => r.name).join(' | '));
ok('lista projektu: alfabetycznie w każdej płycie', posortowane(wp).length === 0, posortowane(wp).join('; ') + ' :: ' + wp.map((r) => `${r.name} ${r.a} [${r.plyta}]`).join(' | '));
const ip = (n) => wp.findIndex((r) => r.name === n);
ok('lista projektu: front przed korpusem, HDF na końcu', ip('Atrapa') < ip('Ażur') && ip('Zaślepka') === wp.length - 1 || /Plecy|Dno szuflady/.test(wp[wp.length - 1].name),
  wp.map((r) => r.name).join(' | '));

ok('bez błędów strony', errors.length === 0, errors.join(' | '));
await b.close();
console.log(bledy ? `\nBŁĘDÓW: ${bledy}` : '\nWSZYSTKO OK');
process.exit(bledy ? 1 : 0);
