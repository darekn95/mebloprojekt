import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const url=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const plan={v:1,closed:true,points:[[0,0],[4000,0],[4000,3000],[2100,3000],[2100,400],[1700,400],[1700,3000],[0,3000]].map(([x,y],i)=>({id:'w'+i,x,y,h:2600})),mounts:[{runId:'R',wallId:'w0',at:0,reverse:false}],openings:[],fixtures:[]};
const kit=(offset)=>({name:'QA plan wnęka',active:0,rooms:[{id:'p1',name:'Pokój',plan}],runs:[{id:'R',name:'Ściana 1',roomId:'p1',wallW:4000,offset,offsetFrom:'left',worktop:false}],items:[{roomId:'p1',runId:'R',cab:{name:'Szafa QA',W:1400,H:2000,D:600,back:'hdf'}}]});
async function probe(offset,expected){
 const p=await b.newPage({viewport:{width:1450,height:950}}), errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7500);
 await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','techniczny')}},kit(offset));
 try{
  await p.goto(url);await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
  const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
  const g=d.locator('polygon[data-el="plan-2d-szafka"]').first();await g.waitFor();
  const coords=(await g.getAttribute('points')).trim().split(/\s+/).map(s=>s.split(',').map(Number));
  const names=(await d.locator('[aria-live="polite"] p').allTextContents()).filter(t=>t.includes('Szafa QA')&&t.includes('wychodzi poza ściany pomieszczenia'));
  console.log(JSON.stringify({offset,coords,names,errors}));
  assert.deepEqual(errors,[]);
  assert.equal(names.length>0,expected);
  console.log('  OK   '+(expected?'Krawędź szafy przecina wcięcie pomimo czterech poprawnych narożników':'Szafa mieści się lub dotyka ściany'));
 }finally{await p.close();}
}
let fail=0;
try{
 for(const [offset,warn] of [[1200,true],[200,false],[300,false],[301,false],[303,true]]){
  try{await probe(offset,warn)}catch(e){fail++;console.error('  BLAD obrys, odsunięcie '+offset+': '+e.message);}
 }
} finally {await b.close();}
process.exitCode=fail?1:0;
