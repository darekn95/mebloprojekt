/* Schowana szuflada nie jest frontem zewnętrznym w Makiecie ani PDF.
   Dystans wewnętrzny podlega istniejącemu ustawieniu lakierowania ukrytych części. */
import assert from "node:assert/strict";
import pw from "./pw.mjs";
const url=process.env.PLAN_URL || (process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium"});
const proby=[];
async function jedna(label,tryb,lk,fn) {
  const ctx=await b.newContext({viewport:{width:1460,height:1040}});
  const page=await ctx.newPage(),errors=[];
  page.on("pageerror", e=>errors.push(e.message));
  page.setDefaultTimeout(7500);
  await page.addInitScript(({tryb,lk})=>{
    if(localStorage.getItem("szafki:projekt"))return;
    localStorage.setItem("mp-tryb",tryb);
    localStorage.setItem("mp-mak-przel",JSON.stringify({fronty:true}));
    const col={kind:"doors",hinge:"left",doors:1,shelfTargets:[500],szuflWewn:{n:1,pole:0,listwa:60,front:170,cof:3}};
    localStorage.setItem("szafki:projekt",JSON.stringify({name:"Widoki szuflady",active:0,rooms:[{id:"r1",name:"Test"}],runs:[],items:[{roomId:"r1",
      cab:{name:"Szafka testowa",version:6,H:900,W:600,D:550,levels:[{cols:[col]}],...(lk?{lakier:lk}:{})}
    }]}));
  },{tryb,lk});
  try { await page.goto(url); await fn(page); assert.deepEqual(errors,[]); console.log("  OK   "+label); }
  catch(e) { proby.push(label); console.error("  BLAD "+label+" — "+e.message); }
  finally {await ctx.close();}
}
try {
  await jedna("Makieta: front wewnętrzny dopiero po odsłonięciu drzwi","szczegolowa",null,async p=>{
    const cabinet=p.locator('[data-el="makieta-wolnostojace"] [data-el="makieta-szafka"][data-idx="0"]').first();
    await cabinet.waitFor();
    const rect=cabinet.locator('rect[x="56"][y="710"][width="524"][height="170"]');
    assert.equal(await rect.count(),0,"zamknięty widok");
    await p.locator('[data-el="mak-przel"] button[data-p="fronty"]').click();
    await rect.waitFor();
    assert.equal(await rect.getAttribute("fill-opacity"),"0.35");
  });
  await jedna("PDF: numer frontu wewnętrznego tylko na otwartym widoku","techniczny",null,async p=>{
    await p.evaluate(()=>{
      window.__wydrukFront=null;
      window.print=()=>{
        const ref=[...document.querySelectorAll('.print-only [data-el="pdf-formatka-id"]')]
          .find(c=>c.closest("tr")?.cells?.[0]?.textContent.trim()==="Front szuflady");
        const id=ref?.textContent.trim(), rp=ref?.closest(".rp-page");
        const widoki=[...(rp?.previousElementSibling?.querySelectorAll(".rp-widok")||[])];
        const ma=(i)=>!!widoki[i]?.querySelector('[data-el="formatka-id-rysunek"][data-id="'+id+'"]');
        window.__wydrukFront={id,closed:ma(0),open:ma(1)};
      };
    });
    await p.getByRole("button",{name:"Zestawienie PDF",exact:true}).first().click();
    await p.waitForFunction(()=>window.__wydrukFront!==null);
    const result=await p.evaluate(()=>window.__wydrukFront);
    assert(result.id,JSON.stringify(result));
    assert.deepEqual({closed:result.closed,open:result.open},{closed:false,open:true});
  });
  for (const ukryte of [false,true]) await jedna("Dystans i ustawienie lakierowania ukrytych części: "+ukryte,"techniczny",{korpus:true,ukryte},async p=>{
    await p.getByRole("checkbox",{name:"Dodaj szuflady za drzwiami, zachowaj drzwi i półki"}).waitFor();
    const standard=p.locator('[data-el="formatka-nazwa"]').filter({hasText:/Dystans prowadnicy — lewy/});
    assert.equal(await standard.count(),ukryte?0:1);
    const dowolny=p.getByRole("row").filter({hasText:/Dystans prowadnicy — lewy/});
    assert(await dowolny.count());
  });
} finally { await b.close(); }
assert.deepEqual(proby,[]);
