/* N353 / N364: podfrez nie przywraca uchwytu ani nie ukrywa braku frontu. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const fixture = (H, frez, sys) => ({ name: 'QA podfrez', active: 0, items: [{ cab: { name: 'A', W: 580, H, D: 560, back: 'hdf',
  levels: [{ h: null, cols: [{ kind: 'drawers', drawerMode: 'overlay', fingerGrip: !!frez, gripDepth: frez,
    drawers: [{ system: sys, h: 'auto', nl: 500, handle: !frez }], shelfTargets: [null] }] }],
} }] });
const zasiej = async (H, frez, sys) => {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await page.addInitScript(project => {
    window.__mpKartyOsobno = false;
    localStorage.setItem('mp-tryb', 'techniczny');
    localStorage.setItem('szafki:projekt', JSON.stringify(project));
  }, fixture(H, frez, sys));
  await page.goto(URL, { waitUntil: 'networkidle' });
  return page;
};
try {
  for (const frez of [25, 0]) {
    const page = await zasiej(720, frez, 'vbox');
    await page.getByRole('button', { name: '+ szuflada', exact: true }).click();
    await page.waitForFunction(() => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0].drawers.length === 2);
    const handles = await page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0].drawers.map(d => d.handle));
    ok(frez ? 'N353 nowa szuflada w kolumnie z podfrezem nie dostaje uchwytu'
      : 'kontrola: nowa szuflada bez podfrezu ma domyślny uchwyt', handles.every(v => v === !frez), JSON.stringify(handles));
    await page.close();
  }
  for (const sys of ['vbox', 'dxs']) {
    const page = await zasiej(200, 200, sys);
    const notes = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Uwagi', exact: true }) }).first();
    const text = await notes.innerText();
    ok('N364 ' + sys + ': komunikat o braku frontu i poprawieniu podfrezu', /podfrez.*pozostawia front bez wysokości.*Zmniejsz podfrez/i.test(text), text.slice(0, 360));
    if (sys === 'vbox') ok('N364 brak sugestii DXS, gdy samo okucie nie przywróci frontu',
      (await notes.getByRole('button', { name: 'Zmień na DXS-3D', exact: true }).count()) === 0);
    await page.close();
  }
  const page = await zasiej(720, 25, 'dxs');
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  const pdf = await page.locator('.print-only').textContent();
  ok('kontrola: wykonalny front DXS wciąż jest w zestawieniu', /Front szuflady/.test(pdf));
  await page.close();
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
