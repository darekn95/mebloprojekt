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

const sekcja = (re) => page.locator('section').filter({ has: page.locator('h2', { hasText: re }) }).first();
const otworz = async (re) => { const s = sekcja(re); if ((await s.innerText()).length < 120) { await s.locator('h2').click(); await page.waitForTimeout(500); } return s; };
const wpisz = async (form, etykieta, v) => { await form.locator('label', { hasText: etykieta }).locator('input').fill(String(v)); await page.waitForTimeout(150); };

console.log('\n== N254: ilość dodatkowej formatki — tylko całe sztuki ==');
{
  await seed(wolna(sz('D', 600, { extraParts: [{ id: 'd1', name: 'Wkładka', a: 710, b: 75, qty: 1 }] })));
  const fk = await otworz(/^Formatki/);
  const pole = fk.locator('[data-el="dodatkowa-szt"]').first();
  if (await pole.count()) { await pole.fill('1.5'); await pole.press('Tab'); await page.waitForTimeout(600); }
  const p = await zap();
  ok('wpis 1,5 — zapisane 2 i pole pokazuje 2', p.items[0].cab.extraParts[0].qty === 2 && (await pole.inputValue()) === '2', `${p.items[0].cab.extraParts[0].qty} / ${await pole.inputValue()}`);
}

console.log('\n== N256: własne cięcie blatu poza blatem — komunikat ==');
{
  await seed(proj([RUN('A', 'Ściana A', { worktop: true })], [{ cab: sz('A1', 600), runId: 'A' }, { cab: sz('A2', 600), runId: 'A' }]));
  await otworz(/^Ciąg meblowy/);
  const pz = page.locator('[data-el="podzial-blat"]').first();
  if (await pz.count()) { await pz.click(); await page.waitForTimeout(300); }
  const grupa = page.locator('[data-el="podzial-blat"]').first().locator('xpath=ancestor::*[.//input[@placeholder="mm od lewej"]][1]');
  const pole = grupa.locator('input[placeholder="mm od lewej"]').first();
  const dl = Number((((await grupa.count()) ? await grupa.innerText() : '').match(/długość (\d+)/) || [])[1]) || 0;
  await pole.fill(String(dl + 10)); await pole.press('Enter'); await page.waitForTimeout(400);
  const blad = page.locator('[data-el="podzial-blat-blad"]');
  ok('cięcie za końcem blatu — komunikat, nic nie zapisane', (await blad.count()) === 1 && !((await zap()).runs[0].topCutsWlasne || []).length, dl + ' / ' + ((await blad.count()) ? await blad.innerText() : '(brak)'));
  await pole.fill('300'); await pole.press('Enter'); await page.waitForTimeout(600);
  ok('cięcie 300 — zapisane, komunikat znika', JSON.stringify((await zap()).runs[0].topCutsWlasne) === '[300]' && !(await blad.count()));
}

console.log('\n== N261: płyta 25 mm — osobne obrzeże w wycenie ==');
{
  const pl25 = { id: 'pw25', nazwa: 'Gruba 25', grubosc: 25, kolor: '#998877', arkusz: { w: 2800, h: 2070 }, cena: 300, cenaJawna: true };
  const P = { ...proj([], [{ cab: sz('A', 600), runId: null, roomId: 'p1' }, { cab: sz('B', 600), runId: null, roomId: 'p1', mat: null }]), plyty: [pl25] };
  await seed(P);
  // szafka B z plyty 25 mm — przez formularz plyt nie trzeba: wpis materialu
  await page.evaluate(() => { const p = JSON.parse(localStorage.getItem('szafki:projekt')); const m = JSON.parse(JSON.stringify(p.items[0].mat));
    m.board = { ...m.board, name: 'Gruba 25', thickness: 25, color: '#998877', decor: 'Gruba 25', plyta: 'pw25', arkusz: { w: 2800, h: 2070 } }; p.items[1].mat = m;
    localStorage.setItem('szafki:projekt', JSON.stringify(p)); });
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
  const wy = await otworz(/^Wycena/);
  const t = await wy.innerText();
  // decyzja uzytkownika 2026-12-06: plyta grubsza niz 20 mm — obrzeze „od blatow” (ABS 43 × 2) i usluga PCV > 23 mm
  ok('wycena: „Obrzeże 22 × 2 mm” i „Obrzeże ABS 43 × 2 mm — płyta 25 mm” z usługą PCV > 23 mm', /Obrzeże 22 × 2 mm/.test(t) && /Obrzeże ABS 43 × 2 mm — płyta 25 mm/.test(t)
    && /Oklejanie prostoliniowe PCV > 23 mm/.test(t), t.split('\n').filter((l) => /Obrzeże|Oklejanie/.test(l)).join(' / '));
}

console.log('\n== N262 / N263: formularz własnej płyty — jawne 0 zł, błędne wymiary ==');
{
  await seed(wolna(sz('A', 600)));
  const plyty = await otworz(/^Płyty$/);
  await plyty.locator('[data-el="plyta-dodaj"]').first().click(); await page.waitForTimeout(300);
  const form = page.locator('[data-el="plyta-formularz"]');
  await wpisz(form, 'Nazwa', 'Zero');
  await wpisz(form, 'Grubość', -5);
  await wpisz(form, 'Arkusz — długość', 150);
  await wpisz(form, 'Arkusz — szerokość', 0);
  await form.getByRole('button', { name: 'Dodaj i użyj', exact: true }).click(); await page.waitForTimeout(500);
  ok('N263: grubość −5, arkusz 150 × 0 — formularz zostaje z błędem przy polach, nic nie zapisane', (await form.count()) === 1 && (await page.locator('[data-el="plyta-blad"]').count()) === 1
    && (await form.locator('input[aria-invalid="true"]').count()) === 3 && !((await zap()).plyty || []).length, (await page.locator('[data-el="plyta-blad"]').count()) ? await page.locator('[data-el="plyta-blad"]').innerText() : '(brak)');
  await wpisz(form, 'Grubość', 18); await wpisz(form, 'Arkusz — długość', 2800); await wpisz(form, 'Arkusz — szerokość', 2070); await wpisz(form, 'Cena za arkusz', 0);
  await form.getByRole('button', { name: 'Dodaj i użyj', exact: true }).click(); await page.waitForTimeout(800);
  const p = await zap();
  ok('N262: cena 0 zapisana jako jawne 0', (p.plyty || [])[0] && p.plyty[0].cena === 0 && p.plyty[0].cenaJawna === true, JSON.stringify(p.plyty));
  const dalej = page.locator('[data-el="kolor-dla-innych"] button').last(); if (await dalej.count()) { await dalej.click(); await page.waitForTimeout(300); }
  const wy = await otworz(/^Wycena/);
  await page.waitForTimeout(1500);
  const pl = wy.locator('tr', { hasText: 'Zero' }).first();
  const cena = (await pl.count()) ? await pl.locator('[data-el="pole-ceny"]').getAttribute('placeholder') : null;
  ok('N262: wycena — cena płyty 0 (nie 240)', cena !== null && Number(String(cena).replace(',', '.')) === 0, String(cena));
  await plyty.locator('[data-el="plyta-wlasna"]').first().getByTitle(/Zmień tę płytę/).click(); await page.waitForTimeout(300);
  ok('N262: edytor po ponownym otwarciu pokazuje 0', (await form.locator('label', { hasText: 'Cena za arkusz' }).locator('input').inputValue()) === '0');
}

console.log('\n== N264: wycena przy pominiętej formatce — „niepełne” ==');
{
  const plM = { id: 'pwm', nazwa: 'Mała', grubosc: 18, kolor: '#998877', arkusz: { w: 900, h: 700 }, cena: 100, cenaJawna: true };
  await seed({ ...wolna(sz('A', 600, { extraParts: [{ id: 'd1', name: 'Duża', a: 1200, b: 400, qty: 1 }] })), plyty: [plM] });
  await page.evaluate(() => { const p = JSON.parse(localStorage.getItem('szafki:projekt')); const m = p.items[0].mat;
    m.board = { ...m.board, name: 'Mała', thickness: 18, color: '#998877', decor: 'Mała', plyta: 'pwm', arkusz: { w: 900, h: 700 } };
    localStorage.setItem('szafki:projekt', JSON.stringify(p)); });
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
  await otworz(/^Rozkrój/); await page.waitForTimeout(2000);
  const wy = await otworz(/^Wycena/); await page.waitForTimeout(500);
  ok('ramka „Wycena niepełna” z formatką i „Razem (niepełne)”', (await page.locator('[data-el="wycena-niepelna"]').count()) === 1
    && /Duża 1200 × 400/.test(await page.locator('[data-el="wycena-niepelna"]').innerText()) && /Razem \(niepełne\)/i.test(await wy.innerText()),
    (await page.locator('[data-el="wycena-niepelna"]').count()) ? await page.locator('[data-el="wycena-niepelna"]').innerText() : '(brak)');
}

console.log('\n== N265: „Podziel na dwie szafy” przy 8 kolumnach — bez pustego ekranu ==');
{
  const kol = () => ({ kind: 'open', w: null, shelfTargets: [null, null] });
  await seed(wolna({ name: 'Szafa', W: 6500, H: 2400, D: 600, przesuwne: { on: true, n: 4 }, levels: [{ h: null, cols: [kol(), kol(), kol(), kol(), kol(), kol(), kol(), kol()] }] }));
  const btn = page.getByRole('button', { name: 'Podziel na dwie szafy' }).first();
  if (await btn.count()) { await btn.click(); await page.waitForTimeout(1500); }
  const p = await zap();
  ok('dwie szafy po 3250, ekran nie pusty', p.items.length === 2 && p.items.every((it) => it.cab.W === 3250) && (await page.locator('body').innerText()).length > 1000,
    JSON.stringify(p.items.map((it) => [it.cab.name, it.cab.W, it.cab.levels[0].cols.length])));
}

console.log('\n== N266: „Należy do ciągu” — ciąg dolny i górny tej samej ściany ==');
{
  await seed(proj([RUN('A', 'Ściana 1'), RUN('G', 'Ściana 1', { tier: 'gorny', wall: 'A' })], [{ cab: sz('D1'), runId: 'A' }, { cab: sz('G1', 600, { D: 350, legs: { on: false } }), runId: 'G' }]));
  const sel = page.locator('label', { hasText: 'Należy do ciągu' }).locator('select').first();
  const opcje = (await sel.count()) ? await sel.locator('option').allTextContents() : [];
  ok('opcje „Ściana 1 — ciąg dolny” i „Ściana 1 — ciąg górny”', opcje.includes('Ściana 1 — ciąg dolny') && opcje.includes('Ściana 1 — ciąg górny'), JSON.stringify(opcje));
}

console.log('\n== N267–N270: wąski ekran, klawiatura, „Pokaż rysunek”, okno „Nowy projekt” ==');
{
  await seed(wolna(sz('S')));
  await page.setViewportSize({ width: 390, height: 844 }); await page.waitForTimeout(800);
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  ok('N267: 390 px — strona bez przewijania w bok', sw <= 391, String(sw));
  await page.setViewportSize({ width: 1500, height: 1300 }); await page.waitForTimeout(500);
  const wcz = page.locator('[data-el="wczytaj-plik"]');
  ok('N268: „Wczytaj plik” osiągalne Tabem (tabindex 0, rola przycisku)', (await wcz.getAttribute('tabindex')) === '0' && (await wcz.getAttribute('role')) === 'button');
  const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 3000 }).catch(() => null), (async () => { await wcz.focus(); await page.keyboard.press('Enter'); })()]);
  ok('N268: Enter na nim otwiera wybór pliku', !!fc);
  await page.getByRole('button', { name: /Zwiń wszystkie/ }).first().click(); await page.waitForTimeout(400);
  await page.getByRole('button', { name: 'Pokaż rysunek' }).first().click(); await page.waitForTimeout(800);
  ok('N269: po „Zwiń wszystkie” i „Pokaż rysunek” karta rysunku rozwinięta (jest SVG)', (await page.locator('#rysunek svg').count()) > 0);
  await page.getByRole('button', { name: 'Nowy projekt' }).first().click(); await page.waitForTimeout(400);
  const okno = page.locator('[data-el="okno-nowy-projekt"]');
  const wOknie = async () => page.evaluate(() => !!document.activeElement && !!document.activeElement.closest('[data-el="okno-nowy-projekt"]'));
  ok('N270: okno ma rolę dialogu i fokus w środku', (await okno.getAttribute('role')) === 'dialog' && await wOknie());
  let zawsze = true; for (let k = 0; k < 15; k++) { await page.keyboard.press('Tab'); if (!(await wOknie())) zawsze = false; }
  ok('N270: 15 × Tab — fokus nie wychodzi z okna', zawsze);
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  ok('N270: Esc zamyka okno, fokus wraca na „Nowy projekt”', !(await okno.count()) && await page.evaluate(() => (document.activeElement || {}).innerText === 'Nowy projekt'));
}

ok('bez błędów strony', errors.length === 0, errors.join(' | '));
await b.close();
