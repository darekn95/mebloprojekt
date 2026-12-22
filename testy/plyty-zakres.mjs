/* Zakres zmian dla dekorów płyt (2026-12-22: „dekory płyt zmienia się jeszcze po staremu” — ma działać jak przy uchwytach
   i lakierze: tylko ta szafka / cały ciąg / całe pomieszczenie, przy wariantach tylko otwarty wariant). Wspólna ścieżka
   `przeniesPlyte` w trybie technicznym (pytanie „Zmienić ten kolor także w innych szafkach?”) i w makiecie szczegółowej
   („cały ciąg”, „jak w tej szafce — w całym pomieszczeniu”).
   Sprawdza: liczby przy przyciskach, wynik „zmieniono / pominięto” z powodem, jedno „Cofnij” dla całej akcji, pytanie znika po
   cofnięciu zmiany źródła, osobne fronty i półki u odbiorcy, plecy nie z HDF pominięte, własna płyta z arkuszem, wariant 2
   i drugi pokój nietknięte, a wszystkie inne pola szafek identyczne; zapis i ponowne wczytanie. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html';
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await (await b.newContext({ viewport: { width: 1500, height: 1300 } })).newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.goto(URL, { waitUntil: 'networkidle' });

const SONOMA = '#d8c3a0', BIALY = '#e8e6e1', ANTRACYT = '#4a4d4f';
const PL = { on: true, height: 100, mode: 'under', setback: 0 };
const MAT = () => ({ board: { name: 'Płyta', thickness: 18, color: SONOMA }, front: { name: 'Płyta', thickness: 18, color: '#c2a880' },
  shelf: { name: 'Płyta', thickness: 18, color: '#d0bb96' }, back: { name: 'HDF', thickness: 3, color: '#9c7b56' },
  mirror: { name: 'Lustro', thickness: 4, color: '#c3d0d6' }, worktop: { name: 'Blat roboczy', thickness: 38, color: '#8d7b68', depth: 600 } });
const cab = (n, o = {}) => ({ name: n, W: 600, H: 720, D: 560, plinth: PL, legs: { on: true, height: 100 }, back: 'hdf',
  levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null }] }], ...o });
const RUN = (id, name, roomId) => ({ id, name, roomId, wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PL, worktop: true, corner: null });
const item = (n, runId, o = {}, extra = {}) => ({ cab: cab(n, o), mat: MAT(), runId, offset: 0, ...extra });
// Kuchnia w dwóch wariantach (otwarty: wariant 1), drugi pokój z ciągiem o tej samej nazwie
const UKLAD = () => ({ name: 'Zakres dekorów', active: 0, prices: {},
  rooms: [{ id: 'p1', name: 'Kuchnia · Wariant 1', grupaWariantow: 'w1', nazwaGrupyWariantow: 'Kuchnia' }, { id: 'p2', name: 'Kuchnia · Wariant 2', grupaWariantow: 'w1', nazwaGrupyWariantow: 'Kuchnia', wariantDoWyceny: true }, { id: 'p3', name: 'Salon' },
    { id: 'p4', name: 'Łazienka · Wariant 1', grupaWariantow: 'w2', nazwaGrupyWariantow: 'Łazienka' }, { id: 'p5', name: 'Łazienka · Wariant 2', grupaWariantow: 'w2', nazwaGrupyWariantow: 'Łazienka', wariantDoWyceny: true }],
  plyty: [{ id: 'pwz', nazwa: 'Egger Zakres QA', kolor: '#7a5c3e', grubosc: 18, arkusz: { w: 2800, h: 2070 }, cena: 300, cenaJawna: true }],
  runs: [RUN('r1', 'Ściana 1', 'p1'), RUN('r2', 'Ściana 2', 'p1'), RUN('r3', 'Ściana 1', 'p2'), RUN('r4', 'Ściana 1', 'p3'), RUN('r5', 'Ściana 1', 'p4'), RUN('r6', 'Ściana 1', 'p5')],
  items: [item('A', 'r1'), item('B', 'r1'), item('E', 'r1', { frontSameAsBoard: false }), item('G', 'r1', { back: 'board' }),
    item('C', 'r2', { lakier: { korpus: true, fronty: true } }), item('F', null, {}, { roomId: 'p1' }), item('D', 'r3'), item('S', 'r4'), item('L', 'r5'), item('M', 'r6')] });
const NR = { A: 0, B: 1, E: 2, G: 3, C: 4, F: 5, D: 6, S: 7, L: 8, M: 9 };

const seed = async (p, tryb = 'techniczny') => {
  await page.evaluate(([q, t]) => { localStorage.clear(); localStorage.setItem('szafki:projekt', JSON.stringify(q)); localStorage.setItem('mp-tryb', t); }, [p, tryb]);
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1200);
};
const projekt = async () => { await page.waitForTimeout(1100); return page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt'))); };
const pick = async (l) => { await page.getByRole('button', { name: l, exact: true }).first().click(); await page.waitForTimeout(400); };
const karta = () => page.locator('section', { has: page.locator('h2', { hasText: /^Płyty/ }) });
const otworzPlyty = async () => {
  const k = karta();
  if (!(await k.locator('button[title="Biały mat"]').count())) { await k.locator('h2').first().click(); await page.waitForTimeout(300); }
};
const pytanie = async () => { const x = page.locator('[data-el="kolor-dla-innych"]'); return (await x.count()) ? (await x.first().innerText()).replace(/\s+/g, ' ') : ''; };
const wynik = async () => { const x = page.locator('[data-el="kolor-dla-innych-wynik"]'); return (await x.count()) ? (await x.first().innerText()).replace(/\s+/g, ' ') : ''; };
const zakres = async (z) => { await page.locator(`[data-el="kolor-dla-innych"] [data-zakres="${z}"]`).click(); await page.waitForTimeout(500); };
const cofnij = async () => { await page.getByTitle('Cofnij (Ctrl+Z)', { exact: true }).first().click(); await page.waitForTimeout(500); };
const kol = (p, n, k = 'board') => String(((p.items[NR[n]].mat || {})[k] || {}).color || '').toLowerCase();
// wszystko poza `mat` i flagami frontów / półek ma zostać identyczne
const bezPlyt = (it) => { const c = { ...it.cab }; delete c.frontSameAsBoard; delete c.shelfSameAsBoard; return JSON.stringify({ ...it, mat: null, cab: c }); };
const resztaBezZmian = (p0, p1) => p0.items.every((it, i) => bezPlyt(it) === bezPlyt(p1.items[i]));

console.log('== tryb techniczny: korpus, liczby przy zakresach ==');
let p0;
{
  await seed(UKLAD());
  p0 = await projekt();
  await otworzPlyty();
  await karta().locator('button[title="Biały mat"]').first().click(); await page.waitForTimeout(500);
  const q = await pytanie();
  // ciąg r1: B, E, G (3); pomieszczenie p1 (otwarty wariant, z wolnostojącą F): + C, F (5); projekt: + S i M (łazienka — wariant
  // do wyceny), bez wariantu 2 kuchni (D) i wariantu 1 łazienki (L) — 7
  ok('pytanie: ciąg 3, pomieszczenie 5, projekt 7 (po jednym wariancie z grupy)', /Cały ciąg „Ściana 1” — 3 szafki/.test(q) && /Całe pomieszczenie — 5 szafek/.test(q) && /Cały projekt — 7 szafek/.test(q) && /Tylko ta szafka/.test(q), q);
  await zakres('ciag');
  let p = await projekt();
  ok('„Cały ciąg”: A, B, E, G białe; reszta bez zmian', ['A', 'B', 'E', 'G'].every((n) => kol(p, n) === BIALY) && ['C', 'F', 'D', 'S', 'L', 'M'].every((n) => kol(p, n) === SONOMA),
    Object.keys(NR).map((n) => n + ':' + kol(p, n)).join(' '));
  ok('wynik: „Zmieniono: 3, pominięto: 0”', /Zmieniono: 3, pominięto: 0/.test(await wynik()), await wynik());
  ok('reszta szafek identyczna (wymiary, wnętrze, cokół, ciąg)', resztaBezZmian(p0, p));
  const q2 = await pytanie();
  ok('dalej pytanie: pomieszczenie 2, projekt 3, bez ciągu', /Całe pomieszczenie — 2 szafki/.test(q2) && /Cały projekt — 4 szafki/.test(q2) && !/Cały ciąg/.test(q2), q2);
  await cofnij();
  p = await projekt();
  ok('jedno „Cofnij” przywraca B, E, G; A zostaje biała', kol(p, 'A') === BIALY && ['B', 'E', 'G'].every((n) => kol(p, n) === SONOMA), Object.keys(NR).map((n) => n + ':' + kol(p, n)).join(' '));
  await zakres('projekt');
  p = await projekt();
  ok('„Cały projekt”: wszystko białe poza wariantem 2 kuchni i wariantem 1 łazienki', Object.keys(NR).every((n) => kol(p, n) === (n === 'D' || n === 'L' ? SONOMA : BIALY)), Object.keys(NR).map((n) => n + ':' + kol(p, n)).join(' '));
  ok('wynik podaje pominięty inny wariant', /Zmieniono: 7, pominięto: 2/.test(await wynik()) && /inne warianty: 2/.test(await wynik()), await wynik());
  ok('po zastosowaniu wszystkiego pytania już nie ma', !(await pytanie()));
}

console.log('\n== cofnięta zmiana źródła nie zostawia akcji zbiorczej ==');
{
  await seed(UKLAD());
  await otworzPlyty();
  await karta().locator('button[title="Biały mat"]').first().click(); await page.waitForTimeout(500);
  ok('pytanie po zmianie', !!(await pytanie()));
  await cofnij();
  const p = await projekt();
  ok('po „Cofnij” A wraca do sonomy i pytanie znika', kol(p, 'A') === SONOMA && !(await pytanie()), `${kol(p, 'A')} / ${await pytanie()}`);
}

console.log('\n== fronty z osobnej płyty i plecy ==');
{
  await seed(UKLAD());
  await pick('E'); await otworzPlyty();
  // drugi wiersz palety w karcie Płyty — fronty (E ma fronty inne niż korpus)
  const frontWiersz = karta().locator('div.space-y-2', { has: page.getByText('Drzwi', { exact: true }) }).first();
  await frontWiersz.locator(`button[title="Antracyt"]`).first().click(); await page.waitForTimeout(500);
  const q = await pytanie();
  ok('pytanie o fronty: ciąg 3 (A, B, G mają fronty z korpusu)', /Cały ciąg „Ściana 1” — 3 szafki/.test(q), q);
  await zakres('ciag');
  const p = await projekt();
  ok('A, B, G: fronty antracyt i „fronty inne niż korpus”', ['A', 'B', 'G'].every((n) => kol(p, n, 'front') === ANTRACYT && p.items[NR[n]].cab.frontSameAsBoard === false),
    ['A', 'B', 'G'].map((n) => n + ':' + kol(p, n, 'front') + '/' + p.items[NR[n]].cab.frontSameAsBoard).join(' '));
  ok('korpusy bez zmian', ['A', 'B', 'G', 'E'].every((n) => kol(p, n) === SONOMA));
  ok('wynik mówi o oddzielonych frontach', /fronty oddzielone od płyty korpusu: 3/.test(await wynik()), await wynik());
  // plecy: G ma plecy z płyty — pominięta z powodem
  await pick('A'); await otworzPlyty();
  const plecy = karta().locator('div.space-y-2', { has: page.getByText('Plecy', { exact: true }) }).first();
  await plecy.locator('button[title="Antracyt"]').first().click(); await page.waitForTimeout(500);
  await zakres('ciag');
  const p2 = await projekt();
  ok('plecy HDF: B i E antracyt, G (plecy z płyty) bez zmian', kol(p2, 'B', 'back') === ANTRACYT && kol(p2, 'E', 'back') === ANTRACYT && kol(p2, 'G', 'back') === '#9c7b56',
    ['B', 'E', 'G'].map((n) => n + ':' + kol(p2, n, 'back')).join(' '));
  ok('wynik: pominięto 1 — plecy nie z HDF', /Zmieniono: 2, pominięto: 1/.test(await wynik()) && /plecy nie z HDF: 1/.test(await wynik()), await wynik());
}

console.log('\n== własna płyta z arkuszem ==');
{
  await seed(UKLAD());
  await otworzPlyty();
  await karta().locator('[data-el="plyta-wlasna"]').first().locator('button').first().click(); await page.waitForTimeout(500);
  await zakres('pokoj');
  const p = await projekt();
  const ma = (n) => p.items[NR[n]].mat.board.plyta === 'pwz' && JSON.stringify(p.items[NR[n]].mat.board.arkusz) === '{"w":2800,"h":2070}';
  ok('„Całe pomieszczenie”: B, E, G, C i wolnostojąca F z płytą „Egger Zakres QA” i jej arkuszem', ['A', 'B', 'E', 'G', 'C', 'F'].every(ma), JSON.stringify(p.items[NR.F].mat.board));
  ok('wariant 2 (D) i Salon (S) bez zmian', !p.items[NR.D].mat.board.plyta && !p.items[NR.S].mat.board.plyta && kol(p, 'D') === SONOMA && kol(p, 'S') === SONOMA);
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1200);
  const p2 = await projekt();
  ok('po ponownym wczytaniu te same płyty', JSON.stringify(p2.items.map((it) => it.mat.board)) === JSON.stringify(p.items.map((it) => it.mat.board)));
}

console.log('\n== makieta szczegółowa: „cały ciąg” i „w całym pomieszczeniu” ==');
{
  await seed(UKLAD(), 'szczegolowa');
  const zakl = async (k) => { const x = page.locator(`[data-el="makieta"] nav [data-zakl="${k}"]`);
    if ((await x.getAttribute('aria-pressed')) !== 'true' || !(await page.locator('[data-el="mak-karta-panel"]').count())) await x.click(); await page.waitForTimeout(300); };
  await zakl('plyty');
  const p0m = await projekt();
  await page.locator(`[data-el="mak-karta-panel"] [data-el="mak-plyta"][data-k="board"][data-v="${BIALY}"]`).first().click(); await page.waitForTimeout(400);
  let p = await projekt();
  ok('wzornik: tylko A biała', kol(p, 'A') === BIALY && ['B', 'C', 'F'].every((n) => kol(p, n) === SONOMA));
  await page.locator('[data-el="mak-plyta-ciag"][data-v="board"]').first().click(); await page.waitForTimeout(400);
  p = await projekt();
  ok('„cały ciąg”: B, E, G białe; C, F bez zmian', ['B', 'E', 'G'].every((n) => kol(p, n) === BIALY) && ['C', 'F'].every((n) => kol(p, n) === SONOMA));
  const wC = await page.locator('[data-el="mak-plyta-wynik"]').first().innerText().catch(() => '');
  ok('wynik przy ciągu: „Zmieniono: 3, pominięto: 0”', /Zmieniono: 3, pominięto: 0/.test(wC), wC);
  await page.locator('[data-el="mak-plyta-pokoj"][data-v="board"]').click(); await page.waitForTimeout(400);
  p = await projekt();
  ok('„w całym pomieszczeniu”: C i F białe, wariant 2 i Salon bez zmian', ['C', 'F'].every((n) => kol(p, n) === BIALY) && ['D', 'S'].every((n) => kol(p, n) === SONOMA),
    Object.keys(NR).map((n) => n + ':' + kol(p, n)).join(' '));
  const wP = await page.locator('[data-el="mak-plyta-pokoj-wynik"]').innerText().catch(() => '');
  ok('wynik przy pomieszczeniu: 2 zmienione, 3 już w tym dekorze, lakierowana C wskazana', /Zmieniono: 2, pominięto: 0/.test(wP) && /już w tym dekorze: 3/.test(wP)
    && /lakierowane \(tam dalej widać lakier\): 1/.test(wP), wP);
  ok('makieta: reszta szafek identyczna', resztaBezZmian(p0m, p));
}

ok('bez błędów strony', !errors.length, errors.join(' / '));
await b.close();
process.exit(bledy ? 1 : 0);
