/* Audyt GPT N271–N331 (partie 1–3, `AUDYT_GPT.md` na gałęzi gpt/audyt-2026-10-16) — przez interfejs: wydruk z Ctrl+P (N327),
   PDF samej zmywarki z tabelą formatek (N325) i kolumną „Arkuszy do kupienia” (N278), panel „Wszystkie opcje” z klawiatury
   (N328), przyciski przełączników z `aria-pressed` (N316), błędny plik projektu (N275), wycięcie blatu poza formatką na
   rozkroju (N326), formatka dopisana ręcznie bez przycisku 3D (N281). Zasady — suita `funkcje` (blok „N274–N331”). */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const ok = (l, c, e = '') => console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ctx = await b.newContext({ viewport: { width: 1500, height: 1200 } });
await ctx.addInitScript(() => { window.__mpKartyOsobno = false; });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.goto(URL, { waitUntil: 'networkidle' });

const seed = async (q, tryb = 'techniczny') => {
  await page.evaluate(([p, t]) => { localStorage.clear(); localStorage.setItem('szafki:projekt', JSON.stringify(p)); localStorage.setItem('mp-tryb', t); localStorage.setItem('mp:zakresZam', 'projekt'); }, [q, tryb]);
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1200);
};
const zap = async () => { await page.waitForTimeout(1200); return page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt'))); };
const PL = { on: true, height: 100, mode: 'under', setback: 0 };
const RUN = { id: 'c1', name: 'Ściana A', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PL, worktop: true, corner: null };
const sz = (name, W, o = {}) => ({ cab: { name, W, H: 720, D: 560, plinth: PL, joints: { topL: 'none', topR: 'none' },
  levels: [{ h: null, cols: [{ kind: 'doors', doors: W > 500 ? 2 : 1, w: null, shelfTargets: [null] }] }], ...o }, runId: 'c1', offset: 0 });
const proj = (items, o = {}) => ({ name: 'P', active: 0, prices: {}, runs: [RUN], items, ...o });
const druk = (co) => page.evaluate((e) => window.dispatchEvent(new Event(e)), co);

console.log('== N327: Ctrl+P (beforeprint) drukuje zestawienie, nie sam edytor ==');
{
  await seed(proj([sz('A', 600), sz('B', 600)]));
  ok('przed drukiem: zestawienia nie ma w stronie', (await page.locator('.print-only').count()) === 0);
  await druk('beforeprint');
  const n = await page.locator('.print-only').count();
  ok('„beforeprint”: zestawienie wstawione od razu (to, co bierze przeglądarka)', n === 1, String(n));
  ok('… z kartkami szafek (rp-page)', (await page.locator('.print-only .rp-page').count()) >= 2);
  await druk('afterprint'); await page.waitForTimeout(300);
  ok('„afterprint”: zestawienie zdjęte', (await page.locator('.print-only').count()) === 0);
}

console.log('\n== N325 / N278: PDF projektu z samą zmywarką — tabela formatek z frontem ==');
{
  await seed(proj([sz('A', 600)]));
  await page.locator('[data-el="z-szablonu"]').first().selectOption('zmywarka'); await page.waitForTimeout(1000);
  const p = await zap();
  const zm = p.items.find((x) => x.cab && x.cab.sprzetCiagu && x.cab.sprzetCiagu.typ === 'zmywarka');
  ok('kontrola: zmywarka dodana z szablonu', !!zm);
  if (zm) {
    await seed({ ...p, active: 0, items: [{ ...zm, offset: 0 }] });
    await druk('beforeprint'); await page.waitForTimeout(300);
    const tabele = await page.locator('.print-only table').allInnerTexts();
    ok('tabela formatek w PDF zawiera „Front zmywarki” (dotąd tylko rozkrój)', tabele.some((t) => /Front zmywarki/.test(t)), String(tabele.length));
    const ark = await page.locator('.print-only [data-el="pdf-arkuszy"]').allInnerTexts();
    ok('N278: tabela rozkroju ma kolumnę „Arkuszy do kupienia” z liczbą', ark.length >= 1 && ark.every((t) => /^\d+/.test(t.trim())), JSON.stringify(ark));
    await druk('afterprint');
  }
}

console.log('\n== N328: „Wszystkie opcje” w makiecie — Esc zamyka, Tab zostaje w panelu ==');
{
  await seed(proj([sz('A', 600), sz('B', 600)]), 'szczegolowa');
  await page.locator('[data-el="mak-pelne-otworz"]').click(); await page.waitForTimeout(500);
  ok('panel otwarty, fokus na „Zamknij”', (await page.locator('[data-el="mak-pelne-zamknij"]').count()) === 1
    && (await page.evaluate(() => document.activeElement && document.activeElement.dataset.el)) === 'mak-pelne-zamknij');
  const poza = [];
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('Tab');
    const w = await page.evaluate(() => { const a = document.activeElement; return !a || a === document.body || a.dataset.el === 'mak-pelne-zamknij' || !!a.closest('main[data-szuflada]'); });
    if (!w) poza.push(i);
  }
  ok('40 × Tab: fokus cały czas w panelu (nie przechodzi do „Kopiuj obok” pod spodem)', poza.length === 0, JSON.stringify(poza));
  await page.keyboard.press('Shift+Tab');
  ok('Shift+Tab też w panelu', await page.evaluate(() => { const a = document.activeElement; return a.dataset.el === 'mak-pelne-zamknij' || !!a.closest('main[data-szuflada]'); }));
  const przed = (await zap()).items.length;
  await page.keyboard.press('Escape'); await page.waitForTimeout(400);
  ok('Esc zamyka panel', (await page.locator('[data-el="mak-pelne-zamknij"]').count()) === 0);
  ok('… i nic nie dopisał (2 szafki)', przed === 2 && (await zap()).items.length === 2);
}

console.log('\n== N316: przełączniki z `aria-pressed` ==');
{
  await seed(proj([sz('A', 600)]));
  const n = await page.locator('[role="group"] button[aria-pressed="true"]').count();
  ok('przełączniki (Seg): wybrana opcja ma aria-pressed="true"', n >= 1, String(n));
}

console.log('\n== N275: plik bez opisu szafek — błąd, projekt bez zmian ==');
{
  await seed(proj([sz('A', 600), sz('B', 600)]));
  await page.locator('[data-el="wczytaj-plik"] input').setInputFiles({ name: 'zly.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ name: 'Zły', items: [{}] })) });
  await page.waitForTimeout(600);
  const t = await page.locator('header').first().innerText();
  ok('komunikat „nieprawidłowy plik projektu — żadna pozycja nie ma opisu szafki”', /nieprawidłowy plik projektu — żadna pozycja nie ma opisu szafki/.test(t), t.replace(/\s+/g, ' ').slice(0, 200));
  const p = await zap();
  ok('projekt bez zmian (A, B), bez pytania o zastąpienie', p.items.map((x) => x.cab.name).join() === 'A,B' && !(await page.getByText('Zastąp', { exact: false }).count()));
}

console.log('\n== N326: wycięcie płyty za głębokie — na rozkroju wystaje poza formatkę (czerwone) ==');
{
  const P = proj([sz('A', 400), sz('Płyta', 600, { blatWyciecia: [{ typ: 'plyta', odPrzodu: 140 }] }), sz('B', 600)]);
  await seed(P);
  await page.waitForFunction(() => window.__audytRozkroj && window.__audytRozkroj.aktualny, null, { timeout: 30000 });
  await page.waitForTimeout(300);
  const poza = await page.locator('#rozkroj [data-poza="1"]').count();
  ok('otwór „data-poza” na rysunku arkusza blatu', poza === 1, String(poza));
  const p = await zap();
  ok('model bez zmian — odPrzodu 140 (nic nie przesunięte po cichu)', p.items[1].cab.blatWyciecia[0].odPrzodu === 140);
  await seed(proj([sz('A', 400), sz('Płyta', 600, { blatWyciecia: [{ typ: 'plyta', odPrzodu: 60 }] }), sz('B', 600)]));
  await page.waitForFunction(() => window.__audytRozkroj && window.__audytRozkroj.aktualny, null, { timeout: 30000 });
  ok('kontrola: wycięcie 60 od przodu — bez czerwonego', (await page.locator('#rozkroj [data-poza="1"]').count()) === 0);
}

console.log('\n== N281: formatka dopisana ręcznie — bez przycisku pokazania na rysunku ==');
{
  await seed(proj([sz('A', 600, { extraParts: [{ id: 'd1', name: 'Listwa luzem', a: 500, b: 80, qty: 1, matKey: 'board', edges: {} }] })]));
  const n = await page.locator('[data-el="formatka-nazwa-reczna"]').filter({ hasText: 'Listwa luzem' }).count();
  ok('„Listwa luzem” jako zwykły tekst (data-el formatka-nazwa-reczna)', n >= 1, String(n));
}

ok('bez błędów strony', errors.length === 0, errors.join(' | '));
await b.close();
