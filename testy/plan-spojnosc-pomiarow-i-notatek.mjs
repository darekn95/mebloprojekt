/* Regresje pomiaru: bok nie jest przekątną; potwierdzanie zmiany położenia
   mierzonego okna; usunięcie ściany nie usuwa przypisanej notatki. */
import assert from "node:assert/strict";
import pw from "./pw.mjs";
const url=process.env.PLAN_URL || (process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium"});
const points=[["p1",0,0],["p2",4000,0],["p3",4000,3000],["p4",0,3000]].map(([id,x,y])=>({id,x,y,h:2600,hInherited:true}));
const przypadek=async(dane,fn)=>{
  const ctx=await b.newContext({viewport:{width:1450,height:1000}});
  const page=await ctx.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.setDefaultTimeout(7500);
  await page.addInitScript((plan)=>{
    if(localStorage.getItem("szafki:projekt"))return;
    localStorage.setItem("mp-tryb","techniczny");
    localStorage.setItem("szafki:projekt",JSON.stringify({
      name:"Pomiary i notatki",active:0,rooms:[{id:"r1",name:"Test",plan}],runs:[],
      items:[{roomId:"r1",cab:{name:"Szafka testowa",version:6,W:600,H:720,D:550}}]
    }));
  },{v:1,closed:true,points,fixtures:[],mounts:[],openings:[],...dane});
  try {
    await page.goto(url);
    const open=()=>page.getByRole("button",{name:"Plan pomieszczenia",exact:true}).click();
    await open();
    const dlg=page.getByRole("dialog",{name:"Plan pomieszczenia"});
    const btn=(name)=>dlg.getByRole("button",{name,exact:true});
    await fn({dlg,btn,page,open});
    assert.deepEqual(errors,[]);
  } finally { await ctx.close(); }
};
const wyniki=[];
async function sprawdz(n,fn) {
  try { await fn(); console.log("  OK   "+n); }
  catch(e) { wyniki.push(n); console.error("  BLAD "+n+" — "+e.message); }
}
try {
  await sprawdz("po domknięciu bok 1–4 nie zastępuje przekątnej 1–3",()=>przypadek({closed:false},async({dlg,btn})=>{
    await dlg.locator('[data-el="plan-tryb-pomiaru"]').click();
    await dlg.locator('[data-el="plan-przekatna-a"]').selectOption("p1");
    await dlg.locator('[data-el="plan-przekatna-b"]').selectOption("p4");
    await dlg.locator('[data-el="plan-przekatna-mm"]').fill("3000");
    await btn("Dodaj przekątną").click();
    assert.match(await dlg.locator('[data-el="plan-przekatna"]').innerText(),/Przekątna 1–4/);
    await btn("Zamknij obrys").click();
    assert.equal(await dlg.locator('[data-el="plan-przekatna"]').count(),0);
    assert.match(await dlg.locator('[data-el="plan-do-zmierzenia-pozycja"][data-grupa="przekatne"]').innerText(),/od narożnika 1 do 3/);
  }));
  await sprawdz("potwierdzenie podaje stare i nowe położenie mierzonego okna",()=>przypadek({
    openings:[{id:"o1",wallId:"p1",kind:"okno",at:500,w:1000,h:1200,z:900}],
    pomiar:{"O:o1":{s:"zmierzony",mm:"500|1000|1200|900"}}
  },async({dlg,btn})=>{
    await dlg.getByLabel("Wybrana ściana").selectOption("p1");
    await dlg.locator("li",{hasText:/okno · 1000 × 1200 mm/}).getByRole("button",{name:"Edytuj",exact:true}).click();
    await dlg.getByLabel("Od lewej krawędzi (mm)").fill("950");
    await dlg.getByLabel("Dolna krawędź nad podłogą (mm)").fill("1100");
    await btn("Zaktualizuj otwór").click();
    const box=dlg.locator('[data-el="plan-blokada-zmiana"]');
    assert.match(await box.innerText(),/od lewej 500 mm, nad podłogą 900 mm.*→.*od lewej 950 mm, nad podłogą 1100 mm/);
    await dlg.locator('[data-el="plan-blokada-nie"]').click();
    assert.match(await dlg.locator("li",{hasText:/okno · 1000 × 1200 mm/}).innerText(),/od lewej 500 mm/);
  }));
  await sprawdz("ściana z notatką nie znika; bez notatki można otworzyć obrys",()=>przypadek({
    notatki:[{id:"n1",wallId:"p4",t:300,z:2000,tekst:"Sprawdzić ścianę"}],
  },async({dlg,btn,page,open})=>{
    await btn("Otwórz obrys").click();
    assert.equal(await btn("Otwórz obrys").count(),1);
    assert.match(await dlg.getByText(/są do niej przypisane notatki/).innerText(),/Nie usunięto/);
    await page.reload(); await open();
    await dlg.getByLabel("Wybrana ściana").selectOption("p4");
    assert.equal(await dlg.getByRole("textbox",{name:"Notatka 1"}).inputValue(),"Sprawdzić ścianę");
    await dlg.locator('[data-el="plan-notatka"]').getByRole("button",{name:"Usuń",exact:true}).click();
    await btn("▦ Całe pomieszczenie · rzut 2D").click();
    await btn("Otwórz obrys").click();
    assert.equal(await btn("Zamknij obrys").count(),1);
  }));
} finally { await b.close(); }
assert.deepEqual(wyniki,[]);
