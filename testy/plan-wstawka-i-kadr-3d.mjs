import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const base=()=>{
 const points=[[0,0],[4000,0],[4000,3000],[0,3000]].map(([x,y],i)=>({id:'w'+i,x,y,h:2600}));
 return {name:'QA plan',active:0,rooms:[{id:'p',name:'Pokój',plan:{v:1,closed:true,points,mounts:[{runId:'a',wallId:'w0',at:0,od:'right'}],fixtures:[],openings:[]}}],
  runs:[{id:'a',roomId:'p',name:'Ciąg A',wallW:4000,offset:0,offsetFrom:'right',worktop:false}],
  items:[{roomId:'p',runId:'a',cab:{name:'A',W:700,H:720,D:560}}]};
};
const run=async(name,project,fn)=>{
 const p=await b.newPage({viewport:{width:1450,height:950}}),errors=[];p.setDefaultTimeout(7500);p.on('pageerror',e=>errors.push(e.message));
 try{
  await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','szczegolowa');}},project);
  await p.goto(url);await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
  await fn(p.getByRole('dialog',{name:'Plan pomieszczenia'}),p);
  assert.deepEqual(errors,[]);console.log('  OK   '+name);
 }catch(e){console.log('  BLAD '+name+': '+e.message);process.exitCode=1;}
 finally{await p.close();}
};
try{
 const pr=base();pr.runs.push({id:'bb',roomId:'p',name:'Ciąg B',wallW:3000,worktop:false,corner:{of:'a',at:'end',owner:'of',clear:0,wstawka:{typ:'szeroka',w:60}}});
 pr.items.push({roomId:'p',runId:'bb',cab:{name:'B',W:700,H:720,D:560}});
 pr.rooms[0].plan.openings=[{id:'ok1',kind:'okno',wallId:'w1',at:600,w:30,h:200,z:300}];
 await run('AP-29: wstawka 60 × 18 na rzucie, elewacji i w ostrzeżeniu o oknie',pr,async d=>{
  const w=d.locator('[data-el=plan-2d-wstawka]'); assert.equal(await w.count(),1);
  const pts=(await w.getAttribute('points')).split(' ').map(s=>s.split(',').map(Number));
  const size=pts.map((o,i)=>Math.round(Math.hypot(o[0]-pts[(i+1)%4][0],o[1]-pts[(i+1)%4][1])));
  assert.deepEqual(size,[60,18,60,18]);
  console.log(await d.locator('[aria-live="polite"] p').allTextContents());
  assert((await d.locator('[aria-live="polite"] p').allTextContents()).some(t=>t.includes('wstawka narożna')&&t.includes('zachodzi na okno')));
  await d.getByRole('button',{name:/Ściana 2 ·/}).click();
  const r=d.locator('[data-el=plan-elewacja-wstawka] rect');assert.equal(await r.count(),1);assert.equal(await r.getAttribute('width'),'60');
 });
 const tall=base();tall.rooms[0].plan.points.forEach(q=>q.h=2150);
 const standard=base();
 const kadr=async(d,p)=>{
  const was=await d.locator('[aria-live="polite"] p').allTextContents();console.log(was);
  await d.getByRole('button',{name:/3D/}).first().click();const svg=d.locator('[data-el=plan-3d]');
  const z=await svg.evaluate(s=>{
   const vb=s.viewBox.baseVal;
   const points=[...s.querySelectorAll('[data-el=plan-3d-ciag] polygon,[data-el=plan-3d-blenda] polygon')].flatMap(a=>Array.from(a.points,q=>[q.x,q.y]));
   return {count:points.length,bounds:[vb.x,vb.y,vb.x+vb.width,vb.y+vb.height],out:points.filter(([x,y])=>x<vb.x||x>vb.x+vb.width||y<vb.y||y>vb.y+vb.height)};
  });
  if(process.env.SCREEN)await svg.screenshot({path:process.env.SCREEN});
  console.log(z);assert(z.count>0);assert.deepEqual(z.out,[]);
 };
 tall.items[0].cab.H=2650;
 tall.runs[0].offsetFrom='left';
 await run('AP-35: ostrzeżenie o za wysokim meblu, a całe 3D nadal mieści się w kadrze',tall,kadr);
 await run('AP-35: zwykła szafka pozostaje w kadrze bez dodatkowego zapasu',standard,kadr);
}finally{await b.close()}
