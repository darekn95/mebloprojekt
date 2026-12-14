/* Mebel z sasiedniej sciany w plaszczyznie otworu (uzytkownik 2026-12-13: drzwi przy narozniku, „pełna kontrola”, czesc 1 — otwor):
   - szafka w narozniku sciany 1, otwor drzwiowy na scianie 4 przy tym narozniku → uwaga „z sąsiedniej ściany … zasłania go”;
   - ten sam otwor na drugim koncu sciany 4 albo dalej od naroznika niz glebokosc szafki → bez uwagi;
   - okno nad szafka (parapet wyzej niz szafka) → bez uwagi; parapet nizej → uwaga;
   - szafka odsunieta od naroznika (nie dotyka sciany 4) → bez uwagi. */
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

const P = { name: 'Drzwi przy narożniku', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }],
  runs: [{ id: 'A', name: 'Ściana A', roomId: 'p1', wallW: null, gap: 0, mountY: 0, worktop: false, corner: null }],
  items: [{ offset: 0, runId: 'A', roomId: 'p1', cab: { name: 'Dolna', W: 600, H: 720, D: 560 } }] };

const otworz = async (odsun) => {
  const ctx = await b.newContext({ viewport: { width: 1360, height: 1000 } });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, P);
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.getByText('Zapisz do pliku').first().waitFor();
  await page.waitForTimeout(600);
  const btn = (n) => page.getByRole('button', { name: n, exact: true });
  const dlg = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
  await btn('Plan pomieszczenia').click();
  await btn('Prostokąt 4 × 3 m').click();
  await dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });
  await dlg.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption('A');
  await dlg.getByLabel('Odsunięcie ciągu (mm)').fill(String(odsun));
  await btn('Przypnij do wybranej ściany').click();
  // sciana 4 konczy sie (z prawej, patrzac z pokoju) w lewym narozniku sciany 1
  await dlg.getByLabel('Wybrana ściana').selectOption({ index: 3 });
  const otwor = async (kind, from, at, w, h, z) => {
    await dlg.getByLabel('Typ otworu').selectOption(kind);
    await dlg.getByLabel('Mierz poziomo od').selectOption(from);
    await dlg.getByLabel(from === 'right' ? 'Od prawej krawędzi (mm)' : 'Od lewej krawędzi (mm)').fill(String(at));
    await dlg.getByLabel('Szerokość otworu (mm)').fill(String(w));
    await dlg.getByLabel('Wysokość otworu (mm)').fill(String(h));
    if (kind === 'okno') await dlg.getByLabel('Dolna krawędź nad podłogą (mm)').fill(String(z));
    if (kind !== 'okno') await dlg.getByRole('checkbox',{name:'Opaski przy otworze'}).uncheck();
    await btn('Dodaj otwór').click();
  };
  const usunOtwory = async () => { while (await dlg.getByRole('button', { name: 'Usuń', exact: true }).count()) await dlg.getByRole('button', { name: 'Usuń', exact: true }).first().click(); };
  return { page, ctx, errors, dlg, otwor, usunOtwory, uw: async () => (await dlg.locator('[aria-live="polite"] p').allInnerTexts()).join(' / ') };
};
const ZASL = /Ściana 4: szafka „Dolna” \(Ściana A, 0–720 mm\) — z sąsiedniej ściany \(Ściana 1\) — wchodzi w/;

console.log('\n== szafka w narożniku ściany 1, otwór na ścianie 4 ==');
{
  const o = await otworz(0);
  await o.otwor('przejście', 'right', 300, 800, 2000);
  let u = await o.uw();
  ok('drzwi 300 mm od narożnika — szafka (z frontem 581 mm) zasłania 281 mm otworu',
    /Ściana 4: szafka „Dolna” \(Ściana A, 0–720 mm\) — z sąsiedniej ściany \(Ściana 1\) — wchodzi w otwór drzwiowy \(od podłogi, 1900–2700 mm od lewej\) na 281 mm jego szerokości — zasłania go\./.test(u), u);
  await o.usunOtwory();
  await o.otwor('przejście', 'right', 600, 800, 2000);
  u = await o.uw();
  ok('drzwi 600 mm od narożnika — dalej niż szafka z frontem, bez uwagi', !ZASL.test(u), u);
  await o.usunOtwory();
  await o.otwor('przejście', 'left', 300, 800, 2000);
  u = await o.uw();
  ok('drzwi przy drugim końcu ściany 4 — bez uwagi', !ZASL.test(u), u);
  await o.usunOtwory();
  await o.otwor('okno', 'right', 200, 800, 1000, 850);
  u = await o.uw();
  ok('okno z parapetem 850 nad szafką 720 — bez uwagi', !ZASL.test(u), u);
  await o.usunOtwory();
  await o.otwor('okno', 'right', 200, 800, 1000, 700);
  u = await o.uw();
  ok('okno z parapetem 700 — szafka wchodzi w okno', /— z sąsiedniej ściany \(Ściana 1\) — wchodzi w okno \(parapet 700 mm, 2000–2800 mm od lewej\) na 381 mm jego szerokości — zasłania go\./.test(u), u);
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

console.log('\n== szafka odsunięta od narożnika ==');
{
  const o = await otworz(300);
  await o.otwor('przejście', 'right', 0, 800, 2000);
  const u = await o.uw();
  ok('szafka 300 mm od ściany 4 — nie zasłania otworu w narożniku', !/z sąsiedniej ściany/.test(u), u);
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

await b.close();
console.log(bledy ? `\n${bledy} BŁĘDÓW` : '\nWszystko OK');
process.exit(bledy ? 1 : 0);
