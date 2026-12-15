import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw,b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL || 'http://127.0.0.1:5234/mebloprojekt-app.html';
const fixture=(active=0)=>{
 const cab=(name,W,H,D,x={})=>({name,W,H,D,levels:[{h:null,cols:[{kind:'doors',doors:1,shelfTargets:[null]}]}],...x});
 const row=(runId,cab)=>({roomId:'p1',runId,cab});
 return {name:'Montaż AGD QA',active,rooms:[{id:'p1',name:'Kuchnia'}],runs:[
  {id:'D',name:'Dół',roomId:'p1',zabudowa:'kuchnia',wallW:4100,worktop:true,D:550,H:720},
  {id:'G',name:'Góra',roomId:'p1',wall:'D',tier:'gorny',wallW:4100,D:300,H:720,clearance:700}],
  items:[row('D',cab('Dolna pod blatem',800,720,550,{legs:{on:true,height:100}})),
   row('D',cab('Słupek wyposażenia',600,2100,550,{slupek:true})),
   row('G',cab('Górna na okap',600,720,300)),
   row('G',cab('Górna obok',600,720,300))]};
};
async function setup(mode,active=0,mobile=false){
 const c=await b.newContext({viewport:mobile?{width:412,height:860}:{width:1540,height:1100},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
 const p=await c.newPage(),error=[];p.setDefaultTimeout(7500);p.on('pageerror',e=>error.push(e.message));
 await p.addInitScript(({f,mode})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(f));localStorage.setItem('mp-tryb',mode);localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:false,fronty:true}));},{f:fixture(active),mode});
 await p.goto(url);
 // Fragment artefaktu w normalnym użyciu dziedziczy viewport po stronie osadzającej.
 if (mobile) await p.evaluate(()=>{if(!document.querySelector('meta[name=viewport]')){const m=document.createElement('meta');m.name='viewport';m.content='width=device-width, initial-scale=1';document.head.prepend(m);}});
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt'))?.items[0]?.cab.back==='hdf');
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
 const agd=p.locator('[data-dodaj=agd]');
 const button=id=>p.locator(`[data-el=mak-agd][data-id="${id}"]`);
 const modal=p.locator('[data-el=mak-agd-montaz]');
 const paste=p.locator('[data-el=mak-wybrany-teraz]');
 const openPanel=async()=>{if(!(await agd.isVisible()))await p.locator('[data-el=makieta] nav [data-zakl=dodaj]').click();if(await agd.getAttribute('aria-expanded')!=='true')await agd.click();};
 const open=async id=>{await openPanel();await button(id).click();await modal.waitFor();};
 const choose=async v=>{await modal.locator(`[data-v="${v}"]`).click();await modal.waitFor({state:'hidden'});};
 const place=async()=>paste.click();
 const run=async(id,v)=>{await open(id);await choose(v);await place();};
 const opt=()=>modal.locator('[data-el=mak-agd-montaz-v]').evaluateAll(x=>x.map(e=>e.dataset.v));
 const wait=async where=>p.waitForFunction(where);
 const close=async()=>{assert.deepEqual(error,[]);await c.close();};
 return {p,read,openPanel,button,modal,paste,open,choose,place,run,opt,wait,close};
}
const col=(it,k)=>it.cab.levels.flatMap(l=>l.cols).filter(c=>c.sprzet?.typ===k);
const cab=(v,n)=>v.items.find(i=>i.cab.name===n).cab;
for(const mode of ['szczegolowa','prosta']){
 try{
  let q=await setup(mode);
  const old=await q.read();await q.open('ekspres');assert.deepEqual(await q.opt(),['blat','zab']);assert.deepEqual(await q.read(),old);
  await q.p.keyboard.press('Escape');await q.modal.waitFor({state:'hidden'});assert.deepEqual(await q.read(),old);
  assert.equal(await q.button('ekspres').evaluate(e=>e===document.activeElement),true);
  await q.run('ekspres','blat');
  await q.wait(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.naBlacie?.length===1);
  assert.deepEqual(cab(await q.read(),'Dolna pod blatem').naBlacie.map(x=>x.typ),['ekspres']);
  assert.equal(col((await q.read()).items[0],'ekspres').length,0);
  await q.close();console.log('  OK   '+mode+' ekspres na blacie, wybór nie dodaje sprzętu, Esc przywraca fokus');

  q=await setup(mode,1);
  await q.open('mikrofala');assert.deepEqual(await q.opt(),['blat','zab']);
  await q.choose('blat');assert.equal(await q.paste.count(),0,'wysoki słupek nie jest blatem');
  await q.p.locator('[data-el=mak-wybrany-anuluj]').click();
  await q.run('mikrofala','zab');
  await q.wait(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.levels.some(x=>x.cols.some(c=>c.sprzet?.typ==='mikrofala')));
  assert.equal(col((await q.read()).items[1],'mikrofala').length,1);assert.equal(cab(await q.read(),'Dolna pod blatem').naBlacie?.length||0,0);
  await q.run('ekspres','zab');
  await q.wait(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.levels.some(x=>x.cols.some(c=>c.sprzet?.typ==='ekspres')));
  assert.equal(col((await q.read()).items[1],'mikrofala').length,1);
  await q.close();console.log('  OK   '+mode+' zabudowa mikrofalówki i ekspresu obok siebie, bez podmiany sprzętu');

  q=await setup(mode,0);
  // lodowka do zabudowy — osobna zabudowa lodowki w ciagu, nie w slupku (uzytkownik 2026-12-15)
  await q.open('lodowkaM');assert.deepEqual(await q.opt(),['zabudowa','szafka','podblat','wolna','rowno']);
  await q.choose('zabudowa');assert.equal(await q.paste.count(),1,'zabudowa lodówki staje w ciągu (także przy niskiej szafce)');
  await q.p.locator('[data-el=mak-wybrany-anuluj]').click();
  await q.run('lodowkaM','podblat');
  await q.wait(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.some(i=>i.cab.sprzetCiagu?.typ==='lodowkaP'));
  await q.run('lodowkaM','wolna');
  await q.wait(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.some(i=>i.cab.sprzetCiagu?.typ==='lodowka'));
  await q.run('zmywarka','wolna');
  await q.wait(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.some(i=>i.cab.sprzetCiagu?.typ==='zmywarkaW'));
  await q.run('zmywarka','zab');
  await q.wait(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.some(i=>i.cab.sprzetCiagu?.typ==='zmywarka'));
  await q.run('lodowkaM','szafka');
  await q.wait(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.some(i=>i.cab.levels.some(x=>x.cols.some(c=>c.sprzet?.typ==='lodowka'&&c.sprzet.montaz==='brak'))));
  await q.run('lodowkaM','rowno');
  await q.wait(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.some(i=>i.cab.sprzetCiagu?.typ==='lodowka'&&i.cab.sprzetCiagu.rowno));
  assert.equal((await q.read()).items.length,10);
  await q.close();console.log('  OK   '+mode+' typy lodówki i zmywarki nie zależą od domyślnego zgadywania');

  q=await setup(mode,2);
  await q.open('okap');assert.deepEqual(await q.opt(),['podszafkowy','teleskopowy','wklad','kominowy']);
  await q.choose('wklad');await q.place();
  await q.wait(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[2].cab.okap?.typ==='wklad');
  await q.run('okap','kominowy');
  await q.wait(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.some(i=>i.cab.sprzetCiagu?.typ==='okapK'));
  const v=await q.read();
  assert.equal(v.items.length,5,'kominowy dodany osobno bez usunięcia szafki');
  assert.equal(cab(v,'Górna na okap').okap.typ,'wklad');
  assert.equal(v.items.find(i=>i.cab.sprzetCiagu?.typ==='okapK').runId,'G');
  await q.close();console.log('  OK   '+mode+' wkład i osobny kominowy nie usuwają szafki');
 }catch(e){await b.close();throw e;}
}
try{
 let q=await setup('szczegolowa',2);
 await q.openPanel();
 // Drag generic hood onto an existing upper cabinet: drop alone does not add it.
 const dst=q.p.locator('[data-el=mak-plotno] svg[data-el=ciag-z-przodu] [data-el=makieta-szafka][data-idx="2"]').first();
 await dst.scrollIntoViewIfNeeded();
 const point=await dst.evaluate(el=>{const s=el.ownerSVGElement.createSVGPoint();s.x=300;s.y=350;const d=s.matrixTransform(el.getScreenCTM());return {x:d.x,y:d.y};});
 const dt=await q.p.evaluateHandle(()=>new DataTransfer());await q.button('okap').dispatchEvent('dragstart',{dataTransfer:dt});
 const target=(await q.p.evaluateHandle(({x,y})=>document.elementFromPoint(x,y),point)).asElement();
 await target.dispatchEvent('dragover',{dataTransfer:dt,clientX:point.x,clientY:point.y});
 await target.dispatchEvent('drop',{dataTransfer:dt,clientX:point.x,clientY:point.y});
 await q.modal.waitFor();assert.equal(cab(await q.read(),'Górna na okap').okap??null,null);
 await q.choose('podszafkowy');await q.wait(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[2].cab.okap?.typ==='podszafkowy');
 await q.close();console.log('  OK   przeciągnięcie przed potwierdzeniem nie dodaje okapu, wybrany typ trafia we wskazaną szafkę');

 q=await setup('szczegolowa',1);
 await q.run('lodowkaM','zabudowa');
 await q.wait(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.some(i=>i.cab.zabudowaLodowki));
 {const s=await q.read();assert.equal(s.items.length,5);assert.equal(s.items[1].cab.levels.some(x=>x.cols.some(c=>c.sprzet?.typ==='lodowka')),false,'słupek bez lodówki');}
 await q.close();
 console.log('  OK   lodówka do zabudowy — osobna zabudowa lodówki w ciągu, słupek bez lodówki (2026-12-15)');

 q=await setup('prosta',0,true);
 await q.open('ekspres');
 const panel=await q.modal.boundingBox(); assert.ok(panel && panel.x>=-0.1 && panel.x+panel.width<=412.1 && panel.y>=-0.1&&panel.y+panel.height<=860.1,JSON.stringify(panel));
 await q.choose('blat');await q.place();await q.wait(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.naBlacie?.length===1);
 await q.close();console.log('  OK   mobilne 412 px: wybór mieści się na ekranie i można dodać urządzenie');
} finally {await b.close();}
