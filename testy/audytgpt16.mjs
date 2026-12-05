/* Audyt GPT N191–N196 (`AUDYT_GPT.md` na galezi gpt/audyt-2026-10-16, seria 2026-12-05):
   - N191 szybkie F5 tuz po zatwierdzeniu wymiaru — zmiana zostaje (zapis przy `pagehide`);
   - N194 dwie karty: zmiana zapisana w A nie znika po zmianie innego pola w B (B wczytuje wersje A),
     a gdy B ma czekajaca zmiane — pytanie „Wczytaj wersję z innej karty” / „Zapisz moją wersję”;
   - N195 nazwy szafek w rzucie z boku ciagu nie nachodza na siebie;
   - N196 „Dopasuj” w makiecie szczegolowej miesci oba rzuty (przod i gora) bez przewijania.
   N192 / N193 (eksport Korner) — funkcje, suita `funkcje`. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const ok = (l, c, e = '') => console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ctx = await b.newContext({ viewport: { width: 1500, height: 1300 } });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.goto(URL, { waitUntil: 'networkidle' });

const PROJ = { name: 'Stara nazwa', active: 0, prices: {}, runs: [], items: [{ cab: { name: 'S1', W: 600, H: 720, D: 560 }, runId: null, offset: 0 }] };
const seedP = async (q, p = page) => {
  await p.evaluate((x) => { localStorage.clear(); localStorage.setItem('mp-tryb', 'techniczny'); localStorage.setItem('szafki:projekt', JSON.stringify(x)); }, q);
  await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
};
const zap = (p = page) => p.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));
// pole „Szerokość” w karcie Korpus (tryb techniczny; zapis po Enter / wyjsciu z pola)
const szer = (p = page) => p.locator('section').filter({ has: p.locator('h2', { hasText: /^Korpus$/ }) }).first()
  .locator('label').filter({ hasText: /Szerokość/ }).locator('input').first();
const wpisz = async (pole, v) => { await pole.fill(String(v)); await pole.press('Enter'); await pole.blur().catch(() => {}); };

console.log('== N191: F5 zaraz po zatwierdzeniu wymiaru ==');
{
  await seedP(PROJ);
  await page.waitForTimeout(1200);   // pierwszy autozapis po wczytaniu
  await wpisz(szer(), 777);
  // od razu — bez czekania na autozapis (800 ms); `pw.mjs` kasuje czekajace zegary strony przed przeladowaniem
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1200);
  const w = (await zap()).items[0].cab.W;
  ok('po F5 szerokość 777 (nie wraca 600)', w === 777, String(w));
  ok('w polu też 777', (await szer().inputValue()) === '777');
}

console.log('== N194: dwie karty, różne pola ==');
{
  await seedP(PROJ);
  await page.waitForTimeout(1200);
  const B = await ctx.newPage();
  B.on('pageerror', (e) => errors.push('B: ' + e.message));
  await B.goto(URL, { waitUntil: 'networkidle' }); await B.waitForTimeout(1500);
  // A: nowa nazwa projektu, zapis
  const nazwa = page.locator('input[placeholder]').first();
  await nazwa.fill('Nowa nazwa'); await page.waitForTimeout(1300);
  ok('A zapisała nazwę', (await zap()).name === 'Nowa nazwa');
  await B.waitForTimeout(600);
  ok('B wczytała wersję z A (bez pytania)', (await B.locator('input[placeholder]').first().inputValue()) === 'Nowa nazwa'
    && (await B.locator('[data-el="konflikt-zapisu"]').count()) === 0);
  // B: zmiana innego pola
  await wpisz(szer(B), 700); await B.waitForTimeout(1300);
  const z = await zap();
  ok('po zmianie w B: szerokość 700 i nazwa z A zostaje', z.items[0].cab.W === 700 && z.name === 'Nowa nazwa', `${z.items[0].cab.W} / ${z.name}`);
  await page.waitForTimeout(600);
  ok('A dostała zmianę z B', (await szer().inputValue()) === '700');
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1200);
  ok('po odświeżeniu A: nazwa i szerokość', (await page.locator('input[placeholder]').first().inputValue()) === 'Nowa nazwa'
    && (await szer().inputValue()) === '700');

  console.log('== N194: zmiana w B czeka, a A zapisała — pytanie ==');
  // B: zmiana czeka na autozapis; w tym czasie A zapisuje (z boku — wpis w pamieci jak z innej karty)
  await B.waitForTimeout(1200);
  await wpisz(szer(B), 710);
  await page.evaluate(() => { const p = JSON.parse(localStorage.getItem('szafki:projekt')); p.name = 'Nazwa z A'; localStorage.setItem('szafki:projekt', JSON.stringify(p)); });
  await B.waitForTimeout(1300);
  ok('B pokazuje pytanie i nie nadpisuje', (await B.locator('[data-el="konflikt-zapisu"]').count()) === 1 && (await zap()).name === 'Nazwa z A' && (await zap()).items[0].cab.W === 700,
    JSON.stringify([(await zap()).name, (await zap()).items[0].cab.W]));
  ok('w pasku B: „niezapisane”', /niezapisane/.test(await B.locator('header').first().innerText()));
  await B.click('[data-el="konflikt-zachowaj"]'); await B.waitForTimeout(800);
  ok('„Zapisz moją wersję” — zapis z B (710, nazwa z B), pytanie znika', (await zap()).items[0].cab.W === 710 && (await zap()).name === 'Nowa nazwa'
    && (await B.locator('[data-el="konflikt-zapisu"]').count()) === 0);
  // jeszcze raz — tym razem „Wczytaj wersję z innej karty”
  await wpisz(szer(B), 720);
  await page.evaluate(() => { const p = JSON.parse(localStorage.getItem('szafki:projekt')); p.name = 'Nazwa z A 2'; localStorage.setItem('szafki:projekt', JSON.stringify(p)); });
  await B.waitForTimeout(1300);
  await B.click('[data-el="konflikt-wczytaj"]'); await B.waitForTimeout(1300);
  ok('„Wczytaj wersję z innej karty” — B ma nazwę z A i 710, zapis bez zmian', (await B.locator('input[placeholder]').first().inputValue()) === 'Nazwa z A 2'
    && (await szer(B).inputValue()) === '710' && (await zap()).name === 'Nazwa z A 2' && (await zap()).items[0].cab.W === 710);
  await B.getByRole('button', { name: /Cofnij/ }).first().click(); await B.waitForTimeout(400);
  ok('Cofnij w B wraca do zmiany z tej karty (720)', (await szer(B).inputValue()) === '720');
  await B.close();
}

console.log('== N195: nazwy szafek w rzucie ciągu z boku ==');
{
  const it = (cab) => ({ cab: { H: 720, ...cab }, runId: 'c1', offset: 0 });
  const RUN = { id: 'c1', name: 'Ściana 1', H: 720, D: 560, worktop: true };
  // ta sama wysokosc, rozna glebokosc — osobne profile, podpisy na tej samej wysokosci; kopia z tym samym profilem — jeden podpis
  await seedP({ name: 'P', active: 0, prices: {}, runs: [RUN], items: [it({ name: 'Szafka 1', W: 600, D: 560 }), it({ name: 'Szafka 1 (kopia)', W: 600, D: 560 }),
    it({ name: 'Szafka pod zlew z koszem', W: 800, D: 450 }), it({ name: 'S4', W: 400, D: 350 })] });
  const rys = page.locator('#rysunek');
  for (const t of ['Ciąg', 'Z boku']) { await rys.getByRole('button', { name: t, exact: true }).first().click(); await page.waitForTimeout(400); }
  const svg = page.locator('[data-el="ciag-z-boku"]').first();
  const pod = await svg.evaluate((s) => [...s.querySelectorAll('[data-el="podpis-z-boku"]')].map((t) => { const b = t.getBBox(); return { n: t.getAttribute('data-nazwy'), x0: b.x, x1: b.x + b.width, y0: b.y, y1: b.y + b.height }; }));
  const nach = pod.flatMap((a, i) => pod.slice(i + 1).filter((c) => a.x0 < c.x1 && c.x0 < a.x1 && a.y0 < c.y1 && c.y0 < a.y1).map((c) => `${a.n} / ${c.n}`));
  ok('trzy podpisy (szafka i kopia w jednym profilu) i żaden nie nachodzi na inny', pod.length === 3 && nach.length === 0, JSON.stringify(nach.length ? nach : pod.map((q) => q.n)));
  // podpis zaczyna sie w swoim profilu: od tylu profilu (na jego glebokosci), ponizej jego gory
  const prof = await svg.evaluate((s) => [...s.querySelectorAll('[data-el="profil-szafki"]')].map((g) => { const b = g.getBBox(); return { n: g.getAttribute('data-nazwy'), x0: b.x, x1: b.x + b.width, y0: b.y, y1: b.y + b.height }; }));
  ok('każdy podpis zaczyna się w swoim profilu', pod.every((q) => { const p = prof.find((r) => r.n === q.n); return p && q.x0 >= p.x0 - 1 && q.x0 <= p.x1 && q.y0 >= p.y0 - 1 && q.y1 <= p.y1 + 1; }),
    JSON.stringify(pod.map((q) => [q.n, Math.round(q.x0), Math.round(q.y0)])));
  // w makiecie (prosta, szczegolowa) ten sam rysunek
  for (const tryb of ['prosta', 'szczegolowa']) {
    await page.evaluate((t) => { localStorage.setItem('mp-tryb', t); localStorage.setItem('mp-mak-widok', 'bok'); }, tryb);
    await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1200);
    const s2 = page.locator('[data-el="ciag-z-boku"]').first();
    const p2 = (await s2.count()) ? await s2.evaluate((s) => [...s.querySelectorAll('[data-el="podpis-z-boku"]')].map((t) => { const b = t.getBBox(); return [b.x, b.x + b.width, b.y, b.y + b.height]; })) : [];
    const n2 = p2.some((a, i) => p2.slice(i + 1).some((c) => a[0] < c[1] && c[0] < a[1] && a[2] < c[3] && c[2] < a[3]));
    ok(`makieta ${tryb}: podpisy z boku bez nachodzenia`, p2.length >= 2 && !n2, String(p2.length));
    // podpis lezy nad profilami — klik w niego zaznacza jego szafke (jak klik w profil)
    await s2.locator('[data-el="podpis-z-boku"][data-nazwy="S4"]').click(); await page.waitForTimeout(1200);
    ok(`makieta ${tryb}: klik w podpis „S4” zaznacza S4`, (await zap()).active === 3, String((await zap()).active));
  }
  await page.evaluate(() => { localStorage.setItem('mp-tryb', 'techniczny'); localStorage.removeItem('mp-mak-widok'); });
}

console.log('== N196: „Dopasuj” w makiecie szczegółowej — przód i góra w oknie ==');
{
  const it = (n, w) => ({ cab: { name: n, W: w, H: 720, D: 560 }, runId: 'c1', offset: 0 });
  const P = { name: 'P', active: 0, prices: {}, runs: [{ id: 'c1', name: 'Ściana 1', H: 720, D: 560, worktop: true }], items: [it('S1', 600), it('S2', 800), it('S3', 400), it('S4', 600)] };
  for (const [w, h] of [[1440, 950], [1280, 720], [1024, 700]]) {
    const p = await ctx.newPage();
    await p.setViewportSize({ width: w, height: h });
    await p.goto(URL, { waitUntil: 'networkidle' });
    await p.evaluate((x) => { localStorage.clear(); localStorage.setItem('mp-tryb', 'szczegolowa'); localStorage.setItem('szafki:projekt', JSON.stringify(x)); }, P);
    await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
    await p.locator('[data-el="mak-zoom"] button', { hasText: 'Dopasuj' }).click(); await p.waitForTimeout(900);
    const m = await p.evaluate(() => { const el = document.querySelector('[data-el="mak-plotno"]');
      return { cw: el.clientWidth, ch: el.clientHeight, sw: el.scrollWidth, sh: el.scrollHeight, gora: !!el.querySelector('[data-el="mak-zgory"] svg'), svg: el.querySelectorAll('svg').length }; });
    ok(`${w} × ${h}: widok z góry i z przodu w oknie bez przewijania`, m.gora && m.svg >= 2 && m.sw <= m.cw + 2 && m.sh <= m.ch + 2, JSON.stringify(m));
    if (w === 1440) {
      // bez widoku z gory — sam przod tez w oknie; − / + dzialaja dalej
      await p.locator('[data-p="zgory"]').click(); await p.waitForTimeout(900);
      const m2 = await p.evaluate(() => { const el = document.querySelector('[data-el="mak-plotno"]'); return { cw: el.clientWidth, ch: el.clientHeight, sw: el.scrollWidth, sh: el.scrollHeight }; });
      ok('sam widok z przodu — w oknie', m2.sw <= m2.cw + 2 && m2.sh <= m2.ch + 2, JSON.stringify(m2));
      const sz0 = await p.locator('[data-el="mak-plotno"] svg').first().evaluate((s) => s.getBoundingClientRect().width);
      await p.locator('[data-el="mak-zoom"] button', { hasText: '+' }).click(); await p.waitForTimeout(600);
      const sz1 = await p.locator('[data-el="mak-plotno"] svg').first().evaluate((s) => s.getBoundingClientRect().width);
      ok('„+” po „Dopasuj” powiększa rysunek', sz1 > sz0 * 1.1, `${Math.round(sz0)} → ${Math.round(sz1)}`);
    }
    await p.close();
  }
}

ok('bez błędów strony', errors.length === 0, errors.join(' | '));
await b.close();
