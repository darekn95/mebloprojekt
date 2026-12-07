/* N378: podgląd rozróżnia dołączenie pokoju i zastąpienie projektu. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => {
  if (!c) bledy++;
  console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
};
const model = (name, prices) => ({ name, active: 0, prices,
  items: [{ cab: { name, W: 580, H: 720, D: 560, back: 'hdf' } }],
});
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1250 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(project => {
    localStorage.setItem('mp-tryb', 'techniczny');
    localStorage.setItem('szafki:projekt', JSON.stringify(project));
  }, model('Projekt docelowy', { lakier: 417, obrzeze: 12 }));
  await page.goto(URL, { waitUntil: 'networkidle' });
  const send = async (prices) => {
    const imp = model('Projekt z pliku', prices);
    await page.locator('[data-el="wczytaj-plik"] input').setInputFiles({
      name: 'qa-cennik.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(imp)),
    });
    const panel = page.locator('[data-el=import-oferta]');
    await panel.waitFor();
    return panel.innerText();
  };
  const waitSave = async (name, qty) => {
    await page.waitForFunction(([n, q]) => {
      const p = JSON.parse(localStorage.getItem('szafki:projekt') || '{}');
      return p.name === n && p.items?.length === q;
    }, [name, qty]);
    return page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')).prices);
  };
  const sourcePrices = { lakier: 77, obrzeze: 12, oklejanie: 0, obrzezeBlat: null };
  const oferta = await send(sourcePrices);
  ok('N378 przed kliknięciem opisano oba skutki i dwie różne wpisane ceny', /Dołączenie zachowa cennik obecnego projektu/.test(oferta)
    && /2 wpisane ceny/.test(oferta) && /Zastąpienie wczyta cennik z pliku/.test(oferta), oferta);
  await page.locator('[data-el=import-dolacz]').click();
  const poDolaczeniu = await waitSave('Projekt docelowy', 2);
  ok('kontrola: dołączenie nie zmienia cennika docelowego', poDolaczeniu.lakier === 417
    && poDolaczeniu.obrzeze === 12 && poDolaczeniu.oklejanie == null, JSON.stringify(poDolaczeniu));
  const zgodne = await send({ lakier: 417, obrzeze: 12 });
  ok('kontrola: zgodnych cen nie opisuje jako różniących się', !/wpisane ceny/.test(zgodne));
  await page.locator('[data-el=import-anuluj]').click();
  await send(sourcePrices);
  await page.locator('[data-el=import-zastap]').click();
  const poZastapieniu = await waitSave('Projekt z pliku', 1);
  ok('kontrola: zastąpienie zachowuje ceny z pliku, w tym jawne zero', poZastapieniu.lakier === 77
    && poZastapieniu.obrzeze === 12 && poZastapieniu.oklejanie === 0, JSON.stringify(poZastapieniu));
  ok('brak błędów JS', !errors.length, errors.join(' | '));
} finally {
  await browser.close();
}
process.exitCode = bledy ? 1 : 0;
