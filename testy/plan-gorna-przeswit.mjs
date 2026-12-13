import {chromium} from './pw.mjs';
import assert from 'node:assert/strict';
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={
 name:'D30-Plan fronty',active:0,rooms:[{id:'p1',name:'Kuchnia',plan:{v:1,closed:true,points:[[0,0,'a'],[4000,0,'b'],[4000,3000,'c'],[0,3000,'d']].map(([x,y,id])=>({x,y,id,h:2600})),fixtures:[],openings:[{id:"window",wallId:"a",kind:"okno",at:1100,w:300,z:1400,h:100}],mounts:[{runId:'R',wallId:'a',at:1000,reverse:false,od:'left'}]}}],
 runs:[{id:'R',roomId:'p1',name:'Ciąg QA',wallW:4000,ceiling:2600,worktop:false},{id:'G',roomId:'p1',tier:'gorny',wall:'R',name:'Wysoka QA',wallW:4000,clearance:550,worktop:false}],
 items:[
 {roomId:'p1',runId:'R',cab:{name:'R Blenda',W:600,H:720,D:560,legs:{on:true,height:100},plinth:{on:true,height:100,mode:'under',setback:30},topFiller:{on:true,height:220},levels:[{h:null,cols:[{kind:'doors',doors:2,w:null}]}]}},
 {roomId:'p1',runId:'R',cab:{name:'R Druga',W:600,H:720,D:560,legs:{on:true,height:100},plinth:{on:true,height:100,mode:'under',setback:30},levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}},
 {roomId:'p1',runId:'G',cab:{name:'G podniesiona QA',W:600,H:520,D:350,dolGorny:200,legs:{on:false},plinth:{on:false},levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}},
 {roomId:'p1',runId:null,planWolna:{roomId:'p1',wallId:'a',od:'left'},cab:{name:'RTV Wisi',W:640,H:350,D:430,wiszacaRtv:true,dolGorny:550,legs:{on:false},plinth:{on:false},frontSameAsBoard:true,realColors:true,top:{mode:'blat',material:'board',widthMode:'outside',overL:100,overR:120,overFront:60,overBack:50},levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]},mat:{board:{name:'Płyta',thickness:18,color:'#e42b2b'},front:{name:'Front',thickness:18,color:'#294ce4'}}}
 ]};

const test=async(rise)=>{
 const p=await b.newPage({viewport:{width:1450,height:950}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7500);
 const project=structuredClone(fixture); project.items[2].cab.dolGorny=rise;
 await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','szczegolowa');}},project);
 try {
   await p.goto(url);
   await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
   const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
   await d.getByRole('button',{name:/Ściana 1 · /}).click();
   const sz=d.locator('[data-el="plan-elewacja-szafka"][data-ciag="G"]');
   const title=await sz.locator('title').textContent();
   const rects=await sz.locator(':scope > rect').evaluateAll(a=>a.map(e=>Number(e.getAttribute('height'))));
   const notes=(await d.locator('[aria-live="polite"] p').allTextContents()).filter(t=>t.includes('G podniesiona QA')&&t.includes('zachodzi na okno'));
   console.log(JSON.stringify({rise,title,rects,notes,errors}));
   assert.ok(title.includes(rise ? '1570–2090 mm' : '1370–1890 mm'));
   assert.deepEqual(rects,[520]);
   assert.equal(notes.length,rise ? 0 : 1);
   assert.deepEqual(errors,[]);
   console.log('  OK   '+(rise?'Obrys spod podniesionej szafki nie zasłania okna':'Rzeczywista kolizja niepodniesionej szafki nadal wykrywana'));
 } finally {await p.close();}
};
try {await test(200);await test(0);}
catch(e){console.error('  BLAD obrys górnej szafki:',e.message);process.exitCode=1;}
finally{await b.close();}
