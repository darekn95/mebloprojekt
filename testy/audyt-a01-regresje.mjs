// A01, 2027-01-01. Darek „Przygotuj kod naprawy”. Sześć regresji po PR #83.
// - Ręczne ceny po dołączeniu i usunięciu pokoju oraz po usunięciu płyty.
// - Jeden kawałek w obu kierunkach importu, razem z zakupem arkuszy.
// - Kopia zwykła i narożna, przeczytanie uwag w zapisie i eksporcie.
import pw from './pw.mjs';
import { readFileSync } from 'node:fs';
const fixtures = JSON.parse(readFileSync(new URL('./dane/a01.json', import.meta.url), 'utf8'));
const app =
  process.env.PLAN_URL ||
  (process.env.STD === '1'
    ? 'http://127.0.0.1:5199/standalone-local.html'
    : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });
const sum = (list) => list.reduce((v, row) => v + Number(row[2].replace(',', '.')), 0);
const rate = (rows, name, value) =>
  rows.some(([key, qty, cost]) => key === name && qty === '1 ark.' && Number(cost.replace(',', '.')) === value);
const checks = {
  '01': ([before, after, remaining, thickness]) =>
    before.length === 2 &&
    rate(before, 'Laminat Sosna', 399) &&
    rate(before, 'HDF', 137) &&
    after.length === 4 &&
    rate(after, 'Laminat Sosna 18', 399) &&
    rate(after, 'Laminat Sosna 25', 240) &&
    rate(after, 'HDF kolor #333333', 137) &&
    rate(after, 'HDF kolor #ffffff', 70) &&
    remaining.length === 2 &&
    rate(remaining, 'HDF', 70) &&
    rate(remaining, 'Laminat Sosna', 240) &&
    thickness === 25,
  '01b': ([rows, restored]) =>
    rate(rows, 'Laminat Sosna 18', 427.5) &&
    rate(rows, 'Laminat Sosna 25', 240) &&
    rows.some(([key, qty, cost]) => key === 'HDF kolor #333333' && qty === '1 ark.' && cost === '—') &&
    rate(rows, 'HDF kolor #ffffff', 70) &&
    rate(restored, 'HDF kolor #333333', 70) &&
    rate(restored, 'Laminat Sosna 18', 427.5),
  '02': ([a, b]) =>
    [a, b].every(
      (v) =>
        v.stock.length === 1 &&
        v.stock[0][3] === 1 &&
        v.cuts.reduce((x, k) => x + k[1], 0) === 1 &&
        v.cuts.reduce((x, k) => x + k[2], 0) === 2 &&
        sum(v.quote) === 400,
    ),
  '03': ([solo, before, after]) => sum(solo) === 234 && sum(before) === 555 && sum(after) === 234,
  '04': (list) => list.length === 1 && list[0][0] === 'L' && list[0][1] === 'c2',
  '05': (list) => list.length === 2 && list[0][1]?.includes('Luz między drzwiami') && !list[1][1],
  '06': ([start, end, label, exported]) =>
    start === 'Oznacz jako nieprzeczytane' && start === end && label.includes('Rozkrój') && exported === true,
};
const errors = [];
async function run(id, work) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1150 }, locale: 'pl-PL' });
  page.on('pageerror', (e) => errors.push(String(e)));
  page.setDefaultTimeout(22000);
  await page.addInitScript(() => {
    window.__mpKartyOsobno = false;
    window.__mpBezZwijania = true;
    localStorage.setItem('mp-tryb', 'techniczny');
  });
  const el = (k) => page.locator('[data-el="' + k + '"]');
  const st = () => page.evaluate(() => JSON.parse(localStorage['szafki:projekt']));
  const load = async () => {
    await page.reload();
    await el('wczytaj-plik').first().waitFor();
  };
  const put = async (name, join = false) => {
    const raw = fixtures[name];
    const count = raw.items.length + (join ? (await st()).items.length : 0);
    await el('wczytaj-plik')
      .locator('input')
      .setInputFiles({
        name: name + '.json',
        mimeType: 'application/json',
        buffer: Buffer.from(JSON.stringify(raw)),
      });
    await el(join ? 'import-dolacz' : 'import-zastap').click();
    await page.waitForFunction(
      ([n, project]) => {
        const x = JSON.parse(localStorage['szafki:projekt'] || 'null');
        return x?.items?.length === n && (!project || x.name === project);
      },
      [count, join ? null : raw.name],
    );
    if (await el('import-uwagi-ok').count()) await el('import-uwagi-ok').click();
  };
  const heading = (n) => page.getByRole('heading', { name: n, exact: true });
  const prices = async (re, all = false) => {
    const q = page
      .locator('section')
      .filter({ has: heading('Wycena') })
      .last();
    if (!(await q.locator('[data-el=wycena-razem]').isVisible()))
      await q.getByRole('heading', { name: 'Wycena', exact: true }).click();
    if (all) await q.locator('[data-el=zakres-wycena]').getByRole('button', { name: 'Projekt', exact: true }).click();
    const rr = q.getByRole('row').filter({ hasText: re });
    await rr.first().waitFor();
    await page.waitForFunction(() => window.__audytRozkroj?.aktualny);
    return rr.evaluateAll((r) =>
      r.map((x) => [x.cells[0].innerText.trim(), x.cells[1].innerText.trim(), x.cells[3].innerText.trim()]),
    );
  };
  try {
    await page.goto(app);
    const result = await work({ page, put, st, el, load, prices, heading });
    const ok = checks[id](result);
    console.log(ok ? '  OK  ' : '  BLAD', id, JSON.stringify(result));
    if (!ok && !process.exitCode) process.exitCode = 1;
  } catch (e) {
    process.exitCode = 2;
    console.error('PRZERWANO', id, e.message.slice(0, 400));
  } finally {
    await page.close();
  }
}
await run('01', async ({ page, put, st, load, prices }) => {
  const re = /^(Laminat|HDF)/;
  await put('01a-Regal');
  const before = await prices(re);
  await put('01b-Biuro', true);
  await load();
  const after = await prices(re, true);
  await page.locator('[data-pokoj="p1"] button').first().click();
  await page.locator('[data-pokoj="p1"] button[title^="Usuń pomieszczenie"]').click();
  await page.getByRole('button', { name: 'Usuń razem z szafkami', exact: true }).click();
  await page.waitForFunction(() => JSON.parse(localStorage['szafki:projekt']).items.length === 1);
  await load();
  return [before, after, await prices(re), (await st()).items[0].mat.board.thickness];
});
await run('01b', async ({ page, put, load, prices, heading }) => {
  const re = /^(Laminat|HDF)/;
  await put('01a-Regal');
  await prices(re);
  const input = (name) =>
    page
      .locator('section')
      .filter({ has: heading('Wycena') })
      .last()
      .getByRole('row')
      .filter({ hasText: name })
      .getByRole('textbox');
  await input('Laminat Sosna').fill('427,50');
  await input('HDF').fill('0');
  await page.waitForFunction(() => {
    const values = Object.values(JSON.parse(localStorage['szafki:projekt']).prices);
    return values.includes(427.5) && values.includes(0);
  });
  await put('01b-Biuro', true);
  await load();
  const rows = await prices(re, true);
  await input('HDF kolor #333333').fill('');
  await page.waitForFunction(() => Object.values(JSON.parse(localStorage['szafki:projekt']).prices).includes(null));
  await load();
  return [rows, await prices(re, true)];
});
await run('02', async ({ put, load, st, prices, page }) => {
  async function measure(first, next) {
    await put(first);
    await put(next, true);
    await load();
    const result = await st();
    if (result.items.length !== 3) throw new Error('Nie wczytano trzech szafek');
    const quote = await prices(/^Dąb/, true);
    const cuts = await page.evaluate(() =>
      window.__audytRozkroj.groups
        .filter((g) => g.matLabel.startsWith('Dąb'))
        .map((g) => [g.matLabel, g.sheets.filter((s) => s.wlasna).length, g.kupic]),
    );
    return { stock: result.resztki.map((q) => [q.matLabel, q.w, q.h, q.qty]), quote, cuts };
  }
  return [await measure('02b-Dab22', '02c-Polaczone'), await measure('02c-Polaczone', '02b-Dab22')];
});
await run('03', async ({ page, put, el, load, prices, heading }) => {
  await put('03b-Grafit-nowy');
  const solo = await prices(/^Grafit/);
  await put('03a-Grafit-stary');
  const before = await prices(/^Grafit/);
  if (!(await el('plyta-wlasna').count())) await heading('Płyty').first().click();
  await el('plyta-wlasna')
    .first()
    .getByTitle(/Usuń z listy/)
    .click();
  await page.waitForFunction(() => !JSON.parse(localStorage['szafki:projekt']).plyty?.length);
  await put('03b-Grafit-nowy', true);
  await load();
  return [solo, before, await prices(/^Grafit/)];
});
await run('04', async ({ page, put, st, el, load }) => {
  await put('04-Naroznik');
  await page.locator('[data-el=duplikuj][title*="do wolnego rogu"]').click();
  await el('kopia-l-rog').first().click();
  await page.waitForFunction(() => JSON.parse(localStorage['szafki:projekt']).items.length === 5);
  await load();
  return (await st()).items
    .filter((i) => i.cab.ustalenia?.length)
    .map((i) => [i.cab.name, i.runId, i.cab.ustalenia[0].tekst]);
});
await run('05', async ({ page, put, st, el, load }) => {
  await put('05-Luz');
  await page.locator('button[aria-label^="Oznacz jako przeczytane: Luz między drzwiami"]').first().click();
  await page.waitForFunction(() => JSON.parse(localStorage['szafki:projekt']).items[0].przeczytane?.length);
  await el('duplikuj').first().click();
  await page.waitForFunction(() => JSON.parse(localStorage['szafki:projekt']).items.length === 2);
  await load();
  return (await st()).items.map((i) => [i.cab.name, i.przeczytane?.[0].slice(0, 32)]);
});
await run('06', async ({ page, put, st, el, load }) => {
  // Atrapa magazynu wyłącznie w lokalnym artefakcie. Test nie wysyła projektu.
  if (!process.env.STD) {
    await page.addInitScript(() => {
      window.claude = {
        use: async () => ({
          doc: () => ({
            get: async () => ({ exists: false }),
            set: async ({ json }) => {
              window.__zapisA01 = JSON.parse(json);
            },
          }),
        }),
      };
    });
    await load();
  }
  await put('06-Blat');
  const mark = el('uwagi-rozkroj').locator('button').first();
  await mark.click();
  await el('uwagi-rozkroj').locator('button[title="Oznacz jako nieprzeczytane"]').first().waitFor();
  const start = await mark.getAttribute('title');
  await page.waitForFunction(() => JSON.parse(localStorage['szafki:projekt'] || '{}').przeczytane?.length > 0);
  let exported = null;
  if (process.env.STD === '1') {
    const pending = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Zapisz do pliku', exact: true }).first().click();
    const download = await pending;
    const content = JSON.parse(readFileSync(await download.path(), 'utf8'));
    exported = !!content.przeczytane?.some((t) => t.includes('Rozkrój'));
  } else {
    await page.getByRole('button', { name: 'Wyślij do Claude', exact: true }).click();
    await page.waitForFunction(() => !!window.__zapisA01);
    exported = await page.evaluate(() => !!window.__zapisA01.przeczytane?.some((t) => t.includes('Rozkrój')));
  }
  await load();
  return [start, await mark.getAttribute('title'), await mark.getAttribute('aria-label'), exported];
});
if (errors.length) {
  console.error('JS', errors);
  process.exitCode = 2;
}
await browser.close();
