import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw,b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL||'http://127.0.0.1:5301/standalone.html',base=process.env.QA_BASELINE==='1';
const fixture={name:'AGD jedna QA',active:0,rooms:[{id:'p',name:'Kuchnia'}],
 runs:[{id:'r',roomId:'p',name:'Kuchnia',wallW:4100,worktop:true,zabudowa:'kuchnia'},{id:'u',roomId:'p',name:'Górne',tier:'gorny',wall:'r',wallW:4100,mountY:1500,zabudowa:'kuchnia'},{id:'n',roomId:'p',name:'Bez blatu',wallW:1500,worktop:false,zabudowa:'kuchnia'}],
 items:[['Płyta i ekspres','r',{blatWyciecia:[{typ:'plyta',rozm:'30',przesun:83}],naBlacie:[{typ:'ekspres',w:220,d:420,h:350,przesun:-196}]}],
 ['Zlew obok','r',{blatWyciecia:[{typ:'zlew',rozm:'1'}]}],['Okapowa','u',{okap:{typ:'podszafkowy',rozm:'60'},D:300}],['Zlew bez blatu','n',{blatWyciecia:[{typ:'zlew',rozm:'1'}]}]]
 .map(([name,runId,more])=>({roomId:'p',runId,cab:{W:900,H:720,D:550,name,levels:[{h:null,cols:[{kind:'doors',doors:2,shelfTargets:[null]}]}],...more}}))};
const modeTest=async(mode)=>{
 const p=await b.newPage({viewport:{width:1600,height:1000}});p.setDefaultTimeout(7500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(({fixture,mode})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(fixture));localStorage.setItem('mp-tryb',mode);window.__audytBryl=[];localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:true,fronty:true}));},{fixture,mode});
 await p.goto(app);
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.map(({cab:c})=>({name:c.name,okap:c.okap,blatWyciecia:c.blatWyciecia,naBlacie:c.naBlacie})));
 const before=await read();
 const mak=mode!=='techniczny', plot=p.locator('[data-el=mak-plotno]');
 const sel=(kind)=>p.locator(`[data-el=${kind}] `);
 const drop=async(kind,v)=>{const a=sel(kind);await a.locator('button').first().click();await a.locator(`[role=option][data-v="${v}"]`).click()};
 const techViews={przod:'Zamk.',gora:'Z góry',bok:'Z boku',tyl:'Z tyłu','3d':'3D'};
 const switchView=async v=>{if(mak)await drop('mak-widoki',v);else await p.getByRole('button',{name:techViews[v],exact:true}).first().click()};
 const empty=async()=>{const drawing=p.locator('[data-el=makieta-wolnostojace]').first();await drawing.scrollIntoViewIfNeeded();
  const pos=await drawing.evaluate(e=>{const r=e.getBoundingClientRect();return {x:r.x+r.width*.02,y:r.y+r.height*.12};});
  const isEmpty=await p.evaluate(({x,y})=>!document.elementFromPoint(x,y).closest('[data-el=makieta-szafka]'),pos);
  assert.ok(isEmpty);
  await p.mouse.click(pos.x,pos.y);
 };
 const cabinet=async i=>{if(mak)await drop('mak-szafka',i);else await p.getByRole('button',{name:fixture.items[i].cab.name,exact:true}).first().click()};
 const scope=()=>mak?plot:p;
 const details=(view)=>scope().locator(`[data-el=agd-jednej-szafki][data-widok=${view}]`);
 if(mak)await drop('mak-ciag','szafka');
 if(base){assert.equal(await details('przod').count(),0);if(mak){await empty();assert.equal(await p.locator('[data-el=makieta-wolnostojace]').count(),0)}console.log('BASELINE brak AGD pojedynczej szafki: '+mode);await p.close();return;}
 for(const q of ['przod','gora','bok']){
   if(q!=='przod')await switchView(q);
   const v=details(q);
   await v.locator('[data-typ=plyta]').waitFor();await v.locator('[data-typ=ekspres]').waitFor();
   assert.equal(await v.locator('[data-typ=zlew], [data-typ=podszafkowy]').count(),0);
   if(q==='gora'){assert.ok(await v.locator('[data-el=pola-grzewcze]').count());}
 }
 if(!mak){
   await switchView('tyl');
   const r=details('tyl');
   await r.locator('[data-typ=plyta]').waitFor();await r.locator('[data-typ=ekspres]').waitFor();
   assert.equal(await r.locator('[data-typ=plyta] rect[y="0"]').count(),0,'plecy zasłaniają kasetę pod blatem');
   assert.equal(await r.locator('[data-typ=ekspres] [data-el=ekspres-z-przodu]').count(),0);
 }
 await switchView('3d');
 await p.waitForFunction(()=>window.__audytBryl.some(x=>x.tag==='plyta')&&window.__audytBryl.some(x=>x.tag==='na-blacie'));
 assert.ok(await p.evaluate(()=>{const q=window.__audytBryl.find(x=>x.tag==='na-blacie');return q.d.join(',')==='220,350,420'&&window.__audytBryl.some(x=>x.otwory?.length)}));
 await switchView('przod');
 if(mak){await empty();await details('przod').locator('[data-typ=ekspres]').waitFor();assert.match(await sel('mak-ciag').textContent(),/Tylko zaznaczona/);}
 await cabinet(1);
 for(const q of ['przod','gora','bok']){
   if(q!=='przod')await switchView(q);
   const v=details(q);await v.locator('[data-typ=zlew]').waitFor();
   assert.equal(await v.locator('[data-typ=plyta], [data-typ=ekspres]').count(),0);
 }
 await switchView('3d');await p.waitForFunction(()=>window.__audytBryl.some(x=>x.tag==='zlew-rant')&&!window.__audytBryl.some(x=>x.tag==='plyta'));
 await switchView('przod');await cabinet(2);
 if(mak)await plot.locator('[data-el="okap"]').last().waitFor();else await details('przod').locator('[data-typ=podszafkowy]').waitFor();
 await switchView('bok');await details('bok').locator('[data-typ=podszafkowy]').waitFor();
 await switchView('gora');await details('gora').locator('[data-typ=podszafkowy]').waitFor();
 await switchView('3d');await p.waitForFunction(()=>window.__audytBryl.some(x=>x.tag==='okap'));
 await switchView('gora');await cabinet(3);assert.equal(await details('gora').locator('[data-typ=zlew]').count(),0);
 if(mak){
  await cabinet(0);await switchView('przod');
  const toggle=p.getByText('Wyposażenie',{exact:true}).first();
  if(await toggle.isVisible()){await toggle.click();assert.equal(await details('przod').locator('[data-typ=plyta]').count(),0);}
  await drop('mak-szafka',-1);
  await p.locator('[data-el=makieta-wolnostojace]').first().waitFor({state:'detached'});
 }
 assert.deepEqual(await read(),before);
 assert.deepEqual(errors,[]);
 console.log('OK '+mode+' przód/góra/bok/3D, jedno urządzenie własne / bez cudzych, bez blatu, bez zmiany danych'+(mak?' i klik w tło':''));
 await p.close();
};
try{for(const m of ['szczegolowa','prosta','techniczny'])await modeTest(m)}finally{await b.close()}
