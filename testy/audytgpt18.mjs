/* Audyt GPT N200 (drugi objaw) i N201–N217 (`AUDYT_GPT.md` na galezi gpt/audyt-2026-10-16, seria 2026-12-05) — przez interfejs.
   Kazdy blok opisuje swoje zgloszenie. Zasady na funkcjach — suita `funkcje` (blok „N200b–N217”). */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const ok = (l, c, e = '') => console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ctx = await b.newContext({ viewport: { width: 1500, height: 1300 } });
await ctx.addInitScript(() => { window.__mpKartyOsobno = false; });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.goto(URL, { waitUntil: 'networkidle' });

const seed = async (q) => {
  await page.evaluate((p) => { localStorage.clear(); localStorage.setItem('szafki:projekt', JSON.stringify(p)); localStorage.setItem('mp-tryb', 'techniczny'); }, q);
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
};
const zap = async () => { await page.waitForTimeout(1200); return page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt'))); };
const przeladuj = async () => { await page.waitForTimeout(1200); await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500); };
const sekcja = (re) => page.locator('section').filter({ has: page.locator('h2', { hasText: re }) }).first();
const otworz = async (re) => { const s = sekcja(re); if ((await s.innerText()).length < 120) { await s.locator('h2').click(); await page.waitForTimeout(500); } return s; };
const pasek = () => page.locator('[data-pasek="pomieszczenia"]');
const cofnij = () => page.getByRole('button', { name: '↶ Cofnij' });
const ponow = () => page.getByRole('button', { name: 'Ponów ↷' });
const drzwi = (name, W = 600, extra = {}) => ({ name, W, H: 720, D: 560, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }], ...extra });
const dwaPokoje = () => ({ name: 'P', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }, { id: 'p2', name: 'Biuro' }],
  items: [{ cab: drzwi('K1'), roomId: 'p1' }, { cab: drzwi('B1'), roomId: 'p2' }] });

console.log('== N200 (drugi objaw): dwie dodatkowe formatki „Półka luzem” ==');
{
  await seed({ name: 'P', active: 0, prices: {}, items: [{ cab: drzwi('D', 600, { grainMatters: true,
    extraParts: [{ name: 'Półka luzem', a: 710, b: 75, qty: 1 }, { name: 'Półka luzem', a: 805, b: 80, qty: 2 }] }) }] });
  const fk = await otworz(/^Formatki/);
  const wiersz = (a) => fk.locator('tr').filter({ hasText: 'Półka luzem' }).filter({ hasText: String(a) }).first();
  await wiersz(710).locator('[data-sloje="szer"]').click(); await page.waitForTimeout(400);
  await wiersz(710).getByRole('button', { name: /przód 710/ }).click(); await page.waitForTimeout(400);
  const p = await zap();
  const c = p.items[0].cab;
  ok('„w poprzek” i przód tylko przy 710 — wyjątki pod kluczem „#dodatkowa:d1”', c.sloje['#dodatkowa:d1'] === 'szer' && (c.edgeOverrides['#dodatkowa:d1'] || {}).a1 === true
    && !c.sloje['#dodatkowa:d2'] && !c.edgeOverrides['#dodatkowa:d2'] && !c.sloje['Półka luzem'], JSON.stringify({ s: c.sloje, e: c.edgeOverrides }));
  ok('wiersz 805 bez zmian (słoje i przód)', !(await wiersz(805).locator('[data-sloje="szer"]').getAttribute('class')).includes('bg-teal-700')
    && !(await wiersz(805).getByRole('button', { name: /przód 805/ }).getAttribute('class')).includes('teal'));
  // w sekcji „Dodatkowe formatki” przod 710 tez wlaczony (oklejanie z tabeli widac)
  const dod = fk.locator('div.space-y-1\\.5').filter({ has: page.locator('input[value="710"]') }).first();
  ok('„Dodatkowe formatki”: przy 710 przód zaznaczony jak w tabeli', (await dod.getByRole('button', { name: /przód 710/ }).getAttribute('class') || '').length > 0
    && /teal|stone-800|on/.test(await dod.getByRole('button', { name: /przód 710/ }).getAttribute('class')), await dod.getByRole('button', { name: /przód 710/ }).getAttribute('class'));
}

console.log('\n== N201: obejrzenie innego pokoju nie kasuje „Ponów” ==');
{
  await seed(dwaPokoje());
  await pasek().locator('select[aria-label="Przenieś do pomieszczenia"]').selectOption('p2'); await pasek().locator('[data-el=przenies-do-pokoju-potwierdz]').click(); await page.waitForTimeout(700);
  ok('K1 przeniesiona do Biura', (await zap()).items.find((it) => it.cab.name === 'K1').roomId === 'p2');
  await cofnij().click(); await page.waitForTimeout(500);
  ok('Cofnij: K1 w Kuchni, „Ponów” aktywne', (await zap()).items.find((it) => it.cab.name === 'K1').roomId === 'p1' && await ponow().isEnabled());
  await pasek().locator('[data-pokoj="p2"] button').first().click(); await page.waitForTimeout(500);
  ok('po obejrzeniu Biura „Ponów” nadal aktywne', await ponow().isEnabled());
  await ponow().click(); await page.waitForTimeout(500);
  ok('Ponów powtarza przeniesienie', (await zap()).items.find((it) => it.cab.name === 'K1').roomId === 'p2');
  // prawdziwa zmiana zamyka galaz
  await cofnij().click(); await page.waitForTimeout(400);
  await page.locator('[data-pole="W"]').first().fill('650').catch(() => {});
  const wPole = page.locator('label', { hasText: /^Szerokość/ }).locator('input').first();
  if (await wPole.count()) { await wPole.fill('650'); await wPole.press('Tab'); }
  await page.waitForTimeout(500);
  ok('nowa zmiana (szerokość) zamyka „Ponów”', !(await ponow().isEnabled()));
}

console.log('\n== N202: Ctrl+Z w polu nazwy pomieszczenia ==');
{
  await seed(dwaPokoje());
  await pasek().locator('select[aria-label="Przenieś do pomieszczenia"]').selectOption('p2'); await pasek().locator('[data-el=przenies-do-pokoju-potwierdz]').click(); await page.waitForTimeout(700);
  await pasek().getByTitle('Zmień nazwę pomieszczenia').click(); await page.waitForTimeout(200);
  const pole = pasek().locator('input[aria-label="Nazwa pomieszczenia"]');
  await pole.fill('Gabinet QA'); await page.waitForTimeout(150);
  await pole.press('Control+z'); await page.waitForTimeout(500);
  let p = await zap();
  ok('Ctrl+Z w polu nie cofa przeniesienia (K1 w Biurze)', p.items.find((it) => it.cab.name === 'K1').roomId === 'p2', JSON.stringify(p.items.map((it) => [it.cab.name, it.roomId])));
  if (await pole.count()) { await pole.fill('Gabinet QA'); await pole.press('Enter'); }
  await page.waitForTimeout(500);
  p = await zap();
  ok('Enter nadaje nazwę Biuru, Kuchnia bez zmian', p.rooms.find((r) => r.id === 'p2').name === 'Gabinet QA' && p.rooms.find((r) => r.id === 'p1').name === 'Kuchnia', JSON.stringify(p.rooms));
  // Ctrl+Z poza polem — nadal cofa projekt
  await page.locator('body').click({ position: { x: 5, y: 5 } }).catch(() => {});
  await page.keyboard.press('Control+z'); await page.waitForTimeout(500);
  ok('Ctrl+Z poza polem cofa zmianę nazwy', (await zap()).rooms.find((r) => r.id === 'p2').name === 'Biuro');
}

// zestawienie PDF: przechwycone okno drukowania — tekst i wiersze tabel kazdej kartki
const raport = async () => {
  await page.evaluate(() => {
    window.__snap = null;
    window.print = () => {
      const rep = document.querySelector('.print-only');
      if (!rep) return;
      window.__snap = { text: rep.innerText, kartki: [...rep.querySelectorAll('.rp-page')].map((k) => ({ text: k.innerText,
        wiersze: [...k.querySelectorAll('tr')].map((tr) => [...tr.querySelectorAll('td,th')].map((td) => td.innerText.trim())) })) };
    };
  });
  await page.getByRole('button', { name: 'Zestawienie PDF', exact: true }).click(); await page.waitForTimeout(2000);
  return page.evaluate(() => window.__snap);
};

console.log('\n== N203: zbiorcza tabela PDF — dwa dekory o tej samej nazwie i kolorze ==');
{
  const m = (decor) => ({ board: { name: 'Płyta', color: '#d8c9a8', thickness: 18, decor } });
  await seed({ name: 'P', active: 0, prices: {}, items: [{ cab: drzwi('S1'), mat: m('QA Oak') }, { cab: drzwi('S2'), mat: m('QA Ash') }] });
  const snap = await raport();
  const zb = (snap.kartki || []).find((k) => /Formatki całego projektu/.test(k.text));
  const boki = zb ? zb.wiersze.filter((w) => /^Bok/.test(w[0] || '')) : [];
  ok('dwa wiersze boków: po 2 szt. z „QA Oak” (S1) i „QA Ash” (S2)', boki.length === 2 && boki.some((w) => /QA Oak/.test(w[2]) && /S1/.test(w[1]) && w[5] === '2')
    && boki.some((w) => /QA Ash/.test(w[2]) && /S2/.test(w[1]) && w[5] === '2'), JSON.stringify(boki));
  await seed({ name: 'P', active: 0, prices: {}, items: [{ cab: drzwi('S1'), mat: m('QA Oak') }, { cab: drzwi('S2'), mat: m('QA Oak') }] });
  const s2 = await raport();
  const zb2 = (s2.kartki || []).find((k) => /Formatki całego projektu/.test(k.text));
  const b2 = zb2 ? zb2.wiersze.filter((w) => /^Bok/.test(w[0] || '')) : [];
  ok('kontrola: ten sam dekor — jeden wiersz, 4 boki z obu szafek', b2.length === 1 && b2[0][5] === '4' && /S1/.test(b2[0][1]) && /S2/.test(b2[0][1]), JSON.stringify(b2));
}

console.log('\n== N204: PDF — formatki pominięte w rozkroju ==');
{
  const mala = { id: 'pwm', nazwa: 'Mała QA', kolor: '#cccccc', grubosc: 18, arkusz: { w: 600, h: 500 }, cena: 10 };
  await seed({ name: 'P', active: 0, prices: {}, plyty: [mala], items: [{ cab: { ...drzwi('S1'), H: 800 },
    mat: { board: { name: 'Mała QA', color: '#cccccc', thickness: 18, plyta: 'pwm' } } }] });
  const snap = await raport();
  const rk = (snap.kartki || []).find((k) => /Rozkrój na płycie/.test(k.text));
  ok('strona rozkroju: „Mała QA — plan niepełny”', !!rk && /Mała QA — plan niepełny/.test(rk.text), rk ? rk.text.slice(0, 300) : 'brak');
  ok('lista pominiętych: bok 800 × 560 (2 szt.) z przyczyną', !!rk && /Plan rozkroju niepełny/.test(rk.text) && /Bok 800 × 560 mm — 2 szt\./.test(rk.text),
    rk ? (rk.text.match(/Plan rozkroju niepełny[\s\S]*/) || [''])[0].slice(0, 400) : '');
  await seed({ name: 'P', active: 0, prices: {}, items: [{ cab: drzwi('S1') }] });
  const s2 = await raport();
  ok('kontrola: zwykła płyta — bez „plan niepełny”', !/plan niepełny|Plan rozkroju niepełny/.test(s2.text));
}

const korner = async () => {
  if (!(await page.locator('[data-el="korner"]').count())) { await page.locator('[data-el="korner-otworz"]').first().click(); await page.waitForTimeout(400); }
  if (!(await page.locator('[data-el="korner-csv"]').count())) { await page.locator('[data-el="korner-tekst"]').click(); await page.waitForTimeout(300); }
  return (await page.locator('[data-el="korner-csv"]').inputValue()).split(/\r?\n/).filter(Boolean).map((l) => l.split(';'));
};

console.log('\n== N207: listwa dystansowa dłuższa niż arkusz — w pliku dla Kornera odcinki ==');
{
  const pl825 = { id: 'pw825', nazwa: 'Płyta 825 QA', kolor: '#dddddd', grubosc: 18, arkusz: { w: 825, h: 800 }, cena: 10 };
  await seed({ name: 'P', active: 0, prices: {}, plyty: [pl825], korner: { 'plyta:pw825': { kod: 'QATEST825' } },
    items: [{ cab: { name: 'W1', W: 800, H: 720, D: 320, plinth: { on: false }, legs: { on: false }, hangerMode: 'listwa', dystans: 18,
      levels: [{ h: null, cols: [{ kind: 'doors', doors: 2, w: null, shelfTargets: [null] }] }] },
      mat: { board: { name: 'Płyta 825 QA', color: '#dddddd', thickness: 18, plyta: 'pw825' } } }] });
  await otworz(/^Formatki/);
  const w = await korner();
  const lis = w.filter((r) => /Listwa dystansowa/.test(r[4] || ''));
  ok('plik: listwa dystansowa jako 2 odcinki 400 × 60, bez 800 × 60', lis.length === 1 && lis[0][1] === '400' && lis[0][2] === '60' && lis[0][3] === '2'
    && !w.some((r) => /Listwa dystansowa/.test(r[4] || '') && r[1] === '800'), JSON.stringify(lis));
  const uw = page.locator('[data-el="korner-odcinki"]');
  ok('panel: uwaga „… 800 mm … nie mieści się w całości … — w pliku 2 odcinki”', (await uw.count()) === 1 && /Listwa dystansowa 800 mm .*nie mieści się w całości.*w pliku 2 odcinki/.test(await uw.innerText()),
    await uw.innerText().catch(() => 'brak'));
}

console.log('\n== N208: „Cały projekt” z własną płytą — arkusz od razu w drugiej szafce ==');
{
  const mala = { id: 'pwm', nazwa: 'Mała QA', kolor: '#cccccc', grubosc: 18, arkusz: { w: 600, h: 500 }, cena: 10 };
  const duza = { id: 'pwd', nazwa: 'Duża QA', kolor: '#bbbbbb', grubosc: 18, arkusz: { w: 2800, h: 2000 }, cena: 10 };
  await seed({ name: 'P', active: 0, prices: {}, plyty: [mala, duza], items: [{ cab: drzwi('A') }, { cab: drzwi('B') }] });
  const plyty = await otworz(/^Płyty$/);
  const wybierz = async (nazwa) => {
    await plyty.locator('[data-el="plyta-wlasna"]').filter({ hasText: nazwa }).first().locator('button').first().click(); await page.waitForTimeout(500);
    await page.locator('[data-el="kolor-dla-innych"] button').first().click(); await page.waitForTimeout(600);
  };
  const bladB = async () => page.evaluate(() => (window.__audytUwagi || null));
  await wybierz('Mała QA');
  let p = await zap();
  ok('„Cały projekt”: B z płytą „Mała QA” i jej arkuszem 600 × 500', p.items[1].mat.board.plyta === 'pwm' && JSON.stringify(p.items[1].mat.board.arkusz) === '{"w":600,"h":500}',
    JSON.stringify(p.items[1].mat.board));
  // uwagi B bez odswiezania: przejscie do B — blad boku 720 × 560 na arkuszu
  await page.locator('header').getByRole('button', { name: 'B', exact: true }).first().click().catch(() => {}); await page.waitForTimeout(500);
  const uw = async () => (await page.locator('body').innerText());
  ok('B od razu: „Bok 720 × 560 mm nie mieści się na arkuszu”', /Bok 720 × 560 mm nie mieści się na arkuszu/.test(await uw()));
  await page.locator('header').getByRole('button', { name: 'A', exact: true }).first().click().catch(() => {}); await page.waitForTimeout(400);
  await wybierz('Duża QA');
  p = await zap();
  ok('„Cały projekt” na „Duża QA”: B z arkuszem 2800 × 2000 (bez starego 600 × 500)', p.items[1].mat.board.plyta === 'pwd' && JSON.stringify(p.items[1].mat.board.arkusz) === '{"w":2800,"h":2000}',
    JSON.stringify(p.items[1].mat.board));
  await page.locator('header').getByRole('button', { name: 'B', exact: true }).first().click().catch(() => {}); await page.waitForTimeout(500);
  ok('B od razu bez błędu arkusza', !/nie mieści się na arkuszu/.test(await uw()));
}

console.log('\n== N210: „cały ciąg” w makiecie szczegółowej — własna płyta i kod Kornera zostają ==');
{
  const pq = { id: 'pwq', nazwa: 'Sonoma QA', kolor: '#d8c3a1', grubosc: 18, arkusz: { w: 2400, h: 1800 }, cena: 10 };
  const mb = (q) => ({ board: { name: q.nazwa, color: q.kolor, thickness: 18, decor: q.nazwa, plyta: q.id, arkusz: q.arkusz } });
  await seed({ name: 'P', active: 0, prices: {}, plyty: [pq], korner: { 'plyta:pwq': { kod: 'QACODE123' } },
    runs: [{ id: 'r1', name: 'Ściana A', roomId: 'p1', worktop: true, wallW: 3000 }],
    items: [{ cab: drzwi('A'), runId: 'r1', mat: mb(pq) }, { cab: drzwi('B'), runId: 'r1' }] });
  await page.evaluate(() => localStorage.setItem('mp-tryb', 'szczegolowa')); await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
  if (!(await page.locator('[data-el="mak-plyta-wiersz"]').count())) { await page.locator('[data-el="makieta"] nav [data-zakl="szafka"]').click().catch(() => {}); await page.waitForTimeout(300); }
  const btn = page.locator('[data-el="mak-plyta-ciag"][data-v="board"]');
  ok('przycisk „cały ciąg” przy płycie korpusu', (await btn.count()) === 1);
  await btn.click(); await page.waitForTimeout(600);
  const p = await zap();
  const a = p.items[0].mat.board, bb = p.items[1].mat.board;
  ok('A (źródło) bez zmian: płyta „Sonoma QA”, arkusz 2400 × 1800', a.plyta === 'pwq' && JSON.stringify(a.arkusz) === '{"w":2400,"h":1800}' && a.decor === 'Sonoma QA', JSON.stringify(a));
  ok('B dostaje tę samą płytę z arkuszem', bb.plyta === 'pwq' && JSON.stringify(bb.arkusz) === '{"w":2400,"h":1800}', JSON.stringify(bb));
  await page.evaluate(() => localStorage.setItem('mp-tryb', 'techniczny')); await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
  await otworz(/^Formatki/);
  await page.locator('[data-el="zakres-formatki"]').getByRole('button', { name: 'Projekt', exact: true }).click().catch(() => {}); await page.waitForTimeout(500);
  const w = await korner();
  ok('plik dla Kornera: obie szafki z kodem QACODE123, bez WDCWIOLAM0295', w.length > 0 && w.filter((r) => /Bok/.test(r[4])).every((r) => r[0] === 'QACODE123') && !w.some((r) => r[0] === 'WDCWIOLAM0295'),
    JSON.stringify([...new Set(w.map((r) => r[0]))]));
}

console.log('\n== N212: odhaczone ostrzeżenie tylko w swojej szafce i swoim projekcie ==');
{
  const luz = (n) => ({ name: n, W: 800, H: 720, D: 560, gaps: { edge: 2, between: 1, top: 3, bottom: 3, inset: 2, divOverlay: 7 },
    levels: [{ h: null, cols: [{ kind: 'doors', doors: 2, w: null, shelfTargets: [null] }] }] });
  await seed({ name: 'P', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }, { id: 'p2', name: 'Biuro' }],
    items: [{ cab: luz('A'), roomId: 'p1' }, { cab: luz('B'), roomId: 'p2' }] });
  const odhacz = async () => {
    const btn = page.locator(':is(li,div,p):has-text("Luz między drzwiami poniżej 2 mm") > button[title="Oznacz jako przeczytane"]').first();
    await btn.click(); await page.waitForTimeout(500);
  };
  const widoczne = async () => (await page.locator(':is(li,div,p):has-text("Luz między drzwiami poniżej 2 mm") > button[title="Oznacz jako przeczytane"]').count()) > 0;
  ok('A: ostrzeżenie o luzie widoczne, do odhaczenia', await widoczne());
  await odhacz();
  let p = await zap();
  ok('A: odhaczone — zapis przy szafce A', (p.items[0].przeczytane || []).some((t) => /Luz między drzwiami/.test(t)) && !(p.items[1].przeczytane || []).length, JSON.stringify(p.items.map((it) => it.przeczytane || [])));
  await pasek().locator('[data-pokoj="p2"] button').first().click(); await page.waitForTimeout(600);
  ok('B (Biuro): to samo ostrzeżenie nadal nieprzeczytane', await widoczne());
  // inny projekt przez zastapienie — trzecia szafka z luzem 1 mm
  await seed({ name: 'Q', active: 0, prices: {}, items: [{ cab: luz('C') }] });
  ok('inny projekt: ostrzeżenie w C nieprzeczytane', await widoczne());
}

console.log('\n== N214: wydruk A4 — wiersz wierceń nie dzieli się, kontynuacja z nazwą szafki ==');
{
  const W = [520, 883, 600, 750, 640, 800, 560, 700, 820, 580, 660, 760];
  const kol = (k) => (k % 3 === 0 ? { kind: 'drawers', w: null, drawers: [{ h: 'auto' }, { h: 'auto' }, { h: 'auto' }] }
    : { kind: 'doors', doors: k % 3 === 1 ? 2 : 1, w: null, shelfTargets: [null, null] });
  await seed({ name: 'QA druk', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia QA' }, { id: 'p2', name: 'Biuro QA' }],
    items: W.map((w, k) => ({ cab: { name: `Szafka-QA-${String(k + 1).padStart(2, '0')}`, W: w, H: 720, D: 560, plinth: { on: false }, legs: { on: false },
      levels: [{ h: null, cols: [kol(k)] }] }, roomId: k < 6 ? 'p1' : 'p2' })) });
  // aplikacja zdejmuje zestawienie zaraz po window.print — kopia zostaje w body do wydruku przez page.pdf
  await page.evaluate(() => { window.print = () => { const rep = document.querySelector('.print-only');
    if (rep) { const d = document.createElement('div'); d.id = 'kopia-druku'; d.innerHTML = rep.outerHTML; document.body.appendChild(d); } }; });
  await page.getByRole('button', { name: 'Zestawienie PDF', exact: true }).click(); await page.waitForTimeout(2500);
  await page.evaluate(() => { const r = document.getElementById('root') || document.body.firstElementChild; if (r && r.id !== 'kopia-druku') r.style.display = 'none'; });
  await page.emulateMedia({ media: 'print' });
  const fs = await import('fs'), os = await import('os'), path = await import('path'), cp = await import('child_process');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mp-a4-')), plik = path.join(dir, 'r.pdf');
  await page.pdf({ path: plik, format: 'A4', printBackground: true });
  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => { document.getElementById('kopia-druku')?.remove(); const r = document.getElementById('root') || document.body.firstElementChild; if (r) r.style.display = ''; });
  const strony = cp.execFileSync('pdftotext', ['-layout', plik, '-']).toString().split('\f').filter((t) => t.trim());
  // strony tabeli wiercen (naglowek powtarza sie na kazdej kontynuacji); „Produkty” tez maja ZK-ZAW-R0-10 — bez nich
  const zWierceniami = strony.map((t, n) => ({ n: n + 1, t })).filter((q) => /Otwory pod/.test(q.t));
  const bez = zWierceniami.filter((q) => !/Szafka-QA-\d\d/.test(q.t));
  ok(`każda strona z wierceniami (${zWierceniami.length}) ma nazwę szafki`, zWierceniami.length > 0 && !bez.length, bez.map((q) => `str. ${q.n}: ${q.t.trim().slice(0, 120)}`).join(' | '));
  /* koncowka wiersza zawieszki (zawinieta uwaga) zaraz pod naglowkiem tabeli — reszta wiersza zostala na poprzedniej stronie;
     w srodku strony ta sama linia to zwykle zawiniecie tekstu w komorce */
  const urwane = strony.map((t, n) => { const l = t.split('\n').map((x) => x.trim()).filter(Boolean);
    return { n: n + 1, l: l.filter((x, k) => /^(cm od pleców\)|od pleców\); ZK-ZAW)/.test(x) && k > 0 && /Otwory pod|Uwagi$|— wiercenia$|^Wysokości$/.test(l[k - 1])) }; })
    .filter((q) => q.l.length);
  ok('żaden wiersz zawieszki nie jest rozcięty między strony', !urwane.length, urwane.map((q) => `str. ${q.n}: ${q.l[0]}`).join(' | '));
  ok(`wydruk: ${strony.length} stron, rozdziały obu pomieszczeń`, strony.some((t) => /Kuchnia QA/.test(t)) && strony.some((t) => /Biuro QA/.test(t)));
  fs.rmSync(dir, { recursive: true, force: true });
}

console.log('\n== N215: opis pod Formatkami i Produktami według zakresu ==');
{
  await seed({ name: 'P', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia QA' }, { id: 'p2', name: 'Biuro QA' }],
    items: [{ cab: drzwi('K1'), roomId: 'p1' }, { cab: drzwi('K2'), roomId: 'p1' }, { cab: drzwi('B1'), roomId: 'p2' }] });
  await otworz(/^Formatki/);
  const opis = async (k) => (await page.locator(`[data-el="opis-zakresu-${k}"]`).first().innerText().catch(() => ''));
  await page.locator('[data-el="zakres-formatki"]').getByRole('button', { name: 'Pomieszczenie', exact: true }).click(); await page.waitForTimeout(500);
  const f1 = await opis('formatki');
  ok('„Pomieszczenie”: opis — szafki pomieszczenia „Kuchnia QA” (2), inne nie ujęte', /pomieszczenia „Kuchnia QA” \(2 szafki\) — inne pomieszczenia nie są tu ujęte/.test(f1) && !/całość naraz\./.test(f1), f1);
  await otworz(/^Produkty/);
  const p1 = await opis('produkty');
  ok('Produkty: ten sam zakres w opisie', /pomieszczenia „Kuchnia QA” \(2 szafki\)/.test(p1), p1);
  await page.locator('[data-el="zakres-formatki"]').getByRole('button', { name: 'Projekt', exact: true }).click(); await page.waitForTimeout(500);
  ok('„Projekt”: opis — wszystkie szafki projektu, całość naraz', /ze wszystkich szafek w projekcie — do zamówienia płyty na całość naraz/.test(await opis('formatki')), await opis('formatki'));
}

console.log('\n== N216: szafki w L w ciągu nie da się zduplikować (róg ma jedno ramię) ==');
{
  const PL = { on: true, height: 100, mode: 'under', setback: 0 };
  const RUN = (id, name, o = {}) => ({ id, name, wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PL, worktop: true, corner: null, ...o });
  const Lc = { name: 'L', W: 1050, H: 720, D: 560, plinth: PL, legs: { on: true, height: 100 }, corner: { on: true, arm: 500, doors: 'wsporniki' },
    levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] };
  const proj = { name: 'P', active: 1, prices: {},
    runs: [RUN('c1', 'Ściana 1'), RUN('c2', 'Ściana 2', { corner: { of: 'c1', at: 'end', owner: 'self', clear: 0 } })],
    items: [{ cab: drzwi('A1', 600, { plinth: PL, legs: { on: true, height: 100 } }), runId: 'c1' }, { cab: Lc, runId: 'c2' }, { cab: drzwi('B2', 600, { plinth: PL, legs: { on: true, height: 100 } }), runId: 'c2' }] };
  await seed(proj);
  const btn = page.locator('[data-pasek="pomieszczenia"] ~ * [data-el="duplikuj"], [data-el="duplikuj"]');
  const n = await btn.count();
  let zablok = 0, aktywne = 0;
  for (let k = 0; k < n; k++) { if (await btn.nth(k).isDisabled()) zablok++; else aktywne++; }
  ok('⧉ przy szafce w L wyłączony (z wyjaśnieniem), przy pozostałych aktywny', zablok === 1 && aktywne === n - 1
    && /Szafki w L nie kopiuje się obok/.test(await page.locator('[data-el="duplikuj"][disabled]').first().getAttribute('title')), `${zablok}/${n}`);
  const p = await zap();
  ok('projekt bez zmian (3 szafki, L z narożnikiem)', p.items.length === 3 && p.items[1].cab.corner.on === true);
}

console.log('\n== N218: zbiorcza tabela PDF — wzdłuż i w poprzek osobno, kolumna „Słoje” ==');
{
  const d = (n, sl) => ({ ...drzwi(n, 580), grainMatters: true, ...(sl ? { sloje: { 'Dno / wieniec': sl } } : {}) });
  await seed({ name: 'P', active: 0, prices: {}, items: [{ cab: d('S1') }, { cab: d('S2', 'szer') }] });
  const snap = await raport();
  const zb = (snap.kartki || []).find((k) => /Formatki całego projektu/.test(k.text));
  const naglowek = zb ? zb.wiersze.find((w) => w[0] === 'Element') || [] : [];
  const dw = zb ? zb.wiersze.filter((w) => /^Dno \/ wieniec/.test(w[0] || '')) : [];
  ok('kolumna „Słoje” w zbiorczej tabeli', naglowek.includes('Słoje'), JSON.stringify(naglowek));
  ok('dno / wieniec: dwa wiersze — S1 wzdłuż, S2 w poprzek', dw.length === 2 && dw.some((w) => /S1/.test(w[1]) && w[7] === 'wzdłuż') && dw.some((w) => /S2/.test(w[1]) && w[7] === 'w poprzek'),
    JSON.stringify(dw));
}

console.log('\n== N219: zbiorcze — podział sztuk między szafki (powtórzona nazwa, 1+3 i 2+2) ==');
{
  const dod = (q) => [{ name: 'QA zapas', a: 710, b: 75, qty: q, edges: { a1: true } }];
  const proj = (n2, q1, q2) => ({ name: 'P', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }, { id: 'p2', name: 'Biuro' }],
    items: [{ cab: { ...drzwi('Dolna A', 580), extraParts: dod(q1) }, roomId: 'p1' }, { cab: { ...drzwi(n2, 580), extraParts: dod(q2) }, roomId: 'p2' }] });
  const zapasy = async () => { await otworz(/^Formatki/);
    await page.locator('[data-el="zakres-formatki"]').getByRole('button', { name: 'Projekt', exact: true }).click(); await page.waitForTimeout(500);
    return (await korner()).filter((r) => /QA zapas/.test(r[4])); };
  await seed(proj('Dolna A', 2, 2));
  const snap = await raport();
  const zb = (snap.kartki || []).find((k) => /Formatki całego projektu|Zbiorcze/.test(k.text) && k.wiersze.some((w) => /^Dno/.test(w[0] || '')));
  const dno = zb ? zb.wiersze.find((w) => /^Dno \/ wieniec/.test(w[0] || '')) : null;
  ok('ta sama nazwa w dwóch pokojach — PDF: „Dolna A (Kuchnia) × 2, Dolna A (Biuro) × 2”', !!dno && dno[1] === 'Dolna A (Kuchnia) × 2, Dolna A (Biuro) × 2', JSON.stringify(dno));
  let w = await zapasy();
  ok('plik Kornera: Info1 z pomieszczeniami i sztukami', w.length === 1 && w[0][3] === '4' && /Dolna A \(Kuchnia\) x 2/.test(w[0].slice(16).join(' ')) && /Dolna A \(Biuro\) x 2/.test(w[0].slice(16).join(' ')),
    JSON.stringify(w.map((r) => [r[3], ...r.slice(16, 21)])));
  await seed(proj('Dolna B', 1, 3));
  const w13 = await zapasy();
  await seed(proj('Dolna B', 2, 2));
  const w22 = await zapasy();
  ok('plik Kornera: 1+3 i 2+2 różnią się (Info z ilościami)', w13.length === 1 && w22.length === 1 && w13[0].join(';') !== w22[0].join(';')
    && /Dolna A x 1, Dolna B x 3/.test(w13[0].slice(16).join(' ')) && /Dolna A x 2, Dolna B x 2/.test(w22[0].slice(16).join(' ')),
    JSON.stringify([w13.map((r) => r.slice(16, 21)), w22.map((r) => r.slice(16, 21))]));
}

console.log('\n== N220: „skopiowano” nie opisuje już innej listy po zmianie zakresu ==');
{
  await seed({ name: 'P', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }, { id: 'p2', name: 'Biuro' }],
    items: [{ cab: drzwi('K1'), roomId: 'p1' }, { cab: drzwi('K2'), roomId: 'p1' }, { cab: drzwi('B1'), roomId: 'p2' }] });
  await otworz(/^Formatki/);
  await page.locator('[data-el="zakres-formatki"]').getByRole('button', { name: 'Projekt', exact: true }).click(); await page.waitForTimeout(400);
  if (!(await page.locator('[data-el="korner"]').count())) { await page.locator('[data-el="korner-otworz"]').first().click(); await page.waitForTimeout(300); }
  await page.locator('[data-el="korner-kopiuj"]').click(); await page.waitForTimeout(600);
  const info = page.locator('[data-el="korner-info"]');
  const t1 = await info.innerText().catch(() => '');
  ok('po kopiowaniu: „skopiowano …”', /skopiowano|Ctrl\+C/.test(t1), t1);
  await page.locator('[data-el="zakres-formatki"]').getByRole('button', { name: 'Pomieszczenie', exact: true }).click(); await page.waitForTimeout(500);
  const t2 = await info.innerText().catch(() => '');
  ok('po zmianie zakresu: „Dane się zmieniły od skopiowania — skopiuj ponownie”', /Dane się zmieniły od skopiowania/.test(t2) && !/skopiowano \d/.test(t2), t2);
  await page.locator('[data-el="zakres-formatki"]').getByRole('button', { name: 'Projekt', exact: true }).click(); await page.waitForTimeout(500);
  ok('powrót do tej samej listy — znów „skopiowano”', /skopiowano|Ctrl\+C/.test(await info.innerText().catch(() => '')));
}

console.log('\n== N216: kopia szafki w L do wolnego rogu (decyzja użytkownika 2026-12-05) ==');
{
  const PL = { on: true, height: 100, mode: 'under', setback: 0 };
  const RUN = (id, name, o = {}) => ({ id, name, wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PL, worktop: true, corner: null, ...o });
  const sz = (n, W = 600, o = {}) => ({ ...drzwi(n, W, { plinth: PL, legs: { on: true, height: 100 } }), ...o });
  await seed({ name: 'P', active: 1, prices: {},
    runs: [RUN('c1', 'Ściana 1'), RUN('c2', 'Ściana 2', { corner: { of: 'c1', at: 'end', owner: 'self', clear: 0 } }), RUN('c3', 'Ściana 3', { corner: { of: 'c2', at: 'end', owner: 'self', clear: 0 } })],
    items: [{ cab: sz('A1'), runId: 'c1' }, { cab: sz('L', 1050, { corner: { on: true, arm: 500, doors: 'wsporniki' } }), runId: 'c2' }, { cab: sz('B2'), runId: 'c2' }, { cab: sz('C3'), runId: 'c3' }] });
  const btnL = page.locator('[data-el="duplikuj"][title="Kopiuj tę szafkę w L do wolnego rogu"]');
  ok('⧉ przy szafce w L aktywny („Kopiuj tę szafkę w L do wolnego rogu”)', (await btnL.count()) === 1 && await btnL.isEnabled());
  await btnL.click(); await page.waitForTimeout(400);
  const okno = page.locator('[data-okno="kopia-l"]');
  ok('okienko: „Kopiuj do: róg „Ściana 3” / „Ściana 2””', (await okno.count()) === 1 && /Kopiuj do: róg „Ściana 3” \/ „Ściana 2”/.test(await okno.innerText()), await okno.innerText().catch(() => ''));
  if (process.env.ZRZUT) await page.screenshot({ path: process.env.ZRZUT + '/n216-okno.png' });
  await okno.locator('[data-el="kopia-l-rog"]').first().click(); await page.waitForTimeout(700);
  const p = await zap();
  const k = p.items.findIndex((x) => x.cab.name === 'L (kopia)');
  ok('kopia „L (kopia)” na początku Ściany 3, z ramieniem; oryginał w Ściana 2 bez zmian', k === 3 && p.items[k].runId === 'c3' && p.items[k].cab.corner.on
    && p.items[1].cab.name === 'L' && p.items[1].runId === 'c2' && p.items[1].cab.W === 1050, JSON.stringify(p.items.map((x) => [x.cab.name, x.runId])));
  await otworz(/^Formatki/);
  await page.locator('[data-el="zakres-formatki"]').getByRole('button', { name: 'Projekt', exact: true }).click().catch(() => {}); await page.waitForTimeout(500);
  const w = await korner();
  const drzwiL = w.filter((r) => /^Drzwi nakładane$/.test(r[4]) && /(^|, )L x 1, L \(kopia\) x 1|^L x 1|L \(kopia\)/.test(r[16] || '') && /L \(kopia\)/.test(r[16] || ''));
  const frontR = w.filter((r) => /^Front ramienia$/.test(r[4]));
  ok('plik Kornera: drzwi 714 × 425 — L i kopia; front ramienia 418 × 714 — oba narożniki (2 szt.)',
    drzwiL.some((r) => `${r[1]}x${r[2]}` === '714x425' || `${r[1]}x${r[2]}` === '425x714') && frontR.length === 1 && frontR[0][3] === '2'
      && /Narożnik - L x 1/.test(frontR[0].slice(16).join(' ')) && /Narożnik - L \(kopia\) x 1/.test(frontR[0].slice(16).join(' ')),
    JSON.stringify([drzwiL.map((r) => [r[1], r[2], r[3], r[16]]), frontR.map((r) => [r[1], r[2], r[3], r[16]])]));
  ok('po kopii ⧉ przy L znów wyłączony (wolnego rogu brak)', (await page.locator('[data-el="duplikuj"][disabled]').count()) === 2);
}

console.log('\n== N217: wejście do pustego pomieszczenia nie dodaje szafki ==');
{
  await seed(dwaPokoje());
  await pasek().locator('select[aria-label="Przenieś do pomieszczenia"]').selectOption('p2'); await pasek().locator('[data-el=przenies-do-pokoju-potwierdz]').click(); await page.waitForTimeout(700);
  let p = await zap();
  ok('Kuchnia pusta, 2 szafki w projekcie', p.items.length === 2 && p.items.every((it) => it.roomId === 'p2'), JSON.stringify(p.items.map((it) => [it.cab.name, it.roomId])));
  await pasek().locator('[data-pokoj="p1"] button').first().click(); await page.waitForTimeout(500);
  const okno = page.locator('[data-okno="pusty-pokoj"]');
  ok('klik w Kuchnię — okienko „„Kuchnia” jest puste”', (await okno.count()) === 1 && /„Kuchnia” jest puste/.test(await okno.innerText()));
  p = await zap();
  ok('bez dodanej szafki (2 w projekcie)', p.items.length === 2, String(p.items.length));
  await okno.locator('[data-el="pusty-anuluj"]').click(); await page.waitForTimeout(300);
  await przeladuj();
  ok('po odświeżeniu nadal 2 szafki', (await zap()).items.length === 2);
  await pasek().locator('[data-pokoj="p1"] button').first().click(); await page.waitForTimeout(400);
  await page.locator('[data-el="pusty-dodaj"]').click(); await page.waitForTimeout(600);
  p = await zap();
  ok('„+ Dodaj szafkę” — nowa szafka w Kuchni, aktywna', p.items.length === 3 && p.items[p.active].roomId === 'p1', JSON.stringify(p.items.map((it) => [it.cab.name, it.roomId])));
  await cofnij().click(); await page.waitForTimeout(400);
  ok('Cofnij zdejmuje dodaną szafkę', (await zap()).items.length === 2);
  await pasek().locator('[data-pokoj="p1"] button').first().click(); await page.waitForTimeout(400);
  await page.locator('[data-el="pusty-usun"]').click(); await page.waitForTimeout(600);
  p = await zap();
  ok('„Usuń to pomieszczenie” — zostaje samo Biuro z 2 szafkami', p.rooms.length === 1 && p.rooms[0].id === 'p2' && p.items.length === 2, JSON.stringify(p.rooms));
}

ok('bez błędów strony', !errors.length, errors.join(' / '));
await b.close();
