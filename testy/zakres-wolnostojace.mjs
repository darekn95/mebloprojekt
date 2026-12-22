/* „Cały projekt” przy uchwytach, lakierze i producencie zawiasów (po jednym wariancie z grupy) i „Całe pomieszczenie” z szafkami wolnostojącymi — przy uchwytach, lakierze i dekorach płyt (Darek 2026-12-22: „jeżeli jest
   całe pomieszczenie, to ma dotyczyć całego pomieszczenia dla wszystkich tych elementów”). Szafka wolnostojąca w innym pomieszczeniu
   zostaje bez zmian; jedno „Cofnij” cofa całą akcję. */
import assert from "node:assert/strict";
const pw=await import(process.env.PLAYWRIGHT || "/opt/node22/lib/node_modules/playwright/index.js");
const { chromium }=pw.chromium ? pw : pw.default;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium",args:["--no-sandbox"]});
const ok=(l)=>console.log("  OK   "+l);
try {
  const page=await browser.newPage({viewport:{width:1600,height:1100}});
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  const cab=(name)=>({name,W:600,H:720,D:560,lakier:{fronty:true,hex:"#efece6"}});
  const fixture={name:"Wolnostojące fikcyjne",active:0,rooms:[{id:"p1",name:"Kuchnia"},{id:"p2",name:"Salon"},
      {id:"p3",name:"Łazienka · Wariant 1",grupaWariantow:"w1",nazwaGrupyWariantow:"Łazienka"},{id:"p4",name:"Łazienka · Wariant 2",grupaWariantow:"w1",nazwaGrupyWariantow:"Łazienka",wariantDoWyceny:true}],
    runs:[{id:"r1",roomId:"p1",name:"1",wallW:3200},{id:"r3",roomId:"p3",name:"1",wallW:3200},{id:"r4",roomId:"p4",name:"1",wallW:3200}],
    items:[{cab:cab("A"),runId:"r1",roomId:"p1"},{cab:cab("B"),runId:"r1",roomId:"p1"},{cab:cab("F"),runId:null,roomId:"p1"},{cab:cab("S"),runId:null,roomId:"p2"},
      {cab:cab("V1"),runId:"r3",roomId:"p3"},{cab:cab("V2"),runId:"r4",roomId:"p4"}]};
  await page.addInitScript(proj=>{
    if(!sessionStorage.getItem("w-fixture")) { localStorage.setItem("mp-tryb","techniczny");localStorage.setItem("szafki:projekt",JSON.stringify(proj));sessionStorage.setItem("w-fixture","1"); }
    window.__mpBezZwijania=true;
  },fixture);
  await page.goto(process.env.URL || (process.env.STD ? "http://127.0.0.1:5199/standalone-local.html" : "http://127.0.0.1:5205/mebloprojekt-app.html"));
  await page.getByRole("heading",{name:"Struktura wnętrza",exact:true}).waitFor();
  const proj=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("szafki:projekt")));
  const czekaj=(f,arg)=>page.waitForFunction(([src,a])=>{ const p=JSON.parse(localStorage.getItem("szafki:projekt")); return new Function("p","a","return "+src)(p,a); },[f,arg],{timeout:8000});

  // uchwyty
  const model=page.locator('[data-el="model-uchwytu-szafki"] select');
  if(!await model.isVisible())await page.getByRole("heading",{name:"Struktura wnętrza",exact:true}).click();
  await model.selectOption("reling96");
  await czekaj('p.items.filter(x=>x.cab.handleModel?.model==="reling96").length===1');
  await page.locator('[data-el="zakres-modelu-uchwytu"] [data-zakres="pokoj"]').click();
  await czekaj('p.items.filter(x=>x.cab.handleModel?.model==="reling96").length===3');
  let p=await proj();
  assert.deepEqual(p.items.map(x=>x.cab.handleModel?.model||null),["reling96","reling96","reling96",null,null,null]);
  assert.match(await page.getByRole("status").filter({hasText:"Zmieniono:"}).first().innerText(),/Zmieniono: 2, pominięto: 0/);
  ok("uchwyt „Całe pomieszczenie”: B w ciągu i wolnostojąca F, Salon bez zmian");
  await page.getByTitle("Cofnij (Ctrl+Z)",{exact:true}).click();
  await czekaj('p.items.filter(x=>x.cab.handleModel?.model==="reling96").length===1');
  ok("jedno „Cofnij” cofa uchwyt w B i F");
  // „Cały projekt” przy uchwytach: Salon i z łazienki tylko wariant do wyceny
  await model.selectOption("dowolny");
  await model.selectOption("reling96");
  await page.locator('[data-el="zakres-modelu-uchwytu"] [data-zakres="projekt"]').click();
  await czekaj('p.items.filter(x=>x.cab.handleModel?.model==="reling96").length===5');
  p=await proj();
  assert.deepEqual(p.items.map(x=>x.cab.handleModel?.model||null),["reling96","reling96","reling96","reling96",null,"reling96"]);
  assert.match(await page.getByRole("status").filter({hasText:"Zmieniono:"}).first().innerText(),/Zmieniono: 4, pominięto: 1 · inne warianty: 1/);
  ok("uchwyt „Cały projekt”: wszystkie pomieszczenia, z grupy wariantów tylko wariant do wyceny");
  await page.getByTitle("Cofnij (Ctrl+Z)",{exact:true}).click();
  await czekaj('p.items.filter(x=>x.cab.handleModel?.model==="reling96").length===1');

  // lakier
  const plyty=page.locator("section",{has:page.locator("h2",{hasText:/^Płyty/})});
  if(!await page.locator('[data-el="lakier-karta"] [data-el="lakier-hex"]').isVisible())await plyty.locator("h2").first().click();
  await page.locator('[data-el="lakier-karta"] [data-el="lakier-hex"]').fill("#336699");
  await czekaj('p.items[0].cab.lakier.hex==="#336699"');
  await page.locator('[data-el="zakres-wykonczenia"] button',{hasText:"Całe pomieszczenie"}).click();
  await czekaj('p.items.filter(x=>x.cab.lakier.hex==="#336699").length===3');
  p=await proj();
  assert.deepEqual(p.items.map(x=>x.cab.lakier.hex),["#336699","#336699","#336699","#efece6","#efece6","#efece6"]);
  ok("lakier „Całe pomieszczenie”: B i wolnostojąca F, Salon bez zmian");
  await page.locator('[data-el="lakier-karta"] [data-el="lakier-hex"]').fill("#993366");
  await czekaj('p.items[0].cab.lakier.hex==="#993366"');
  await page.locator('[data-el="zakres-wykonczenia"] button',{hasText:"Cały projekt"}).click();
  await czekaj('p.items.filter(x=>x.cab.lakier.hex==="#993366").length===5');
  p=await proj();
  assert.deepEqual(p.items.map(x=>x.cab.lakier.hex),["#993366","#993366","#993366","#993366","#efece6","#993366"]);
  assert.match(await page.getByRole("status").filter({hasText:"inne warianty"}).first().innerText(),/Zmieniono: 4, pominięto: 1 · inne warianty: 1/);
  ok("lakier „Cały projekt”: z grupy wariantów tylko wariant do wyceny");

  // producent zawiasów (tryb techniczny)
  const zaw=page.locator("#karta-zawiasy");
  if(!await zaw.getByRole("button",{name:"Blum CLIP top BLUMOTION",exact:true}).isVisible())await zaw.locator("h2").first().click();
  await zaw.getByRole("button",{name:"Blum CLIP top BLUMOTION",exact:true}).click();
  await czekaj('p.items[0].cab.zawiasyBlum===true');
  await page.locator('[data-el="zakres-zawiasow"] [data-zakres="pokoj"]').click();
  await czekaj('p.items.filter(x=>x.cab.zawiasyBlum).length===3');
  p=await proj();
  assert.deepEqual(p.items.map(x=>!!x.cab.zawiasyBlum),[true,true,true,false,false,false]);
  assert.match(await page.locator('[data-el="zakres-zawiasow-wynik"]').innerText(),/Zmieniono: 2, pominięto: 0/);
  ok("zawiasy Blum „Całe pomieszczenie”: B i wolnostojąca F, Salon bez zmian");
  await page.getByTitle("Cofnij (Ctrl+Z)",{exact:true}).click();
  await czekaj('p.items.filter(x=>x.cab.zawiasyBlum).length===1');
  ok("jedno „Cofnij” cofa zawiasy w B i F");
  // po cofnięciu zmiany w źródle wybór zakresu znika
  await page.getByTitle("Cofnij (Ctrl+Z)",{exact:true}).click();
  await czekaj('p.items.filter(x=>x.cab.zawiasyBlum).length===0');
  assert.equal(await page.locator('[data-el="zakres-zawiasow"]').count(),0);
  ok("po cofnięciu zmiany w szafce wybór zakresu zawiasów znika");
  await zaw.getByRole("button",{name:"Blum CLIP top BLUMOTION",exact:true}).click();
  await page.locator('[data-el="zakres-zawiasow"] [data-zakres="projekt"]').click();
  await czekaj('p.items.filter(x=>x.cab.zawiasyBlum).length===5');
  p=await proj();
  assert.deepEqual(p.items.map(x=>!!x.cab.zawiasyBlum),[true,true,true,true,false,true]);
  assert.match(await page.locator('[data-el="zakres-zawiasow-wynik"]').innerText(),/Zmieniono: 4, pominięto: 1 · inne warianty: 1/);
  ok("zawiasy „Cały projekt”: z grupy wariantów tylko wariant do wyceny");

  // dekor płyty (tryb techniczny)
  await plyty.locator('button[title="Biały mat"]').first().click();
  await page.locator('[data-el="kolor-dla-innych"] [data-zakres="pokoj"]').click();
  await czekaj('p.items.filter(x=>(x.mat.board.color||"").toLowerCase()==="#e8e6e1").length===3');
  p=await proj();
  assert.notEqual((p.items[3].mat.board.color||"").toLowerCase(),"#e8e6e1");
  ok("dekor płyty „Całe pomieszczenie”: B i wolnostojąca F, Salon bez zmian");

  // makieta szczegółowa: przełącznik producenta w karcie frontów, zakres ciągu
  await page.evaluate(()=>localStorage.setItem("mp-tryb","szczegolowa"));
  await page.reload({waitUntil:"networkidle"}); await page.waitForTimeout(1200);
  const zakl=page.locator('[data-el="makieta"] nav [data-zakl="drzwi"]');
  if((await zakl.getAttribute("aria-pressed"))!=="true"||!(await page.locator('[data-el="mak-karta-panel"]').count()))await zakl.click();
  await page.locator('[data-el="mak-zawiasy-prod"][data-v="gtv"]').click();
  await czekaj('!p.items[0].cab.zawiasyBlum');
  await page.locator('[data-el="zakres-zawiasow"] [data-zakres="ciag"]').click();
  await czekaj('p.items.filter(x=>x.cab.zawiasyBlum).length===3');
  p=await proj();
  assert.deepEqual(p.items.map(x=>!!x.cab.zawiasyBlum),[false,false,true,true,false,true]);
  assert.match(await page.locator('[data-el="zakres-zawiasow-wynik"]').innerText(),/Zmieniono: 1, pominięto: 0/);
  ok("makieta: zawiasy GTV „Cały ciąg” — tylko B, wolnostojąca F i reszta bez zmian");

  assert.deepEqual(errors,[]);
  ok("bez błędów strony");
} finally { await browser.close(); }
