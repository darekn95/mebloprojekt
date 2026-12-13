import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('./vendorpkg/package.json',import.meta.url))('playwright');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const issues=[]; let checks=0;
const ok=(name,got,detail='')=>{if(got){checks++;console.log('  OK   '+name)}else{issues.push(name);console.log('  BLAD '+name+' '+JSON.stringify(detail))}};
const points=[[0,0,'a'],[3500,0,'b'],[3500,3000,'c'],[0,3000,'d']].map(([x,y,id])=>({x,y,id,h:2600}));
const fixture=(right)=>({name:'Test frontów',active:0,rooms:[{id:'p1',name:'Kuchnia',plan:{v:1,closed:true,points,fixtures:[{id:'S',wallId:'a',kind:'soffit',at:0,w:700,depth:500,z:2300,h:300,shape:'rect',angle:90}],openings:[],mounts:[{runId:'R',wallId:'a',at:0,reverse:false,od:right?'right':'left'}]}}],
runs:[{id:'R',roomId:'p1',name:'zabudowa kuchni',wallW:3500,ceiling:2600,offset:0,offsetFrom:right?'right':'left',worktop:true}],
items:[800,400].map((W,i)=>({roomId:'p1',runId:'R',cab:{name:'Szafka '+(i+1),W,H:720,D:550,legs:{on:true,h:100},levels:[{h:null,cols:[i?{kind:'drawers',w:null,drawers:[{h:'auto',handle:true},{h:'auto',handle:true}]}:{kind:'doors',doors:1,w:null,handle:true}]}]}}))});
try {
for(const right of [true,false]){
 const c=await b.newContext({viewport:{width:right?1450:1024,height:950}}),p=await c.newPage(),error=[];
 p.on('pageerror',e=>error.push(e.message));p.setDefaultTimeout(7500);
 await p.addInitScript(proj=>{
   if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));
   localStorage.setItem('mp-tryb','szczegolowa');localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:false,fronty:true}));},fixture(right));
 await p.goto(app);
 const front=p.locator('[data-el=mak-przel] [data-p=fronty]');
 const svg=p.locator('[data-el="mak-plotno"] svg[data-el="ciag-z-przodu"]');
 const measure=()=>svg.evaluate(s=>({open:s.querySelectorAll('[data-el="makieta-szafka"] rect[stroke-dasharray="12 9"]').length,
   vb:s.getAttribute('viewBox'),cabs:[...s.querySelectorAll('[data-el="makieta-szafka"]')].map(e=>e.getAttribute('transform')),
   dims:[...s.querySelectorAll('[data-el="mak-wysokosci"] line')].map(e=>Number(e.getAttribute('x1'))),
   soffit:[...s.querySelectorAll('[data-el="rysunek-sufit-obnizenie"] line')].map(e=>[e.getAttribute('x1'),e.getAttribute('x2')])}));
 const checkLabel=async name=>ok(name,(await front.getAttribute('aria-pressed'))===(!!(await measure()).open?'false':'true'),await measure());
 await svg.waitFor(); const start=await measure();
 ok('rysunek ma szafkę drzwiową, szuflady i częściowy sufit '+right,start.cabs.length===2&&start.soffit.length>0&&start.open===0,start);
 const left=Math.min(...start.cabs.map(v=>+v.match(/translate\(([-.\d]+)/)[1]));
 ok('wymiary pionowe są obok bryły, nie przy drugim końcu ściany '+right,start.dims.length>0&&left-Math.max(...start.dims)<120,start);
 await front.click();await checkLabel('Szafka: wyłączenie frontów '+right);
 ok('Szafka: wyłączenie odsłania wnętrze '+right,(await measure()).open>0);
 await front.click();await checkLabel('Szafka: ponowne włączenie '+right);
 assert.deepEqual(await measure(),start);
 await p.locator('button[data-zakl="polki"]').click();
 ok('wejście w Półki automatycznie pokazuje wnętrze '+right,(await measure()).open>0);
 await checkLabel('Półki: przełącznik pokazuje rzeczywisty stan '+right);
 await front.click();
 ok('Półki: ręczne włączenie pokazuje fronty '+right,(await measure()).open===0,await measure());
 await front.click();
 ok('Półki: ręczne wyłączenie przywraca wnętrze '+right,(await measure()).open>0,await measure());
 await svg.click({position:{x: Math.round((await svg.boundingBox()).width/2),y:80}});
 ok('klik w tle odznacza szafkę '+right,(await p.locator('[data-el="makieta-zaznaczona"]').count())===0);
 await front.click();await checkLabel('bez zaznaczenia: włączenie zamyka fronty '+right);
 const end=await measure();
 ok('cykl poza zaznaczeniem nie zmienia kadru, mebli, wymiarów ani sufitu '+right,JSON.stringify({...end,open:0})===JSON.stringify(start),{start,end});
 ok('brak błędów JS '+right,error.length===0,error);
 await c.close();
}
}finally{await b.close()}
console.log(checks+' OK, '+issues.length+' BLAD');
assert.deepEqual(issues,[]);
