import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const url=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const fixtures=(rev,control)=>{
const c=(name,on)=>({roomId:'p1',runId:'R',cab:{name,W:600,H:720,D:560,legs:{on:true,height:100},plinth:{on,height:100,mode:'under',setback:40},levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}});
const items=[c('Brak cokołu',false),c('Jest cokół',!control)];
return {name:'Cokół miejscowy',active:0,rooms:[{id:'p1',name:'Kuchnia'}],runs:[{id:'R',roomId:'p1',name:'Ciąg QA',wallW:4000,ceiling:2600,worktop:false}],items:rev?items.reverse():items};
};
async function audit(mode,rev,control=false) {
 const p=await browser.newPage({viewport:{width:1600,height:1200}});p.setDefaultTimeout(process.env.PW_WOLNO ? 15000 : 5000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(({fixture,mode})=>{localStorage.setItem('szafki:projekt',JSON.stringify(fixture));localStorage.setItem('mp-tryb',mode);},{fixture:fixtures(rev,control),mode});
 await p.goto(url);
 if(mode==='techniczny'){
   await p.getByRole('button',{name:'Ciąg',exact:true}).last().click();
   await p.getByRole('button',{name:'Z boku',exact:true}).last().click();
 }else{
   const t=p.locator('[data-el=mak-widoki]');await t.locator('button').first().click();await t.locator('button[data-v=bok]').click();
 }
 const side=p.locator('[data-el=ciag-z-boku]'); await side.waitFor();
 const read=()=>side.locator('[data-el=profil-szafki]').evaluateAll(gs=>gs.map(g=>({names:g.getAttribute('data-nazwy'),rect:[...g.children].filter(e=>e.localName==='rect').map(r=>['x','y','width','height'].map(k=>+r.getAttribute(k)))})));
 const before=await read();
 console.log(JSON.stringify({mode,rev,control,before,errors}));await p.close();
 const plate=([,y,w,h])=>y===720&&w===18&&h===100;
 if(control){assert.equal(before.length,1);assert(!before[0].rect.some(plate));}
 else{assert.equal(before.length,2);
 assert(before.find(q=>q.names==='Jest cokół')?.rect.some(plate),'Jedynie szafka z cokołem ma płytę 18 × 100');
 assert(!before.find(q=>q.names==='Brak cokołu')?.rect.some(plate));}
 assert.deepEqual(errors,[]);
}
const mody=['prosta','szczegolowa','techniczny'], proby=mody.flatMap(m=>[()=>audit(m,false),()=>audit(m,true),()=>audit(m,false,true)]);
const jedna=async probe=>{try{await probe();}catch(e){console.error(e.message);process.exitCode=1;}};
try {
 // Powtórka bez spiętrzenia wielu widoków w jednej przeglądarce przy pełnej regresji.
 if(process.env.PW_WOLNO){for(const probe of proby)await jedna(probe);}
 else await Promise.all(proby.map(jedna));
} finally {await browser.close();}

if (!process.exitCode) console.log('  OK   rys-bok-cokol we wszystkich trzech trybach');
