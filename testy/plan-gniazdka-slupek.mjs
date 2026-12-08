/* Gniazdka za szafka warstwami i otwory w plecach (uzytkownik 2026-12-08):
   - slupek to nie lita bryla: plecy (HDF przybijany), tyl korpusu, sprzet w srodku na swojej wysokosci;
   - kolizja z plecami → „Kolizja z plecami: potrzebny otwór” + „Dodaj otwór w plecach” (dopiero po kliknieciu; zapis z planem);
   - otwor mieszczacy obrys gniazdka usuwa kolizje z plecami; za maly / przesuniety — kolizja zostaje;
   - gniazdko z wtyczka a tyl piekarnika / mikrofali: glebokosc z instrukcji (`dUrz`) albo z wneki (z uwaga), bez stalego luzu;
   - otwor w karcie „Wycięcia” (ta sama lista co reczne), poza plyta — blad; notatka montazowa; formatki bez zmian. */
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

const PL = { on: true, height: 100, mode: 'under', setback: 0 };
const doors = (h) => ({ h, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] });
const sprz = (h, typ, extra = {}) => ({ h, cols: [{ kind: 'doors', doors: 0, w: null, shelfTargets: [null], sprzet: { typ, ...extra } }] });
const slupek = (piek = {}, mikro = {}, otwory) => ({ name: 'Słupek', W: 600, H: 2100, D: 560, plinth: PL, slupek: true,
  levels: [doors(700), sprz(590, 'piekarnik', piek), sprz(380, 'mikrofala', mikro), doors(null)], ...(otwory ? { otwory } : {}) });
const projekt = (cab) => ({ name: 'Gniazdka', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }],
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
  return { page, ctx, errors, btn, dlg, uw: async () => (await dlg.locator('[aria-live="polite"] p').allInnerTexts()).join(' / '),
    zapis: () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt'))) };
};
// plan: prostokat, ciag A od lewej 0 na scianie 1, gniazdko (os od lewej, os nad podloga, wysuniecie)
const plan = async (o, gn) => {
  await o.btn('Plan pomieszczenia').click();
  await o.btn('Prostokąt 4 × 3 m').click();
  await o.dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });
  await o.dlg.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption('A');
  await o.dlg.getByLabel('Odsunięcie ciągu (mm)').fill('0');
  await o.btn('Przypnij do wybranej ściany').click();
  for (const g of gn) await gniazdko(o, g);
};
const gniazdko = async (o, [os, z, d, opis]) => {
  await o.dlg.getByLabel('Rodzaj elementu').selectOption('socket');
  await o.dlg.getByLabel('Oś punktu od wybranej krawędzi (mm)').fill(String(os));
  await o.dlg.getByLabel('Oś punktu nad gotową podłogą (mm)').fill(String(z));
  await o.dlg.getByLabel('Wysunięcie ze ściany (mm)').fill(String(d));
  await o.dlg.getByLabel('Opis punktu').fill(opis);
  await o.btn('Dodaj element').click();
};
// slupek: cokol 100, piekarnik od 800 (poziom 700 + 100), mikrofala od ok. 1390; tyl korpusu 3 mm od sciany (HDF za korpusem)

console.log('\n== kolizja z plecami → otwór; potem sprzęt za plecami ==');
{
  const o = await otworz(projekt(slupek()));
  const przed = await o.page.evaluate(() => [...document.querySelectorAll('section')].filter((s) => /^Formatki/.test(s.querySelector('h2')?.textContent || ''))
    .map((s) => s.innerText).join('\n'));
  await plan(o, [[300, 1100, 40, 'piekarnik']]);
  let u = await o.uw();
  ok('gniazdko 40 mm za plecami HDF — „Kolizja z plecami: potrzebny otwór”', /Kolizja z plecami: potrzebny otwór — Gniazdko · piekarnik \(40 mm od ściany\) wchodzi w plecy „Słupek” \(Ściana A\), plecy 0 mm od ściany\./.test(u), u);
  ok('przy ostrzeżeniu jest „Dodaj otwór w plecach” (nic nie dodane samo)', (await o.dlg.locator('[data-el="plan-dodaj-otwor"]').count()) === 1
    && !(await o.zapis()).items[0].cab.otwory);
  await o.dlg.locator('[data-el="plan-dodaj-otwor"]').click();
  u = await o.uw();
  ok('po dodaniu otworu — bez kolizji z plecami', !/Kolizja z plecami/.test(u), u);
  ok('dalej: piekarnik bez głębokości z instrukcji — z wnęki 550, tył 13 mm od ściany → kolizja z piekarnikiem',
    /Kolizja fizyczna: Gniazdko · piekarnik \(40 mm od ściany, z wtyczką\) wchodzi w piekarnik w „Słupek” \(Ściana A\) — tył urządzenia 13 mm od ściany\./.test(u)
    && /głębokość urządzenia \(piekarnik\) przyjęta z wnęki — 550 mm/.test(u), u);
  const zm = (await o.dlg.locator('[data-el="plan-zmiany"] li').allInnerTexts()).join(' / ');
  ok('lista zmian: otwór 80 × 80 w „Plecy HDF” — wyciąć przy montażu', /„Słupek”: otwór 80 × 80 mm w „Plecy HDF”, 259 mm od lewej i 959 mm od dołu \(gniazdko — piekarnik\) — wyciąć przy montażu/.test(zm), zm);
  await o.btn('Zapisz plan').click();
  await o.page.waitForFunction(() => (JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.otwory || []).length === 1);
  await o.page.waitForTimeout(800);
  const cab = (await o.zapis()).items[0].cab;
  ok('zapis: otwór w cab.otwory (gniazdko, element Plecy HDF)', cab.otwory[0].zrodlo === 'gniazdko' && cab.otwory[0].el === 'Plecy HDF' && cab.otwory[0].w === 80 && cab.otwory[0].h === 80,
    JSON.stringify(cab.otwory));
  const po = await o.page.evaluate(() => [...document.querySelectorAll('section')].filter((s) => /^Formatki/.test(s.querySelector('h2')?.textContent || ''))
    .map((s) => s.innerText).join('\n'));
  ok('formatki bez zmian (otwór wycina się przy montażu, nie w zamówieniu / CSV)', po === przed && przed.length > 50);
  await o.page.getByText('Notatka montażowa', { exact: true }).first().click();
  ok('notatka montażowa szafki: wymiary, położenie od krawędzi pleców, „wyciąć przy montażu”', /Plecy HDF: otwór 80 × 80 mm, 259 mm od lewej i 959 mm od dolnej krawędzi \(gniazdko — piekarnik\) — wyciąć przy montażu\./.test(
    await o.page.locator('[data-el="otwory-montazu"]').innerText()));
  // karta „Wycięcia”: ta sama lista, otwor reczny, poza plyta
  await o.page.getByText('Wycięcia', { exact: true }).first().click();
  ok('karta „Wycięcia”: „Tylny narożnik” i „Otwór w dowolnym miejscu”, otwór z planu na liście', (await o.page.locator('[data-el="wyciecia-naroznik"]').count()) === 1
    && (await o.page.locator('[data-el="otwor-wiersz"]').count()) === 1 && /Dodany z planu pomieszczenia/.test(await o.page.locator('[data-el="otwor-wiersz"]').innerText()));
  await o.page.getByRole('button', { name: '+ Otwór w dowolnym miejscu', exact: true }).click();
  // autozapis po 800 ms
  await o.page.waitForFunction(() => (JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.otwory || []).length === 2, null, { timeout: 5000 }).catch(() => {});
  ok('ręczny otwór trafia do tej samej listy', (await o.page.locator('[data-el="otwor-wiersz"]').count()) === 2 && (await o.zapis()).items[0].cab.otwory.length === 2);
  const w2 = o.page.locator('[data-el="otwor-wiersz"]').nth(1);
  await w2.locator('input[type="number"]').nth(2).fill('580');
  await w2.locator('input[type="number"]').nth(2).blur();
  await o.page.waitForTimeout(600);
  const uw = await o.page.evaluate(() => [...document.querySelectorAll('section')].find((s) => /^Uwagi/.test(s.querySelector('h2')?.textContent || ''))?.innerText || '');
  ok('otwór poza płytą — błąd', /Otwór 2 \(100 × 100 mm\) w „Plecy HDF” wychodzi poza płytę 598 × 2098 mm/.test(uw), uw.slice(0, 400));
  await o.btn('Makieta szczegółowa').click();
  await o.btn('Wycięcia i kolizje').click();
  const wspolna=o.page.locator('[data-el="makieta-karta"] [data-el="wyciecia-otwory"]');
  ok('Makieta szczegółowa widzi ten sam otwór z planu i ręczny z Technicznego',await wspolna.locator('[data-el="otwor-wiersz"]').count()===2 && /Dodany z planu pomieszczenia/.test(await wspolna.innerText()));
  await wspolna.getByRole('button',{name:'+ Otwór w dowolnym miejscu',exact:true}).click();
  await o.page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.otwory?.length===3);
  ok('otwór dodany w Makiecie szczegółowej zapisuje się na tej samej liście',await wspolna.locator('[data-el="otwor-wiersz"]').count()===3);
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

console.log('\n== głębokość urządzenia z instrukcji: mieści się / styk / kolizja; otwór za mały ==');
{
  const otw = [{ id: 'g1', el: 'Plecy HDF', nr: 1, x: 259, y: 959, w: 80, h: 80, zrodlo: 'gniazdko', opis: 'piekarnik' },
    { id: 'g2', el: 'Plecy HDF', nr: 1, x: 259, y: 1359, w: 60, h: 80, zrodlo: 'gniazdko', opis: 'mikrofala' }];
  const o = await otworz(projekt(slupek({ dUrz: 450 }, { dUrz: 400 }, otw)));
  // piekarnik: tyl 563 − 450 = 113 mm od sciany; mikrofala 163 mm
  await plan(o, [[300, 1100, 40, 'p40'], [300, 1500, 150, 'm150']]);
  let u = await o.uw();
  ok('piekarnik 450 (z instrukcji): gniazdko 40 mm mieści się, tył 113 mm', /Gniazdko · p40: za piekarnik w „Słupek” \(Ściana A\) mieści się \(tył urządzenia 113 mm od ściany\) — sprawdź dostęp i wentylację/.test(u)
    && !/przyjęta z wnęki/.test(u), u);
  ok('mikrofala: otwór 60 mm węższy niż gniazdko 80 — kolizja z plecami zostaje (za mały / przesunięty)', /Kolizja z plecami: potrzebny otwór — Gniazdko · m150 .*otwór w plecach jest za mały albo przesunięty/.test(u), u);
  // edycja: 113 (styk) i 114 (kolizja)
  const edytuj = async (i, d) => {
    await o.dlg.getByRole('button', { name: 'Edytuj element' }).nth(i).click();
    await o.dlg.getByLabel('Wysunięcie ze ściany (mm)').fill(String(d));
    await o.btn('Zaktualizuj element').click();
  };
  await edytuj(0, 113);
  u = await o.uw();
  ok('113 mm = sam styk z tyłem piekarnika — mieści się', /p40: za piekarnik .* mieści się/.test(u) && !/Kolizja fizyczna: Gniazdko · p40/.test(u), u);
  await edytuj(0, 114);
  u = await o.uw();
  ok('114 mm — kolizja z piekarnikiem', /Kolizja fizyczna: Gniazdko · p40 \(114 mm od ściany, z wtyczką\) wchodzi w piekarnik w „Słupek” \(Ściana A\) — tył urządzenia 113 mm od ściany\./.test(u), u);
  ok('kolizja fizyczna i z plecami na czerwono, uwaga o dostępie osobno', (await o.dlg.locator('[data-el="plan-kolizja-fizyczna"]').count()) === 2);
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

console.log('\n== bez pleców i przy boku słupka ==');
{
  const o = await otworz(projekt({ ...slupek({ dUrz: 450 }), back: 'none' }));
  await plan(o, [[300, 1100, 60, 'bez'], [45, 1100, 30, 'bok']]);
  const u = await o.uw();
  ok('bez pleców: gniazdko 60 mm za piekarnikiem (tył 110 mm) — mieści się, bez kolizji z plecami', /bez: za piekarnik .* mieści się \(tył urządzenia 110 mm od ściany\)/.test(u) && !/Kolizja z plecami: potrzebny otwór — Gniazdko · bez/.test(u), u);
  ok('gniazdko przy boku (oś 45 mm, 80 szer.) — kolizja z bokiem korpusu', /Kolizja fizyczna: Gniazdko · bok \(30 mm od ściany\) wchodzi w bok „Słupek”/.test(u), u);
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

await b.close();
console.log(bledy ? `\n${bledy} BLAD` : '\nWSZYSTKO OK');
