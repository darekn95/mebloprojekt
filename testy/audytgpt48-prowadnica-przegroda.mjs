/* N346 — wykonalne otwory V-BOX na rzeczywistej płycie. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e='') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — '+e : '')); };
try {
  for (const [cof, pkt] of [[480,null],[20,'17, 209'],[0,'37, 229']]) {
    const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
    await page.addInitScript(cof => {
      localStorage.setItem('mp-tryb', 'techniczny');
      const cab = { name: 'QA szafka', W: 1100, H: 450, D: 560, przegrodyCof: cof, back: 'hdf',
        levels: [{ h: null, cols: [
          { kind: 'drawers', drawerMode: 'overlay', drawers: [{ system: 'vbox', h: 'auto', nl: 400 }] },
          { kind: 'doors', doors: 1, shelfTargets: [null] },
        ] }] };
      localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'QA', active: 0, items: [{ cab }] }));
    }, cof);
    await page.goto(URL, { waitUntil: 'networkidle' });
    const text = await page.locator('body').innerText();
    await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    const druk = page.locator('.print-only'), rows = await druk.locator('[data-el="wiercenia-druk"] tr').allTextContents();
    if (pkt === null) {
      ok('N346: ostrzeżenie zamiast „zmieści się głębsza”', /otwory wypadają poza przegrodą cofniętą o 480 mm/.test(text) && !/zmieści się głębsza NL/.test(text));
      ok('N346: wydruk wyjaśnia pominięcie i nie podaje otworów ani kompletu V-BOX', /Pominięto montaż prowadnic i komplet/.test(await druk.textContent())
        && !rows.some(x => /prowadnica.*NL 400/.test(x)) && !await druk.locator('tr').filter({ hasText: /V-BOX.*NL 400/ }).count());
    } else {
      ok('N346 kontrola: cofnięcie ' + cof + ', wiercenie pozostaje prawidłowe', rows.some(x => /prowadnica.*NL 400/.test(x) && x.includes(pkt)), JSON.stringify(rows.filter(x => /prowadnica.*NL/.test(x))));
    }
    await page.close();
  }
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
