import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const cab={name:'Szafka QA',W:600,H:720,D:550,back:'hdf'};
let errors=0;
try {
 for(const [rev,offset] of [[false,0],[true,0],[false,1],[false,50]]){
  const vertices=[[0,0,'a'],[1800,0,'b'],[4000,0,'c'],[4000,3000,'d'],[0,3000,'e']];
  const points=(rev?[...vertices].reverse():vertices).map(([x,y,id])=>({x,y,id,h:2600,name:'Ściana '+id.toUpperCase()}));
  const wallId=rev?'c':'b', otherId=rev?'b':'a';
  const p=await b.newPage({viewport:{width:1450,height:950}}), js=[];
  p.setDefaultTimeout(7500);p.on('pageerror',e=>js.push(e.message));
  const pr={name:'QA sąsiednie ściany',active:0,rooms:[{id:'p1',name:'Pokój',plan:{v:1,closed:true,points,
   mounts:[{runId:'R',wallId,at:0,reverse:false}],fixtures:[{id:'lower',wallId,kind:'soffit',at:rev?1600:100,w:400,h:300,z:2300,depth:300,angle:90,shape:'rect'}],
   openings:[{id:'window',wallId,kind:'okno',at:rev?1600:100,w:400,h:500,z:300}]}}],runs:[{id:'R',roomId:'p1',name:'Ciąg QA',wallW:2200,offset,offsetFrom:'left',ceiling:2600}],
   items:[{roomId:'p1',runId:'R',cab}]};
  await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','szczegolowa')}},pr);
  try{
   await p.goto(url);await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
   const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
   const expected='Ściana '+wallId.toUpperCase(),other='Ściana '+otherId.toUpperCase();
   const warnings=await d.locator('[aria-live="polite"] p').allTextContents();
   await d.getByRole('button',{name:new RegExp('^'+expected+' ·')}).click();
   const count=await d.locator('[data-el="plan-elewacja-szafka"]').count();
   console.log({rev,offset,expected,count,warnings});
   assert.equal(count,1);
   assert(warnings.some(v=>v.startsWith(expected+':')&&v.includes('zachodzi na okno')));
   assert(!warnings.some(v=>v.includes('wychodzi poza ściana '+otherId)));
   await d.getByRole('button',{name:new RegExp('^'+other+' ·')}).click();
   assert.equal(await d.locator('[data-el="plan-elewacja-szafka"]').count(),0);
   await d.getByRole('button',{name:'Zamknij bez zapisu',exact:true}).click();
   for(const mode of ['szczegolowa','prosta','techniczny']){
    await p.locator('button[data-tryb="'+mode+'"]').click();
    if(mode==='techniczny')await p.getByRole('button',{name:'Ciąg',exact:true}).click();
    const prof=p.locator('[data-el="rysunek-profil-sufitu"][data-plan-sciana="'+wallId+'"]:visible');
    assert.equal(await prof.locator('[data-el="rysunek-sufit-obnizenie"][data-wysokosc="2300"]').count(),1);
   }
   assert.deepEqual(js,[]);
   console.log('  OK   Właściwa sąsiednia ściana, elewacja i kolizja okna; kierunek '+rev+', odsunięcie '+offset+' mm');
  }catch(e){errors++;console.log('  BLAD '+e.message);}
  finally{await p.close();}
 }
}finally{await b.close();}
process.exitCode=errors?1:0;
