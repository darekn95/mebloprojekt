/* Zmiana typu drzwi nie kasuje ustawień i nie udaje usterki wnęki. */
import assert from "node:assert/strict";
import pw from "./pw.mjs";
const url=process.env.PLAN_URL || (process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium"});
try {
  const p=await b.newPage(), errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  await p.addInitScript(()=>{
    if(localStorage.getItem("szafki:projekt"))return;
    localStorage.setItem("mp-tryb","techniczny");
    const levels=[{cols:[
      {kind:"doors",doors:1,hinge:"left",shelfTargets:[500,null],szuflWewn:{n:1,pole:0,listwa:60,front:170,cof:3,system:"vbox"}},
      {kind:"drawers",drawers:[{front:null}]}
    ]}];
    localStorage.setItem("szafki:projekt",JSON.stringify({name:"Dwa rodzaje drzwi",runs:[],active:0,
      items:[{cab:{version:6,W:1800,H:2200,D:600,przesuwne:{on:true,n:2},levels}}]}));
  });
  await p.goto(url);
  const sliding=p.getByText("Drzwi przesuwne zamiast drzwi na zawiasach",{exact:true});
  await sliding.waitFor();
  const hinged=p.getByRole("checkbox",{name:"Dodaj szuflady za drzwiami, zachowaj drzwi i półki"}).first();
  assert(await hinged.isDisabled());
  assert(await p.getByText(/Szuflady skonfigurowane za drzwiami na zawiasach są nieaktywne/).count());
  assert.equal(await p.getByText(/wybierz istniejące światło między półkami za zwykłymi drzwiami/).count(),0);
  assert(await p.getByText(/Szuflady za drzwiami przesuwnymi: zabudowa pod szuflady/).count());
  await sliding.click();
  const wysuw=p.getByText(/pełny wysuw za drzwiami od ok/).first();
  await wysuw.waitFor();
  assert(await hinged.isChecked());
  assert(await hinged.isEnabled());
  await p.waitForFunction(()=>{const cab=JSON.parse(localStorage.getItem("szafki:projekt")).items[0].cab;
    return cab.przesuwne?.on===false && cab.levels[0].cols[0].szuflWewn?.listwa===60;});
  await p.reload();
  await wysuw.waitFor();
  assert.deepEqual(errors,[]);
  console.log("  OK   przełączenie drzwi: konfiguracja i zwykłe szuflady zachowane po przeładowaniu");
} finally { await b.close(); }
