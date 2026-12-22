import assert from "node:assert/strict";
const pw=await import(process.env.PLAYWRIGHT||"/opt/node22/lib/node_modules/playwright/index.js");
const { chromium }=pw.chromium?pw:pw.default;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||"/opt/pw-browsers/chromium",args:["--no-sandbox","--enable-unsafe-swiftshader"]});
const app=process.env.URL||(process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const box=(pts,extra={})=>({v:1,closed:true,fixtures:[],mounts:[],openings:[],points:pts.map(([x,y],i)=>({id:"w"+(i+1),x,y,h:2600})),...extra});
const rect=[[0,0],[4000,0],[4000,3000],[0,3000]];
const cabinet={name:"Testowa szafka",W:600,H:720,D:560,levels:[{h:null,cols:[{kind:"doors",doors:1,w:null}]}]};
const scene='[data-el="plan-perspektywa-obraz"]';
const sleepReact=page=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
const inRoom=async(plan,op,over={})=>{
  const ctx=await browser.newContext({viewport:{width:1360,height:950}});
  const page=await ctx.newPage(),errors=[];page.setDefaultTimeout(16000);
  page.on("pageerror",e=>errors.push(e.message));
  const fixture={name:"Perspektywa",active:0,rooms:[{id:"p1",name:"Pokój",plan}],items:[{roomId:"p1",runId:"A",cab:cabinet}],runs:[{id:"A",roomId:"p1",name:"Ściana 1",wallW:4000}],...over};
  await page.addInitScript(proj=>{
    localStorage.setItem("mp-tryb","techniczny");
    localStorage.setItem("szafki:projekt",JSON.stringify(proj));
  },fixture);
  try{
    await page.goto(app);
    await page.getByRole("button",{name:"Plan pomieszczenia",exact:true}).click();
    const d=page.getByRole("dialog",{name:"Plan pomieszczenia"});
    const btn=name=>d.getByRole("button",{name,exact:true});
    const snapshot=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("szafki:projekt")));
    const prev=await snapshot();
    await btn("Widok z wnętrza 3D").click();
    const rzut=d.locator('[data-el="plan-perspektywa-rzut"]');
    const move=async(x,y)=>{
      // Pointer changes must pass through the real SVG.
      await rzut.scrollIntoViewIfNeeded();
      const p=await rzut.evaluate((el,[x,y])=>{const p=el.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(el.getScreenCTM());return {x:q.x,y:q.y};},[x,y]);
      await page.mouse.click(p.x,p.y);
      await sleepReact(page);
    };
    const obraz=d.locator(scene);
    const odczyt=()=>obraz.evaluate(el=>({x:+el.dataset.x,y:+el.dataset.y,z:+el.dataset.z,yaw:+el.dataset.yaw,pitch:+el.dataset.pitch,faces:JSON.parse(el.dataset.visible)}));
    await op({ctx,page,d,btn,move,obraz,odczyt,snapshot,prev});
    await btn("Zamknij bez zapisu").click();
    await sleepReact(page);
    assert.deepEqual((await snapshot()).rooms.map(r=>r.plan),prev.rooms.map(r=>r.plan),"kamera nie może zapisać ustawień w planie");
    assert.deepEqual(errors,[]);
  } finally {await ctx.close();}
};
try{
 await inRoom(box(rect,{openings:[{id:"ok",wallId:"w2",kind:"okno",at:1100,w:800,h:1000,z:1000}],
   mounts:[{runId:"A",wallId:"w1",at:0,reverse:false}],sync:{A:4000}}),async({d,btn,move,obraz,odczyt})=>{
   const a=await odczyt();
   assert.deepEqual([a.x,a.y,a.z],[2000,1500,1600]);assert.ok(a.faces.includes("okno"));assert.ok(a.faces.includes("sciana-w2"));assert.ok(!a.faces.includes("sciana-w4"));
   await move(1750,700);
   const p=await odczyt();assert.ok(Math.abs(p.x-1750)<12&&Math.abs(p.y-700)<12);
   await btn("Wskaż kierunek").click();await move(650,250);
   const b=await odczyt();assert.ok(b.yaw<-2);assert.deepEqual([b.x,b.y],[p.x,p.y]);assert.ok(b.faces.includes("mebel"));
   await obraz.focus();await obraz.press("ArrowUp");await obraz.press("ArrowRight");
   const c=await odczyt();assert.ok(c.pitch>b.pitch&&c.yaw>b.yaw);assert.deepEqual([c.x,c.y],[b.x,b.y]);
   const oko=d.locator('[data-el="plan-perspektywa-oko"]');
   await oko.fill("1200");await oko.press("Enter");assert.equal((await odczyt()).z,1200);
   await oko.fill("4000");await oko.press("Enter");assert.equal((await odczyt()).z,2600);assert.match(await d.locator('[data-el="plan-perspektywa"] [role=status]').innerText(),/ograniczono/);
   await oko.fill("-25");await oko.press("Enter");assert.equal((await odczyt()).z,0);
   // Zaokrąglenie 1600,5 → 1601 to nie ograniczenie do podłogi/sufitu (szukanie błędów 2026-12-21).
   await oko.fill("1600,5");await oko.press("Enter");assert.equal((await odczyt()).z,1601);
   assert.doesNotMatch(await d.locator('[data-el="plan-perspektywa"]').innerText(),/ograniczono/);
   console.log("OK środek, perspektywa i okno; ruch tylko z rzutu, wspólne sterowanie kierunkiem, ograniczenie oka");
 });
 const L=[[0,0],[4000,0],[4000,1000],[1000,1000],[1000,4000],[0,4000]];
 await inRoom(box(L),async({d,btn,move,odczyt})=>{
   const a=await odczyt();assert.ok(a.x<1000||a.y<1000);// najbliższy punkt z odstępem 300 mm od ścian (kamera tuż przy ścianie widziała tło zamiast niej)
   assert.ok(Math.abs(Math.hypot(a.x-2000,a.y-2000)-1300)<1,JSON.stringify(a));
   await move(2000,2000);
   assert.deepEqual(await odczyt(),a);
   const info=d.locator('[data-el="plan-perspektywa"] [role=status]');
   assert.match(await info.innerText(),/wewnątrz/);
   console.log("OK środek poza obrysem L i odmowa ruchu w puste ramię");
 });
 const trapez=[[0,0],[4000,0],[3500,3600],[500,3600]];
 const fixture={id:"p",wallId:"w1",kind:"soffit",at:0,w:4000,depth:600,z:1400,h:1200,angle:90,shape:"rect"};
 await inRoom(box(trapez,{fixtures:[fixture]}),async({btn,move,odczyt})=>{
   await move(900,300);
   const a=await odczyt();assert.equal(a.z,1400);
   await btn("Wskaż kierunek").click();await move(400,200);
   const b=await odczyt();assert.ok(b.faces.includes("obnizenie"));assert.ok(b.faces.some(f=>f.startsWith("sciana-")));
   console.log("OK obniżenie ogranicza oko; widoczna bryła i ściany skośnego pomieszczenia");
 });
} finally {await browser.close();}
