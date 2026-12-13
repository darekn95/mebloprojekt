import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('./vendorpkg/package.json',import.meta.url))('playwright');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const issues=[]; let checks=0;
const ok=(name,got,detail='')=>{if(got){checks++;console.log('  OK   '+name)}else{issues.push(name);console.log('  BLAD '+name+' '+JSON.stringify(detail))}};
const doors=[{hinge:'left'},{hinge:'right',handlePos:['gora']},{klapa:'gora'},{klapa:'dol'}].map(o=>({kind:'doors',doors:1,w:null,...o}));
const fixture={name:'Symbole frontów',active:0,rooms:[{id:'p1',name:'Kuchnia'}],
  runs:[{id:'R',roomId:'p1',name:'szafki',wallW:4100,worktop:false}],
  items:[...doors,{kind:'drawers',w:null,drawers:[{h:'auto'}]}].map((col,i)=>({roomId:'p1',runId:'R',cab:{name:'Front '+i,W:600,H:720,D:550,levels:[{h:null,cols:[col]}]}}))};
const angles=(loc)=>loc.evaluateAll(nodes=>nodes.map(q=>{
 // Na starej wersji i po poprawce mierzymy rzeczywiste punkty svg, nie sam atrybut testowy.
 const outline=q.querySelector('rect[stroke-dasharray="12 9"]')||q.querySelector('[data-el="klapa"] > rect');
 const path=q.querySelector('path[data-el="symbol-otwierania"], path[stroke-width="1.8"], [data-el="klapa"] > path');
 if(!outline||!path)return null;
 const n=path.getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number);
 const box=['x','y','width','height'].map(k=>Number(outline.getAttribute(k)));
 return {n,box};
}));
const zgodny=(v,k)=>{
 if(!v)return false;
 const {n:[a,b,c,d,e,f],box:[x,y,w,h]}=v;
 if(k==='left'||k==='right'){
   const hinge=k==='left'?x:x+w, opposite=k==='left'?x+w:x;
   return a===hinge&&e===hinge&&b===y&&f===y+h&&c===opposite&&d>y&&d<y+h&&(k!=='right'||d<y+h*0.25);
 }
 const top=k==='gora', hinge=top?y:y+h, opposite=top?y+h:y;
 return a===x&&e===x+w&&c===x+w/2&&b===hinge&&f===hinge&&d===opposite;
};
try{
 const ctx=await b.newContext({viewport:{width:1470,height:950}}),p=await ctx.newPage(),error=[];
 p.on('pageerror',e=>error.push(e.message));p.setDefaultTimeout(7500);
 await p.addInitScript(proj=>{
   if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));
   localStorage.setItem('mp-tryb','szczegolowa');localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:false,fronty:true}));},fixture);
 await p.goto(app);
 const front=p.locator('[data-el="mak-przel"] [data-p="fronty"]');
 const cabs=p.locator('[data-el="mak-plotno"] [data-el="makieta-szafka"]');
 const check=(values,list,text)=>list.forEach((v,i)=>ok(text+': '+v,zgodny(values[i],v),values[i]));
 const list=['left','right','gora','dol'];
 await cabs.first().waitFor();
 const closed=await angles(cabs);
 check(closed.slice(2,4),list.slice(2),'Makieta szczegółowa — klapy zamknięte');
 await front.click();
 const open=await angles(cabs);
 check(open,list,'Makieta szczegółowa — fronty otwarte');
 ok('bez symbolu na szufladzie',open.length===5&&open[4]===null,open);
 await p.locator('button[data-tryb="prosta"]').click();
 check(await angles(cabs),list,'Makieta prosta — fronty otwarte');
 await p.locator('button[data-tryb="techniczny"]').click();
 const btn=n=>p.getByRole('button',{name:n,exact:true});
 await btn('Otw.').click();
 const techSvg=p.locator('svg:visible').filter({has:p.locator('rect[stroke-dasharray="12 9"]')}).first();
 const v=await angles(techSvg);
 check(v,['left'],'Techniczny — pojedyncza szafka');
 ok('brak błędów JS',error.length===0,error);
 await ctx.close();
 const rog=await b.newContext({viewport:{width:1470,height:950}}),pr=await rog.newPage();
 pr.setDefaultTimeout(7500);
 const plinth={on:true,height:100,mode:'under',setback:0};
 const cab=(name,W,runId,more={})=>({roomId:'p1',runId,cab:{name,W,H:720,D:600,plinth,
   levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}],...more}});
 await pr.addInitScript(proj=>{
   localStorage.setItem('szafki:projekt',JSON.stringify(proj));
   localStorage.setItem('mp-tryb','szczegolowa');localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:false,fronty:true}));},
 {name:'Symbol w narożniku',active:1,rooms:[{id:'p1',name:'Kuchnia'}],runs:[
   {id:'A',roomId:'p1',name:'A',worktop:false},{id:'B',roomId:'p1',name:'B',worktop:false,corner:{of:'A',at:'end',owner:'of',clear:0}}],
 items:[cab('A1',600,'A'),cab('Narożna',900,'A',{corner:{on:true,arm:500,doors:'wsporniki'},levels:[{h:null,cols:[{kind:'doors',doors:1,w:null,noDiv:true},{kind:'doors',doors:0,w:600}]}]}),cab('B1',700,'B')]});
 await pr.goto(app);
 await pr.locator('[data-el="mak-przel"] [data-p="fronty"]').click();
 const armKrawedz=el=>el.evaluateAll(paths=>paths.map(q=>{
   const strip=q.nextElementSibling, border=q.previousElementSibling;
   if(!strip?.matches('rect')||!border?.matches('rect[stroke-dasharray="12 9"]'))return false;
   const [x0,,xc,,x1]=q.getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number);
   const xl=+border.getAttribute('x'), xr=xl+(+border.getAttribute('width'));
   const left=Math.abs(+strip.getAttribute('x')-xl)<0.00001;
   return Math.abs(x0-(left?xl:xr))<0.00001&&Math.abs(x1-x0)<0.00001&&Math.abs(xc-(left?xr:xl))<0.00001;
 }));
 const ramie=await armKrawedz(pr.locator('svg[data-el="ciag-z-przodu"] path[data-el="symbol-otwierania"]:not([data-el="makieta-szafka"] *)'));
 ok('Makieta: podstawa symbolu przy fizycznym zawiasie ramienia L',ramie.length>0&&ramie.every(Boolean),ramie);
 await rog.close();
}finally{await b.close()}
console.log(checks+' OK, '+issues.length+' BLAD');
assert.deepEqual(issues,[]);
