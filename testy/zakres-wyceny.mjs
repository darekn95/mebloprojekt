/* N374–N377 (prototyp GPT, gałąź gpt/prototyp-napraw-2026-12-06, przejęty i dostosowany do konwencji repozytorium): dwa
   pomieszczenia, dwa wymiary płyt własnych i jedna cena lakierni. Przez interfejs: wiersze lakierni po zmianach zakresu Wyceny
   bez F5 (N374), podpis sumy w trakcie rozkroju (N375), plan innego zakresu nie wisi pod nowym nagłówkiem (N376), wymiary
   arkusza i pole rozkroju przy każdej płycie (N377). Do tego kontrola zasady z 2026-09-30: po edycji w tym samym zakresie plan
   zostaje widoczny z „przelicza się…”. Projekt syntetyczny. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const ok = (l, c, e = '') => console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));

const board = (id, nazwa, w, h, kolor) => ({ id, nazwa, kolor, grubosc: 18, cena: 300, arkusz: { w, h } });
const kuchnia = board('p-k', 'Płyta QA Kuchnia', 2400, 1200, '#d8c3a0');
const biuro = board('p-b', 'Płyta QA Biuro', 3000, 1800, '#8e8e8e');
const item = (roomId, name, p, kolor) => ({
  roomId, mat: { board: { plyta: p.id, name: p.nazwa, color: p.kolor, thickness: 18, arkusz: p.arkusz } },
  cab: { name, W: 580, H: 720, D: 560, back: 'hdf',
    levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }],
    ...(kolor ? { lakier: { fronty: true, kolor } } : {}) },
});
const fixture = {
  name: 'QA zakres', active: 0, rooms: [{ id: 'k', name: 'Kuchnia' }, { id: 'b', name: 'Biuro' }],
  plyty: [kuchnia, biuro], prices: { lakier: 417 },
  items: [item('k', 'K1', kuchnia, 'RAL 9003'), item('k', 'K2', kuchnia, 'RAL 9005'),
    item('k', 'K3', kuchnia), ...Array.from({ length: 38 }, (_, i) => item('b', 'B' + i, biuro))],
};

const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ctx = await b.newContext({ viewport: { width: 1450, height: 1100 }, locale: 'pl-PL' });
await ctx.addInitScript(() => { window.__mpKartyOsobno = false; });   // jedna karta z przełącznikiem Szafka / Pomieszczenie / Projekt
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.addInitScript((project) => {
  if (sessionStorage.getItem('qa-zakres')) return;   // tylko przy pierwszym wejściu
  sessionStorage.setItem('qa-zakres', '1');
  localStorage.clear();
  localStorage.setItem('szafki:projekt', JSON.stringify(project));
  localStorage.setItem('mp-tryb', 'techniczny');
  localStorage.setItem('mp:zakresZam', 'projekt');
}, fixture);
await page.goto(URL, { waitUntil: 'networkidle' });

const rozkroj = page.locator('#rozkroj');
const quote = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Wycena', exact: true }) });
await quote.getByRole('heading', { name: 'Wycena', exact: true }).click();
const scope = (name) => quote.locator('[data-el="zakres-wycena"]').getByRole('button', { name, exact: true }).click();
const current = () => page.waitForFunction(() => window.__audytRozkroj?.aktualny, null, { timeout: 30000 });
const orders = () => rozkroj.getByText('Płyty do zamówienia', { exact: true }).count();
const sumLabel = () => quote.locator('[data-el=wycena-razem]').locator('..').textContent();
const lacquer = () => quote.locator('tbody tr').filter({ hasText: /lakiernia/ }).evaluateAll((rows) =>
  rows.map((row) => [row.cells[0].textContent.match(/RAL \d+/)?.[0], row.querySelector('input')?.value]));
const same = (a, b2) => JSON.stringify(a) === JSON.stringify(b2);

console.log('== N374 / N377: zakres Projekt — lakiernia i wymiary płyt ==');
await current();
const projectRows = (await lacquer()).sort();
ok('N374 kontrola: oba kolory ze wspólnej stawki 417', same(projectRows, [['RAL 9003', '417'], ['RAL 9005', '417']]), JSON.stringify(projectRows));
const dimensions = (await rozkroj.locator('[data-el=rozkroj-wymiary]').allTextContents()).join(' ');
ok('N377 wymiary własnych arkuszy (2400 × 1200, 3000 × 1800) i ich pole rozkroju (2361,2 × 1161,2, 2961,2 × 1761,2)',
  /2400\s*×\s*1200/.test(dimensions) && /3000\s*×\s*1800/.test(dimensions)
  && /2361[.,]2\s*×\s*1161[.,]2/.test(dimensions) && /2961[.,]2\s*×\s*1761[.,]2/.test(dimensions), dimensions);
ok('N377 opis karty bez ogólnego „Arkusz 2800 × 2100 mm, okrawany przed rozkrojem”', !/okrawany przed rozkrojem/.test(await rozkroj.innerText()));
ok('jedna lista „Płyty do zamówienia”', (await orders()) === 1);

console.log('\n== N375 / N376: zmiana zakresu na Pomieszczenie ==');
await scope('Pomieszczenie');
const pending = await page.evaluate(() => window.__audytRozkroj?.aktualny);
ok('kontrola: po zmianie zakresu trwa przeliczanie', pending === false, String(pending));
ok('N375 suma tymczasowa podpisana „Suma częściowa”', /Suma częściowa/.test(await sumLabel()), await sumLabel());
ok('N376 brak listy płyt poprzedniego zakresu pod nowym nagłówkiem — sam status', (await orders()) === 0
  && (await rozkroj.locator('[data-el="rozkroj-oczekiwanie"]').count()) === 1);
await current();
const roomPlan = await rozkroj.innerText();
const roomTotal = await sumLabel();
ok('N375/N376 po przeliczeniu: tylko Kuchnia, podpis „Razem”', /Płyta QA Kuchnia/.test(roomPlan) && !/Płyta QA Biuro/.test(roomPlan) && /Razem/.test(roomTotal), roomTotal);

console.log('\n== Zasada 2026-09-30: edycja w tym samym zakresie — plan zostaje widoczny ==');
await rozkroj.getByText('+ mam własny kawałek tej płyty').first().click();
const pola = rozkroj.locator('[data-el="resztka-formularz"] input');
await pola.nth(0).fill('1000'); await pola.nth(1).fill('600');
await rozkroj.locator('[data-el="resztka-formularz"]').getByRole('button', { name: 'Dodaj', exact: true }).click();
await page.waitForTimeout(150);
const wTrakcie = { aktualny: await page.evaluate(() => window.__audytRozkroj?.aktualny), listy: await orders(),
  status: await rozkroj.locator('[data-el="rozkroj-przelicza"]').count(), kawalek: await rozkroj.locator('[data-el="resztka"]').count() };
ok('po dodaniu kawałka: plan tej samej Kuchni dalej widoczny z „przelicza się…” (karta się nie zwija)',
  wTrakcie.aktualny === false && wTrakcie.listy === 1 && wTrakcie.status === 1 && wTrakcie.kawalek === 1, JSON.stringify(wTrakcie));
ok('… a wycena w tym czasie podpisana „Suma częściowa” (nie liczy starego planu)', /Suma częściowa/.test(await sumLabel()), await sumLabel());
await current();
ok('po przeliczeniu: bez „przelicza się…”, „Razem”', (await rozkroj.locator('[data-el="rozkroj-przelicza"]').count()) === 0 && /Razem/.test(await sumLabel()));

console.log('\n== N375 / N374: Projekt → Szafka bez F5, powrót ==');
await scope('Projekt');
await scope('Szafka');
const cabinetText = await quote.innerText();
ok('N375 zakres szafki: formatowanie od razu, bez „Przeliczam rozkrój”', /Formatowanie płyty/.test(cabinetText) && !/Przeliczam rozkrój/.test(cabinetText));
const cabinetRows = await lacquer();
ok('N374 jeden wiersz lakierni aktywnej szafki (RAL 9003), bez F5', same(cabinetRows, [['RAL 9003', '417']]), JSON.stringify(cabinetRows));
await scope('Projekt');
await current();
const backRows = (await lacquer()).sort();
ok('N374 powrót: dokładnie dwa wiersze z tą samą stawką', same(backRows, [['RAL 9003', '417'], ['RAL 9005', '417']]), JSON.stringify(backRows));

ok('bez błędów strony', errors.length === 0, errors.join(' | '));
await b.close();
