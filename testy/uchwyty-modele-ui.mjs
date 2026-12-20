import assert from "node:assert/strict";
const pw=await import(process.env.PLAYWRIGHT || "/opt/node22/lib/node_modules/playwright/index.js");
const { chromium }=pw.chromium ? pw : pw.default;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium",args:["--no-sandbox"]});
try {
  const page=await browser.newPage({viewport:{width:1600,height:1100}});
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  const fixture={name:"Uchwyty fikcyjne",active:0,rooms:[{id:"p1",name:"Kuchnia 1",grupaWariantow:"k"},{id:"p2",name:"Kuchnia 2",grupaWariantow:"k"}],
    runs:[{id:"r1",roomId:"p1",name:"1",wallW:3200},{id:"r2",roomId:"p1",name:"2",wallW:3000},{id:"r3",roomId:"p2",name:"1",wallW:3200}],
    items:[["A","p1","r1"],["B","p1","r1"],["C","p1","r2"],["D","p2","r3"]].map(([name,roomId,runId])=>({cab:{name,W:600,H:720,D:560,grainMatters:true,texture:true},roomId,runId}))};
  await page.addInitScript(proj=>{
    localStorage.setItem("mp-tryb","techniczny");
    if(!sessionStorage.getItem("u-fixture")) { localStorage.setItem("szafki:projekt",JSON.stringify(proj));sessionStorage.setItem("u-fixture","1"); }
    window.__mpBezZwijania=true;
  },fixture);
  await page.goto(process.env.URL || (process.env.STD ? "http://127.0.0.1:5199/standalone-local.html" : "http://127.0.0.1:5205/mebloprojekt-app.html"));
  await page.getByRole("heading",{name:"Struktura wnętrza",exact:true}).waitFor();
  const c=page.locator('[data-el="model-uchwytu-szafki"]');
  const model=c.locator("select");
  if(!await model.isVisible())await page.getByRole("heading",{name:"Struktura wnętrza",exact:true}).click();
  assert.equal(await model.inputValue(),"dowolny");
  await model.selectOption("reling96");
  const save=(n)=>page.waitForFunction(n=>JSON.parse(localStorage.getItem("szafki:projekt"))?.items?.filter(x=>x.cab.handleModel?.model==="reling96").length===n,n);
  await save(1);
  const rysunek=page.locator("#rysunek");
  await rysunek.getByRole("button",{name:"3D",exact:true}).click();
  assert.ok(await rysunek.locator('polygon[data-el="uchwyt"]').count()>6, "3D shows separate bar and mounts");
  await page.locator('[data-el="zakres-modelu-uchwytu"] [data-zakres="pokoj"]').click();
  await save(3);
  assert.match(await page.getByRole("status").filter({hasText:"Zmieniono:"}).innerText(),/Zmieniono: 2, pominięto: 0/);
  const undo=page.getByTitle("Cofnij (Ctrl+Z)",{exact:true});
  await undo.click(); await save(1);
  await page.reload(); await save(1);
  await page.locator("#rysunek").getByRole("button",{name:"Zamk.",exact:true}).click();
  const sloje=page.locator('[data-el="sloje-tylko-drzwi"][data-v="szer"]');
  if(!await sloje.isVisible())await page.getByRole("heading",{name:/^Formatki/}).first().click();
  await sloje.click();
  await page.waitForFunction(()=>Object.values(JSON.parse(localStorage.getItem("szafki:projekt")).items[0].cab.sloje || {}).includes("szer"));
  assert.match(await page.locator('#rysunek [data-sloje-drzwi="h"]').first().getAttribute("fill"),/url\(#grh/);
  assert.deepEqual(errors,[]);
  console.log("  OK   Model z poziomu aplikacji, zakres tylko aktywnego wariantu, cofnięcie i ponowny zapis.");
} finally { await browser.close(); }
