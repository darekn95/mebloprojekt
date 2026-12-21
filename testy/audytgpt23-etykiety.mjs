/* N341, N349, N350, N359 — etykiety dostępności i kontrola działania. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => {
  if (!c) bledy++;
  console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
};

try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1250 }, acceptDownloads: true });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    window.__mpKartyOsobno = false;
    localStorage.setItem('mp-tryb', 'techniczny');
    window.storage={
      async get(k){const value=localStorage.getItem(k);return value==null?null:{value};},
      async set(k,v){
        if(k==='szafki:projekt'&&window.qaOpoznij){
          window.qaOpoznij=false;
          await new Promise(resolve=>{window.qaZwolnij=resolve;});
        }
        localStorage.setItem(k,v);
      }
    };
    localStorage.setItem('szafki:projekt', JSON.stringify({
      name: 'QA etykiety', active: 0,
      items: [{ cab: { name: 'S1', W: 640, H: 720, D: 560, back: 'hdf', nadstawka: true,
        levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] },
        mat: { board: { name: 'Płyta', thickness: 18, color: '#d8c3a0' } } }],
    }));
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  const card = name => page.locator('section').filter({ has: page.getByRole('heading', { name, exact: true }) }).first();
  const rozwin = async c => {
    const b = c.locator('header button[title="Rozwiń sekcję"]');
    if (await b.count()) await b.first().click();
  };
  const button = page.getByRole('button', { name: 'Zapisz do pliku', exact: true });
  const [file] = await Promise.all([page.waitForEvent('download'), button.click()]);
  ok('N341 zapis nadal pobiera ten sam JSON', file.suggestedFilename() === 'QA etykiety.json');
  const status = page.locator('[role=status]').filter({ hasText: /zapisano plik QA etykiety\.json/ });
  ok('N341 potwierdzenie jest ogłaszane przez status', (await status.count()) === 1);

  const plyty = page.locator('#karta-plyty');
  await rozwin(plyty);
  const etykiety = await plyty.locator('input[type=color]').evaluateAll(inputs => inputs.map(e => e.getAttribute('aria-label')));
  ok('N349 próbki korpusu i pleców mają różne nazwy', etykiety.includes('Kolor materiału — korpus') && etykiety.includes('Kolor materiału — plecy'), JSON.stringify(etykiety));

  const f = card('Formatki do zamówienia');
  const kornerButton = page.locator('[data-el=korner-otworz]').first();
  if (!(await kornerButton.isVisible())) await rozwin(f);
  await kornerButton.click();
  const rows = page.locator('[data-el=korner-plyta]');
  const names = await rows.evaluateAll(rr => rr.map(r => [r.dataset.mat,
    ...['kod', 'plik', 'obrzeze'].map(k => r.querySelector('[data-el="korner-' + k + '"]')?.getAttribute('aria-label') ?? null)]));
  ok('N350 symbole i przełączniki nazwane według konkretnego materiału', names.length >= 2 &&
    names.every(([n, symbol, checkbox, edge]) => symbol === 'Symbol arkusza — ' + n && checkbox === 'Eksportuj do Korner Go — ' + n
      && (edge == null || edge === 'Kod obrzeża — ' + n)), JSON.stringify(names));
  const cb = rows.first().locator('[data-el=korner-plik]');
  const przed = await cb.isChecked();
  await cb.click();
  ok('N350 kontrola: przełącznik nadal zmienia wyłącznie swój stan', (await cb.isChecked()) !== przed);
  await cb.click();

  const uwagi = card('Uwagi');
  const uwaga = uwagi.locator('li').filter({ hasText: /Nadstawka stoi na szafie/ });
  const przeczytaj = uwaga.getByTitle('Oznacz jako przeczytane');
  const a = await przeczytaj.ariaSnapshot();
  await przeczytaj.click();
  await uwagi.getByRole('button', { name: /Przeczytane \(/ }).click();
  const przywroc = uwaga.getByTitle('Oznacz jako nieprzeczytane');
  const b = await przywroc.ariaSnapshot();
  ok('N359 czytnik odróżnia oznacz jako przeczytane i przywróć', /Oznacz jako przeczytane/.test(a) && /Oznacz jako nieprzeczytane/.test(b) && a !== b, a + ' / ' + b);
  await page.evaluate(() => { window.qaOpoznij=true; });
  await przywroc.click();
  ok('N359 kontrola: akcja odwrotna przywraca uwagę', (await przeczytaj.count()) > 0);
  await page.waitForFunction(()=>typeof window.qaZwolnij==='function');
  await page.evaluate(() => { URL.createObjectURL = () => { throw new Error('test: niedostępne pobieranie'); }; });
  await button.click();
  const komunikat=/nie udało się pobrać pliku — skopiuj tekst projektu/;
  const fallback = page.locator('[role=status]').filter({hasText:komunikat});
  await fallback.waitFor({state:'attached'});
  await page.evaluate(()=>window.qaZwolnij());
  await page.locator('[data-el=naglowek]').getByText(/^zapisano \d{2}:\d{2}/).waitFor();
  ok('N341 nieudane pobieranie ogłasza instrukcję również po zakończeniu opóźnionego autozapisu', (await fallback.count()) === 1);
  const kopia=page.getByRole('heading',{name:'Kopia projektu'}).locator('..');
  ok('N341 okno kopii nadal zawiera instrukcję i poprawny JSON',komunikat.test(await kopia.innerText()) && JSON.parse(await kopia.locator('textarea').inputValue()).name==='QA etykiety');
  ok('brak błędów JS', !errors.length, errors.join(' | '));
} finally {
  await browser.close();
}
process.exitCode = bledy ? 1 : 0;
