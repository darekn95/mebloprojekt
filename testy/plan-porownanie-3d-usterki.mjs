/* 2026-12-21: przeklikanie „Porównaj w 3D” — usterki znalezione na main (732c3bb):
   start w L tuż przy ścianie (prawy widok pokazywał tło), oko równo z sufitem drugiego wariantu (tło nad ścianami),
   brak wyróżnienia wybranego widoku i trybu rzutu, widoki po ~150 px na telefonie, brak mebli drugiego wariantu na rzucie. */
import assert from "node:assert/strict";
const pw=await import(process.env.PLAYWRIGHT||"/opt/node22/lib/node_modules/playwright/index.js");
const { chromium }=pw.chromium?pw:pw.default;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||"/opt/pw-browsers/chromium",args:["--no-sandbox","--enable-unsafe-swiftshader"]});
const app=process.env.PLAN_URL||process.env.URL||(process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const drzwi={levels:[{h:null,cols:[{kind:"doors",w:null,doors:1,shelfTargets:[null]}]}]};
const pts=(a,h)=>a.map(([x,y],j)=>({id:"w"+(j+1),x,y,h}));
const fixture={name:"Prostokąt i L",active:0,
  rooms:[{id:"p1",name:"Prostokąt",grupaWariantow:"w1",nazwaGrupyWariantow:"Kuchnia",wariantDoWyceny:true,
      plan:{v:1,pierwszy:"plan",closed:true,points:pts([[0,0],[4000,0],[4000,3000],[0,3000]],2600),mounts:[{runId:"c1",wallId:"w1",at:0}],openings:[]}},
    {id:"p2",name:"Elka",grupaWariantow:"w1",nazwaGrupyWariantow:"Kuchnia",
      plan:{v:1,pierwszy:"plan",closed:true,points:pts([[0,0],[4000,0],[4000,1000],[1500,1000],[1500,3000],[0,3000]],2400),mounts:[{runId:"c2",wallId:"w1",at:0}],openings:[]}}],
  runs:[{id:"c1",name:"S1",roomId:"p1",wallW:4000,worktop:true},{id:"c2",name:"S1",roomId:"p2",wallW:4000,worktop:true}],
  items:[{roomId:"p1",runId:"c1",cab:{name:"A",W:600,H:720,D:560,...drzwi}},{roomId:"p2",runId:"c2",cab:{name:"B",W:900,H:720,D:560,...drzwi}}]};
const otworz=async viewport=>{
  const page=await browser.newPage({viewport});page.setDefaultTimeout(16000);page.errors=[];
  page.on("pageerror",e=>page.errors.push(e.message));
  await page.addInitScript(proj=>{localStorage.setItem("mp-tryb","techniczny");localStorage.setItem("szafki:projekt",JSON.stringify(proj));},fixture);
  await page.goto(app);
  await page.getByRole("button",{name:"Plan pomieszczenia",exact:true}).click();
  const d=page.getByRole("dialog",{name:"Plan pomieszczenia"});
  await d.getByRole("button",{name:"Porównaj w 3D",exact:true}).click();
  const panel=d.locator('[data-el="plan-porownanie-3d"]');
  await panel.locator('[data-el="plan-perspektywa-obraz"]').nth(1).waitFor();
  return {page,d,panel,obrazy:panel.locator('[data-el="plan-perspektywa-obraz"]')};
};
// udział pikseli w kolorze tła sceny (clearColor .78 .85 .89) — w zamkniętym pokoju tła nie widać
const tlo=async obraz=>{
  const png=(await obraz.locator("canvas").screenshot()).toString("base64");
  return obraz.page().evaluate(async b64=>{
    const img=await createImageBitmap(await (await fetch("data:image/png;base64,"+b64)).blob());
    const c=new OffscreenCanvas(img.width,img.height),g=c.getContext("2d");g.drawImage(img,0,0);
    const d=g.getImageData(0,0,img.width,img.height).data;let n=0;
    for(let i=0;i<d.length;i+=4)if(Math.abs(d[i]-199)<4&&Math.abs(d[i+1]-217)<4&&Math.abs(d[i+2]-227)<4)n++;
    return n/(d.length/4);
  },png);
};
try{
  {const {page,d,panel,obrazy}=await otworz({width:1360,height:950});
    const cam=await obrazy.evaluateAll(e=>e.map(o=>["x","y","z"].map(k=>+o.dataset[k])));
    assert.deepEqual(cam[0],cam[1]);
    const [x,y]=cam[0];
    // wspólny punkt: w Prostokącie i w ramieniu L, co najmniej 300 mm od ścian obu obrysów
    assert.ok(y<=700+1&&y>=300-1&&x>=300-1&&x<=3700+1,JSON.stringify(cam[0]));
    for(const o of [0,1])assert.ok(await tlo(obrazy.nth(o))<.01,"widok "+o+" pokazuje tło zamiast ścian");
    console.log("  OK   start w części wspólnej z odstępem od ścian; oba widoki bez tła");
    const oko=panel.locator('[data-el="plan-perspektywa-oko"]');
    await oko.fill("2600");await oko.press("Enter");
    assert.deepEqual(await obrazy.evaluateAll(e=>e.map(o=>+o.dataset.z)),[2400,2400]);
    await obrazy.nth(1).focus();for(let i=0;i<3;i++)await obrazy.nth(1).press("ArrowDown");
    for(const o of [0,1])assert.ok(await tlo(obrazy.nth(o))<.01,"oko pod sufitem: widok "+o+" pokazuje tło");
    await oko.fill("0");await oko.press("Enter");
    for(let i=0;i<6;i++)await obrazy.nth(1).press("ArrowUp");
    for(const o of [0,1])assert.ok(await tlo(obrazy.nth(o))<.01,"oko przy posadzce: widok "+o+" pokazuje tło");
    console.log("  OK   oko równo z sufitem i posadzką: płaszczyzny widoczne, pole pokazuje wpisaną granicę");
    const tloPrzycisku=b=>b.evaluate(e=>getComputedStyle(e).backgroundColor);
    const porownaj=d.getByRole("button",{name:"Porównaj w 3D",exact:true}),wnetrze=d.getByRole("button",{name:"Widok z wnętrza 3D",exact:true});
    assert.equal(await porownaj.getAttribute("aria-pressed"),"true");
    assert.notEqual(await tloPrzycisku(porownaj),await tloPrzycisku(wnetrze));
    const punkt=panel.getByRole("button",{name:"Wskaż punkt",exact:true}),kier=panel.getByRole("button",{name:"Wskaż kierunek",exact:true});
    const przed=await tloPrzycisku(punkt);assert.notEqual(przed,await tloPrzycisku(kier));
    await kier.click();assert.equal(await tloPrzycisku(kier),przed);
    console.log("  OK   wybrany widok i tryb rzutu są wyróżnione");
    assert.ok(await panel.locator('[data-el="plan-porownanie-mebel"]').count()>=1);
    await d.getByLabel("Porównaj z wariantem").selectOption("p2");
    assert.deepEqual(page.errors,[]);
    await d.getByRole("button",{name:"Zamknij bez zapisu",exact:true}).click();
    const st=await page.evaluate(()=>JSON.parse(localStorage.getItem("szafki:projekt")));
    assert.equal(st.rooms.find(r=>r.wariantDoWyceny).id,"p1");
    console.log("  OK   rzut pokazuje meble drugiego wariantu; zamknięcie nie zmienia projektu");
    await page.close();}
  {const {page,obrazy}=await otworz({width:390,height:844});
    const r=await obrazy.evaluateAll(e=>e.map(o=>{const b=o.getBoundingClientRect();return {w:b.width,top:b.top,bottom:b.bottom};}));
    assert.ok(r.every(b=>b.w>250),JSON.stringify(r));assert.ok(r[1].top>=r[0].bottom,JSON.stringify(r));
    assert.deepEqual(page.errors,[]);
    console.log("  OK   telefon: widoki jeden pod drugim, pełna szerokość");
    await page.close();}
}finally{await browser.close();}
