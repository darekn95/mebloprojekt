/* AP-13 i polaczenie planu z rysunkiem w obie strony (uzytkownik 2026-12-13: „Opcja 1” — pytac przy otwarciu starego zapisu, co
   powstalo pierwsze; „wymiary i przesunięcia mebli czy ścian … powinny jedne wpływać na drugie … w drugą stronę to też musi działać”):
   - stara kotwica (`mount.at` 450, rysunek od 0): pytanie, „Zapisz plan” zablokowany; „Rysunek” — ciag zostaje od 0 w rysunku,
     plan bez kotwicy; „Plan” — rysunek dostaje 450 od lewej; odpowiedz `pierwszy` w zapisie planu;
   - stary zapis bez `sync`, dlugosc sciany rozna (plan 4000, rysunek 3600): pytanie; „Rysunek” — sciana planu 3600;
     „Plan” — rysunek 4000 po zapisie;
   - zapis z `sync`: dlugosc zmieniona na rysunku po zapisie planu — plan bierze ja sam (bez pytania, z informacja), zapis
     aktualizuje `sync`; zmiana dlugosci w planie idzie do rysunku, przy kolejnym otwarciu bez informacji. */
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

const projekt = ({ at = 0, wallW = 4000, offset = 0, sync, pierwszy } = {}) => ({
  name: 'Plan ↔ rysunek', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia', plan: {
    v: 1, closed: true, points: [[0, 0, 'a'], [4000, 0, 'b'], [4000, 3000, 'c'], [0, 3000, 'd']].map(([x, y, id]) => ({ id, x, y, h: 2600 })),
    mounts: [{ runId: 'A', wallId: 'a', at, reverse: false }], openings: [], fixtures: [], ...(sync ? { sync } : {}), ...(pierwszy ? { pierwszy } : {}) } }],
  runs: [{ id: 'A', name: 'Ściana A', roomId: 'p1', wallW, gap: 0, mountY: 0, worktop: false, corner: null, offset, offsetFrom: 'left' }],
  items: [{ runId: 'A', roomId: 'p1', cab: { name: 'Dolna', W: 600, H: 720, D: 560 } }] });

const otworz = async (P) => {
  const ctx = await b.newContext({ viewport: { width: 1360, height: 1000 } });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, P);
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.getByText('Zapisz do pliku').first().waitFor();
  await page.waitForTimeout(500);
  const btn = (n) => page.getByRole('button', { name: n, exact: true });
  const dlg = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
  const st = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));
  const plan = async () => { await btn('Plan pomieszczenia').click(); await dlg.waitFor(); await page.waitForTimeout(300); };
  const zapisz = async (war) => { await btn('Zapisz plan').click(); await page.waitForFunction(war, null, { timeout: 5000 }).catch(() => {}); await page.waitForTimeout(200); };
  const dl = async () => { const p = (await st()).rooms[0].plan; const [a, c] = [p.points.find((q) => q.id === 'a'), p.points.find((q) => q.id === 'b')]; return Math.round(Math.hypot(c.x - a.x, c.y - a.y)); };
  return { page, ctx, errors, btn, dlg, st, plan, zapisz, dl };
};
const PYT = '[data-el="plan-pytanie-pierwszy"]';

console.log('\n== stara kotwica (at 450, rysunek od 0) — „Rysunek” ==');
{
  const o = await otworz(projekt({ at: 450 }));
  await o.plan();
  const t = await o.dlg.locator(PYT).innerText().catch(() => '');
  ok('pytanie „Co powstało pierwsze — rysunek czy plan?” z różnicą 450 mm', /Co powstało pierwsze — rysunek czy plan\?/.test(t) && /„Ściana A”: na planie 450 mm dalej od lewej niż na rysunku \(0 mm od lewej\)/.test(t), t);
  ok('„Zapisz plan” zablokowany do odpowiedzi', await o.btn('Zapisz plan').isDisabled());
  await o.dlg.locator('[data-el="plan-pierwszy-rysunek"]').click();
  ok('po odpowiedzi pytanie znika, zapis odblokowany', (await o.dlg.locator(PYT).count()) === 0 && !(await o.btn('Zapisz plan').isDisabled()));
  await o.zapisz(() => JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan.pierwszy === 'rysunek');
  const s = await o.st(), r = s.runs[0], pl = s.rooms[0].plan;
  ok('rysunek bez zmian: ciąg od 0 od lewej', Math.round(r.offset || 0) === 0 && r.offsetFrom !== 'right', JSON.stringify({ offset: r.offset, from: r.offsetFrom }));
  ok('plan: kotwica bez `at`, `pierwszy: rysunek`, `sync` zapisany', pl.mounts[0].at === 0 && pl.pierwszy === 'rysunek' && pl.sync && pl.sync.A === 4000, JSON.stringify({ m: pl.mounts, p: pl.pierwszy, s: pl.sync }));
  await o.plan();
  ok('ponowne otwarcie — bez pytania', (await o.dlg.locator(PYT).count()) === 0);
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

console.log('\n== stara kotwica — „Plan” ==');
{
  const o = await otworz(projekt({ at: 450 }));
  await o.plan();
  await o.dlg.locator('[data-el="plan-pierwszy-plan"]').click();
  await o.zapisz(() => JSON.parse(localStorage.getItem('szafki:projekt')).runs[0].offset === 450);
  const s = await o.st();
  ok('rysunek bierze z planu: ciąg 450 mm od lewej', s.runs[0].offset === 450 && s.runs[0].offsetFrom === 'left', JSON.stringify(s.runs[0]));
  ok('`pierwszy: plan` w zapisie', s.rooms[0].plan.pierwszy === 'plan');
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

console.log('\n== stary zapis bez `sync`: plan 4000, rysunek 3600 ==');
{
  const o = await otworz(projekt({ wallW: 3600 }));
  await o.plan();
  const t = await o.dlg.locator(PYT).innerText().catch(() => '');
  ok('pytanie z różnicą długości ściany', /Ściana 1 \(„Ściana A”\): na planie 4000 mm, na rysunku 3600 mm długości ściany/.test(t), t);
  await o.dlg.locator('[data-el="plan-pierwszy-rysunek"]').click();
  await o.zapisz(() => JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan.pierwszy === 'rysunek');
  ok('„Rysunek”: ściana planu 3600, rysunek 3600', (await o.dl()) === 3600 && (await o.st()).runs[0].wallW === 3600, `${await o.dl()} / ${(await o.st()).runs[0].wallW}`);
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}
{
  const o = await otworz(projekt({ wallW: 3600 }));
  await o.plan();
  await o.dlg.locator('[data-el="plan-pierwszy-plan"]').click();
  await o.zapisz(() => JSON.parse(localStorage.getItem('szafki:projekt')).runs[0].wallW === 4000);
  ok('„Plan”: rysunek dostaje 4000, ściana planu 4000', (await o.dl()) === 4000 && (await o.st()).runs[0].wallW === 4000, `${await o.dl()} / ${(await o.st()).runs[0].wallW}`);
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

console.log('\n== zapis z `sync`: długość zmieniona na rysunku po zapisie planu ==');
{
  const o = await otworz(projekt({ wallW: 3600, sync: { A: 4000 } }));
  await o.plan();
  ok('bez pytania (wiadomo, co zmieniono później)', (await o.dlg.locator(PYT).count()) === 0);
  const t = await o.dlg.locator('[data-el="plan-z-rysunku"]').innerText().catch(() => '');
  ok('informacja „Z rysunku … Ściana 1 — długość 3600 mm (na planie było 4000 mm)”', /Z rysunku \(zmienione po ostatnim zapisie planu\): Ściana 1 — długość 3600 mm \(na planie było 4000 mm\)\./.test(t), t);
  await o.zapisz(() => JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan.sync?.A === 3600);
  let s = await o.st();
  ok('zapis: ściana planu 3600, rysunek 3600, `sync` 3600', (await o.dl()) === 3600 && s.runs[0].wallW === 3600 && s.rooms[0].plan.sync.A === 3600, JSON.stringify(s.rooms[0].plan.sync));
  // zmiana w planie idzie do rysunku
  await o.plan();
  await o.dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });
  await o.dlg.getByLabel('Długość ściany (mm)').fill('3800');
  await o.btn('Zastosuj nazwę lub długość').click();
  await o.zapisz(() => JSON.parse(localStorage.getItem('szafki:projekt')).runs[0].wallW === 3800);
  s = await o.st();
  ok('długość zmieniona w planie (3800) idzie do rysunku, `sync` 3800', s.runs[0].wallW === 3800 && s.rooms[0].plan.sync.A === 3800, `${s.runs[0].wallW} / ${JSON.stringify(s.rooms[0].plan.sync)}`);
  await o.plan();
  ok('kolejne otwarcie — bez informacji i bez pytania', (await o.dlg.locator('[data-el="plan-z-rysunku"]').count()) === 0 && (await o.dlg.locator(PYT).count()) === 0);
  ok('bez błędów JS', !o.errors.length, o.errors.join(' / '));
  await o.ctx.close();
}

await b.close();
console.log(bledy ? `\n${bledy} BŁĘDÓW` : '\nWszystko OK');
process.exit(bledy ? 1 : 0);
