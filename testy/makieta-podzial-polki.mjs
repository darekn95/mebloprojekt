import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw, b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const isBase=process.env.QA_BASELINE==='1';
const fixture=legs=>({name:'QA',active:0,rooms:[{id:'p1',name:'Kuchnia QA'}],runs:[{id:'c1',name:'Ściana 1',roomId:'p1',wallW:3000,gap:0,H:720,D:560,worktop:true,zabudowa:'kuchnia'}],items:[{roomId:'p1',runId:'c1',cab:{name:'Słupek QA',W:800,H:2000,D:560,slupek:true,legs:{on:true,height:legs},back:'hdf',levels:[{h:220,cols:[{kind:'drawers',drawers:[{}]}]},{h:null,cols:[{kind:'doors',doors:2,w:null,shelfTargets:Array(6).fill(null)}]}]}}]});
async function one(legs){
 const p=await b.newPage({viewport:{width:1600,height:1200}});p.setDefaultTimeout(7500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},fixture(legs));
 await p.goto(url,{waitUntil:'networkidle'});
 await p.locator('[data-el=makieta] nav [data-zakl=drzwi]').click();
 const topCol=p.locator('[data-el=mak-kol][data-v="1-0"]'); if(await topCol.count()) await topCol.click();
 const buttons=p.locator('[data-el=mak-podziel]'), target=buttons.nth(1);
 await target.waitFor();
 const labels=await buttons.allTextContents();
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab);
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.frontMode === 'overlay');
 const before=await read();
 const mm=isBase?Number(labels[1]):Number(await target.getAttribute('data-wysokosc'));
 assert.equal(labels.length,5);
 assert.equal(mm,820);
 if(isBase) assert.deepEqual(labels,['529','820','1111','1402','1692']);
 else {
  assert.deepEqual(labels,['Półka 1 · 529 mm','Półka 2 · 820 mm','Półka 3 · 1111 mm','Półka 4 · 1402 mm','Półka 5 · 1692 mm']);
  assert.match(await p.locator('[data-el=mak-podziel-opis]').textContent(),/od spodu korpusu \(bez nóżek\)/);
  assert.match(await target.getAttribute('aria-label'), /Podziel na półce 2, spód 820 mm/);
  const marker=p.locator('[data-el=mak-podzial-marker]');
  await target.hover();
  await marker.waitFor();
  assert.equal(await marker.getAttribute('data-wysokosc'),'820');
  assert.match(await marker.textContent(),/Półka 2 · 820 mm/);
  assert.equal(Number(await marker.locator('line').first().getAttribute('y1')),2000-mm);
  await p.mouse.move(0,0);await marker.waitFor({state:'detached'});
  await buttons.first().focus();
  await p.keyboard.press('Tab');
  assert.equal(await p.evaluate(()=>document.activeElement?.dataset.v),'1');
  await marker.getByText('Półka 2 · 820 mm',{exact:true}).waitFor();
  assert.deepEqual(await read(),before);
  await target.blur(); await marker.waitFor({state:"detached"});
 }
 await target.click();
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[1].cols[0].podzial?.includes(1));
 const changed=await read();
 assert.deepEqual(changed.levels[0],before.levels[0]);
 assert.deepEqual(changed.levels[1].cols[0].shelfTargets,before.levels[1].cols[0].shelfTargets);
 assert.deepEqual(changed.levels[1].cols[0].podzial,[1]);
 await p.locator('[data-el=tryb] [data-tryb=techniczny]').click();
 await p.locator('[data-el=korner-otworz]').first().click();
 await p.locator('[data-el=korner-tekst]').first().click();
 const cuts=(await p.locator('[data-el=korner-csv]').first().inputValue()).trim().split(/\r?\n/).map(x=>x.split(';').slice(0,5));
 assert.ok(cuts.some(c=>c[4].includes('Półka')));
 const row={legs,mm,W:changed.W,H:changed.H,D:changed.D,bottom:changed.levels[0],top:changed.levels[1],cuts};
 assert.deepEqual(errors,[]);
 console.log('OK '+JSON.stringify(row));await p.close();
}
try{for(const n of [100,140])await one(n);}finally{await b.close()}
