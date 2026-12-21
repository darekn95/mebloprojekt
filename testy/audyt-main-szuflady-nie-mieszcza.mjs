import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT||'./pw.mjs');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={name:"Szuflada QA",active:0,rooms:[{id:"p1",name:"Salon"}],runs:[],items:[{roomId:"p1",cab:{name:"Szafka 500",version:6,W:600,H:500,D:550,levels:[{cols:[{kind:"doors",hinge:"left",doors:1,shelfTargets:[215,null],szuflWewn:{n:1,pole:0,listwa:60,front:170,cof:3,system:'vbox'}}]}]}}]};
try {
 {
 const mode=process.env.STD?'standalone':'artifact';
 const ctx=await b.newContext({viewport:{width:1600,height:1100}});
 const p=await ctx.newPage();p.setDefaultTimeout(10000);
 await p.addInitScript(projekt=>{if(!sessionStorage.getItem('seed')){localStorage.setItem('szafki:projekt',JSON.stringify(projekt));sessionStorage.setItem('seed','1');}localStorage.setItem('mp-tryb','szczegolowa');window.__mpBezZwijania=true;},fixture);
 await p.goto(url);
 await p.locator('[data-el=makieta] nav [data-zakl=szuflady]').click();
 const col=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0]);
 const before=await col();
 await p.locator('[data-el=mak-szuflady][data-v="3"]').first().click();
 await p.getByText('Za mało miejsca na wybrane szuflady za drzwiami. Półki i dotychczasowe szuflady pozostają bez zmian.',{exact:true}).waitFor();
 const after=await col();
 await p.getByRole('button',{name:'Techniczny',exact:true}).click();
 const rows=(await p.getByRole('row').allTextContents()).filter(x=>/^(Drzwi |Front szuflady|Dystans prowadnicy|Półka)/.test(x.trim()));
 assert.deepEqual(after.shelfTargets,before.shelfTargets);
 assert.equal(after.szuflWewn.n,1);
 assert(rows.some(x=>/^Front szuflady/.test(x.trim())),JSON.stringify(rows));
 console.log('  OK   Odrzucona liczba szuflad pozostawia drzwi, półkę i działającą szufladę.');
 await ctx.close();
 }
}finally{await b.close()}
