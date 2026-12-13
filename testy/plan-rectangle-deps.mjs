import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const url=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const cab={name:'Komoda QA',W:600,H:720,D:550,back:'hdf'};
const roomPlan={v:1,closed:true,points:[[0,0],[4000,0],[4000,3000],[0,3000]].map(([x,y],i)=>({id:'w'+i,x,y,h:2600})),mounts:[],openings:[],fixtures:[]};
const kit=(o={})=>({name:'QA plan',active:0,rooms:[{id:'p1',name:'Pokój',...o}],runs:[],items:[{roomId:'p1',cab}]});
const err=[];
const run=async(name,project,fn)=>{
 const p=await b.newPage({viewport:{width:1450,height:950}}), js=[];
 p.setDefaultTimeout(7500);p.on('pageerror',e=>js.push(e.message));
 await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','techniczny')}},project);
 const open=()=>p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 const btn=(name)=>d.getByRole('button',{name,exact:true});
 const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
 const height=async(n)=>{await d.getByLabel('Sufit bazowy pomieszczenia (mm)').fill(String(n));await btn('Ustaw sufit bazowy').click();};
 const wall=n=>d.getByRole('button',{name:new RegExp('^Ściana '+n+' ·')}).click();
 try{await p.goto(url);await open();await fn({p,d,btn,open,state,height,wall});assert.deepEqual(js,[]);console.log('  OK   '+name);}
 catch(e){err.push(name);console.log('  BLAD '+name+': '+e.message);}
 finally{await p.close();}
};
try {
 await run('Gotowy prostokąt dziedziczy wysokość bazową, także po zapisaniu i zmianie bazy',kit(),async({p,d,btn,open,state,height,wall})=>{
   await height(2800);
   await btn('Prostokąt 4 × 3 m').click();
   await wall(1);
   const report=await d.getByLabel('Wysokość ściany (mm)',{exact:true}).inputValue();
   console.log('baza 2800, domyślna ściana:',report);
   assert.equal(report,'2800');
   await btn('Zapisz plan').click();
   await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan?.points?.length===4);
   await p.reload();await open();await height(3050);await wall(3);
   assert.equal(await d.getByLabel('Wysokość ściany (mm)',{exact:true}).inputValue(),'3050');
   await d.getByLabel('Wysokość ściany (mm)',{exact:true}).fill('2900');await btn('Ustaw wysokość').click();
   await height(3100);await wall(3);
   assert.equal(await d.getByLabel('Wysokość ściany (mm)',{exact:true}).inputValue(),'2900');
   await wall(4);assert.equal(await d.getByLabel('Wysokość ściany (mm)',{exact:true}).inputValue(),'3100');
   await btn('Zapisz plan').click();
   await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].ceilingBase===3100);
   assert.deepEqual((await state()).rooms[0].plan.points.map(x=>x.h),[3100,3100,2900,3100]);
 });
 const pinned=kit({plan:roomPlan});pinned.items[0].planWolna={roomId:'p1',wallId:'w3',od:'left'};
 await run('Otwarcie obrysu nie usuwa ściany z przypisaną wolnostojącą szafką',pinned,async({p,d,btn,state})=>{
   const cabinets=d.locator('[data-el="plan-2d-szafka"] title');
   assert.deepEqual(await cabinets.allTextContents(),['Komoda QA · wolnostojąca']);
   await btn('Otwórz obrys').click();
   const afterCount=await cabinets.count(), wallCount=await d.locator('[data-plan-sciana]').count();
   console.log('po próbie otwarcia: szafki',afterCount,'ściany',wallCount);
   if(wallCount===3){
    await btn('Zapisz plan').click();
    await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan.closed===false);
    console.log('zapis traci ścianę ale nadal ma wskazanie:',JSON.stringify((await state()).items[0].planWolna));
   }
   assert.equal(wallCount,4);assert.equal(afterCount,1);
   assert.match(await d.innerText(),/Nie usunięto ściany zamykającej: są do niej przypisane szafki wolnostojące/);
 });
 await run('Otwarcie obrysu bez wyposażenia zamykającej ściany nadal działa',kit({plan:roomPlan}),async({d,btn})=>{
   await btn('Otwórz obrys').click();assert.equal(await d.locator('[data-plan-sciana]').count(),3);
   assert.ok(await btn('Zamknij obrys').isVisible());
 });
}finally{await b.close();}
process.exitCode=err.length?1:0;
