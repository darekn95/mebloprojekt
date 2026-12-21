/* Gdy jedna prowadnica wypada na brakujący bok lub przegrodę przelotową,
   nie wolno obiecywać wysuwu i zamawiać konstrukcji bez pełnego podparcia. */
import assert from "node:assert/strict";
import pw from "./pw.mjs";
const url=process.env.PLAN_URL || (process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium"});
try {
  for (const [label,noDiv,corner,ok] of [
    ["z przegrodą",false,"",true],
    ["bez prawej przegrody",true,"",false],
    ["bez prawego boku szafki L",false,"right",false],
  ]) {
    const ctx=await b.newContext({viewport:{width:1460,height:1000}});
    const page=await ctx.newPage(),errors=[];
    page.on("pageerror", e=>errors.push(e.message));
    await page.addInitScript(({noDiv,corner})=>{
      if(localStorage.getItem("szafki:projekt"))return;
      localStorage.setItem("mp-tryb","techniczny");
      const col={kind:"doors",hinge:"left",doors:1,noDiv,shelfTargets:[null],szuflWewn:{n:1,pole:0,listwa:60,front:170,cof:3}};
      const cab={name:"Próba podparcia",version:6,H:1400,W:corner?950:900,D:550,
        ...(corner?{corner:{on:true,side:corner,arm:400}}:{}),
        levels:[{cols:corner?[col]:[col,{kind:"open",shelfTargets:[null]}]}]};
      localStorage.setItem("szafki:projekt",JSON.stringify({
        name:"Podparcie obu prowadnic",active:0,rooms:[{id:"r1",name:"Test"}],runs:[],items:[{roomId:"r1",cab}]
      }));
    },{noDiv,corner});
    await page.goto(url);
    await page.getByRole("checkbox",{name:"Dodaj szuflady za drzwiami, zachowaj drzwi i półki"}).waitFor();
    assert.equal(await page.getByText(/brakuje płyty pod prawą prowadnicę/).count()>0,!ok,label);
    assert.equal(await page.getByText(/pełny wysuw za drzwiami od ok/).count()>0,ok,label);
    const fmt=page.getByRole("row").filter({hasText:/Dystans prowadnicy —/});
    assert.equal(await fmt.count(),ok?1:0,label);
    assert.deepEqual(errors,[]);
    await ctx.close();
    console.log("  OK   "+label);
  }
} finally { await b.close(); }
