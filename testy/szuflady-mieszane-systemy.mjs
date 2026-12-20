/* Ujednolicanie prowadnic w szafce: obejmuje także TANDEMBOX.
   Test dla artefaktu i standalone; dwie zwykłe szuflady z różnymi grupami okuć. */
import assert from "node:assert/strict";
import pw from "./pw.mjs";
const url = process.env.PLAN_URL || (process.env.STD ? "http://127.0.0.1:5199/standalone-local.html" : "http://127.0.0.1:5205/mebloprojekt-app.html");
const b = await pw.chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium"});
try {
  for (const para of [["tbx","dxs"],["vbox","tbx"]]) {
    const ctx = await b.newContext({viewport:{width:1450,height:1050}});
    const page = await ctx.newPage(), errors=[];
    page.on("pageerror", e=>errors.push(e.message));
    await page.addInitScript(para => {
      if(localStorage.getItem("szafki:projekt"))return;
      localStorage.setItem("mp-tryb","techniczny");
      localStorage.setItem("szafki:projekt",JSON.stringify({
        name:"Prowadnice różnych rodzajów",active:0,rooms:[{id:"r1",name:"Test"}],runs:[],items:[{roomId:"r1",
          cab:{name:"Szafka testowa",version:6,W:600,H:720,D:550,levels:[{cols:[{
            kind:"drawers",drawers:para.map(system=>({system,h:"auto",handle:true})),shelfTargets:[],
          }]}]}
        }]
      }));
    },para);
    await page.goto(url);
    const produkty=page.locator("section").filter({has:page.getByRole("heading",{name:/^Produkty do zamówienia/})});
    assert(await produkty.getByRole("row").filter({hasText:/TANDEMBOX/}).count(),"TANDEMBOX istnieje na liście okuć");
    const cel=page.getByRole("button",{name:"Wszystkie szuflady szafki na TANDEMBOX"});
    assert(await cel.count(), "brak ostrzeżenia i ujednolicenia: "+para.join("/"));
    await cel.first().click();
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem("szafki:projekt")).items[0].cab.levels[0].cols[0].drawers.every(d=>d.system==="tbx"));
    assert.equal(await cel.count(),0,"ostrzeżenie znika po ujednoliceniu");
    await page.reload();
    await produkty.getByRole("heading",{name:/^Produkty do zamówienia/}).waitFor();
    assert.equal(await produkty.getByRole("row").filter({hasText:/V-BOX|DXS-3D/}).count(),0);
    assert.deepEqual(errors,[]);
    await ctx.close();
    console.log("  OK   "+para.join("/")+" → TANDEMBOX, zapis i wyczyszczone ostrzeżenie");
  }
} finally { await b.close(); }
