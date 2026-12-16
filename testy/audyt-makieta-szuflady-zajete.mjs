/* Klocek nie zastępuje zajętego światła bez decyzji, także przy braku półek. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: MK65-09 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - klocek szuflad na blendzie (przeciąganie i klik) nie zmniejsza stałej blendy bez wolnej wnęki
   - pusta kolumna i kolumna z drążkiem — przyjmują szuflady
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import pw from './pw.mjs';
import assert from 'node:assert/strict';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
let failures=0;
try {
 for(const [kind,route] of [['blenda','drag'],['blenda','klik'],['puste','drag'],['drazek','drag']]){
 const cfg={name:'QA zajęte',active:0,rooms:[{id:'p1',name:'Pokój'}],runs:[{id:'R',name:'Ściana 1',roomId:'p1',wallW:3000,gap:0,worktop:false,zabudowa:'szafa'}],
 items:[{roomId:'p1',runId:'R',cab:{name:'Szafka z jednym światłem',W:850,slupek:true,H:2600,D:560,legs:{on:false},back:'hdf',
 levels:[{h:null,cols:[{kind:kind==='blenda'?'blenda':'doors',doors:1,shelfTargets:[null],...(kind==='drazek'?{drazki:[0]}:{})}]}]}}]};
 const p=await b.newPage({viewport:{width:1600,height:1200}});
 const js=[];p.on('pageerror',e=>js.push(e.message));
 try{
 await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},cfg);
 await p.goto(url,{waitUntil:'networkidle'});await p.locator('[data-el=makieta] nav [data-zakl="szuflady"]').click();
 const read=()=>p.evaluate(()=>JSON.parse(localStorage['szafki:projekt']).items[0].cab.levels);
 const before=await read();
 const cabinet=p.locator('[data-el=makieta-rysunek] [data-el=makieta-szafka][data-idx="0"]').last();
 await cabinet.scrollIntoViewIfNeeded();
 const pos=await cabinet.evaluate(q=>{const a=q.ownerSVGElement.createSVGPoint();a.x=400;a.y=2150;const v=a.matrixTransform(q.getScreenCTM());return {x:v.x,y:v.y};});
 const target=await p.evaluateHandle(({x,y})=>document.elementFromPoint(x,y),pos);
 assert.ok(await target.asElement()?.evaluate(el=>!!el.closest('[data-el=makieta-szafka]')));
 const tile=p.locator('[data-el=mak-klocki-karty] [data-el=mak-klocek][data-id="szu-1"]');
 if(route==='klik'){
  await tile.click();await p.waitForTimeout(100);await target.asElement().dispatchEvent('click',{clientX:pos.x,clientY:pos.y});
 }else{
  const dt=await p.evaluateHandle(()=>new DataTransfer()); await tile.dispatchEvent('dragstart',{dataTransfer:dt});
  await target.asElement().dispatchEvent('dragover',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
  await target.asElement().dispatchEvent('drop',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
 }
 await p.waitForTimeout(1100);
 const after=await read(), warning=(await p.locator('[data-el=mak-komunikat]').allTextContents()).join(' ');
 const ok=!js.length&&(kind==='drazek'? after[0].cols[0].kind==='drawers'&&after[1]?.cols[0].drazki?.[0]===0 : kind==='puste'?after.some(l=>l.cols.some(c=>c.kind==='drawers'||c.segmenty?.some(s=>s?.kind==='drawers'))):JSON.stringify(after)===JSON.stringify(before)&&/drążek|blenda|zajęt|nie ma.*miejsc/i.test(warning));
 if(!ok)failures++;
 console.log((ok?'  OK  ':'  BLAD')+JSON.stringify({kind,route,before,after,warning,js}));
 } catch(e){failures++;console.log('  BLAD '+e.message);}finally{await p.close();}
 }
} finally {await b.close();}
process.exitCode=failures?1:0;
