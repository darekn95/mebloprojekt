/* Eksport formatek do Korner Go (uzytkownik 2026-12-03: „mam … csv z exportu z kornera … zobacz sobie, jak to wygląda”;
   decyzje: kody w tabeli panelu eksportu, zapis w projekcie; bez kodu — nazwa z programu + uwaga; plyty i HDF w pliku,
   blat do zaznaczenia; Opis = nazwa formatki, Info1 = szafki). Import sprawdzony w Kornerze przez sesje na komputerze
   uzytkownika: tylko przez schowek, BEZ naglowka, srednik, CRLF, kropka dziesietna, polskie litery dzialaja, Opis do 30 znakow;
   lewy / prawy = krawedzie wzdluz dlugosci, gorny / dolny — wzdluz szerokosci, Struktura 1 — sloje wzdluz dlugosci. */
import pw from './pw.mjs';
import fs from 'fs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ctx = await b.newContext({ viewport: { width: 1500, height: 1300 }, acceptDownloads: true });
await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new globalThis.URL(URL).origin });
await ctx.addInitScript(() => { window.__mpKartyOsobno = false; });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.goto(URL, { waitUntil: 'networkidle' });

const cab = (name, W, o = {}) => ({ name, W, H: 720, D: 560, back: 'hdf', levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }], ...o });
const seed = async (q) => {
  await page.evaluate((p) => { localStorage.clear(); localStorage.setItem('szafki:projekt', JSON.stringify(p)); localStorage.setItem('mp-tryb', 'techniczny'); }, q);
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
};
const zakres = async (l) => { await page.locator('[data-el="zakres-formatki"]').getByRole('button', { name: l, exact: true }).click(); await page.waitForTimeout(600); };
const otworz = async () => { if (!(await page.locator('[data-el="korner"]').count())) { await page.locator('[data-el="korner-otworz"]').first().click(); await page.waitForTimeout(500); } };
const csv = async () => {
  if (!(await page.locator('[data-el="korner-csv"]').count())) { await page.locator('[data-el="korner-tekst"]').click(); await page.waitForTimeout(300); }
  // pole tekstowe zamienia CRLF na LF — konce linii sprawdza pobrany plik i schowek
  return (await page.locator('[data-el="korner-csv"]').inputValue()).replace(/\r?\n/g, '\r\n');
};
const wiersze = (t) => t.split('\r\n').filter(Boolean).map((l) => l.split(';'));
const plyta = (re) => page.locator('[data-el="korner-plyta"]').filter({ hasText: re }).first();

console.log('== dwie szafki, cały projekt ==');
// „A” — plyty domyslne (Dąb sonoma + HDF sonoma: kody domyslne Kornera), „B ż” — Orzech (bez kodow domyslnych)
const ORZECH = { board: { name: 'Płyta', thickness: 18, color: '#7a5638' }, front: { name: 'Płyta', thickness: 18, color: '#7a5638' },
  back: { name: 'HDF', thickness: 3, color: '#7a5638' } };
await seed({ name: 'Kuchnia Łódź', active: 0, prices: {}, items: [{ cab: cab('A', 600) }, { cab: cab('B ż', 1000, { grainMatters: true }), mat: ORZECH }] });
await zakres('Projekt');
await otworz();
ok('panel „Eksport do Korner Go” otwiera się w karcie Formatki, z instrukcją importu przez schowek', (await page.locator('[data-el="korner"]').count()) === 1
  && /Import.*Schowek.*Importuj/s.test(await page.locator('[data-el="korner-instrukcja"]').innerText()));
let t = await csv();
let w = wiersze(t);
ok('bez wiersza nagłówka — pierwszy wiersz to formatka', w.length > 5 && !/Symbol arkusza|Dlugosc/.test(t) && /^\d/.test(w[0][1]), t.split('\r\n')[0]);
ok('bez cudzysłowów i tabulatorów', !/["\t]/.test(t));
ok('każdy wiersz ma 28 pól', w.every((c) => c.length === 28), w.map((c) => c.length).join(','));
ok('wymiary liczbą z kropką (najwyżej 2 miejsca), ilość całkowita', w.every((c) => /^\d+(\.\d{1,2})?$/.test(c[1]) && /^\d+(\.\d{1,2})?$/.test(c[2]) && /^[1-9]\d*$/.test(c[3])));
ok('stałe pola jak u Kornera: Pogrubianie 0, EdgesSymbol pusty, Kolejnosc oklejania 0, Struktura 0/1', w.every((c) => c[12] === '0' && c[13] === '' && c[14] === '0' && /^[01]$/.test(c[9])));
ok('Opis najwyżej 30 znaków (Korner obcina)', w.every((c) => c[4].length <= 30));
const drzwi = w.find((c) => c[4] === 'Drzwi nakładane' && c[16] === 'A');
ok('drzwi: obrzeże na wszystkich czterech krawędziach, polskie litery w opisie', drzwi && drzwi.slice(5, 9).every(Boolean), JSON.stringify(drzwi));
const bok = w.find((c) => c[4].startsWith('Bok') && c[16].includes('A'));
ok('bok: obrzeże na czole (lewy — wzdłuż długości 720), tył bez (plecy HDF)', bok && bok[1] === '720' && bok[5] !== '' && bok[6] === '', JSON.stringify(bok));
const plecy = w.filter((c) => /^Plecy/.test(c[4]));
ok('plecy HDF w pliku, bez obrzeża, Struktura 0', plecy.length >= 1 && plecy.every((c) => c.slice(5, 9).every((x) => x === '') && c[9] === '0'), JSON.stringify(plecy));
ok('Info1 = szafki z polskimi literami („B ż”)', w.some((c) => c[16] === 'B ż') && w.some((c) => c[16] === 'A'));
ok('szafka „A” bez słojów — Struktura 0, szafka „B” z „Kierunek usłojenia ma znaczenie” — 1',
  w.filter((c) => c[16] === 'A').every((c) => c[9] === '0') && w.filter((c) => c[16] === 'B ż' && !/^Plecy/.test(c[4])).every((c) => c[9] === '1'));
// Dąb sonoma 18 i HDF sonoma maja kody domyslne (uzytkownik 2026-12-04: „domyślny sonoma”, „hdf sonoma”); Orzech — bez kodu
const wA = w.filter((c) => c[16] === 'A'), wB = w.filter((c) => c[16] === 'B ż');
ok('szafka A (Dąb sonoma): domyślne kody WDCWIOLAM0295, obrzeże SIGOBRABS1119 i HDF WDCHDFLAK0005',
  wA.filter((c) => !/^Plecy/.test(c[4])).every((c) => c[0] === 'WDCWIOLAM0295') && wA.filter((c) => /^Plecy/.test(c[4])).every((c) => c[0] === 'WDCHDFLAK0005')
  && wA.some((c) => c[5] === 'SIGOBRABS1119') && wA.every((c) => c.slice(5, 9).every((x) => x === '' || x === 'SIGOBRABS1119')), [...new Set(wA.map((c) => c[0]))].join(' | '));
ok('szafka B (Orzech): przy krawędziach „obrzeże …” (bez kodu obrzeża)', w.filter((c) => c[16] === 'B ż').some((c) => /^obrzeże Płyta Orzech$/.test(c[5])));
ok('szafka B (Orzech — bez kodu): symbol arkusza = nazwa z programu', wB.length > 0 && wB.every((c) => /^(Płyta|HDF)/.test(c[0])), [...new Set(wB.map((c) => c[0]))].join(' | '));
ok('uwaga o płytach bez kodu z Kornera', /bez kodu z Kornera/.test(await page.locator('[data-el="korner-uwaga"]').innerText().catch(() => '')));

console.log('\n== kody z katalogu Kornera ==');
const plytaKorpusu = plyta(/^\s*Płyta Dąb sonoma/);
await plytaKorpusu.locator('[data-el="korner-kod"]').fill('wdcwiolam0263');
await plytaKorpusu.locator('[data-el="korner-obrzeze"]').fill('SIGOBRABS1260');
await page.waitForTimeout(400);
t = await csv(); w = wiersze(t);
const zKodem = w.filter((c) => c[0] === 'WDCWIOLAM0263');
ok('kod płyty w kolumnie „Symbol arkusza” (wielkie litery)', zKodem.length >= 3 && zKodem.every((c) => c[16] === 'A'), String(zKodem.length));
ok('kod obrzeża przy oklejanych krawędziach', zKodem.every((c) => c.slice(5, 9).every((x) => x === '' || x === 'SIGOBRABS1260')) && zKodem.some((c) => c.slice(5, 9).filter(Boolean).length === 4));
ok('HDF Orzech bez kodu dalej z nazwą programu', w.some((c) => /^HDF/.test(c[0])));
await page.waitForTimeout(1200);   // zapis projektu w przegladarce idzie 800 ms po ostatniej zmianie
await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
await otworz();
ok('kody zapisane w projekcie — po przeładowaniu dalej są', (await plyta(/^\s*Płyta Dąb sonoma/).locator('[data-el="korner-kod"]').inputValue()) === 'wdcwiolam0263');
const zapis = await page.evaluate(() => localStorage.getItem('szafki:projekt'));
ok('w zapisie projektu pole „korner”', /"korner":\{/.test(zapis));
await plyta(/^\s*HDF Dąb sonoma/).locator('[data-el="korner-plik"]').uncheck(); await page.waitForTimeout(300);
t = await csv(); w = wiersze(t);
ok('HDF sonoma odznaczony — bez pleców szafki A w tekście (plecy Orzech zostają)', !w.some((c) => /^Plecy/.test(c[4]) && c[16] === 'A') && w.some((c) => /^Plecy/.test(c[4]) && c[16] === 'B ż'));

console.log('\n== schowek i plik ==');
await page.locator('[data-el="korner-kopiuj"]').click(); await page.waitForTimeout(500);
const sch = await page.evaluate(() => navigator.clipboard.readText().catch(() => null));
ok('„Kopiuj dla Korner Go”: w schowku tekst z panelu, CRLF, bez nagłówka', sch === t && sch.endsWith('\r\n') && !/[^\r]\n/.test(sch), (sch || '').slice(0, 60));
ok('po kopiowaniu podpowiedź „Import → Schowek → Importuj → Przelicz”', /Schowek.*Importuj.*Przelicz/.test(await page.locator('[data-el="korner-info"]').innerText()));
const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 5000 }).catch(() => null), page.locator('[data-el="korner-pobierz"]').click()]);
ok('„Pobierz plik CSV (kopia)” pobiera formatki-korner-….csv (nazwa bez polskich liter)', !!dl && /^formatki-korner-Kuchnia-Lodz\.csv$/.test(dl.suggestedFilename()), dl ? dl.suggestedFilename() : 'brak');
if (dl) {
  const bajty = fs.readFileSync(await dl.path());
  const tp = bajty.toString('utf8');
  ok('plik: UTF-8 bez BOM, końce linii CRLF, ta sama treść co schowek', bajty[0] !== 0xef && tp === t && tp.endsWith('\r\n') && !/[^\r]\n/.test(tp));
}

console.log('\n== zakres Szafka ==');
await zakres('Szafka');
await otworz();
t = await csv(); w = wiersze(t);
ok('Szafka: same formatki aktywnej szafki, Info1 = jej nazwa', w.length > 0 && w.every((c) => c[16] === 'A'), [...new Set(w.map((c) => c[16]))].join(','));
ok('Szafka: kody wpisane w projekcie działają też tu', w.some((c) => c[0] === 'WDCWIOLAM0263'));

console.log('\n== blat roboczy, długa nazwa ==');
const PL = { on: true, height: 100, mode: 'under', setback: 0 };
await seed({ name: 'B', active: 0, prices: {}, runs: [{ id: 'c1', name: 'Ściana 1', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PL, worktop: true, corner: null }],
  items: [{ cab: cab('A', 600, { plinth: PL, legs: { on: false } }), runId: 'c1', offset: 0 }, { cab: cab('B', 800, { plinth: PL, legs: { on: false }, blatWyciecia: [{ typ: 'plyta' }] }), runId: 'c1', offset: 600 }] });
await zakres('Projekt').catch(() => {});
await otworz();
const blat = plyta(/Blat/);
ok('blat roboczy w tabeli płyt, domyślnie odznaczony', (await blat.count()) === 1 && !(await blat.locator('[data-el="korner-plik"]').isChecked()));
t = await csv(); w = wiersze(t);
ok('blat odznaczony — nie ma go w tekście', !w.some((c) => /^Blat/.test(c[4])));
await blat.locator('[data-el="korner-plik"]').check(); await page.waitForTimeout(300);
t = await csv(); w = wiersze(t);
const bl = w.filter((c) => /^Blat/.test(c[4]));
ok('blat zaznaczony — jest w tekście', bl.length >= 1, JSON.stringify(bl));
ok('blat z wycięciem pod płytę — ostrzeżenie o obróbce (Korner tnie prostokąt)', /wycięcie albo otwór — Korner tnie sam prostokąt/.test(await page.locator('[data-el="korner-obrobka"]').innerText().catch(() => '')));
const dlugi = bl.find((c) => c[17]);
ok('nazwa dłuższa niż 30 znaków: w opisie skrót z „...”, cała nazwa w Info2, podpowiedź w panelu', !!dlugi && dlugi[4].length <= 30 && dlugi[4].endsWith('...') && dlugi[17].length > 30
  && (await page.locator('[data-el="korner-dlugie"]').count()) === 1, JSON.stringify(bl));

console.log('\n== domyślne kody: biały mat ==');
const BIALY = { board: { name: 'Płyta', thickness: 18, color: '#e8e6e1' }, front: { name: 'Płyta', thickness: 18, color: '#e8e6e1' },
  back: { name: 'HDF', thickness: 3, color: '#e8e6e1' } };
await seed({ name: 'W', active: 0, prices: {}, items: [{ cab: cab('A', 600), mat: BIALY }] });
await otworz();
const bial = plyta(/^\s*Płyta Biały mat/), hdfB = plyta(/^\s*HDF/);
ok('Płyta Biały mat: pola wypełnione domyślnie WDCWIOLAM0263 / SIGOBRABS1260 z dopiskiem „domyślny”', (await bial.locator('[data-el="korner-kod"]').inputValue()) === 'WDCWIOLAM0263'
  && (await bial.locator('[data-el="korner-obrzeze"]').inputValue()) === 'SIGOBRABS1260' && (await bial.locator('[data-el="korner-domyslny"]').count()) === 2);
ok('biały HDF: domyślnie WDCHDFLAK0001', (await hdfB.locator('[data-el="korner-kod"]').inputValue()) === 'WDCHDFLAK0001');
ok('bez uwagi o płytach bez kodu', (await page.locator('[data-el="korner-uwaga"]').count()) === 0);
t = await csv(); w = wiersze(t);
ok('tekst: płyty z domyślnymi kodami, obrzeże SIGOBRABS1260', w.length > 0 && w.every((c) => /^(WDCWIOLAM0263|WDCHDFLAK0001)$/.test(c[0])) && w.some((c) => c[5] === 'SIGOBRABS1260'), [...new Set(w.map((c) => c[0]))].join(','));
await bial.locator('[data-el="korner-kod"]').fill('WDCWIOLAM0999'); await page.waitForTimeout(400);
t = await csv(); w = wiersze(t);
ok('wpisany inny kod ma pierwszeństwo (bez dopisku „domyślny” przy płycie)', w.some((c) => c[0] === 'WDCWIOLAM0999') && !w.some((c) => c[0] === 'WDCWIOLAM0263')
  && (await bial.locator('[data-el="korner-domyslny"]').count()) === 1);

console.log('\nBLEDY:', errors.length ? errors.join('; ') : '(brak)');
if (errors.length) bledy++;
await b.close();
process.exit(bledy ? 1 : 0);
