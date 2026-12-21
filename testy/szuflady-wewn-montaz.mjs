/* Montaż szuflad za drzwiami: za niska listwa wypuszcza oś prowadnicy ponad
   formatkę, a listwa za bocznym zawiasem może zahaczyć o wzmocnienie omijane
   przez samą skrzynkę. Sprawdzamy planszę PDF oraz „Uwagi” na obu buildach. */
import assert from "node:assert/strict";
import pw from "./pw.mjs";
const url = process.env.PLAN_URL || (process.env.STD ? "http://127.0.0.1:5199/standalone-local.html" : "http://127.0.0.1:5205/mebloprojekt-app.html");
const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });
try {
  for (const [label, system, listwa, side, atDepth, wanted] of [
    ["DXS 35 mm", "dxs", 35, "", 0, /oś mocowania prowadnicy wypada 37 mm/],
    ["TANDEM na krawędzi 37 mm", "tandem", 37, "", 0, /oś mocowania prowadnicy wypada 37 mm/],
    ["TANDEM TIP-ON na krawędzi 38 mm", "tandem-push", 38, "", 0, /oś mocowania prowadnicy wypada 38 mm/],
    ["TANDEM 60 mm", "tandem", 60, "", 0, null],
    ["V-BOX 35 mm", "vbox", 35, "", 0, null],
    ["pionowe wzmocnienie po stronie listwy", "vbox", 60, "left", 0, /koliduje ze wzmocnieniem pionowym nr 1/],
    ["pionowe wzmocnienie po przeciwnej stronie", "vbox", 60, "right", 0, null],
    ["pionowe wzmocnienie za listwą", "vbox", 60, "left", 0, null],
  ]) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 1100 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.addInitScript(({ system, listwa, side, atDepth, przed }) => {
      if (localStorage.getItem("szafki:projekt")) return;
      localStorage.setItem("mp-tryb", "techniczny");
      const rails = side ? [{ orient: "vertical", side, h: 1264, depth: przed ? 18 : 100, fromBack: true, atDepth }] : [];
      localStorage.setItem("szafki:projekt", JSON.stringify({ name: "Próba montażu", runs: [], active: 0, items: [{ cab: {
        name: "Szafka montażowa", version: 6, W: 600, H: 1300, D: 550,
        levels: [{ cols: [{ kind: "doors", doors: 1, hinge: "left", shelfTargets: [500], rails,
          szuflWewn: { n: 1, pole: 0, listwa, front: 170, cof: 3, system } }] }],
      } }] }));
    }, { system, listwa, side, atDepth, przed: label.endsWith("za listwą") });
    await page.goto(url);
    await page.getByRole("checkbox", { name: "Dodaj szuflady za drzwiami, zachowaj drzwi i półki" }).waitFor();
    assert.equal(await page.getByText(/oś mocowania prowadnicy wypada|koliduje ze wzmocnieniem pionowym/).count() > 0, !!wanted, label);
    if (wanted) {
      assert(await page.getByText(wanted).count(), label);
      assert.equal(await page.getByText(/pełny wysuw za drzwiami od ok/).count(), 0, label);
    }
    await page.evaluate(() => {
      window.__wykryteWiercenia = null;
      window.print = () => {
        const tabela = [...document.querySelectorAll(".print-only table")].find(x => /Otwory pod/.test(x.querySelector("thead")?.textContent || ""));
        window.__wykryteWiercenia = tabela ? [...tabela.querySelectorAll("tbody tr")].map(r => r.innerText) : [];
      };
    });
    await page.getByRole("button", { name: "Zestawienie PDF", exact: true }).first().click();
    await page.waitForFunction(() => window.__wykryteWiercenia !== null);
    const rows = await page.evaluate(() => window.__wykryteWiercenia);
    assert(rows.length, "plan wierceń istnieje");
    const koliduje = rows.some(r => /Dystans prowadnicy — lewy/.test(r) && /prowadnica/.test(r));
    assert.equal(koliduje, !wanted, `${label}: wiersz mocowania do listwy`);
    assert.deepEqual(errors, [], label);
    await ctx.close();
    console.log(`  OK   ${label}: uwagi, plan wierceń`);
  }
  for (const [label, cfg, n, wzor, blocked] of [
    ["zachodzące dystanse", {listwa:200}, 2, /sąsiednie listwy dystansowe nachodzą/, true],
    ["osobne dystanse", {listwa:60}, 2, /sąsiednie listwy dystansowe nachodzą/, false],
    ["element kolizyjny", {obstacles:[{on:true,side:"left",fromSide:20,w:20,fromBack:100,d:80,fullHeight:false,fromBottom:22,h:25}]}, 1, /koliduje z elementem kolizyjnym nr 1/, true],
    ["dolne wzmocnienie poziome", {rails:[{orient:"shelf",pos:"bottom",depth:200,atDepth:0}]}, 1, /koliduje ze wzmocnieniem nr 1/, true],
    ["tylne wycięcie narożnika pod listwą", {cutout:{on:true,w:40,d:140,mask:false}}, 1, /koliduje z tylnym wycięciem narożnika/, true],
    ["tylne wycięcie poza listwą", {cutout:{on:true,w:40,d:20,mask:false}}, 1, /koliduje z tylnym wycięciem narożnika/, false],
    ["otwór po stronie bez dystansu w wycięciu", {cutoutR:{on:true,w:19,d:300,mask:false}}, 1, /otwór montażowy prowadnicy V-BOX wypada w wyciętej części prawego boku/, true],
    ["otwór po stronie bez dystansu w materiale", {cutoutR:{on:true,w:19,d:50,mask:false}}, 1, /otwór montażowy prowadnicy V-BOX wypada w wyciętej części prawego boku/, false],
  ]) {
    const p=await browser.newPage({viewport:{width:1440,height:1100}});
    await p.addInitScript(({cfg,n})=>{
      localStorage.setItem("mp-tryb","techniczny");
      const col={kind:"doors",doors:1,hinge:"left",shelfTargets:[500],rails:cfg.rails||[],
        szuflWewn:{n,pole:0,listwa:cfg.listwa||60,front:170,cof:3,system:"vbox"}};
      localStorage.setItem("szafki:projekt",JSON.stringify({name:"Dystanse", active:0,runs:[],items:[{cab:{version:6,W:600,H:1300,D:550,
        obstacles:cfg.obstacles||[],cutout:cfg.cutout,cutoutR:cfg.cutoutR,levels:[{cols:[col]}]}}]}));
    },{cfg,n});
    await p.goto(url);
    await p.getByRole("checkbox",{name:"Dodaj szuflady za drzwiami, zachowaj drzwi i półki"}).waitFor();
    assert.equal(await p.getByText(wzor).count(),blocked?n:0,label);
    assert.equal(await p.getByText(/pełny wysuw za drzwiami od ok/).count(),blocked?0:n,label);
    await p.close();
    console.log("  OK   "+label);
  }
  {
    const p=await browser.newPage({viewport:{width:1440,height:1100}});
    await p.addInitScript(()=>{
      localStorage.setItem("mp-tryb","techniczny");
      const col={kind:"doors",doors:1,hinge:"left",shelfTargets:[850,null],
        szuflWewn:{n:4,pole:1,listwa:60,front:100,cof:80,system:"vbox"}};
      localStorage.setItem("szafki:projekt",JSON.stringify({name:"Niezależna ocena szuflad",active:0,runs:[],items:[{cab:{version:6,W:600,H:1800,D:550,
         levels:[{cols:[col]}]}}]}));
    });
    await p.goto(url);
    await p.getByRole("checkbox",{name:"Dodaj szuflady za drzwiami, zachowaj drzwi i półki"}).waitFor();
    assert.equal(await p.getByText(/pełny wysuw za drzwiami od ok/).count(),1,"jedna poprawna szuflada z czterech");
    assert.equal(await p.getByText(/nad bokiem skrzynki 80 mm zostaje 2 mm luzu/).count(),3,"trzy zbyt ciasne szuflady");
    await p.evaluate(()=>{window.print=()=>{
      window.__rows=[...document.querySelectorAll(".print-only table")].find(x=>/Otwory pod/.test(x.querySelector("thead")?.textContent||""))
         ?.querySelectorAll("tbody tr");
      window.__dystanse=[...(window.__rows||[])].filter(x=>/Dystans prowadnicy/.test(x.innerText)).map(x=>x.innerText);
    };});
    await p.getByRole("button",{name:"Zestawienie PDF",exact:true}).first().click();
    await p.waitForFunction(()=>window.__dystanse!=null);
    const rows=await p.evaluate(()=>window.__dystanse);
    // na dystansie dwa wiersze (prowadnica i wkręty 4 × 50, DECYZJE.md 2026-12-20) — tylko zdrowa szuflada 1
    const nazwy=[...new Set(rows.map(r=>(/Dystans prowadnicy — [^,]+, poziom \d+, kolumna \d+, szuflada \d+/.exec(r)||[r])[0]))];
    assert.equal(nazwy.length,1,JSON.stringify(rows));
    assert.match(nazwy[0],/szuflada 1$/);
    assert(rows.some(r=>/prowadnica/.test(r))&&rows.some(r=>/wkręty 4 × 50/.test(r)),JSON.stringify(rows));
    await p.close();
    console.log("  OK   niepoprawne skrzynki nie zatwierdzają wysuwu; zdrowa szuflada niezablokowana");
  }
} finally { await browser.close(); }
