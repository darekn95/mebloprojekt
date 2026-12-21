/* Kolejność autozapisu przy wolnym magazynie. Dwie kolejne rzeczywiste zmiany
   nazwy projektu: pierwszy zapis może czekać, ale po odświeżeniu ma zostać nowsza. */
import assert from "node:assert/strict";
import pw from "./pw.mjs";
const url=process.env.MP_URL || process.env.PLAN_URL || (process.env.STD ? "http://127.0.0.1:5199/standalone-local.html" : "http://127.0.0.1:5205/mebloprojekt-app.html");
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium"});
try {
  const page=await b.newPage();
  await page.addInitScript(()=>{
    window.przebiegZapisu=[];
    let koniecPierwszego;
    window.zwolnijPierwszyZapis=()=>koniecPierwszego?.();
    window.storage={
      async get(k) {
        const value=localStorage.getItem(k);
        return value==null?null:{value};
      },
      async set(k,v) {
        if(k==="szafki:projekt"){
          const n=JSON.parse(v).name;
          if(n==="Pierwsza edycja" || n==="Druga edycja") {
            window.przebiegZapisu.push("start:"+n);
            if(n==="Pierwsza edycja") await new Promise(resolve=>{koniecPierwszego=resolve;});
            window.przebiegZapisu.push("koniec:"+n);
          }
        }
        localStorage.setItem(k,v);
      },
    };
  });
  await page.goto(url);
  await page.waitForFunction(()=>localStorage.getItem("szafki:projekt")!=null);
  const name=page.locator('input[placeholder="Projekt bez nazwy"]').first();
  await name.fill("Pierwsza edycja");
  await page.waitForFunction(()=>window.przebiegZapisu.includes("start:Pierwsza edycja"));
  await name.fill("Druga edycja");
  await page.waitForFunction(()=>window.przebiegZapisu.includes("start:Druga edycja"),null,{timeout:1500}).catch(()=>{});
  await page.evaluate(()=>window.zwolnijPierwszyZapis());
  await page.waitForFunction(()=>window.przebiegZapisu.filter(x=>x.startsWith("koniec:")).length===2);
  const observed=await page.evaluate(()=>({name:JSON.parse(localStorage.getItem("szafki:projekt")).name, trace:window.przebiegZapisu}));
  assert.equal(observed.name,"Druga edycja",JSON.stringify(observed));
  await page.reload();
  await page.waitForFunction(()=>document.querySelector('input[placeholder="Projekt bez nazwy"]')?.value==="Druga edycja");
  console.log("  OK   opóźniony wcześniejszy zapis nie nadpisuje nowszej edycji");
} finally { await b.close(); }
