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
    await page.getByRole("checkbox",{name:"Dodaj szuflady wewnętrzne, zachowaj drzwi i półki"}).waitFor();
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
} finally { await b.close(); }
