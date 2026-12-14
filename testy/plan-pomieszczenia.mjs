/* Prototyp planu: PLAN_URL moze wskazac lokalny standalone lub artefakt z testowego serwera. */
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require=createRequire(new globalThis.URL("./vendorpkg/package.json",import.meta.url));
const {chromium}=require("playwright");
// jak inne suity: artefakt testowy, a z STD=1 strona robocza (pelny.sh); PLAN_URL — dowolny adres
const URL=process.env.PLAN_URL || (process.env.STD ? "http://127.0.0.1:5199/standalone-local.html" : "http://127.0.0.1:5205/mebloprojekt-app.html");
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium"});
const page=await browser.newPage({viewport:{width:1360,height:950}});
const runtime=[];
page.on("pageerror",e=>runtime.push(e.message));
const ok=(name,got)=>{assert.ok(got,name);console.log('  OK   '+name);};   // pelny.sh wybiera suity po tym napisie
const button=name=>page.getByRole("button",{name,exact:true});
const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("szafki:projekt")));
const fixture={name:"Kuchnia — plan QA",active:0,rooms:[{id:"p1",name:"Kuchnia"},{id:"p2",name:"Biuro"}],
  runs:[{id:"c1",name:"Dolne",roomId:"p1",wallW:4400},{id:"c2",name:"Biurko",roomId:"p2",wallW:3600}],
  items:[{roomId:"p1",runId:"c1",cab:{name:"Szafka",W:600,H:720,D:550}},{roomId:"p2",runId:"c2",cab:{name:"Biurko",W:1200,H:750,D:600}}]};
try {
  await page.addInitScript(()=>{window.MP_PLAN_TEST=true;});   // plan tylko w artefakcie na claude.ai albo z flaga testowa
  await page.addInitScript(data=>{if(!localStorage.getItem("szafki:projekt")){localStorage.setItem("szafki:projekt",JSON.stringify(data));localStorage.setItem("mp-tryb","techniczny");}},fixture);
  await page.goto(URL,{waitUntil:"domcontentloaded"});
  await button("Plan pomieszczenia").waitFor();
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem("szafki:projekt")).items[0].cab.levels);
  const old=await state();
  ok("stary projekt otwiera sie bez planu",!old.rooms[0].plan&&old.items.length===2);
  await button("Plan pomieszczenia").click();
  const dlg=page.getByRole("dialog",{name:"Plan pomieszczenia"});
  await dlg.getByText("Plan pomieszczenia · Kuchnia",{exact:true}).waitFor();
  page.setDefaultTimeout(7500);
  await dlg.getByText('Dokładne współrzędne X/Y',{exact:true}).click();
  const add=async(x,y)=>{await dlg.getByLabel("Nowy X (mm)",{exact:true}).fill(String(x));await dlg.getByLabel("Nowy Y (mm)",{exact:true}).fill(String(y));await button("Dodaj narożnik XY").click();};
  await add(0,0);await add(4000,0);await add(4600,1800);await add(2500,1800);await add(2500,3500);await add(0,3500);
  await button("Zamknij obrys").click();
  ok("zamkniety obrys L ze skosem ma szesc scian",await dlg.getByLabel("Wybrana ściana").locator("option:not([disabled])").count()===6);
  await dlg.getByLabel("Wybrana ściana").selectOption({index:0});
  await dlg.getByLabel("Wysokość ściany (mm)",{exact:true}).fill("2800");
  await button("Ustaw wysokość").click();
  await dlg.getByLabel("Dolna krawędź nad podłogą (mm)").fill("950");
  await button("Dodaj otwór").click();
  ok("okno ma szerokosc i dolna krawedz 950 mm",await dlg.getByText(/okno · 1000 × 1200 mm.*950 mm/).count()===1);
  await button("Dodaj otwór").click();
  ok("nachodzacy otwor nie przechodzi",await dlg.getByRole("alert").getByText("Ten otwór nachodzi na inny.").count()===1);
  await dlg.getByLabel("Wybrana ściana").selectOption({index:1});
  await dlg.getByLabel("Typ otworu").selectOption("przejście");
  // od 2026-12-14 (GPT, drzwi): zmiana okno → otwor drzwiowy czysci szerokosc i wysokosc (bez wymiarow okna 1000 × 1200)
  ok("otwor drzwiowy zaczyna od pustej szerokosci i wysokosci",await dlg.getByLabel("Szerokość otworu (mm)",{exact:true}).inputValue()===""
    &&await dlg.getByLabel("Wysokość otworu (mm)",{exact:true}).inputValue()==="");
  await dlg.getByLabel("Szerokość otworu (mm)",{exact:true}).fill("1000");
  await dlg.getByLabel("Wysokość otworu (mm)",{exact:true}).fill("2100");
  await button("Dodaj otwór").click();
  ok("przejscie bez drzwi mozna dodac na skosnej scianie",await dlg.getByText(/otwór drzwiowy · 1000 × 2100 mm/).count()===1);
  await dlg.getByLabel("Wybrana ściana").selectOption({index:2});
  await dlg.getByLabel("Typ otworu").selectOption("okno");
  await dlg.getByLabel("Mierz poziomo od").selectOption("right");
  await dlg.getByLabel("Od prawej krawędzi (mm)").fill("150");
  await dlg.getByLabel("Mierz pionowo od").selectOption("top");
  await dlg.getByLabel("Od sufitu (mm)").fill("300");
  await dlg.getByLabel("Wysokość otworu (mm)",{exact:true}).fill("1000");
  ok("od prawej i sufitu: podglad pozostalych odstepow",await dlg.locator('[data-el="plan-odstepy"]').getByText(/Od lewej 950 mm.*od prawej 150 mm.*od podłogi 1300 mm.*do sufitu 300 mm/).count()===1);
  await button("Dodaj otwór").click();
  ok("okno od prawej i sufitu zachowuje pozycje",await dlg.getByText(/okno · 1000 × 1000 mm.*od lewej 950 mm.*1300 mm/).count()===1);
  await dlg.getByLabel("Wybrana ściana").selectOption({index:0});
  await dlg.getByLabel("Odstęp elementu od krawędzi (mm)").fill("1950");
  await button("Dodaj element").click();
  await button("▦ Całe pomieszczenie · rzut 2D").click();
  ok("niepelna scianka jest osobnym wymiarowanym odcinkiem",await dlg.locator('[data-el="plan-2d-scianka"]').count()===1&&await dlg.getByLabel("Wybrana ściana").locator("option:not([disabled])").count()===6);
  await dlg.getByLabel("Wybrana ściana").selectOption({index:0});
  await dlg.getByLabel("Rodzaj elementu").selectOption("vent");
  await dlg.getByLabel("Kształt otworu").selectOption("round");
  await button("Dodaj element").click();
  await button("▦ Całe pomieszczenie · rzut 2D").click();
  ok("okragly otwor kominowy jest znacznikiem",await dlg.locator('[data-el="plan-2d-element"] circle').count()===1);
  await dlg.getByLabel("Wybrana ściana").selectOption({index:0});
  const runSelect=dlg.getByLabel("Ciąg z bieżącego pomieszczenia");
  ok("mozna przypiac tylko ciagi z tego pomieszczenia",await runSelect.locator("option").count()===2);
  await runSelect.selectOption("c1");
  await dlg.getByLabel("Odsunięcie ciągu (mm)").fill("1800");
  await button("Przypnij do wybranej ściany").click();
  await button("▦ Całe pomieszczenie · rzut 2D").click();
  ok("istniejacy ciag jest na rzucie",await dlg.locator('[data-el="plan-2d-ciag"]').count()===1);
  // uwagi planu sa w polu komunikatow; getByText z wyrazeniem lapie tez caly dialog (tekst sklejony z kilku miejsc)
  const uwagi=dlg.locator('[aria-live="polite"] p');
  ok("scianka ostrzega o kolizji z szafka ciagu",await uwagi.filter({hasText:/Ścianka działowa: wchodzi w „Szafka”/}).count()===1);
  ok("okrągły otwór nie jest bryłą kolizyjną, ale ma ostrzeżenie o nałożeniu na ściankę",
    await uwagi.filter({hasText:/Otwór kominowy.*(?:zasłonięty|wchodzi w)/}).count()===0
    && await uwagi.filter({hasText:/nakładają się elementy.*Ścianka działowa.*Otwór kominowy/}).count()===1);

  await dlg.getByLabel("Wybrana ściana").selectOption({index:0});
  await dlg.getByLabel("Nazwa ściany",{exact:true}).fill("Ściana okienna");
  await button("Zastosuj nazwę lub długość").click();
  await button("Ściana okienna · 4000 mm").click();
  ok("kafelek nazwanej sciany otwiera widok od przodu z otworem, scianka i przypietym ciagiem",await dlg.locator('[data-el="plan-elewacja"]').count()===1
    &&await dlg.locator('[data-el="plan-elewacja-otwor"]').count()===1&&await dlg.locator('[data-el="plan-elewacja-element"]').count()===2
    &&await dlg.locator('[data-el="plan-elewacja-szafka"]').count()===1);
  await dlg.getByLabel("Długość ściany (mm)",{exact:true}).fill("4100");
  await button("Zastosuj nazwę lub długość").click();
  // obrys L (6 scian) — bez pytania o sciane naprzeciwko (to tylko w prostokacie, uzytkownik 2026-12-13)
  ok("obrys L: dlugosc od razu, bez pytania o sciane naprzeciwko",await dlg.locator('[data-el="plan-pytanie-naprzeciw"]').count()===0);
  ok("zmiana dlugosci aktualizuje kafelek i wymiar elewacji",await button("Ściana okienna · 4100 mm").count()===1
    &&(await dlg.locator('[data-el="plan-elewacja"]').textContent()).includes("4100 × 2800 mm"));
  await button("◇ Podgląd 3D").click();
  ok("uproszczony podglad 3D rysuje ciag i sciany",await dlg.locator('[data-el="plan-3d-ciag"]').count()===1&&await dlg.locator('[data-el="plan-3d"] > polygon').count()>6);
  await button("Zapisz plan").click();
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem("szafki:projekt")).rooms[0].plan?.closed);
  let saved=await state();
  ok("zapis obejmuje sciany, wysokosc, trzy otwory i ciag",saved.rooms[0].plan.points.length===6&&saved.rooms[0].plan.points[0].h===2800&&saved.rooms[0].plan.points[0].name==="Ściana okienna"&&saved.rooms[0].plan.openings.length===3&&saved.rooms[0].plan.mounts[0].at===0&&saved.runs.find(r=>r.id==="c1").offset===1800&&saved.rooms[0].plan.fixtures.length===2&&saved.rooms[0].plan.fixtures[0].depth===800);
  // sufit sciany = sufit ciagu w programie (Claude 2026-12-07): wysokosc 2800 wpisana na scianie z ciagiem c1 trafia do c1
  // te same wymiary w planie i w programie (Claude 2026-12-07): c1 dostaje odsuniecie 1800, dlugosc sciany 4100 i sufit 2800
  ok("plan nie zmienia szafek ani innych pokoi; wymiary sciany z c1 trafiaja do c1",JSON.stringify(saved.items)===JSON.stringify(old.items)&&JSON.stringify(saved.runs)===JSON.stringify(old.runs.map(r=>r.id==="c1"?{...r,wallW:4100,offset:1800,offsetFrom:"left",ceiling:2800}:r))&&!saved.rooms[1].plan);
  await page.reload({waitUntil:"domcontentloaded"});
  await button("Plan pomieszczenia").click();
  ok("plan przezywa odswiezenie i odczyt JSON",await dlg.getByLabel("Wybrana ściana").locator("option:not([disabled])").count()===6&&await dlg.locator('[data-el="plan-2d-ciag"]').count()===1);
  await dlg.getByLabel("Wybrana ściana").selectOption({index:1});
  await dlg.getByText(/otwór drzwiowy · 1000 × 2100 mm/).waitFor();
  await page.keyboard.press("Escape");
  ok("Escape zamyka okno bez kasowania planu",!(await dlg.count())&&(await state()).rooms[0].plan.points.length===6);
  await page.setViewportSize({width:430,height:760});
  await button("Plan pomieszczenia").click();
  ok("na wezszej stronie przycisk zapisu jest osiagalny",await button("Zapisz plan").isEnabled());
  await page.keyboard.press("Escape");
  ok("bez bledow JS",!runtime.length);
} finally { await browser.close(); }
