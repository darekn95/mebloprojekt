/* Start strony „najpierw szkielet, potem rysunki” (uzytkownik 2026-12-08: wolny komputer, tablet, telefon).
   - zwykla przegladarka (localStorage): pierwszy rysunek to od razu zapisany projekt (nie pusty nowy, ktory zaraz znika);
   - pierwsza klatka: rysunek i uwagi sa, karty zamowienia jeszcze nie — w ich miejscu „Liczę formatki…”; zaraz potem dochodza;
   - makieta: ukryta kolumna kart technicznych dochodzi po starcie, „Wszystkie opcje” dzialaja;
   - artefakt (`window.storage`, asynchronicznie): nowy projekt, potem wczytany — jak dotad, karty dochodza po wczytaniu;
   - zapis nie do wczytania dalej zostawia kopie (pelny test: `zapis-uszkodzony`). Opis: opisy/start.md. */
import pw from './pw.mjs';
const { chromium } = pw;
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const errors = [];
const ok = (l, c, e = '') => console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
const NAZWA = 'Kuchnia Szkielet';

/* Obserwator od pierwszego skryptu strony: co widac w pierwszej klatce z aplikacja (`requestAnimationFrame` = ta klatka zostanie
   narysowana) — nazwa projektu w pasku, rysunek, karty zamowienia, zastepnik, znacznik `data-szkielet`. */
const OBSERWUJ = () => {
  window.__klatki = [];
  const krok = () => {
    const pole = document.querySelector('header input[placeholder="Projekt bez nazwy"]');
    if (pole) {
      window.__klatki.push({
        nazwa: pole.value,
        rysunek: !!document.querySelector('#rysunek svg'),
        makieta: !!document.querySelector('[data-el="makieta-szafka"]'),
        karty: !!document.querySelector('[data-el="karty-zamowienia"]'),
        czeka: !!document.querySelector('[data-el="karty-zamowienia-czeka"]'),
        uwagi: !!document.querySelector('[data-el="naglowek"]') && /Uwagi/.test(document.body.textContent || ''),
        szkielet: !!document.querySelector('[data-szkielet]'),
        kolumnaTech: !!document.querySelector('main > div'),
      });
    }
    if (window.__klatki.length < 400) requestAnimationFrame(krok);
  };
  requestAnimationFrame(krok);
};

const nowaStrona = async (init) => {
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 1000 } });
  if (init) await ctx.addInitScript(init.fn, init.arg);
  await ctx.addInitScript(OBSERWUJ);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/favicon|404|deoptimised/.test(m.text())) errors.push('[console] ' + m.text()); });
  return { ctx, page };
};

// projekt do testu: nowy projekt z nazwa i dwiema szafkami (przez interfejs, potem zapis z localStorage)
let ZAPIS;
{
  const { ctx, page } = await nowaStrona();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'networkidle' });
  await page.locator('header input[placeholder="Projekt bez nazwy"]').fill(NAZWA);
  await page.waitForTimeout(1500);
  ZAPIS = await page.evaluate(() => localStorage.getItem('szafki:projekt'));
  await ctx.close();
}
ok('projekt do testu zapisany', !!ZAPIS && JSON.parse(ZAPIS).name === NAZWA);

console.log('== zwykła przeglądarka: od razu zapisany projekt, karty zamówienia po pierwszej klatce ==');
{
  const { ctx, page } = await nowaStrona({ fn: ([z]) => { localStorage.setItem('szafki:projekt', z); localStorage.setItem('mp-tryb', 'techniczny'); }, arg: [ZAPIS] });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const k = await page.evaluate(() => window.__klatki);
  const pierwsza = k[0] || {};
  ok('pierwsza klatka z aplikacją ma już nazwę zapisanego projektu (bez pustego nowego projektu)', pierwsza.nazwa === NAZWA, JSON.stringify(pierwsza));
  ok('żadna klatka nie pokazała pustego projektu', k.every((x) => x.nazwa === NAZWA), [...new Set(k.map((x) => x.nazwa))].join(' | '));
  ok('pierwsza klatka: rysunek jest, karty zamówienia jeszcze nie, w ich miejscu „Liczę formatki…”',
    pierwsza.rysunek && !pierwsza.karty && pierwsza.czeka && pierwsza.szkielet, JSON.stringify(pierwsza));
  const pelna = k.findIndex((x) => x.karty);
  ok('karty zamówienia dochodzą zaraz potem (najwyżej kilka klatek)', pelna > 0 && pelna <= 6, 'klatka ' + pelna);
  ok('po starcie bez zastępnika i bez znacznika szkieletu', await page.locator('[data-el="karty-zamowienia-czeka"]').count() === 0
    && await page.locator('[data-szkielet]').count() === 0);
  ok('karta „Formatki do zamówienia” z tabelą', await page.locator('[data-el="karty-zamowienia"] table').count() > 0);
  ok('komunikat „wczytano zapisany projekt” jak dotąd', /wczytano zapisany projekt/.test(await page.locator('header[data-el="naglowek"]').innerText()));
  // autozapis bez zmian nie rusza zapisu (ten sam tekst), a zmiana idzie do zapisu jak dotad
  await page.waitForTimeout(1200);
  ok('bez zmian zapis zostaje ten sam', await page.evaluate(() => localStorage.getItem('szafki:projekt')) === ZAPIS);
  await page.locator('header input[placeholder="Projekt bez nazwy"]').fill(NAZWA + ' 2');
  await page.waitForTimeout(1500);
  ok('zmiana nazwy po starcie trafia do zapisu', JSON.parse(await page.evaluate(() => localStorage.getItem('szafki:projekt'))).name === NAZWA + ' 2');
  // Cofnij po starcie: pierwsza zmiana cofa sie do wczytanego projektu (start nie dokłada kroku historii)
  await page.locator('body').click({ position: { x: 5, y: 5 } }).catch(() => {});
  await page.keyboard.press('Control+z'); await page.waitForTimeout(600);
  ok('Ctrl+Z wraca do nazwy z zapisu', await page.locator('header input[placeholder="Projekt bez nazwy"]').inputValue() === NAZWA);
  await ctx.close();
}

console.log('== makieta szczegółowa: ukryta kolumna kart dochodzi po starcie ==');
{
  const { ctx, page } = await nowaStrona({ fn: ([z]) => { localStorage.setItem('szafki:projekt', z); localStorage.setItem('mp-tryb', 'szczegolowa'); }, arg: [ZAPIS] });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const k = await page.evaluate(() => window.__klatki);
  const pierwsza = k[0] || {};
  ok('pierwsza klatka: makieta z szafką, bez ukrytej kolumny kart technicznych', pierwsza.makieta && !pierwsza.kolumnaTech && pierwsza.nazwa === NAZWA, JSON.stringify(pierwsza));
  ok('po starcie kolumna kart jest (ukryta) i bez znacznika szkieletu', await page.locator('main > div').count() > 0 && await page.locator('[data-szkielet]').count() === 0);
  const pelne = page.locator('[data-el="mak-pelne-otworz"], button:has-text("Wszystkie opcje")').first();
  if (await pelne.count()) {
    await pelne.click(); await page.waitForTimeout(500);
    ok('„Wszystkie opcje” otwierają szufladę z kartami', await page.locator('[data-el="mak-pelne"]').isVisible());
    await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  } else ok('przycisk „Wszystkie opcje” w makiecie szczegółowej', false, 'brak przycisku');
  await ctx.close();
}

console.log('== artefakt (window.storage, asynchronicznie): jak dotąd nowy, potem wczytany ==');
{
  const ATRAPA = ([z]) => {
    const m = new Map([['szafki:projekt', z]]);
    const czekaj = () => new Promise((r) => setTimeout(r, 120));
    window.storage = {
      async get(k) { await czekaj(); return m.has(k) ? { key: k, value: m.get(k) } : null; },
      async set(k, v) { await czekaj(); m.set(k, v); return { key: k, value: v }; },
      async delete(k) { m.delete(k); return { key: k, deleted: true }; },
      async list() { return { keys: [...m.keys()] }; },
    };
    window.__atrapa = m;
    localStorage.setItem('mp-tryb', 'techniczny');
  };
  const { ctx, page } = await nowaStrona({ fn: ATRAPA, arg: [ZAPIS] });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  const k = await page.evaluate(() => window.__klatki);
  ok('po wczytaniu z magazynu nazwa zapisanego projektu', await page.locator('header input[placeholder="Projekt bez nazwy"]').inputValue() === NAZWA);
  const doWczytania = k.filter((x) => x.nazwa !== NAZWA);
  ok('przed wczytaniem (nowy projekt) karty zamówienia jeszcze nie rysowane', doWczytania.every((x) => !x.karty), doWczytania.length + ' klatek');
  ok('karty zamówienia po wczytaniu', await page.locator('[data-el="karty-zamowienia"] table').count() > 0 && await page.locator('[data-szkielet]').count() === 0);
  await ctx.close();
}

console.log('== zapis nie do wczytania — start od nowego projektu, kopia zostaje ==');
{
  const ZLY = '{"name":"Kuchnia Ani","items":[{"cab":{"W":600,';
  const { ctx, page } = await nowaStrona({ fn: ([z]) => { localStorage.setItem('szafki:projekt', z); localStorage.setItem('mp-tryb', 'techniczny'); }, arg: [ZLY] });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  ok('kopia uszkodzonego zapisu', await page.evaluate(() => localStorage.getItem('szafki:projekt-uszkodzony')) === ZLY);
  ok('pasek „nie dało się wczytać” i pełna strona', await page.locator('[data-el="zapis-uszkodzony"]').count() === 1
    && await page.locator('[data-el="karty-zamowienia"]').count() === 1);
  await ctx.close();
}

ok('bez błędów strony', errors.length === 0, errors.slice(0, 3).join(' | '));
await browser.close();
