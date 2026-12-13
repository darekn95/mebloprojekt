import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw,b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL || 'http://127.0.0.1:5261/testy/standalone-local.html';
const fixture={name:'Sprawdzenie dopasowania',active:0,rooms:[{id:'p',name:'Kuchnia'}],
 runs:[{id:'r',roomId:'p',name:'Kuchnia',wallW:4100,worktop:true,zabudowa:'kuchnia'}],
 items:[['Szuflady pod płytą',720,{blatWyciecia:[{typ:'plyta',rozm:'60'}],levels:[{h:null,cols:[{kind:'drawers',drawers:Array.from({length:3},()=>({h:'auto'}))}]}]}],
 ['Wysoki słupek',2200,{}]].map(([name,H,extra])=>({roomId:'p',runId:'r',cab:{name,H,W:600,D:550,legs:{on:true,height:100},
 levels:[{h:null,cols:[{kind:'doors',doors:2,shelfTargets:[null]}]}],...extra}}))};
const baseline=process.env.QA_BASELINE==='1';
async function test(mode,firstWidth){
 const p=await b.newPage({viewport:{width:firstWidth,height:900}}),errors=[];p.setDefaultTimeout(7500);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(({fixture,mode})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(fixture));
  localStorage.setItem('mp-tryb',mode);localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:true,fronty:true}));localStorage.setItem('mp-mak-zoom','{"pow":true,"z":1}');},{fixture,mode});
 await p.goto(app);
 const drop=async(k,v)=>{const a=p.locator(`[data-el=${k}]`);await a.locator('button').first().click();await a.locator(`[role=option][data-v="${v}"]`).click();};
 const plot=p.locator('[data-el=mak-plotno]'), fit=p.getByRole('button',{name:'Dopasuj',exact:true}).first();
 const box=()=>plot.evaluate(e=>{const r=e.getBoundingClientRect();return {w:e.clientWidth,h:e.clientHeight,sw:e.scrollWidth,sh:e.scrollHeight,x:e.scrollLeft,y:e.scrollTop,svgs:[...e.querySelectorAll('svg:not(svg svg)')].map(q=>{
  const c=q.getBoundingClientRect(),t=q.getScreenCTM(),v=q.viewBox.baseVal;
  return {x:c.x-r.x,y:c.y-r.y,bx:t.e+t.a*v.x-r.x,by:t.f+t.d*v.y-r.y,bw:t.a*v.width,bh:t.d*v.height,w:c.width,h:c.height};
 })};});
 // plotno bez zmian przez 3 kolejne sprawdzenia (co ok. 100 ms) — nowy widok po zmianie listy rysuje sie chwile pozniej; bez tego
 // „Dopasuj” i pomiar lapaly jeszcze poprzedni widok (falszywy alarm pod obciazeniem w pelnym przebiegu, 2026-12-13)
 const stoi=()=>p.waitForFunction(()=>{const e=document.querySelector('[data-el=mak-plotno]');if(!e)return false;
  const k=[e.scrollWidth,e.scrollHeight,e.clientWidth,e.clientHeight,...[...e.querySelectorAll('svg:not(svg svg)')].map(q=>{const c=q.getBoundingClientRect();return Math.round(c.width)+'x'+Math.round(c.height);})].join(',');
  const w=window.__mpStoi||(window.__mpStoi={k:'',n:0});if(w.k===k)w.n++;else{w.k=k;w.n=0;}return w.n>=3;},null,{polling:100});
 const fitCheck=async(v)=>{
  await p.evaluate(()=>{window.__mpStoi=null;});await stoi();
  await fit.click();
  await p.evaluate(()=>{window.__mpStoi=null;});await stoi();
  try { await p.waitForFunction(()=>{const e=document.querySelector('[data-el=mak-plotno]');return e&&e.scrollWidth<=e.clientWidth+3&&e.scrollHeight<=e.clientHeight+3&&e.scrollTop<=1&&e.scrollLeft<=1;}); } catch(e) { console.log(JSON.stringify({v,m:await box(),wrap:await plot.locator("[data-el=mak-widok-zoom]").evaluateAll(ns=>ns.map(n=>[n.outerHTML.slice(0,480),n.clientHeight]))})); throw e; }
  const m=await box();
  assert.ok(m.svgs.length,JSON.stringify(m));
  for (const q of m.svgs){
   assert.ok(q.bx >=-3 && q.by >=-3 && q.bx+q.bw <=m.w+3 && q.by+q.bh<=m.h+3,JSON.stringify({v,m}));
   assert.ok(q.bh>60||q.bw>60,'rysunek nie znika ani nie kurczy się do miniatury');
  }
  assert.match(await p.locator('[data-el=mak-ciag]').textContent(),/Tylko zaznaczona/);
  console.log('  OK   '+mode+' '+firstWidth+' '+v+': całe SVG w polu, bez przewijania '+JSON.stringify([m.w,m.h]));
 };
 await drop('mak-ciag','szafka');await drop('mak-widoki','bok');
 if(baseline){await fit.click();const m=await box();assert.ok(m.sh>m.h+40,JSON.stringify(m));console.log('  OK   stary „Dopasuj”: 100%, ale bok nie mieści się pionowo '+JSON.stringify([m.h,m.sh]));await p.close();return;}
 await fitCheck('bok');
 await p.getByTitle('Powiększ',{exact:true}).first().click();
 await p.waitForFunction(()=>{const e=document.querySelector('[data-el=mak-plotno]');return e.scrollHeight>e.clientHeight+12;});
 await plot.evaluate(e=>{e.scrollTop=180;e.scrollLeft=130;});
 await fitCheck('bok po powiększeniu i przewinięciu');
 await drop('mak-widoki','gora');await fitCheck('góra');
 await drop('mak-widoki','3d');await fitCheck('3D');
 await drop('mak-widoki','przod');await fitCheck('przód i góra');
 await drop('mak-szafka',1);await drop('mak-widoki','bok');await fitCheck('wysoki słupek z boku');
 if(firstWidth>1000){
   await p.getByRole('button',{name:'Pełny ekran',exact:true}).first().click();
   await fitCheck('pełny ekran');
   await p.getByRole('button',{name:'Zamknij pełny ekran',exact:true}).first().click();
   await fitCheck('po wyjściu z pełnego ekranu');
 }
 assert.deepEqual(errors,[]);await p.close();
}
try{
 await test('szczegolowa',1600);
 if(!baseline){await test('prosta',1600);await test('szczegolowa',448);}
}finally{await b.close();}
