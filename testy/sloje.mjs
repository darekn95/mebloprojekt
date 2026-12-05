/* Sloje przy kazdej formatce (uzytkownik 2026-12-03, wariant A po zrzutach: „nie zawsze usłojenie ma znaczenie, czasem nie ma”;
   „brakuje opcji fronty wzdłuż albo w poprzek”; „wzdłuż szerokości też”): w tabeli formatek szafki trzy stany przy kazdej
   formatce — wzdluz / w poprzek / dowolnie — i przyciski dla calej szafki. Ten sam wybor dziala w rozkroju (formatka „w poprzek”
   lezy na arkuszu z zamienionymi wymiarami, bez obracania), w PDF i w tekscie dla Korner Go (Struktura 1, dlugosc wzdluz slojow). */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ctx = await b.newContext({ viewport: { width: 1500, height: 1300 } });
await ctx.addInitScript(() => { window.__mpKartyOsobno = false; });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.goto(URL, { waitUntil: 'networkidle' });

const D = () => ({ h: 'auto', front: null, handle: true });
const CAB = { name: 'K', W: 600, H: 720, D: 560, back: 'hdf', levels: [
  { h: 200, cols: [{ kind: 'drawers', w: null, drawers: [D()] }] },
  { h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] };
const seed = async () => {
  await page.evaluate((p) => { localStorage.clear(); localStorage.setItem('szafki:projekt', JSON.stringify(p)); localStorage.setItem('mp-tryb', 'techniczny'); },
    { name: 'S', active: 0, prices: {}, items: [{ cab: CAB }] });
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
};
const stany = () => page.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-el="sloje-formatki"]')].map((d) =>
  [d.getAttribute('data-nazwa'), (d.querySelector('button.bg-teal-700') || {}).getAttribute?.('data-sloje') || null])));
const zbior = async (k) => { await page.locator(`[data-el="sloje-szafki"] [data-sloje-szafki="${k}"]`).click(); await page.waitForTimeout(1200); };   // zapis 800 ms po zmianie
const zapis = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab);
const korner = async () => {
  if (!(await page.locator('[data-el="korner"]').count())) { await page.locator('[data-el="korner-otworz"]').first().click(); await page.waitForTimeout(400); }
  if (!(await page.locator('[data-el="korner-csv"]').count())) { await page.locator('[data-el="korner-tekst"]').click(); await page.waitForTimeout(300); }
  return (await page.locator('[data-el="korner-csv"]').inputValue()).split(/\r?\n/).filter(Boolean).map((l) => l.split(';'));
};
const czesci = async (re) => { await page.waitForTimeout(1800);   // rozkroj liczy sie 1 s po zmianie
  return page.evaluate((src) => { const pl = window.__audytRozkroj; if (!pl) return null;
    return pl.groups.flatMap((g) => g.sheets.flatMap((s) => s.parts)).filter((p) => new RegExp(src).test(p.name)).map((p) => ({ w: p.w, h: p.h, rot: p.rot, grain: p.grain })); }, re.source); };

await seed();
let s = await stany();
ok('przy każdej formatce trzy przyciski słojów (bez „Kierunek usłojenia” — wszystkie dowolnie)', Object.keys(s).length >= 6 && Object.values(s).every((v) => v === 'dow'), JSON.stringify(s));
let k = await korner();
ok('Korner: bez słojów — Struktura 0 wszędzie', k.every((c) => c[9] === '0'));

console.log('\n== przyciski dla całej szafki ==');
await zbior('wszystkie');
s = await stany();
ok('„wszystkie wzdłuż”: szafka z „Kierunek usłojenia”, wszystko wzdłuż poza plecami', (await zapis()).grainMatters === true
  && Object.entries(s).every(([n, v]) => (/^Plecy/.test(n) ? v === 'dow' : v === 'dl')), JSON.stringify(s));
await zbior('widoczne');
s = await stany();
ok('„widoczne wzdłuż, niewidoczne dowolnie”: półka, dno szuflady i tył szuflady dowolnie; bok, drzwi, front wzdłuż',
  s['Półka przelotowa'] === 'dow' && s['Dno / wieniec'] === 'dow' && s['Dno szuflady'] === 'dow' && s['Tył szuflady'] === 'dow' && /^dl$/.test(s['Bok'] || s['Bok lewy']) && s['Drzwi nakładane'] === 'dl' && s['Front szuflady'] === 'dl', JSON.stringify(s));
await zbior('fronty-szer');
s = await stany();
ok('„fronty w poprzek”: drzwi i front szuflady w poprzek, reszta bez zmian', s['Drzwi nakładane'] === 'szer' && s['Front szuflady'] === 'szer' && s['Półka przelotowa'] === 'dow', JSON.stringify(s));
ok('wyjątki zapisane w szafce (`sloje` po nazwie)', (await zapis()).sloje['Front szuflady'] === 'szer');

console.log('\n== rozkrój i Korner przy „w poprzek” ==');
const fr = await czesci(/^Front szuflady/);
ok('rozkrój: front szuflady w poprzek — na arkuszu szerokością wzdłuż słojów, bez obracania', fr && fr.length === 1 && fr[0].grain === true && !fr[0].rot && fr[0].w > fr[0].h, JSON.stringify(fr));
const polka = await czesci(/^Półka przelotowa/);
ok('rozkrój: półka dowolnie — może się obracać (bez słojów)', polka && polka.length === 1 && polka[0].grain === false, JSON.stringify(polka));
k = await korner();
const frK = k.find((c) => c[4] === 'Front szuflady');
const bokK = k.find((c) => /^Bok/.test(c[4]));
const polK = k.find((c) => c[4] === 'Półka przelotowa');
ok('Korner: front w poprzek — długość = szerokość frontu (596), Struktura 1, obrzeże na 4 krawędziach', frK && +frK[1] > +frK[2] && frK[9] === '1' && frK.slice(5, 9).every(Boolean), JSON.stringify(frK));
ok('Korner: bok wzdłuż — Struktura 1, długość 720', bokK && bokK[1] === '720' && bokK[9] === '1', JSON.stringify(bokK));
ok('Korner: półka dowolnie — Struktura 0', polK && polK[9] === '0', JSON.stringify(polK));

console.log('\n== pojedyncza formatka ==');
await page.locator('[data-el="sloje-formatki"][data-nazwa="Półka przelotowa"] [data-sloje="dl"]').click(); await page.waitForTimeout(1200);
s = await stany();
ok('klik „wzdłuż” przy półce zmienia tylko ją', s['Półka przelotowa'] === 'dl' && s['Dno szuflady'] === 'dow' && s['Front szuflady'] === 'szer', JSON.stringify(s));
await page.locator('[data-el="sloje-formatki"][data-nazwa="Front szuflady"] [data-sloje="dl"]').click(); await page.waitForTimeout(1200);
ok('front z powrotem „wzdłuż” = ustawienie szafki — wyjątek zdjęty', !('Front szuflady' in (await zapis()).sloje), JSON.stringify((await zapis()).sloje));
await zbior('dowolnie');
s = await stany();
ok('„wszystkie dowolnie”: bez „Kierunek usłojenia”, wyjątki zdjęte', (await zapis()).grainMatters === false && Object.keys((await zapis()).sloje).length === 0 && Object.values(s).every((v) => v === 'dow'));

console.log('\n== szeroka formatka w poprzek nie mieści się na arkuszu ==');
await page.evaluate(() => { const p = JSON.parse(localStorage.getItem('szafki:projekt'));
  p.items[0].cab = { ...p.items[0].cab, W: 2400, H: 400, levels: [{ h: null, cols: [{ kind: 'drawers', w: null, drawers: [{ h: 'auto', front: null, handle: true }] }] }], grainMatters: true, sloje: { 'Front szuflady': 'szer' } };
  localStorage.setItem('szafki:projekt', JSON.stringify(p)); });
await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
const uw = await page.evaluate(() => document.body.innerText);
ok('front 2400 w poprzek (wzdłuż 2400) mieści się — brak błędu arkusza dla frontu', !/Front szuflady [\d ,]+ × [\d ,]+ mm nie mieści się na arkuszu/.test(uw));
await page.evaluate(() => { const p = JSON.parse(localStorage.getItem('szafki:projekt')); p.items[0].cab.H = 2300; p.items[0].cab.sloje = { 'Front szuflady': 'dl' };
  localStorage.setItem('szafki:projekt', JSON.stringify(p)); });
await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
const uw2 = await page.evaluate(() => document.body.innerText);
ok('front 2300 × 2400 wzdłuż (2300 wzdłuż słojów, 2400 w poprzek > 2061) — błąd arkusza', /Front szuflady [\d ,]+ × [\d ,]+ mm nie mieści się na arkuszu/.test(uw2));

console.log('\nBLEDY:', errors.length ? errors.join('; ') : '(brak)');
if (errors.length) bledy++;
await b.close();
process.exit(bledy ? 1 : 0);
