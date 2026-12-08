/* Plan pomieszczenia <-> program (Claude 2026-12-07; uzytkownik: „rogi z programu”, „szafki zamiast klocka”).
   - przycisk planu tylko w artefakcie (albo z flaga testowa MP_PLAN_TEST), nie na Pages;
   - przypiety jeden ciag lancucha: puste odsuniecie ustawia rog z programu w narożniku planu, ciag w rogu i ciag gorny staja same;
   - rzut / sciana od przodu / 3D: kazda szafka osobno, blat, szafka gorna;
   - kontrole per szafka: okno nad blatem (wierzch blatu, nie najwyzsza szafka ciagu), szafka gorna na oknie, wentylacja zaslonieta,
     woda wchodzaca w szafke, rog poza narożnikiem planu;
   - lewa / prawa sciany tak, jak z pokoju — takze przy obrysie rysowanym w druga strone. */
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

const PL = { on: true, height: 100, mode: 'under', setback: 0 };
const cab = (o = {}) => ({ name: 'S', W: 600, H: 720, D: 560, plinth: PL, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null }] }], ...o });
const RUN = (id, o = {}) => ({ id, name: 'Ściana ' + id, roomId: 'p1', wallW: null, gap: 0, mountY: 0, worktop: true, corner: null, ...o });
const it = (runId, o, roomId = 'p1') => ({ offset: 0, runId, roomId, cab: cab(o) });
const KUCHNIA = { name: 'Plan — szafki', active: 0, prices: {},
  rooms: [{ id: 'p1', name: 'Kuchnia' }, { id: 'p2', name: 'Pokój' }],
  runs: [RUN('A'), RUN('B', { corner: { of: 'A', at: 'end', owner: 'of', clear: 0 } }),
    // gorny „od prawej 1200” — przy scianie 4000 wisi nad A1 (2200–2800)
    { id: 'G', name: 'Góra A', roomId: 'p1', tier: 'gorny', wall: 'A', wallW: null, gap: 0, mountY: 0, worktop: false, corner: null, clearance: 500, offset: 1200, offsetFrom: 'right' },
    RUN('R', { roomId: 'p2', worktop: false })],
  items: [it('A', { name: 'A1' }), it('A', { name: 'A2' }), it('A', { name: 'A3' }), it('B', { name: 'B1' }), it('B', { name: 'B2' }),
    it('G', { name: 'G1', H: 720, D: 320, plinth: { on: false } }), it('R', { name: 'R1', W: 1200 }, 'p2')] };

const otworz = async (flaga, projekt) => {
  const ctx = await b.newContext({ viewport: { width: 1360, height: 1000 } });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  if (flaga) await page.addInitScript(() => { window.MP_PLAN_TEST = true; });
  await page.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, projekt);
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.getByText('Zapisz do pliku').first().waitFor();
  await page.waitForTimeout(500);
  return { page, ctx, errors };
};

console.log('\n== przycisk planu tylko w artefakcie ==');
{
  const { page, ctx } = await otworz(false, KUCHNIA);
  ok('bez artefaktu (Pages / standalone) nie ma przycisku „Plan pomieszczenia”', (await page.locator('[data-el="plan-pomieszczenia-otworz"]').count()) === 0);
  await ctx.close();
}

console.log('\n== rogi z programu, szafki, blat, ciąg górny ==');
const { page, ctx, errors } = await otworz(true, KUCHNIA);
const btn = (n) => page.getByRole('button', { name: n, exact: true });
const dlg = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
const uwagi = async () => (await dlg.locator('[aria-live="polite"] p').allInnerTexts());
const zapis = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));
await page.waitForTimeout(1500);   // autozapis po wczytaniu (projekt uporzadkowany przez program)
const przed = await zapis();
await btn('Plan pomieszczenia').click();
await dlg.getByText('Plan pomieszczenia · Kuchnia', { exact: true }).waitFor();
page.setDefaultTimeout(7500);
await btn('Prostokąt 4 × 3 m').click();
const wybierzSciane = (i) => dlg.getByLabel('Wybrana ściana').selectOption({ index: i });
await wybierzSciane(0);
const sel = dlg.getByLabel('Ciąg z bieżącego pomieszczenia');
ok('do wyboru same ciągi dolne pokoju (górny staje z dolnym)', JSON.stringify(await sel.locator('option').allTextContents()) === JSON.stringify(['Wybierz', 'Ściana A · 1800 mm', 'Ściana B · 1200 mm']),
  JSON.stringify(await sel.locator('option').allTextContents()));
await wybierzSciane(0);
await sel.selectOption('A');
await btn('Przypnij do wybranej ściany').click();
const lista = (await dlg.locator('[data-el="plan-przypiety"]').allInnerTexts()).join(' / ');
ok('puste odsunięcie: ciąg od prawej 0 — róg z programu w narożniku planu', /Ściana A · Ściana 1 · 0 mm od prawej/.test(lista), lista);
ok('ciąg w rogu i ciąg górny stają same (B na ścianie 2, góra na ścianie 1)', /razem z: .*Ściana B — Ściana 2/.test(lista) && /Ściana A \(góra\) — Ściana 1/.test(lista), lista);
await btn('▦ Całe pomieszczenie · rzut 2D').click();
ok('rzut: każda szafka osobno (3 + 2 dolne, 1 górna) i dwa blaty', (await dlg.locator('[data-el="plan-2d-szafka"]').count()) === 6 && (await dlg.locator('[data-el="plan-2d-blat"]').count()) === 2,
  `${await dlg.locator('[data-el="plan-2d-szafka"]').count()} / ${await dlg.locator('[data-el="plan-2d-blat"]').count()}`);
const warstwy = await dlg.locator('[data-el="plan-warstwa-rzutu"] > polygon[data-poziom]').evaluateAll(el=>el.map(e=>({poziom:e.dataset.poziom, alpha:e.getAttribute('fill-opacity'), filter:e.style.filter, punkty:e.getAttribute('points')})));
ok('półprzezroczysty przyciemniony blat przykrywa dół, a górne są nad blatem',warstwy.map(e=>e.poziom).join()===['dol','dol','dol','dol','dol','blat','blat','gora'].join()&&warstwy.filter(e=>e.poziom==='blat').every(e=>+e.alpha>0&&+e.alpha<1&&/brightness/.test(e.filter)));
const obrot = dlg.locator('[data-el="plan-warstwa-rzutu"]');
const sciana = obrot.locator('[data-plan-sciana] > line').first();
const naprzod = await sciana.getAttribute('x1');
await btn('↶ Obróć w lewo o 90°').click();
ok('ten sam obrót dla ścian, szafek i blatów; ściana i bryły zachowane',/^rotate\(270 /.test(await obrot.getAttribute('transform'))&&await obrot.locator('[data-el="plan-2d-blat"]').count()===2&&await obrot.locator('[data-el="plan-2d-szafka"]').count()===6&&await sciana.getAttribute('x1')===naprzod&&JSON.stringify(await obrot.locator('polygon[data-poziom]').evaluateAll(el=>el.map(e=>e.getAttribute('points'))))===JSON.stringify(warstwy.map(e=>e.punkty)));
await btn('Resetuj obrót').click();
ok('bez uwag, gdy wszystko pasuje', (await uwagi()).length === 0, (await uwagi()).join(' / '));

// okno nad blatem: parapet 850, blat 100 + 720 + 38 = 858 — wchodzi; szafka gorna 1358–2078 — wchodzi; same szafki (do 820) — nie
await wybierzSciane(0);
await dlg.getByLabel('Od lewej krawędzi (mm)').fill('2400');
await dlg.getByLabel('Szerokość otworu (mm)').fill('900');
await dlg.getByLabel('Wysokość otworu (mm)').fill('1200');
await dlg.getByLabel('Dolna krawędź nad podłogą (mm)').fill('850');
await btn('Dodaj otwór').click();
let u = (await uwagi()).join(' / ');
ok('okno: blat (wierzch 858 mm) zachodzi na okno z parapetem 850', /blat Ściana A \(wierzch 858 mm\) zachodzi na okno \(parapet 850 mm, 2400–3300 mm od lewej\)/.test(u), u);
ok('okno: szafka górna G1 na oknie', /szafka górna „G1” \(Ściana A, 1358–2078 mm\) zachodzi na okno/.test(u), u);
ok('okno: dolne szafki (do 820 mm) nie zachodzą — liczy się każda szafka, nie najwyższa w ciągu', !/szafka „A\d”/.test(u), u);
await dlg.getByRole('button', { name: /^Ściana 1 · / }).click();
ok('ściana od przodu: 3 dolne + 1 górna osobno, blat, okno', (await dlg.locator('[data-el="plan-elewacja-szafka"]').count()) === 4
  && (await dlg.locator('[data-el="plan-elewacja-blat"]').count()) === 1 && (await dlg.locator('[data-el="plan-elewacja-otwor"]').count()) === 1);
const xA1 = Number(await dlg.locator('[data-el="plan-elewacja-szafka"]:not([data-ciag="G"]) > rect[fill-opacity=".95"]').first().getAttribute('x'));
ok('ściana od przodu: pierwsza szafka A od 2200 mm od lewej', Math.abs(xA1 - 2200) <= 1, String(xA1));

// wentylacja za B1 (sciana 2: od lewej = od narożnika 2) i woda wystajaca 80 mm za B2
await btn('▦ Całe pomieszczenie · rzut 2D').click();
await wybierzSciane(1);
await dlg.getByLabel('Rodzaj elementu').selectOption('vent');
await dlg.getByLabel('Odstęp elementu od krawędzi (mm)').fill('700');
await dlg.getByLabel('Szerokość elementu (mm)').fill('100');
await dlg.getByLabel('Wysokość elementu (mm)').fill('100');
await dlg.getByLabel('Element nad podłogą (mm)').fill('300');
await btn('Dodaj element').click();
await dlg.getByLabel('Rodzaj elementu').selectOption('water');
await dlg.getByLabel('Odstęp elementu od krawędzi (mm)').fill('1400');
await dlg.getByLabel('Wysunięcie ze ściany (mm)').fill('80');
await dlg.getByLabel('Element nad podłogą (mm)').fill('400');
await btn('Dodaj element').click();
u = (await uwagi()).join(' / ');
ok('otwór wentylacyjny za szafką B1 — zasłonięty', /Otwór kominowy \/ wentylacyjny: zasłonięty przez „B1” \(Ściana B\)/.test(u), u);
ok('podejście wody wystające 80 mm za B2 — wchodzi w szafkę', /Podejście wody: wchodzi w „B2” \(Ściana B\)/.test(u), u);

// reczne odsuniecie 0: rog programu nie trafia w narożnik planu
await sel.selectOption('A');
await wybierzSciane(0);
await dlg.getByLabel('Odsunięcie ciągu (mm)').fill('0');
await dlg.getByLabel('Odsunięcie od').selectOption('left');
await btn('Przypnij do wybranej ściany').click();
u = (await uwagi()).join(' / ');
ok('odsunięcie 0: róg z programu 1800 mm od najbliższego narożnika planu', /Róg „Ściana A” \/ „Ściana B”: na planie wypada 1800 mm od najbliższego narożnika \(1\)/.test(u), u);
ok('odsunięcie 0: ciąg B nie stoi przy ścianie', /Ściana B: nie stoi przy żadnej ścianie planu/.test(u), u);
await dlg.getByLabel('Odsunięcie ciągu (mm)').fill('');
await btn('Przypnij do wybranej ściany').click();
ok('jeden przypięty ciąg na łańcuch; puste pole znowu dosuwa do rogu (od prawej 0)', (await dlg.locator('[data-el="plan-przypiety"]').count()) === 1
  && /0 mm od prawej/.test(await dlg.locator('[data-el="plan-przypiety"]').innerText()));
// przypiecie B (z lancucha A) zastepuje A — lancuch ma jedna kotwice
await sel.selectOption('B');
await wybierzSciane(1);
await dlg.getByLabel('Odsunięcie ciągu (mm)').fill('');
await btn('Przypnij do wybranej ściany').click();
const lista2 = (await dlg.locator('[data-el="plan-przypiety"]').allInnerTexts()).join(' / ');
ok('przypięcie B zastępuje A; A i góra stają z B, bez uwag o rogu', (await dlg.locator('[data-el="plan-przypiety"]').count()) === 1 && /^Ściana B · Ściana 2 · 0 mm od lewej/.test(lista2)
  && /Ściana A — Ściana 1/.test(lista2) && !/Róg|nie stoi/.test((await uwagi()).join(' / ')), lista2 + ' || ' + (await uwagi()).join(' / '));
const zm = (await dlg.locator('[data-el="plan-zmiany"] li').allInnerTexts()).join(' / ');
ok('przed zapisem: lista zmian w programie — długość ściany i odsunięcie A, długość ściany B', /„Ściana A”: długość ściany auto → 4000 mm, odsunięcie 0 mm od lewej → 0 mm od prawej/.test(zm)
  && /„Ściana B”: długość ściany auto → 3000 mm/.test(zm) && !/Góra|„Ściana R”/.test(zm), zm);
await btn('Zapisz plan').click();
await page.waitForFunction(() => JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan);
await page.waitForTimeout(1200);
const po = await zapis();
ok('zapis: jeden przypięty ciąg łańcucha, otwór i dwa elementy', po.rooms[0].plan.mounts.length === 1 && po.rooms[0].plan.mounts[0].runId === 'B'
  && po.rooms[0].plan.openings.length === 1 && po.rooms[0].plan.fixtures.length === 2, JSON.stringify(po.rooms[0].plan.mounts));
const oczek = przed.runs.map((r) => r.id === 'A' ? { ...r, wallW: 4000, offset: 0, offsetFrom: 'right' } : r.id === 'B' ? { ...r, wallW: 3000 } : r);
ok('po zapisie: te same wymiary w programie (A: ściana 4000, od prawej 0; B: ściana 3000), szafki i reszta bez zmian',
  JSON.stringify(po.items) === JSON.stringify(przed.items) && JSON.stringify(po.runs) === JSON.stringify(oczek),
  JSON.stringify(po.runs.map((r) => [r.id, r.wallW, r.offset, r.offsetFrom])));
ok('bez błędów JS', !errors.length, errors.join(' / '));
await ctx.close();

console.log('\n== obrys rysowany w drugą stronę: lewa / prawa jak z pokoju ==');
{
  const { page, ctx, errors } = await otworz(true, { ...KUCHNIA, active: 6 });
  const btn = (n) => page.getByRole('button', { name: n, exact: true });
  const dlg = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
  await btn('Plan pomieszczenia').click();
  await dlg.getByText('Plan pomieszczenia · Pokój', { exact: true }).waitFor();
  await dlg.getByText('Dokładne współrzędne X/Y',{exact:true}).click();
  const add = async (x, y) => { await dlg.getByLabel('Nowy X (mm)', { exact: true }).fill(String(x)); await dlg.getByLabel('Nowy Y (mm)', { exact: true }).fill(String(y)); await btn('Dodaj narożnik XY').click(); };
  // przeciwnie: 1 (0,0) -> 2 (0,3000) -> 3 (4000,3000) -> 4 (4000,0); sciana 4 to gorna, z pokoju lewy koniec = narożnik 1
  await add(0, 0); await add(0, 3000); await add(4000, 3000); await add(4000, 0);
  await btn('Zamknij obrys').click();
  await dlg.getByLabel('Wybrana ściana').selectOption({ index: 3 });
  await dlg.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption('R');
  await dlg.getByLabel('Odsunięcie ciągu (mm)').fill('300');
  await btn('Przypnij do wybranej ściany').click();
  await dlg.getByLabel('Od lewej krawędzi (mm)').fill('1000');
  await dlg.getByLabel('Szerokość otworu (mm)').fill('800');
  await dlg.getByLabel('Wysokość otworu (mm)').fill('1000');
  await dlg.getByLabel('Dolna krawędź nad podłogą (mm)').fill('700');
  await btn('Dodaj otwór').click();
  const u = (await dlg.locator('[aria-live="polite"] p').allInnerTexts()).join(' / ');
  ok('okno od lewej 1000 nad szafką 300–1500 od lewej — uwaga', /„R1” \(Ściana R, 0–820 mm\) zachodzi na okno \(parapet 700 mm, 1000–1800 mm od lewej\)/.test(u), u);
  await btn('▦ Całe pomieszczenie · rzut 2D').click();
  const s0 = (await dlg.locator('[data-el="plan-2d-szafka"]').first().getAttribute('points')).split(' ').map((p) => p.split(',').map(Number));
  ok('w rzucie szafka przy górnej ścianie od x = 300 (lewy koniec z pokoju = narożnik 1)', Math.abs(Math.min(...s0.map((q) => q[0])) - 300) <= 1 && Math.abs(Math.min(...s0.map((q) => q[1]))) <= 5,
    JSON.stringify(s0));
  await dlg.getByRole('button', { name: /^Ściana 4 · / }).click();
  const xo = Number(await dlg.locator('[data-el="plan-elewacja-otwor"] rect').getAttribute('x'));
  const xs = Number(await dlg.locator('[data-el="plan-elewacja-szafka"]:not([data-ciag="G"]) > rect[fill-opacity=".95"]').first().getAttribute('x'));
  ok('ściana od przodu: okno od 1000, szafka od 300 (bez odbicia lustrzanego)', Math.abs(xo - 1000) <= 1 && Math.abs(xs - 300) <= 1, `okno ${xo}, szafka ${xs}`);
  ok('podpis: lewa = narożnik 1', /Lewa · narożnik 1/.test(await dlg.locator('[data-el="plan-elewacja"]').textContent()));
  ok('bez błędów JS', !errors.length, errors.join(' / '));
  await ctx.close();
}

console.log('\n== sufit: jeden wymiar w dwóch miejscach (plan ↔ program), obniżenie na części ściany ==');
{
  const P = JSON.parse(JSON.stringify(KUCHNIA));
  P.runs.find((r) => r.id === 'A').ceiling = 2435;
  P.items.find((x) => x.cab.name === 'G1').cab.topFiller = { on: true, height: 100 };
  let { page, ctx, errors } = await otworz(true, P);
  const btn = (n) => page.getByRole('button', { name: n, exact: true });
  const dlg = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
  const uw = async () => (await dlg.locator('[aria-live="polite"] p').allInnerTexts()).join(' / ');
  const zapis = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));
  const ceil = async (id) => (await zapis()).runs.find((r) => r.id === id).ceiling;
  await btn('Plan pomieszczenia').click();
  await btn('Prostokąt 4 × 3 m').click();
  await dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });
  await dlg.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption('A');
  await btn('Przypnij do wybranej ściany').click();
  await dlg.getByRole('button', { name: /^Ściana 1 · / }).click();
  let u = await uw();
  ok('przypięcie: ściana 1 bierze sufit z programu (2435), bez uwag o sufitach', /4000 × 2435 mm/.test(await dlg.locator('[data-el="plan-elewacja"]').textContent()) && !/sufit ciągu/.test(u)
    && !/sufit/.test((await dlg.locator('[data-el="plan-zmiany"] li').allInnerTexts()).join(' ')), u);
  ok('podpowiedź: wysokość ściany to sufit w programie', /Wysokość ściany to sufit w programie \(ciąg „Ściana A”\)/.test(await dlg.locator('[data-el="plan-sufit-programu"]').innerText()));
  // obnizenie nad szafka gorna G1 (2200–2800 od lewej, gora 2078 + blenda 100)
  await dlg.getByLabel('Rodzaj elementu').selectOption('soffit');
  await dlg.getByLabel('Odstęp elementu od krawędzi (mm)').fill('2000');
  await dlg.getByLabel('Szerokość obniżenia (mm)').fill('1000');
  await dlg.getByLabel('Sufit w tym miejscu — od podłogi (mm)').fill('2100');
  await dlg.getByLabel('Obniżenie od ściany w głąb pokoju (mm)').fill('400');
  await btn('Dodaj element').click();
  u = await uw();
  ok('obniżenie 2100 nad G1 z blendą (2178) — nie zmieści się', /Obniżenie sufitu \(2100 mm, ściana 1\): „G1” \(Ściana A\) sięga 2178 mm z blendą — nie zmieści się pod obniżeniem/.test(u), u);
  ok('obniżenie a sufit ciągu w programie (2435)', /Obniżenie sufitu \(2100 mm, ściana 1\) nad ciągiem „Ściana A” — w programie sufit tego ciągu to 2435 mm/.test(u), u);
  ok('dolne szafki pod obniżeniem się mieszczą (bez uwagi o A1–A3)', !/„A\d”.*nie zmieści/.test(u), u);
  ok('ściana od przodu: obniżenie narysowane od sufitu w dół', (await dlg.locator('[data-el="plan-elewacja-element"] rect[fill="#d6d3d1"]').count()) === 1
    && Math.abs(Number(await dlg.locator('[data-el="plan-elewacja-element"] rect[fill="#d6d3d1"]').getAttribute('height')) - 335) <= 1);
  await btn('▦ Całe pomieszczenie · rzut 2D').click();
  ok('rzut: obniżenie jako obszar przy ścianie (przerywana linia)', (await dlg.locator('[data-el="plan-2d-element"] polygon[fill="#a8a29e"]').count()) === 1);
  await dlg.getByLabel('Wybrana ściana').selectOption({index:0});
  // ściana niższa niż szafki i niż obniżenie — błąd, bez zapisu
  await dlg.getByLabel('Wysokość ściany (mm)', { exact: true }).fill('2050');
  await btn('Ustaw wysokość').click();
  u = await uw();
  ok('ściana 2050: G1 z blendą (2178) wyższa niż ściana', /Ściana 1: „G1” \(Ściana A\) sięga 2178 mm z blendą, a ściana ma 2050 mm/.test(u), u);
  ok('ściana 2050: obniżenie 2100 wyżej niż sufit ściany — błąd, bez zapisu', /Obniżenie sufitu: obniżenie musi być niżej niż sufit ściany/.test(u) && !(await btn('Zapisz plan').isEnabled()), u);
  // ściana 2500: po zapisie sufit w programie 2500 (ciąg A i górny nad nim); ściana 2 (B bez sufitu) 2400 — B dostaje sufit
  await dlg.getByLabel('Wysokość ściany (mm)', { exact: true }).fill('2500');
  await btn('Ustaw wysokość').click();
  await dlg.getByLabel('Wybrana ściana').selectOption({ index: 1 });
  await dlg.getByLabel('Wysokość ściany (mm)', { exact: true }).fill('2400');
  await btn('Ustaw wysokość').click();
  const zm = (await dlg.locator('[data-el="plan-zmiany"] li').allInnerTexts()).join(' / ');
  ok('przed zapisem: sufit A w programie 2435 → 2500', /„Ściana A”: sufit 2435 → 2500 mm/.test(zm), zm);
  ok('przed zapisem: B dostanie w programie sufit 2400', /„Ściana B”: sufit auto → 2400 mm/.test(zm), zm);
  await btn('Zapisz plan').click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan);
  await page.waitForTimeout(1200);
  ok('po zapisie: sufit w programie — A i górny 2500, B 2400', (await ceil('A')) === 2500 && (await ceil('G')) === 2500 && (await ceil('B')) === 2400,
    `${await ceil('A')} / ${await ceil('G')} / ${await ceil('B')}`);
  // zmiana w programie (jak pole „wys.” makiety) — plan pokazuje ją po otwarciu
  await page.evaluate(() => { const q = JSON.parse(localStorage.getItem('szafki:projekt'));
    q.runs.forEach((r) => { if (r.id === 'A' || r.id === 'G') r.ceiling = 2300; }); localStorage.setItem('szafki:projekt', JSON.stringify(q)); });
  await page.reload({ waitUntil: 'networkidle' });
  await btn('Plan pomieszczenia').click();
  await dlg.getByRole('button', { name: /^Ściana 1 · / }).click();
  u = await uw();
  ok('sufit zmieniony w programie (2300) — plan po otwarciu ma 2300, nic do zmiany w programie', /4000 × 2300 mm/.test(await dlg.locator('[data-el="plan-elewacja"]').textContent())
    && (await dlg.locator('[data-el="plan-zmiany"]').count()) === 0, u);
  ok('bez błędów JS', !errors.length, errors.join(' / '));
  await ctx.close();
}

console.log('\n== szafka górna „od lewej” przesuwa się razem z dolnymi (dosunięcie do rogu) ==');
{
  const P = JSON.parse(JSON.stringify(KUCHNIA));
  Object.assign(P.runs.find((r) => r.id === 'G'), { offset: 0, offsetFrom: 'left' });
  const { page, ctx, errors } = await otworz(true, P);
  const btn = (n) => page.getByRole('button', { name: n, exact: true });
  const dlg = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
  await btn('Plan pomieszczenia').click();
  await btn('Prostokąt 4 × 3 m').click();
  await dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });
  await dlg.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption('A');
  await btn('Przypnij do wybranej ściany').click();
  const zm = (await dlg.locator('[data-el="plan-zmiany"] li').allInnerTexts()).join(' / ');
  ok('A od prawej 0 (dosunięte do rogu), górny „od lewej 0” → „od lewej 2200” (nad A1)', /„Ściana A” \(góra\): odsunięcie 0 mm od lewej → 2200 mm od lewej/.test(zm), zm);
  await dlg.getByRole('button', { name: /^Ściana 1 · / }).click();
  const xs = await dlg.locator('[data-el="plan-elewacja-szafka"][data-ciag="G"] > rect[fill-opacity=".95"]').evaluateAll((r) => r.map((e) => Number(e.getAttribute('x'))));
  ok('ściana od przodu: G1 od 2200 mm (nad A1)', xs.length === 1 && Math.abs(xs[0] - 2200) <= 1, JSON.stringify(xs));
  ok('bez błędów JS', !errors.length, errors.join(' / '));
  await ctx.close();
}

await b.close();
console.log(bledy ? `\n${bledy} BLAD` : '\nWSZYSTKO OK');

process.exitCode=bledy?1:0;
