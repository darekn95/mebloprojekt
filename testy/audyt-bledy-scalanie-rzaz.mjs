/* Szukanie błędów 2026-12-21 (Claude, cykl Darka „15 minut bez nowego błędu”):
   1. Scalenie szafek zostawiało Ustalenia i notatkę montażową tylko z pierwszej — wpisy pozostałych znikały.
   2. Profil uchwytu docinany ze sztangi: plan cięcia nie liczył rzazu (3 mm na cięcie) — 4 × 536 na sztandze 2148
      dawało 1 sztangę, a z rzazem potrzeba 2153 mm. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const ok = (l, c, e = '') => console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await (await b.newContext({ viewport: { width: 1500, height: 1300 } })).newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.goto(URL, { waitUntil: 'networkidle' });
const seed = async (q) => { await page.evaluate((q) => { localStorage.clear(); localStorage.setItem('szafki:projekt', JSON.stringify(q)); localStorage.setItem('mp-tryb', 'techniczny'); }, q);
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1200); };
const zap = async () => { await page.waitForTimeout(1000); return page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt'))); };
try {
  console.log('== scalanie zachowuje ustalenia i notatki ==');
  const BEZ = { on: false, height: 100, mode: 'under', setback: 0 };
  const drzwi = { kind: 'doors', doors: 1, w: null, shelfTargets: [null, null] };
  const u = (id, t) => ({ id, tekst: t, data: '2026-12-20T10:00:00.000Z' });
  const cab = (name, o = {}) => ({ name, W: 600, H: 900, D: 500, plinth: BEZ, legs: { on: false, height: 100 }, levels: [{ h: null, cols: [drzwi] }], ...o });
  const RUN = { id: 'c3', name: 'Ściana tv', roomId: 'p1', wallW: null, gap: 0, mountY: 0, H: 900, D: 500, plinth: BEZ, worktop: false, corner: null };
  await seed({ name: 'Salon', active: 0, prices: {}, runs: [RUN], items: [
    cab('S1', { ustalenia: [u('a', 'Rura za szafką S1')], note: 'notatka S1' }),
    cab('S2', { ustalenia: [u('b', 'Gniazdko za S2 — zostaw otwór')], note: 'notatka S2' })].map((c) => ({ cab: c, runId: 'c3', offset: 0 })) });
  await page.locator('[data-el="scal-otworz"]').click(); await page.waitForTimeout(300);
  await page.locator('[data-el="scalanie"]').getByRole('button', { name: 'Scal', exact: true }).click();
  const st = await zap(), c = st.items[0].cab;
  ok('jedna scalona szafka', st.items.length === 1, String(st.items.length));
  ok('ustalenia obu szafek w scalonej, w kolejności', JSON.stringify((c.ustalenia || []).map((x) => x.tekst)) === JSON.stringify(['Rura za szafką S1', 'Gniazdko za S2 — zostaw otwór']), JSON.stringify(c.ustalenia));
  ok('notatka montażowa obu szafek', c.note === 'notatka S1\n\nnotatka S2', JSON.stringify(c.note));

  console.log('== cięcie profilu uchwytu z rzazem ==');
  const ciecie = async (szt) => {
    const k = { name: 'Szuflady', W: 600, H: 720, D: 550, handleModel: { model: 'profilDocinany', blacha: 1.5, sztanga: szt },
      levels: [{ h: null, cols: [{ kind: 'drawers', w: null, drawers: [{ h: 'auto' }, { h: 'auto' }, { h: 'auto' }, { h: 'auto' }] }] }] };
    await seed({ name: 'K', active: 0, prices: {}, runs: [], items: [{ cab: k, runId: null }] });
    return page.evaluate(() => [...document.querySelectorAll('tr')].map((r) => r.innerText.replace(/\s+/g, ' ')).find((x) => /Cięcie/.test(x)) || '');
  };
  let t = await ciecie(2148);
  ok('4 × 536 na sztandze 2148 (z rzazem 2153) — 2 sztangi', /Cięcie: 536 \+ 536 \+ 536; 536 mm 2 szt/.test(t), t);
  t = await ciecie(2153);
  ok('4 × 536 na sztandze 2153 — 1 sztanga', /Cięcie: 536 \+ 536 \+ 536 \+ 536 mm 1 szt/.test(t), t);

  console.log('== duplikat bez ustaleń (Darek: „Nie kopiuj Ustaleń”) ==');
  await seed({ name: 'D', active: 0, prices: {}, runs: [RUN], items: [{ cab: cab('S1', { ustalenia: [u('a', 'Rura za szafką S1')] }), runId: 'c3', offset: 0 }] });
  await page.locator('[data-el=duplikuj]').first().click();
  let d = await zap();
  ok('oryginał zachowuje wpis, kopia bez ustaleń', d.items.length === 2 && d.items[0].cab.ustalenia?.length === 1 && !(d.items[1].cab.ustalenia || []).length,
    JSON.stringify(d.items.map((it) => it.cab.ustalenia)));

  console.log('== komunikat o notatce znika po Cofnij ==');
  await seed({ name: 'U', active: 0, prices: {}, runs: [RUN], items: [{ cab: cab('S1', { ustalenia: [u('a', 'Rura za szafką S1')] }), runId: 'c3', offset: 0 }] });
  const panel = page.locator('[data-el=ustalenia-panel]');
  await panel.locator('summary').click();
  await panel.locator('[data-el=ustalenia-montaz]').click();
  await page.waitForTimeout(800);
  const kom = () => panel.getByText('Treść jest w notatce montażowej', { exact: false }).count();
  ok('po skopiowaniu komunikat jest', (await kom()) === 1);
  await page.getByRole('button', { name: '↶ Cofnij' }).click(); await page.waitForTimeout(800);
  d = await zap();
  ok('po Cofnij notatka pusta i komunikat znika', !d.items[0].cab.note && (await kom()) === 0, JSON.stringify(d.items[0].cab.note));

  console.log('== uwaga o uchwycie bez wewnętrznego kodu frontu ==');
  await seed({ name: 'G', active: 0, prices: {}, runs: [], items: [{ cab: { name: 'Gałki', W: 600, H: 720, D: 550, handleModel: { model: 'galka30' },
    levels: [{ h: null, cols: [{ kind: 'doors', doors: 2, shelfTargets: [null] }] }] }, runId: null }] });
  const txt = await page.evaluate(() => document.body.innerText);
  const l = txt.split('\n').filter((x) => /Uchwyt „Gałka/.test(x));
  ok('opis frontu po ludzku, bez „d0-0-0”', l.length >= 1 && l.every((x) => /drzwi \d — poziom 1, kolumna 1/.test(x) && !/d\d-\d-\d/.test(x)), l.join(' || '));
  ok('gałka Ø30: prosi tylko o wysokość', l.every((x) => /uzupełnij wysokość gałki/.test(x)), l.join(' || '));
  ok('brak błędów JS', !errors.length, errors.join(' | '));
} finally { await b.close(); }
