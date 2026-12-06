/* Audyt GPT N241–N270 (`AUDYT_GPT.md` na galezi gpt/audyt-2026-10-16, seria po N240) — przez interfejs.
   Kazdy blok opisuje swoje zgloszenie. Zasady na funkcjach — suita `funkcje` (bloki N246–N264). */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const ok = (l, c, e = '') => console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ctx = await b.newContext({ viewport: { width: 1500, height: 1300 } });
await ctx.addInitScript(() => { window.__mpKartyOsobno = false; });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.goto(URL, { waitUntil: 'networkidle' });

const seed = async (q, tryb = 'techniczny', widok = 'przod', przel = null) => {
  await page.evaluate(([p, t, w, pr]) => { localStorage.clear(); localStorage.setItem('szafki:projekt', JSON.stringify(p)); localStorage.setItem('mp-tryb', t);
    localStorage.setItem('mp-mak-widok', w); localStorage.setItem('mp-mak-zoom', JSON.stringify({ pow: false, z: 1 })); if (pr) localStorage.setItem('mp-mak-przel', JSON.stringify(pr)); }, [q, tryb, widok, przel]);
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
};
const zap = async () => { await page.waitForTimeout(1200); return page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt'))); };
const RUN = (id, name, o = {}) => ({ id, name, roomId: 'p1', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: { on: false }, worktop: false, corner: null, ...o });
const sz = (name, W = 640, o = {}) => ({ name, W, H: 720, D: 560, plinth: { on: false }, legs: { on: true, height: 100 },
  levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }], ...o });
const proj = (runs, items, active = 0) => ({ name: 'P', active, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }], runs, items });
const wolna = (cab) => proj([], [{ cab, runId: null, roomId: 'p1' }]);
const inny = (w) => page.locator(`[data-el="mak-widok-inny"][data-widok="${w}"]`);

console.log('== N241: „Wymiary: żadne” — bez wymiarów z góry i z boku ==');
{
  const P = proj([RUN('A', 'Ściana A', { worktop: true })], [{ cab: sz('A1'), runId: 'A' }]);
  const tekstyWym = async (w) => (await inny(w).locator('svg text').allTextContents()).filter((t) => /^\s*\d{2,4}\s*$/.test(t));
  for (const w of ['gora', 'bok']) {
    await seed(P, 'szczegolowa', w);
    const z = await tekstyWym(w);
    await seed(P, 'szczegolowa', w, { wymiary: false, wym: { szer: false, wys: false, fronty: false, swiatla: false, zgory: false, wzm: false, blat: false } });
    const bez = await tekstyWym(w);
    ok(`„${w}”: z wymiarami liczby są (${z.length}), przy „żadne” — nie ma`, z.length > 0 && bez.length === 0, JSON.stringify(bez));
  }
}

console.log('\n== N242: „Ciąg górny” i „Ciąg dolny” wyłączone — z góry pusto ==');
{
  const P = proj([RUN('A', 'Ściana A'), RUN('G', 'Ściana A — górny', { tier: 'gorny', wall: 'A' })],
    [{ cab: sz('D1'), runId: 'A' }, { cab: sz('G1', 760, { H: 720, D: 350, legs: { on: false } }), runId: 'G' }]);
  for (const w of ['gora', 'bok', '3d']) {
    await seed(P, 'szczegolowa', w, { gorny: false, dolny: false });
    const svg = await inny(w).locator('svg').count();
    ok(`„${w}”: bez rysunku zastępczego, z napisem`, svg === 0 && (await page.locator('[data-el="mak-widok-pusty"]').count()) === 1, String(svg));
  }
}

console.log('\n== N243: „Wyposażenie” wyłączone — piekarnik znika z 3D szafki wolnostojącej ==');
{
  const cab = { name: 'Piek', W: 640, H: 1400, D: 560, plinth: { on: false }, legs: { on: true, height: 100 },
    levels: [{ h: 590, cols: [{ kind: 'doors', doors: 0, w: null, shelfTargets: [null], sprzet: { typ: 'piekarnik' } }] }, { h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] };
  await seed(wolna(cab), 'prosta', '3d');
  const z = await inny('3d').locator('svg polygon').count();
  await seed(wolna(cab), 'prosta', '3d', { agd: false });
  const bez = await inny('3d').locator('svg polygon').count();
  ok('3D: mniej ścian bez wyposażenia', z > 0 && bez < z, `${z} → ${bez}`);
}

console.log('\n== N244: blat z dużym nawisem — rzut z góry i z przodu obejmuje cały blat ==');
{
  const cab = sz('Blat', 640, { top: { mode: 'blat', material: 'board', widthMode: 'outside', overL: 250, overR: 300, overFront: 140, overBack: 90 } });
  await seed(wolna(cab), 'prosta', 'przod', { zgory: true });
  const vb = await page.locator('[data-el="makieta-wolnostojace-zgory"]').first().getAttribute('viewBox');
  const [x0, y0, w, h] = (vb || '').split(' ').map(Number);
  // szafka stoi o lewy nawis dalej (x 250), blat od 0 do 250 + 640 + 300 = 1190; z tylu -90, z przodu 560 + 140
  ok('z góry: pole od ≤ 0 do ≥ 1190 w poziomie i od ≤ −90 do ≥ 700 w pionie', x0 <= 0 && x0 + w >= 1190 && y0 <= -90 && y0 + h >= 700, vb);
  const vbP = await page.locator('[data-el="makieta-wolnostojace"]').first().getAttribute('viewBox');
  const [px0, , pw2] = (vbP || '').split(' ').map(Number);
  ok('z przodu: pole obejmuje blat (0 … 1190)', px0 <= 0 && px0 + pw2 >= 1190, vbP);
}

console.log('\n== N245: anulowany gest (pointercancel) nie zapisuje szerokości ==');
{
  await seed(wolna(sz('S')), 'prosta', 'przod');
  const u = page.locator('[data-u="szer"]').first();
  const r = await u.boundingBox();
  if (r) {
    const x = r.x + r.width / 2, y = r.y + r.height / 2;
    await page.mouse.move(x, y); await page.mouse.down();
    await page.mouse.move(x + 30, y, { steps: 4 }); await page.mouse.move(x + 60, y, { steps: 4 });
    const pg = await page.locator('[data-el="makieta-podglad"]').count();
    await page.evaluate(() => window.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true })));
    await page.waitForTimeout(200);
    await page.mouse.up(); await page.waitForTimeout(400);
    const p = await zap();
    ok('podgląd był, po anulowaniu szerokość 640 i bez podglądu', pg > 0 && p.items[0].cab.W === 640 && (await page.locator('[data-el="makieta-podglad"]').count()) === 0, `${pg} / ${p.items[0].cab.W}`);
    // zwykly gest dalej zapisuje
    await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + 60, y, { steps: 6 }); await page.mouse.up(); await page.waitForTimeout(400);
    ok('zwykłe przeciągnięcie dalej zmienia szerokość', (await zap()).items[0].cab.W !== 640);
  } else ok('uchwyt szerokości na rysunku', false);
}

ok('bez błędów strony', errors.length === 0, errors.join(' | '));
await b.close();
