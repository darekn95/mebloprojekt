/* Ulepszenie 3 (Darek 2026-12-16: „3 też fajne”, propozycja GPT „Przegląd kolizji z przejściem do elementu”):
   - Plan: ostrzezenie, ktore dotyczy szafki (ciag poza sciana, gniazdko w plecach, szafka poza pomieszczeniem), ma „Pokaż” —
     szafka podswietla sie na scianie (`plan-elewacja-wskazana`) i na rzucie (`plan-2d-wskazana`); „◀ / ▶” idzie po kolejnych
     (w kolko); ostrzezenie o dwoch szafkach podswietla obie; „Zapisz plan i edytuj „…”” zapisuje plan i otwiera szafke;
   - Uwagi: kolizja otwierania ma przycisk „→ „D4”” do drugiej szafki; „◀ / ▶” nad uwagami — poprzednia / nastepna szafka
     tego pomieszczenia z bledami albo ostrzezeniami. */
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

const otworz = async (P, szer = 1360) => {
  const ctx = await b.newContext({ viewport: { width: szer, height: 1000 } });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, P);
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.getByText('Zapisz do pliku').first().waitFor();
  await page.waitForTimeout(600);
  const btn = (n) => page.getByRole('button', { name: n, exact: true });
  const dlg = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
  const aktywna = async () => (await page.locator('button[title="Kliknij, aby zmienić nazwę szafki"]').first().innerText()).trim();
  return { page, ctx, errors, btn, dlg, aktywna };
};

console.log('\n== Plan: „Pokaż”, ◀ / ▶, podświetlenie na ścianie i rzucie, „Zapisz plan i edytuj” ==');
{
  const dolna = (name) => ({ name, W: 600, H: 720, D: 560, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] });
  const o = await otworz({ name: 'Uwaga do szafki', active: 1, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }],
    runs: [{ id: 'A', name: 'Ściana A', roomId: 'p1', wallW: null, gap: 0, mountY: 0, worktop: false, corner: null }],
    items: [{ offset: 0, runId: 'A', roomId: 'p1', cab: dolna('Dolna 1') }, { offset: 0, runId: 'A', roomId: 'p1', cab: dolna('Dolna 2') }] });
  const { page, dlg, btn } = o;
  ok('na starcie aktywna „Dolna 2”', (await o.aktywna()) === 'Dolna 2', await o.aktywna());
  await btn('Plan pomieszczenia').click();
  await btn('Prostokąt 4 × 3 m').click();
  await dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });
  await dlg.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption('A');
  // ciag 1200 mm od 3000 mm na scianie 4000 — wychodzi o 200, „Dolna 2” poza pomieszczeniem; gniazdko za „Dolna 1”
  await dlg.getByLabel('Odsunięcie ciągu (mm)').fill('3000');
  await btn('Przypnij do wybranej ściany').click();
  await dlg.getByLabel('Rodzaj elementu').selectOption('socket');
  await dlg.getByLabel('Oś punktu od wybranej krawędzi (mm)').fill('3300');
  await dlg.getByLabel('Oś punktu nad gotową podłogą (mm)').fill('300');
  await dlg.getByLabel('Wysunięcie ze ściany (mm)').fill('40');
  await dlg.getByLabel('Opis punktu').fill('g1');
  await btn('Dodaj element').click();
  await page.waitForTimeout(300);
  const pokaz = dlg.locator('[data-el="plan-uwaga-pokaz"]');
  ok('trzy ostrzeżenia z „Pokaż” (ciąg poza ścianą, gniazdko, szafka poza pomieszczeniem)', (await pokaz.count()) === 3, String(await pokaz.count()));
  ok('przed wyborem: licznik „Uwagi ze wskazaniem na rysunku: 3”, bez podświetlenia',
    (await dlg.locator('[data-el="plan-uwaga-licznik"]').innerText()) === 'Uwagi ze wskazaniem na rysunku: 3'
    && (await dlg.locator('[data-el="plan-elewacja-wskazana"]').count()) === 0);
  const wsk = () => dlg.locator('[data-el="plan-elewacja-wskazana"]');
  const indeksy = async (sel) => (await dlg.locator(sel).evaluateAll((els) => els.map((e) => e.getAttribute('data-indeks')))).sort().join(',');
  await dlg.locator('[data-el="plan-uwaga-nastepna"]').click();
  ok('▶ — uwaga 1 z 3: ciąg poza ścianą, na ścianie podświetlone obie szafki ciągu',
    (await dlg.locator('[data-el="plan-uwaga-licznik"]').innerText()) === 'Uwaga 1 z 3'
    && /wychodzi poza ściana 1 o 200 mm/.test(await dlg.locator('[data-wskazana="1"]').innerText())
    && (await indeksy('[data-el="plan-elewacja-wskazana"]')) === '0,1', await indeksy('[data-el="plan-elewacja-wskazana"]'));
  ok('opis wskazania podaje szafki i ścianę', /Wskazane: „Dolna 1” \(Ściana A\) — Ściana 1, „Dolna 2” \(Ściana A\) — Ściana 1/.test(await dlg.locator('[data-el="plan-uwaga-cel"]').innerText()),
    await dlg.locator('[data-el="plan-uwaga-cel"]').innerText());
  ok('jedna wskazana uwaga naraz', (await dlg.locator('[data-wskazana="1"]').count()) === 1);
  await dlg.locator('[data-el="plan-uwaga-nastepna"]').click();
  ok('▶ — uwaga 2: gniazdko w plecach „Dolna 1” — podświetlona tylko ona',
    /Gniazdko · g1/.test(await dlg.locator('[data-wskazana="1"]').innerText()) && (await indeksy('[data-el="plan-elewacja-wskazana"]')) === '0',
    await indeksy('[data-el="plan-elewacja-wskazana"]'));
  await dlg.locator('[data-el="plan-uwaga-nastepna"]').click();
  ok('▶ — uwaga 3: „Dolna 2” poza pomieszczeniem — podświetlona „Dolna 2”',
    /„Dolna 2” \(Ściana A\) wychodzi poza ściany pomieszczenia/.test(await dlg.locator('[data-wskazana="1"]').innerText()) && (await indeksy('[data-el="plan-elewacja-wskazana"]')) === '1');
  await dlg.locator('[data-el="plan-uwaga-nastepna"]').click();
  ok('▶ za ostatnią wraca do pierwszej (uwaga 1 z 3)', (await dlg.locator('[data-el="plan-uwaga-licznik"]').innerText()) === 'Uwaga 1 z 3');
  await dlg.locator('[data-el="plan-uwaga-poprzednia"]').click();
  ok('◀ z pierwszej — ostatnia (uwaga 3 z 3)', (await dlg.locator('[data-el="plan-uwaga-licznik"]').innerText()) === 'Uwaga 3 z 3');
  // „Pokaż” przy konkretnej uwadze (gniazdko)
  await dlg.locator('p', { hasText: 'Gniazdko · g1' }).locator('[data-el="plan-uwaga-pokaz"]').click();
  ok('„Pokaż” przy gniazdku — uwaga 2 z 3, aria-pressed', (await dlg.locator('[data-el="plan-uwaga-licznik"]').innerText()) === 'Uwaga 2 z 3'
    && (await dlg.locator('p', { hasText: 'Gniazdko · g1' }).locator('[data-el="plan-uwaga-pokaz"]').getAttribute('aria-pressed')) === 'true');
  // rzut z gory — to samo wskazanie
  await btn('▦ Całe pomieszczenie · rzut 2D').click();
  await page.waitForTimeout(200);
  ok('rzut 2D: podświetlona „Dolna 1” (`plan-2d-wskazana`), bez elewacji', (await indeksy('[data-el="plan-2d-wskazana"]')) === '0' && (await wsk().count()) === 0,
    await indeksy('[data-el="plan-2d-wskazana"]'));
  await dlg.locator('[data-el="plan-uwaga-nastepna"]').click();
  ok('rzut 2D: ▶ — „Dolna 2” (uwaga 3)', (await indeksy('[data-el="plan-2d-wskazana"]')) === '1');
  await dlg.locator('[data-el="plan-uwaga-ukryj"]').click();
  ok('„Ukryj wskazanie” — bez podświetlenia i bez wskazanej uwagi', (await dlg.locator('[data-el="plan-2d-wskazana"]').count()) === 0
    && (await dlg.locator('[data-wskazana="1"]').count()) === 0);
  // edycja szafki z uwagi: plan zmieniony → „Zapisz plan i edytuj „Dolna 1””
  await dlg.locator('p', { hasText: 'Gniazdko · g1' }).locator('[data-el="plan-uwaga-pokaz"]').click();
  const ed = dlg.locator('[data-el="plan-uwaga-edytuj"]');
  ok('przy wskazanej uwadze o gniazdku jeden przycisk „Zapisz plan i edytuj „Dolna 1””', (await ed.count()) === 1
    && (await ed.innerText()) === 'Zapisz plan i edytuj „Dolna 1”' && await ed.isEnabled(), await ed.allInnerTexts().then((t) => t.join(' | ')));
  await ed.click();
  await page.waitForTimeout(500);
  ok('okno planu zamknięte', (await dlg.count()) === 0);
  ok('aktywna szafka „Dolna 1”', (await o.aktywna()) === 'Dolna 1', await o.aktywna());
  await page.waitForFunction(() => { const p = JSON.parse(localStorage.getItem('szafki:projekt') || '{}'); return !!(p.rooms || []).find((r) => r.plan && (r.plan.points || []).length === 4); }, null, { timeout: 8000 }).catch(() => {});
  const zap = await page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt') || '{}'));
  const pl = (zap.rooms || []).find((r) => r.id === 'p1')?.plan;
  ok('plan zapisany (4 narożniki, gniazdko, ciąg przypięty)', !!pl && pl.points.length === 4 && pl.fixtures.some((f) => f.kind === 'socket') && pl.mounts.some((m) => m.runId === 'A'),
    JSON.stringify(pl ? { pts: pl.points.length, fx: pl.fixtures.length, m: pl.mounts.length } : null));
  // plan bez zmian: przycisk tylko zamyka okno
  await btn('Plan pomieszczenia').click();
  await dlg.locator('[data-el="plan-uwaga-nastepna"]').click();
  const ed2 = dlg.locator('[data-el="plan-uwaga-edytuj"]');
  ok('plan otwarty ponownie bez zmian — „Edytuj szafkę „Dolna 1”” / „Dolna 2”', (await ed2.allInnerTexts()).join(' | ') === 'Edytuj szafkę „Dolna 1” | Edytuj szafkę „Dolna 2”',
    (await ed2.allInnerTexts()).join(' | '));
  await ed2.nth(1).click();
  await page.waitForTimeout(400);
  ok('„Edytuj szafkę „Dolna 2”” — okno zamknięte, aktywna „Dolna 2”', (await dlg.count()) === 0 && (await o.aktywna()) === 'Dolna 2', await o.aktywna());
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

const PL = { on: true, height: 100, mode: 'under', setback: 0 };
const dol = (name, W, runId) => ({ cab: { name, W, H: 720, D: 570, plinth: PL, legs: { on: true, height: 100 },
  levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null }] }] }, runId, offset: 0 });
const RUN = (id, name, o = {}) => ({ id, name, wallW: null, gap: 0, mountY: 0, H: 720, D: 570, plinth: PL, worktop: true, corner: null, ...o });
const uwagi = (page) => page.locator('section').filter({ has: page.locator('h2', { hasText: /^Uwagi/ }) }).first();

console.log('\n== Uwagi: kolizja w rogu — „→ „D4”” przechodzi do drugiej szafki ==');
{
  const o = await otworz({ name: 'Róg', active: 2, prices: {}, runs: [RUN('c1', 'Ściana 1'), RUN('c2', 'Ściana 2', { corner: { of: 'c1', at: 'end', owner: 'of', clear: 0 } })],
    items: [dol('D1', 600, 'c1'), dol('D2', 600, 'c1'), dol('D3', 1000, 'c1'), dol('D4', 600, 'c2')] }, 1500);
  const { page } = o;
  const kol = uwagi(page).locator('li', { hasText: 'Skrzydło szafki „D3" (ciąg „Ściana 1") nie otworzy się wcale' });
  ok('kolizja D3 z D4 w Uwagach D3', (await kol.count()) === 1);
  const doD4 = kol.locator('[data-el="uwaga-do-szafki"]');
  ok('przy niej jeden przycisk „→ „D4”” (bez aktywnej D3)', (await doD4.count()) === 1 && (await doD4.innerText()).trim() === '→ „D4”' && (await doD4.getAttribute('data-indeks')) === '3',
    (await doD4.allInnerTexts()).join(' | '));
  const kol2 = uwagi(page).locator('li', { hasText: 'Skrzydło szafki „D4" (ciąg „Ściana 2") nie otworzy się do końca' });
  ok('kolizja D4 z uchwytem D2 — przyciski „→ „D4”” i „→ „D2””', (await kol2.locator('[data-el="uwaga-do-szafki"]').allInnerTexts()).map((t) => t.trim()).join(' | ') === '→ „D4” | → „D2”',
    (await kol2.locator('[data-el="uwaga-do-szafki"]').allInnerTexts()).join(' | '));
  await doD4.click();
  await page.waitForTimeout(500);
  ok('po kliknięciu aktywna „D4”', (await o.aktywna()) === 'D4', await o.aktywna());
  const kolD4 = uwagi(page).locator('li', { hasText: 'Skrzydło szafki „D3" (ciąg „Ściana 1") nie otworzy się wcale' });
  ok('w Uwagach D4 ta sama kolizja, teraz z „→ „D3””', (await kolD4.locator('[data-el="uwaga-do-szafki"]').allInnerTexts()).map((t) => t.trim()).join(' | ') === '→ „D3”',
    (await kolD4.locator('[data-el="uwaga-do-szafki"]').allInnerTexts()).join(' | '));
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

console.log('\n== Uwagi: ◀ / ▶ — poprzednia / następna szafka z uwagami ==');
{
  const zly = (x) => ({ ...x, cab: { ...x.cab, levels: [{ h: 2000, cols: [{ kind: 'doors', doors: 1, w: null }] }] } });
  const o = await otworz({ name: 'Przegląd', active: 1, prices: {}, runs: [RUN('c1', 'Ściana 1')],
    items: [zly(dol('D1', 600, 'c1')), dol('D2', 600, 'c1'), zly(dol('D3', 600, 'c1')), dol('D4', 600, 'c1')] }, 1500);
  const { page } = o;
  const nav = page.locator('[data-el="uwagi-nawigacja"]');
  const licznik = async () => (await page.locator('[data-el="uwagi-licznik"]').innerText()).trim();
  ok('D2 bez własnych uwag: pasek „Szafki z uwagami w tym pomieszczeniu: 2”', (await nav.count()) === 1 && (await licznik()) === 'Szafki z uwagami w tym pomieszczeniu: 2', await licznik().catch(() => '-'));
  await page.locator('[data-el="uwagi-nastepna"]').click(); await page.waitForTimeout(400);
  ok('▶ z D2 — następna z uwagami za nią: D3 („Szafka 2 z 2 …”)', (await o.aktywna()) === 'D3' && (await licznik()) === 'Szafka 2 z 2 z uwagami w tym pomieszczeniu', `${await o.aktywna()} · ${await licznik()}`);
  await page.locator('[data-el="uwagi-nastepna"]').click(); await page.waitForTimeout(400);
  ok('▶ z ostatniej — w kółko do D1 („Szafka 1 z 2 …”)', (await o.aktywna()) === 'D1' && (await licznik()) === 'Szafka 1 z 2 z uwagami w tym pomieszczeniu', `${await o.aktywna()} · ${await licznik()}`);
  await page.locator('[data-el="uwagi-poprzednia"]').click(); await page.waitForTimeout(400);
  ok('◀ z D1 — D3', (await o.aktywna()) === 'D3');
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

await b.close();
console.log(bledy ? `\nBLEDOW: ${bledy}` : '\nWszystko OK');
process.exit(bledy ? 1 : 0);
