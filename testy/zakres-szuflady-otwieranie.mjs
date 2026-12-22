/* Zakres zmian (Darek 2026-12-22, „Tak” na trzy ustawienia): system szuflad, otwieranie drzwi i klap (uchwyt / tip-on), kierunek
   usłojenia — tylko ta szafka / cały ciąg / całe pomieszczenie (z wolnostojącymi) / cały projekt (po jednym wariancie z grupy).
   Szafka bez szuflad / bez drzwi pominięta z powodem, jedno „Cofnij”, wybór znika po cofnięciu zmiany w szafce, oba tryby. */
import assert from "node:assert/strict";
const pw=await import(process.env.PLAYWRIGHT || "/opt/node22/lib/node_modules/playwright/index.js");
const { chromium }=pw.chromium ? pw : pw.default;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium",args:["--no-sandbox"]});
const ok=(l)=>console.log("  OK   "+l);
try {
  const page=await browser.newPage({viewport:{width:1600,height:1100}});
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  const szuf=()=>({kind:"drawers",w:null,drawers:[{h:"auto"},{h:"auto"},{h:"auto"}]});
  const drzwi=()=>({kind:"doors",doors:2,w:null,handles:[true,true]});
  const cab=(name,cols)=>({name,W:800,H:720,D:560,levels:[{h:null,cols}]});
  const fixture={name:"Zakres szuflad fikcyjny",active:0,
    rooms:[{id:"p1",name:"Kuchnia"},{id:"p2",name:"Salon"},
      {id:"p3",name:"Łazienka · Wariant 1",grupaWariantow:"w1",nazwaGrupyWariantow:"Łazienka"},{id:"p4",name:"Łazienka · Wariant 2",grupaWariantow:"w1",nazwaGrupyWariantow:"Łazienka",wariantDoWyceny:true}],
    runs:[{id:"r1",roomId:"p1",name:"1",wallW:4000},{id:"r3",roomId:"p3",name:"1",wallW:3200},{id:"r4",roomId:"p4",name:"1",wallW:3200}],
    items:[{cab:cab("A",[szuf(),drzwi()]),runId:"r1"},{cab:cab("B",[szuf()]),runId:"r1"},{cab:cab("C",[drzwi()]),runId:"r1"},
      {cab:cab("F",[szuf(),drzwi()]),runId:null,roomId:"p1"},{cab:cab("S",[szuf(),drzwi()]),runId:null,roomId:"p2"},
      {cab:cab("V1",[szuf(),drzwi()]),runId:"r3"},{cab:cab("V2",[szuf(),drzwi()]),runId:"r4"}]};
  await page.addInitScript(proj=>{
    if(!sessionStorage.getItem("z-fixture")) { localStorage.setItem("mp-tryb","szczegolowa");localStorage.setItem("szafki:projekt",JSON.stringify(proj));sessionStorage.setItem("z-fixture","1"); }
    window.__mpBezZwijania=true;
  },fixture);
  await page.goto(process.env.URL || (process.env.STD ? "http://127.0.0.1:5199/standalone-local.html" : "http://127.0.0.1:5205/mebloprojekt-app.html"),{waitUntil:"networkidle"});
  await page.waitForTimeout(1200);
  const proj=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("szafki:projekt")));
  const czekaj=(f)=>page.waitForFunction((src)=>{ const p=JSON.parse(localStorage.getItem("szafki:projekt")); try{return new Function("p","return "+src)(p);}catch(e){return false;} },f,{timeout:8000});
  const zakl=async(k)=>{ const x=page.locator(`[data-el="makieta"] nav [data-zakl="${k}"]`);
    if((await x.getAttribute("aria-pressed"))!=="true"||!(await page.locator('[data-el="mak-karta-panel"]').count()))await x.click(); await page.waitForTimeout(300); };
  const sys=(c)=>c.levels[0].cols.filter(k=>k.kind==="drawers").flatMap(k=>k.drawers.map(d=>d.system||"vbox"));
  const wynik=()=>page.locator('[data-el="zakres-zbiorczy-wynik"]').first().innerText();

  // makieta szczegółowa: system szuflad
  await zakl("szuflady");
  const kol=async(n)=>{ const b=page.locator('[data-el="mak-karta-panel"] button',{hasText:new RegExp(`^kol\\. ${n}$`)}); if(await b.count())await b.first().click(); await page.waitForTimeout(300); };
  await kol(1);
  await page.locator('[data-el="mak-szuf-boki"][data-v="plyta"]').first().click();
  await czekaj('p.items[0].cab.levels[0].cols[0].drawers.every(d=>d.system==="dxs")');
  let p=await proj();
  assert.deepEqual(p.items.slice(1).map(it=>sys(it.cab).join()),["vbox,vbox,vbox","","vbox,vbox,vbox","vbox,vbox,vbox","vbox,vbox,vbox","vbox,vbox,vbox"]);
  ok("makieta: zmiana systemu w kolumnie A — reszta bez zmian");
  await page.locator('[data-el="zakres-zbiorczy"][data-typ="szuflady"] [data-zakres="pokoj"]').click();
  await czekaj('p.items[3].cab.levels[0].cols[0].drawers.every(d=>d.system==="dxs")');
  p=await proj();
  assert.deepEqual(p.items.map(it=>sys(it.cab).join()),["dxs,dxs,dxs","dxs,dxs,dxs","","dxs,dxs,dxs","vbox,vbox,vbox","vbox,vbox,vbox","vbox,vbox,vbox"]);
  assert.match(await wynik(),/Zmieniono: 2, pominięto: 1 · bez szuflad: 1/);
  ok("szuflady „Całe pomieszczenie”: B i wolnostojąca F na DXS-3D, C (bez szuflad) pominięta, Salon i łazienka bez zmian");
  await page.getByTitle("Cofnij (Ctrl+Z)",{exact:true}).first().click();
  await czekaj('p.items[1].cab.levels[0].cols[0].drawers.every(d=>(d.system||"vbox")==="vbox")');
  p=await proj();
  assert.deepEqual(p.items.map(it=>sys(it.cab).join()),["dxs,dxs,dxs","vbox,vbox,vbox","","vbox,vbox,vbox","vbox,vbox,vbox","vbox,vbox,vbox","vbox,vbox,vbox"]);
  ok("jedno „Cofnij” cofa szuflady w B i F, A zostaje na DXS-3D");

  // makieta: otwieranie drzwi
  await zakl("drzwi");
  await kol(2);
  const tip=page.locator('[data-el="mak-otw"][data-v="tipon"]').first();
  await tip.click();
  await czekaj('p.items[0].cab.levels[0].cols[1].otwieranie?.[0]==="tipon"');
  await page.locator('[data-el="zakres-zbiorczy"][data-typ="otwieranie"] [data-zakres="projekt"]').click();
  await czekaj('p.items[6].cab.levels[0].cols[1].otwieranie?.[0]==="tipon"');
  p=await proj();
  const tipon=(it)=>it.cab.levels[0].cols.some(c=>(c.otwieranie||[])[0]==="tipon"&&c.handles[0]===false);
  assert.deepEqual(p.items.map(tipon),[true,false,true,true,true,false,true]);
  assert.match(await wynik(),/Zmieniono: 4, pominięto: 2 · bez drzwi: 1 · inne warianty: 1/);
  ok("tip-on „Cały projekt”: z łazienki tylko wariant do wyceny, B (bez drzwi) pominięta");
  // szuflady nie zmieniają się przy otwieraniu drzwi
  assert.deepEqual(p.items.map(it=>sys(it.cab).join()),["dxs,dxs,dxs","vbox,vbox,vbox","","vbox,vbox,vbox","vbox,vbox,vbox","vbox,vbox,vbox","vbox,vbox,vbox"]);
  ok("otwieranie drzwi nie rusza szuflad");

  // tryb techniczny: usłojenie i otwieranie w całej szafce
  await page.evaluate(()=>localStorage.setItem("mp-tryb","techniczny"));
  await page.reload({waitUntil:"networkidle"}); await page.waitForTimeout(1200);
  const plyty=page.locator("section",{has:page.locator("h2",{hasText:/^Płyty/})});
  const chk=page.getByLabel("Kierunek usłojenia ma znaczenie");
  if(!await chk.isVisible())await plyty.locator("h2").first().click();
  await chk.check();
  await czekaj('p.items[0].cab.grainMatters===true');
  await page.locator('[data-el="zakres-zbiorczy"][data-typ="uslojenie"] [data-zakres="ciag"]').click();
  await czekaj('p.items[1].cab.grainMatters===true');
  p=await proj();
  assert.deepEqual(p.items.map(it=>!!it.cab.grainMatters),[true,true,true,false,false,false,false]);
  assert.match(await wynik(),/Zmieniono: 2, pominięto: 0/);
  ok("technik: „Kierunek usłojenia ma znaczenie” — cały ciąg (B, C), reszta bez zmian");
  // po cofnięciu zmiany w szafce wybór znika
  await chk.uncheck();
  await czekaj('p.items[0].cab.grainMatters===false');
  assert.equal(await page.locator('[data-el="zakres-zbiorczy"][data-typ="uslojenie"]').count(),1);
  await page.getByTitle("Cofnij (Ctrl+Z)",{exact:true}).first().click();
  await czekaj('p.items[0].cab.grainMatters===true');
  assert.equal(await page.locator('[data-el="zakres-zbiorczy"]').count(),0);
  ok("po „Cofnij” w szafce wybór zakresu znika");

  const otw=page.locator('[data-el="otwieranie-szafki"]');
  if(!await otw.isVisible())await page.getByRole("heading",{name:"Struktura wnętrza",exact:true}).click();
  await otw.getByRole("button",{name:"uchwyt",exact:true}).click();
  await czekaj('p.items[0].cab.levels[0].cols[1].handles[0]===true');
  await page.locator('[data-el="zakres-zbiorczy"][data-typ="otwieranie"] [data-zakres="pokoj"]').click();
  await czekaj('p.items[3].cab.levels[0].cols[1].handles[0]===true');
  p=await proj();
  assert.deepEqual(p.items.map(tipon),[false,false,false,false,true,false,true]);
  ok("technik: uchwyt w całej szafce i „Całe pomieszczenie” (C, F), Salon i łazienka bez zmian");

  // technik: system przy jednej szufladzie, potem cały ciąg
  const sel=page.locator('select[title^="System szuflady"]').first();
  await sel.selectOption("tbx");
  await czekaj('p.items[0].cab.levels[0].cols[0].drawers.some(d=>d.system==="tbx")');
  await page.locator('[data-el="zakres-zbiorczy"][data-typ="szuflady"] [data-zakres="ciag"]').click();
  await czekaj('p.items[1].cab.levels[0].cols[0].drawers.every(d=>d.system==="tbx")');
  p=await proj();
  assert.deepEqual(p.items.map(it=>sys(it.cab).join()),["tbx,tbx,tbx","tbx,tbx,tbx","","vbox,vbox,vbox","vbox,vbox,vbox","vbox,vbox,vbox","vbox,vbox,vbox"]);
  assert.match(await wynik(),/Zmieniono: 2, pominięto: 1 · bez szuflad: 1/);
  ok("technik: TANDEMBOX przy szufladzie → cały ciąg (wszystkie szuflady A i B), C bez szuflad pominięta");

  assert.deepEqual(errors,[]);
  ok("bez błędów strony");
} finally { await browser.close(); }
