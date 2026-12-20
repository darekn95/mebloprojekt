/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; GPT nie dał nagłówka]
   Zgłoszenie: DR65-14 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - wierzch i grubość blatu zgodne na rzucie głównym, w Planie 2D, na elewacji i w 3D
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={name:'Rozdzielony blat',active:0,rooms:[{id:'p',name:'Kuchnia',plan:{v:1,closed:true,points:[[0,0],[4000,0],[4000,3000],[0,3000]].map(([x,y],i)=>({id:'W'+i,x,y,h:2600})),mounts:[{runId:'R',wallId:'W0',at:0}],fixtures:[]}}],
 runs:[{id:'R',roomId:'p',name:'Ściana 1',wallW:4000,worktop:false,zabudowa:'kuchnia',wallGap:{bottom:50,top:15}}],
 items:[['Dolna lewa',720],['Słupek',2050],['Dolna prawa',720]].map(([name,H])=>({roomId:'p',runId:'R',cab:{name,W:600,H,D:550,slupek:H>1500,...(name==='Dolna lewa'?{top:{mode:'blat',material:'worktop',widthMode:'outside',overL:20,overR:20,overFront:30,overBack:0}}:{}),legs:{on:true,height:100},
 levels:[{h:null,cols:[{kind:'doors',doors:2,shelfTargets:[null]}]}]}}))};
const p=await b.newPage({viewport:{width:1600,height:1000}});p.setDefaultTimeout(7500);
const e=[];p.on('pageerror',x=>e.push(x.message));
await p.addInitScript(proj=>{localStorage.setItem('mp-tryb','szczegolowa');localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:true,blat:true,fronty:true}));if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));},fixture);
try{
 await p.goto(app);
 const wysokosc=await p.locator('[data-el="mak-wymiar-blatu"]').filter({hasText:/wierzch/}).first().textContent();
 const main=p.locator('[data-el=mak-plotno] [data-el=blat-z-gory]');
 await main.first().waitFor();
 const rects=await main.evaluateAll(a=>a.map(e=>['x','width','y','height'].map(k=>Number(e.getAttribute(k)))));
 await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 const plan=d.locator('[data-el=plan-2d-blat][data-ciag=R]');
 await d.locator('[data-el=plan-2d-szafka]').first().waitFor();
 const polys=await plan.evaluateAll(a=>a.map(e=>e.getAttribute('points').split(/\s+/).map(s=>s.split(',').map(Number))));
 const projection=polys.map(q=>{const x=q.map(a=>a[0]),y=q.map(a=>a[1]);return[Math.min(...x),Math.max(...x)-Math.min(...x),Math.min(...y),Math.max(...y)-Math.min(...y)]});
 await d.getByRole('button',{name:/^Ściana 1 ·/}).click();
 const elevation=await d.locator('[data-el=plan-elewacja-blat] rect').evaluateAll(a=>a.map(e=>['x','width','y','height'].map(k=>Number(e.getAttribute(k)))));
 const alerts=(await d.locator('[aria-live=polite] p').allTextContents()).filter(x=>/blat/.test(x)&&/850 mm/.test(x));
 await d.getByRole('button',{name:'◇ Podgląd 3D',exact:true}).click();
 const solids=await d.locator('[data-el=plan-3d-ciag]').count();
 assert.deepEqual(e,[]);
 console.log(JSON.stringify({rects,projection,elevation,alerts,solids,wysokosc}));
 if(process.env.QA_BASELINE==='1'){
   assert.ok(rects.length);assert.equal(projection.length,0);assert.equal(elevation.length,0);
 }else{
   assert.deepEqual(projection,rects);
   assert.deepEqual(elevation.map(a=>a.slice(0,2)),rects.map(a=>a.slice(0,2)));
   assert.deepEqual(elevation.map(a=>[2600-a[2],a[3]]),[[820,38]],'H=720 obejmuje blat, plus 100 mm nóżek');
   assert.match(wysokosc, /wierzch 820 od podłogi/, 'opis w Makiecie nie może dodać grubości drugi raz');
   assert.equal(solids,3+rects.length);assert.equal(alerts.length,0);
 }
 console.log('  OK   zgodność blatu: główny rzut, Plan 2D, elewacja i 3D');
}catch(err){console.error('  BLAD blat:',err.message);process.exitCode=1;}finally{await b.close()}
