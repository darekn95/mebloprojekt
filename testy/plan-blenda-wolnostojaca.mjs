import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
try {
 for(const [od,blenda] of [['left',true],['right',true],['left',false]]) {
  const pos=od==='left'?0:3400;
  const points=[[0,0],[4000,0],[4000,3000],[0,3000]].map(([x,y],i)=>({id:'s'+i,x,y,h:2600}));
  const plan={v:1,closed:true,points,mounts:[],openings:[],fixtures:[{id:'obn',kind:'soffit',wallId:'s0',at:pos,w:600,z:900,h:1700,depth:350,angle:90,shape:'rect'}]};
  const project={name:'QA blenda wolnostojąca',active:0,rooms:[{id:'p',name:'Pokój',plan}],runs:[],
    items:[{roomId:'p',planWolna:{roomId:'p',wallId:'s0',od},cab:{name:'Wolna QA',W:600,H:720,D:550,legs:{on:true,height:100},topFiller:{on:blenda,height:220}}}]};
  const page=await b.newPage({viewport:{width:1450,height:950}}),errors=[];page.setDefaultTimeout(7500);page.on('pageerror',e=>errors.push(e.message));
  try{
   await page.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','szczegolowa');}},project);
   await page.goto(url);await page.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
   const d=page.getByRole('dialog',{name:'Plan pomieszczenia'});
   const warns=await d.locator('[aria-live="polite"] p').allTextContents();
   await d.getByRole('button',{name:/Ściana 1 ·/}).click();
   const c=d.locator('[data-el="plan-elewacja-szafka"]');
   assert.equal(await c.count(),1);
   const shapes=await c.locator('rect').evaluateAll(rs=>rs.map(r=>[+r.getAttribute('x'),+r.getAttribute('height'),r.querySelector('title')?.textContent]));
   await d.getByRole('button',{name:/Podgląd 3D/}).click();
   const b3=await d.locator('[data-el="plan-3d-blenda"]').evaluateAll(es=>es.map(e=>+e.dataset.wysokosc));
   console.log({od,blenda,warns,shapes,b3});
   assert.equal(warns.some(t=>t.includes('Obniżenie sufitu (900 mm')&&t.includes('1040 mm z blendą')),blenda);
   assert.equal(shapes.some(([x,h,t])=>x===pos&&h===220&&t==='blenda 220 mm'),blenda);
   assert.deepEqual(b3,blenda?[1040]:[]);
   assert.deepEqual(errors,[]);
   console.log('  OK   Szafka wolnostojąca '+od+', blenda '+blenda+': elewacja, 3D i sufit');
  }catch(e){console.log('  BLAD '+e.message);process.exitCode=1;}
  finally{await page.close();}
 }
} finally {await b.close();}
