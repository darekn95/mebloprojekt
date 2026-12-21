/* Szuflady za zwykłymi drzwiami: test syntetyczny, bez pliku użytkownika.
   Zwykła szafka 600 mm, półka, jedno lub dwoje drzwi, dystans 2 × 18 mm.
   Uruchom po zbudowaniu obu wariantów: node testy/szuflady-za-drzwiami.mjs
   i STD=1 node testy/szuflady-za-drzwiami.mjs. SZUFLADY_URL może wskazać inny port. */
import assert from "node:assert/strict";
import pw from "./pw.mjs";
const url = process.env.SZUFLADY_URL || (process.env.STD ? "http://127.0.0.1:5199/standalone-local.html" : "http://127.0.0.1:5205/mebloprojekt-app.html");
const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });
try {
  for (const [hinge, nDoors, sides] of [
    ["left", 1, ["lewy"]], ["right", 1, ["prawy"]], ["auto", 2, ["lewy", "prawy"]],
  ]) {
    const ctx = await browser.newContext({viewport:{width:1440,height:1000}});
    const page = await ctx.newPage(), errors=[];
    page.on("pageerror", e => errors.push(e.message));
    await page.addInitScript(({hinge,nDoors}) => {
      if(localStorage.getItem("szafki:projekt"))return;
      localStorage.setItem("mp-tryb","techniczny");
      localStorage.setItem("szafki:projekt",JSON.stringify({name:"Syntetyczna szafka",active:0,rooms:[{id:"r1",name:"Test"}],runs:[],items:[{
        roomId:"r1",cab:{name:"Szafka testowa",version:6,W:600,H:900,D:550,levels:[{h:null,cols:[{
          kind:"doors",hinge,doors:nDoors,shelfTargets:[null,null],drawers:[],rails:[]
        }]}]}}]}));
    },{hinge,nDoors});
    await page.goto(url);
    const ctrl = page.getByRole("checkbox",{name:"Dodaj szuflady za drzwiami, zachowaj drzwi i półki"});
    const fmt = page.getByRole("row").filter({hasText:/Dystans prowadnicy —/});
    const front = page.getByRole("row").filter({hasText:/^Drzwi nakładane/}).first();
    await ctrl.waitFor();
    assert.equal(await fmt.count(),0);
    // bez kolumny „Nr”: dystanse wchodzą do listy alfabetycznie przed „Drzwi”, więc numer drzwi się przesuwa (2026-12-21)
    const bezNr=(t)=>t.replace(/\s*S\d+-\d+\s*$/,"");
    const outer=bezNr(await front.innerText());
    await ctrl.check();
    await fmt.first().waitFor();
    assert.equal(await fmt.count(),sides.length);
    for(const [i,side] of sides.entries()){
      const row=fmt.nth(i), cells=await row.getByRole("cell").allTextContents();
      assert(cells[0].includes(side),cells[0]);
      assert(cells[2]==="60" || cells[3]==="60",cells.join("|"));
      assert.equal(cells[4].trim(),"2");
    }
    assert.equal(bezNr(await front.innerText()),outer);
    assert(await page.getByRole("row").filter({hasText:/^Półka/}).count());
    assert(await page.getByRole("row").filter({hasText:/^Front szuflady/}).count());
    const pole = page.getByRole("spinbutton",{name:"Wysokość dystansu (mm)"});
    await pole.focus(); await pole.press("ControlOrMeta+a"); await pole.pressSequentially("75");
    assert.equal(await pole.inputValue(),"75");
    await pole.press("Enter");
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem("szafki:projekt"))?.items?.[0]?.cab.levels[0].cols[0].szuflWewn?.listwa===75);
    await page.reload(); await ctrl.waitFor(); assert(await ctrl.isChecked());
    assert((await fmt.first().getByRole("cell").allTextContents()).includes("75"));
    await page.getByRole("button",{name:"3D",exact:true}).first().click();
    await page.locator('[data-el="dystans-szuflady"]').first().waitFor();
    await ctrl.uncheck(); assert.equal(await fmt.count(),0);
    assert.equal(bezNr(await front.innerText()),outer);
    assert.deepEqual(errors,[]);
    await ctx.close();
    console.log(`  OK    ${hinge}, ${nDoors} skrz., formatki, półka, zapis, 3D, brak błędów JS`);
  }
  for (const frontMode of ["inset", "overlay"]) {
    const ctx = await browser.newContext({viewport:{width:1440,height:1000}});
    const page = await ctx.newPage(), errors=[];
    page.on("pageerror", e => errors.push(e.message));
    await page.addInitScript((frontMode) => {
      if(localStorage.getItem("szafki:projekt"))return;
      localStorage.setItem("mp-tryb","techniczny");
      localStorage.setItem("szafki:projekt",JSON.stringify({name:"Wnętrze i prowadnice",active:0,rooms:[{id:"r1",name:"Test"}],runs:[],items:[{
        roomId:"r1",cab:{name:"Szafka testowa",version:6,W:600,H:1400,D:550,frontMode,levels:[
          {h:400,cols:[{kind:"drawers",drawers:[{system:"dxs"}]}]},
          {h:null,cols:[{kind:"doors",hinge:"left",doors:1,shelfTargets:[null],drawers:[],rails:[]}]}
        ]}
      }]}));
    },frontMode);
    await page.goto(url);
    const ctrl = page.getByRole("checkbox",{name:"Dodaj szuflady za drzwiami, zachowaj drzwi i półki"});
    await ctrl.check();
    const sys = page.getByRole("combobox",{name:"Prowadnice szuflad wewnętrznych"});
    assert.equal(await sys.inputValue(),"dxs","dziedziczy DXS z istniejącej szuflady");
    const produkty = async (re) => page.locator("section").filter({has:page.getByRole("heading",{name:/^Produkty do zamówienia/})}).getByRole("row").filter({hasText:re}).count();
    assert(await produkty(/DXS-3D/));
    assert.equal(await produkty(/V-BOX/),0);
    await sys.selectOption("vbox");
    const ujednolic = page.getByRole("button",{name:"Wszystkie szuflady szafki na DXS-3D"});
    await ujednolic.first().click();
    assert.equal(await sys.inputValue(),"dxs");
    assert.equal(await produkty(/V-BOX/),0);
    const k = page.getByRole("spinbutton",{name:"Wysokość dystansu (mm)"});
    await k.focus(); await k.press("ControlOrMeta+a"); await k.press("Backspace"); await k.pressSequentially("80"); await k.press("Escape");
    assert.equal(await k.inputValue(),"60");
    await k.focus(); await k.press("ControlOrMeta+a"); await k.pressSequentially("10"); await k.press("Tab");
    // najmniej 60 mm (DECYZJE.md 2026-12-20: dystans 36 × 60, węższej formatki firma nie tnie)
    assert.equal(await k.inputValue(),"60");
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem("szafki:projekt"))?.items?.[0]?.cab.levels[1].cols[0].szuflWewn?.system==="dxs");
    await page.reload(); await ctrl.waitFor(); assert.equal(await sys.inputValue(),"dxs");
    await page.evaluate(()=>{window.__audytBryl=[];});
    await page.getByRole("button",{name:"3D",exact:true}).first().click();
    await page.locator('[data-el="dystans-szuflady"]').first().waitFor();
    const bryly = await page.evaluate(()=>window.__audytBryl.filter(b=>b.p));
    const dr = bryly.find(b=>b.tag==="front-szuflady-3d" && b.p[1]>400);
    const drzwi = bryly.find(b=>b.tag===null && b.p[1]>400 && b.d[0]>500 && b.d[1]>700 && b.d[2]===18);
    assert(dr && drzwi,JSON.stringify(bryly.filter(b=>b.p[1]>380 && b.d[0]>500)));
    assert(Math.min(dr.p[3],drzwi.p[3])>Math.max(dr.p[0],drzwi.p[0]));
    assert(Math.min(dr.p[4],drzwi.p[4])>Math.max(dr.p[1],drzwi.p[1]));
    assert.equal(dr.p[2]-drzwi.p[5],3,JSON.stringify({dr,drzwi}));
    await page.getByRole("button",{name:"Z boku",exact:true}).first().click();
    const pasy = await page.locator('#rysunek [data-el="front-bok"]').evaluateAll(els=>els.map(e=>["x","y","width","height"].map(k=>Number(e.getAttribute(k)))));
    const jestPas = (x,h) => pasy.some(([xo,,w,ho])=>Math.abs(xo-x)<0.1 && w===18 && Math.abs(ho-h)<0.1);
    assert(jestPas(550-dr.p[5],dr.d[1]),"rzut boczny gubi cofnięcie frontu szuflady: "+JSON.stringify(pasy));
    assert(jestPas(550-drzwi.p[5],drzwi.d[1]),"rzut boczny zachowuje front zewnętrzny");

    assert.deepEqual(errors,[]);
    await ctx.close();
    console.log(`  OK    ${frontMode}, odstęp 3 mm w 3D, dziedziczenie DXS, zmiana i ponowne wczytanie, Escape/Tab`);
  }
  for (const zapisane of [false,true]) {
    const ctx = await browser.newContext({viewport:{width:1440,height:1000}});
    const page = await ctx.newPage();
    await page.addInitScript(zapisane=>{
      if(localStorage.getItem("szafki:projekt"))return;
      localStorage.setItem("mp-tryb","techniczny");
      localStorage.setItem("szafki:projekt",JSON.stringify({
        name:"Element stały",active:0,rooms:[{id:"r1",name:"Test"}],runs:[],items:[{roomId:"r1",
          cab:{name:"Szafka testowa",version:6,W:600,H:900,D:550,levels:[{cols:[{
            kind:"doors",hinge:"left",doors:1,fix:{side:"right",w:100,mode:"overlay"},shelfTargets:[null],
            ...(zapisane ? {szuflWewn:{n:1,pole:0,listwa:60,front:170,cof:3}} : {}),
          }]}]}
        }]
      }));
    },zapisane);
    await page.goto(url);
    await page.getByRole("row").filter({hasText:/Element stały/}).first().waitFor();
    const opt = page.getByRole("checkbox",{name:"Dodaj szuflady za drzwiami, zachowaj drzwi i półki"});
    assert.equal(await opt.count(),zapisane ? 1 : 0,"nie oferuj nieobsługiwanej opcji przy stałym elemencie");
    assert.equal(await page.getByRole("row").filter({hasText:/Dystans prowadnicy —/}).count(),0);
    if(zapisane) {
      assert(await opt.isChecked());
      await opt.click(); // po usunięciu kontrolka znika, zamiast pozostać odznaczona
      await opt.waitFor({state:"detached"});
      await page.waitForFunction(()=>!JSON.parse(localStorage.getItem("szafki:projekt"))?.items?.[0]?.cab.levels[0].cols[0].szuflWewn);
    }
    await ctx.close();
    console.log(`  OK   element stały: ${zapisane ? "stary wpis można wyłączyć" : "brak niedziałającej opcji"}`);
  }
} finally { await browser.close(); }
