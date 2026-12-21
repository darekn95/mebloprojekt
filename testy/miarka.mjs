/* Miarka: wejścia użytkownika, syntetyczny projekt. Bez zapisu zmian aplikacji. */
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { chromium }=createRequire(import.meta.url)(process.env.PLAYWRIGHT || "/opt/node22/lib/node_modules/playwright/index.js");
const url=process.env.MIARKA_URL || (process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const b=await chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium"});
const e=n=>`[data-el="${n}"]`;
const points=[["p1",0,0],["p2",4000,0],["p3",4000,3000],["p4",0,3000]].map(([id,x,y])=>({id,x,y,h:2600,hInherited:true}));
const nearly=(a,b,t=.01)=>assert(Math.abs(a-b)<t,`${a} ~= ${b}`);
const wariant=async fn=>{
  const ctx=await b.newContext({viewport:{width:1450,height:1000}});
  const page=await ctx.newPage(),errors=[];
  page.on("pageerror",er=>errors.push(er.message));
  page.setDefaultTimeout(7500);
  await page.addInitScript(points=>{
    if(localStorage.getItem("szafki:projekt"))return;
    localStorage.setItem("mp-tryb","techniczny");
    localStorage.setItem("szafki:projekt",JSON.stringify({
      name:"Próby Miarki",active:0,rooms:[{id:"r1",name:"Kuchnia",plan:{v:1,closed:true,points,mounts:[],
        openings:[{id:"o1",wallId:"p1",kind:"okno",at:500,w:1000,h:1200,z:900}],
        fixtures:[{id:"f1",wallId:"p1",kind:"socket",at:1750,w:60,h:60,z:350,depth:0,existing:true}]}}],
      runs:[],items:[{roomId:"r1",cab:{name:"Szafka testowa",version:6,W:600,H:720,D:550,
        levels:[{cols:[{kind:"doors",hinge:"left",doors:1,shelfTargets:[400,null]}]}]}}]
    }));
  },points);
  try{
    await page.goto(url,{timeout:60000});
    await fn(page);
    assert.deepEqual(errors,[]);
  }finally{await ctx.close();}
};
const svgP=async (loc,x,y)=>loc.evaluate((el,[x,y])=>{const p=new DOMPoint(x,y).matrixTransform(el.getScreenCTM());return [p.x,p.y];},[x,y]);
const clickSvg=async(page,svg,x,y)=>{const p=await svgP(svg,x,y);await page.mouse.move(...p);await page.mouse.click(...p);};
const controls=async(p)=>{await p.locator(e("miarka-otworz")).click();return p;};
const dist=async(p)=>Number(await p.locator(e("miarka-wynik")).getAttribute("data-mm"));
try {
  await wariant(async p=>{
    await p.getByRole("button",{name:"Plan pomieszczenia",exact:true}).click();
    const d=p.getByRole("dialog",{name:"Plan pomieszczenia"});
    assert.equal(await d.locator(e("plan-tryb-pomiaru")).innerText(),"✓ Pomiar na budowie");
    await controls(d);
    const top=d.locator('[data-miarka-widok="Plan 2D"]');
    await clickSvg(p,top,0,0);await clickSvg(p,top,4000,0);
    nearly(await dist(d),4000);
    assert.equal(await d.locator(e("miarka-punkt")).count(),2);
    await d.locator(e("miarka-jednostka")).selectOption("cm");
    assert.match(await d.locator(e("miarka-wynik")).innerText(),/400 cm/);
    await d.locator(e("miarka-jednostka")).selectOption("mm");
    await d.getByLabel("Wybrana ściana").selectOption("p1");
    assert.equal(await d.locator(e("miarka-punkt")).count(),0);
    const wall=d.locator('[data-miarka-widok="Ściana"]');
    assert.equal(await wall.locator('[data-miarka-krawedz="parapet"]').count(),1);
    const r=wall.locator('[data-miarka-krawedz="rant okna"]');
    const y=Number(await r.getAttribute("y")), x=Number(await r.getAttribute("x"));
    await clickSvg(p,wall,x,y);
    assert.match(await d.locator(e("miarka-nazwa-punktu")).innerText(),/rant okna/);
    await d.locator(e("miarka-x1")).fill("80");
    await d.locator(e("miarka-od-punktu")).click();
    await d.locator(e("miarka-y2")).fill("300");
    nearly(await dist(d),300);
    const loc=d.locator(e("miarka-punkt")).first().locator("circle");
    const start=Number(await loc.getAttribute("cx"));
    await d.locator("li",{hasText:/okno · 1000 × 1200 mm/}).getByRole("button",{name:"Edytuj",exact:true}).click();
    await d.getByLabel("Od lewej krawędzi (mm)").fill(String(x+50));
    await d.getByRole("button",{name:"Zaktualizuj otwór",exact:true}).click();
    nearly(await dist(d),300);
    await p.waitForFunction(([sel,before])=>Number(document.querySelector(sel)?.getAttribute("cx"))>before,[e("miarka-punkt")+" circle",start]);
    const oldSnap=d.locator(e("miarka-przyciaganie"));
    await d.getByRole("button",{name:"Wyczyść",exact:true}).click();
    await oldSnap.uncheck();
    await clickSvg(p,wall,100,1500);await clickSvg(p,wall,637,1500);
    nearly(await dist(d),537,5); // syntetyczna mysz urządzenia może kwantyzować ekran
    assert.match(await d.locator(e("miarka-nazwa-punktu")).first().innerText(),/wolny punkt/);
    await d.locator(e("miarka-jednostka")).selectOption("cm");
    nearly(await dist(d),537,5);
    assert.match(await d.locator(e("miarka-wynik")).innerText(),/cm/);
    await d.locator(e("miarka-otworz")).click();
    assert.equal(await d.locator(e("miarka-punkt")).count(),0);
    assert.doesNotMatch(await p.evaluate(()=>localStorage.getItem("szafki:projekt")),/miarka/i);
    console.log("  OK Plan i elewacja: punkty, jednostki, przesuwane okno, odsunięcia i brak utrwalania");
  });
  await wariant(async p=>{
    const ctrl=p.locator(e("miarka-otworz")).first();
    await ctrl.click();
    const tools=p.locator(e("miarka-panel")).first();
    await tools.locator(e("miarka-tryb")).selectOption("element");
    const front=p.locator('svg[data-miarka-widok="Rysunek 2D"] [data-miarka-krawedz="Front"][data-miarka-wym]').first();
    await front.scrollIntoViewIfNeeded();
    const fb=await front.boundingBox();
    await p.mouse.click(fb.x+fb.width*.27,fb.y+fb.height*.39);
    assert.match(await p.locator(e("miarka-wymiary")).innerText(),/Front:.*×.*×.*mm/);
    await tools.locator(e("miarka-jednostka")).selectOption("cm");
    assert.match(await p.locator(e("miarka-wymiary")).innerText(),/Front:.*cm/);
    await p.getByRole("button",{name:"Otw.",exact:true}).first().click();
    const polka=p.locator('svg[data-miarka-widok="Rysunek 2D"] [data-miarka-krawedz="Półka"][data-miarka-wym]').first();
    await polka.click();
    assert.match(await p.locator(e("miarka-wymiary")).innerText(),/Półka:.*×.*×.*cm/);
    await p.getByRole("button",{name:"3D",exact:true}).first().click();
    const dib=p.locator('svg[data-miarka-widok="3D"]');
    await dib.waitFor();
    await tools.locator(e("miarka-tryb")).selectOption("distance");
    await tools.locator(e("miarka-przyciaganie")).uncheck();
    // Ortograficzne środki rzeczywiście widocznych ścian wyprowadzają punkty o znanych XYZ.
    await dib.scrollIntoViewIfNeeded();
    const wyb=await dib.evaluate(svg=>{
      const hits=[];
      for(const q of svg.querySelectorAll("[data-miarka-3d]")){
        const pp=[...q.points], z=q.getAttribute("data-miarka-3d").split(" ").map(Number);
        const xy=new DOMPoint(pp.reduce((a,x)=>a+x.x,0)/pp.length,pp.reduce((a,x)=>a+x.y,0)/pp.length).matrixTransform(q.getScreenCTM());
        if(xy.y<0||xy.y>innerHeight||document.elementsFromPoint(xy.x,xy.y).find(e=>e.hasAttribute("data-miarka-3d"))!==q)continue;
        hits.push({p:[xy.x,xy.y],m:[0,1,2].map(j=>z.filter((_,k)=>k%3===j).reduce((a,v)=>a+v,0)/pp.length)});
      }
      for(const a of hits){
        const b=hits.find(q=>q.m.every((v,k)=>Math.abs(v-a.m[k])>20)&&Math.hypot(q.p[0]-a.p[0],q.p[1]-a.p[1])>20);
        if(b)return [a,b];
      }
      return [];
    });
    assert(wyb.length===2&&wyb.every(Boolean),"potrzebne widoczne punkty na różnych XYZ");
    // Licz z faktycznych współrzędnych PointerEvent. Syntetyczna mysz może
    // zaokrąglić piksel, a skala widoku 3D zmienia mm przypadające na piksel.
    await p.evaluate(()=>{
      window.__miarkaProbaXYZ=[];
      window.addEventListener("click",ev=>{
        const el=document.elementsFromPoint(ev.clientX,ev.clientY).find(x=>x.hasAttribute("data-miarka-3d"));
        if(!el)return;
        const xy=[...el.points].slice(0,3).map(q=>new DOMPoint(q.x,q.y).matrixTransform(el.getScreenCTM()));
        const [A,B,C]=xy, x=B.x-A.x,y=B.y-A.y,u=C.x-A.x,v=C.y-A.y;
        const j=ev.clientX-A.x,k=ev.clientY-A.y,det=x*v-y*u;
        if(!det)return;
        const b=(j*v-k*u)/det,c=(x*k-y*j)/det;
        const w=el.getAttribute("data-miarka-3d").split(" ").map(Number);
        window.__miarkaProbaXYZ.push([0,1,2].map(n=>w[n]+b*(w[n+3]-w[n])+c*(w[n+6]-w[n])));
      },{capture:true});
    });
    for(const q of wyb)await p.mouse.click(...q.p);
    const result=await dist(p);
    const xyz=await p.evaluate(()=>window.__miarkaProbaXYZ);
    assert.equal(xyz.length,2);
    assert(xyz[0].every((v,k)=>Math.abs(v-xyz[1][k])>12),"rzeczywiste kliknięcia różnią się na wszystkich osiach");
    nearly(result,Math.hypot(...xyz[0].map((v,k)=>v-xyz[1][k])),.02);
    await p.getByRole("button",{name:/45° ▶/}).first().click();
    nearly(await dist(p),result);
    await p.getByTitle("Powiększ",{exact:true}).first().click();
    nearly(await dist(p),result);
    console.log("  OK Rysunek i 3D: modelowe formatki, odległość XYZ, obrót i zoom");
  });
} finally { await b.close(); }
