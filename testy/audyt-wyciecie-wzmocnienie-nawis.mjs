/* Wyciecie we wzmocnieniu pod plyta tam, gdzie otwor w blacie — takze gdy blat wystaje przed drzwi inaczej niz 10 mm
   (zgloszenie z audytu projektu uzytkownika „Kuchnia test 1”, 2026-12-20; projekt w repo nie trafia — tu fikcyjny ciag).
   Blat z calego arkusza 600 przy korpusie 550 stojacym 10 mm od sciany wystaje przed drzwi 17 mm. Wyciecie w blacie jest
   60 mm od jego przedniej krawedzi, czyli 23 mm za licem korpusu; wyciecie we wzmocnieniu, kontrola „co jest pod wycieciem”
   i podpowiedzi liczyly nawis 10 mm (30 mm za licem) — otwor we wzmocnieniu 7 mm za otworem w blacie, korpus plyty wchodzil
   we wzmocnienie 4 mm, a uwagi tego nie widzialy. Teraz `cabDoGeo` daje prawdziwa krawedz blatu (`przedBlatuSzafki`).
   Sprawdza (bryly 3D szafki i ciagu, formatki, uwagi):
   A — caly arkusz, 10 mm od sciany: otwor we wzmocnieniu = otwor w blacie (23 mm), korpus plyty w otworze, formatka
       „wycięcie 560 × 77”, ostrzezenie o pasku 23 mm (ponizej 30), to samo w 3D ciagu;
   B — nawis 10 mm wpisany dla ciagu: jak dotad 30 mm, bez ostrzezenia o pasku;
   C — wzmocnienie bez wyciecia przy arkuszu 600: blad „wycięcie zaczyna się 23 mm za licem korpusu”. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const ok = (l, c, e = '') => console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await (await b.newContext({ viewport: { width: 1500, height: 1300 } })).newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.goto(URL, { waitUntil: 'networkidle' });

const kolumna = (rails) => ({ w: null, kind: 'doors', doors: 2, shelfTargets: [null], drawers: [], rails });
const szafka = (rails) => ({ name: 'Zlewowa', W: 600, H: 720, D: 550, back: 'hdf', frontMode: 'overlay',
  levels: [{ h: null, cols: [kolumna(rails)] }],
  plinth: { on: true, height: 100, mode: 'under', setback: 0 }, legs: { on: true, height: 100 },
  joints: { topL: 'none', topR: 'none', botL: 'between', botR: 'between' },
  blatWyciecia: [{ typ: 'plyta', rozm: '60', odPrzodu: 60 }] });
const przednie = { orient: 'front', pos: 'top', side: 'left', h: 100, depth: 100, atDepth: 0, fromBack: true, reducesDoor: false };
const lezace = (wyc) => ({ orient: 'shelf', pos: 'top', side: 'left', h: 100, depth: 100, atDepth: 0, fromBack: false, reducesDoor: false, ...(wyc ? { podWyciecie: true } : {}) });
const projekt = (rails, run = {}) => ({ name: 'Wycięcie we wzmocnieniu', active: 0, prices: {},
  runs: [{ id: 'c1', name: 'Ściana A', H: 720, D: 550, worktop: true, wallGap: { bottom: 10, top: null }, plinth: { on: true, height: 100, mode: 'under', setback: 0 }, ...run }],
  items: [{ cab: szafka(rails), runId: 'c1', offset: 0 }] });
const wczytaj = async (q) => {
  await page.evaluate((x) => { localStorage.clear(); localStorage.setItem('szafki:projekt', JSON.stringify(x)); }, q);
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1200);
};
const click = async (l) => { const x = page.getByRole('button', { name: l, exact: true }); if (await x.count()) { await x.first().click(); await page.waitForTimeout(400); return true; } return false; };
const bryly = async (zakres) => {
  await click(zakres); await click('Zamk.');
  await page.evaluate(() => { window.__audytBryl = []; }); await click('3D');
  return page.evaluate(() => { const x = window.__audytBryl; window.__audytBryl = null; return (x || []).filter((s) => s.p); });
};
const uwagi = () => page.evaluate(() => {
  const sec = [...document.querySelectorAll('section')].find((s) => /^Uwagi/.test(s.querySelector('h2')?.textContent || ''));
  return sec ? sec.innerText : '';
});
const formatki = () => page.evaluate(() => {
  const sec = [...document.querySelectorAll('section')].find((s) => /^Formatki do zamówienia/.test(s.querySelector('h2')?.textContent || ''));
  return sec ? sec.innerText : '';
});
// z w 3D: od lica korpusu w glab; blat z otworem i lezace wzmocnienie (18 × 100) z otworem
const otwory = (sol) => {
  const blat = sol.find((s) => (s.otwory || []).length && [...s.d].sort((x, y) => x - y)[0] >= 30);
  const wzm = sol.find((s) => (s.otwory || []).length && Math.round(s.d[1]) === 18 && Math.round(s.d[2]) === 100);
  const kaseta = sol.find((s) => s.tag === 'plyta-kaseta');
  return { blatZ: blat && Math.round(blat.otwory[0][2]), wzmZ: wzm && Math.round(wzm.otwory[0][2]),
    wzm, kaseta, wKasecie: !!(wzm && kaseta && kaseta.p[2] >= wzm.otwory[0][2] - 0.5) };
};

// A — caly arkusz 600, ciag 10 mm od sciany
await wczytaj(projekt([przednie, lezace(true)]));
let s = await bryly('Szafka'), o = otwory(s);
ok('A: blat z całego arkusza — otwór w blacie 23 mm za licem korpusu (600 − 10 − 3 − 550 − 20 = 17 mm przed drzwi)', o.blatZ === 23, JSON.stringify(o.blatZ));
ok('A: otwór we wzmocnieniu tam, gdzie otwór w blacie (23 mm, nie 30)', o.wzmZ === 23 && o.blatZ === o.wzmZ, `wzmocnienie ${o.wzmZ}, blat ${o.blatZ}`);
ok('A: korpus płyty grzewczej mieści się w otworze wzmocnienia', o.wKasecie, JSON.stringify({ kaseta: o.kaseta && o.kaseta.p, wzm: o.wzm && o.wzm.otwory }));
let f = await formatki();
ok('A: formatka wzmocnienia — wycięcie 560 × 77 z tyłu', /Wzmocnienie poziome — wycięcie 560 × 77 z tyłu/.test(f), (f.match(/Wzmocnienie poziome[^\n]*/) || [''])[0]);
let u = await uwagi();
ok('A: ostrzeżenie — przed wycięciem zostaje pasek 23 mm (co najmniej 30)', /pasek 23 mm, za wąski/.test(u), u.slice(0, 400));
// 3D ciagu: z od sciany (ujemne ku przodowi) — przednia krawedz otworu ta sama, 23 mm od przodu wzmocnienia (przod korpusu)
s = await bryly('Ciąg'); o = otwory(s);
ok('A: 3D ciągu — otwór we wzmocnieniu = otwór w blacie, 23 mm od lica korpusu', o.wzmZ != null && o.wzmZ === o.blatZ && o.wzmZ - Math.round(o.wzm.p[2]) === 23,
  `wzmocnienie ${o.wzmZ}, blat ${o.blatZ}, przód wzmocnienia ${o.wzm && Math.round(o.wzm.p[2])}`);

// B — nawis 10 mm wpisany dla ciagu: krawedz blatu jak dotad (30 mm za licem)
await wczytaj(projekt([przednie, lezace(true)], { blatNawis: 10 }));
s = await bryly('Szafka'); o = otwory(s);
ok('B: nawis 10 mm — otwór w blacie i we wzmocnieniu 30 mm za licem (bez zmian)', o.blatZ === 30 && o.wzmZ === 30, `wzmocnienie ${o.wzmZ}, blat ${o.blatZ}`);
f = await formatki(); u = await uwagi();
ok('B: formatka wzmocnienia — wycięcie 560 × 70, bez ostrzeżenia o pasku', /Wzmocnienie poziome — wycięcie 560 × 70 z tyłu/.test(f) && !/pasek \d+ mm, za wąski/.test(u),
  (f.match(/Wzmocnienie poziome[^\n]*/) || [''])[0]);

// C — wzmocnienie lezace bez wyciecia: kontrola pod wycieciem z prawdziwa krawedzia blatu
await wczytaj(projekt([przednie, lezace(false)]));
u = await uwagi();
// plyta nad przednim wzmocnieniem — ostrzezenie z rada „usuń je” (Darek 2026-12-20, `DECYZJE.md`)
ok('C: ostrzeżenie — wycięcie zaczyna się 23 mm za licem korpusu, nad leżącym wzmocnieniem przednim; rada „usuń je”',
  /wycięcie zaczyna się 23 mm za licem korpusu — nad leżącym wzmocnieniem przednim[^\n]*Pod płytą przedniego wzmocnienia zwykle się nie daje/.test(u),
  (u.match(/[^\n]*nad leżącym wzmocnieniem[^\n]*/) || [u.slice(0, 300)])[0]);

ok('strona bez błędów', !errors.length, errors.join('; ').slice(0, 300));
await b.close();
