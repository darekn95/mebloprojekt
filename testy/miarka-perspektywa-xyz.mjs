/* 2026-12-21: rzeczywisty wymiar XYZ i zaczepy Miarki w perspektywie. */
import assert from "node:assert/strict";
const {chromium}=await import(process.env.PLAYWRIGHT||"./pw.mjs");
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||"/opt/pw-browsers/chromium"});
const url=process.env.PLAN_URL||(process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const ok=s=>console.log("  OK   "+s);
const fixture={
  wersja:2,name:"Paczka funkcji — test",active:0,nrSzafekMax:1,
  rooms:[{id:"r1",name:"Kuchnia",plan:{v:1,pierwszy:"plan",closed:true,
    points:[[0,0],[3600,0],[3600,3200],[0,3200]].map(([x,y],i)=>({id:"w"+(i+1),x,y,h:2700})),
    mounts:[{runId:"A",wallId:"w1",at:0}],
    openings:[{kind:"przejście",id:"door",wallId:"w2",at:950,w:880,h:2060,z:0,swiatloW:580}]}}],
  runs:[{id:"A",name:"Ściana 1",roomId:"r1",wallW:3600,gap:0,mountY:0,worktop:false,offset:250}],
  items:[{nr:1,roomId:"r1",runId:"A",cab:{name:"Słupek do testu",version:6,W:600,H:2400,D:600,
    ustalenia:[{id:"a",tekst:"Przykładowe ustalenie",data:"2026-12-20T11:00:00.000Z"}],
    levels:[{cols:[{kind:"doors",hinge:"left",doors:1}]}]}}]
};
try{
  const page=await browser.newPage({viewport:{width:1500,height:1150}}),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.addInitScript(projekt=>{
    if(!localStorage.getItem("szafki:projekt")) localStorage.setItem("szafki:projekt",JSON.stringify(projekt));
    localStorage.setItem("mp-tryb","techniczny");
    window.__mpBezZwijania=true;
  },fixture);
  await page.goto(url);
  const el=(name,root=page)=>root.locator(`[data-el="${name}"]`);
  const open=()=>page.getByRole("button",{name:"Plan pomieszczenia",exact:true}).click();
  const dlg=page.getByRole("dialog",{name:"Plan pomieszczenia"});
  await open();
  await dlg.getByRole("button",{name:"Widok z wnętrza 3D",exact:true}).click();
  await el("miarka-otworz",dlg).click();
  await el("miarka-przyciaganie",dlg).uncheck();
  const obraz=el("plan-perspektywa-obraz",dlg);
  const cel=obraz.locator("svg[data-miarka-widok=\"3D\"]");
  await cel.waitFor();
  assert.ok(await cel.locator("[data-miarka-3d]").count()>0);
  await el("miarka-jednostka",dlg).selectOption("mm");
  // Dwa fizyczne punkty: posadzka i ściana, w różnych głębokościach.
  const punkty=[[3000,2450,0],[3600,2050,1200]];
  for(let i=0;i<8;i++)await obraz.press("ArrowDown");
  await cel.scrollIntoViewIfNeeded();
  const projekcja=()=>cel.evaluate((svg,xyz)=>{
    const dom=svg.parentElement.dataset;
    const c=Object.fromEntries(["x","y","z","yaw","pitch"].map(k=>[k,Number(dom[k])]));
    const hit=[];
    for(const [x,y,z] of xyz){
      const vx=x-c.x,vy=y-c.y,vz=z-c.z;
      const odl=vx*Math.cos(c.yaw)+vy*Math.sin(c.yaw);
      const axis=vy*Math.cos(c.yaw)-vx*Math.sin(c.yaw);
      const dep=odl*Math.cos(c.pitch)+vz*Math.sin(c.pitch);
      const pion=vz*Math.cos(c.pitch)-odl*Math.sin(c.pitch);
      const p=new DOMPoint(400+512*axis/dep,260-512*pion/dep).matrixTransform(svg.getScreenCTM());
      hit.push({x:p.x,y:p.y,tag:document.elementFromPoint(p.x,p.y)?.getAttribute("data-miarka-krawedz")});
    }
    return hit;
  },punkty);
  const clicks=await projekcja();
  assert.ok(clicks.every(k=>k.tag),JSON.stringify(clicks));
  for(const {x,y} of clicks)await page.mouse.click(x,y);
  const wynikEl=el("miarka-wynik",dlg);
  await wynikEl.waitFor();
  assert.ok(Math.abs(Number(await wynikEl.getAttribute("data-mm"))-1400)<=12,
    "Odległość między punktami o różnicy 600/400/1200 mm powinna wynosić 1400 mm.");
  await obraz.press("ArrowRight");
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const marks=await el("miarka-punkt",dlg).locator("circle").evaluateAll(q=>q.map(c=>[+c.getAttribute("cx"),+c.getAttribute("cy")]));
  assert.equal(marks.length,2);
  const po=await projekcja();
  for(let i=0;i<2;i++)assert.ok(Math.hypot(po[i].x-marks[i][0],po[i].y-marks[i][1])<=2,"Przesunięty znacznik pasuje do współrzędnych modelu.");
  assert.ok(Math.abs(Number(await wynikEl.getAttribute("data-mm"))-1400)<=12);
  ok("Dwie różne głębokości i wysokości: 1400 mm w perspektywie; po obrocie punkty trzymają model.");
} finally { await browser.close(); }
