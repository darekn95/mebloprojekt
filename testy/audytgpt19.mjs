/* Audyt GPT N221–N228 (`AUDYT_GPT.md` na galezi gpt/audyt-2026-10-16, seria po N220) — przez interfejs: makieta
   szczegolowa (wybrany ciag, wysokosc sciany z blatem, rzut z gory z wolnostojacymi, rzut z boku dwoch ciagow) i przycisk
   „Usuń wzmocnienie” przy powtorzonym wzmocnieniu. Zasady na funkcjach — suita `funkcje` (bloki N222, N225–N228). */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const ok = (l, c, e = '') => console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ctx = await b.newContext({ viewport: { width: 1500, height: 1300 } });
await ctx.addInitScript(() => { window.__mpKartyOsobno = false; });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.goto(URL, { waitUntil: 'networkidle' });

const seed = async (q, tryb = 'szczegolowa', widok = 'przod') => {
  await page.evaluate(([p, t, w]) => { localStorage.clear(); localStorage.setItem('szafki:projekt', JSON.stringify(p)); localStorage.setItem('mp-tryb', t); localStorage.setItem('mp-mak-widok', w); }, [q, tryb, widok]);
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
};
const zap = async () => { await page.waitForTimeout(1200); return page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt'))); };
const ciag = async (v) => { await page.locator('[data-el="mak-ciag"] button').first().click(); await page.locator(`[data-el="mak-ciag"] [data-v="${v}"]`).click(); await page.waitForTimeout(500); };
const RUN = (id, name, o = {}) => ({ id, name, roomId: 'p1', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: { on: false }, worktop: false, corner: null, ...o });
const sz = (name, W = 600, o = {}) => ({ name, W, H: 720, D: 560, plinth: { on: false }, legs: { on: true, height: 100 },
  levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }], ...o });
const proj = (runs, items, active = 0) => ({ name: 'P', active, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }], runs, items });

console.log('== N221: wybrany w menu ciąg B — nagłówek i „+” zmieniają B, nie A ==');
{
  await seed(proj([RUN('A', 'Ściana A', { wallW: 2400 }), RUN('B', 'Ściana B', { wallW: 3200 })],
    [{ cab: sz('A1'), runId: 'A' }, { cab: sz('B1'), runId: 'B' }], 0));
  await ciag('B');
  const h2 = await page.locator('[data-el="mak-naglowek"] h2').first().innerText();
  ok('nagłówek: „Ściana B”', /Ściana B/.test(h2), h2);
  ok('pole ściany pokazuje 3200', (await page.locator('[data-el="mak-sciana"]').inputValue()) === '3200');
  await page.locator('[data-el="mak-sciana-plus"]').click(); await page.waitForTimeout(400);
  const p = await zap();
  const w = Object.fromEntries(p.runs.map((r) => [r.id, r.wallW]));
  ok('„+”: B = 3300, A bez zmian (2400)', w.B === 3300 && w.A === 2400, JSON.stringify(w));
  await ciag('aktywny');
  ok('„Ciąg zaznaczonej szafki” — znów A', /Ściana A/.test(await page.locator('[data-el="mak-naglowek"] h2').first().innerText()));
}

console.log('\n== N222: ściana niższa niż szafki z blatem (720 + 100 + 38 = 858) ==');
{
  await seed(proj([RUN('A', 'Ściana A', { worktop: true, ceiling: 840 })], [{ cab: sz('A1'), runId: 'A' }]));
  const alarm = page.locator('[data-el="mak-sciana-niska"]');
  ok('ściana 840: ostrzeżenie „z blatem (858 mm)”', (await alarm.count()) === 1 && /z blatem \(858 mm\)/.test(await alarm.innerText()), (await alarm.count()) ? await alarm.innerText() : '(brak)');
  await page.locator('[data-el="mak-sciana-wyrownaj"]').click(); await page.waitForTimeout(400);
  const p = await zap();
  ok('„wyrównaj do szafek” — ściana 858, ostrzeżenie znika', p.runs[0].ceiling === 858 && !(await alarm.count()), String(p.runs[0].ceiling));
}

console.log('\n== N223: „Wszystkie ciągi i szafki wolnostojące” z góry — z wolnostojącą ==');
{
  const P = proj([RUN('A', 'Ściana A'), RUN('B', 'Ściana B')],
    [{ cab: sz('A1'), runId: 'A' }, { cab: sz('B1'), runId: 'B' }, { cab: sz('Komoda', 900, { legs: { on: false } }), runId: null, roomId: 'p1' }], 0);
  await seed(P, 'szczegolowa', 'gora');
  await ciag('wszystkie');
  const gora = page.locator('[data-el="mak-widok-inny"][data-widok="gora"]');
  const wolne = await gora.locator('[data-el="mak-wolnostojace-gora"] [data-el="makieta-szafka"]').evaluateAll((els) => els.map((e) => e.dataset.idx));
  ok('z góry: szafka wolnostojąca (idx 2) pod rzutem ciągów', JSON.stringify(wolne) === '["2"]', JSON.stringify(wolne));
  ok('z góry: rzut ciągów dalej jest', (await gora.locator('[data-el="mak-zgory"]').count()) === 1);
  await gora.locator('[data-el="mak-wolnostojace-gora"] [data-el="makieta-szafka"]').first().click(); await page.waitForTimeout(400);
  ok('klik w nią z góry zaznacza Komodę', (await zap()).active === 2);
  ok('z góry: podpis „Komoda” na rzucie', (await gora.locator('[data-el="nazwa-z-gory"]').allTextContents()).includes('Komoda'));
  // z przodu — Komoda w skali ciagow, nie na cala szerokosc okna (wczesniej kilka razy wieksza niz szafki 600 obok)
  await seed(P, 'szczegolowa', 'przod');
  await ciag('wszystkie');
  const skale = await page.evaluate(() => {
    const s = (el) => el && el.getBoundingClientRect().width / el.viewBox.baseVal.width;
    return { ciag: s(document.querySelector('[data-el="ciag-z-przodu"]')), wolne: s(document.querySelector('[data-el="mak-wolnostojace-przod"] [data-el="makieta-wolnostojace"]')) };
  });
  ok('z przodu: Komoda w tej samej skali co ciągi', skale.ciag > 0 && skale.wolne > 0 && Math.abs(skale.wolne / skale.ciag - 1) < 0.02, JSON.stringify(skale));
  // z boku — wprost, ze jej tu nie ma
  await seed(P, 'szczegolowa', 'bok');
  await ciag('wszystkie');
  ok('z boku: informacja „Szafki wolnostojące (1) nie są na tym rysunku”', (await page.locator('[data-el="mak-wolne-poza-widokiem"]').count()) === 1
    && /Szafki wolnostojące \(1\)/.test(await page.locator('[data-el="mak-wolne-poza-widokiem"]').innerText()));
  // sam ciag (bez wolnostojacych) — bez dodatkow
  await seed(P, 'szczegolowa', 'gora');
  ok('„Ciąg zaznaczonej szafki” z góry — bez wolnostojących', !(await page.locator('[data-el="mak-wolnostojace-gora"]').count()));
  // tylko wolnostojace (bez ciagow): z gory wszystkie, nie sama zaznaczona
  await seed(proj([], [{ cab: sz('W1'), runId: null, roomId: 'p1' }, { cab: sz('W2', 500), runId: null, roomId: 'p1' }], 0), 'szczegolowa', 'gora');
  const w2 = await page.locator('[data-el="mak-wolnostojace-gora"] [data-el="makieta-szafka"]').count();
  ok('pokój bez ciągów: z góry obie wolnostojące', w2 === 2, String(w2));
}

console.log('\n== N224: dwa podobne ciągi z boku — wymiar bez „-Infinity” ==');
{
  await seed(proj([RUN('A', 'Ściana A'), RUN('B', 'Ściana B')], [{ cab: sz('A1', 640), runId: 'A' }, { cab: sz('B1', 770), runId: 'B' }], 0), 'szczegolowa', 'bok');
  await ciag('wszystkie');
  const wym = page.locator('[data-el="wymiary-ciagu-z-boku"]').first();
  const t = (await wym.count()) ? await wym.textContent() : '';
  ok('dwa wymiary „z frontem 583”, bez Infinity / NaN', !/Infinity|NaN/.test(t) && (t.match(/z frontem 583/g) || []).length === 2, t);
}

console.log('\n== N227: „Usuń wzmocnienie 2” przy dwóch wzmocnieniach w jednym miejscu ==');
{
  const rail = { orient: 'front', pos: 'top', fromBack: false, h: 100 };
  await seed(proj([], [{ cab: { name: 'W', W: 600, H: 720, D: 560, noTop: true, levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [], rails: [rail, { ...rail }] }] }] }, runId: null, roomId: 'p1' }]), 'techniczny');
  const btn = page.getByRole('button', { name: 'Usuń wzmocnienie 2' }).first();
  ok('przycisk „Usuń wzmocnienie 2” w uwagach', (await btn.count()) === 1);
  if (await btn.count()) { await btn.click(); await page.waitForTimeout(500); }
  const p = await zap();
  ok('po kliknięciu jedno wzmocnienie', (p.items[0].cab.levels[0].cols[0].rails || []).length === 1, JSON.stringify(p.items[0].cab.levels[0].cols[0].rails));
}

ok('bez błędów strony', errors.length === 0, errors.join(' | '));
await b.close();
