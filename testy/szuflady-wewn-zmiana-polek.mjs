/* Szuflady za drzwiami: lokalne cofanie wpisu, jedna kopia po wydzieleniu poziomu
   i zachowanie właściwego światła po usunięciu półki w Makiecie/Technicznym. */
import assert from "node:assert/strict";
import pw from "./pw.mjs";
const url=process.env.PLAN_URL || (process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium"});
const proby=[];
async function jedna(label,H,targets,pole,tryb,fn) {
  const ctx=await b.newContext({viewport:{width:1460,height:1040}});
  const page=await ctx.newPage(),errors=[];
  page.on("pageerror", e=>errors.push(e.message));
  page.setDefaultTimeout(7500);
  await page.addInitScript(({H,targets,pole,tryb})=>{
    if(localStorage.getItem("szafki:projekt"))return;
    localStorage.setItem("mp-tryb",tryb);
    const col={kind:"doors",hinge:"left",doors:1,shelfTargets:targets,szuflWewn:{n:1,pole,listwa:60,front:170,cof:3}};
    localStorage.setItem("szafki:projekt",JSON.stringify({name:"Przed edycją",active:0,rooms:[{id:"r1",name:"Test"}],runs:[],items:[{roomId:"r1",
      cab:{name:"Szafka testowa",version:6,H,W:600,D:550,levels:[{cols:[col]}]}
    }]}));
  },{H,targets,pole,tryb});
  try { await page.goto(url); await fn(page); assert.deepEqual(errors,[]); console.log("  OK   "+label); }
  catch(e) { proby.push(label); console.error("  BLAD "+label+" — "+e.message); }
  finally {await ctx.close();}
}
const poziomy = p => p.evaluate(()=>JSON.parse(localStorage.getItem("szafki:projekt")).items[0].cab.levels);
try {
  await jedna("Ctrl+Z w wysokości dystansu nie cofa nazwy projektu",900,[null],0,"techniczny",async p=>{
    const nazwa=p.locator('input[placeholder="Projekt bez nazwy"]').first();
    await nazwa.fill("Zmieniona nazwa");
    await p.waitForFunction(()=>JSON.parse(localStorage.getItem("szafki:projekt")).name==="Zmieniona nazwa");
    const wymiar=p.getByRole("spinbutton",{name:"Wysokość dystansu (mm)"});
    await wymiar.focus(); await wymiar.press("ControlOrMeta+a"); await wymiar.pressSequentially("75");
    await wymiar.press("ControlOrMeta+z");
    assert.equal(await nazwa.inputValue(),"Zmieniona nazwa");
    await wymiar.press("Escape"); assert.equal(await wymiar.inputValue(),"60");
  });
  for (const pole of [0,1]) await jedna("Półka → poziom: jedna szuflada, pierwotne pasmo "+(pole+1),1200,[550,null],pole,"techniczny",async p=>{
    await p.getByRole("button",{name:"→ poziom",exact:true}).first().click();
    await p.waitForFunction(()=>JSON.parse(localStorage.getItem("szafki:projekt")).items[0].cab.levels.length===2);
    const list=await poziomy(p);
    assert.deepEqual(list.map(l=>l.cols[0].szuflWewn?.pole),pole===0?[0,undefined]:[undefined,0]);
    const fronts=p.getByRole("row").filter({hasText:/^Front szuflady/});
    assert.equal(await fronts.count(),1);
    assert.equal((await fronts.getByRole("cell").nth(4).textContent()).trim(),"1");
  });
  for(const tryb of ["prosta","techniczny"]) await jedna("Usunięcie półki pod szufladą: właściwe światło, "+tryb,1500,[300,300,300,null],2,tryb,async p=>{
    if(tryb==="prosta"){
      await p.locator('[data-el="makieta"] nav [data-zakl="polki"]').click();
      await p.locator('[data-el="makieta"] svg:not([data-el="makieta-wolnostojace-zgory"]) [data-el="makieta-szafka"] [data-u="polka"][data-k="0"]').first().click({button:"right"});
      await p.locator('[data-el="mak-polka-usun"]').click();
    } else await p.locator('[title="Usuń półkę przy tym świetle"]').last().click();
    await p.waitForFunction(()=>JSON.parse(localStorage.getItem("szafki:projekt")).items[0].cab.levels[0].cols[0].shelfTargets.length===3);
    const col=(await poziomy(p))[0].cols[0];
    assert.equal(col.szuflWewn.pole,1,JSON.stringify(col.shelfTargets));
    assert.deepEqual(col.shelfTargets.slice(0,2),[618,300]);
  });
} finally { await b.close(); }
assert.deepEqual(proby,[]);
