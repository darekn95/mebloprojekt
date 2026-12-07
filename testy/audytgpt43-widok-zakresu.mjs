/* N369 — 45° jest stałym widokiem ciągu; pojedyncza szafka ma obracalne 3D. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c) => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l); };
try {
  for (const tryb of ['prosta', 'szczegolowa']) {
    const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
    await page.addInitScript((t) => {
      localStorage.setItem('mp-tryb', t);
      localStorage.setItem('mp-mak-widok', 'iso');
      const cab = (name, W) => ({ name, W, H: 720, D: 560 });
      localStorage.setItem('szafki:projekt', JSON.stringify({ name: 'QA 45°', active: 0,
        runs: [{ id: 'a', name: 'A', wallW: 2000 }, { id: 'b', name: 'B', wallW: 2200 }],
        items: [{ cab: cab('A1', 580), runId: 'a' }, { cab: cab('B1', 620), runId: 'b' }] }));
    }, tryb);
    await page.goto(URL, { waitUntil: 'networkidle' });
    const panel = page.locator('[data-el="makieta-rysunek"]');
    const widok = panel.locator('[data-el="mak-widoki"]');
    const zakres = panel.locator('[data-el="mak-ciag"]');
    const rys = v => panel.locator('[data-el="mak-widok-inny"][data-widok="' + v + '"]');
    const wybierzZakres = async v => {
      await zakres.click();
      await page.locator('[role="option"][data-v="' + v + '"]').last().click();
    };
    await widok.waitFor();
    ok(tryb + ': 45° na ciągu', /45°/.test(await widok.innerText()) && await rys('iso').count() === 1);
    await wybierzZakres('szafka');
    ok(tryb + ': pojedyncza szafka ma aktywną etykietę i rysunek 3D',
      /3D/.test(await widok.innerText()) && await rys('3d').count() === 1);
    await panel.locator('[data-el="mak-widoki-zwin"]').click();
    ok(tryb + ': zwinięty pasek także podaje 3D', /3D/.test(await panel.locator('[data-el="mak-widoki-opis"]').innerText()));
    await panel.locator('[data-el="mak-widoki-zwin"]').click();
    await wybierzZakres('aktywny');
    ok(tryb + ': powrót do ciągu przywraca preferencję 45°',
      /45°/.test(await widok.innerText()) && await rys('iso').count() === 1);
    await page.close();
  }
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
