import assert from "node:assert/strict";
const pw = await import(process.env.PLAYWRIGHT || "/opt/node22/lib/node_modules/playwright/index.js");
const { chromium } = pw.chromium ? pw : pw.default;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium", args: ["--no-sandbox"] });
try {
  const page = await browser.newPage({ viewport: { width: 1550, height: 1000 } });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const caseDoc = { name:'Próba cen okuć', active:0, rooms:[
    { id:"p1", name:"Kuchnia · Wariant 1", grupaWariantow:"w1", nazwaGrupyWariantow:"Kuchnia", wariantDoWyceny:true },
    { id:"p2", name:"Kuchnia · Wariant 2", grupaWariantow:"w1", nazwaGrupyWariantow:"Kuchnia", wariantDoWyceny:false }
  ], prices:{}, items:['overlay','inset'].map((frontMode,i)=>({ roomId:"p"+(i+1),
    cab:{name:"Szafka wariantu "+(i+1),W:600,H:720,D:560,frontMode,levels:[{h:null,cols:[{kind:'doors',w:null,doors:1,shelfTargets:[null]}]}]}})) };
  await page.addInitScript(f => {
    localStorage.setItem('mp-tryb','techniczny');
    window.__mpBezZwijania = true;
    if (!localStorage.getItem('szafki:projekt')) localStorage.setItem('szafki:projekt', JSON.stringify(f));
  }, caseDoc);
  await page.goto(process.env.URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html'));
  const q = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Wycena', exact: true }) }).last();
  await q.getByRole('heading', { name: 'Wycena', exact: true }).click();
  const zakres = q.locator('[data-el="zakres-wycena"]');
  await zakres.getByRole('button',{name:'Projekt',exact:true}).click();
  const hinge = v => q.getByRole('row').filter({hasText:new RegExp('^Zawias\\s*'+v)});
  const nak = hinge('nakładany').getByRole('textbox').first();
  await nak.fill("199"); await nak.press("Tab");
  await page.waitForFunction(()=>Object.values(JSON.parse(localStorage.getItem('szafki:projekt')).prices).includes(199));
  await zakres.locator('[data-el="wariant-do-wyceny"]').selectOption("p2");
  await q.getByText('Przeliczam rozkrój', { exact: false }).waitFor({state:"hidden"});
  const wpu = hinge('wpuszczany').getByRole('textbox').first();
  assert.notEqual(await wpu.inputValue(),"199","inna pozycja w niewybranym wariancie nie może podsunąć ceny zawiasu");
  assert.doesNotMatch(await hinge('wpuszczany').locator('td').nth(3).innerText(),/398\.00|199\.00/);
  assert.deepEqual(errors,[]);
  console.log("  OK   Cena zawiasu z innego wariantu nie przechodzi przy zmianie wyceny.");
} finally {
  await browser.close();
}
