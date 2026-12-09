import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw, b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const isBase=process.env.QA_BASELINE==='1';
const fixture=split=>({name:'QA',active:0,rooms:[{id:'p1',name:'Kuchnia QA'}],runs:[{id:'c1',name:'Ściana 1',roomId:'p1',wallW:3000,gap:0,H:720,D:560,worktop:true,zabudowa:'kuchnia'}],items:[{roomId:'p1',runId:'c1',cab:{name:'Szafka QA',W:600,H:720,D:560,legs:{on:true,height:100},back:'hdf',levels:[{h:null,cols:[{kind:'doors',doors:1,w:null,shelfTargets:split?[null,null,null,null]:[null,null],...(split?{podzial:[1],segmenty:[{doors:1},{doors:2}]}:{})}]}]}}]});
async function one(split, path){
 const p=await b.newPage({viewport:{width:1600,height:1200}});p.setDefaultTimeout(7500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},fixture(split));
 await p.goto(url,{waitUntil:'networkidle'});
 await p.locator('[data-el=makieta] nav [data-zakl=drzwi]').click();
 if(split) await p.locator('[data-el=mak-kol][data-v="0-0s1"]').click();
 const cab=p.locator('[data-el=makieta-rysunek] [data-el=makieta-szafka][data-idx="0"]').last();
 const button=p.locator('[data-el=mak-front][data-v=blenda]'), tile=p.locator('[data-el=mak-klocek][data-v=blenda], [data-el=mak-klocek][data-id=blenda]').first();
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0]);
 const before=await read();
 if(isBase){assert.equal(await button.count(),0);assert.equal(await tile.count(),0);console.log('BASELINE missing '+JSON.stringify({split,path}));await p.close();return;}
 await button.waitFor(); assert.equal(await button.textContent(),'Blenda (stały front)'); await tile.waitFor();
 if(path==='drop') {
  await cab.scrollIntoViewIfNeeded();
  const pos=await cab.evaluate(q=>{const a=q.ownerSVGElement.createSVGPoint();a.x=240;a.y=140;const v=a.matrixTransform(q.getScreenCTM());return {x:v.x,y:v.y};});
  const dt=await p.evaluateHandle(()=>new DataTransfer());
  await tile.dispatchEvent('dragstart',{dataTransfer:dt});
  const target=(await p.evaluateHandle(({x,y})=>document.elementFromPoint(x,y),pos)).asElement();
  await target.dispatchEvent('dragover',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
  await target.dispatchEvent('drop',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
 } else if(path==='tile') { await tile.click(); await p.locator('[data-el=mak-wybrany-teraz]').click(); } else await button.click();
 await p.waitForFunction(split=>{const col=JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0];return (split?col.segmenty[1]:col).kind==='blenda';},split);
 const after=await read();
 if(split) {
  assert.deepEqual(after.segmenty[0],before.segmenty[0]);
  assert.deepEqual(after.podzial,[1]);
  assert.equal(after.shelfTargets.length,3);
  assert.equal(after.kind,'doors');
 } else assert.deepEqual(after.shelfTargets,before.shelfTargets);
 const drawn=p.locator('svg text').filter({hasText:/^blenda$/}).first();
 await drawn.waitFor();
 assert.equal(await drawn.locator('..').locator(':scope > line, :scope > polygon, :scope > rect[data-el]').count(),0);
 assert.equal(await button.getAttribute('aria-pressed'),'true');
 assert.equal(await p.locator('[data-el=mak-otw], [data-el=mak-zawias]').count(),0);
 if(path==='card'){
  await p.locator('[data-el=mak-front][data-v=otwarta]').click();
  await p.locator('svg text').filter({hasText:/^blenda$/}).first().waitFor({state:'detached'});
  await p.waitForFunction(split=>{const c=JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0];return (split?c.segmenty[1]:c).doors===0;},split);
  await p.locator('[data-el=mak-front][data-v=drzwi-1]').click();
  await p.locator('[data-el=mak-zawias]').first().waitFor();
  await button.click();
 }
 await p.locator('[data-el=tryb] [data-tryb=techniczny]').click();
 await p.locator('[data-el=korner-otworz]').first().click();
 await p.locator('[data-el=korner-tekst]').first().click();
 const cuts=(await p.locator('[data-el=korner-csv]').first().inputValue()).trim().split(/\r?\n/).map(x=>x.split(';').slice(0,5));
 assert.equal(cuts.filter(c=>c[4]?.includes('Blenda')).length,1);
 assert.equal(cuts.filter(c=>c[4]?.includes('Drzwi')).length,split?1:0);
 assert.deepEqual(errors,[]);
 console.log('OK '+JSON.stringify({split,path,fronts:cuts.filter(c=>/Blenda|Drzwi/.test(c[4]))}));await p.close();
}
try{for(const split of [false,true])for(const path of ['card','tile','drop'])await one(split,path);}finally{await b.close()}
