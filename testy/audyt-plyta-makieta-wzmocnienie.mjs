/* Makieta „Dodaj → AGD → Płyta indukcyjna” na szafkę pod blatem roboczym (Darek 2026-12-20: „wszystkie trzy” — przy płycie nad
   przednim wzmocnieniem: „Usuń”, samo znika przy wstawianiu i „Przesuń płytę do tyłu”, `DECYZJE.md`):
   - przednie górne wzmocnienie pod nową płytą znika samo, tylne zostaje, usunięte leży w `col.wzmPodPlyta`;
   - Uwagi szafki: informacja „przednie wzmocnienie usunięte — nad nim stoi płyta grzewcza” z „Przywróć wzmocnienie”;
   - szafka obok (bez płyty) — wzmocnienia bez zmian. */
import pw from './pw.mjs';
const { chromium } = pw;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });
const page = await (await browser.newContext({ viewport: { width: 1500, height: 950 } })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message));
const ok = (l, c, e = '') => console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
await page.goto(process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html'), { waitUntil: 'networkidle' });
await page.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
await page.reload({ waitUntil: 'networkidle' });
await page.waitForFunction(() => !!localStorage.getItem('szafki:projekt'), null, { timeout: 10000 });
await page.evaluate(() => {
  const p = JSON.parse(localStorage.getItem('szafki:projekt'));
  const para = [{ orient: 'shelf', pos: 'top', depth: 100, atDepth: 0, fromBack: false, paraPodBlat: true },
    { orient: 'front', pos: 'top', h: 100, atDepth: 0, fromBack: true, paraPodBlat: true }];
  const w = (n) => { const it = JSON.parse(JSON.stringify(p.items[0])); it.cab.name = n; it.cab.W = 600;
    it.cab.joints = { ...(it.cab.joints || {}), topL: 'none', topR: 'none' }; it.cab.levels = [{ h: null, cols: [{ kind: 'doors', doors: 2, w: null, shelfTargets: [null], rails: para }] }];
    return { ...it, runId: 'r1' }; };
  p.runs = [{ id: 'r1', name: 'Ściana A', roomId: 'p1', worktop: true }];
  p.items = [w('Lewa'), w('Pod płytę')];
  p.active = 1;
  localStorage.setItem('szafki:projekt', JSON.stringify(p));
  localStorage.setItem('mp-tryb', 'prosta');
  localStorage.setItem('mp-mak-zoom', JSON.stringify({ pow: false, z: 1 }));
});
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
const czekaj = async (f) => { await page.waitForFunction((src) => { const p = JSON.parse(localStorage.getItem('szafki:projekt')); try { return new Function('p', 'return ' + src)(p); } catch (e) { return false; } }, f, { timeout: 5000 }).catch(() => {});
  return page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt'))); };
const zakl = async (k) => { const b = page.locator(`[data-el="makieta"] nav [data-zakl="${k}"]`);
  if ((await b.getAttribute('aria-pressed')) !== 'true' || !(await page.locator('[data-el="mak-karta-panel"]').count())) await b.click(); await page.waitForTimeout(250); };
await zakl('dodaj');
const sek = page.locator('[data-el="mak-dodaj"] [data-dodaj="agd"]');
if ((await sek.getAttribute('aria-expanded')) !== 'true') await sek.click(); await page.waitForTimeout(250);
await page.locator('[data-el="mak-paleta"] [data-el="mak-agd"][data-id="plyta"]').click();
await page.locator('[data-el="mak-wybrany-teraz"]').click();
const p = await czekaj('(p.items[1].cab.blatWyciecia || []).length === 1');
const c1 = p.items[1].cab.levels[0].cols[0], c0 = p.items[0].cab.levels[0].cols[0];
ok('„Płyta indukcyjna” z palety na szafkę pod blatem: wycięcie zapisane', (p.items[1].cab.blatWyciecia[0] || {}).typ === 'plyta', JSON.stringify(p.items[1].cab.blatWyciecia));
ok('… przednie leżące wzmocnienie pod płytą usunięte samo, tylne zostaje, usunięte w `wzmPodPlyta`',
  c1.rails.length === 1 && c1.rails[0].fromBack === true && (c1.wzmPodPlyta || []).length === 1 && c1.wzmPodPlyta[0].orient === 'shelf', JSON.stringify(c1));
ok('… szafka obok bez płyty — wzmocnienia bez zmian', c0.rails.length === 2 && !c0.wzmPodPlyta, JSON.stringify(c0));
const ma = await page.evaluate(() => [...document.querySelectorAll('li')].some((li) => /przednie wzmocnienie usunięte — nad nim stoi płyta grzewcza/.test(li.textContent)
  && [...li.querySelectorAll('button')].some((b) => b.textContent.trim() === 'Przywróć wzmocnienie')));
ok('… w Uwagach: „przednie wzmocnienie usunięte — nad nim stoi płyta grzewcza” z „Przywróć wzmocnienie”', ma);
ok('bez błędów strony', !errors.length, errors.join(' / '));
await browser.close();
