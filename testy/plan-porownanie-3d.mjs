import assert from "node:assert/strict";
const pw=await import(process.env.PLAYWRIGHT||"/opt/node22/lib/node_modules/playwright/index.js");
const { chromium }=pw.chromium?pw:pw.default;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||"/opt/pw-browsers/chromium",args:["--no-sandbox","--enable-unsafe-swiftshader"]});
const app=process.env.URL||(process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const p=(i,w=4000)=>({v:1,closed:true,fixtures:[],openings:[],points:[[0,0],[w,0],[w,3000],[0,3000]].map(([x,y],j)=>({id:"w"+(j+1),x,y,h:2600})),mounts:[{runId:"A"+i,wallId:"w2",at:0,reverse:false}],sync:{["A"+i]:3000}});
const fixture={name:"Dwa układy",active:0,rooms:[1,2,3].map(i=>({id:"p"+i,name:"Kuchnia "+i,grupaWariantow:"w1",nazwaGrupyWariantow:"Kuchnia",wariantDoWyceny:i===2,plan:p(i, i===3?3600:4000)})),
 items:[1,2,3].map(i=>({roomId:"p"+i,runId:"A"+i,cab:{name:"Szafka "+i,W:i===1?950:1600,H:i===1?720:1900,D:560}})),
 runs:[1,2,3].map(i=>({id:"A"+i,roomId:"p"+i,name:"Ściana 2",wallW:3000}))};
try{
 const page=await browser.newPage({viewport:{width:1360,height:950}}),errors=[];page.setDefaultTimeout(16000);
 page.on("pageerror",e=>errors.push(e.message));
 await page.addInitScript(proj=>{
   localStorage.setItem("mp-tryb","techniczny");
   localStorage.setItem("szafki:projekt",JSON.stringify(proj));
 },fixture);
 await page.goto(app);
 await page.getByRole("button",{name:"Plan pomieszczenia",exact:true}).click();
 const d=page.getByRole("dialog",{name:"Plan pomieszczenia"});
 const btn=name=>d.getByRole("button",{name,exact:true});
 await btn("Porównaj w 3D").click();
 const panel=d.locator('[data-el="plan-porownanie-3d"]');
 const obrazy=panel.locator('[data-el="plan-perspektywa-obraz"]');
 const cam=()=>obrazy.evaluateAll(e=>e.map(o=>["x","y","z","yaw","pitch"].map(k=>+o.dataset[k])));
 await obrazy.first().waitFor();
 const a=await cam();
 assert.deepEqual(a,[[2000,1500,1600,0,0],[2000,1500,1600,0,0]]);
 assert.deepEqual(await panel.locator("h3").allTextContents(),["Kuchnia 1","Kuchnia 2"]);
 // Widoki to dwie sceny, nie dwa obrazki tej samej wersji; pierwsza szafka jest niższa i węższa.
 const px0=await obrazy.nth(0).screenshot(),px1=await obrazy.nth(1).screenshot();
 assert.notDeepEqual(px0,px1);
 await obrazy.nth(1).focus();await obrazy.nth(1).press("ArrowLeft");await obrazy.nth(1).press("ArrowUp");
 const b=await cam();assert.deepEqual(b[0],b[1]);assert.notDeepEqual(a[0],b[0]);assert.deepEqual(a[0].slice(0,3),b[0].slice(0,3));
 await d.getByLabel("Porównaj z wariantem").selectOption("p3");
 assert.deepEqual(await panel.locator("h3").allTextContents(),["Kuchnia 1","Kuchnia 3"]);
 const c=await cam();assert.deepEqual(c[0],c[1]);
 await btn("Zamknij bez zapisu").click();
 const state=await page.evaluate(()=>JSON.parse(localStorage.getItem("szafki:projekt")));
 assert.equal(state.rooms.find(r=>r.wariantDoWyceny).id,"p2");assert.equal(state.rooms.length,3);
 assert.deepEqual(errors,[]);
 console.log("OK porównanie 3D: różne bryły, wspólny punkt i kierunek, zmiana drugiego wariantu nie zmienia wyceny");
}finally{await browser.close();}
