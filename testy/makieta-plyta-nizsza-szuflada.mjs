import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw,b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL || 'http://127.0.0.1:5251/mebloprojekt-app.html';
const base=process.env.QA_BASELINE==='1';
function fixture({system='dxs',typ='plyta',od=50,body,one=false,active=1,gornyBok}={}){
 const cab=(name,typSchowka)=>({name,W:600,H:720,D:550,frontMode:'overlay',
  joints:{topL:'none',topR:'none',botL:'over',botR:'over'},legs:{on:true,height:100},
  levels:[{h:null,cols:[typSchowka==='drawers'?{kind:typSchowka,w:null,
   drawers:Array.from({length:one?1:3},(_,i)=>({system,h:i===2 && gornyBok!==undefined?gornyBok:'auto',front:null,handle:true})),shelfTargets:[],rails:[]}:
   {kind:'doors',doors:2,shelfTargets:[null],rails:[]}]}]});
 return {name:'Płyta nad szufladą QA',active,rooms:[{id:'p',name:'Kuchnia'}],runs:[
  {id:'r',roomId:'p',name:'Ściana 1',worktop:true,D:550,H:720,wallW:2400,zabudowa:'kuchnia'}
 ],items:[
  {roomId:'p',runId:'r',cab:cab('Szafka obok','doors')},
  {roomId:'p',runId:'r',cab:{...cab('Trzy szuflady','drawers'),
    blatWyciecia:[{typ,rozm:typ==='zlew'?'1':'60',odPrzodu:od,...(body===undefined?{}:{podBlatem:body})}]}}]};
}
async function setup(mode,config={}){
 const c=await b.newContext({viewport:{width:1540,height:1100}}),p=await c.newPage(),error=[];
 p.on('pageerror',e=>error.push(e.message));p.setDefaultTimeout(7500);
 await p.addInitScript(({f,mode})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(f));localStorage.setItem('mp-tryb',mode);localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:false,fronty:true}));},{f:fixture(config),mode});
 await p.goto(url);
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt'))?.items[0]?.cab.back==='hdf');
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
 const uwaga=p.locator('li').filter({hasText:/i wchodzi w szufladę/}).filter({visible:true});
 const btn=uwaga.getByRole('button',{name:/Obniż skrzynkę: bok/}).first();
 const click=async()=>{const text=await btn.innerText(),h=Number(text.match(/(\d+) mm/)[1]);await btn.click();await uwaga.first().waitFor({state:'hidden'});await p.waitForFunction(h=>JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.levels[0].cols[0].drawers.some(q=>q.h===h),h);return text};
 const close=async()=>{assert.deepEqual(error,[]);await c.close();};
 return {p,read,uwaga,btn,click,close};
}
const sz=v=>v.items[1].cab.levels[0].cols[0].drawers;
try{
 let q=await setup('szczegolowa');
 await q.uwaga.first().waitFor();
 const opis=await q.uwaga.first().innerText();
 assert.match(opis,/13 mm pod blat.*wchodzi w szufladę 3/);
 if(base){assert.equal(await q.btn.count(),0);await q.close();console.log('  OK   poprzedni build wykrywa kolizję górnej szuflady z płytą, ale nie ma przycisku');}
 else{
  const przed=await q.read();const t=await q.click();assert.match(t,/^Obniż skrzynkę: bok \d+ mm/);
  const po=await q.read();
  assert.equal(+t.match(/(\d+) mm/)[1],sz(po)[2].h);
  assert.deepEqual(sz(przed).slice(0,2),sz(po).slice(0,2));
  assert.deepEqual(sz(przed).map(s=>s.front),sz(po).map(s=>s.front));
  assert.deepEqual(po.items[1].cab.blatWyciecia,przed.items[1].cab.blatWyciecia);
  assert.deepEqual(po.items[0],przed.items[0]);
  await q.p.keyboard.press('Control+z');await q.uwaga.first().waitFor();await q.p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.levels[0].cols[0].drawers[2].h==='auto');
  assert.equal(sz(await q.read())[2].h,'auto');
  await q.close();console.log('  OK   płyta 51 mm i blat 38 mm: przycisk usuwa kolizję tylko górnej skrzynki, fronty i płyta bez zmian, Ctrl+Z');
  
  q=await setup('techniczny',{system:'vbox',body:95,active:0});
  await q.uwaga.first().waitFor();
  const st=await q.read();await q.click();const got=await q.read();
  assert.equal(got.active,0);assert.deepEqual(st.items[0],got.items[0]);
  assert.equal(typeof sz(got)[2].h,'number');
  assert.equal(sz(got)[2].system,'vbox');
  await q.p.reload();assert.equal((await q.read()).items[1].cab.levels[0].cols[0].drawers[2].h,sz(got)[2].h);
  assert.equal(await q.uwaga.count(),0);
  await q.close();console.log('  OK   techniczny i V-BOX: wybrany katalogowy bok właściwej szafki, zapis po F5');
  
  q=await setup('prosta',{typ:'zlew',body:70});
  await q.uwaga.first().waitFor();await q.click();await q.close();console.log('  OK   makieta prosta: działa również analogiczna kolizja ze zlewem');
  
  q=await setup('szczegolowa',{system:'vbox',body:248});
  await q.uwaga.first().waitFor();
  assert.equal(await q.btn.count(),0);assert.match(await q.uwaga.first().innerText(),/Brak niższego pasującego boku/);
  await q.close();console.log('  OK   brak pasującego boku: komunikat bez nieprawidłowego przycisku');
  
  q=await setup('szczegolowa',{system:'vbox',gornyBok:178});
  await q.p.locator('[data-el=makieta-uwagi]').first().waitFor();
  assert.equal(await q.uwaga.count(),0,'bok 178 mm nie koliduje');
  assert.equal(await q.p.getByRole('button',{name:'Zmień bok szuflady na 210 mm',exact:true}).filter({visible:true}).count(),0);
  await q.close();console.log('  OK   nie wraca błędna podpowiedź: pod płytą 178 mm nie proponuje zamiany na 210 mm');
  
  q=await setup('szczegolowa',{system:'vbox',gornyBok:178,body:38});
  const wyzszy=q.p.getByRole('button',{name:'Zmień bok szuflady na 210 mm',exact:true}).filter({visible:true});
  await wyzszy.first().waitFor();assert.equal(await q.uwaga.count(),0);
  await wyzszy.first().click();
  await q.p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.levels[0].cols[0].drawers[2].h===210);
  await q.close();console.log('  OK   bez kolizji z AGD podpowiedź 210 mm nie znika');
  
  q=await setup('szczegolowa',{body:38});
  assert.equal(await q.uwaga.count(),0);
  assert.equal(await q.btn.count(),0);
  await q.close();console.log('  OK   sprzęt nie schodzi pod blat: brak fałszywej kolizji');
 }
} finally {await b.close();}
