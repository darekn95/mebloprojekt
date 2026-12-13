import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const plan={v:1,closed:true,points:[[0,0],[4000,0],[4000,3000],[0,3000]].map(([x,y],i)=>({id:'w'+i,x,y,h:2600})),mounts:[{runId:'R',wallId:'w3',at:0,reverse:false}],openings:[],fixtures:[]};
let errors=0;
const run=async(name,fn)=>{
 const p=await b.newPage({viewport:{width:1450,height:950}}), js=[];
 p.setDefaultTimeout(7500);p.on('pageerror',e=>js.push(e.message));
 const cab={W:600,H:720,D:550,back:'hdf'};
 await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','techniczny')}},
   {name:'QA kotwica',active:0,rooms:[{id:'p1',name:'Pokój',plan}],runs:[{id:'R',roomId:'p1',name:'Ciąg QA',wallW:3000}],
    items:[{roomId:'p1',runId:'R',cab:{...cab,name:'W ciągu'}},{roomId:'p1',cab:{...cab,name:'Zostaje'}}]});
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'}), btn=name=>d.getByRole('button',{name,exact:true});
 const open=()=>p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
 const del=async()=>{
  await p.getByRole('button',{name:'× usuń ciąg',exact:true}).click();
  await p.waitForFunction(()=>!JSON.parse(localStorage.getItem('szafki:projekt')).runs.some(r=>r.id==='R'));
 };
 try {await p.goto(url);await fn({p,d,btn,open,del});assert.deepEqual(js,[]);console.log('  OK   '+name);}
 catch(e){errors++;console.log('  BLAD '+name+': '+e.message);}
 finally{await p.close();}
};
try {
 await run('Po usunięciu ciągu można od razu otworzyć obrys',async({d,btn,open,del})=>{
   await del();await open();
   assert.equal(await d.locator('[data-el="plan-2d-szafka"]').count(),0);
   await btn('Otwórz obrys').click();
   console.log('liczba ścian po próbie:',await d.locator('[data-plan-sciana]').count(),' komunikaty:',await d.getByRole('alert').allTextContents());
   assert.equal(await d.locator('[data-plan-sciana]').count(),3);
 });
 await run('Prawdziwe przypisanie nadal blokuje usunięcie ściany',async({d,btn,open})=>{
   await open();await btn('Otwórz obrys').click();assert.equal(await d.locator('[data-plan-sciana]').count(),4);
   assert.match((await d.getByRole('alert').allTextContents()).join(' '),/Najpierw zdejmij.*ściany zamykającej/);
 });
}finally{await b.close();}
process.exitCode=errors?1:0;
