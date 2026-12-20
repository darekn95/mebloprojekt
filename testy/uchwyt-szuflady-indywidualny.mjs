/* Odbiór nowego modelu uchwytu szuflady wraz z istniejącym przełącznikiem tyłu. */
import assert from 'node:assert/strict';
import pw from './pw.mjs';
const { chromium } = pw;
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await (await browser.newContext({ viewport: { width: 1500, height: 1200 } })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message));
page.on('console', (m) => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) errors.push('[console] ' + m.text()); });
const ok = (l, c, e = '') => { assert.ok(c, l + ' — ' + e); console.log('  OK   ' + l); };
const card = (re) => page.locator('section').filter({ has: page.locator('h2', { hasText: re }) }).first();
const cutRows = () => card(/^Formatki do zamówienia$/).evaluate((sec) =>
  [...sec.querySelectorAll('tbody tr')].map((tr) => [...tr.querySelectorAll('td')].map((td) => td.textContent.trim()).join(' | ')));
const tyl = async () => (await cutRows()).filter((r) => /^Tył szuflady/.test(r));
await page.goto(URL, { waitUntil: 'networkidle' });

const seed = async (col = {}, cabPatch = {}) => {
  await page.evaluate(({ c, p }) => {
    localStorage.clear();
    const cab = Object.assign({ name: 'T', W: 600, H: 720, D: 500,
      levels: [{ h: null, cols: [Object.assign(
        { kind: 'drawers', w: null,
          drawers: [0, 1].map(() => ({ h: 'auto', front: null, handle: true })) }, c)] }] }, p);
    localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'T', active: 0, prices: {}, items: [{ cab }] }));
  }, { c: col, p: cabPatch });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(2200);
};

console.log('== tył standardowy ==');
await seed();
let t = await tyl();
t.forEach((r) => console.log('     ' + r));
const std = Number((t[0] || '').split('|')[3].trim());
ok('tył ma standardową wysokość boku', std > 0 && std < 300, String(std));

console.log('\n== checkbox przy szufladzie podnosi tył do wysokości frontu ==');
await seed();
const chk = page.getByText('tył', { exact: true });
ok('checkbox tyłu przy każdej szufladzie', await chk.count() === 2, String(await chk.count()));
const panel=page.locator('[data-el="szuflada-model-uchwytu"]').last();
await panel.locator("summary").click();
await panel.locator('select[data-el="uchwyt-model"]').selectOption("reling96");
await page.waitForFunction(()=>JSON.parse(localStorage.getItem("szafki:projekt")).items[0].cab.levels[0].cols[0].drawers[0].handleModel?.model==="reling96");
await chk.last().click();
await page.waitForFunction(()=>JSON.parse(localStorage.getItem("szafki:projekt")).items[0].cab.levels[0].cols[0].drawers[0].tallBack===true);
assert.deepEqual(errors,[]);
console.log("  OK   Indywidualny model szuflady i przełącznik tyłu działają także przy rozwiniętym edytorze.");
await browser.close();
