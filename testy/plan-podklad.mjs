import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const pw=await import(process.env.PLAYWRIGHT||"/opt/node22/lib/node_modules/playwright/index.js");
const {chromium}=pw.chromium?pw:pw.default;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||"/opt/pw-browsers/chromium",args:["--no-sandbox"]});
const url=process.env.PLAN_URL||(process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const context=await browser.newContext({viewport:{width:1450,height:1000}});
try{
  const page=await context.newPage(),errors=[],requests=[];
  let obserwuj=false;
  page.on("pageerror",e=>errors.push(e.message));
  page.on("request",r=>{if(obserwuj&&/^https?:/.test(r.url()))requests.push(r.url());});
  await page.addInitScript(()=>{
    localStorage.setItem("mp-tryb","techniczny");
    window.__mpBezZwijania=true;
    window.claude={use:async()=>({doc:()=>({set:d=>{window.__podkladWyslany=d;}})})};
    if(localStorage.getItem("szafki:projekt"))return;
    localStorage.setItem("szafki:projekt",JSON.stringify({
      name:"Podkład, próba",active:0,rooms:[{id:"r1",name:"Kuchnia"}],runs:[],
      items:[{roomId:"r1",cab:{name:"Szafka testowa",version:6,W:600,H:720,D:550}}]
    }));
  });
  const open=()=>page.getByRole("button",{name:"Plan pomieszczenia",exact:true}).click();
  const dlg=page.getByRole("dialog",{name:"Plan pomieszczenia"});
  const btn=name=>dlg.getByRole("button",{name,exact:true});
  const image=dlg.locator('[data-el="plan-podklad-obraz"]'), file=dlg.locator('[data-el="plan-podklad-plik"]');
  const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("szafki:projekt")));
  const waitSave=(fn,data)=>page.waitForFunction(fn,data,{timeout:12000});
  const photoXY=(x,y)=>image.evaluate((n,[x,y])=>{
    const pt=n.ownerSVGElement.createSVGPoint();
    pt.x=Number(n.getAttribute("width"))*x;pt.y=Number(n.getAttribute("height"))*y;
    const t=pt.matrixTransform(n.getScreenCTM());return {x:t.x,y:t.y};
  },[x,y]);
  const klik=async(x,y)=>{
    await dlg.locator('[data-el="plan-2d"]').scrollIntoViewIfNeeded();
    const p=await photoXY(x,y);await page.mouse.click(p.x,p.y);
  };
  await page.goto(url);
  await open();
  const base64=await page.evaluate(()=>{
    const c=document.createElement("canvas");c.width=640;c.height=480;const g=c.getContext("2d");
    g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.strokeStyle="#000";g.lineWidth=3;
    g.beginPath();[[.1,.12],[.9,.12],[.9,.86],[.58,.86],[.58,.55],[.1,.55]].forEach(([x,y],i)=>i?g.lineTo(x*640,y*480):g.moveTo(x*640,y*480));
    g.closePath();g.stroke();return c.toDataURL("image/png").split(",")[1];
  });
  const upload=()=>file.setInputFiles({mimeType:"image/png",name:"szkic.png",buffer:Buffer.from(base64,"base64")});
  await context.setOffline(true);obserwuj=true;
  await upload();await image.waitFor();
  assert.match(await image.getAttribute("href"),/^data:image\/jpeg;base64,/);
  await btn("Ustaw skalę").click();
  await klik(.1,.12);await klik(.9,.12);
  await dlg.getByLabel("Odległość między punktami zdjęcia (mm)").fill("3000");
  assert.equal(await dlg.locator('[data-el="plan-podklad-punkty"] circle').count(),2);
  await btn("Zastosuj skalę").click();
  assert.ok(Math.abs(Number(await image.getAttribute("width"))*.8-3000)<60);
  const snap=dlg.getByRole("checkbox",{name:"Przyciągaj do 90° przy odrysowaniu"});
  await snap.uncheck();
  await klik(.1,.12);await klik(.9,.12);await klik(.85,.82);
  const before=await dlg.locator("[data-plan-punkt]").all();
  assert.equal(before.length,3);
  const coords=await before[2].locator("circle").first().getAttribute("cx");
  assert.notEqual(coords,await before[1].locator("circle").first().getAttribute("cx"));
  await btn("Usuń ostatni narożnik").click();
  await snap.check();
  for(const [x,y] of [[.9,.86],[.58,.86],[.58,.55],[.1,.55]])await klik(x,y);
  await btn("Zamknij obrys").click();
  assert.equal(await dlg.locator("[data-plan-punkt]").count(),6);
  assert.equal(await dlg.locator('[data-el="plan-do-zmierzenia-pozycja"][data-grupa="sciany"][data-stan="szacunkowy"]').count(),6);
  assert.equal(await dlg.locator('[data-el="plan-do-zmierzenia-pozycja"][data-grupa="przekatne"]').count(),3);
  await btn("Zapisz plan").click();
  await waitSave(()=>JSON.parse(localStorage.getItem("szafki:projekt")).rooms[0].plan?.closed);
  assert.deepEqual(requests,[]);obserwuj=false;await context.setOffline(false);
  const p1=(await saved()).rooms[0].plan;
  assert.equal(p1.points.length,6);assert.ok(Math.abs(p1.points[1].x-p1.points[0].x-3000)<60);
  assert.ok(Math.abs(p1.points[2].y-p1.points[1].y-2081)<42);
  console.log("  OK podkład offline, skala, geometria sześciu ścian i statusy pomiarów");
  await page.reload();await open();
  const href=await image.getAttribute("href"),trans=await image.getAttribute("transform");
  assert.equal(href,p1.podkladZdjecia.src);
  await btn("Przesuń podkład").click();await dlg.locator('[data-el="plan-2d"]').scrollIntoViewIfNeeded();
  const xy=await photoXY(.45,.45);
  await page.mouse.move(xy.x,xy.y);await page.mouse.down();await page.mouse.move(xy.x+42,xy.y+29,{steps:4});await page.mouse.up();
  assert.notEqual(await image.getAttribute("transform"),trans);
  await dlg.getByLabel("Obrót podkładu (°)").fill("12");
  assert.match(await image.getAttribute("transform"),/rotate\(12\)/);
  await btn("Ukryj podkład").click();assert.equal(await image.count(),0);
  await btn("Pokaż podkład").click();await image.waitFor();
  await btn("Usuń podkład").click();assert.equal(await image.count(),0);
  await btn("Zamknij bez zapisu").click();await open();
  assert.equal(await image.getAttribute("href"),href);assert.equal(await image.getAttribute("transform"),trans);
  await file.setInputFiles({mimeType:"image/svg+xml",name:"obraz.svg",buffer:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><image href="https://example.invalid/a"/></svg>')});
  await dlg.getByRole("alert").filter({hasText:"Wybierz plik graficzny"}).waitFor();
  assert.equal(await image.getAttribute("href"),href);
  await dlg.getByLabel("Wybrana ściana").selectOption(p1.points[0].id);
  await dlg.getByLabel("Długość ściany (mm)",{exact:true}).fill("3140");
  await btn("Zastosuj nazwę lub długość").click();
  assert.equal(await dlg.getByLabel("Długość ściany (mm)",{exact:true}).inputValue(),"3140");
  await btn("Zamknij bez zapisu").click();
  await page.getByRole("button",{name:"Wyślij do Claude",exact:true}).click();
  const wyslany=JSON.parse(await page.evaluate(()=>window.__podkladWyslany?.json||"null"));
  assert.deepEqual(wyslany.rooms[0].plan.points,p1.points);
  assert.equal(wyslany.rooms[0].plan.podkladZdjecia,undefined);
  await page.evaluate(()=>{
    window.print=()=>{
      const r=document.querySelector(".print-only");
      window.__podkladPdf=r&&{tabele:r.querySelectorAll("table").length,obraz:!!r.querySelector('[data-el="plan-podklad-obraz"], [href^="data:image/jpeg"], [src^="data:image/jpeg"]')};
    };
  });
  await page.getByRole("button",{name:"Zestawienie PDF",exact:true}).click();
  await page.waitForFunction(()=>window.__podkladPdf);
  const pdf=await page.evaluate(()=>window.__podkladPdf);
  assert.ok(pdf.tabele>0);assert.equal(pdf.obraz,false);
  const panel=page.locator('[data-el="korner"]').last();
  if(!await panel.isVisible())await page.locator('[data-el="korner-otworz"]').last().click();
  await panel.locator('[data-el="korner-tekst"]').click();
  const csv=await panel.locator('[data-el="korner-csv"]').inputValue();
  assert.ok(csv.includes(";"));assert.doesNotMatch(csv,/data:image|podkladZdjecia/);
  console.log("  OK wymiar ręczny wygrywa; zdjęcia nie ma w wysyłce do Claude, zestawieniu ani CSV");
  console.log("  OK odtworzenie po ponownym otwarciu, zmiana widoku, anulowanie, odrzucenie SVG");
  await page.locator('[data-pasek="pomieszczenia"] [data-el="utworz-wariant"]').click();
  await waitSave(()=>JSON.parse(localStorage.getItem("szafki:projekt")).rooms.length===2);
  let [orig,copy]=(await saved()).rooms;
  assert.deepEqual(orig.plan.podkladZdjecia,copy.plan.podkladZdjecia);
  // Zwykły zapis lokalny zachowuje oba podkłady; współdzielenie je usuwa.
  const [download]=await Promise.all([
    page.waitForEvent("download"),page.getByRole("button",{name:"Zapisz do pliku",exact:true}).click()
  ]);
  const plik=await readFile(await download.path());
  const lokalny=JSON.parse(plik);
  assert.deepEqual(lokalny.rooms.map(r=>r.plan.podkladZdjecia),[orig.plan.podkladZdjecia,copy.plan.podkladZdjecia]);
  const innyProfil=await browser.newContext({viewport:{width:1450,height:1000}});
  try {
    const swiezy=await innyProfil.newPage();
    await swiezy.addInitScript(()=>localStorage.setItem("mp-tryb","techniczny"));
    await swiezy.goto(url);
    await swiezy.locator('[data-el="wczytaj-plik"] input').setInputFiles({
      name:"podklad-eksport.json",mimeType:"application/json",buffer:plik
    });
    await swiezy.locator('[data-el="import-zastap"]').click();
    await swiezy.waitForFunction(()=>JSON.parse(localStorage.getItem("szafki:projekt"))?.rooms?.length===2);
    const importowany=await swiezy.evaluate(()=>JSON.parse(localStorage.getItem("szafki:projekt")));
    assert.deepEqual(importowany.rooms.map(r=>r.plan.podkladZdjecia),lokalny.rooms.map(r=>r.plan.podkladZdjecia));
    await swiezy.getByRole("button",{name:"Plan pomieszczenia",exact:true}).click();
    assert.equal(await swiezy.locator('[data-el="plan-podklad-obraz"]').getAttribute("href"),href);
  } finally { await innyProfil.close(); }
  await page.evaluate(()=>{window.__podkladWyslany=null;});
  await page.getByRole("button",{name:"Wyślij do Claude",exact:true}).click();
  await page.waitForFunction(()=>window.__podkladWyslany?.json);
  const wspoldzielony=JSON.parse(await page.evaluate(()=>window.__podkladWyslany.json));
  assert.equal(wspoldzielony.rooms.length,2);
  assert.ok(wspoldzielony.rooms.every(r=>!r.plan.podkladZdjecia));
  console.log("  OK podkłady obu wariantów wracają po imporcie w pustym profilu; atrapę wysyłki do Claude opuszczają bez zdjęć");
  await open();await btn("Usuń podkład").click();await btn("Zapisz plan").click();
  await waitSave(()=>!JSON.parse(localStorage.getItem("szafki:projekt")).rooms[1].plan.podkladZdjecia);
  [orig,copy]=(await saved()).rooms;
  assert.deepEqual(orig.plan,p1);
  assert.deepEqual(copy.plan.points,p1.points);
  assert.deepEqual(copy.plan.pomiar,p1.pomiar);
  assert.deepEqual(copy.plan.openings,p1.openings);
  assert.deepEqual(errors,[]);
  console.log("  OK wariant zachowuje skalę i ma niezależny podkład");
}finally{await browser.close();}
