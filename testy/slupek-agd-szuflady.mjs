// Slupek ze sprzetem — uklad i szuflady pod sprzetem (uzytkownik 2026-12-15, DECYZJE.md):
//   „pod mikrofala i piekarnikiem raczej 2 szuflady a nad 1 półka z 1 drzwiami”, „Każdy słupek ze sprzętem”;
//   „jeśli przeciągamy klocki i się nie mieści to od razu pytanie czy 1 szuflada większa czy przesunięcie sprzętu …
//    jeśli były już szuflady a wrzucamy sprzęt to kwestia przesunięcia po prostu wyżej”.
// Sprawdza: pierwszy sprzet w slupku (2 szuflady pod nim, 1 drzwi + 1 polka nad nim), ekspres tak samo, drugi sprzet nie psuje
// ukladu, „dół wnęki” nizej niz pozwalaja szuflady (pytanie, „1 większa szuflada”), przeciagniecie na rysunku na sam dol
// (6 runda: „nic się tam nie zmieści” — „Sprzęt na dno słupka” / „Sprzęt wyżej — 1 szuflada” / „Zostaw 2 szuflady”; to samo
// ostrzezenie w Uwagach z przyciskami, gdy pod sprzetem zostalo mniej niz 100 mm), wstawienie z miejscem na 1 szuflade (pytanie, „Przesuń sprzęt wyżej”),
// sprzet wrzucony nad istniejace szuflady (staje na nich), dwa sprzety — gorny od blatu, pod dolnym 1 niska szuflada („c z 1 szuflada”),
// lodowka do zabudowy — osobna zabudowa, nie w slupku.
import pw from './pw.mjs';
const { chromium } = pw;
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await (await browser.newContext({ viewport: { width: 1500, height: 950 } })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message));
page.on('console', (m) => { if (m.type() === 'error' && !/favicon|404|\[BABEL\] Note/.test(m.text())) errors.push('[console] ' + m.text()); });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const STD = !!process.env.STD;
const URL = STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const start = async (zmien, tryb = 'prosta') => {
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!localStorage.getItem('szafki:projekt'), null, { timeout: 10000 });
  await page.evaluate(([src, tryb]) => {
    const p = JSON.parse(localStorage.getItem('szafki:projekt'));
    if (src) new Function('p', src)(p);
    localStorage.setItem('szafki:projekt', JSON.stringify(p));
    localStorage.setItem('mp-mak-zoom', JSON.stringify({ pow: false, z: 1 }));
    localStorage.setItem('mp-mak-przel', JSON.stringify({ zgory: false, gorny: true, dolny: true, fronty: true, kolory: true, wymiary: true }));
    localStorage.setItem('mp-tryb', tryb);
  }, [zmien || '', tryb]);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
};
const proj = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));
const zakl = async (k) => { const b = page.locator(`[data-el="makieta"] nav [data-zakl="${k}"]`);
  if ((await b.getAttribute('aria-pressed')) !== 'true' || !(await page.locator('[data-el="mak-karta-panel"]').count())) await b.click(); await page.waitForTimeout(300); };
// poziomy slupka (items[2]): [wysokosc, co] — co: typ sprzetu, „sz<n>” szuflady, „d<n>/p<n>” drzwi i polki
const poz = async (idx = 2) => (await proj()).items[idx].cab.levels.map((q) => { const k = q.cols[0];
  return [q.h, k.sprzet ? k.sprzet.typ : k.kind === 'drawers' ? `sz${k.drawers.length}` : `d${k.doors}p${(k.shelfTargets || [null]).length - 1}`]; });
const czekajPoz = async (oczek, idx = 2) => { await page.waitForFunction(([o, i]) => { const p = JSON.parse(localStorage.getItem('szafki:projekt'));
  return JSON.stringify(p.items[i].cab.levels.map((q) => { const k = q.cols[0];
    return [q.h, k.sprzet ? k.sprzet.typ : k.kind === 'drawers' ? `sz${k.drawers.length}` : `d${k.doors}p${(k.shelfTargets || [null]).length - 1}`]; })) === o; },
  [JSON.stringify(oczek), idx], { timeout: 4000 }).catch(() => {}); return poz(idx); };
const agd = async (re, zab) => {
  await page.locator('[data-el="mak-agd"]').filter({ hasText: re }).first().click();
  if (zab) await page.locator('[data-el="mak-agd-montaz-v"][data-v="zab"]').click();
  await page.locator('[data-el="mak-wybrany-teraz"]').click(); await page.waitForTimeout(400);
  await czekajSprzet(typOf(re));
};
const typOf = (re) => (/Piekarnik/.test(String(re)) ? 'piekarnik' : /Mikrofala/.test(String(re)) ? 'mikrofala' : /Ekspres/.test(String(re)) ? 'ekspres' : 'lodowka');
// zapis projektu jest odroczony — czekaj, az slupek ma sprzet tego typu
const czekajSprzet = (typ, idx = 2) => page.waitForFunction(([t, i]) => { const p = JSON.parse(localStorage.getItem('szafki:projekt'));
  return ((p.items[i] || {}).cab || { levels: [] }).levels.some((q) => (q.cols || []).some((k) => k.sprzet && k.sprzet.typ === t)); }, [typ, idx], { timeout: 5000 }).catch(() => {});
const kom = () => page.locator('[data-el="mak-komunikat"]').textContent().catch(() => '');
const ileBtn = (el) => page.locator(`[data-el="${el}"]`).count();
// ciag kuchenny z blatem (2 szafki 600) i slupek 2000 (jak makieta13), slupek zaznaczony
const SLUPEK = (dodatek = '') => `const w = p.items[0];
  p.runs = [{ id: 'r1', name: 'Ściana 1', roomId: w.roomId || 'p1', worktop: true }];
  p.items = [0, 1].map((i) => { const it = JSON.parse(JSON.stringify(w)); it.cab.name = 'Szafka ' + (i + 1); it.cab.W = 600; it.cab.levels = [{ h: null, cols: [{ ...it.cab.levels[0].cols[0], doors: 1, w: null }] }]; it.runId = 'r1'; return it; });
  const s = JSON.parse(JSON.stringify(p.items[1])); s.cab.name = 'Słupek'; s.cab.H = 2000; s.cab.slupek = true;
  s.cab.levels = [{ h: null, cols: [{ ...s.cab.levels[0].cols[0], doors: 2, w: null, shelfTargets: [null, null, null, null, null, null, null] }] }];
  ${dodatek}
  p.items.push(s); p.active = 2;`;
const dodajAgd = async () => { await zakl('dodaj');
  const sw = page.locator('[data-el="mak-dodaj"] [data-dodaj="agd"]'); if (await sw.count() && (await sw.getAttribute('aria-expanded')) !== 'true') await sw.click().catch(() => {});
  await page.waitForTimeout(300); };

console.log('== piekarnik w słupku: 2 szuflady pod nim, 1 drzwi i 1 półka nad nim ==');
await start(SLUPEK());
await dodajAgd();
await agd('Piekarnik');
let L = await poz();
ok('piekarnik na wysokości blatu, pod nim 2 szuflady, nad nim 1 drzwi i 1 półka', L.length === 3 && L[0][1] === 'sz2' && L[0][0] >= 440 && L[1][1] === 'piekarnik'
  && L[2][0] === null && L[2][1] === 'd1p1', JSON.stringify(L));
ok('bez pytania (2 szuflady się mieszczą)', (await ileBtn('mak-pyt-szuflady')) === 0, await kom());
const hSz = L[0][0];
await agd('Mikrofala', true);
L = await poz();
// dwa sprzety (uzytkownik 2026-12-15: „c z 1 szuflada”): gorny (mikrofala) od blatu, piekarnik tuz pod nim, pod piekarnikiem 1 niska szuflada
ok('mikrofala na piekarniku: mikrofala od blatu, piekarnik pod nią, pod piekarnikiem 1 niska szuflada, nad stosem 1 drzwi i 1 półka', L.length === 4 && L[0][1] === 'sz1'
  && L[0][0] >= 100 && L[0][0] < 220 && L[0][0] < hSz && L[1][1] === 'piekarnik' && L[2][1] === 'mikrofala' && L[3][1] === 'd1p1', JSON.stringify(L));
ok('mikrofala: dół na wysokości blatu (karta: „dół wnęki” = 858)', Number(await page.locator('[data-el="agd-slupek-dol"]').inputValue().catch(() => '0')) === 858,
  await page.locator('[data-el="agd-slupek-dol"]').inputValue().catch(() => '—'));
ok('bez pytania o szuflady (1 niska szuflada to decyzja)', (await ileBtn('mak-pyt-szuflady')) === 0, await kom());
// uwagi slupka: bez bledow i ostrzezen o swiatlach / zawiasach (wczesniej 6 polek — swiatla 40 mm, zawiasy na polkach)
{ const t = await page.locator('[data-el="makieta-uwagi"]').innerText().catch(() => '');
  ok('słupek bez uwag o świetle 40 mm i zawiasach na półkach', !/światło \d+: tylko|nachodzi na półk|zawias przesunięty/.test(t), t.replace(/\s+/g, ' ').slice(0, 200)); }

console.log('== „dół wnęki” niżej, niż pozwalają 2 szuflady — pytanie, „1 większa szuflada” ==');
await start(SLUPEK());
await dodajAgd();
await agd('Piekarnik');
L = await poz();
{ const dol = page.locator('[data-el="agd-slupek-dol"]');
  const Y0 = Number(await dol.inputValue());
  const cel = Y0 - (L[0][0] - 300);   // szuflady mialyby 300 mm: 2 sie nie mieszcza, 1 tak
  await dol.fill(String(cel)); await dol.press('Enter'); await page.waitForTimeout(700);
  L = await czekajPoz([[440, 'sz2'], [590, 'piekarnik'], [null, 'd1p1']]);
  ok('piekarnik staje najniżej, jak się da: 2 szuflady po 220 (440)', L[0][1] === 'sz2' && L[0][0] === 440, JSON.stringify(L));
  ok('pytanie: „1 większa szuflada” / „Zostaw sprzęt wyżej” (bez „Bez szuflad”)', (await ileBtn('mak-pyt-szuflady')) === 1 && (await ileBtn('mak-pyt-szuflady-jedna')) === 1
    && (await ileBtn('mak-pyt-szuflady-zostaw')) === 1 && (await ileBtn('mak-pyt-szuflady-bez')) === 0 && /nie zmieszczą się 2 szuflady/.test(await kom()), await kom());
  await page.locator('[data-el="mak-pyt-szuflady-jedna"]').click(); await page.waitForTimeout(700);
  L = await czekajPoz([[300, 'sz1'], [590, 'piekarnik'], [null, 'd1p1']]);
  ok('„1 większa szuflada”: 1 szuflada 300, piekarnik tam, gdzie wpisano', JSON.stringify(L) === JSON.stringify([[300, 'sz1'], [590, 'piekarnik'], [null, 'd1p1']]), JSON.stringify(L));
  ok('pole „dół wnęki” pokazuje wpisaną wysokość', Number(await page.locator('[data-el="agd-slupek-dol"]').inputValue()) === cel, await page.locator('[data-el="agd-slupek-dol"]').inputValue());
  ok('pytanie zniknęło', (await ileBtn('mak-pyt-szuflady')) === 0);
}

console.log('== przeciągnięcie piekarnika na rysunku na sam dół — „nic się nie zmieści”: na dno / wyżej — 1 szuflada / zostaw ==');
/* Darek 2026-12-15 (6 runda): „Jeśli przesunięte do dołu to drzwi się nie zmieszczą i półki też tam przecież nie będzie”, „ostrzeżenie
   że się nic nie zmieści i propozycja sprzęt na dno lub sprzęt wyżej tak żeby się zmieściła 1 szuflada” — drzwi pod sprzętem już nie */
const naDol = async () => { const uch = page.locator('[data-u="sprzetY"]').first();
  const b = await uch.boundingBox();
  const sl = await page.evaluate(() => { const s = [...document.querySelectorAll('[data-el="mak-plotno"] [data-el="makieta-szafka"][data-idx="2"]')].pop(); const r = s && s.getBoundingClientRect(); return r ? { y1: r.bottom } : null; });
  if (b && sl) {
    const x = b.x + b.width / 2, y = b.y + b.height / 2;
    await page.mouse.move(x, y); await page.mouse.down();
    for (let i = 1; i <= 10; i++) await page.mouse.move(x, y + ((sl.y1 + 200 - y) * i) / 10);
    await page.mouse.up(); await page.waitForTimeout(800);
  }
  return !!b && !!sl; };
await start(SLUPEK());
await dodajAgd();
await agd('Piekarnik');
{ ok('chwyt piekarnika na rysunku', await naDol());
  L = await czekajPoz([[440, 'sz2'], [590, 'piekarnik'], [null, 'd1p1']]);
  ok('po przeciągnięciu: szuflady zostają (2 × 220), piekarnik na nich', L[0][1] === 'sz2' && L[0][0] === 440 && L[1][1] === 'piekarnik', JSON.stringify(L));
  ok('pytanie „nic się tam nie zmieści”: „Sprzęt na dno słupka”, „Sprzęt wyżej — 1 szuflada”, „Zostaw 2 szuflady” (bez „Bez szuflad” i „1 większa”)',
    (await ileBtn('mak-pyt-szuflady-dno')) === 1 && (await ileBtn('mak-pyt-szuflady-wyzej1')) === 1 && (await ileBtn('mak-pyt-szuflady-zostaw')) === 1
    && (await ileBtn('mak-pyt-szuflady-bez')) === 0 && (await ileBtn('mak-pyt-szuflady-jedna')) === 0 && /nic się tam nie zmieści \(najniższa szuflada potrzebuje 100 mm\)/.test(await kom())
    && /Zostaw 2 szuflady/.test(await kom()), await kom());
  await page.locator('[data-el="mak-pyt-szuflady-zostaw"]').click(); await page.waitForTimeout(500);
  L = await poz();
  ok('„Zostaw 2 szuflady”: bez zmian (2 szuflady 440), pytanie zamknięte', L[0][1] === 'sz2' && L[0][0] === 440 && (await ileBtn('mak-pyt-szuflady')) === 0, JSON.stringify(L));
  await naDol();
  await page.locator('[data-el="mak-pyt-szuflady-wyzej1"]').click(); await page.waitForTimeout(700);
  L = await czekajPoz([[100, 'sz1'], [590, 'piekarnik'], [null, 'd1p1']]);
  ok('„Sprzęt wyżej — 1 szuflada”: pod piekarnikiem 1 szuflada 100 mm', JSON.stringify(L) === JSON.stringify([[100, 'sz1'], [590, 'piekarnik'], [null, 'd1p1']]), JSON.stringify(L));
  await naDol();
  ok('jeszcze raz w dół (1 szuflada 100): pytanie bez „Zostaw”', (await ileBtn('mak-pyt-szuflady-dno')) === 1 && (await ileBtn('mak-pyt-szuflady-wyzej1')) === 1
    && (await ileBtn('mak-pyt-szuflady-zostaw')) === 0, await kom());
  await page.locator('[data-el="mak-pyt-szuflady-dno"]').click(); await page.waitForTimeout(700);
  L = await czekajPoz([[590, 'piekarnik'], [null, 'd1p1']]);
  ok('„Sprzęt na dno słupka”: szuflada znika, piekarnik na dnie', JSON.stringify(L) === JSON.stringify([[590, 'piekarnik'], [null, 'd1p1']]), JSON.stringify(L));
}

console.log('== Uwagi: pod piekarnikiem 64 mm (stary projekt) — ostrzeżenie z „Sprzęt na dno słupka” / „Sprzęt wyżej — 1 szuflada” ==');
const MALO = `const k0 = s.cab.levels[0].cols[0];
  s.cab.levels = [{ h: 64, cols: [{ ...k0, doors: 1, shelfTargets: [null] }] }, { h: 590, cols: [{ ...k0, doors: 1, shelfTargets: [null], sprzet: { typ: 'piekarnik' } }] },
    { h: null, cols: [{ ...k0, doors: 1, shelfTargets: [null, null] }] }];`;
for (const [btn, oczek] of [['Sprzęt wyżej — 1 szuflada', [[100, 'sz1'], [590, 'piekarnik'], [null, 'd1p1']]], ['Sprzęt na dno słupka', [[590, 'piekarnik'], [null, 'd1p1']]]]) {
  await start(SLUPEK(MALO));
  const t = (await page.locator('[data-el="makieta-uwagi"]').innerText().catch(() => '')).replace(/\s+/g, ' ');
  ok(`Uwagi: „Pod sprzętem (piekarnik) zostaje 64 mm — nic się tam nie zmieści”, bez „Poziom 1 ma tylko” (${btn})`, /Pod sprzętem \(piekarnik\) zostaje 64 mm — nic się tam nie zmieści/.test(t)
    && !/Poziom 1 ma tylko/.test(t), t.slice(0, 300));
  const b = page.getByRole('button', { name: btn, exact: true });
  ok(`przycisk „${btn}”`, (await b.count()) === 1, String(await b.count()));
  if (await b.count()) { await b.first().click(); await page.waitForTimeout(700); }
  L = await czekajPoz(oczek);
  ok(`po „${btn}”: ${JSON.stringify(oczek)}`, JSON.stringify(L) === JSON.stringify(oczek), JSON.stringify(L));
  const t2 = (await page.locator('[data-el="makieta-uwagi"]').innerText().catch(() => '')).replace(/\s+/g, ' ');
  ok(`ostrzeżenie „Pod sprzętem” zniknęło (${btn})`, !/Pod sprzętem/.test(t2), t2.slice(0, 300));
}

console.log('== wstawienie z miejscem na 1 szufladę — pytanie, „Przesuń sprzęt wyżej” ==');
// slupek na cokole 400: pod piekarnikiem na wysokosci blatu zostaje ok. 300 mm — 1 szuflada
await start(SLUPEK("s.cab.plinth = { ...(s.cab.plinth || {}), on: true, height: 400, mode: 'under' }; s.cab.legs = { ...(s.cab.legs || {}), on: false };"));
await dodajAgd();
await agd('Piekarnik');
L = await poz();
ok('pod piekarnikiem 1 szuflada (mniej niż 440)', L[0][1] === 'sz1' && L[0][0] >= 220 && L[0][0] < 440, JSON.stringify(L));
ok('pytanie: „Przesuń sprzęt wyżej (2 szuflady)” / „1 większa szuflada”', (await ileBtn('mak-pyt-szuflady-wyzej')) === 1 && (await ileBtn('mak-pyt-szuflady-zostaw')) === 1
  && /mieści się tylko 1 szuflada/.test(await kom()), await kom());
await page.locator('[data-el="mak-pyt-szuflady-wyzej"]').click(); await page.waitForTimeout(700);
L = await czekajPoz([[440, 'sz2'], [590, 'piekarnik'], [null, 'd1p1']]);
ok('„Przesuń sprzęt wyżej”: 2 szuflady po 220 (440), piekarnik nad nimi', L[0][1] === 'sz2' && L[0][0] === 440 && L[1][1] === 'piekarnik', JSON.stringify(L));

console.log('== wstawienie, gdy pod sprzętem zostaje mniej niż 100 mm — bez „Zostaw drzwi”, na dno / wyżej (6 runda) ==');
// slupek na cokole 790: pod piekarnikiem na wysokosci blatu zostaje ok. 50 mm — nic sie nie zmiesci (drzwi tez nie)
for (const [el, oczek] of [['mak-pyt-szuflady-wyzej1', [[100, 'sz1'], [590, 'piekarnik'], [null, 'd1p1']]], ['mak-pyt-szuflady-dno', [[590, 'piekarnik'], [null, 'd1p1']]]]) {
  await start(SLUPEK("s.cab.plinth = { ...(s.cab.plinth || {}), on: true, height: 790, mode: 'under' }; s.cab.legs = { ...(s.cab.legs || {}), on: false };"));
  await dodajAgd();
  await agd('Piekarnik');
  L = await poz();
  ok(`pod piekarnikiem mniej niż 100 mm, bez szuflad (${el})`, L[0][0] > 0 && L[0][0] < 100 && L[0][1] !== 'sz1' && L[1][1] === 'piekarnik', JSON.stringify(L));
  ok('pytanie „nic się tam nie zmieści”: wyżej (2 szuflady) / wyżej — 1 szuflada / na dno, bez „Zostaw drzwi”', /pod sprzętem zostaje \d+ mm — nic się tam nie zmieści/.test(await kom())
    && (await ileBtn('mak-pyt-szuflady-wyzej')) === 1 && (await ileBtn('mak-pyt-szuflady-wyzej1')) === 1 && (await ileBtn('mak-pyt-szuflady-dno')) === 1
    && (await ileBtn('mak-pyt-szuflady-zostaw')) === 0 && !/Zostaw drzwi/.test(await kom()), await kom());
  await page.locator(`[data-el="${el}"]`).click(); await page.waitForTimeout(700);
  L = await czekajPoz(oczek);
  ok(`po „${el === 'mak-pyt-szuflady-dno' ? 'Sprzęt na dno słupka' : 'Sprzęt wyżej — 1 szuflada'}”: ${JSON.stringify(oczek)}`, JSON.stringify(L) === JSON.stringify(oczek), JSON.stringify(L));
  ok('karta piekarnika dalej otwarta', /Piekarnik/.test(await page.locator('[data-el="makieta-karta-agd"]').innerText({ timeout: 3000 }).catch(() => '')));
}

console.log('== szuflady były w słupku, wrzucamy sprzęt — staje na nich ==');
await start(SLUPEK("s.cab.levels = [{ h: 440, cols: [{ ...s.cab.levels[0].cols[0], kind: 'drawers', drawers: [{ h: 'auto', front: null, handle: true }, { h: 'auto', front: null, handle: true }], shelfTargets: [null] }] }, s.cab.levels[0]];"));
await dodajAgd();
await agd('Ekspres', true);
L = await poz();
ok('ekspres nad istniejącymi szufladami (bez pytania), nad nim 1 drzwi i 1 półka', L.length === 3 && L[0][1] === 'sz2' && L[0][0] === 440 && L[1][1] === 'ekspres' && L[2][1] === 'd1p1'
  && (await ileBtn('mak-pyt-szuflady')) === 0, JSON.stringify(L));

console.log('== lodówka do zabudowy — osobna zabudowa lodówki, słupek bez zmian (2026-12-15, suita `zabudowa-lodowki`) ==');
await start(SLUPEK());
await dodajAgd();
await page.locator('[data-el="mak-agd"][data-id="lodowkaM"]').click(); await page.waitForTimeout(300);
await page.locator('[data-el="mak-agd-montaz-v"][data-v="zabudowa"]').click().catch(() => {});
await page.locator('[data-el="mak-wybrany-teraz"]').click().catch(() => {}); await page.waitForTimeout(400);
await page.waitForFunction(() => JSON.parse(localStorage.getItem('szafki:projekt')).items.some((it) => it.cab.zabudowaLodowki), null, { timeout: 5000 }).catch(() => {});
L = await poz();
ok('lodówka: osobna zabudowa w ciągu, słupek bez lodówki i bez szuflad', (await proj()).items.some((it) => it.cab.zabudowaLodowki) && !L.some((q) => q[1] === 'lodowka')
  && !L.some((q) => /^sz/.test(q[1])), JSON.stringify(L));

console.log('== „dopasuj półki” (tryb techniczny) nie wstawia półek we wnękę sprzętu ==');
await start(SLUPEK(`const k0 = s.cab.levels[0].cols[0];
  s.cab.levels = [{ h: 556, cols: [{ ...k0, kind: 'drawers', drawers: [{ h: 'auto', front: null, handle: true }, { h: 'auto', front: null, handle: true }], shelfTargets: [null] }] },
    { h: 590, cols: [{ ...k0, doors: 1, shelfTargets: [null], sprzet: { typ: 'piekarnik' } }] }, { h: null, cols: [{ ...k0, doors: 1, shelfTargets: [null] }] }];`), 'techniczny');
await page.getByRole('button', { name: 'dopasuj półki', exact: true }).first().click(); await page.waitForTimeout(900);
L = await poz();
ok('„dopasuj półki”: wnęka piekarnika bez półek, poziom nad nim dostaje półkę, szuflady bez zmian', L[0][1] === 'sz2' && L[1][1] === 'piekarnik'
  && (await proj()).items[2].cab.levels[1].cols[0].shelfTargets.length === 1 && L[2][1] === 'd1p1', JSON.stringify(L) + ' ' + JSON.stringify((await proj()).items[2].cab.levels[1].cols[0].shelfTargets));

ok('brak błędów strony', errors.length === 0, errors.slice(0, 3).join(' | '));
await browser.close();
console.log(bledy ? `\n${bledy} BLAD` : '\nWSZYSTKO OK');
process.exit(bledy ? 1 : 0);
