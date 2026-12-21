/* PDF wierceń i lista okuć dla rzeczywistych wariantów szuflad wewnętrznych. */
import assert from "node:assert/strict";
import pw from "./pw.mjs";
const url=process.env.PLAN_URL || (process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium"});
try {
  for (const [sys,ts,tf,warning,dl] of [
    ["tandem",17,18,false,30],["tandem",16,18,true,30],
    ["tandem-push",18,18,false,30],["dxs",18,18,false,30],
    ["dxs",30,18,true,null],["dxs",8,8,true,null],
  ]) {
    const ctx=await b.newContext({viewport:{width:1460,height:1050}});
    const page=await ctx.newPage(),errors=[];
    page.on("pageerror", e=>errors.push(e.message));
    await page.addInitScript(({sys,ts,tf})=>{
      if(localStorage.getItem("szafki:projekt"))return;
      localStorage.setItem("mp-tryb","techniczny");
      const cad={name:"Szafka testowa",version:6,H:1300,W:600,D:550,shelfSameAsBoard:false,frontSameAsBoard:false,
        levels:[{cols:[{kind:"doors",hinge:"left",doors:1,shelfTargets:[500],szuflWewn:{n:1,pole:0,listwa:60,front:170,cof:3,system:sys}}]}]};
      const plyta=(name,color,thickness)=>({name,color,thickness});
      localStorage.setItem("szafki:projekt",JSON.stringify({
        name:"Weryfikacja okuć",active:0,rooms:[{id:"r1",name:"Test"}],runs:[],items:[{roomId:"r1",cab:cad,
          mat:{board:plyta("Korpus","#aabbcc",18),shelf:plyta("Półka","#cccbaa",ts),front:plyta("Front","#ccffaa",tf)}
        }]
      }));
    },{sys,ts,tf});
    await page.goto(url);
    await page.getByRole("checkbox",{name:"Dodaj szuflady za drzwiami, zachowaj drzwi i półki"}).waitFor();
    assert.equal(await page.getByText(/płyta półek ma [0-9]+ mm — sprawdź szerokość skrzynki/).count()>0,warning,`${sys} ${ts} mm`);
    if(sys.includes("tandem") && warning) assert(await page.getByText(/Blum TANDEM 560F jest na skrzynkę z płyty 17–19 mm/).count());
    assert.equal(await page.getByText(/frontu nie da się przykręcić od środka/).count()>0,dl===null);
    const produkty=page.locator("section").filter({has:page.getByRole("heading",{name:/^Produkty do zamówienia/})});
    assert.equal(await produkty.getByRole("row").filter({hasText:/front szuflady DXS-3D przykręcany od środka/}).count()>0,dl!==null);
    await page.evaluate(()=>{
      window.__r3Wierc=null;
      window.print=()=>{
        const t=[...document.querySelectorAll(".print-only table")].find(e=>/Otwory pod/.test(e.querySelector("thead")?.textContent||""));
        window.__r3Wierc=t ? [...t.querySelectorAll("tbody tr")].map(r=>r.innerText) : [];
      };
    });
    await page.getByRole("button",{name:"Zestawienie PDF",exact:true}).first().click();
    await page.waitForFunction(()=>window.__r3Wierc!==null);
    const rows=await page.evaluate(()=>window.__r3Wierc);
    assert(rows.length);
    assert(rows.some(r=>/zaczep frontu/.test(r) && (sys.includes("tandem")? /T65\.1000\.02/.test(r)&&!/20415/.test(r) : /20415/.test(r)&&!/T65\.1000\.02/.test(r))));
    const moc=rows.filter(r=>/front od środka/.test(r));
    if(dl==null) assert.deepEqual(moc,[]);
    else assert(moc.some(r=>r.includes("4 × "+dl)));
    assert.deepEqual(errors,[]);
    await ctx.close();
    console.log(`  OK   ${sys} ${ts}+${tf} mm: grubość, wzornik, zamówienie, PDF`);
  }
  for (const [W,cof,system,nl] of [
    [1230,3,"tandem-push",null], [1251,3,"tandem-push",null],
    [1255,3,"tandem-push",null], [1300,3,"tandem-push",null],
    [1230,3,"vbox-push",null], [1278,3,"vbox-push",null], [1279,3,"vbox-push",null], [1300,3,"vbox-push",null],
    [300,3,"tbx-push",null], [309,3,"tbx-push",null], [310,3,"tbx-push",null],
    [1436,3,"tbx-push",null], [1437,3,"tbx-push",null], [1438,3,"tbx-push",null], [1500,3,"tbx-push",null],
    [600,3,"tbx-65",500], [600,75,"tbx-65",450], [600,80,"tbx-65",null],
    [600,3,"tbx-65-push",500], [600,75,"tbx-65-push",450], [600,80,"tbx-65-push",null],
  ]) {
    const p=await b.newPage({viewport:{width:1460,height:1040}}), errors=[];
    p.on("pageerror",e=>errors.push(e.message));
    await p.addInitScript(({W,cof,system})=>{
      localStorage.setItem("mp-tryb","techniczny");
      const box=system.startsWith("tbx");
      const col={kind:"doors",doors:1,hinge:"left",shelfTargets:box?[850,null]:[500],
        szuflWewn:{n:1,pole:box?1:0,listwa:60,front:box?230:170,cof,system}};
      localStorage.setItem("szafki:projekt",JSON.stringify({name:"Granice katalogu",active:0,runs:[],items:[{cab:{version:6,W,H:box?1800:1300,D:550,
         levels:[{cols:[col]}]}}]}));
    },{W,cof,system});
    await p.goto(url);
    await p.getByRole("checkbox",{name:"Dodaj szuflady za drzwiami, zachowaj drzwi i półki"}).waitFor();
    if(system==="tandem-push") {
      const odcinki=await p.getByText(/profil 1140 mm — dociąć/).allTextContents();
      assert.equal(odcinki.length>0,W<=1251,JSON.stringify(odcinki));
      if(W<=1251) assert(odcinki.some(e=>e.includes(String(W-111))));
      assert.equal((await p.getByText(/profil synchronizacji T57.1140S pasuje/).count())>0,W>1251);
    } else if(system==="vbox-push") {
      const rod=await p.getByText(/223774/).allTextContents();
      assert.equal(rod.length>0,W<=1278,JSON.stringify(rod));
      if(W<=1278) assert(rod.some(x=>x.includes(String(W-178))),JSON.stringify(rod));
      else assert(await p.getByText(/drążek i jego mocowania pominięto/).count());
    } else if(system==="tbx-push") {
      assert.equal((await p.getByText(/T60B3330/).count())>0,W>=310);
      assert.equal((await p.getByText(/od szerokości wnętrza 238 mm/).count())>0,W<310);
      if(W>=1436) {
        const rel=await p.getByRole("row").filter({hasText:/T60\.1125W/}).allTextContents();
        assert.equal(rel.length>0,W<=1437,JSON.stringify(rel));
        if(W<=1437) assert(rel.some(x=>x.includes(String(W-312))));
        assert.equal((await p.getByRole("row").filter({hasText:/T60B000H/}).count())>0,W<=1437);
        assert(await p.getByRole("row").filter({hasText:/Z96\.2011/}).count());
      }
    } else {
      const szyny=await p.getByText(/NL [0-9]+ mm, 65 kg \(prowadnica 576\)/).allTextContents();
      assert.equal(szyny.length>0,nl!=null,JSON.stringify(szyny));
      if(nl!=null) assert(szyny.every(e=>e.includes("NL "+nl+" mm")),JSON.stringify(szyny));
      else assert(await p.getByText(/korpus za płytki na prowadnicę TANDEMBOX antaro/).count());
    }
    assert.deepEqual(errors,[]);
    await p.close();
    console.log("  OK   granice katalogu: "+[W,cof,system,nl].join(", "));
  }
} finally { await b.close(); }
