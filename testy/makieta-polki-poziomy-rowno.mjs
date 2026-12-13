import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw, b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={name:'Nierówne półki',active:0,rooms:[{id:'p1',name:'Kuchnia'}],runs:[{id:'A',roomId:'p1',name:'A',wallW:3200}],
items:[{roomId:'p1',runId:'A',cab:{name:'Słupek 800',W:800,H:2000,D:560,legs:{on:true,height:100},
levels:[{h:null,cols:[{kind:'doors',doors:2,shelfTargets:[210,280,310,170,290,null],podzial:[2],segmenty:[{doors:1,hinge:'left'},{doors:2}]}]}]}}]};
const eq=(a,b)=>{try{assert.deepEqual(a,b);return true;}catch{return false;}};
const rowno=a=>Math.max(...a)-Math.min(...a)<=1;
let fail=0;
const ok=(n,pass,details)=>{if(!pass)fail++; console.log((pass?'  OK   ':'  BLAD ')+n+(pass?'':' '+JSON.stringify(details)));};
async function setup(mode){
 const c=await b.newContext({viewport:{width:1540,height:1100}}),p=await c.newPage(),error=[];
 p.on('pageerror',e=>error.push(e.message));p.setDefaultTimeout(7500);
 await p.addInitScript(({data,mode})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(data));localStorage.setItem('mp-tryb',mode);localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:false,fronty:true}));},{data:fixture,mode});
 await p.goto(url);
 const cab=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab);
 const raw=async()=> (await cab()).levels[0].cols[0];
 const shelf=k=>p.locator(`[data-el="mak-plotno"] [data-u="polka"][data-li="0"][data-j="0"][data-k="${k}"]`).first();
 const ys=()=>p.locator('[data-el="mak-plotno"] [data-u="polka"][data-li="0"][data-j="0"]').evaluateAll(es=>es.map(e=>Number(e.getAttribute('y'))));
 return {c,p,error,cab,raw,shelf,ys};
}
try{
 for(const action of ['regular','boundary',...(process.env.QA_BASELINE?[]:['panel'])]){
   const {c,p,error,raw,shelf,ys}=await setup('szczegolowa');
   await p.locator('[data-zakl="polki"]').click(); await shelf(2).waitFor();
   const from=await ys(), seed=await raw();
   if(action==='panel'){
     const target=p.locator('[data-el="mak-polki-po-rowno-poziom"][data-v="0"]').first();
     ok(action+' — karta Półki ma wyrównanie osobno dla poziomu',await target.isVisible());
     await target.click();
   }else{
     await shelf(action==='regular'?3:2).click({button:'right'});
     const dialog=p.locator('[data-el="mak-swiatlo"]');
     await dialog.waitFor();
     const target=action==='regular' ? dialog.locator('[data-el="mak-polki-rowno"]') : dialog.locator('[data-el="mak-polki-rowno"][data-v="pod"]');
     ok(action+' — wyrównanie przypisane do poziomu', await target.isVisible());
     if(await target.isVisible())await target.click();else await dialog.locator('[data-el="mak-polki-rowno"]').click();
     await dialog.waitFor({state:'detached'});
   }
   await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0].shelfTargets[3]!==170||
     JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0].shelfTargets[0]!==210);
   const to=await ys(),after=await raw();
   ok(action+' — półka graniczna nie zmieniła wysokości', from[2]===to[2],{from,to});
   const untouched=action==='regular'?[0,1]:[3,4];
   ok(action+' — półki w drugim poziomie pozostają na miejscu',untouched.every(i=>from[i]===to[i]),{from,to});
   const gl=(vals, i, j)=> Math.round(Math.abs(vals[i]-vals[j])-18);
   if(action!=='regular'){
     ok(action+' — dół równy, z tolerancją 1 mm', rowno(after.shelfTargets.slice(0,3)),after.shelfTargets);
   } else{
     const s=after.shelfTargets.slice(0,3);
     ok(action+' — zachowane dolne światła',eq(s,[210,280,310]),s);
     ok(action+' — górne półki rozstawione równo',eq(after.shelfTargets.slice(3),[null,null,null])&&Math.abs(gl(to,2,3)-gl(to,3,4))<=1,{st:after.shelfTargets,to});
   }
   ok(action+' — granica, kierunki i liczba drzwi zostają', eq(after.podzial,seed.podzial)&&eq(after.segmenty,seed.segmenty),after);
   ok(action+' — bez błędów JS',error.length===0,error);
   await c.close();
 }
 const {c,p,error,raw}=await setup('techniczny');
 const before=await raw();
 const all=p.getByRole('button',{name:/^(równo w każdym poziomie|wszystkie równo)$/});
 await all.first().click();
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0].shelfTargets[0]!==210);
 const after=await raw();
 ok('Techniczny — oba poziomy równe osobno; dolny nadal 800 mm', rowno(after.shelfTargets.slice(0,3))&&after.shelfTargets.slice(0,3).reduce((a,b)=>a+b,0)===800&&eq(after.shelfTargets.slice(3),[null,null,null]),after.shelfTargets);
 ok('Techniczny — podział i fronty bez zmian',eq(after.podzial,before.podzial)&&eq(after.segmenty,before.segmenty),after);
 ok('Techniczny — bez błędów JS',error.length===0,error);
 await c.close();
}finally{await b.close()}
process.exitCode=fail?1:0;
