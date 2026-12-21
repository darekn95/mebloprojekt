/* Miarka w uproszczonym widoku 3D Planu. */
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
 const page=await browser.newPage({viewport:{width:1360,height:1100}}),errors=[];page.setDefaultTimeout(16000);
 page.on("pageerror",e=>errors.push(e.message));
 await page.addInitScript(proj=>{
   localStorage.setItem("mp-tryb","techniczny");
   localStorage.setItem("szafki:projekt",JSON.stringify(proj));
 },fixture);
 await page.goto(app);
 await page.getByRole("button",{name:"Plan pomieszczenia",exact:true}).click();
 const d=page.getByRole("dialog",{name:"Plan pomieszczenia"});
 const btn=name=>d.getByRole("button",{name,exact:true});
 await btn("◇ Podgląd 3D").click();
 const svg=d.locator('[data-el="plan-3d"]');
 await svg.waitFor();
 await d.locator('[data-el="miarka-otworz"]').click();
 assert.equal(await svg.getAttribute("data-miarka-widok"),"3D","Widoczna Miarka nie działa w uproszczonym podglądzie 3D.");
 await d.locator('[data-el="miarka-przyciaganie"]').uncheck();
 await svg.scrollIntoViewIfNeeded();
 // Ściana 4 to x=0, bez mebli. W podglądzie przednie półprzezroczyste ściany
 // mogą zasłaniać posadzkę; mierzymy na wierzchniej, faktycznie wybranej ścianie.
 const punkty=[[0,900,650],[0,1500,1450]];
 const pts=await svg.evaluate((svg,punkty)=>{
   const m=svg.getScreenCTM();
   return punkty.map(([x,y,z])=>{
     const p=new DOMPoint((x-y)*.82,(x+y)*.4-z).matrixTransform(m);
     return {x:p.x,y:p.y,sciana:document.elementFromPoint(p.x,p.y)?.getAttribute("data-miarka-krawedz")};
   });
 },punkty);
 assert.deepEqual(pts.map(p=>p.sciana),["Ściana 4","Ściana 4"],"Punkty są na widocznej ścianie.");
 for(const {x,y} of pts)await page.mouse.click(x,y);
 const l=Number(await d.locator('[data-el="miarka-wynik"]').getAttribute("data-mm"));
 assert.ok(Math.abs(l-1000)<=10,"Różnice 600 mm w poziomie i 800 mm w pionie dają fizyczne 1000 mm.");
 assert.deepEqual(errors,[]);
 console.log("  OK   Miarka w uproszczonym 3D mierzy 1000 mm na rzeczywistej ścianie.");
}finally{await browser.close();}
