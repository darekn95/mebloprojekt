/* Makieta szczegółowa — na prośbę użytkownika 2026-12-14:
   klocek i wybór 1–4 mają trafić we właściwe miejsce; nie zmieniaj innej kolumny ani upuszczenia poza szafką. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: MK65-01, MK65-02 (i MK65-08 — pozostałe półki) — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - kliknięcie klocka zmienia ten sam odcinek co zielona „1”
   - upuszczenie trafia w lewą kolumnę, nie w prawą, i zostawia pozostałe półki
   - upuszczenie poza szafką nie zmienia aktywnej szafki
   - brak błędów JS w każdej drodze (karta, klik, upuszczenie, poza)
   Słowa / decyzja użytkownika: prośba użytkownika 2026-12-14 (cytat w pierwszym akapicie).
*/
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={name:'QA klocki',active:0,rooms:[{id:'p1',name:'Kuchnia QA'}],runs:[{id:'c1',name:'Ściana 1',roomId:'p1',wallW:3000,gap:0,H:720,D:560,worktop:true,zabudowa:'kuchnia'}],items:[{roomId:'p1',runId:'c1',cab:{name:'Słupek QA',W:800,H:2000,D:560,slupek:true,back:'hdf',levels:[{h:null,cols:[{kind:'doors',doors:2,w:null,shelfTargets:[null,null,null,null],podzial:[1],segmenty:[{doors:1},{doors:2}]},{kind:'doors',doors:2,w:null,shelfTargets:[null,null,null]}]}]}}]};
let errors=0;
const ok=(name,on,detail='')=>{if(!on)errors++;console.log((on?'  OK   ':'  BLAD ')+name+(detail?' — '+detail:''));};
const stats=async p=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels.map(l=>l.cols.map(c=>[c.kind,c.segmenty?.map(s=>s?.kind||'doors')||[],c.doors,c.shelfTargets?.length])));
const helper=async(route)=>{
 const ctx=await b.newContext({viewport:{width:1600,height:1200}}), p=await ctx.newPage();p.setDefaultTimeout(9000);const js=[];p.on('pageerror',e=>js.push(e.message));
 await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},fixture);
 try{
  await p.goto(url,{waitUntil:'networkidle'});await p.locator('[data-el=makieta] nav [data-zakl=szuflady]').click();
  const before=await stats(p), tile=p.locator('[data-el=mak-klocki-karty] [data-el=mak-klocek][data-id="szu-1"]');
  if(route!=='outside') await p.locator('[data-el=mak-kol][data-v="0-0s1"]').click();
  if(route==='card') await p.locator('[data-el=mak-szuflady][data-v="1"]').first().click();
  if(route==='click'){await tile.click();await p.locator('[data-el=mak-wybrany-teraz]').click();}
  if(route==='drop'){
   const cabinet=p.locator('[data-el=makieta-rysunek] [data-el=makieta-szafka][data-idx="0"]').last();
   await cabinet.scrollIntoViewIfNeeded();
   const pos=await cabinet.evaluate(q=>{const a=q.ownerSVGElement.createSVGPoint();a.x=200;a.y=310;const v=a.matrixTransform(q.getScreenCTM());return {x:v.x,y:v.y};});
   const dt=await p.evaluateHandle(()=>new DataTransfer());
   await tile.dispatchEvent('dragstart',{dataTransfer:dt});
   const target=await p.evaluateHandle(({x,y})=>document.elementFromPoint(x,y),pos);
   await target.asElement().dispatchEvent('dragover',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
   await target.asElement().dispatchEvent('drop',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
  }
  if(route==='outside'){
   const dt=await p.evaluateHandle(()=>new DataTransfer());
   await tile.dispatchEvent('dragstart',{dataTransfer:dt});
   const target=p.locator('[data-el=makieta-rysunek]').first();
   // Wysyłamy upuszczenie do obszaru rysunku poza obrysem jakiejkolwiek szafki.
   await target.dispatchEvent('dragover',{dataTransfer:dt,clientX:0,clientY:0});
   await target.dispatchEvent('drop',{dataTransfer:dt,clientX:0,clientY:0});
  }
  await p.waitForTimeout(1000);
  const after=await stats(p);
  ok(route+' bez błędów JS',js.length===0,js.join(';'));
  return {before,after};
 }finally{await ctx.close();}
};
try{
 const card=await helper('card');
 ok('kontrola: zielona 1 zmienia zaznaczony odcinek lewej kolumny',card.after[0][0][1].includes('drawers')&&JSON.stringify(card.before[0][1])===JSON.stringify(card.after[0][1]),JSON.stringify(card));
 const click=await helper('click');
 ok('MK65-01: klik klocka zmienia ten sam odcinek co zielona 1',JSON.stringify(click.after)===JSON.stringify(card.after),JSON.stringify(click));
 const drop=await helper('drop');
 ok('MK65-01: upuszczenie celuje w lewą kolumnę, a nie prawą; MK65-08: pozostawia pozostałe półki',
   drop.after[0][0][1].includes('drawers')&&drop.after[0][0][1].filter(k=>k==='drawers').length===1
   && drop.after[0][0][3]>=drop.before[0][0][3]
   && JSON.stringify(drop.after[0][1])===JSON.stringify(drop.before[0][1]),JSON.stringify(drop));
 const outside=await helper('outside');
 ok('MK65-02: upuszczenie klocka poza szafką nie zmienia aktywnej szafki',JSON.stringify(outside.before)===JSON.stringify(outside.after),JSON.stringify(outside));
}finally{await b.close()}
process.exitCode=errors?1:0;
