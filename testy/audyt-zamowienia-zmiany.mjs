/* Ulepszenie 18 (Darek 2026-12-16: „18 do zrobienia fajny pomysł”, propozycja GPT „Różnice między wersjami PDF i listy części”):
   - przycisk „Zamówienia” (`zamowienia-otworz`), okno `zamowienia-okno`; „Zapisz jako zamówione” (`zamowienie-zapisz`) zapisuje
     w projekcie `zamowienia` (formatki z blatami i okucia całego projektu, data) — „Zamówienie 1 — dd.mm.rrrr”;
   - zaraz po zapisie zmian nie ma (wszystko „bez zmian”);
   - po zmianach (półka więcej i głębsza D1, D2 węższa, D3 usunięta): nowe — półka D1, zmienione — formatki D2 „przytnij starą”,
     głębsze formatki D1 „nowa sztuka — stara za mała”, niepotrzebne — wszystkie formatki D3, okucia: zawiasy „−”, kołki „+4”;
   - Darek 2026-12-17 („Przytnij starą”): przycinane ze starych nie idą do zamówienia — plik dla Kornera z „nowe + zmienione
     «nowa sztuka»” (`roznice-korner`, `KornerPanel`), podsumowanie z podziałem; druk zmian (`druk-zmian`, bez stron zestawienia);
   - drugie zamówienie — bez zmian; „Co się zmieniło” przy pierwszym wraca do zmian; usunięcie z potwierdzeniem;
   - zamówienia zostają po przeładowaniu (zapis i `loadProject`), zły wpis z pliku jest pomijany; Esc zamyka. */
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

const PL = { on: true, height: 100, mode: 'under', setback: 0 };
const dol = (name, cols, o = {}) => ({ cab: { name, W: 600, H: 720, D: 570, plinth: PL, legs: { on: true, height: 100 },
  levels: [{ h: null, cols }], ...o }, runId: 'A', roomId: 'p1', offset: 0 });
const P = { name: 'Zamowienia', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }],
  runs: [{ id: 'A', name: 'Ściana A', roomId: 'p1', wallW: null, gap: 0, mountY: 0, H: 720, D: 570, plinth: PL, worktop: true, corner: null }],
  items: [
    dol('D1', [{ kind: 'doors', doors: 2, w: null, shelfTargets: [null, null] }]),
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
const czekajZapis = (f, a) => page.waitForFunction(f, a, { timeout: 8000 }).catch(() => {});
const okno = page.locator('[data-el="zamowienia-okno"]');
const otworz = async () => { await page.locator('[data-el="zamowienia-otworz"]').click(); await okno.waitFor(); await page.waitForTimeout(300); };
const podsum = () => okno.locator('[data-el="roznice-podsumowanie"]').innerText();
const wierszeT = (el) => okno.locator(`[data-el="${el}"]`).evaluateAll((tr) => tr.map((r) => [...r.cells].map((c) => c.innerText.trim())));
const suma = (l, i) => l.reduce((x, r) => x + Number(r[i]), 0);

console.log('\n== zapis zamówienia ==');
await otworz();
ok('okno „Zamówienia i zmiany”, bez zapisanych zamówień', /brak zapisanych zamówień/.test(await okno.innerText()) && (await okno.locator('[data-el="roznice"]').count()) === 0);
await okno.locator('[data-el="zamowienie-zapisz"]').click();
await czekajZapis(() => (JSON.parse(localStorage.getItem('szafki:projekt') || '{}').zamowienia || []).length === 1);
let p = await zapis();
const z1 = (p.zamowienia || [])[0] || { formatki: [], okucia: [] };
const sztuk = (g) => z1.formatki.filter((w) => !g || w.g === g).reduce((x, w) => x + w.qty, 0);
const li = okno.locator('[data-el="zamowienie"]');
ok('na liście „Zamówienie 1 — dd.mm.rrrr”', (await li.count()) === 1 && /Zamówienie 1 — \d\d\.\d\d\.\d{4}/.test(await li.first().innerText()), await li.first().innerText().catch(() => ''));
ok('w projekcie: formatki szafek S1–S3, płyty ciągu (blat), okucia', ['S1', 'S2', 'S3'].every((g) => sztuk(g) > 0)
  && z1.formatki.some((w) => /^C:A:/.test(w.g) && w.mk === 'worktop') && z1.okucia.some((h) => /Zawias/.test(h.name)),
  [...new Set(z1.formatki.map((w) => w.g))].join(', '));
ok(`zaraz po zapisie bez zmian (${sztuk()} szt.)`, (await podsum()).startsWith(`Nowe: 0 szt., zmienione: 0 szt., niepotrzebne: 0 szt., bez zmian: ${sztuk()} szt.; okucia: bez zmian`), await podsum());
await page.keyboard.press('Escape'); await page.waitForTimeout(300);
ok('Esc zamyka okno', (await okno.count()) === 0);

console.log('\n== zmiany w projekcie: półka więcej i głębsza D1, D2 węższa, D3 usunięta ==');
p = await zapis();
p.items[0].cab.levels[0].cols[0].shelfTargets = [null, null, null];
p.items[1].cab.W = 500;
p.items[0].cab.D = 600;   // D1 głębsza — boki, wieniec, dno, półki: stara za mała
p.items.splice(2, 1);
p.active = 0;
p.zamowienia.push({ nr: 'zle' });   // zły wpis z pliku — pomijany
await page.evaluate((q) => localStorage.setItem('szafki:projekt', JSON.stringify(q)), p);
await page.reload({ waitUntil: 'networkidle' });
await page.getByText('Zapisz do pliku').first().waitFor();
await page.waitForTimeout(800);
await otworz();
ok('po wczytaniu jedno zamówienie (zły wpis pominięty)', (await li.count()) === 1);
const nowe = await wierszeT('roznica-nowa'), zm = await wierszeT('roznica-zmieniona'), zbedne = await wierszeT('roznica-niepotrzebna'), okc = await wierszeT('roznica-okucie');
ok('nowe: półka D1 × 1, nic z D2', nowe.some((r) => r[0] === 'D1' && /^Półka/.test(r[1]) && r[5] === '1') && !nowe.some((r) => r[0] === 'D2'), JSON.stringify(nowe));
const zmD2 = zm.filter((r) => r[0] === 'D2');
ok('zmienione: formatki D2 (wieniec / dno, fronty…), każda „przytnij starą” (nie do zamówienia)', zmD2.length >= 3 && zmD2.every((r) => /^przytnij starą/.test(r[5])), JSON.stringify(zmD2.slice(0, 4)));
const zmD1 = zm.filter((r) => r[0] === 'D1');
ok('zmienione: głębsze formatki D1 (bok…) — „nowa sztuka — stara za mała”', zmD1.some((r) => /^Bok/.test(r[1]) && r[5] === 'nowa sztuka — stara za mała'), JSON.stringify(zmD1.slice(0, 4)));
const trybyZm = await okno.locator('[data-el="roznica-zmieniona"]').evaluateAll((els) => els.map((e) => e.dataset.tryb));
ok('wiersz zmienionej ma tryb (przytnij / nowa)', trybyZm.length === zm.length && trybyZm.includes('przytnij') && trybyZm.includes('nowa'), JSON.stringify(trybyZm));
ok('zmienione: było 600 szer. → jest 100 mm mniej (front szuflady 596 → 496)', zmD2.some((r) => /^Front szuflady/.test(r[1]) && /\b596 ×|× 596\b/.test(r[2]) && /\b496 ×|× 496\b/.test(r[3])), JSON.stringify(zmD2.filter((r) => /Front/.test(r[1]))));
ok(`niepotrzebne: wszystkie formatki D3 (${sztuk('S3')} szt.)`, suma(zbedne.filter((r) => r[0] === 'D3'), 4) === sztuk('S3'), JSON.stringify(zbedne.filter((r) => r[0] === 'D3')));
ok('okucia: zawiasy „−”, kołki „+4”', okc.some((r) => /Zawias/.test(r[0]) && /^−/.test(r[3])) && okc.some((r) => /Kołek|kołek/.test(r[0]) && /^\+4 /.test(r[3])), JSON.stringify(okc));
const zmNowa = zm.filter((r) => /^nowa sztuka/.test(r[5])), zmPrzytnij = zm.filter((r) => /^przytnij starą/.test(r[5]));
const doKornera = suma(nowe, 5) + suma(zmNowa, 4);
ok('do Kornera mniej niż nowe + wszystkie zmienione (przycinane ze starych nie idą)', doKornera < suma(nowe, 5) + suma(zm, 4) && suma(zmPrzytnij, 4) > 0);
const kor = okno.locator('[data-el="roznice-korner"]');
ok(`plik dla Kornera: nowe + zmienione „nowa sztuka” (${doKornera} szt.), panel Kornera`, (await kor.innerText()).includes(`(${doKornera} szt.`) && (await kor.locator('[data-el="korner"]').count()) === 1,
  (await kor.innerText()).slice(0, 120));
ok('podsumowanie zgodne z tabelami (z podziałem zmienionych)', (await podsum()).startsWith(`Nowe: ${suma(nowe, 5)} szt., zmienione: ${suma(zm, 4)} szt. (przyciąć ze starej: ${suma(zmPrzytnij, 4)}, nowa sztuka: ${suma(zmNowa, 4)}), niepotrzebne: ${suma(zbedne, 4)} szt.`), await podsum());

console.log('\n== druk zmian ==');
await page.evaluate(() => { window.__druk = null; window.print = () => { const d = document.querySelector('[data-el="druk-zmian"]');
  window.__druk = { jest: !!d, tytul: d ? d.querySelector('h1').textContent : '', nowe: d ? d.querySelectorAll('[data-el="roznica-nowa"]').length : 0,
    zm: d ? d.querySelectorAll('[data-el="roznica-zmieniona"]').length : 0, strony: document.querySelectorAll('.rp-page').length }; }; });
await okno.locator('[data-el="roznice-drukuj"]').click();
await page.waitForFunction(() => window.__druk, null, { timeout: 8000 }).catch(() => {});
const druk = await page.evaluate(() => window.__druk);
ok('„Drukuj zmiany” — same zmiany od zamówienia 1 (bez stron zestawienia)', druk && druk.jest && /zmiany od: Zamówienie 1/.test(druk.tytul)
  && druk.nowe === nowe.length && druk.zm === zm.length && druk.strony === 1, JSON.stringify(druk));

console.log('\n== drugie zamówienie, wybór, usunięcie ==');
await okno.locator('[data-el="zamowienie-zapisz"]').click();
await czekajZapis(() => (JSON.parse(localStorage.getItem('szafki:projekt') || '{}').zamowienia || []).length === 2);
await page.waitForTimeout(300);
ok('„Zamówienie 2” wybrane, bez zmian', (await li.count()) === 2 && (await okno.locator('[data-el="roznice"]').getAttribute('data-nr')) === '2'
  && /^Nowe: 0 szt., zmienione: 0 szt., niepotrzebne: 0 szt./.test(await podsum()), await podsum());
await li.nth(0).locator('[data-el="zamowienie-porownaj"]').click(); await page.waitForTimeout(300);
ok('„Co się zmieniło” przy zamówieniu 1 — znów zmiany', (await okno.locator('[data-el="roznice"]').getAttribute('data-nr')) === '1' && (await wierszeT('roznica-nowa')).length === nowe.length);
await li.nth(1).locator('[data-el="zamowienie-usun"]').click();
await li.nth(1).locator('[data-el="zamowienie-usun-tak"]').click();
await czekajZapis(() => (JSON.parse(localStorage.getItem('szafki:projekt') || '{}').zamowienia || []).length === 1);
ok('usunięcie z potwierdzeniem: zostaje zamówienie 1', (await li.count()) === 1 && (await li.first().getAttribute('data-nr')) === '1');

console.log('\n== po przeładowaniu ==');
await page.reload({ waitUntil: 'networkidle' });
await page.getByText('Zapisz do pliku').first().waitFor();
await page.waitForTimeout(600);
await otworz();
ok('zamówienie 1 zostaje, zmiany te same', (await li.count()) === 1 && (await wierszeT('roznica-niepotrzebna')).length === zbedne.length);
await page.keyboard.press('Escape'); await page.waitForTimeout(200);
ok('bez błędów JS', !errors.length, errors.join(' / '));

await b.close();
console.log(bledy ? `\nBLEDOW: ${bledy}` : '\nWszystko OK');
process.exit(bledy ? 1 : 0);
