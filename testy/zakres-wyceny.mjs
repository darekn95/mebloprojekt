/* N374–N377: dwa pomieszczenia, dwa wymiary płyt i jedna cena lakierni.
   Domyślne adresy jak w pelny.sh; STD=1 wybiera standalone.
   URL oraz CHROMIUM pozwalają wskazać inny build i binarkę. */
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
const localPlaywright = new URL('./vendorpkg/node_modules/playwright/index.mjs', import.meta.url);
const playwright = await import(existsSync(localPlaywright)
  ? localPlaywright.href : '/opt/node22/lib/node_modules/playwright/index.js');
const { chromium } = playwright.default ?? playwright;
const url = process.env.URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');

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
const runnerChromium = '/opt/pw-browsers/chromium';
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || (existsSync(runnerChromium) ? runnerChromium : undefined),
});
const errors = [];
let failures = 0;
const check = (name, f) => {
  try { f(); console.log('  OK   ' + name); }
  catch (e) { failures++; console.error('  BLAD ' + name + ' — ' + e.message); }
};
try {
  const page = await browser.newPage({ viewport: { width: 1450, height: 1100 }, locale: 'pl-PL' });
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(project => {
    localStorage.setItem('szafki:projekt', JSON.stringify(project));
    localStorage.setItem('mp-tryb', 'techniczny');
    localStorage.setItem('mp:zakresZam', 'projekt');
  }, fixture);
  await page.goto(url);
  const rozkroj = page.locator('#rozkroj');
  const quote = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Wycena', exact: true }) });
  await quote.getByRole('heading', { name: 'Wycena', exact: true }).click();
  const scope = name => quote.locator('[data-el="zakres-wycena"]').getByRole('button', { name, exact: true }).click();
  const current = () => page.waitForFunction(() => window.__audytRozkroj?.aktualny, null, { timeout: 20000 });
  const orders = () => rozkroj.getByText('Płyty do zamówienia', { exact: true }).count();
  const sumLabel = () => quote.locator('[data-el=wycena-razem]').locator('..').textContent();
  const lacquer = async () => quote.locator('tbody tr').filter({ hasText: /lakiernia/ }).evaluateAll(rows =>
    rows.map(row => [row.cells[0].textContent.match(/RAL \d+/)?.[0], row.querySelector('input')?.value]));
  await current();
  const projectRows = await lacquer();
  check('N374 kontrola: oba kolory korzystają ze wspólnej stawki 417', () =>
    assert.deepEqual(projectRows.sort(), [['RAL 9003', '417'], ['RAL 9005', '417']]));
  const dimensions = (await rozkroj.locator('[data-el=rozkroj-wymiary]').allTextContents()).join(' ');
  check('N377 wymiary własnych arkuszy i ich rzeczywiste pole rozkroju', () => {
    assert.match(dimensions, /2400\s*×\s*1200/);
    assert.match(dimensions, /3000\s*×\s*1800/);
    assert.match(dimensions, /2361[.,]2\s*×\s*1161[.,]2/);
    assert.match(dimensions, /2961[.,]2\s*×\s*1761[.,]2/);
  });
  assert.equal(await orders(), 1);
  await scope('Pomieszczenie');
  const pending = await page.evaluate(() => window.__audytRozkroj?.aktualny);
  check('kontrola: po zmianie zakresu trwa przeliczanie', () => assert.equal(pending, false));
  const pendingLabel = await sumLabel();
  check('N375 suma tymczasowa wyraźnie oznaczona', () => assert.match(pendingLabel, /Suma częściowa/));
  const pendingOrders = await orders();
  check('N376 brak starego zamówienia pod aktualnym zakresem', () => assert.equal(pendingOrders, 0));
  await current();
  const roomPlan = await rozkroj.innerText();
  const roomTotal = await sumLabel();
  check('N375/N376 po przeliczeniu właściwy zakres i Razem', () => {
    assert.match(roomPlan, /Płyta QA Kuchnia/);
    assert.doesNotMatch(roomPlan, /Płyta QA Biuro/);
    assert.match(roomTotal, /Razem/);
  });
  await scope('Projekt');
  await scope('Szafka');
  const cabinetText = await quote.innerText();
  check('N375 gotowy zakres szafki: formatowanie bez komunikatu oczekiwania', () => {
    assert.match(cabinetText, /Formatowanie płyty/);
    assert.doesNotMatch(cabinetText, /Przeliczam rozkrój/);
  });
  const cabinetRows = await lacquer();
  check('N374 wyłącznie jeden widoczny wiersz aktywnej szafki, bez F5', () =>
    assert.deepEqual(cabinetRows, [['RAL 9003', '417']]));
  await scope('Projekt');
  await current();
  const backRows = await lacquer();
  check('N374 powrót: dokładnie dwa wiersze z tą samą stawką', () =>
    assert.deepEqual(backRows.sort(), [['RAL 9003', '417'], ['RAL 9005', '417']]));
  check('brak błędów JS', () => assert.deepEqual(errors, []));
} finally {
  await browser.close();
}
process.exitCode = failures ? 1 : 0;
