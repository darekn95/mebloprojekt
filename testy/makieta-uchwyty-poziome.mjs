import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw, b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture=split=>({name:'Test uchwytów',active:0,rooms:[{id:'p1',name:'Kuchnia'}],runs:[{id:'D',name:'Dolne',roomId:'p1',wallW:2600}],
items:[{roomId:'p1',runId:'D',cab:{name:'800 z uchwytami',W:800,H:720,D:560,legs:{on:true,height:100},
levels:[{h:null,cols:[{kind:'doors',doors:2,shelfTargets:[null,null],...(split?{podzial:[0],segmenty:[{doors:1,hinge:'left'},{doors:2}]}:{})}]}]}}]});
let fail=0;
const ok=(n,pass,details)=>{if(!pass)fail++; console.log((pass?'  OK   ':'  BLAD ')+n+(pass?'':' '+JSON.stringify(details)));};
async function setup(mode,split){
 const c=await b.newContext({viewport:{width:1540,height:1100}}),p=await c.newPage(),error=[];
 p.on('pageerror',e=>error.push(e.message));p.setDefaultTimeout(7500);
 await p.addInitScript(({data,mode})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(data));localStorage.setItem('mp-tryb',mode);localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:false,fronty:true}));},{data:fixture(split),mode});
 await p.goto(url);
 await p.locator('[data-zakl="drzwi"]').click();
 if(split) await p.locator('[data-el="mak-kol"][data-v="0-0s0"]').click();
 const k=v=>p.locator(`[data-el="mak-uchwyt-kierunek"][data-v="${v}"]`);
 const svg=p.locator('[data-el="mak-plotno"] svg[data-el="ciag-z-przodu"]');
 const uchw=v=>svg.locator(`[data-el="uchwyt-${v}"]`);
 const y=async v=>+await uchw(v).first().getAttribute('y');
 const raw=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0]);
 return {c,p,error,k,svg,uchw,y,raw};
}
try{
 for(const [mode,split] of [['szczegolowa',false],['szczegolowa',true],['prosta',false]]){
   const {c,p,error,k,svg,uchw,y,raw}=await setup(mode,split);const n=mode+' / '+(split?'poziom':'kolumna');
   const options=await k('gora').isVisible() && await k('dol').isVisible();
   ok(n+' — dostępne uchwyty poziome u góry i na dole',options);
   if(!options){await c.close(); continue;}
   const bok=await uchw('bok').count();
   ok(n+' — pionowe są stanem początkowym',bok===(split?3:2) && await k('bok').getAttribute('aria-pressed')==='true',bok);
   await k('gora').click();await uchw('gora').first().waitFor();
   const top=await y('gora');
   ok(n+' — góra: uchwyt ma poziomy obrys',await uchw('gora').count()===(split?1:2)&& +(await uchw('gora').first().getAttribute('width'))>+(await uchw('gora').first().getAttribute('height')));
   await k('dol').click();await uchw('dol').first().waitFor();
   ok(n+' — dół: ten sam poziomy uchwyt przy dolnej krawędzi',await y('dol')>top+(split?100:350)&&await uchw('dol').count()===(split?1:2));
   await p.waitForFunction(seg=>{const col=JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0];return (seg?col.segmenty[0]:col).handlePos?.[0]==='dol';},split);
   const v=await raw();
   if(split)ok(n+' — drugi poziom zachowuje dwa pionowe uchwyty',await uchw('bok').count()===2 && !v.segmenty?.[1]?.handlePos&&v.podzial[0]===0);
   else ok(n+' — oba skrzydła zapisują ustawienie',v.handlePos?.every(x=>x==='dol')&&v.handlePos.length===2);
   await p.locator('[data-el=mak-otw][data-v=tipon]').click();
   ok(n+' — po przejściu na tip-on nie ma uchwytu ani jego opcji',!(await k('dol').isVisible())&&await uchw('dol').count()===0);
   await p.locator('[data-el=mak-otw][data-v=uchwyt]').click();
   ok(n+' — ponowne włączenie uchwytu zachowuje poziomy dół',await uchw('dol').count()===(split?1:2));
   if(!split&&mode==='szczegolowa'){
      await p.locator('button[data-tryb="techniczny"]').click();
      ok(n+' — znacznik klamki od dołu działa także w Technicznym',await p.locator('#rysunek [data-el="uchwyt-dol"]').count()===2);
   }
   ok(n+' — bez błędów JS',error.length===0,error);
   await c.close();
 }
}finally{await b.close()}
assert.equal(fail,0);
