import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const url=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const plan={v:1,closed:true,points:[[0,0],[4000,0],[4000,3000],[0,3000]].map(([x,y],i)=>({id:'w'+i,x,y,h:2600})),mounts:[],openings:[],fixtures:[
 {id:'p',kind:'partition',wallId:'w0',at:1000,w:100,h:2000,z:0,depth:900,angle:90},
 ...['socket','switch','junction'].map((kind,i)=>({id:'e'+i,kind,wallId:'w0',at:1600+i*300,w:80,h:80,z:900,depth:25,angle:90}))
]};
const proj={name:'QA plan obrót',active:0,rooms:[{id:'p1',name:'Pokój',plan}],runs:[],items:[{roomId:'p1',cab:{name:'Szafka',W:600,H:720,D:550}}]};
const p=await b.newPage({viewport:{width:1450,height:950}}),errors=[];
p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7500);
await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','techniczny')}},proj);
try{
 await p.goto(url);await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 const find=d.locator('[data-el="plan-2d-scianka"] text, [data-el="plan-2d-elektryka"] text');
 const geom=d.locator('[data-el="plan-2d-scianka"] polygon');await geom.waitFor();
 const before=await geom.getAttribute('points');
 const wrong=[];
 for(const a of [0,90,180,270,360]){
  if(a)await d.getByRole('button',{name:'↷ Obróć w prawo o 90°',exact:true}).click();
  const rot=await find.evaluateAll(els=>els.map(e=>{const m=e.getScreenCTM();return {text:e.textContent,a:m.a,b:m.b,c:m.c,d:m.d}}));
  assert.deepEqual(rot.map(o=>o.text),['900 mm','G','W','P']);
  for(const q of rot)if(!(q.a>0&&q.d>0&&Math.abs(q.b)<1e-8&&Math.abs(q.c)<1e-8))wrong.push({a,text:q.text});
  assert.equal(await geom.getAttribute('points'),before);
 }
 console.log('opisy obrócone wraz z podkładem:',JSON.stringify(wrong));
 assert.deepEqual(wrong,[]);
 assert.deepEqual(errors,[]);
 console.log('  OK   Wymiar ścianki i symbole instalacji pozostają czytelne przy każdym obrocie; geometria bez zmian');
}catch(e){console.error('  BLAD obroty opisów:',e.message);process.exitCode=1;}
finally{await b.close();}
