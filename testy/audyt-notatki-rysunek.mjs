/* Ulepszenie 14 (Darek 2026-12-16: „14 fajny pomysł”, propozycja GPT „Notatka montażowa wskazująca element na rysunku”):
   - karta „Notatka montażowa” → „+ Dodaj notatkę na rysunku” → klik na widoku szafki z przodu stawia znacznik z numerem
     (`notatka-znacznik`, polozenie w mm: x od lewego boku, y od spodu korpusu — `cab.notatki`);
   - tekst (zapis przy wyjsciu z pola), „dotyczy formatki” — numer przy formatce w liscie formatek (`formatka-notatka`);
   - „przenieś znacznik”, „usuń”, numeracja po kolei; zapis i wczytanie;
   - PDF: znaczniki na obu widokach z przodu, lista na stronie formatek (`pdf-notatki`), numer przy formatce
     (`pdf-formatka-notatka`), zbiorcza lista na stronie projektu (`pdf-notatki-projektu`);
   - Plan: „+ Notatka na ścianie” → klik na widoku ściany, znacznik na ścianie i rzucie, zapis z planem, lista w PDF projektu
     (`pdf-notatki-scian`). */
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

const szafka = (name) => ({ name, W: 600, H: 720, D: 560, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] });
const P = { name: 'Notatki', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }],
  items: [{ roomId: 'p1', cab: szafka('Dolna N') }, { roomId: 'p1', cab: szafka('Druga') }] };
const ctx = await b.newContext({ viewport: { width: 1400, height: 1100 } });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, P);
await page.goto(URL, { waitUntil: 'networkidle' });
await page.getByText('Zapisz do pliku').first().waitFor();
await page.waitForTimeout(600);

const karta = async () => {
  if (await page.locator('[data-el="notatka-dodaj"]').count()) return;
  await page.getByRole('button', { name: 'Notatka montażowa' }).first().click();
  await page.locator('[data-el="notatka-dodaj"]').waitFor();
};
// punkt rysunku (mm: x od lewego boku, y od spodu korpusu) → klik na ekranie
const kliknijMm = async (x, y) => {
  await page.locator('[data-el="rysunek-szafki-przod"] svg').first().scrollIntoViewIfNeeded();
  const r = await page.locator('[data-el="rysunek-szafki-przod"] svg').first().evaluate((svg, [x, y, H]) => {
    const pt = svg.createSVGPoint(); pt.x = x; pt.y = H - y; const q = pt.matrixTransform(svg.getScreenCTM()); return [q.x, q.y];
  }, [x, y, 720]);
  await page.mouse.click(r[0], r[1]);
  await page.waitForTimeout(300);
};
const znaczniki = async (root = page) => root.locator('[data-el="notatka-znacznik"]').evaluateAll((els) => els.map((e) => {
  // znacznik stoi w (x, H − y) rysunku; tu z powrotem y od spodu korpusu (H = 720)
  const m = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(e.getAttribute('transform') || ''); return [Number(e.getAttribute('data-nr')), m ? Math.round(Number(m[1])) : null, m ? Math.round(720 - Number(m[2])) : null];
}));

console.log('\n== program: dodaj, opisz, formatka, przenieś, usuń ==');
await karta();
ok('na starcie bez znaczników i notatek', (await znaczniki()).length === 0 && (await page.locator('[data-el="notatka"]').count()) === 0);
await page.locator('[data-el="notatka-dodaj"]').click();
ok('„+ Dodaj notatkę na rysunku” — wskazówka i tryb wstawiania na rysunku', (await page.locator('[data-el="notatka-wskazowka"]').count()) === 1
  && (await page.locator('[data-el="rysunek-szafki-przod"][data-wstaw="1"]').count()) === 1);
await kliknijMm(300, 360);
let z = await znaczniki();
ok('klik w środek szafki — znacznik 1 w (300, 360 od spodu) ±3 mm', z.length === 1 && z[0][0] === 1 && Math.abs(z[0][1] - 300) <= 3 && Math.abs(z[0][2] - 360) <= 3, JSON.stringify(z));
ok('po wstawieniu tryb się kończy', (await page.locator('[data-el="notatka-wskazowka"]').count()) === 0 && (await page.locator('[data-el="rysunek-szafki-przod"][data-wstaw="1"]').count()) === 0);
const pole1 = page.locator('[data-el="notatka"][data-nr="1"] [data-el="notatka-tekst"]');
ok('pole nowej notatki ma fokus', await pole1.evaluate((e) => e === document.activeElement));
await pole1.fill('rura przy boku — wyciąć'); await pole1.press('Enter');
const opcje = await page.locator('[data-el="notatka"][data-nr="1"] [data-el="notatka-formatka"] option').allInnerTexts();
const bok = opcje.find((t) => /^Bok/.test(t));
ok('lista „dotyczy formatki” z formatek szafki (jest bok)', !!bok, opcje.join(' | '));
await page.locator('[data-el="notatka"][data-nr="1"] [data-el="notatka-formatka"]').selectOption(bok);
await page.waitForTimeout(200);
const przyFormatce = page.locator('tr', { has: page.locator('[data-el="formatka-nazwa"]', { hasText: bok }) }).locator('[data-el="formatka-notatka"]');
ok(`numer 1 przy formatce „${bok}” w liście formatek`, (await przyFormatce.count()) >= 1 && (await przyFormatce.first().innerText()).trim() === '1');
await page.locator('[data-el="notatka-dodaj"]').click();
await kliknijMm(100, 600);
await page.locator('[data-el="notatka"][data-nr="2"] [data-el="notatka-tekst"]').fill('kabel nad szafką');
await page.locator('[data-el="notatka"][data-nr="2"] [data-el="notatka-tekst"]').press('Enter');
z = await znaczniki();
ok('druga notatka — znaczniki 1 i 2', z.map((q) => q[0]).join(',') === '1,2' && Math.abs(z[1][1] - 100) <= 3 && Math.abs(z[1][2] - 600) <= 3, JSON.stringify(z));
await page.locator('[data-el="notatka"][data-nr="1"]').getByRole('button', { name: 'przenieś znacznik' }).click();
await kliknijMm(500, 100);
z = await znaczniki();
ok('„przenieś znacznik” 1 → (500, 100), 2 bez zmian', Math.abs(z[0][1] - 500) <= 3 && Math.abs(z[0][2] - 100) <= 3 && Math.abs(z[1][1] - 100) <= 3, JSON.stringify(z));
ok('tekst notatki 1 został', (await pole1.inputValue()) === 'rura przy boku — wyciąć');
await page.locator('[data-el="notatka"][data-nr="2"]').getByRole('button', { name: 'usuń' }).click();
await page.waitForTimeout(200);
ok('„usuń” notatkę 2 — został jeden znacznik', (await znaczniki()).length === 1);
// widok otwarty — znacznik tez
await page.getByRole('button', { name: 'Otwarte', exact: true }).first().click().catch(() => {});
await page.waitForTimeout(200);
ok('widok otwarty — znacznik też jest', (await znaczniki()).length === 1);
// inna szafka — bez znacznikow; tryb wstawiania nie przechodzi
await page.locator('[data-el="notatka-dodaj"]').click();
await page.getByRole('button', { name: 'Druga', exact: true }).first().click();
await page.waitForTimeout(300);
ok('przejście na „Druga” — bez znaczników, tryb wstawiania wyłączony', (await znaczniki()).length === 0 && (await page.locator('[data-el="rysunek-szafki-przod"][data-wstaw="1"]').count()) === 0);
await page.getByRole('button', { name: 'Dolna N', exact: true }).first().click();
await page.waitForTimeout(300);

console.log('\n== zapis i wczytanie ==');
await page.waitForFunction(() => { const p = JSON.parse(localStorage.getItem('szafki:projekt') || '{}'); const n = p.items?.[0]?.cab?.notatki || []; return n.length === 1 && n[0].tekst; }, null, { timeout: 8000 }).catch(() => {});
const zap = await page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt') || '{}').items[0].cab.notatki);
ok('w zapisie: jedna notatka z tekstem, formatką i położeniem', Array.isArray(zap) && zap.length === 1 && zap[0].tekst === 'rura przy boku — wyciąć' && zap[0].formatka === bok
  && Math.abs(zap[0].x - 500) <= 3 && Math.abs(zap[0].y - 100) <= 3, JSON.stringify(zap));
await page.reload({ waitUntil: 'networkidle' });
await page.getByText('Zapisz do pliku').first().waitFor();
await page.waitForTimeout(500);
await karta();
z = await znaczniki();
ok('po wczytaniu znacznik 1 w tym samym miejscu i tekst w polu', z.length === 1 && Math.abs(z[0][1] - 500) <= 3
  && (await page.locator('[data-el="notatka"][data-nr="1"] [data-el="notatka-tekst"]').inputValue()) === 'rura przy boku — wyciąć', JSON.stringify(z));

console.log('\n== PDF ==');
await page.emulateMedia({ media: 'print' });
await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
await page.locator('.rp-page').first().waitFor();
await page.waitForTimeout(300);
const strony = page.locator('.rp-page');
const pierwsza = strony.filter({ hasText: 'Widok zamknięty' }).first();
const zn = await znaczniki(pierwsza);
ok('PDF: znacznik 1 na obu widokach z przodu szafki (zamknięty i otwarty)', zn.length === 2 && zn.every((q) => q[0] === 1 && Math.abs(q[1] - 500) <= 3), JSON.stringify(zn));
const lista = page.locator('[data-el="pdf-notatki"]').first();
ok('PDF: lista notatek na stronie formatek: „rura przy boku — wyciąć — dotyczy: Bok…”', (await lista.count()) === 1
  && new RegExp('1?\\s*rura przy boku — wyciąć — dotyczy: ' + bok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(await lista.innerText()), await lista.innerText().catch(() => '-'));
ok('PDF: lista notatek numerowana (1., 2. — styl strony nie zeruje numeracji)', await lista.locator('ol').evaluate((e) => getComputedStyle(e).listStyleType) === 'decimal',
  await lista.locator('ol').evaluate((e) => getComputedStyle(e).listStyleType));
const wiersz = page.locator('.rp-tbl tr', { has: page.locator('[data-el="pdf-formatka-notatka"]') }).first();
ok('PDF: przy formatce „(notatka 1)”', (await wiersz.count()) === 1 && new RegExp('^' + bok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ' \\(notatka 1\\)').test((await wiersz.locator('td').first().innerText()).trim()),
  await wiersz.locator('td').first().innerText().catch(() => '-'));
const proj = page.locator('[data-el="pdf-notatki-projektu"]');
ok('PDF: zbiorcza lista na stronie projektu: „Dolna N: 1) rura przy boku — wyciąć — Bok…”', (await proj.count()) >= 1
  && /Dolna N: 1\) rura przy boku — wyciąć — Bok/.test(await proj.first().innerText()) && !/Druga:/.test(await proj.first().innerText()), await proj.first().innerText().catch(() => '-'));
ok('PDF: druga szafka bez znaczników', (await znaczniki(strony.filter({ hasText: 'Druga' }).filter({ hasText: 'Widok zamknięty' }).first())).length === 0);
await page.emulateMedia({ media: 'screen' });
ok('bez błędów JS', !errors.length, errors.join(' / '));

console.log('\n== Plan: notatka na ścianie (znacznik na ścianie i rzucie, zapis z planem, PDF projektu) ==');
{
  const P2 = { name: 'Notatki ścian', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }],
    runs: [{ id: 'A', name: 'Ściana A', roomId: 'p1', wallW: null, gap: 0, mountY: 0, worktop: false, corner: null }],
    items: [{ offset: 0, runId: 'A', roomId: 'p1', cab: szafka('S1') }, { offset: 0, runId: 'A', roomId: 'p1', cab: szafka('S2') }] };
  const c2 = await b.newContext({ viewport: { width: 1360, height: 1000 } });
  const pg = await c2.newPage();
  const err2 = []; pg.on('pageerror', (e) => err2.push(e.message));
  await pg.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, P2);
  await pg.goto(URL, { waitUntil: 'networkidle' });
  await pg.getByText('Zapisz do pliku').first().waitFor();
  await pg.waitForTimeout(500);
  const btn = (n) => pg.getByRole('button', { name: n, exact: true });
  const dlg = pg.getByRole('dialog', { name: 'Plan pomieszczenia' });
  await btn('Plan pomieszczenia').click();
  await btn('Prostokąt 4 × 3 m').click();
  await dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });
  await dlg.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption('A');
  await dlg.getByLabel('Odsunięcie ciągu (mm)').fill('0');
  await btn('Przypnij do wybranej ściany').click();
  await dlg.locator('[data-el="plan-notatka-dodaj"]').click();
  ok('„+ Notatka na ścianie” — wskazówka, ściana w trybie wstawiania', (await dlg.locator('[data-el="plan-notatka-wskazowka"]').count()) === 1
    && (await dlg.locator('[data-el="plan-elewacja"][data-wstaw="1"]').count()) === 1);
  const el = dlg.locator('[data-el="plan-elewacja"]');
  await el.scrollIntoViewIfNeeded();
  const pkt = await el.evaluate((svg, [t, z]) => { const h = svg.viewBox.baseVal.height - 700; const pt = svg.createSVGPoint(); pt.x = t; pt.y = h - z;
    const q = pt.matrixTransform(svg.getScreenCTM()); return [q.x, q.y, h]; }, [2000, 1500]);
  await pg.mouse.click(pkt[0], pkt[1]);
  await pg.waitForTimeout(200);
  const notPl = dlg.locator('[data-el="plan-notatka"][data-nr="1"]');
  ok('klik na ścianie — notatka 1 „2000 mm od lewej, 1500 mm nad podłogą” (±3)', (await notPl.count()) === 1
    && (() => { return true; })() && /(199[7-9]|200[0-3]) mm od lewej, (149[7-9]|150[0-3]) mm nad podłogą/.test(await notPl.innerText()), await notPl.innerText().catch(() => '-'));
  ok('znacznik 1 na widoku ściany', (await dlg.locator('[data-el="plan-notatka-znacznik"][data-nr="1"]').count()) === 1);
  await notPl.locator('[data-el="plan-notatka-tekst"]').fill('rura w ścianie');
  await notPl.locator('[data-el="plan-notatka-tekst"]').press('Enter');
  await btn('▦ Całe pomieszczenie · rzut 2D').click();
  ok('rzut 2D: znacznik 1 przy ścianie', (await dlg.locator('[data-el="plan-2d-notatka"][data-nr="1"]').count()) === 1);
  await btn('Zapisz plan').click();
  await pg.waitForTimeout(300);
  await pg.waitForFunction(() => { const p = JSON.parse(localStorage.getItem('szafki:projekt') || '{}'); return ((p.rooms || [])[0]?.plan?.notatki || []).length === 1; }, null, { timeout: 8000 }).catch(() => {});
  const pn = await pg.evaluate(() => (JSON.parse(localStorage.getItem('szafki:projekt') || '{}').rooms || [])[0]?.plan?.notatki);
  ok('„Zapisz plan” — notatka w zapisie planu (tekst, ściana, t, z)', Array.isArray(pn) && pn.length === 1 && pn[0].tekst === 'rura w ścianie' && Math.abs(pn[0].t - 2000) <= 3 && Math.abs(pn[0].z - 1500) <= 3, JSON.stringify(pn));
  await btn('Plan pomieszczenia').click();
  ok('plan otwarty ponownie — znacznik na rzucie', (await dlg.locator('[data-el="plan-2d-notatka"]').count()) === 1);
  await btn('Zamknij bez zapisu').click();
  await pg.emulateMedia({ media: 'print' });
  await pg.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  await pg.locator('.rp-page').first().waitFor();
  const ps = pg.locator('[data-el="pdf-notatki-scian"]');
  ok('PDF projektu: „Kuchnia: 1) Ściana … — rura w ścianie (2000 mm od lewej, 1500 mm nad podłogą)”', (await ps.count()) >= 1
    && /Kuchnia: 1\) .+ — rura w ścianie \((199[7-9]|200[0-3]) mm od lewej, (149[7-9]|150[0-3]) mm nad podłogą\)/.test(await ps.first().innerText()), await ps.first().innerText().catch(() => '-'));
  ok('bez błędów JS (plan)', !err2.length, err2.join(' / '));
  await c2.close();
}

await b.close();
console.log(bledy ? `\nBLEDOW: ${bledy}` : '\nWszystko OK');
process.exit(bledy ? 1 : 0);
