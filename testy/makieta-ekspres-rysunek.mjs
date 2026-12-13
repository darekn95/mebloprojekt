import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw,b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL||'http://127.0.0.1:5299/standalone.html',base=process.env.QA_BASELINE==='1';
const cases=[
 {cfg:{typ:'ekspres',rozm:'24'},w:240,h:360,d:440},
 {cfg:{typ:'ekspres',rozm:'22',przesun:-55},w:220,h:350,d:420},
 {cfg:{typ:'ekspres',rozm:'24',w:280,h:330,d:390,przesun:30},w:280,h:330,d:390},
];
const fixture={name:'QA ekspres',active:0,rooms:[{id:'p',name:'Kuchnia QA'}],runs:[
 {id:'k',roomId:'p',name:'Kuchnia',wallW:4100,H:720,D:550,worktop:true,zabudowa:'kuchnia'}],
 items:[...cases.map(x=>x.cfg),{typ:'mikrofala',rozm:'20'}].map((e,i)=>({
 roomId:'p',runId:'k',cab:{name:'Szafka '+i,W:600,H:720,D:550,naBlacie:[e],legs:{on:true,height:100},
 levels:[{h:null,cols:[{kind:'doors',doors:2,shelfTargets:[null]}]}]}}))};
const numericAttrs=(loc,attr)=>loc.evaluate((q,aa)=>Object.fromEntries(aa.map(a=>[a,Number(q.getAttribute(a))])),attr);
async function run(mode){
 const p=await b.newPage({viewport:{width:1700,height:1100}});p.setDefaultTimeout(7500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(({fixture,mode})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(fixture));localStorage.setItem('mp-tryb',mode);localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:true,fronty:true}));},{fixture,mode});
 await p.goto(app);
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.map(({cab:c})=>c.naBlacie));
 const attrs=['x','y','width','height'], snapshot=[];
 for(const [i,c] of cases.entries()){
   const fr=p.locator(`[data-el=mak-plotno] :not([data-el=mak-zgory]) > [data-el=na-blacie][data-typ=ekspres][data-idx="${i}"]`).filter({has:p.locator(base?'text':'[data-el=ekspres-z-przodu]')}).first();
   const top=p.locator(`[data-el=mak-plotno] [data-el=mak-zgory] [data-el=na-blacie][data-idx="${i}"]`).first();
   await fr.waitFor();await top.waitFor();
   const fo=fr.locator(':scope > rect').first(),to=base?top:top.locator(':scope > rect').first();
   const f=await numericAttrs(fo,attrs), t=await numericAttrs(to,attrs);
   assert.deepEqual([f.width,f.height,t.width,t.height],[c.w,c.h,c.w,c.d]);
   snapshot.push([f,t]);
   if(!base){
     const fg=fr.locator('[data-el=ekspres-z-przodu]'), tg=top.locator('[data-el=ekspres-z-gory]');
     assert.deepEqual(await numericAttrs(fg,attrs),f);assert.deepEqual(await numericAttrs(tg,attrs),t);
     for(const el of ['ekspres-dysze','ekspres-filizanka','ekspres-tacka'])await fg.locator(`[data-el=${el}]`).waitFor();
     await tg.locator('[data-el=ekspres-tacka]').waitFor();
     assert.equal(await fg.getAttribute('pointer-events'),'none');assert.equal(await tg.getAttribute('pointer-events'),'none');
     if(i===2){
       const cup=fg.locator('[data-el=ekspres-filizanka]');
       await fo.scrollIntoViewIfNeeded();
       const bb=await cup.boundingBox(); assert.ok(bb.width>0 && bb.height>0);
       await p.mouse.click(bb.x+bb.width/2,bb.y+bb.height/2);
       const ed=p.locator('[data-el=makieta-karta-agd][data-rodz=nb]');await ed.waitFor();
       assert.match(await ed.textContent(),/Ekspres|ekspres/);
       assert.match(await ed.textContent(),/Szafka 2/);
     }
   }
 }
 const mw=p.locator('[data-el=mak-plotno] [data-el=na-blacie][data-typ=mikrofala][data-idx="3"]:not([data-el=mak-zgory] *)').first();
 if(base){
   assert.match(await mw.textContent(),/mikrofala/);assert.equal(await mw.locator('svg').count(),0);
 }else{
   const top=p.locator('[data-el=mak-zgory] [data-el=na-blacie][data-typ=mikrofala][data-idx="3"]');
   const front=mw.locator('[data-el=mikrofala-z-przod]');
   const sprawdz=async(host, detail, dims, elements)=>{
     await detail.waitFor();
     const hit=host.locator(':scope > rect').first();
     const f=await numericAttrs(hit,attrs);
     assert.deepEqual([f.width,f.height],dims);
     assert.deepEqual(await numericAttrs(detail,attrs),f);
     assert.equal(await detail.getAttribute('pointer-events'),'none');
     for(const el of elements)await detail.locator(`[data-el=${el}]`).waitFor({state:"attached"});
   };
   await sprawdz(mw,front,[440,258],['mikrofala-szyba','mikrofala-uchwyt','mikrofala-panel']);
   await sprawdz(top,top.locator('[data-el=mikrofala-z-gory]'),[440,340],['mikrofala-wentylacja']);
   if(process.env.QA_ZRZUT && mode==='szczegolowa') await front.screenshot({path:process.env.QA_ZRZUT,scale:'css'});
   await mw.scrollIntoViewIfNeeded();
   const bb=await front.locator('[data-el=mikrofala-szyba]').boundingBox();
   await p.mouse.click(bb.x+bb.width/2,bb.y+bb.height/2);
   const ed=p.locator('[data-el=makieta-karta-agd][data-rodz=nb]');
   await ed.waitFor();assert.match(await ed.textContent(),/Mikrofala/);assert.match(await ed.textContent(),/Szafka 3/);
   async function drop(el,v){
     const root=p.locator(`[data-el=${el}]`);
     await root.locator('button').first().click();await root.locator(`[role=option][data-v="${v}"]`).click();
   }
   await drop('mak-szafka',3);
   await drop('mak-ciag','szafka');
   for(const [view,det,dims] of [['przod','przod',[440,258]],['gora','gory',[440,340]],['bok','boku',[340,258]]]){
     await drop('mak-widoki',view);
     const single=p.locator(`[data-el=mak-plotno] [data-el=agd-jednej-szafki][data-widok=${view}] [data-typ=mikrofala]`);
     await sprawdz(single,single.locator(`[data-el=mikrofala-z-${det}]`),dims,det==='przod'?['mikrofala-szyba']:['mikrofala-wentylacja']);
   }
   console.log('OK: mikrofala na blacie ma nowy przód, górę i bok, bez zmian obrysu i kliknięć');
 }
 assert.deepEqual((await read()).slice(0,3),cases.map(c=>[c.cfg]));
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({mode,snapshot}));await p.close();
}
try{for(const mode of ['szczegolowa','prosta'])await run(mode)}finally{await b.close()}
