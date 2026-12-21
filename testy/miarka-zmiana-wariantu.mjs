/* Regresja 2026-12-21: Miarka nie może przenieść wyniku z podmienionej sceny. */
import assert from "node:assert/strict";
const pw=await import(process.env.PLAYWRIGHT||"/opt/node22/lib/node_modules/playwright/index.js");
const { chromium }=pw.chromium?pw:pw.default;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||"/opt/pw-browsers/chromium",args:["--no-sandbox","--enable-unsafe-swiftshader"]});
const app=process.env.PLAN_URL||process.env.URL||(process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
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
 const miarka=k=>d.locator('[data-el="miarka-'+k+'"]');
 await miarka("otworz").click();
 await miarka("przyciaganie").uncheck();
 const mierzenie=async obraz=>{
   const cel=obraz.locator('svg[data-miarka-widok="3D"]');
   await cel.scrollIntoViewIfNeeded();
   const cele=await cel.evaluate(svg=>{
     const r=svg.getBoundingClientRect(), pts=[];
     for(const dy of [.4,.5,.6,.7,.3])for(const dx of [.35,.6,.45,.55,.72,.25]){
       const x=r.left+dx*r.width,y=r.top+dy*r.height;
       const t=document.elementFromPoint(x,y);
       if(t?.hasAttribute("data-miarka-3d")&&svg.contains(t))pts.push({x,y});
     }
     return pts;
   });
   assert.ok(cele.length>=2,"Dwa punkty są faktycznie dostępne w danej scenie.");
   for(const {x,y} of [cele[0],cele[cele.length-1]]) await page.mouse.click(x,y);
   await miarka("wynik").waitFor();
   return await miarka("wynik").getAttribute("data-mm");
 };
 // Zmiana prawego obrazu nie powinna ruszać lewego pomiaru.
 const lewy=await mierzenie(obrazy.first());
 await d.getByLabel("Porównaj z wariantem").selectOption("p3");
 assert.equal(await miarka("wynik").getAttribute("data-mm"),lewy);
 // Ale wynik z podmienianej prawej sceny nie może przejść do nowego wariantu.
 await mierzenie(obrazy.nth(1));
 await d.getByLabel("Porównaj z wariantem").selectOption("p2");
 assert.deepEqual(await panel.locator("h3").allTextContents(),["Kuchnia 1","Kuchnia 2"]);
 assert.equal(await miarka("wynik").count(),0,"Odległość z poprzedniego wariantu nie powinna być widoczna.");
 assert.equal(await miarka("nazwa-punktu").count(),0,"Nazwy nieistniejących punktów z poprzedniego wariantu nie mogą zostać w panelu.");
 await mierzenie(obrazy.nth(1));
 assert.deepEqual(errors,[]);
 console.log("  OK   Zmiana porównywanego wariantu usuwa pomiar tylko ze zmienionej sceny.");
}finally{await browser.close();}
