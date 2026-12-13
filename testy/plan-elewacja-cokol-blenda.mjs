import {chromium} from './pw.mjs';
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
import assert from 'node:assert/strict';
const fixture={
 name:'D30-Plan fronty',active:0,rooms:[{id:'p1',name:'Kuchnia',plan:{v:1,closed:true,points:[[0,0,'a'],[4000,0,'b'],[4000,3000,'c'],[0,3000,'d']].map(([x,y,id])=>({x,y,id,h:2600})),fixtures:[],openings:[],mounts:[{runId:'R',wallId:'a',at:1000,reverse:false,od:'left'}]}}],
 runs:[{id:'R',roomId:'p1',name:'Ciąg QA',wallW:4000,ceiling:2600,worktop:false,plinth:{on:true,height:100,mode:'under',setback:30}}],
 items:[
 {roomId:'p1',runId:'R',cab:{name:'R Blenda',W:600,H:720,D:560,legs:{on:true,height:100},plinth:{on:true,height:100,mode:'under',setback:30},topFiller:{on:true,height:220},levels:[{h:null,cols:[{kind:'doors',doors:2,w:null}]}]}},
 {roomId:'p1',runId:'R',cab:{name:'R Druga',W:600,H:720,D:560,legs:{on:true,height:100},plinth:{on:true,height:100,mode:'under',setback:30},levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}},
 {roomId:'p1',runId:null,planWolna:{roomId:'p1',wallId:'a',od:'left'},cab:{name:'RTV Wisi',W:640,H:350,D:430,wiszacaRtv:true,dolGorny:550,legs:{on:false},plinth:{on:false},frontSameAsBoard:true,realColors:true,top:{mode:'blat',material:'board',widthMode:'outside',overL:100,overR:120,overFront:60,overBack:50},levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]},mat:{board:{name:'Płyta',thickness:18,color:'#e42b2b'},front:{name:'Front',thickness:18,color:'#294ce4'}}}
 ]};
const test=async(mode,height)=>{const p=await b.newPage({viewport:{width:1450,height:950}}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7500);
 fixture.items[0].cab.topFiller.height=height;fixture.items[0].cab.topFiller.on=!!height; await p.addInitScript(({fixture,mode})=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(fixture));localStorage.setItem('mp-tryb',mode);}}, {fixture,mode});
 await p.goto(url);await p.locator('[data-el="plan-pomieszczenia-otworz"]').waitFor();
 const geo=()=>p.evaluate(()=>[...document.querySelectorAll('svg[data-el=ciag-z-przodu] [data-idx],svg[data-el=makieta-wolnostojace] [data-idx]')].filter(e=>e.localName==='g').map(e=>[e.dataset.idx,e.getAttribute('transform'),[...e.querySelectorAll('rect')].filter(r=>r.getAttribute('fill')==='#e42b2b'||r.getAttribute('fill')==='#294ce4').slice(0,5).map(r=>[r.getAttribute('fill'),r.getAttribute('x'),r.getAttribute('y'),r.getAttribute('width'),r.getAttribute('height')])]));const main=await geo();const mainPl=await p.locator('[data-el=cokol-ciagu]').evaluateAll(rs=>rs.map(r=>[r.getAttribute('x'),r.getAttribute('width'),r.getAttribute('height')]));
 await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});await d.getByRole('button',{name:/Ściana 1 · /}).click();
 const elevation=()=>d.locator('[data-el=plan-elewacja-szafka]').evaluateAll(gs=>gs.map(g=>[g.querySelector('title').textContent,[...g.querySelectorAll('rect')].map(r=>[r.getAttribute('fill'),...['x','y','width','height'].map(k=>r.getAttribute(k)),r.querySelector('title')?.textContent])]));
 const face=await elevation(); const shared=await d.locator("[data-el=plan-elewacja-cokol]").evaluateAll(rs=>rs.map(r=>[+r.getAttribute("x"),+r.getAttribute("x")+ +r.getAttribute("width"),+r.getAttribute("height")])); let filler=[]; const btns=await d.getByRole('button').allTextContents();
 const b3=d.getByRole('button',{name:/3D/}).first();const can=await b3.count();let obj;
 if(can){await b3.click();const a=d.locator('[data-el=plan-3d]');filler=await a.locator("[data-el=plan-3d-blenda]").evaluateAll(gs=>gs.map(g=>g.dataset.wysokosc));obj=await a.locator('[data-el=plan-3d-ciag]').evaluateAll(gs=>gs.map(g=>g.outerHTML));}

 await p.close();assert.deepEqual(errors,[]);
 return {height,mainPl,face,obj,shared,filler};};
try {
 const on=await test('szczegolowa',220), off=await test('szczegolowa',0);
 assert.deepEqual(on.mainPl,[['0','1200','100']]);
 const floor=on.shared;
 const blend = x=>x.face.some(([n,rs])=>n.startsWith('R Blenda')&&rs.some(([,a,y,w,h,t])=>+w===600&&+h===220&&t==='blenda 220 mm'));
 console.log({main:on.mainPl,floor,blenda3d:on.filler,bezBlendy3d:off.filler});
 assert.equal(blend(on),true);assert.equal(blend(off),false);
 assert.deepEqual(floor,[[1000,2200,100]]);
 console.log('  OK   AP-18: wspólny cokół na elewacji 1200 × 100 mm z offsetem 1000 mm, bez fałszywej przerwy');
 assert.deepEqual(on.filler,['1040']);assert.deepEqual(off.filler,[]);
 assert.deepEqual(on.obj,off.obj,'Blenda nie może zmienić bryły korpusu');
 console.log('  OK   AP-19: blenda na wysokości 1040 mm ma osobną bryłę w Planie 3D');
}catch(e){console.log('  BLAD '+e.message);process.exitCode=1;}finally{await b.close()}
