import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const plan={v:1,closed:true,points:[[0,0],[0,3000],[4000,3000],[4000,0]].map(([x,y],i)=>({id:'w'+i,x,y,h:2600})),mounts:[],openings:[],
 fixtures:[{id:'lower',wallId:'w1',kind:'soffit',at:3200,w:600,h:300,z:2300,depth:7000,angle:90,shape:'rect'}]};
let errors=0;
try {
 for(const nr of [1,2,3]){
  const p=await b.newPage({viewport:{width:1450,height:950}}), js=[];
  p.setDefaultTimeout(7500);p.on('pageerror',e=>js.push(e.message));
  await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','techniczny')}},
   {name:'QA skos',active:0,rooms:[{id:'p1',name:'Pokój',plan}],runs:[],items:[{roomId:'p1',cab:{name:'Komoda',W:600,H:720,D:550,back:'hdf'}}]});
  try {
   await p.goto(url);await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
   const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
   await d.getByRole('button',{name:new RegExp('^Ściana '+nr+' ·')}).click();
   await d.getByRole('button',{name:'Popraw obniżenie',exact:true}).click();
   assert.equal(await d.locator('[data-el="plan-elewacja"]').getAttribute('aria-label'),'Ściana 2 od przodu');
   const field=d.getByLabel('Obniżenie od ściany w głąb pokoju (mm)',{exact:true});
   const width=d.getByLabel('Odstęp elementu od krawędzi (mm)',{exact:true});
   const current=await width.inputValue();
   console.log('Start: ściana',nr,'odległość na ścianie 2:',current);
   assert.equal(current,'200');
   await field.fill('500');await d.getByRole('button',{name:'Zaktualizuj obniżenie',exact:true}).click();await d.getByRole('button',{name:'Zapisz plan',exact:true}).click();
   await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan.fixtures[0].depth===500);
   assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan.fixtures),[{...plan.fixtures[0],depth:500}]);
   assert.deepEqual(js,[]);console.log('  OK   Poprawienie głębokości z widoku ściany '+nr+' zachowuje położenie bez przesunięcia');
  }catch(e){errors++;console.log('  BLAD ściana '+nr+': '+e.message);}
  finally{await p.close();}
 }
}finally{await b.close();}
process.exitCode=errors?1:0;
