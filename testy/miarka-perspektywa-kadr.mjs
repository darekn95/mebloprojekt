/* Regresja 2026-12-21: obrót perspektywy nie rysuje znaczników Miarki poza ramką. */
import assert from "node:assert/strict";
const {chromium}=await import(process.env.PLAYWRIGHT||"./pw.mjs");
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||"/opt/pw-browsers/chromium"});
const url=process.env.PLAN_URL||(process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const ok=s=>console.log("  OK   "+s);
const read=page=>page.evaluate(()=>JSON.parse(localStorage.getItem("szafki:projekt")));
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
  const png=await page.evaluate(()=>{
    const c=document.createElement("canvas"); c.width=640;c.height=480;
    const g=c.getContext("2d");g.fillStyle="#f5f2ea";g.fillRect(0,0,640,480);
    g.strokeRect(80,60,480,340);
    return c.toDataURL("image/png").split(",")[1];
  });
  const image=el("plan-podklad-obraz",dlg);
  await el("plan-podklad-plik",dlg).setInputFiles({mimeType:"image/png",name:"szkic-testowy.png",buffer:Buffer.from(png,"base64")});
  await image.waitFor();
  await el("plan-wniesienie",dlg).locator("summary").click();
  assert.match(await el("plan-wniesienie",dlg).innerText(),/brakuje 20 mm na szerokość/);
  const przed=(await read(page)).rooms[0].plan.points;
  const miarka=el("miarka-otworz",dlg);
  await miarka.click();
  const svg=el("plan-2d",dlg);
  await svg.scrollIntoViewIfNeeded();
  await el("miarka-przyciaganie",dlg).uncheck();
  for(const [x,y] of [[.42,.42],[.55,.59]]){
    const rect=await svg.boundingBox();
    await page.mouse.click(rect.x+x*rect.width,rect.y+y*rect.height);
  }
  await el("miarka-wynik",dlg).waitFor();
  await el("miarka-jednostka",dlg).selectOption("cm");
  assert.match(await el("miarka-wynik",dlg).innerText(),/cm/);
  assert.equal(await image.count(),1);
  await dlg.getByRole("button",{name:"Ustaw skalę",exact:true}).click();
  assert.equal(await miarka.count(),0);
  await dlg.getByRole("button",{name:"Anuluj skalowanie",exact:true}).click();
  await miarka.click();
  assert.equal(await el("miarka-wynik",dlg).count(),0);
  await dlg.getByRole("button",{name:"Widok z wnętrza 3D",exact:true}).click();
  await miarka.click();
  const obraz=el("plan-perspektywa-obraz",dlg);
  const cel=obraz.locator("svg[data-miarka-widok=\"3D\"]");
  await cel.waitFor();
  assert.ok(await cel.locator("[data-miarka-3d]").count()>0);
  await el("miarka-jednostka",dlg).selectOption("mm");
  await cel.scrollIntoViewIfNeeded();
  const cele=await cel.evaluate(svg=>{
    const rect=svg.getBoundingClientRect(), pts=[];
    for(const dy of [.4,.5,.6,.7,.3])for(const dx of [.35,.6,.45,.55,.72,.25]){
      const x=rect.left+dx*rect.width,y=rect.top+dy*rect.height;
      const t=document.elementFromPoint(x,y);
      if(t?.hasAttribute("data-miarka-3d")&&svg.contains(t))pts.push({x,y});
    }
    return pts;
  });
  assert.ok(cele.length>=2,"Widoczne powierzchnie do pomiaru perspektywy");
  for (const {x,y} of [cele[0],cele[cele.length-1]]) await page.mouse.click(x,y);
  await el("miarka-wynik",dlg).waitFor();
  assert.match(await el("miarka-wynik",dlg).innerText(),/Odległość 3D: [^ ]/);
  const wynik = await el("miarka-wynik",dlg).getAttribute("data-mm");
  const granice = async () => ({box:await cel.boundingBox(), points:await el("miarka-punkt",dlg).locator("circle").evaluateAll(q=>q.map(c=>[+c.getAttribute("cx"),+c.getAttribute("cy")]))});
  const poczatkowe=(await granice()).points;
  assert.equal(poczatkowe.length,2);
  let czyZnika=false;
  for(let turn=0;turn<17;turn++){
    await obraz.press("ArrowRight");
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    const {box,points}=await granice();
    if(points.length<2)czyZnika=true;
    for(const [x,y] of points) assert.ok(x>=box.x-1&&x<=box.x+box.width+1&&y>=box.y-1&&y<=box.y+box.height+1,
      "Znacznik pomiaru wyszedł poza obraz z kamery: "+JSON.stringify({turn,x,y,box}));
    assert.equal(await el("miarka-wynik",dlg).getAttribute("data-mm"),wynik);
  }
  assert.ok(czyZnika,"Obrót rzeczywiście wyprowadził przynajmniej jeden punkt z kadru.");
  for(let turn=0;turn<17;turn++)await obraz.press("ArrowLeft");
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const powrot=(await granice()).points;
  assert.equal(powrot.length,2,"Punkty wracają po skierowaniu kamery na pierwotny kadr.");
  for(let i=0;i<2;i++)assert.ok(Math.hypot(powrot[i][0]-poczatkowe[i][0],powrot[i][1]-poczatkowe[i][1])<=1);
  assert.equal(await el("miarka-wynik",dlg).getAttribute("data-mm"),wynik);
  ok("Obrót kamery nie rysuje znaczników poza kadrem i nie zmienia odległości.");
} finally { await browser.close(); }
