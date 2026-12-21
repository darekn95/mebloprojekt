import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const url=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const fixtures=(rev,control)=>{
const c=(name,on)=>({roomId:'p1',runId:'R',cab:{name,W:600,H:720,D:560,naBlacie:on?[{typ:'mikrofala',rozm:'20'}]:[],blatWyciecia:on?[{typ:'zlew',w:470,d:410,podBlatem:150}]:[],legs:{on:true,height:100},plinth:{on,height:100,mode:'under',setback:40},levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}});
const items=[c('Brak cokołu',false),c('Jest cokół',!control)];
return {name:'Cokół miejscowy',active:0,rooms:[{id:'p1',name:'Kuchnia'}],runs:[{id:'R',roomId:'p1',name:'Ciąg QA',wallW:4000,ceiling:2600,worktop:true}],items:rev?items.reverse():items};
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
 const appliance=side.locator('[data-el=agd-z-boku][data-typ=mikrofala] rect').first();
 await appliance.waitFor();
 const sink=side.locator('[data-el=agd-z-boku][data-typ=zlew] path').first();
 await sink.waitFor();
 const probe=async loc=>await loc.evaluate(r=>{const svg=r.ownerSVGElement,b=svg.viewBox.baseVal,y=r.getBBox().y,h=r.getBBox().height,stroke=+r.getAttribute('stroke-width')||0;return {viewBox:[b.x,b.y,b.width,b.height],shape:[y,h],clipped:b.y-y+stroke/2};});
 const m=await probe(appliance),f=await probe(sink);
 if(process.env.SCREENSHOT_PREFIX)await side.screenshot({path:process.env.SCREENSHOT_PREFIX+'-'+mode+'.png'});
 console.log(JSON.stringify({mode,microwave:m,faucet:f,errors}));await p.close();
 assert(m.clipped<=0&&f.clipped<=0,'Widok mieści całą mikrofalę i baterię');
 assert.deepEqual(errors,[]);
}
const mody=['prosta','szczegolowa','techniczny'], proby=mody.map(m=>()=>audit(m,false));
const jedna=async probe=>{try{await probe();}catch(e){console.error(e.message);process.exitCode=1;}};
try {
 // Powtórka bez spiętrzenia wielu widoków w jednej przeglądarce przy pełnej regresji.
 if(process.env.PW_WOLNO){for(const probe of proby)await jedna(probe);}
 else await Promise.all(proby.map(jedna));
} finally {await browser.close();}

if (!process.exitCode) console.log('  OK   rys-bok-agd we wszystkich trzech trybach');
