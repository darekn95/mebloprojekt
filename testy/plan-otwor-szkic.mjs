import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const plan={v:1,closed:true,points:[[0,0],[4000,0],[4000,3000],[0,3000]].map(([x,y],i)=>({id:'w'+i,x,y,h:2600})),mounts:[],fixtures:[],
 openings:[{id:'a',wallId:'w0',kind:'okno',at:100,w:800,h:1100,z:1000},{id:'b',wallId:'w0',kind:'okno',at:1700,w:900,h:1000,z:950}]};
let errors=0;
const run=async(name,fn)=>{
 const p=await b.newPage({viewport:{width:1450,height:950}}), js=[];
 p.setDefaultTimeout(7500);p.on('pageerror',e=>js.push(e.message));
 await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','techniczny')}},
   {name:'QA okna',active:0,rooms:[{id:'p1',name:'Pokój',plan}],runs:[],items:[{roomId:'p1',cab:{name:'Komoda',W:600,H:720,D:550,back:'hdf'}}]});
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'}), btn=name=>d.getByRole('button',{name,exact:true});
 const open=()=>p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
 const wall=n=>d.getByRole('button',{name:new RegExp('^Ściana '+n+' ·')}).click();
 const width=d.getByLabel('Szerokość otworu (mm)',{exact:true}), save=btn('Zapisz plan');
 const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan.openings);
 try {await p.goto(url);await open();await wall(1);await fn({p,d,btn,open,wall,width,save,saved});assert.deepEqual(js,[]);console.log('  OK   '+name);}
 catch(e){errors++;console.log('  BLAD '+name+': '+e.message);}
 finally{await p.close();}
};
try {
 await run('Nowy niezatwierdzony otwór nie znika po Zapisz plan',async({p,width,save,saved,btn,d})=>{
   await d.getByLabel('Od lewej krawędzi (mm)',{exact:true}).fill('2900');await width.fill('750');
   const blocked=await save.isDisabled();
   if(!blocked){await save.click();await d.waitFor({state:'hidden'});console.log('Zapis zaakceptowany, szerokości w zapisie:', (await saved()).map(o=>o.w));}
   assert.equal(blocked,true);
   await btn('Dodaj otwór').click();await save.click();
   await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan.openings.length===3);
   assert.deepEqual((await saved()).map(o=>o.w),[800,900,750]);
 });
 await run('Zmiana ściany nie gubi niezatwierdzonej edycji istniejącego otworu',async({d,width,save,wall,btn,p,saved})=>{
   await btn('Edytuj').first().click();await width.fill('785');await wall(2);
   assert.ok(await d.locator('[data-el="plan-elewacja"]').getAttribute('aria-label')==='Ściana 1 od przodu');
   assert.ok(await save.isDisabled());assert.equal(await width.inputValue(),'785');
   await btn('Zaktualizuj otwór').click();await wall(2);await save.click();
   await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan.openings.some(o=>o.id==='a'&&o.w===785));
   assert.deepEqual((await saved()).map(o=>o.id).sort(),['a','b']);
 });
 await run('Porzucenie nowego szkicu nie zmienia zapisanych okien',async({d,btn,width,save,wall,saved})=>{
   await width.fill('700');await btn('Porzuć nowy otwór').click();await wall(2);
   assert.equal(await width.inputValue(),'1000');await save.click();await d.waitFor({state:'hidden'});
   assert.deepEqual(await saved(),plan.openings);
 });
}finally{await b.close();}
process.exitCode=errors?1:0;
