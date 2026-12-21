import assert from "node:assert/strict";
const { default: pw } = await import(process.env.PLAYWRIGHT || "/opt/node22/lib/node_modules/playwright/index.js");
const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium", args: ["--no-sandbox"] });
try {
  const page = await browser.newPage({ viewport:{width:1540,height:1040} });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const fixture = (n) => ({ name:'Projekt '+n, rooms:[1,2].map(j=>({id:'p'+j,name:'Kuchnia · Wariant '+j,grupaWariantow:'w1',nazwaGrupyWariantow:'Kuchnia',wariantDoWyceny:j===n})),
    items:[1,2].map(j=>({roomId:'p'+j,cab:{name:'Szafka '+n+'-'+j,W:600+j*25,H:720,D:560}})),
    prices:{},active: 0 });
  await page.addInitScript(f => {
    localStorage.setItem('mp-tryb','techniczny');
    window.__mpBezZwijania = true;
    if (!localStorage.getItem('szafki:projekt')) localStorage.setItem('szafki:projekt', JSON.stringify(f));
  }, fixture(1));
  await page.goto(process.env.URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html'));
  await page.locator('[data-el="wczytaj-plik"] input').setInputFiles({ name:'projekt2.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(fixture(2))) });
  await page.locator('[data-el="import-dolacz"]').click();
  const save = n => page.waitForFunction(count=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms.length===count,n);
  const state = () => page.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
  await save(4);
  const after = await state();
  const [a,b,c,d]=after.rooms;
  assert.equal(a.grupaWariantow,b.grupaWariantow);
  assert.equal(c.grupaWariantow,d.grupaWariantow);
  assert.notEqual(a.grupaWariantow,c.grupaWariantow);
  assert.equal(a.wariantDoWyceny,true);
  assert.equal(d.wariantDoWyceny,true);
  await page.getByRole('button',{name:'Cofnij',exact:false}).first().click();
  await save(2);
  await page.getByRole('button',{name:'Ponów',exact:false}).first().click();
  await save(4);
  const q = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Wycena', exact: true }) }).last();
  await q.getByRole('heading', { name: 'Wycena', exact: true }).click();
  const scope=q.locator('[data-el="zakres-wycena"]');
  await scope.getByRole('button',{name:'Projekt',exact:true}).click();
  const names = await scope.locator('[data-el="wariant-do-wyceny"]').evaluateAll(es=>es.map(e=>e.getAttribute('aria-label')));
  assert.equal(names.length,2);
  assert.equal(new Set(names).size,2,'Dwie kuchnie dołączone do jednego projektu nie mogą mieć identycznego nagłówka wyboru wariantu.');
  const room = page.locator('[data-pokoj="'+d.id+'"]');
  await room.locator('button').first().click();
  await room.locator('button[title^="Usuń pomieszczenie"]').click();
  await page.getByRole('button',{name:'Usuń razem z szafkami',exact:true}).click();
  await save(3);
  assert.equal(await scope.locator('[data-el="wariant-do-wyceny"]').count(),1);
  assert.match(await scope.innerText(),/2 szafki/);
  assert.equal((await state()).items.length,3);
  assert.deepEqual(errors,[]);
  console.log("  OK   Import rozdziela grupy i ich etykiety, historia je odtwarza, a po usunięciu wybranego wariantu zostaje drugi.");
} finally {
  await browser.close();
}
