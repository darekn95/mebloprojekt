/* Eksport formatek do Korner Go (uzytkownik 2026-12-03: „mam … csv z exportu z kornera … zobacz sobie, jak to wygląda”;
   decyzje: kody w tabeli panelu eksportu, zapis w projekcie; bez kodu — nazwa z programu + uwaga; plyty i HDF w pliku,
   blat do zaznaczenia; Opis = nazwa formatki, Info1 = szafki). Wzor pliku: eksport Kornera „export_pieces_*.csv”
   — 28 kolumn, srednik, CRLF, ASCII bez BOM; lewy / prawy = krawedzie wzdluz dlugosci, gorny / dolny — wzdluz szerokosci. */
import pw from './pw.mjs';
import fs from 'fs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ctx = await b.newContext({ viewport: { width: 1500, height: 1300 }, acceptDownloads: true });
await ctx.addInitScript(() => { window.__mpKartyOsobno = false; });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.goto(URL, { waitUntil: 'networkidle' });

const NAGLOWEK = 'Symbol arkusza;Dlugosc;Szerokosc;Ilosc;Opis;Okleina bok lewy;Okleina bok prawy;Okleina bok gorny;Okleina bok dolny;Struktura;Kod kreskowy 1;Kod kreskowy 2;Pogrubianie;Rodzaj oklejania;Kolejnosc oklejania;Cecha;Info1;Info2;Info3;Info4;Info5;Kolor;Typ powierzchni;Obrobka;Parametr1;Parametr2;Uchwyt;Opcje';
const cab = (name, W, o = {}) => ({ name, W, H: 720, D: 560, back: 'hdf', levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }], ...o });
const seed = async (q) => {
  await page.evaluate((p) => { localStorage.clear(); localStorage.setItem('szafki:projekt', JSON.stringify(p)); localStorage.setItem('mp-tryb', 'techniczny'); }, q);
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
};
const zakres = async (l) => { await page.locator('[data-el="zakres-formatki"]').getByRole('button', { name: l, exact: true }).click(); await page.waitForTimeout(600); };
const otworz = async () => { if (!(await page.locator('[data-el="korner"]').count())) { await page.locator('[data-el="korner-otworz"]').first().click(); await page.waitForTimeout(500); } };
const csv = async () => {
  if (!(await page.locator('[data-el="korner-csv"]').count())) { await page.locator('[data-el="korner-tekst"]').click(); await page.waitForTimeout(300); }
  // pole tekstowe zamienia CRLF na LF — konce linii sprawdza pobrany plik
  return (await page.locator('[data-el="korner-csv"]').inputValue()).replace(/\r?\n/g, '\r\n');
};
const wiersze = (t) => t.split('\r\n').slice(1).filter(Boolean).map((l) => l.split(';'));
const plyta = (re) => page.locator('[data-el="korner-plyta"]').filter({ hasText: re }).first();

console.log('== dwie szafki, cały projekt ==');
await seed({ name: 'Kuchnia Łódź', active: 0, prices: {}, items: [{ cab: cab('A', 600) }, { cab: cab('B ż', 1000, { grainMatters: true }) }] });
await zakres('Projekt');
await otworz();
ok('panel „Eksport do Korner Go” otwiera się w karcie Formatki', (await page.locator('[data-el="korner"]').count()) === 1);
let t = await csv();
const linie = t.split('\r\n');
ok('pierwsza linia — nagłówek Kornera dosłownie', linie[0] === NAGLOWEK, linie[0]);
ok('sam ASCII (bez polskich liter, bez BOM)', /^[\x20-\x7e\r\n]*$/.test(t));
ok('bez cudzysłowów', !t.includes('"'));
let w = wiersze(t);
ok('każdy wiersz ma 28 pól', w.length > 5 && w.every((c) => c.length === 28), w.map((c) => c.length).join(','));
ok('liczby całkowite w Dlugosc, Szerokosc, Ilosc', w.every((c) => /^\d+$/.test(c[1]) && /^\d+$/.test(c[2]) && /^[1-9]\d*$/.test(c[3])));
ok('stałe pola jak u Kornera: Pogrubianie 0, Kolejnosc oklejania 0, Struktura 0/1', w.every((c) => c[12] === '0' && c[14] === '0' && /^[01]$/.test(c[9])));
const drzwi = w.find((c) => c[4] === 'Drzwi nakladane' && c[16] === 'A');
ok('drzwi: obrzeże na wszystkich czterech krawędziach', drzwi && drzwi.slice(5, 9).every(Boolean), JSON.stringify(drzwi));
const bok = w.find((c) => c[4].startsWith('Bok') && c[16].includes('A'));
ok('bok: obrzeże na czole (lewy — wzdłuż długości 720), tył bez (plecy HDF)', bok && bok[1] === '720' && bok[5] !== '' && bok[6] === '', JSON.stringify(bok));
const plecy = w.filter((c) => /^Plecy/.test(c[4]));
ok('plecy HDF w pliku, bez obrzeża, Struktura 0', plecy.length >= 1 && plecy.every((c) => c.slice(5, 9).every((x) => x === '') && c[9] === '0'), JSON.stringify(plecy));
ok('Info1 = szafki, bez polskich liter („B z”)', w.some((c) => c[16] === 'B z') && w.some((c) => c[16] === 'A'));
ok('szafka „A” bez słojów — Struktura 0, szafka „B” z „Kierunek usłojenia ma znaczenie” — 1',
  w.filter((c) => c[16] === 'A').every((c) => c[9] === '0') && w.filter((c) => c[16] === 'B z' && !/^Plecy/.test(c[4])).every((c) => c[9] === '1'));
ok('bez kodu: symbol arkusza = nazwa z programu bez polskich liter', w.every((c) => /^(Plyta|HDF)/.test(c[0])), [...new Set(w.map((c) => c[0]))].join(' | '));
ok('uwaga o płytach bez kodu z Kornera', /bez kodu z Kornera/.test(await page.locator('[data-el="korner-uwaga"]').innerText().catch(() => '')));

console.log('\n== kody z katalogu Kornera ==');
const plytaKorpusu = plyta(/^\s*Płyta/);
await plytaKorpusu.locator('[data-el="korner-kod"]').fill('wdcwiolam0263');
await plytaKorpusu.locator('[data-el="korner-obrzeze"]').fill('SIGOBRABS1260');
await page.waitForTimeout(400);
t = await csv(); w = wiersze(t);
const zKodem = w.filter((c) => c[0] === 'WDCWIOLAM0263');
ok('kod płyty w kolumnie „Symbol arkusza” (wielkie litery)', zKodem.length >= 4, String(zKodem.length));
ok('kod obrzeża przy oklejanych krawędziach', zKodem.every((c) => c.slice(5, 9).every((x) => x === '' || x === 'SIGOBRABS1260')) && zKodem.some((c) => c.slice(5, 9).filter(Boolean).length === 4));
ok('HDF bez kodu dalej z nazwą programu', w.some((c) => /^HDF/.test(c[0])));
await page.waitForTimeout(1200);   // zapis projektu w przegladarce idzie 800 ms po ostatniej zmianie
await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
await otworz();
ok('kody zapisane w projekcie — po przeładowaniu dalej są', (await plyta(/^\s*Płyta/).locator('[data-el="korner-kod"]').inputValue()) === 'wdcwiolam0263');
const zapis = await page.evaluate(() => localStorage.getItem('szafki:projekt'));
ok('w zapisie projektu pole „korner”', /"korner":\{/.test(zapis));
await plyta(/^\s*HDF/).locator('[data-el="korner-plik"]').uncheck(); await page.waitForTimeout(300);
t = await csv(); w = wiersze(t);
ok('HDF odznaczony — bez pleców w pliku', !w.some((c) => /^Plecy/.test(c[4])) && w.length > 0);

console.log('\n== pobranie pliku ==');
const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 5000 }).catch(() => null), page.locator('[data-el="korner-pobierz"]').click()]);
ok('„Pobierz plik CSV” pobiera plik formatki-korner-….csv', !!dl && /^formatki-korner-Kuchnia-Lodz\.csv$/.test(dl.suggestedFilename()), dl ? dl.suggestedFilename() : 'brak');
if (dl) {
  const p = await dl.path();
  const bajty = fs.readFileSync(p);
  const tp = bajty.toString('latin1');
  ok('plik: końce linii CRLF, także po ostatnim wierszu, bez samego LF', tp.endsWith('\r\n') && !/[^\r]\n/.test(tp));
  ok('plik = tekst z panelu, bez BOM, sam ASCII', tp === (await csv()) && bajty[0] !== 0xef && [...bajty].every((x) => x < 128));
}

console.log('\n== zakres Szafka ==');
await zakres('Szafka');
await otworz();
t = await csv(); w = wiersze(t);
ok('Szafka: same formatki aktywnej szafki, Info1 = jej nazwa', w.length > 0 && w.every((c) => c[16] === 'A'), [...new Set(w.map((c) => c[16]))].join(','));
ok('Szafka: kody wpisane w projekcie działają też tu', w.some((c) => c[0] === 'WDCWIOLAM0263'));

console.log('\n== blat roboczy ==');
const PL = { on: true, height: 100, mode: 'under', setback: 0 };
await seed({ name: 'B', active: 0, prices: {}, runs: [{ id: 'c1', name: 'Ściana 1', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PL, worktop: true, corner: null }],
  items: [{ cab: cab('A', 600, { plinth: PL, legs: { on: false } }), runId: 'c1', offset: 0 }, { cab: cab('B', 800, { plinth: PL, legs: { on: false } }), runId: 'c1', offset: 600 }] });
await zakres('Projekt').catch(() => {});
await otworz();
const blat = plyta(/Blat/);
ok('blat roboczy w tabeli płyt, domyślnie odznaczony', (await blat.count()) === 1 && !(await blat.locator('[data-el="korner-plik"]').isChecked()));
t = await csv(); w = wiersze(t);
ok('blat odznaczony — nie ma go w pliku', !w.some((c) => /^Blat/.test(c[4])));
await blat.locator('[data-el="korner-plik"]').check(); await page.waitForTimeout(300);
t = await csv(); w = wiersze(t);
ok('blat zaznaczony — jest w pliku', w.some((c) => /^Blat/.test(c[4])));

console.log('\nBLEDY:', errors.length ? errors.join('; ') : '(brak)');
if (errors.length) bledy++;
await b.close();
process.exit(bledy ? 1 : 0);
