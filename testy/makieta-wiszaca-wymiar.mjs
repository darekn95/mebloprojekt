import {chromium} from './pw.mjs';
import assert from 'node:assert/strict';
const url=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const cab=(name,W,H,D,x={})=>({name,W,H,D,back:'hdf',legs:{on:false},plinth:{on:false},levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}],...x});
const p1={roomId:'p1',wallId:'a',od:'left'};
const proj={name:'QA wolnostojące wiszące',active:0,rooms:[{id:'p1',name:'Pokój',plan:{v:1,closed:true,points:[[0,0,'a'],[4000,0,'b'],[4000,3000,'c'],[0,3000,'d']].map(([x,y,id])=>({x,y,id,h:2600})),fixtures:[],openings:[],mounts:[{runId:'R',wallId:'a',at:1700,reverse:false,od:'left'}]}}],
 runs:[{id:'R',roomId:'p1',name:'Ciąg z szyną',wallW:4000,ceiling:2600,mountY:1100,worktop:false}],
 items:[
 {roomId:'p1',runId:null,planWolna:p1,cab:cab('RTV wiszące QA',640,350,430,{wiszacaRtv:true,dolGorny:550,hangerMode:'listwa'})},
 {roomId:'p1',runId:null,planWolna:{...p1,od:'right'},cab:cab('Stojąca QA',600,720,560,{legs:{on:true,height:100}})},
 {roomId:'p1',runId:'R',cab:cab('Na szynie QA',600,720,560,{hangerMode:'listwa'})}
 ]};
const p=await b.newPage({viewport:{width:1450,height:950}}),errors=[];p.setDefaultTimeout(7500);p.on('pageerror',e=>errors.push(e.message));
try {
 await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','szczegolowa');}},proj);
 await p.goto(url);
 const main=p.locator('svg[data-el=makieta-wolnostojace]').first();
 await main.waitFor();
 const d=await main.evaluate(s=>{const q=s.querySelector('[data-el=makieta-szafka][data-idx="0"]');const f=s.querySelector(':scope > line');return {h:Number(q.querySelector('rect').getAttribute('height')),dy:Number(q.getAttribute('transform').match(/translate\([^,]+,\s*([^\)]+)/)[1]),floor:Number(f.getAttribute('y1')), labels:[...q.querySelectorAll('text')].map(e=>e.textContent)};});
 const mainTop=d.floor-d.dy,mainBottom=mainTop-d.h;
 assert.equal(mainBottom,550);assert.equal(mainTop,900);
 const stojaca=await main.locator('[data-el=makieta-szafka][data-idx="1"] text').allTextContents();
 console.log(JSON.stringify({mainBottom,mainTop,mounted:d.labels,standing:stojaca,errors}));
 assert.ok(stojaca.includes('nóżki 100'));
 assert.ok(!d.labels.some(s=>s.startsWith('nóżki')||s.startsWith('cokół')));
 assert.ok(d.labels.includes('nad podłogą 550'));
 assert.deepEqual(errors,[]);
 console.log('  OK   Wisząca ma prześwit, stojąca nadal ma nóżki');
} catch(err){console.error('  BLAD podpis:',err.message);process.exitCode=1;}finally {await b.close()}
