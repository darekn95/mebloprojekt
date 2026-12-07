/* Zapis w przegladarce, ktorego nie da sie wczytac (przeglad techniczny GPT, pkt 1): aplikacja startuje od nowego projektu,
   ale zanim autozapis nadpisze stary tekst, kopia idzie pod „szafki:projekt-uszkodzony”, a pasek mowi, co sie stalo. */
import pw from './pw.mjs';
const { chromium } = pw;
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await (await browser.newContext({ viewport: { width: 1400, height: 1000 } })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message));
page.on('console', (m) => { if (m.type() === 'error' && !/favicon|404|deoptimised/.test(m.text())) errors.push('[console] ' + m.text()); });
const ok = (l, c, e = '') => console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
const stan = () => page.evaluate(() => ({ p: localStorage.getItem('szafki:projekt'), k: localStorage.getItem('szafki:projekt-uszkodzony') }));

await page.goto(URL, { waitUntil: 'networkidle' });

console.log('== uszkodzony tekst zapisu ==');
const ZLY = '{"name":"Kuchnia Ani","items":[{"cab":{"W":600,'; // urwany JSON
await page.evaluate((z) => { localStorage.clear(); localStorage.setItem('szafki:projekt', z); }, ZLY);
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(2500);
let s = await stan();
ok('kopia uszkodzonego zapisu pod „szafki:projekt-uszkodzony” (ten sam tekst)', s.k === ZLY, String(s.k).slice(0, 60));
ok('po autozapisie główny zapis to poprawny nowy projekt', (() => { try { return Array.isArray(JSON.parse(s.p).items); } catch (e) { return false; } })(), String(s.p).slice(0, 60));
// komunikat obok nazwy po autozapisie zastepuje „zapisano …” — zostaje zolty pasek do zamkniecia
const pasek = page.locator('[data-el="zapis-uszkodzony"]');
ok('żółty pasek „Zapisanego projektu nie dało się wczytać…” zostaje po autozapisie', await pasek.count() === 1
  && /Zapisanego projektu nie dało się wczytać — zaczynasz od nowego/.test(await pasek.innerText()));
await page.locator('[data-el="zapis-uszkodzony-pokaz"]').click(); await page.waitForTimeout(400);
const tekst = await page.locator('textarea[readonly]').first().inputValue().catch(() => '');
ok('„Pokaż tekst starego zapisu” — pole do skopiowania z tekstem kopii', tekst === ZLY, tekst.slice(0, 60));
await page.getByRole('button', { name: 'Zamknij', exact: true }).first().click(); await page.waitForTimeout(200);
await page.locator('[data-el="zapis-uszkodzony-zamknij"]').click(); await page.waitForTimeout(300);
ok('× zamyka pasek', await pasek.count() === 0);

console.log('\n== zły format (JSON bez szafek) ==');
await page.evaluate(() => { localStorage.clear(); localStorage.setItem('szafki:projekt', '"tekst"'); });
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(2500);
s = await stan();
ok('zły format też trafia do kopii', s.k === '"tekst"', String(s.k));

console.log('\n== poprawny zapis — bez kopii ==');
await page.evaluate(() => { localStorage.clear(); localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'D', active: 0, prices: {}, items: [{ cab: { name: 'A', W: 500, H: 720, D: 510 } }] })); });
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(2500);
s = await stan();
ok('poprawny projekt wczytany, bez kopii i bez paska', s.k === null && JSON.parse(s.p).items[0].cab.W === 500 && await page.locator('[data-el="zapis-uszkodzony"]').count() === 0, String(s.k));

console.log('\nBLEDY:', errors.length ? errors.join('\n') : '(brak)');
await browser.close();
