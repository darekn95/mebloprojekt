import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw,b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL || 'http://127.0.0.1:5241/mebloprojekt-app.html';
const base=process.env.QA_BASELINE==='1';
const fixture=({typ='plyta',od=54,active=1,stoj=false,naciete=false,szerokiTyl=false}={})=>{
 const levels=(vs)=>[{h:null,cols:[{kind:'doors',doors:2,shelfTargets:[],rails:vs}]}];
 const przednie={pos:'top',orient:stoj?'front':'shelf',depth:100,h:60,fromBack:false,atDepth:0,paraPodBlat:true,...(naciete?{podWyciecie:true}:{})};
 const tylne={pos:'top',orient:szerokiTyl?'shelf':'front',depth:szerokiTyl?100:60,h:60,fromBack:true,atDepth:0,paraPodBlat:true};
 const base={W:800,H:720,D:550,joints:{topL:'none',topR:'none',botL:'over',botR:'over'},frontMode:'overlay',legs:{on:true,height:100}};
 return {name:'Blat 600 QA',active,rooms:[{id:'p',name:'Kuchnia'}],runs:[
  {id:'r',roomId:'p',name:'Ściana 1',worktop:true,D:550,H:720,wallW:2400,zabudowa:'kuchnia'}
 ],items:[
  {roomId:'p',runId:'r',cab:{...base,name:'Sąsiadka',levels:levels([{...przednie,orient:'shelf',podWyciecie:false},tylne])}},
  {roomId:'p',runId:'r',cab:{...base,name:'Szafka z AGD',levels:levels([przednie,tylne]),
    blatWyciecia:[{typ,rozm:typ==='plyta'?'60':'1',odPrzodu:od}]}},
 ]};
};
async function setup(mode,config){
 const c=await b.newContext({viewport:{width:1520,height:1000}}),p=await c.newPage(),error=[];
 p.on('pageerror',e=>error.push(e.message));p.setDefaultTimeout(7500);
 await p.addInitScript(({f,mode})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(f));localStorage.setItem('mp-tryb',mode);localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:false,fronty:true}));},{f:fixture(config),mode});
 await p.goto(url);
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt'))?.items[0]?.cab.back==='hdf');
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
 const row=q=>p.locator('li').filter({hasText:q}).filter({visible:true});
 const usun=q=>row(q).getByRole('button',{name:'Usuń całe przednie wzmocnienie',exact:true});
 const wait=async n=>p.waitForFunction(n=>JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.levels[0].cols[0].rails.length===n,n);
 const close=async()=>{assert.deepEqual(error,[]);await c.close();};
 const modal=p.locator('[data-el=uwaga-usun-wzmocnienie]');
 const potwierdz=async(btn,v='Usuń wzmocnienie')=>{await btn.click();await modal.waitFor();assert.match(await modal.innerText(),/podparcie blatu/);await modal.getByRole('button',{name:v,exact:true}).click();await modal.waitFor({state:'hidden'});};
 return {p,read,row,usun,wait,modal,potwierdz,close};
}
const rails=(v,i)=>v.items[i].cab.levels[0].cols[0].rails;
const frontFlat=/nad leżącym wzmocnieniem przednim.*korpus płyty/;
try{
 let q=await setup('szczegolowa',{});
 const collision=q.row(frontFlat);
 await collision.first().waitFor();
 assert.match(await collision.first().innerText(),/pasek 24 mm/);
 if(base){assert.equal(await q.usun(frontFlat).count(),0);await q.close();console.log('  OK   poprzednia wersja wykazuje kolizję przy pasku 24 mm, ale nie pozwala zdjąć całego wzmocnienia');}
 else{
  const before=await q.read();const btn=q.usun(frontFlat);
  assert.equal(await btn.count(),1);
  /* exact: przycisk „✓ Oznacz jako przeczytane” ostrzezenia (plyta, Darek 2026-12-20) ma w nazwie caly tekst, a w nim „wycięcie we wzmocnieniu zostałby pasek” */
  assert.equal(await collision.getByRole('button',{name:'Wycięcie we wzmocnieniu',exact:true}).count(),0,'paska 24 mm nadal nie proponujemy podcinać');
  await q.potwierdz(btn,'Anuluj');assert.deepEqual(await q.read(),before);
  await q.potwierdz(btn);await q.wait(1);
  const po=await q.read();
  assert.ok(po.items[1].cab.blatWyciecia.length===1);
  assert.deepEqual(rails(po,1),[rails(before,1)[1]]);
  assert.deepEqual(rails(po,0),rails(before,0));assert.equal(await q.usun(frontFlat).count(),0);
  await q.p.keyboard.press('Control+z');await q.wait(2);
  assert.deepEqual(rails(await q.read(),1),rails(before,1));
  await q.close();console.log('  OK   płyta i pasek 24 mm: anulowanie, usunięcie tylko przodu, wycięcie w blacie i tył bez zmian, Ctrl+Z');
  
  q=await setup('techniczny',{typ:'zlew',active:0,od:72,szerokiTyl:true});
  const sink=/nad leżącym wzmocnieniem przednim.*komora zlewu/;
  await q.usun(sink).first().waitFor();
  assert.match(await q.row(sink).first().innerText(),/pasek 42 mm/);
  assert.ok(await q.row(sink).getByRole('button',{name:'Wycięcie we wzmocnieniu',exact:true}).isVisible());
  assert.equal(await q.p.getByRole('button',{name:'Usuń całe przednie wzmocnienie',exact:true}).filter({visible:true}).count(),1,'leżący tył nie dostaje przycisku usuwania');
  const rear=/nad leżącym wzmocnieniem tylnym.*komora zlewu/;
  await q.row(rear).first().waitFor();assert.equal(await q.usun(rear).count(),0);
  const st=await q.read();await q.potwierdz(q.usun(sink).first());await q.wait(1);
  let pr=await q.read();assert.deepEqual(rails(pr,0),rails(st,0));assert.equal(rails(pr,1)[0].fromBack,true);
  assert.deepEqual(pr.items[1].cab.blatWyciecia,st.items[1].cab.blatWyciecia);assert.equal(pr.active,0);
  await q.p.reload();await q.wait(1);assert.equal(rails(await q.read(),1)[0].fromBack,true);
  await q.close();console.log('  OK   zlew i pasek 42 mm: również wycięcie lub usunięcie, właściwa szafka z ostrzeżenia sąsiadki, tył osobno, zapis po F5');
  
  q=await setup('prosta',{typ:'zlew',od:36,stoj:true});
  const zap=/komora zlewu.*przednie stojące wzmocnienie/;
  await q.potwierdz(q.usun(zap).first());await q.wait(1);assert.equal(rails(await q.read(),1)[0].fromBack,true);
  await q.close();console.log('  OK   Makieta prosta: możliwość usunięcia także kolidującego stojącego przodu zlewu');

  q=await setup('techniczny',{typ:'plyta',naciete:true});
  const zaWasko=/wzmocnienie .*z wycięciem.*zostaje pasek 24 mm/;
  await q.potwierdz(q.usun(zaWasko).first());await q.wait(1);
  assert.equal(rails(await q.read(),1)[0].fromBack,true);
  await q.p.locator('[data-el=korner-otworz]').first().click();
  await q.p.locator('[data-el=korner-tekst]').first().click();
  const csv=(await q.p.locator('[data-el=korner-csv]').first().inputValue());
  assert.ok(!csv.includes('Wzmocnienie poziome'),csv);
  await q.close();console.log('  OK   zbyt wąski pasek po istniejącym podcięciu: usunięcie z Uwag i brak formatki usuniętego wzmocnienia');
 }
} finally {await b.close();}
