// „Utwórz wariant” tylko w pomieszczeniu z szafkami (Darek 2026-12-21): pasek pomieszczeń i lista „Pomieszczenie” w Makiecie.
// Puste pomieszczenie nie otwiera się bez szafki (pytanie „… jest puste”), więc przycisk nigdy nie wskazuje pustego pokoju.
import assert from "node:assert/strict";
const pw = await import(process.env.PLAYWRIGHT || "/opt/node22/lib/node_modules/playwright/index.js");
const { chromium } = pw.chromium ? pw : pw.default;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium", args: ["--no-sandbox"] });
const url = process.env.URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const ok = t => console.log('  OK   ' + t);
const fixture = { name:'Pusty pokój', active:0, rooms:[{id:'p1',name:'Kuchnia'},{id:'p2',name:'Pusta'}],
  items:[{roomId:'p1',cab:{name:'Alfa',W:600,H:720,D:560}}] };
try {
  const page = await browser.newPage({ viewport:{width:1650,height:1100} });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(f => { if (!localStorage.getItem('mp-tryb')) localStorage.setItem('mp-tryb','techniczny'); window.__mpBezZwijania = true;
    if (!localStorage.getItem('szafki:projekt')) localStorage.setItem('szafki:projekt', JSON.stringify(f)); }, fixture);
  await page.goto(url);
  const pasek = page.locator('[data-pasek="pomieszczenia"]'), btn = pasek.locator('[data-el="utworz-wariant"]');
  await pasek.waitFor();
  assert.equal(await btn.count(), 1, 'pomieszczenie z szafką ma przycisk');
  await pasek.locator('[data-pokoj="p2"] button').first().click();
  await page.locator('[data-okno="pusty-pokoj"]').waitFor();
  await page.locator('[data-el="pusty-anuluj"]').click();
  assert.equal(await btn.count(), 1, 'po „Zostań tutaj” otwarta zostaje kuchnia z przyciskiem');
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));
  assert.equal(st.rooms.length, 2); assert.equal(st.items.length, 1);
  ok('Przycisk jest przy pomieszczeniu z szafkami; puste pomieszczenie najpierw pyta o szafkę.');
  await page.evaluate(() => localStorage.setItem('mp-tryb', 'prosta')); await page.reload(); 
  const lista = page.locator('[data-el="mak-pomieszczenie"]').first(); await lista.waitFor();
  await lista.locator('> button').click();
  assert.equal(await lista.locator('[role="option"][data-v="__wariant"]').count(), 1, 'Makieta: pozycja „Utwórz wariant” przy kuchni');
  ok('Makieta: „Utwórz wariant” na liście pomieszczeń z szafkami.');
  assert.deepEqual(errors, []);
} finally { await browser.close(); }
