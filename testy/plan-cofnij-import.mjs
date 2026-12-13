import assert from "node:assert/strict";
import {chromium} from "./pw.mjs";
const URL = process.env.PLAN_URL || (process.env.STD ? "http://127.0.0.1:5199/standalone-local.html" : "http://127.0.0.1:5205/mebloprojekt-app.html");
const browser = await chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium"});
const roomPlan = {v:1,closed:true,points:[[0,0],[4000,0],[4000,3000],[0,3000]].map(([x,y],i)=>({id:"w"+i,x,y,h:2600})),mounts:[],openings:[],fixtures:[]};
const kit = (name) => ({name,active:0,rooms:[{id:"p1",name,plan:roomPlan}],runs:[],
  items:[{roomId:"p1",planWolna:{roomId:"p1",wallId:"w0",od:"right"},cab:{name:name+" szafka",W:600,H:720,D:550}}]});
async function otworz() {
  const page=await browser.newPage({viewport:{width:1500,height:1000}});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));page.setDefaultTimeout(7500);
  await page.addInitScript(data=>{if(!localStorage.getItem("szafki:projekt"))localStorage.setItem("szafki:projekt",JSON.stringify(data));localStorage.setItem("mp-tryb","techniczny");},kit("Kuchnia"));
  await page.goto(URL);
  const btn=n=>page.getByRole("button",{name:n,exact:true});
  await btn("Plan pomieszczenia").waitFor();
  const dlg=page.getByRole("dialog",{name:"Plan pomieszczenia"});
  const data=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("szafki:projekt")));
  return {page,btn,dlg,data,errors,open:()=>btn("Plan pomieszczenia").click(),close:()=>btn("Zamknij bez zapisu").click(),
    save:()=>btn("Zapisz plan").click(),
    waitHeight:n=>page.waitForFunction(h=>JSON.parse(localStorage.getItem("szafki:projekt")).rooms[0].plan.points[0].h===h,n)};
}

let failed=0;
try {
  const a=await otworz();
  try {
    const field=a.dlg.getByLabel("Wysokość ściany (mm)",{exact:true});
    const setHeight=async n=>{ await a.dlg.getByLabel("Wybrana ściana").selectOption("w0"); await field.fill(String(n)); await a.btn("Ustaw wysokość").click(); };
    for(const n of [2900,3000]){ await a.open();await setHeight(n);await a.save();await a.waitHeight(n); }
    // Normalne Cofnij, aby modal otworzyć mając zarówno historię Cofnij, jak i Ponów.
    await a.page.keyboard.press("Control+z");await a.waitHeight(2900);
    await a.open();await setHeight(3150);
    assert.match(await a.dlg.innerText(),/wysokość 3150 mm/,"robocza wysokość przed skrótami");
    await a.btn("Ustaw wysokość").focus();
    const shortcuts=["Control+z","Control+Shift+z","Control+y","Meta+z","Meta+Shift+z"];
    for(const key of shortcuts){
      await a.page.keyboard.press(key);
      // Sprawdź również po opóźnieniu autozapisu (800 ms).
      await a.page.evaluate(()=>new Promise(r=>setTimeout(r,950)));
      assert.equal((await a.data()).rooms[0].plan.points[0].h,2900,"projekt za modalem zmienił "+key);
      assert.match(await a.dlg.innerText(),/wysokość 3150 mm/,"zastosowana robocza wysokość zmieniła się po "+key);
    }
    const label=a.dlg.getByLabel("Nazwa ściany",{exact:true});
    await label.pressSequentially("QA");
    await label.press("Control+z");
    assert.equal(await label.inputValue(),"","natywne Cofnij pola tekstowego");
    await a.close();
    await a.page.keyboard.press("Control+Shift+z");await a.waitHeight(3000);
    await a.page.keyboard.press("Control+z");await a.waitHeight(2900);
    await a.open();
    await a.dlg.getByLabel("Wybrana ściana").selectOption("w0");
    assert.match(await a.dlg.innerText(),/wysokość 2900 mm/);
    await a.close();
    assert.deepEqual(a.errors,[]);
    console.log("  OK   Plan nie uruchamia historii projektu, Cofnij w polu i poza Planem działa");
  } catch(e){failed++;console.error("  BLAD Plan Undo",e.message);} finally {await a.page.close();}
  const b=await otworz();
  try {
    const file=b.page.locator("[data-el=wczytaj-plik] input");
    const payload={name:"plan-qa.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(kit("Import Plan")))};
    await file.setInputFiles(payload);
    await b.page.locator("[data-el=import-dolacz]").click();
    await b.page.waitForFunction(()=>JSON.parse(localStorage.getItem("szafki:projekt")).rooms.length===2);
    const s=await b.data(), id=s.rooms[1].id;
    assert.notEqual(id,"p1");
    assert.deepEqual(s.rooms[0],{id:"p1",name:"Kuchnia",plan:roomPlan});
    assert.deepEqual(s.items[0].planWolna,{roomId:"p1",wallId:"w0",od:"right"});
    assert.equal(s.items[1].roomId,id);
    assert.deepEqual(s.items[1].planWolna,{roomId:id,wallId:"w0",od:"right"});
    await b.page.reload();
    await b.open();
    assert.deepEqual(await b.dlg.locator('[data-el="plan-2d-szafka"] title').allTextContents(),["Import Plan szafka · wolnostojąca"]);
    await b.close();
    await file.setInputFiles(payload);
    await b.page.locator("[data-el=import-zastap]").click();
    await b.page.waitForFunction(()=>{const s=JSON.parse(localStorage.getItem("szafki:projekt")); return s.rooms.length===1&&s.rooms[0].name==="Import Plan";});
    const kontrola=await b.data();
    assert.deepEqual(kontrola.items[0].planWolna,{roomId:"p1",wallId:"w0",od:"right"});
    await b.open();
    assert.deepEqual(await b.dlg.locator('[data-el="plan-2d-szafka"] title').allTextContents(),["Import Plan szafka · wolnostojąca"]);
    assert.deepEqual(b.errors,[]);
    console.log("  OK   Dołącz i zastąp zachowują przypięcie wolnostojącej szafki, istniejący pokój bez zmian");
  } catch(e){failed++;console.error("  BLAD Plan import",e.message);} finally {await b.page.close();}
} finally { await browser.close(); }
if(failed)process.exitCode=1;
