/* Otwor w plecach a jego punkt w planie (AP-12, uzytkownik 2026-12-13: „Pytać”):
   - otwor dodany z planu pamieta punkt (`punkt` = id elementu planu);
   - przesuniecie punktu poza otwor → pytanie: „Przenieś otwór do punktu” / „Zostaw otwór (już wycięty)” / „Usuń otwór”;
   - usuniecie punktu → pytanie bez „Przenieś”;
   - zostawiony otwor: zolta uwaga w planie, `punktStan` w zapisie, dopisek w notatce montazowej (PDF) i w karcie „Wycięcia”;
   - starszy otwor bez `punkt`, obejmujacy punkt — tez rozpoznany przy przesunieciu. */
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

const doors = (h) => ({ h, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] });
const sprz = (h, typ, dUrz) => ({ h, cols: [{ kind: 'doors', doors: 0, w: null, shelfTargets: [null], sprzet: { typ, dUrz } }] });
const slupek = (otwory) => ({ name: 'Słupek', W: 600, H: 2100, D: 560, plinth: { on: true, height: 100, mode: 'under', setback: 0 }, slupek: true,
  levels: [doors(700), sprz(590, 'piekarnik', 450), sprz(380, 'mikrofala', 400), doors(null)], ...(otwory ? { otwory } : {}) });
const projekt = (cab) => ({ name: 'Otwór a punkt', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }],
  runs: [{ id: 'A', name: 'Ściana A', roomId: 'p1', wallW: null, gap: 0, mountY: 0, worktop: false, corner: null }],
  items: [{ offset: 0, runId: 'A', roomId: 'p1', cab }] });

const otworz = async (P) => {
  const ctx = await b.newContext({ viewport: { width: 1360, height: 1000 } });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, P);
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.getByText('Zapisz do pliku').first().waitFor();
  await page.waitForTimeout(600);
  const btn = (n) => page.getByRole('button', { name: n, exact: true });
  const dlg = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
  const zapis = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));
  return { page, ctx, errors, btn, dlg, zapis, uw: async () => (await dlg.locator('[aria-live="polite"] p').allInnerTexts()).join(' / '),
    pyt: dlg.locator('[data-el="plan-pytanie-otwor"]') };
};
const set = (o, l, v) => o.dlg.getByLabel(l).fill(String(v));
const nowyPlan = async (o) => {
  await o.btn('Plan pomieszczenia').click();
  await o.btn('Prostokąt 4 × 3 m').click();
  await o.dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });
  await o.dlg.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption('A');
  await set(o, 'Odsunięcie ciągu (mm)', 0);
  await o.btn('Przypnij do wybranej ściany').click();
};
const gniazdko = async (o, os) => {
  await o.dlg.getByLabel('Rodzaj elementu').selectOption('socket');
  await set(o, 'Oś punktu od wybranej krawędzi (mm)', os);
  await set(o, 'Oś punktu nad gotową podłogą (mm)', 1100);
  await set(o, 'Wysunięcie ze ściany (mm)', 40);
  await set(o, 'Opis punktu', 'piekarnik');
  await o.btn('Dodaj element').click();
};
const ponownie = async (o) => { await o.btn('Plan pomieszczenia').click(); await o.dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 }); };
const przesun = async (o, os) => {
  await o.dlg.getByRole('button', { name: 'Edytuj element' }).first().click();
  await set(o, 'Oś punktu od wybranej krawędzi (mm)', os);
  await o.btn('Zaktualizuj element').click();
};
const zapiszPlan = async (o, warunek) => {
  await o.btn('Zapisz plan').click();
  await o.page.waitForFunction(warunek, null, { timeout: 8000 }).catch(() => {});
  await o.page.waitForTimeout(500);
};
const otw = async (o) => (await o.zapis()).items[0].cab.otwory || [];
const notatka = async (o) => {
  // karta zwijana — klik tylko, gdy zamknieta
  if (!(await o.page.locator('[data-el="otwory-montazu"]').isVisible().catch(() => false))) await o.page.getByText('Notatka montażowa', { exact: true }).first().click();
  return o.page.locator('[data-el="otwory-montazu"]').innerText().catch(() => '');
};

console.log('\n== dodanie z planu pamięta punkt; przesunięcie → „Przenieś otwór do punktu” ==');
{
  const o = await otworz(projekt(slupek()));
  await nowyPlan(o);
  await gniazdko(o, 300);
  await o.dlg.locator('[data-el="plan-dodaj-otwor"]').click();
  await zapiszPlan(o, () => (JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.otwory || []).length === 1);
  const fid = (await o.zapis()).rooms[0].plan.fixtures[0].id;
  let L = await otw(o);
  ok('zapis: otwór 80 × 80 z punktem planu (`punkt` = id gniazdka)', L.length === 1 && L[0].punkt === fid && L[0].x === 259 && L[0].y === 959, JSON.stringify(L));
  await ponownie(o);
  await przesun(o, 320);
  ok('przesunięcie o 20 mm (280–360) wychodzi z otworu 260–340 — pytanie',
    (await o.pyt.count()) === 1, await o.uw());
  await o.dlg.locator('[data-el="plan-otwor-zostaw"]').click();
  await przesun(o, 300);
  ok('powrót do otworu — bez pytania, bez uwagi „punkt przesunięty”', (await o.pyt.count()) === 0 && !/punkt przesunięty/.test(await o.uw()), await o.uw());
  await przesun(o, 450);
  ok('punkt wyszedł z otworu — pytanie z trzema przyciskami', (await o.pyt.count()) === 1
    && /Gniazdko · piekarnik: punkt przesunięty, a był pod niego otwór w plecach — „Słupek” \(Ściana A\): 80 × 80 mm w „Plecy HDF”/.test(await o.pyt.innerText())
    && (await o.dlg.locator('[data-el="plan-otwor-przenies"], [data-el="plan-otwor-zostaw"], [data-el="plan-otwor-usun"]').count()) === 3);
  await o.dlg.locator('[data-el="plan-otwor-przenies"]').click();
  const u = await o.uw();
  ok('po „Przenieś” — bez kolizji z plecami i bez uwagi o pozostawionym otworze', (await o.pyt.count()) === 0 && !/Kolizja z plecami/.test(u) && !/punkt przesunięty/.test(u), u);
  await zapiszPlan(o, () => (JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.otwory || [])[0]?.x === 409);
  L = await otw(o);
  ok('zapis: jeden otwór, przeniesiony (x 409, y 959), ten sam punkt, bez stanu', L.length === 1 && L[0].x === 409 && L[0].y === 959 && L[0].punkt === fid && !L[0].punktStan, JSON.stringify(L));
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

console.log('\n== „Zostaw” po przesunięciu i po usunięciu: uwaga, stan w zapisie, notatka montażowa ==');
{
  const o = await otworz(projekt(slupek()));
  await nowyPlan(o);
  await gniazdko(o, 300);
  await o.dlg.locator('[data-el="plan-dodaj-otwor"]').click();
  await przesun(o, 450);
  await o.dlg.locator('[data-el="plan-otwor-zostaw"]').click();
  let u = await o.uw();
  ok('zostawiony otwór: żółta uwaga „punkt przesunięty w planie” i nowa kolizja z plecami z przyciskiem',
    /„Słupek” \(Ściana A\): otwór 80 × 80 mm w „Plecy HDF” \(gniazdko — piekarnik\) — punkt przesunięty w planie\. Otwór zostaje \(mógł być już wycięty\)/.test(u)
    && /Kolizja z plecami: potrzebny otwór — Gniazdko · piekarnik/.test(u) && (await o.dlg.locator('[data-el="plan-dodaj-otwor"]').count()) === 1, u);
  await zapiszPlan(o, () => (JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.otwory || [])[0]?.punktStan === 'przesuniety');
  let L = await otw(o);
  ok('zapis: otwór zostaje ze stanem „przesuniety”', L.length === 1 && L[0].punktStan === 'przesuniety' && L[0].x === 259, JSON.stringify(L));
  let n = await notatka(o);
  ok('notatka montażowa: „Punkt przesunięty w planie — sprawdź, czy otwór jest jeszcze potrzebny.”',
    /Plecy HDF: otwór 80 × 80 mm, 259 mm od lewej i 959 mm od dolnej krawędzi \(gniazdko — piekarnik\) — wyciąć przy montażu\. Punkt przesunięty w planie — sprawdź, czy otwór jest jeszcze potrzebny\./.test(n), n);
  await o.page.getByText('Wycięcia', { exact: true }).first().click();
  ok('karta „Wycięcia”: dopisek o przesuniętym punkcie', /Punkt przesunięty w planie/.test(await o.page.locator('[data-el="otwor-punkt-stan"]').first().innerText().catch(() => '')));
  // usuniecie punktu: pytanie bez „Przenieś”, zostaw → stan „usuniety”
  await ponownie(o);
  await o.dlg.getByRole('button', { name: 'Usuń element' }).first().click();
  ok('usunięcie punktu: pytanie bez „Przenieś”', (await o.pyt.count()) === 1 && (await o.dlg.locator('[data-el="plan-otwor-przenies"]').count()) === 0
    && /punkt usunięty/.test(await o.pyt.innerText()));
  await o.dlg.locator('[data-el="plan-otwor-zostaw"]').click();
  u = await o.uw();
  ok('uwaga: „punkt usunięty w planie”', /punkt usunięty w planie\. Otwór zostaje/.test(u), u);
  await zapiszPlan(o, () => (JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.otwory || [])[0]?.punktStan === 'usuniety');
  L = await otw(o);
  ok('zapis: stan „usuniety”', L.length === 1 && L[0].punktStan === 'usuniety', JSON.stringify(L));
  n = await notatka(o);
  ok('notatka montażowa: „Punkt usunięty w planie”', /wyciąć przy montażu\. Punkt usunięty w planie — sprawdź, czy otwór jest jeszcze potrzebny\./.test(n), n);
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

console.log('\n== usunięcie punktu → „Usuń otwór”; starszy otwór bez `punkt` ==');
{
  const o = await otworz(projekt(slupek()));
  await nowyPlan(o);
  await gniazdko(o, 300);
  await o.dlg.locator('[data-el="plan-dodaj-otwor"]').click();
  await o.dlg.getByRole('button', { name: 'Usuń element' }).first().click();
  await o.dlg.locator('[data-el="plan-otwor-usun"]').click();
  ok('„Usuń otwór” — bez pytania i bez uwagi o otworze', (await o.pyt.count()) === 0 && !/otwór 80 × 80 mm w „Plecy HDF”/.test(await o.uw()), await o.uw());
  await zapiszPlan(o, () => (JSON.parse(localStorage.getItem('szafki:projekt')).rooms?.[0]?.plan?.fixtures || []).length === 0);
  ok('zapis: bez otworów', (await otw(o)).length === 0, JSON.stringify(await otw(o)));
  await o.ctx.close();
}
{
  // starszy zapis: otwor z planu bez `punkt`
  const o = await otworz(projekt(slupek([{ id: 'g1', el: 'Plecy HDF', nr: 1, x: 259, y: 959, w: 80, h: 80, zrodlo: 'gniazdko', opis: 'gniazdko — piekarnik' }])));
  await nowyPlan(o);
  await gniazdko(o, 300);
  ok('starszy otwór obejmuje punkt — bez kolizji z plecami', !/Kolizja z plecami/.test(await o.uw()), await o.uw());
  await przesun(o, 450);
  ok('przesunięcie — starszy otwór rozpoznany, pytanie', (await o.pyt.count()) === 1 && /80 × 80 mm w „Plecy HDF”/.test(await o.pyt.innerText()));
  await o.dlg.locator('[data-el="plan-otwor-przenies"]').click();
  await zapiszPlan(o, () => (JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.otwory || [])[0]?.x === 409);
  const L = await otw(o), fid = (await o.zapis()).rooms[0].plan.fixtures[0].id;
  ok('zapis: jeden otwór przeniesiony i powiązany z punktem', L.length === 1 && L[0].x === 409 && L[0].punkt === fid, JSON.stringify(L));
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

await b.close();
console.log(bledy ? `\n${bledy} BŁĘDÓW` : '\nWszystko OK');
process.exit(bledy ? 1 : 0);
