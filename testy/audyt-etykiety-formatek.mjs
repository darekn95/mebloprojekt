/* Ulepszenie 19 (Darek 2026-12-16: „19 super”, propozycja GPT „Etykiety montażowe ze stałym ID formatki”):
   - stały numer szafki `it.nr` (nadawany przy wczytaniu po kolei, nowa szafka i kopia — kolejny wolny, usunięcie nie przesuwa
     innych, numer usuniętej nie wraca — `nrSzafekMax`);
   - kolumna „Nr” w formatkach szafki (`formatka-id`, „S<nr>-01…”), linia „Numer szafki S<nr>” (`szafka-numer`);
   - PDF: kolumna „Nr” (`pdf-formatka-id`) = lista w programie, numery na rysunku z przodu (`formatka-id-rysunek`): drzwi na
     widoku zamkniętym, boki / dno / wieniec / półka na otwartym — w wolnym miejscu (`rozmiescNumeryFormatek`), liczymy tylko
     widoczne (bez miejsca numer jest pustym napisem z `data-ukryty`);
   - okno „Naklejki” (`etykiety-okno`): po naklejce na sztukę, numer, nazwa, wymiar z grubością, szafka, okleina i szkic
     z oklejonymi krawędziami, notatka przy formatce (ulepszenie 14), wspólny blat ciągu „C1-…”, zakres (projekt / ta szafka),
     kolejność po płytach, „Zacznij od naklejki nr”, licznik arkuszy, druk (same naklejki, bez zestawienia), Esc zamyka. */
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

const PL = { on: true, height: 100, mode: 'under', setback: 0 };
const dol = (name, cols, o = {}) => ({ cab: { name, W: 600, H: 720, D: 570, plinth: PL, legs: { on: true, height: 100 },
  levels: [{ h: null, cols }], ...o }, runId: 'A', roomId: 'p1', offset: 0 });
const P = { name: 'Naklejki', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }],
  runs: [{ id: 'A', name: 'Ściana A', roomId: 'p1', wallW: null, gap: 0, mountY: 0, H: 720, D: 570, plinth: PL, worktop: true, corner: null }],
  items: [
    dol('D1', [{ kind: 'doors', doors: 2, w: null, shelfTargets: [null, null] }], { notatki: [{ id: 'n1', x: 20, y: 300, tekst: 'otwór na rurę', formatka: 'Bok' }] }),
    dol('D2', [{ kind: 'drawers', drawers: [{ h: 'auto' }, { h: 'auto' }, { h: 'auto' }] }]),
    dol('D3', [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }]),
  ] };
const ctx = await b.newContext({ viewport: { width: 1400, height: 1100 } });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, P);
await page.goto(URL, { waitUntil: 'networkidle' });
await page.getByText('Zapisz do pliku').first().waitFor();
await page.waitForTimeout(600);

const zapis = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt') || '{}'));
const numery = async () => { const p = await zapis(); return { nr: (p.items || []).map((it) => `${it.cab.name}:${it.nr}`).join(' '), max: p.nrSzafekMax }; };
const czekajZapis = (f) => page.waitForFunction(f, null, { timeout: 8000 }).catch(() => {});
const wiersze = () => page.locator('[data-el="formatka-id"]').evaluateAll((els) => els.map((td) => {
  const c = td.closest('tr').cells; const nz = c[0].querySelector('[data-el="formatka-nazwa"], [data-el="formatka-nazwa-reczna"]');
  return { id: td.textContent.trim(), name: (nz || c[0]).innerText.trim(), a: c[2].innerText.trim(), b: c[3].innerText.trim(), qty: Number(c[4].innerText.trim()) };
}));
const szafka = (n) => page.getByRole('button', { name: n, exact: true }).first();

console.log('\n== stały numer szafki ==');
await czekajZapis(() => { const p = JSON.parse(localStorage.getItem('szafki:projekt') || '{}'); return (p.items || []).every((it) => it.nr); });
let n = await numery();
ok('po wczytaniu numery po kolei: D1:1 D2:2 D3:3, nrSzafekMax 3', n.nr === 'D1:1 D2:2 D3:3' && n.max === 3, JSON.stringify(n));
ok('„Numer szafki S1” nad formatkami', /Numer szafki S1\b/.test(await page.locator('[data-el="szafka-numer"]').innerText()));
const w1 = await wiersze();
ok('kolumna „Nr”: S1-01, S1-02… po kolei', w1.length >= 4 && w1.every((r, k) => r.id === `S1-${String(k + 1).padStart(2, '0')}`), w1.map((r) => r.id + ' ' + r.name).join(' | '));
await szafka('D2').click(); await page.waitForTimeout(500);
const w2 = await wiersze();
ok('D2: S2-01…, w tym „Front szuflady”', w2[0].id === 'S2-01' && w2.some((r) => /^Front szuflady/.test(r.name)), w2.map((r) => r.id + ' ' + r.name).join(' | '));

// usunięcie D2 — D3 zostaje S3, nowa szafka nie dostaje „2”
await page.locator('header button[title="Usuń szafkę"]').nth(1).click();
await page.waitForTimeout(500);
await czekajZapis(() => (JSON.parse(localStorage.getItem('szafki:projekt') || '{}').items || []).length === 2);
n = await numery();
ok('usunięcie D2 — D1:1 D3:3 (D3 bez zmiany)', n.nr === 'D1:1 D3:3', JSON.stringify(n));
await szafka('D1').click(); await page.waitForTimeout(400);
await page.getByTitle('Duplikuj tę szafkę').first().click();
await page.waitForTimeout(800);
await czekajZapis(() => (JSON.parse(localStorage.getItem('szafki:projekt') || '{}').items || []).length === 3);
n = await numery();
ok('kopia D1 — oryginał zostaje 1, kopia dostaje 4 (nie 2 po usuniętej)', /^D1:1 .*:4 D3:3$/.test(n.nr) && n.max === 4, JSON.stringify(n));
ok('kopia (aktywna) ma S4-01…', (await wiersze())[0]?.id === 'S4-01', (await wiersze())[0]?.id);
await page.getByTitle('Cofnij (Ctrl+Z)').first().click(); await page.waitForTimeout(400);
await page.getByTitle('Cofnij (Ctrl+Z)').first().click(); await page.waitForTimeout(600);
await czekajZapis(() => (JSON.parse(localStorage.getItem('szafki:projekt') || '{}').items || []).some((it) => it.cab.name === 'D2'));
n = await numery();
ok('Cofnij ×2 — wraca D1:1 D2:2 D3:3', n.nr === 'D1:1 D2:2 D3:3', JSON.stringify(n));

console.log('\n== naklejki ==');
await szafka('D1').click(); await page.waitForTimeout(400);
const lista1 = await wiersze();
await page.locator('[data-el="etykiety-otworz"]').click();
const okno = page.locator('[data-el="etykiety-okno"]');
await okno.waitFor();
const naklejki = () => okno.locator('[data-el="etykieta"]').evaluateAll((els) => els.map((e) => ({ id: e.dataset.id, szt: e.dataset.szt,
  name: e.querySelector('[data-el="etykieta-nazwa"]').textContent, wym: e.querySelector('[data-el="etykieta-wymiar"]').textContent,
  szafka: e.querySelector('[data-el="etykieta-szafka"]').textContent, tekst: e.innerText,
  krawedzie: [...e.querySelectorAll('[data-krawedz]')].map((l) => l.dataset.krawedz + l.dataset.oklejona).join(','),
  notatka: e.querySelector('[data-el="etykieta-notatka"]')?.textContent || '' })));
let et = await naklejki();
const ileC = et.filter((e) => /^C1-/.test(e.id)).length;
ok('cały projekt: naklejki szafek S1, S2, S3 i wspólny blat ciągu C1', ['S1-', 'S2-', 'S3-'].every((p) => et.some((e) => e.id.startsWith(p))) && ileC >= 1,
  [...new Set(et.map((e) => e.id.split('-')[0]))].join(','));
ok('licznik: „N naklejek na M arkuszach A4”', new RegExp(`^${et.length} naklej\\S+ na ${Math.ceil(et.length / 24)} arkusz`).test((await okno.locator('[data-el="etykiety-licznik"]').innerText()).trim()),
  await okno.locator('[data-el="etykiety-licznik"]').innerText());
await okno.locator('[data-el="etykiety-zakres"]').selectOption('szafka');
await page.waitForTimeout(300);
et = await naklejki();
const oczek = lista1.flatMap((r) => Array.from({ length: r.qty }, (_, k) => `${r.id}/${k + 1}`));
ok('„ta szafka”: naklejka na każdą sztukę z kolumny „Nr” (S1-01/1, S1-01/2…)', JSON.stringify(et.map((e) => `${e.id}/${e.szt}`)) === JSON.stringify(oczek),
  et.map((e) => `${e.id}/${e.szt}`).join(' ') + ' vs ' + oczek.join(' '));
const bok = et.find((e) => e.name === 'Bok');
const wBok = lista1.find((r) => r.name === 'Bok');
ok('naklejka „Bok”: wymiar z grubością, szafka D1, „szt. 1/2”', bok && bok.wym.replace(/\s/g, '') === `${wBok.a}×${wBok.b}×18mm` && bok.szafka === 'D1' && /szt\. 1\/2/.test(bok.tekst),
  bok && `${bok.wym} | ${bok.szafka} | ${bok.tekst.replace(/\n/g, ' ')}`);
ok('naklejka „Bok”: notatka z ulepszenia 14 („1) otwór na rurę”)', bok && /1\) otwór na rurę/.test(bok.notatka), bok && bok.notatka);
const drzwi = et.find((e) => /^Drzwi/.test(e.name));
ok('drzwi: szkic — wszystkie 4 krawędzie oklejone, „okleina: przód, tył, bok, bok”', drzwi && drzwi.krawedzie.split(',').every((k) => k.endsWith('1')) && /okleina: przód, tył, bok, bok/.test(drzwi.tekst),
  drzwi && drzwi.krawedzie);
const plecy = et.find((e) => /^Plecy/.test(e.name));
ok('plecy: szkic bez oklejonych krawędzi, „okleina: brak”', plecy && plecy.krawedzie.split(',').every((k) => k.endsWith('0')) && /okleina: brak/.test(plecy.tekst), plecy && plecy.krawedzie);
await okno.locator('[data-el="etykiety-start"]').fill('5');
await page.waitForTimeout(300);
const pola = await okno.locator('[data-el="etykiety-arkusz"]').first().evaluate((a) => [...a.children].slice(0, 5).map((c) => c.dataset.el));
ok('„Zacznij od naklejki nr 5” — 4 puste pola, potem naklejka', JSON.stringify(pola) === JSON.stringify(['etykieta-pusta', 'etykieta-pusta', 'etykieta-pusta', 'etykieta-pusta', 'etykieta']), JSON.stringify(pola));
await okno.locator('[data-el="etykiety-start"]').fill('1');
await okno.locator('[data-el="etykiety-zakres"]').selectOption('projekt');
await okno.locator('[data-el="etykiety-kolejnosc"]').selectOption('plyty');
await page.waitForTimeout(300);
const plyty = await okno.locator('[data-el="etykieta"]').evaluateAll((els) => els.map((e) => e.dataset.plyta));
const zmiany = plyty.filter((x, k) => k && x !== plyty[k - 1]).length;
ok('kolejność „po płytach” — każda płyta jednym blokiem', new Set(plyty).size >= 2 && zmiany === new Set(plyty).size - 1, `${zmiany} zmian, ${new Set(plyty).size} płyt: ${[...new Set(plyty)].join(' | ')}`);

// druk: same naklejki, bez zestawienia
await page.evaluate(() => { window.__druk = null; window.print = () => { const r = document.querySelector('.print-only');
  window.__druk = { naklejki: r ? r.querySelectorAll('[data-el="etykieta"]').length : -1, arkusze: r ? r.querySelectorAll('[data-el="etykiety-arkusz"]').length : -1,
    zestawienie: document.querySelectorAll('.rp-page').length }; }; });
const ileProj = await okno.locator('[data-el="etykieta"]').count();
await okno.locator('[data-el="etykiety-drukuj"]').click();
await page.waitForFunction(() => window.__druk, null, { timeout: 8000 }).catch(() => {});
const druk = await page.evaluate(() => window.__druk);
ok('„Drukuj naklejki” — w druku same naklejki (wszystkie, arkusze 24 szt.), bez stron zestawienia', druk && druk.naklejki === ileProj && druk.arkusze === Math.ceil(ileProj / 24) && druk.zestawienie === 0, JSON.stringify(druk));
await page.keyboard.press('Escape'); await page.waitForTimeout(300);
ok('Esc zamyka okno', (await okno.count()) === 0);

console.log('\n== PDF: kolumna „Nr” i numery na rysunku ==');
await page.evaluate(() => { window.__pdf = null; window.print = () => { const strony = [...document.querySelectorAll('.rp-page')];
  const s1 = strony.filter((s) => /D1/.test(s.firstElementChild?.textContent || ''));
  const tab = s1.map((s) => s.querySelector('table.rp-tbl')).find((t) => t && [...t.querySelectorAll('th')].some((th) => th.textContent === 'Nr'));
  window.__pdf = { nr: tab ? [...tab.querySelectorAll('[data-el="pdf-formatka-id"]')].map((td) => td.textContent + ' ' + td.closest('tr').cells[0].textContent.replace(/ \(notatka [\d, ]+\)$/, '')) : null,
    numer: s1.map((s) => s.querySelector('[data-el="pdf-szafka-numer"]')?.textContent || '').join(''),
    // tylko widoczne numery (bez miejsca na rysunku numer jest pustym napisem z `data-ukryty`)
    rysunek: s1.flatMap((s) => [...s.querySelectorAll('[data-el="formatka-id-rysunek"]:not([data-ukryty])')].filter((g) => g.textContent.trim() === g.dataset.id).map((g) => g.dataset.id)),
    rysunekD2: strony.filter((s) => /D2/.test(s.firstElementChild?.textContent || '')).flatMap((s) => [...s.querySelectorAll('.rp-widok')].slice(0, 1))
      .flatMap((w) => [...w.querySelectorAll('[data-el="formatka-id-rysunek"]:not([data-ukryty])')].filter((g) => g.textContent.trim() === g.dataset.id).map((g) => g.dataset.id)),
    naklejek: document.querySelectorAll('[data-el="etykieta"]').length }; }; });
await page.getByRole('button', { name: 'Zestawienie PDF', exact: true }).click();
await page.waitForFunction(() => window.__pdf, null, { timeout: 8000 }).catch(() => {});
const pdf = await page.evaluate(() => window.__pdf);
ok('PDF D1: kolumna „Nr” = lista w programie (id + nazwa)', pdf && JSON.stringify(pdf.nr) === JSON.stringify(lista1.map((r) => r.id + ' ' + r.name)), pdf && JSON.stringify(pdf.nr));
ok('PDF D1: „Numer szafki S1”', pdf && /Numer szafki S1\b/.test(pdf.numer), pdf && pdf.numer);
const idDrzwi = lista1.find((r) => /^Drzwi/.test(r.name))?.id, idBok = lista1.find((r) => r.name === 'Bok')?.id, idPolka = lista1.find((r) => /^Półka/.test(r.name))?.id;
const ileNa = (id) => (pdf ? pdf.rysunek.filter((x) => x === id).length : 0);
ok(`PDF D1: na rysunku drzwi ×2 (${idDrzwi}), boki ×2 (${idBok}), półka (${idPolka})`, ileNa(idDrzwi) === 2 && ileNa(idBok) === 2 && ileNa(idPolka) >= 1, pdf && pdf.rysunek.join(','));
// numery frontów z listy D2 (kolejność alfabetyczna od 2026-12-21: dziś S2-04 i S2-05)
const idFr = (mm) => w2.find((r) => /^Front szuflady/.test(r.name) && Number(String(r.a).replace(/\s/g, '')) === mm)?.id;
ok(`PDF D2, widok zamknięty: fronty szuflad 237 mm (${idFr(237)} ×2) i 236 mm (${idFr(236)}) — każdy z własnym numerem`,
  pdf && idFr(237) && idFr(236) && JSON.stringify([...pdf.rysunekD2].sort()) === JSON.stringify([idFr(237), idFr(237), idFr(236)].sort()),
  pdf && pdf.rysunekD2.join(','));
ok('zestawienie bez naklejek', pdf && pdf.naklejek === 0);

console.log('\n== zapis i wczytanie ==');
await page.reload({ waitUntil: 'networkidle' });
await page.getByText('Zapisz do pliku').first().waitFor();
await page.waitForTimeout(600);
n = await numery();
ok('po przeładowaniu numery bez zmian', n.nr === 'D1:1 D2:2 D3:3' && n.max >= 3, JSON.stringify(n));
ok('bez błędów JS', !errors.length, errors.join(' / '));

await b.close();
console.log(bledy ? `\nBLEDOW: ${bledy}` : '\nWszystko OK');
process.exit(bledy ? 1 : 0);
