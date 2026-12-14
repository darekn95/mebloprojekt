/* MK65-08: w Makiecie szczegółowej klocki 1–4 trafiają do wskazanego
   światła między istniejącymi półkami, a nie do całej kolumny. */
import pw from './pw.mjs';
import assert from 'node:assert/strict';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={name:'QA szuflady w świetle',active:0,rooms:[{id:'p1',name:'Pokój'}],runs:[{id:'R',name:'Ściana 1',roomId:'p1',wallW:3000,gap:0,worktop:false,zabudowa:'szafa'}],
 items:[{roomId:'p1',runId:'R',cab:{name:'Słupek z trzema półkami',frontMode:'overlay',W:850,H:2600,D:560,slupek:true,back:'hdf',legs:{on:false},plinth:{on:false},
 levels:[{h:null,cols:[{kind:'doors',doors:2,shelfTargets:[920,300,450,null],drazki:[3]}]}]}}]};
const data=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels);
let failures=0;
try{
 for(const [n,k,route] of process.env.REPRO ? [[1,0,'drag']] : [[1,0,'drag'],[2,0,'drag'],[3,0,'drag'],[4,0,'drag'],[1,1,'drag'],[1,1,'click'],[4,1,'drag'],[1,3,'drag']]){
 const c=await b.newContext({viewport:{width:1600,height:1200}}), p=await c.newPage();p.setDefaultTimeout(9000);
 const js=[];p.on('pageerror',e=>js.push(e.message));
 await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},fixture);
 try{
 await p.goto(url,{waitUntil:'networkidle'});
 const card=key=>p.locator('[data-el=makieta] nav [data-zakl="'+key+'"]');
 const widoczna=p.locator('[data-el=makieta-rysunek] [data-el=makieta-szafka][data-idx="0"]').last();
 const plakietki=()=>widoczna.locator('[data-u=polka]').evaluateAll(rs=>rs.map(r=>[Number(r.getAttribute('y')),Number(r.getAttribute('width'))]));
 await card('polki').click();
 const polekPrzed=await plakietki();
 await card('szuflady').click();
 const before=await data(p);
 const tile=p.locator('[data-el=mak-klocki-karty] [data-el=mak-klocek][data-id="szu-'+n+'"]');
 const cabinet=p.locator('[data-el=makieta-rysunek] [data-el=makieta-szafka][data-idx="0"]').last();
 await cabinet.scrollIntoViewIfNeeded();
 const gy=[450,1000,1400,2100][k];
 const pos=await cabinet.evaluate((q,gy)=>{const a=q.ownerSVGElement.createSVGPoint();a.x=400;a.y=2600-gy;const v=a.matrixTransform(q.getScreenCTM());return {x:v.x,y:v.y};},gy);
 const target=await p.evaluateHandle(({x,y})=>document.elementFromPoint(x,y),pos);
 assert.ok(await target.asElement()?.evaluate(el=>!!el.closest('[data-el=makieta-szafka]')),'cel rzeczywiście jest na widoku szafki');
 let highlight=null, dotyk=true;
 if(route==='click'){
  await tile.click();await p.locator('[data-el=mak-ramka][data-swiatlo="1"]').first().waitFor();
  dotyk=await p.locator('[data-el=mak-ramka][data-swiatlo="3"]').count()===0&&await p.locator('[data-el=mak-ramka]:not([data-swiatlo])').count()===0;
  await target.asElement().dispatchEvent('click',{clientX:pos.x,clientY:pos.y});
 }
 else {
  const dt=await p.evaluateHandle(()=>new DataTransfer());
  await tile.dispatchEvent('dragstart',{dataTransfer:dt});
  await target.asElement().dispatchEvent('dragover',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
  highlight=await p.locator('[data-el=mak-cel-swiatlo]').evaluateAll(rs=>rs.map(r=>[r.dataset.swiatlo,Number(r.getAttribute('y')),Number(r.getAttribute('height'))]));
  await target.asElement().dispatchEvent('drop',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
 }
 const valid=k===0||k===1&&n===1;
 if(valid)await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels.some(l=>l.cols.some(q=>q.kind==='drawers'||q.segmenty?.some(s=>s?.kind==='drawers'))),null,{timeout:3500});
 else await p.waitForFunction(()=>/za mało miejsca|drążek/i.test(document.querySelector('[data-el=makieta]').innerText),null,{timeout:3500}).catch(()=>{});
 const after=await data(p), col=after[0].cols[0], dx=col.segmenty?.findIndex(q=>q?.kind==='drawers');
 const saved=dx>=0?col.segmenty[dx].drawers?.length:0;
 const marks=k===0?[0]:[0,1], splitNew=valid&&(k===1||n<4);
 const hWant=k===0?920:300;
 const predicted=splitNew?[...before[0].cols[0].shelfTargets.slice(0,k),220*n,hWant-220*n-18,...before[0].cols[0].shelfTargets.slice(k+1)]:before[0].cols[0].shelfTargets;
 const same=JSON.stringify(col.shelfTargets)===JSON.stringify(predicted)&&JSON.stringify(col.drazki)===JSON.stringify([splitNew?4:3]);
 const warned=/za mało miejsca|drążek/i.test((await p.locator('[data-el=mak-komunikat]').allTextContents()).join(' '));
 await card('polki').click();
 const polekPo=await plakietki();
 const okRys=polekPrzed.length===3&&polekPo.length===3+Number(splitNew)&&polekPrzed.every(a=>polekPo.some(b=>a[0]===b[0]&&a[1]===b[1]));
 let okReopen=true;
 if(valid&&route==='click'){await p.reload();await p.locator('[data-el=makieta]').waitFor();okReopen=JSON.stringify(await data(p))===JSON.stringify(after);}
 const match=(valid ? after.length===1&&col.kind==='doors'&&col.doors===2&&same&&JSON.stringify(col.podzial)===JSON.stringify(marks)&&dx===k&&saved===n&&(route==='click'||(highlight?.length===1&&Number(highlight[0][0])===k&&highlight[0][2]===hWant)) : JSON.stringify(after)===JSON.stringify(before)&&warned&&highlight?.length===0)&&okRys&&okReopen&&dotyk;
 if(!match||js.length)failures++;
 console.log((match&&!js.length?'  OK   ':'  BLAD ')+JSON.stringify({n,k,route,before,after,highlight,dx,saved,warned,polekPrzed,polekPo,okReopen,dotyk,js}));
 } catch(e){failures++;console.log('  BLAD '+e.message);} finally{await c.close();}
 }
} finally{await b.close();}
process.exitCode=failures?1:0;
