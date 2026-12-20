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
    const ctrl = page.getByRole("checkbox",{name:"Dodaj szuflady wewnętrzne, zachowaj drzwi i półki"});
    const fmt = page.getByRole("row").filter({hasText:/Dystans prowadnicy —/});
    const front = page.getByRole("row").filter({hasText:/^Drzwi nakładane/}).first();
    await ctrl.waitFor();
    assert.equal(await fmt.count(),0);
    const outer=await front.innerText();
    await ctrl.check();
    await fmt.first().waitFor();
    assert.equal(await fmt.count(),sides.length);
    for(const [i,side] of sides.entries()){
      const row=fmt.nth(i), cells=await row.getByRole("cell").allTextContents();
      assert(cells[0].includes(side),cells[0]);
      assert(cells[2]==="60" || cells[3]==="60",cells.join("|"));
      assert.equal(cells[4].trim(),"2");
    }
    assert.equal(await front.innerText(),outer);
    assert(await page.getByRole("row").filter({hasText:/^Półka/}).count());
    assert(await page.getByRole("row").filter({hasText:/^Front szuflady/}).count());
    await page.getByRole("spinbutton",{name:"Wysokość dystansu (mm)"}).fill("70");
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem("szafki:projekt"))?.items?.[0]?.cab.levels[0].cols[0].szuflWewn?.listwa===70);
    await page.reload(); await ctrl.waitFor(); assert(await ctrl.isChecked());
    assert((await fmt.first().getByRole("cell").allTextContents()).includes("70"));
    await page.getByRole("button",{name:"3D",exact:true}).first().click();
    await page.locator('[data-el="dystans-szuflady"]').first().waitFor();
    await ctrl.uncheck(); assert.equal(await fmt.count(),0);
    assert.equal(await front.innerText(),outer);
    assert.deepEqual(errors,[]);
    await ctx.close();
    console.log(`OK: ${hinge}, ${nDoors} skrz., formatki, półka, zapis, 3D, brak błędów JS`);
  }
} finally { await browser.close(); }
