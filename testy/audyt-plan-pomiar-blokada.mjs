/* Ulepszenia 1 i 8 (Darek 2026-12-16: „1 też fajny pomysł”, „8 super”) — Plan pomieszczenia:
   1) pomiar na budowie: stan każdego wymiaru (długość i wysokość ściany, otwór) — zmierzony (zielony) / szacunkowy (szary) /
      brak (czerwony) / zmieniony po pomiarze; lista „Do zmierzenia” w kolejności (ściany, przekątna, wysokości, otwory);
      przekątna z pomiaru — „nie zamyka się o N mm”; ostrzeżenie przed zamówieniem (Zamówienia, Korner) — informuje, nie blokuje;
   8) blokada (🔒): zmierzona ściana blokuje się sama; narożnika nie da się przeciągnąć („Ściana 1 jest zablokowana — odblokuj,
      żeby zmienić.”); wpisana zmiana (X/Y narożnika, długość, wysokość, zmierzony otwór) pyta „Zmieniasz zmierzony wymiar — na
      pewno?”; ściany nie da się usunąć; „Odblokuj wszystko”; zapis i wczytanie, śmieci w zapisie odpadają. */
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

const szafka = (name) => ({ name, W: 600, H: 720, D: 560, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] });
const pkt = (id, x, y) => ({ id, x, y, h: 2600, hInherited: true });
const P = { name: 'Pomiar', active: 0, prices: {},
  rooms: [{ id: 'k1', name: 'Kuchnia', plan: { v: 1, closed: true,
    points: [pkt('p1', 0, 0), pkt('p2', 4000, 0), pkt('p3', 4000, 3000), pkt('p4', 0, 3000)],
    openings: [{ id: 'o1', wallId: 'p1', kind: 'okno', at: 500, w: 1000, h: 1200, z: 900 }], mounts: [], fixtures: [],
    // smieci — musza odpasc przy wczytaniu
    pomiar: { 'L:nie-ma': { s: 'zmierzony', mm: 5 }, 'L:p1': { s: 'zly' }, 'X:p1': { s: 'zmierzony' } },
    przekatne: [{ a: 'p1', b: 'p1', mm: 5 }, { a: 'p1', b: 'nie-ma', mm: 5 }], blokady: ['nie-ma'] } }],
  items: [{ roomId: 'k1', cab: szafka('S1') }, { roomId: 'k1', cab: szafka('S2') }] };
const ctx = await b.newContext({ viewport: { width: 1400, height: 1000 } });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, P);
await page.goto(URL, { waitUntil: 'networkidle' });
await page.getByText('Zapisz do pliku').first().waitFor();
await page.waitForTimeout(500);
const btn = (n) => page.getByRole('button', { name: n, exact: true });
const dlg = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
const panel = dlg.locator('[data-el="plan-pomiar"]');
const stan = (k) => dlg.locator(`[data-el="plan-pomiar-stan"][data-klucz="${k}"]`);
const stanTxt = async (k) => stan(k).getAttribute('data-stan');
const lista = async () => dlg.locator('[data-el="plan-do-zmierzenia-pozycja"]').evaluateAll((els) => els.map((e) => [e.dataset.klucz, e.dataset.grupa, e.dataset.stan, e.textContent]));
const blok = (id) => dlg.locator(`[data-el="plan-blokada"][data-id="${id}"]`);
const pytanie = dlg.locator('[data-el="plan-blokada-pytanie"]');
// wspolrzedne narożnika z rzutu (srodek kola na ekranie) i X/Y z formularza „Edytuj narożnik”
const ekranPunktu = async (id) => dlg.locator(`[data-plan-punkt="${id}"] circle`).nth(1).evaluate((c) => { const r = c.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
const xyPunktu = async (id) => dlg.locator(`[data-plan-punkt="${id}"] circle`).nth(1).evaluate((c) => [Number(c.getAttribute('cx')), Number(c.getAttribute('cy'))]);
const przeciagnij = async (id, dx) => {
  const [x, y] = await ekranPunktu(id);
  await page.mouse.move(x, y); await page.mouse.down();
  for (let i = 1; i <= 6; i++) await page.mouse.move(x + (dx * i) / 6, y);
  await page.mouse.up(); await page.waitForTimeout(200);
};
const dlugosc = async (label) => dlg.locator(`[data-el="plan-podpis-sciany"][data-sciana="${label}"] text`).nth(1).textContent();
const zapis = async () => page.evaluate(() => (JSON.parse(localStorage.getItem('szafki:projekt') || '{}').rooms || [])[0]?.plan);

console.log('\n== start: śmieci odpadły, tryb pomiaru wyłączony, skrót ==');
await btn('Plan pomieszczenia').click();
await panel.waitFor();
ok('panel „Pomiar na budowie”, tryb wyłączony (plan bez pomiaru — śmieci odpadły)', (await panel.getAttribute('data-tryb')) === '0');
ok('skrót: „Do zmierzenia: 10” (4 ściany + 1 przekątna + 4 wysokości + 1 okno), bez zablokowanych', (await dlg.locator('[data-el="plan-pomiar-skrot"]').textContent()) === 'Do zmierzenia: 10',
  await dlg.locator('[data-el="plan-pomiar-skrot"]').textContent());
ok('bez kolorów na rzucie poza trybem pomiaru', (await dlg.locator('[data-el="plan-pomiar-sciana"]').count()) === 0);
await dlg.locator('[data-el="plan-tryb-pomiaru"]').click();
ok('„📏 Tryb pomiaru” — tryb włączony', (await panel.getAttribute('data-tryb')) === '1');
const kolory = await dlg.locator('[data-el="plan-pomiar-sciana"]').evaluateAll((els) => els.map((e) => [e.dataset.stan, e.getAttribute('stroke')]));
ok('rzut: 4 ściany w kolorze „brak” (czerwony)', kolory.length === 4 && kolory.every(([s, c]) => s === 'brak' && c === '#dc2626'), JSON.stringify(kolory));
let L = await lista();
ok('„Do zmierzenia”: 10 pozycji w kolejności ściany ×4, przekątna, wysokości ×4, okno', L.length === 10
  && L.map((x) => x[1]).join(',') === 'sciany,sciany,sciany,sciany,przekatne,wysokosci,wysokosci,wysokosci,wysokosci,otwory', JSON.stringify(L.map((x) => x[1])));
ok('przekątna do zmierzenia: „od narożnika 1 do 3 (na planie 5000 mm)”', /od narożnika 1 do 3 \(na planie 5000 mm\)/.test(L[4][3]), L[4][3]);
ok('okno do zmierzenia: „Okno na „Ściana 1” — 1000 × 1200 mm, od lewej 500 mm”', L[9][3] === 'Okno na „Ściana 1” — 1000 × 1200 mm, od lewej 500 mm', L[9][3]);

console.log('\n== zmierzony / szacunkowy, blokada sama ==');
await stan('L:p1').locator('[data-el="plan-pomiar-zmierzony"]').click();
ok('Ściana 1 — długość „zmierzony”', (await stanTxt('L:p1')) === 'zmierzony');
ok('zmierzona ściana zablokowała się sama (🔒 zablokowana)', (await blok('p1').getAttribute('aria-pressed')) === 'true' && /🔒/.test(await blok('p1').textContent()));
ok('rzut: kłódka przy długości ściany 1, kolor zielony', /^4000 mm 🔒$/.test(await dlugosc('Ściana 1'))
  && (await dlg.locator('[data-el="plan-pomiar-sciana"][data-sciana="Ściana 1"]').getAttribute('stroke')) === '#16a34a', await dlugosc('Ściana 1'));
await stan('L:p2').locator('[data-el="plan-pomiar-szacunkowy"]').click();
ok('Ściana 2 — „szacunkowy”, bez blokady, szary na rzucie', (await stanTxt('L:p2')) === 'szacunkowy' && (await blok('p2').getAttribute('aria-pressed')) === 'false'
  && (await dlg.locator('[data-el="plan-pomiar-sciana"][data-sciana="Ściana 2"]').getAttribute('stroke')) === '#94a3b8');
L = await lista();
ok('lista: 9 pozycji, ściana 2 z dopiskiem „— szacunkowy”', L.length === 9 && L.some(([k, , s, t]) => k === 'L:p2' && s === 'szacunkowy' && / — szacunkowy$/.test(t)));
ok('skrót: „Do zmierzenia: 9 · zablokowane ściany: 1”', (await dlg.locator('[data-el="plan-pomiar-skrot"]').textContent()) === 'Do zmierzenia: 9 · zablokowane ściany: 1');

console.log('\n== zablokowany narożnik: przeciąganie, wpisane X/Y ==');
const xy0 = await xyPunktu('p2');
ok('narożnik 2 oznaczony jako zablokowany (kursor „nie wolno”)', (await dlg.locator('[data-plan-punkt="p2"]').getAttribute('data-zablokowany')) === '1');
await przeciagnij('p2', 60);
ok('przeciągnięcie — „Ściana 1 jest zablokowana — odblokuj, żeby zmienić.”', (await dlg.getByText('Ściana 1 jest zablokowana — odblokuj, żeby zmienić.').count()) === 1);
ok('narożnik 2 nie ruszył się', JSON.stringify(await xyPunktu('p2')) === JSON.stringify(xy0), JSON.stringify(await xyPunktu('p2')));
await dlg.getByLabel('Edytuj narożnik').selectOption('p2');
await dlg.getByLabel('Zmień X (mm)').fill('4100');
await btn('Zmień położenie').click();
ok('wpisany X — pytanie „Zmieniasz zmierzony wymiar — na pewno?”', (await pytanie.count()) === 1 && /Zmieniasz zmierzony wymiar — na pewno\?/.test(await pytanie.textContent()));
ok('w pytaniu: „Ściana 1: długość 4000 mm → 4100 mm”', (await pytanie.locator('[data-el="plan-blokada-zmiana"]').allTextContents()).join('|') === 'Ściana 1: długość 4000 mm → 4100 mm',
  (await pytanie.locator('[data-el="plan-blokada-zmiana"]').allTextContents()).join('|'));
ok('„Zapisz plan” nieaktywny, dopóki pytanie czeka', await btn('Zapisz plan').isDisabled());
await pytanie.locator('[data-el="plan-blokada-nie"]').click();
ok('„Nie, zostaw” — narożnik bez zmian, pytanie znika', (await pytanie.count()) === 0 && JSON.stringify(await xyPunktu('p2')) === JSON.stringify(xy0));
await btn('Zmień położenie').click();
await pytanie.locator('[data-el="plan-blokada-tak"]').click();
ok('„Tak, zmień” — ściana 1 ma 4100 mm, dalej zmierzona i zablokowana', (await dlugosc('Ściana 1')) === '4100 mm 🔒' && (await stanTxt('L:p1')) === 'zmierzony'
  && (await blok('p1').getAttribute('aria-pressed')) === 'true', await dlugosc('Ściana 1'));

console.log('\n== odblokowana zmierzona ściana: przeciągnięta → „zmieniony po pomiarze”, przywróć ==');
await blok('p1').click();
ok('🔓 odblokowanie: kłódka znika, narożnik znów da się przeciągać', (await blok('p1').getAttribute('aria-pressed')) === 'false' && (await dlugosc('Ściana 1')) === '4100 mm'
  && (await dlg.locator('[data-plan-punkt="p2"]').getAttribute('data-zablokowany')) === null);
await przeciagnij('p2', 60);
const po = await xyPunktu('p2');
ok('przeciągnięty narożnik 2 (oś Y bez zmian)', po[0] > 4100 && po[1] === 0, JSON.stringify(po));
ok('długość ściany 1 — „zmieniony po pomiarze (zmierzono 4100 mm)”, pomarańczowy', (await stanTxt('L:p1')) === 'niezgodny'
  && /zmieniony po pomiarze \(zmierzono 4100 mm\)/.test(await stan('L:p1').textContent())
  && (await dlg.locator('[data-el="plan-pomiar-sciana"][data-sciana="Ściana 1"]').getAttribute('stroke')) === '#d97706');
L = await lista();
ok('lista: ściana 1 wraca do zmierzenia z dopiskiem', L.some(([k, , s, t]) => k === 'L:p1' && s === 'niezgodny' && /zmieniony po pomiarze \(zmierzono 4100 mm\)/.test(t)));
await stan('L:p1').locator('[data-el="plan-pomiar-przywroc"]').click();
ok('„Przywróć zmierzone 4100 mm” — znów 4100 mm, zmierzony', (await dlugosc('Ściana 1')) === '4100 mm' && (await stanTxt('L:p1')) === 'zmierzony', await dlugosc('Ściana 1'));

console.log('\n== wysokość i długość zablokowanej ściany (widok ściany) ==');
await stan('H:p3').locator('[data-el="plan-pomiar-zmierzony"]').click();
ok('Ściana 3 — wysokość zmierzona → ściana zablokowana', (await stanTxt('H:p3')) === 'zmierzony' && (await blok('p3').getAttribute('aria-pressed')) === 'true');
await dlg.getByLabel('Wybrana ściana').selectOption('p3');
await dlg.getByLabel('Wysokość ściany (mm)').fill('2500');
await btn('Ustaw wysokość').click();
ok('„Ustaw wysokość” — pytanie: „Ściana 3: wysokość 2600 mm → 2500 mm”', (await pytanie.count()) === 1
  && (await pytanie.locator('[data-el="plan-blokada-zmiana"]').allTextContents()).join('|') === 'Ściana 3: wysokość 2600 mm → 2500 mm');
await pytanie.locator('[data-el="plan-blokada-tak"]').click();
await dlg.getByLabel('Długość ściany (mm)').fill('3900');
await btn('Zastosuj nazwę lub długość').click();
ok('długość zablokowanej (niezmierzonej) ściany — „Zmieniasz zablokowaną ścianę — na pewno?”, „Ściana 3: długość 4000 mm → 3900 mm”',
  (await pytanie.count()) === 1 && /Zmieniasz zablokowaną ścianę — na pewno\?/.test(await pytanie.textContent())
  && (await pytanie.locator('[data-el="plan-blokada-zmiana"]').allTextContents()).join('|') === 'Ściana 3: długość 4000 mm → 3900 mm',
  (await pytanie.locator('[data-el="plan-blokada-zmiana"]').allTextContents()).join('|'));
await pytanie.locator('[data-el="plan-blokada-nie"]').click();
await btn('Anuluj nazwę lub długość').click();
await btn('▦ Całe pomieszczenie · rzut 2D').click();
ok('po „Nie” ściana 3 ma 4000 mm; wysokość 2500 mm zmierzona', (await dlugosc('Ściana 3')) === '4000 mm 🔒' && (await stanTxt('H:p3')) === 'zmierzony'
  && /wysokość 2500 mm · zmierzony/.test(await stan('H:p3').textContent()), await dlugosc('Ściana 3'));

console.log('\n== usuwanie zablokowanej ściany, „Odblokuj wszystko” ==');
await blok('p4').click();
await btn('Otwórz obrys').click();
ok('„Otwórz obrys” przy zablokowanej ścianie 4 — „Ściana 4 jest zablokowana — odblokuj, żeby zmienić.”, obrys zamknięty',
  (await dlg.getByText('Ściana 4 jest zablokowana — odblokuj, żeby zmienić.').count()) === 1 && (await btn('Otwórz obrys').count()) === 1);
await dlg.locator('[data-el="plan-odblokuj-wszystko"]').click();
ok('„🔓 Odblokuj wszystko” — żadna ściana nie jest zablokowana, pomiary zostają', (await dlg.locator('[data-el="plan-blokada"][aria-pressed="true"]').count()) === 0
  && (await dlg.locator('[data-el="plan-odblokuj-wszystko"]').count()) === 0 && (await stanTxt('L:p1')) === 'zmierzony');

console.log('\n== przekątne ==');
await dlg.locator('[data-el="plan-przekatna-a"]').selectOption('p1');
await dlg.locator('[data-el="plan-przekatna-b"]').selectOption('p2');
await dlg.locator('[data-el="plan-przekatna-mm"]').fill('4100');
await dlg.locator('[data-el="plan-przekatna-dodaj"]').click();
ok('sąsiednie narożniki — „Te narożniki łączy ściana…”', (await dlg.getByText(/Te narożniki łączy ściana/).count()) === 1 && (await dlg.locator('[data-el="plan-przekatna"]').count()) === 0);
await dlg.locator('[data-el="plan-do-zmierzenia-wpisz"]').click();
ok('„wpisz” przy przekątnej z listy — narożniki 1 i 3 wybrane', (await dlg.locator('[data-el="plan-przekatna-a"]').inputValue()) === 'p1' && (await dlg.locator('[data-el="plan-przekatna-b"]').inputValue()) === 'p3');
await dlg.locator('[data-el="plan-przekatna-mm"]').fill('5002');
await dlg.locator('[data-el="plan-przekatna-dodaj"]').click();
let pz = await dlg.locator('[data-el="plan-przekatna"]').evaluateAll((els) => els.map((e) => [e.dataset.ok, e.textContent]));
ok('przekątna 1–3: „zmierzona 5002 mm, na planie 5000 mm — zgadza się (różnica 2 mm)”', pz.length === 1 && pz[0][0] === '1'
  && /Przekątna 1–3: zmierzona 5002 mm, na planie 5000 mm — zgadza się \(różnica 2 mm\)/.test(pz[0][1]), JSON.stringify(pz));
await dlg.locator('[data-el="plan-przekatna-a"]').selectOption('p4');
await dlg.locator('[data-el="plan-przekatna-b"]').selectOption('p2');
await dlg.locator('[data-el="plan-przekatna-mm"]').fill('5000');
await dlg.locator('[data-el="plan-przekatna-dodaj"]').click();
pz = await dlg.locator('[data-el="plan-przekatna"]').evaluateAll((els) => els.map((e) => [e.dataset.ok, e.textContent]));
ok('przekątna 2–4 (pokój już nie jest prostokątem): „nie zamyka się o 80 mm (na planie dłuższa)”', pz.length === 2 && pz[1][0] === '0'
  && /Przekątna 2–4: zmierzona 5000 mm, na planie 5080 mm — nie zamyka się o 80 mm \(na planie dłuższa\)/.test(pz[1][1]), JSON.stringify(pz));
ok('rzut: 2 przekątne (zielona i czerwona)', JSON.stringify(await dlg.locator('[data-el="plan-2d-przekatna"]').evaluateAll((els) => els.map((e) => e.getAttribute('stroke')))) === '["#16a34a","#dc2626"]');
L = await lista();
ok('lista: brak „przekątna do zmierzenia”, jest „Przekątna 2–4 nie zamyka się o 80 mm”', !L.some(([k, , s]) => k.startsWith('P:') && s === 'brak')
  && L.some(([k, g, s, t]) => g === 'przekatne' && s === 'niezgodny' && /Przekątna 2–4 nie zamyka się o 80 mm/.test(t)));

console.log('\n== zmierzony otwór ==');
await stan('O:o1').locator('[data-el="plan-pomiar-zmierzony"]').click();
ok('okno zmierzone', (await stanTxt('O:o1')) === 'zmierzony');
await dlg.getByLabel('Wybrana ściana').selectOption('p1');
await dlg.locator('li', { hasText: 'okno · 1000 × 1200 mm' }).getByRole('button', { name: 'Usuń', exact: true }).click();
ok('„Usuń” zmierzone okno — pytanie „okno na „Ściana 1”: usunięcie otworu”', (await pytanie.count()) === 1 && /Zmieniasz zmierzony wymiar — na pewno\?/.test(await pytanie.textContent())
  && (await pytanie.locator('[data-el="plan-blokada-zmiana"]').allTextContents()).join('|') === 'okno na „Ściana 1”: usunięcie otworu',
  (await pytanie.locator('[data-el="plan-blokada-zmiana"]').allTextContents()).join('|'));
await pytanie.locator('[data-el="plan-blokada-nie"]').click();
ok('„Nie” — okno zostaje', (await dlg.locator('li', { hasText: 'okno · 1000 × 1200 mm' }).count()) === 1);
await btn('▦ Całe pomieszczenie · rzut 2D').click();
await blok('p1').click();

console.log('\n== zapis i wczytanie ==');
await btn('Zapisz plan').click();
await page.waitForFunction(() => !!((JSON.parse(localStorage.getItem('szafki:projekt') || '{}').rooms || [])[0]?.plan?.pomiar), null, { timeout: 8000 }).catch(() => {});
const pl = await zapis();
ok('zapis: pomiar L:p1 zmierzony 4100, L:p2 szacunkowy, H:p3 zmierzony 2500, O:o1 zmierzony „500|1000|1200|900”, bez śmieci',
  JSON.stringify(pl.pomiar) === JSON.stringify({ 'L:p1': { s: 'zmierzony', mm: 4100 }, 'L:p2': { s: 'szacunkowy' }, 'H:p3': { s: 'zmierzony', mm: 2500 }, 'O:o1': { s: 'zmierzony', mm: '500|1000|1200|900' } }),
  JSON.stringify(pl.pomiar));
ok('zapis: 2 przekątne (1–3 5002, 4–2 5000), blokada tylko ściana 1', (pl.przekatne || []).map((d) => d.a + '-' + d.b + ':' + d.mm).join(',') === 'p1-p3:5002,p4-p2:5000'
  && JSON.stringify(pl.blokady) === '["p1"]', JSON.stringify([pl.przekatne, pl.blokady]));
await btn('Plan pomieszczenia').click();
await panel.waitFor();
ok('ponowne otwarcie: tryb pomiaru włączony sam (plan ma pomiar), stany i kłódka zostały', (await panel.getAttribute('data-tryb')) === '1'
  && (await stanTxt('L:p1')) === 'zmierzony' && (await stanTxt('L:p2')) === 'szacunkowy' && (await dlugosc('Ściana 1')) === '4100 mm 🔒');
await btn('Zamknij bez zapisu').click();

console.log('\n== ostrzeżenie przed zamówieniem (informuje, nie blokuje) ==');
await page.locator('[data-el="zamowienia-otworz"]').click();
const uw = page.locator('[data-el="zamowienie-pomiar-uwaga"]');
ok('Zamówienia: „Kuchnia: do zmierzenia 7 (ściany: 3, przekątne: 1, wysokości: 3); przekątna 2–4 nie zamyka się o 80 mm.”', (await uw.count()) === 1
  && (await uw.locator('[data-el="pomiar-uwaga-pokoj"]').textContent()) === 'Kuchnia: do zmierzenia 7 (ściany: 3, przekątne: 1, wysokości: 3); przekątna 2–4 nie zamyka się o 80 mm.',
  await uw.locator('[data-el="pomiar-uwaga-pokoj"]').textContent().catch(() => '-'));
await page.locator('[data-el="zamowienie-zapisz"]').click();
ok('zamówienie da się zapisać mimo uwagi', (await page.locator('[data-el="zamowienie"]').count()) === 1);
await page.keyboard.press('Escape');
const zk = page.locator('[data-el="zakres-formatki"]');
if (await zk.count()) { await zk.getByRole('button', { name: 'Projekt', exact: true }).click(); await page.waitForTimeout(200); }
await page.locator('[data-el="korner-otworz"]').first().click();
ok('Eksport do Korner (cały projekt): ta sama uwaga o pomiarze', (await page.locator('[data-el="korner-pomiar-uwaga"]').count()) === 1
  && /Kuchnia: do zmierzenia 7/.test(await page.locator('[data-el="korner-pomiar-uwaga"]').textContent()));

ok('bez błędów JS', !errors.length, errors.join(' / '));
await b.close();
console.log(bledy ? `\n${bledy} BLAD` : '\nWszystko OK');
process.exit(bledy ? 1 : 0);
