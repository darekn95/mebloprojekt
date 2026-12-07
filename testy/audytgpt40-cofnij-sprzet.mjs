/* N342: przeniesienie AGD wymienia stan obu szafek w jednym Cofnij. */
import pw from './pw.mjs';
const URL = process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html';
const browser = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const cell = typ => ({ kind: 'doors', doors: typ ? 0 : 1, w: null, shelfTargets: [null], ...(typ ? { sprzet: { typ } } : {}) });
const item = (name, W, levels) => ({ roomId: 'p1', cab: { name, W, H: 1400, D: 560, back: 'hdf',
  legs: { on: true, height: 100 }, levels } });
try {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1200 } });
  await page.addInitScript(project => {
    localStorage.setItem('mp-tryb', 'szczegolowa');
    localStorage.setItem('mp-mak-zoom', JSON.stringify({ pow: false, z: 1 }));
    localStorage.setItem('szafki:projekt', JSON.stringify(project));
  }, { name: 'QA przenieś AGD', active: 0, rooms: [{ id: 'p1', name: 'QA' }],
    items: [
      item('Źródło', 640, [{ h: 590, cols: [cell('piekarnik')] }, { h: null, cols: [cell()] }]),
      item('Cel', 640, [{ h: 590, cols: [cell()] }, { h: null, cols: [cell()] }]),
      item('Zajęta', 640, [{ h: 590, cols: [cell('mikrofala')] }, { h: null, cols: [cell()] }]),
    ] });
  await page.goto(URL, { waitUntil: 'networkidle' });
  const control = page.locator('[data-el=mak-ciag]');
  await control.locator('button').first().click();
  await control.locator('button[data-v="wszystkie"]').click();
  const g = i => page.locator(`[data-el=makieta-wolnostojace] [data-el=makieta-szafka][data-idx="${i}"]`).first();
  const box = async (target) => {
    await target.waitFor();
    return target.boundingBox();
  };
  const drag = async (src, x, y) => {
    await page.mouse.move(src.x + src.width / 2, src.y + src.height / 2);
    await page.mouse.down(); await page.mouse.move(x, y, { steps: 20 }); await page.mouse.up();
    await page.waitForTimeout(1400);
  };
  const stan = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')).items
    .map(it => it.cab.levels.flatMap(l => l.cols.map(k => k.sprzet?.typ ?? '-'))));
  const before = JSON.stringify(await stan());
  const src = () => box(g(0).locator('[data-el=sprzet-front]').first());
  const mik = await box(g(2).locator('[data-el=sprzet-front]').first());
  await drag(await src(), mik.x + mik.width / 2, mik.y + mik.height / 2);
  ok('kontrola: zajęta kolumna nie nadpisuje mikrofalówki i nie usuwa źródła', JSON.stringify(await stan()) === before);
  const dest = await g(1).evaluate(el => {
    const p = el.ownerSVGElement.createSVGPoint();
    for (const y of [1080, 1150, 1000, 900, 600, 300]) for (const x of [320, 160, 480, 40, 600]) {
      p.x = x; p.y = y;
      const q = p.matrixTransform(el.getScreenCTM());
      if (document.elementFromPoint(q.x,q.y)?.closest('[data-el=makieta-szafka]') === el)
        return { x: q.x, y: q.y, idx: el.getAttribute('data-idx') };
    }
    return { x: 0, y: 0 };
  });
  ok('kontrola: punkt upuszczenia leży na wolnej szafce', dest.idx === '1', JSON.stringify(dest));
  await drag(await src(), dest.x, dest.y);
  const po = JSON.stringify(await stan());
  ok('N342 piekarnik w wolnej kolumnie, źródło puste, mikrofala zachowana', po !== before
    && !JSON.parse(po)[0].includes('piekarnik') && JSON.parse(po)[1].includes('piekarnik') && JSON.parse(po)[2].includes('mikrofala'), po);
  await page.keyboard.press('Control+z'); await page.waitForTimeout(1400);
  const cofnieto = JSON.stringify(await stan());
  ok('N342 jedno Cofnij przywraca oba miejsca', cofnieto === before, cofnieto);
  await page.keyboard.press('Control+Shift+z'); await page.waitForTimeout(1400);
  ok('kontrola: jedno Ponów odtwarza całe przeniesienie', JSON.stringify(await stan()) === po);
} finally { await browser.close(); }
process.exitCode = bledy ? 1 : 0;
