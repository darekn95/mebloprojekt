import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
let errors=0;
try {
 for(const [w,h] of [[4000,3000],[9000,3500],[3600,11000]]){
  const points=[[0,0],[w,0],[w,h],[0,h]].map(([x,y],i)=>({id:'s'+i,x,y,h:2600,name:'Ściana '+(i+1)}));
  const p=await b.newPage({viewport:{width:1450,height:950}}),js=[];
  p.setDefaultTimeout(7500);p.on('pageerror',e=>js.push(e.message));
  await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','techniczny')}},
    {name:'QA długi pokój',active:0,rooms:[{id:'p1',name:'Pokój',plan:{v:1,closed:true,points,mounts:[],openings:[],fixtures:[]}}],
     runs:[],items:[{roomId:'p1',cab:{name:'Szafka QA',W:600,H:720,D:550,back:'hdf'}}]});
  try {
   await p.goto(url);await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
   const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
   const svg=d.locator('[data-el="plan-2d"]'), clipping=[];
   for(let rot=0;rot<4;rot++){
    if(process.env.QA_WALL_SHOT&&w===9000&&rot===0)await svg.screenshot({path:process.env.QA_WALL_SHOT});
    const over=await svg.evaluate(node=>{
     const v=node.viewBox.baseVal, inv=node.getScreenCTM().inverse();
     return Array.from(node.querySelectorAll('[data-el="plan-podpis-sciany"] text')).map(t=>{
      const r=t.getBBox(),m=t.getScreenCTM(), stroke=parseFloat(t.parentNode.getAttribute('stroke-width'))/2||0, p=new DOMPoint();
      const bounds=[[r.x-stroke,r.y-stroke],[r.x+r.width+stroke,r.y-stroke],[r.x-stroke,r.y+r.height+stroke],[r.x+r.width+stroke,r.y+r.height+stroke]]
         .map(([x,y])=>{p.x=x;p.y=y;return p.matrixTransform(m).matrixTransform(inv);});
      const worst=Math.round(Math.max(...bounds.flatMap(q=>[v.x-q.x,q.x-v.x-v.width,v.y-q.y,q.y-v.y-v.height])));
      return {text:t.textContent,worst};
     }).filter(p=>p.worst>1);
    });
    clipping.push(...over.map(o=>({...o,degrees:90*rot})));
    await d.getByRole('button',{name:'↷ Obróć w prawo o 90°',exact:true}).click();
   }
   console.log({w,h,clipping});
   assert.deepEqual(clipping,[]);assert.deepEqual(js,[]);
   console.log('  OK   Opisy i wymiary mieszczą się z obrysem w każdym obrocie: '+w+' × '+h);
  }catch(e){errors++;console.log('  BLAD '+e.message);}
  finally {await p.close();}
 }
}finally{await b.close();}
process.exitCode=errors?1:0;
