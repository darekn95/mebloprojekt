import assert from "node:assert/strict";
const pw = await import(process.env.PLAYWRIGHT || "/opt/node22/lib/node_modules/playwright/index.js");
const { chromium } = pw.chromium ? pw : pw.default;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium", args: ["--no-sandbox"] });
try {
  const page = await browser.newPage({ viewport: { width: 1650, height: 1100 } });
  const errors = [];
  await page.addInitScript(() => { localStorage.setItem('mp-tryb','techniczny'); window.__mpBezZwijania = true; });
  page.on("pageerror", e => errors.push(e.message));
  const pokoje = page.locator('[data-pasek="pomieszczenia"]');
  const wycena = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Wycena', exact: true }) }).last();
  const otworzWycene = async () => {
    if (!await wycena.locator('[data-el="zakres-wycena"]').isVisible())
      await wycena.getByRole('heading', { name: 'Wycena', exact: true }).click();
  };
  const zakres = wycena.locator('[data-el="zakres-wycena"]');
  const suma = async () => {
    await wycena.getByText('Przeliczam rozkrój', { exact: false }).waitFor({ state: "hidden", timeout: 15000 });
    return wycena.locator('[data-el="wycena-razem"]').innerText();
  };
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt') || '{}'));
  const saveWait = (fn, arg) => page.waitForFunction(fn, arg, { timeout: 12000 });
  const ok = text => console.log('  OK   ' + text);
  const c = (name, W, roomId, runId, other = {}) => ({ cab: { name, W, H: 720, D: 560 }, roomId, runId, ...other });
  const rooms = [
    { id: 'p1', name: 'Kuchnia', plan: { v: 1, closed: true, points: [
      {id:'w1',x:0,y:0,h:2600,sourceRunId:'c1'}, {id:'w2',x:3700,y:0,h:2600},
      {id:'w3',x:3700,y:2900,h:2600}, {id:'w4',x:0,y:2900,h:2600}],
      openings: [{id:'o1',wallId:'w2',kind:'okno',at:1000,w:800,h:800,z:1100}],
      mounts: [{runId:'c1',wallId:'w1',at:10,reverse:false}], sync: {c1:3700} }},
    { id: 'p2', name: 'Pralnia' },
  ];
  const fixture = { name:'Próba wariantów', rooms, active:0, prices:{'plyta:HDF':222}, items:[
    c('Główna',580,'p1','c1'), c('Górna',580,'p1','c2'),
    c('Wolna',450,'p1',null,{planWolna:{roomId:'p1',wallId:'w3',od:'right'}}), c('Pralnia A',600,'p2',null)],
    runs:[{id:'c1',name:'Ściana 1',roomId:'p1',wallW:3700,worktop:true},
      {id:'c2',name:'Ściana 1',roomId:'p1',wall:'c1',tier:'gorny',wallW:3700}] };
  const url = process.env.URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
  const wczytaj = async doc => {
    await page.evaluate(data => {localStorage.setItem('szafki:projekt', JSON.stringify(data));}, doc);
    await page.reload({waitUntil:'domcontentloaded'});
    await pokoje.waitFor();
  };
  await page.goto(url);
  await wczytaj(fixture);
  await otworzWycene();
  await zakres.getByRole('button',{name:'Projekt',exact:true}).click();
  const przed = await suma();
  await pokoje.locator('[data-el="utworz-wariant"]').click();
  await saveWait(() => JSON.parse(localStorage.getItem('szafki:projekt')).rooms.length === 3);
  const st = await saved();
  const [ori, wariant] = st.rooms.filter(r => r.grupaWariantow);
  const oruns = st.runs.filter(r => r.roomId === ori.id), copyRuns = st.runs.filter(r => r.roomId === wariant.id);
  const [dol,gora] = copyRuns;
  assert.equal(ori.name, 'Kuchnia · Wariant 1');
  assert.equal(wariant.name, 'Kuchnia · Wariant 2');
  assert.equal(st.items[st.active].roomId, wariant.id);
  assert.notEqual(dol.id, oruns[0].id);
  assert.equal(gora.wall,dol.id);
  assert.equal(wariant.plan.mounts[0].runId,dol.id);
  assert.equal(wariant.plan.points[0].sourceRunId,dol.id);
  assert.equal(wariant.plan.sync[dol.id],3700);
  assert.deepEqual(wariant.plan.openings,ori.plan.openings);
  assert.deepEqual(st.items.find(it => it.roomId===wariant.id&&!it.runId).planWolna,{roomId:wariant.id,wallId:'w3',od:'right'});
  assert.equal(new Set(st.items.map(it => it.nr)).size,7);
  assert.equal(await suma(), przed);
  ok('Pełna niezależna kopia i oryginał; identyczna wycena całego projektu po utworzeniu.');
  // Zmiana geometrii tylko kopii (przez ten sam zapis, który produkuje edytor).
  const zmieniona = st.items.find(it => it.roomId===wariant.id && it.runId===dol.id);
  zmieniona.cab.W = 1450;
  zmieniona.mat.back.color = '#000000';
  await wczytaj(st);
  await otworzWycene();
  await zakres.getByRole('button',{name:'Projekt',exact:true}).click();
  assert.equal(await suma(), przed, 'inna płyta w niewybranym wariancie nie może zmienić nazw, cen ani wyceny aktywnego zamówienia');
  await zakres.locator('[data-el="wariant-do-wyceny"]').selectOption(wariant.id);
  const po = await suma();
  assert.notEqual(po, przed);
  assert.match(await zakres.innerText(),/4 szafki/);
  ok('Wycena całego projektu używa tylko wskazanego wariantu oraz pralni.');
  await saveWait(id => JSON.parse(localStorage.getItem('szafki:projekt')).rooms.find(r => r.id===id).wariantDoWyceny, wariant.id);
  await pokoje.locator('[data-pokoj="' + ori.id + '"] button').first().click();
  assert.equal(await zakres.locator('[data-el="wariant-do-wyceny"]').inputValue(),wariant.id);
  assert.equal(await suma(),po);
  await zakres.getByRole('button',{name:'Pomieszczenie',exact:true}).click();
  const sumaPierwszej = await suma();
  assert.match(await zakres.innerText(),/Wariant 1/);
  await pokoje.locator('[data-pokoj="' + wariant.id + '"] button').first().click();
  assert.match(await zakres.innerText(),/Wariant 2/);
  assert.notEqual(await suma(),sumaPierwszej);
  ok('Każdy wariant ma odrębną wycenę; zmiana rysunku nie zmienia wyboru zbiorczego.');
  await page.reload({waitUntil:'domcontentloaded'});
  await otworzWycene();
  await zakres.getByRole('button',{name:'Projekt',exact:true}).click();
  assert.equal(await zakres.locator('[data-el="wariant-do-wyceny"]').inputValue(),wariant.id);
  assert.equal(await suma(),po);
  assert.deepEqual(errors,[]);
  ok('Zapis i odczyt zachowują wybór, bez błędów przeglądarki.');
} finally {
  await browser.close();
}
