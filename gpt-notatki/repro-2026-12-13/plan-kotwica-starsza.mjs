import assert from 'node:assert/strict';
import {chromium} from '../../testy/pw.mjs';
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={name:'Rozdzielony blat',active:0,rooms:[{id:'p',name:'Kuchnia',plan:{v:1,closed:true,points:[[0,0],[4000,0],[4000,3000],[0,3000]].map(([x,y],i)=>({id:'W'+i,x,y,h:2600})),mounts:[{runId:'R',wallId:'W0',at:450}],fixtures:[]}}],
 runs:[{id:'R',roomId:'p',name:'Ściana 1',wallW:4000,worktop:true,zabudowa:'kuchnia',wallGap:{bottom:50,top:15}}],
 items:[['Dolna lewa',720],['Słupek',2050],['Dolna prawa',720]].map(([name,H])=>({roomId:'p',runId:'R',cab:{name,W:600,H,D:550,slupek:H>1500,legs:{on:true,height:100},
 levels:[{h:null,cols:[{kind:'doors',doors:2,shelfTargets:[null]}]}]}}))};
const p=await b.newPage({viewport:{width:1600,height:1000}});p.setDefaultTimeout(7500);
const e=[];p.on('pageerror',x=>e.push(x.message));
await p.addInitScript(proj=>{localStorage.setItem('mp-tryb','szczegolowa');localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:true,blat:true,fronty:true}));if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));},fixture);
try{
 await p.goto(app);
 const main=p.locator('[data-el=mak-plotno] [data-el=blat-z-gory]');
 await main.first().waitFor();
 const read=()=>main.evaluateAll(a=>a.map(e=>Number(e.getAttribute('x'))));
 const before=await read();
 const open=()=>p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
 await open();
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 await d.getByRole('button',{name:/^Ściana 1 ·/}).click();
 const pos=await d.locator('[data-el=plan-elewacja-szafka][data-ciag=R]').evaluateAll(a=>a.map(e=>Number(e.querySelector('rect:last-of-type').getAttribute('x'))));
 await d.getByRole('button',{name:'Zapisz plan',exact:true}).click();
 await d.waitFor({state:'detached'});
 const after=await read();
 assert.deepEqual(e,[]);
 console.log({before,pos,after});
 assert.deepEqual(before,[0,1200]);
 assert.deepEqual(pos,[450,1050,1650]);
 assert.deepEqual(after,[450,1650]);
}finally{await b.close()}
