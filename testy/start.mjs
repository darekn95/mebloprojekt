/* Test startowy — mały, stały, całkowicie fikcyjny projekt (`testy/dane/start.json`) na obu wersjach (zwykle i `STD=1`).

   Słowa Darka (2026-12-15): „jeden mały, stały i całkowicie fikcyjny plik projektu jako szybki test startowy”;
   „1) lodówka do zabudowy z frontem na prowadnicy, 2) jeden narożnik L, 3) oczekiwane wyniki zapisujemy osobno, a każdą
   ich zmianę uzasadniamy wpisem w DECYZJE.md lub BLEDY.md w tej samej zmianie”; „dorzuć jedną ścianę z drzwiami i lokalnym
   obniżeniem sufitu … Sprawdź, czy oba elementy zachowują wymiary i położenie po zapisie i ponownym wczytaniu w obu wersjach”.
   Plan i opis: `testy/plan-testu-startowego.md`; decyzje: `DECYZJE.md` 2026-12-15 („Test startowy”).

   Punkty (każdy z wypisanym czasem `CZAS <krok> <ms> ms`):
   1. import pliku przez „Wczytaj plik” — projekt w pamięci przeglądarki taki sam jak plik, bez błędów strony;
   2. Uwagi każdej szafki: dokładna lista błędów i ostrzeżeń jak w `start.oczekiwane.json` (znane błędy mają tam odnośnik do BLEDY);
   3. Plan: lista kontroli Planu, ciągi na ścianach (długość ściany = `wallW` ciągu), drzwi, obniżenie sufitu i okno w miejscu;
   4. raport PDF (`window.print` przechwycony): wiercenia, formatki i okucia każdej szafki, rozkrój — jak w oczekiwanych;
   5. CSV formatek (panel „korner”): liczba wierszy i suma kontrolna posortowanych wierszy;
   6. edycja: „Dolna 800” +100 mm — szerokie formatki tej szafki rosną o 100, inne szafki bez zmian w wierceniach i formatkach,
      ciąg dłuższy o 100, Uwagi bez nowych błędów;
   7. zapis: przeładowanie strony i zapis do pliku z ponownym wczytaniem — projekt bez zmian, drzwi i obniżenie z tymi samymi
      wymiarami i położeniem;
   8. „Wyślij do Claude” nie ma w żadnym buildzie testowym (jak `wyslij.mjs`).

   `ZRZUT=/sciezka.json` — zapisuje to, co test zobaczył, w kształcie pliku oczekiwań (do przejrzenia ręcznie; oczekiwań nie
   nadpisuje). Zmiana `start.oczekiwane.json` tylko z wpisem w DECYZJE.md albo BLEDY.md w tej samej zmianie. */
import pw from './pw.mjs';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
const TU = fileURLToPath(new URL('.', import.meta.url));
const ADRES = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const PLIK = TU + 'dane/start.json';
const PLIK_OCZ = process.env.START_OCZ || TU + 'dane/start.oczekiwane.json';   // inny plik tylko do sprawdzenia, czy test łapie zmianę
const DANE = JSON.parse(fs.readFileSync(PLIK, 'utf8'));
const OCZ = JSON.parse(fs.readFileSync(PLIK_OCZ, 'utf8'));
const ZRZUT = process.env.ZRZUT || '';

let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const T0 = Date.now(); let tk = T0;
const czas = (krok) => { const t = Date.now(); console.log(`CZAS ${krok} ${t - tk} ms`); tk = t; };
const js = (x) => JSON.stringify(x);
// pierwsza różnica dwóch list (do opisu błędu)
const roznica = (a, b) => {
  const A = a || [], B = b || [];
  for (let i = 0; i < Math.max(A.length, B.length); i++) if (js(A[i]) !== js(B[i])) return `poz. ${i + 1}: jest ${js(A[i])}, oczekiwane ${js(B[i])}`;
  return '';
};
// projekt bez pól, które zmieniają się same (aktywna szafka); reszta musi się zgadzać co do znaku
const bezZmiennych = (p) => { const q = JSON.parse(js(p)); delete q.active; return q; };
const pierwszaRoznicaObiektu = (a, b, sc = '') => {
  if (js(a) === js(b)) return '';
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    // kolejność kluczy się nie liczy (aplikacja przy wczytaniu układa pola po swojemu) — porównanie pole po polu
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const r = pierwszaRoznicaObiektu(a[k], b[k], sc + '.' + k); if (r) return r; }
    if (Array.isArray(a) === Array.isArray(b)) return '';
  }
  return `${sc}: ${js(a)?.slice(0, 120)} ≠ ${js(b)?.slice(0, 120)}`;
};

const widziane = { uwagi: {}, plan: {}, pdf: {}, csv: {}, edycja: {} };
const przegladarka = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
try {
  const ctx = await przegladarka.newContext({ viewport: { width: 1500, height: 1250 }, acceptDownloads: true });
  const page = await ctx.newPage();
  page.setDefaultTimeout(10000);
  const bledyStrony = [];
  page.on('pageerror', (e) => bledyStrony.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) bledyStrony.push('[konsola] ' + m.text()); });
  // czysta przeglądarka raz (nie przy każdym przeładowaniu), tryb techniczny — karty „Uwagi” i formatki jak w audycie projektu
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('start-czysto')) { sessionStorage.setItem('start-czysto', '1'); localStorage.clear(); localStorage.setItem('mp-tryb', 'techniczny'); }
  });
  await page.goto(ADRES, { waitUntil: 'networkidle' });
  czas('otwarcie');
  const stan = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt') || 'null'));
  const przycisk = (n) => page.getByRole('button', { name: n, exact: true });

  // ---------- 1. import ----------
  const wczytajPlik = async (sciezkaLubBufor, nazwa) => {
    const wej = page.locator('[data-el="wczytaj-plik"] input');
    if (typeof sciezkaLubBufor === 'string') await wej.setInputFiles(sciezkaLubBufor);
    else await wej.setInputFiles({ name: nazwa, mimeType: 'application/json', buffer: sciezkaLubBufor });
    const z = page.locator('[data-el="import-zastap"]');
    await z.waitFor({ timeout: 2500 }).then(() => z.click(), () => {});
  };
  await wczytajPlik(PLIK);
  await page.waitForFunction((n) => JSON.parse(localStorage.getItem('szafki:projekt') || '{}').name === n, DANE.name);
  await page.waitForTimeout(500);
  const poImporcie = await stan();
  ok('import: 3 pomieszczenia, 4 ciągi, 12 pozycji jak w pliku',
    poImporcie.rooms.length === OCZ.liczby.pomieszczenia && poImporcie.runs.length === OCZ.liczby.ciagi && poImporcie.items.length === OCZ.liczby.pozycje,
    `${poImporcie.rooms.length}/${poImporcie.runs.length}/${poImporcie.items.length}`);
  const rImport = pierwszaRoznicaObiektu(bezZmiennych(poImporcie), bezZmiennych(DANE));
  ok('import: projekt w przeglądarce taki sam jak plik (poza aktywną szafką)', !rImport, rImport);
  czas('import');

  // ---------- 2. Uwagi każdej szafki ----------
  const czytajUwagi = () => page.evaluate(() => {
    const sec0 = [...document.querySelectorAll('section')].find((s) => /^Uwagi/.test(s.querySelector('h2')?.textContent || ''));
    if (!sec0) return { bledy: [], ostrzezenia: [] };
    const sec = sec0.cloneNode(true); sec.style.position = 'absolute'; document.body.appendChild(sec);
    sec.querySelector('[data-el=uwagi-rozkroj]')?.remove(); const tekst = sec.innerText; sec.remove();
    const l = tekst.split('\n').map((x) => x.trim()).filter(Boolean), b = [], o = [];
    l.forEach((x, i) => { if (x === '×' && l[i + 1]) b.push(l[i + 1]); if (x === '!' && l[i + 1]) o.push(l[i + 1]); });
    return { bledy: b, ostrzezenia: o };
  });
  // szafka aktywna przez zapis w pamięci i przeładowanie (jak `audytprojektu.mjs`) — niezależne od pasków kart
  const aktywna = async (i) => {
    await page.evaluate((i) => { const p = JSON.parse(localStorage.getItem('szafki:projekt')); p.active = i; localStorage.setItem('szafki:projekt', JSON.stringify(p)); }, i);
    await page.reload({ waitUntil: 'networkidle' });
    await page.locator('section h2', { hasText: /^Uwagi/ }).first().waitFor();
    await page.waitForTimeout(250);
  };
  const wszystkieUwagi = async () => {
    const p = await stan(), out = {};
    for (let i = 0; i < p.items.length; i++) {
      await aktywna(i);
      const u = await czytajUwagi();
      if (u.bledy.length || u.ostrzezenia.length) out[p.items[i].cab.name] = u;
    }
    return out;
  };
  widziane.uwagi = await wszystkieUwagi();
  {
    const nazwy = new Set([...Object.keys(OCZ.uwagi), ...Object.keys(widziane.uwagi)]);
    for (const n of nazwy) {
      const w = widziane.uwagi[n] || { bledy: [], ostrzezenia: [] }, o = OCZ.uwagi[n] || { bledy: [], ostrzezenia: [] };
      ok(`Uwagi „${n}”: ${o.bledy.length} błędów, ${o.ostrzezenia.length} ostrzeżeń — dokładnie te`,
        js(w.bledy) === js(o.bledy) && js(w.ostrzezenia) === js(o.ostrzezenia),
        roznica(w.bledy, o.bledy) || roznica(w.ostrzezenia, o.ostrzezenia));
    }
    ok('Uwagi: pozostałe szafki bez błędów i ostrzeżeń', [...nazwy].every((n) => OCZ.uwagi[n] || !widziane.uwagi[n]));
  }
  czas('uwagi');

  // ---------- 3. Plan ----------
  const pokojA = DANE.rooms.find((r) => r.plan), planA = pokojA.plan;
  const indeksA = poImporcie.items.findIndex((it) => it.cab.name === OCZ.plan.szafka);
  await aktywna(indeksA);
  await przycisk('Plan pomieszczenia').click();
  const okno = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
  await okno.waitFor();
  await page.waitForTimeout(400);
  widziane.plan.kontrole = (await okno.locator('[aria-live="polite"] p').allInnerTexts()).map((x) => x.trim()).filter(Boolean);
  ok(`Plan: kontrole Planu dokładnie jak oczekiwane (${OCZ.plan.kontrole.length})`, js(widziane.plan.kontrole) === js(OCZ.plan.kontrole),
    roznica(widziane.plan.kontrole, OCZ.plan.kontrole));
  ok('Plan: brak fałszywego „Narożnik L nachodzi na Narożnik L — ramię” (ta sama szafka, BLEDY 2026-12-15)',
    !widziane.plan.kontrole.some((x) => /Narożnik L.*nachodzi na „Narożnik L — ramię”/.test(x)));
  await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  if (await okno.isVisible()) { const z = przycisk('Zamknij'); if (await z.count()) await z.first().click(); }
  // ściany planu: długość z punktów, ciąg na ścianie ma tę samą długość ściany (`wallW`) — Plan ↔ rysunek
  const pts = planA.points, dl = (i) => Math.round(Math.hypot(pts[(i + 1) % pts.length].x - pts[i].x, pts[(i + 1) % pts.length].y - pts[i].y));
  const scianaNr = (wallId) => pts.findIndex((q) => q.id === wallId);
  widziane.plan.sciany = pts.map((q, i) => dl(i));
  ok(`Plan: ściany ${OCZ.plan.sciany.join(' / ')} mm`, js(widziane.plan.sciany) === js(OCZ.plan.sciany), js(widziane.plan.sciany));
  for (const [runId, len] of Object.entries(OCZ.plan.ciagi)) {
    const r = poImporcie.runs.find((x) => x.id === runId);
    ok(`Plan ↔ rysunek: ciąg „${r?.name}” (${runId}) — ściana ${len} mm w Planie i w ciągu (wallW)`, r && r.wallW === len && planA.sync?.[runId] === len,
      `wallW ${r?.wallW}, plan ${planA.sync?.[runId]}`);
  }
  czas('plan');

  // drzwi, obniżenie, okno — te same pola po każdym zapisie
  const pozycjeElementow = (p) => {
    const pl = p.rooms.find((r) => r.id === pokojA.id)?.plan || {};
    const drzwi = (pl.openings || []).find((o) => o.kind === 'przejście'), okn = (pl.openings || []).find((o) => o.kind === 'okno');
    const obn = (pl.fixtures || []).find((f) => f.kind === 'soffit');
    const wybierz = (o, pola) => o ? Object.fromEntries(pola.map((k) => [k, o[k]])) : null;
    return {
      drzwi: drzwi && { sciana: scianaNr(drzwi.wallId) + 1, ...wybierz(drzwi, ['at', 'w', 'h', 'z', 'obrysW', 'skrzydlo']) },
      obnizenie: obn && { sciana: scianaNr(obn.wallId) + 1, ...wybierz(obn, ['at', 'w', 'h', 'z', 'depth', 'angle', 'shape']) },
      okno: okn && { sciana: scianaNr(okn.wallId) + 1, ...wybierz(okn, ['at', 'w', 'h', 'z']) },
    };
  };
  const sprawdzElementy = (p, kiedy) => {
    const e = pozycjeElementow(p);
    widziane.plan.elementy = widziane.plan.elementy || e;
    for (const k of ['drzwi', 'obnizenie', 'okno']) {
      ok(`${kiedy}: ${k} — ściana ${OCZ.plan.elementy[k].sciana}, wymiary i położenie bez zmian`, js(e[k]) === js(OCZ.plan.elementy[k]),
        `${js(e[k])} ≠ ${js(OCZ.plan.elementy[k])}`);
    }
  };
  sprawdzElementy(poImporcie, 'po imporcie');

  // ---------- 4. raport PDF ----------
  const raport = async () => {
    await page.evaluate(() => {
      window.__startRaport = null;
      window.print = () => {
        const r = document.querySelector('.print-only'); if (!r) { window.__startRaport = { brak: true }; return; }
        const tab = [...r.querySelectorAll('table')].map((t) => ({
          th: [...t.querySelectorAll('thead th')].map((x) => x.textContent.trim()),
          w: [...t.querySelectorAll('tbody tr')].map((tr) => [...tr.children].map((td) => td.textContent.trim().replace(/\s+/g, ' '))),
        }));
        window.__startRaport = { tab, dlugosc: r.innerText.length };
      };
    });
    await przycisk('Zestawienie PDF').click();
    await page.waitForFunction(() => window.__startRaport, null, { timeout: 15000 });
    const r = await page.evaluate(() => window.__startRaport);
    /* kolejność w raporcie: karta szafki = formatki, okucia, wiercenia (nazwa szafki dopiero w nagłówku wierceń); po kartach
       pomieszczenia — zestawienie formatek („Element | Szafka | …”) i okuć; na końcu rozkrój */
    const out = { wiercenia: {}, formatki: {}, okucia: {}, zestawienia: [], rozkroj: [] };
    let bufor = [], suma = null;
    for (const t of r.tab || []) {
      const h = t.th.join('|'), wiersze = t.w.map((x) => x.join(' | '));
      const m = /^(.*) — wiercenia$/.exec(t.th[0] || '');
      if (m) { out.wiercenia[m[1]] = t.w.map((x) => x.slice(0, 3).join(' | ')); bufor.forEach(([k, w]) => { out[k][m[1]] = w; }); bufor = []; }
      else if (/^Element\|Szafka\|Płyta/.test(h)) { suma = { formatki: t.w.length, okucia: null }; out.zestawienia.push(suma); bufor = []; }
      else if (/^Produkt\|Specyfikacja\|Ilość/.test(h) && suma) { suma.okucia = wiersze; suma = null; }
      else if (/^Element\|Płyta\|Długość/.test(h)) bufor.push(['formatki', wiersze]);
      else if (/^Produkt\|Specyfikacja\|Ilość/.test(h)) bufor.push(['okucia', wiersze]);
      else if (/^Płyta\|Arkusz/.test(h)) out.rozkroj = t.w.map((x) => x.slice(0, 3).join(' | '));
    }
    out.bezSzafki = bufor.length;   // tabele bez nagłówka wierceń za nimi — w tym projekcie 0
    return { out, brak: !!r.brak };
  };
  const { out: pdf, brak: bezRaportu } = await raport();
  widziane.pdf = pdf;
  ok('PDF: raport powstał', !bezRaportu);
  ok(`PDF: wiercenia ${Object.keys(OCZ.pdf.wiercenia).length} szafek, te same nazwy`, js(Object.keys(pdf.wiercenia)) === js(Object.keys(OCZ.pdf.wiercenia)),
    js(Object.keys(pdf.wiercenia)));
  for (const n of Object.keys(OCZ.pdf.wiercenia)) {
    ok(`PDF: wiercenia „${n}” (${OCZ.pdf.wiercenia[n].length} wierszy)`, js(pdf.wiercenia[n]) === js(OCZ.pdf.wiercenia[n]), roznica(pdf.wiercenia[n], OCZ.pdf.wiercenia[n]));
    ok(`PDF: formatki „${n}” (${(OCZ.pdf.formatki[n] || []).length} wierszy)`, js(pdf.formatki[n]) === js(OCZ.pdf.formatki[n]), roznica(pdf.formatki[n], OCZ.pdf.formatki[n]));
    ok(`PDF: okucia „${n}” (${(OCZ.pdf.okucia[n] || []).length} wierszy)`, js(pdf.okucia[n]) === js(OCZ.pdf.okucia[n]), roznica(pdf.okucia[n], OCZ.pdf.okucia[n]));
  }
  ok('PDF: każda tabela formatek i okuć przypisana do szafki albo zestawienia', pdf.bezSzafki === 0, String(pdf.bezSzafki));
  ok(`PDF: zestawienia pomieszczeń (${OCZ.pdf.zestawienia.length}) — liczba formatek i okucia jak oczekiwane`, js(pdf.zestawienia) === js(OCZ.pdf.zestawienia),
    roznica(pdf.zestawienia, OCZ.pdf.zestawienia));
  ok(`PDF: rozkrój (${OCZ.pdf.rozkroj.length} płyty)`, js(pdf.rozkroj) === js(OCZ.pdf.rozkroj), roznica(pdf.rozkroj, OCZ.pdf.rozkroj));
  czas('pdf');

  // ---------- 5. CSV formatek ----------
  const csv = async () => {
    // dwa panele (karta szafki i karta całego projektu, wspólny przełącznik) — bierzemy ostatni: formatki całego projektu
    const panel = page.locator('[data-el=korner]').last();
    if (!(await panel.isVisible())) await page.locator('[data-el=korner-otworz]').last().click();
    await panel.locator('[data-el=korner-tekst]').click();
    const t = await panel.locator('[data-el=korner-csv]').inputValue();
    await panel.locator('[data-el=korner-tekst]').click();
    await page.locator('[data-el=korner-otworz]').last().click();
    const w = t.trim().split(/\r?\n/);
    return { wiersze: w.length, suma: createHash('sha256').update([...w].sort().join('\n')).digest('hex').slice(0, 16) };
  };
  widziane.csv = await csv();
  ok(`CSV: ${OCZ.csv.wiersze} wierszy, suma kontrolna ${OCZ.csv.suma}`, js(widziane.csv) === js(OCZ.csv), js(widziane.csv));
  czas('csv');

  // ---------- 6. edycja: szerokość +100 ----------
  const E = OCZ.edycja;
  const iE = (await stan()).items.findIndex((it) => it.cab.name === E.szafka);
  await aktywna(iE);
  const przed = await stan();
  const korpus = page.locator('section').filter({ has: page.locator('h2', { hasText: /^Korpus$/ }) }).first();
  const pole = korpus.locator('label').filter({ hasText: /^Szerokość/ }).locator('input').first();
  await pole.fill(String(przed.items[iE].cab.W + 100)); await pole.press('Tab');
  await page.waitForFunction(([i, w]) => JSON.parse(localStorage.getItem('szafki:projekt')).items[i].cab.W === w, [iE, przed.items[iE].cab.W + 100]);
  await page.waitForTimeout(500);
  const po = await stan();
  const sumaCiagu = (p, runId) => p.items.filter((it) => it.runId === runId).reduce((a, it) => a + (Number(it.cab.W) || 0), 0);
  const runE = przed.items[iE].runId;
  widziane.edycja = { szafka: E.szafka, ciagPrzed: sumaCiagu(przed, runE), ciagPo: sumaCiagu(po, runE) };
  ok(`edycja: „${E.szafka}” ${przed.items[iE].cab.W} → ${przed.items[iE].cab.W + 100}, ciąg ${runE} dłuższy o 100 mm`,
    widziane.edycja.ciagPo - widziane.edycja.ciagPrzed === 100, js(widziane.edycja));
  ok('edycja: inne szafki bez zmian w danych', po.items.every((it, i) => i === iE || js(it) === js(przed.items[i])));
  const { out: pdf2 } = await raport();
  const inneW = Object.keys(pdf.wiercenia).filter((n) => n !== E.szafka);
  ok('edycja: wiercenia innych szafek bez zmian', inneW.every((n) => js(pdf2.wiercenia[n]) === js(pdf.wiercenia[n])),
    inneW.filter((n) => js(pdf2.wiercenia[n]) !== js(pdf.wiercenia[n])).join(', '));
  ok('edycja: formatki innych szafek bez zmian', inneW.every((n) => js(pdf2.formatki[n]) === js(pdf.formatki[n])),
    inneW.filter((n) => js(pdf2.formatki[n]) !== js(pdf.formatki[n])).join(', '));
  // formatki tej szafki: rosną dokładnie o 100 te, które są w oczekiwanych (wymiar szerokości szafki), reszta bez zmian
  widziane.edycja.formatkiPo = pdf2.formatki[E.szafka];
  ok(`edycja: formatki „${E.szafka}” po zmianie — dokładnie jak oczekiwane (szerokie +100)`, js(pdf2.formatki[E.szafka]) === js(E.formatkiPo),
    roznica(pdf2.formatki[E.szafka], E.formatkiPo));
  const uE = await czytajUwagi();
  ok(`edycja: Uwagi „${E.szafka}” bez nowych błędów`, uE.bledy.length === (OCZ.uwagi[E.szafka]?.bledy.length || 0), uE.bledy.join(' | '));
  czas('edycja');

  // ---------- 7. zapis: przeładowanie, plik ----------
  const przedZapisem = await stan();
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(400);
  const poPrzeladowaniu = await stan();
  const rP = pierwszaRoznicaObiektu(bezZmiennych(poPrzeladowaniu), bezZmiennych(przedZapisem));
  ok('przeładowanie: projekt bez zmian', !rP, rP);
  sprawdzElementy(poPrzeladowaniu, 'po przeładowaniu');
  const [pobrany] = await Promise.all([page.waitForEvent('download', { timeout: 8000 }), przycisk('Zapisz do pliku').first().click()]);
  const tekst = fs.readFileSync(await pobrany.path(), 'utf8');
  const zPliku = JSON.parse(tekst);
  const rZ = pierwszaRoznicaObiektu(bezZmiennych(zPliku), bezZmiennych(przedZapisem));
  ok(`zapis do pliku: „${pobrany.suggestedFilename()}” — ten sam projekt`, !rZ, rZ);
  sprawdzElementy(zPliku, 'w zapisanym pliku');
  // wczytanie zapisanego pliku na czystej stronie (inny projekt w pamięci, żeby import naprawdę coś zmienił)
  await page.evaluate(() => { localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'Inny', active: 0, items: [{ cab: { name: 'X', W: 500, H: 720, D: 550 } }] })); });
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(300);
  await wczytajPlik(Buffer.from(tekst), 'start-zapis.json');
  await page.waitForFunction((n) => JSON.parse(localStorage.getItem('szafki:projekt') || '{}').name === n, DANE.name);
  await page.waitForTimeout(400);
  const ponownie = await stan();
  const rW = pierwszaRoznicaObiektu(bezZmiennych(ponownie), bezZmiennych(przedZapisem));
  ok('ponowne wczytanie zapisanego pliku: ten sam projekt', !rW, rW);
  sprawdzElementy(ponownie, 'po ponownym wczytaniu');
  czas('zapis');

  // ---------- 8. wersje ----------
  ok('„Wyślij do Claude” nie ma w buildzie testowym', (await przycisk('Wyślij do Claude').count()) === 0);
  ok('strona bez błędów (pageerror, konsola)', !bledyStrony.length, bledyStrony.join(' | ').slice(0, 300));
} finally {
  await przegladarka.close();
  if (ZRZUT) fs.writeFileSync(ZRZUT, JSON.stringify(widziane, null, 1));
}
console.log(`CZAS razem ${Date.now() - T0} ms`);
process.exitCode = bledy ? 1 : 0;
