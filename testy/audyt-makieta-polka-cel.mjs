/* MK65-07 — upuszczenie klocka Półka w istniejącą płytę nie może zostać
   odczytane jako ogólna zmiana liczby półek i wyzerować rozstawu z pomiaru. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: MK65-07 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - półka upuszczona na istniejącą płytę nie rusza rozstawu
   - kontrola: w świetle da się dodać półkę
   - brak błędów JS
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={name:'QA półki',active:0,rooms:[{id:'p1',name:'Kuchnia QA'}],runs:[{id:'c1',name:'Ściana 1',roomId:'p1',wallW:3000,gap:0,H:720,D:560,worktop:true,zabudowa:'kuchnia'}],items:[{roomId:'p1',runId:'c1',cab:{name:'Mierzone półki',W:800,H:720,D:560,back:'hdf',levels:[{h:null,cols:[{kind:'doors',w:null,doors:2,shelfTargets:[150,205,null]}]}]}}]};
let errors=0;
const ok=(name,on,detail='')=>{if(!on)errors++;console.log((on?'  OK   ':'  BLAD ')+name+(detail?' — '+detail:''));};
for(const route of ['plyta','swiatlo']){
 const ctx=await b.newContext({viewport:{width:1600,height:1200}}), p=await ctx.newPage();p.setDefaultTimeout(9000);const js=[];p.on('pageerror',e=>js.push(e.message));
 await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},fixture);
 try{
  await p.goto(url,{waitUntil:'networkidle'});await p.locator('[data-el=makieta] nav [data-zakl=polki]').click();
  const tile=p.locator('[data-el=mak-klocki-karty] [data-el=mak-klocek][data-id="polka"]');
  const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0].shelfTargets);
  const old=await read(), h=p.locator('[data-el="makieta-rysunek"] [data-u="polka"][data-k="0"]').first();
  await h.scrollIntoViewIfNeeded();
  const pos=await h.evaluate((q,r)=>{const a=q.ownerSVGElement.createSVGPoint(), box=q.getBBox();a.x=box.x+box.width/2;a.y=box.y+box.height/2+(r==='swiatlo'?100:0);const v=a.matrixTransform(q.getScreenCTM());return {x:v.x,y:v.y};},route);
  const dt=await p.evaluateHandle(()=>new DataTransfer());await tile.dispatchEvent('dragstart',{dataTransfer:dt});
  const target=await p.evaluateHandle(({x,y})=>document.elementFromPoint(x,y),pos);
  await target.asElement().dispatchEvent('dragover',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
  await target.asElement().dispatchEvent('drop',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
  await p.waitForTimeout(1000);
  const data=await read();
  ok(route==='plyta'?'MK65-07: półka upuszczona na płytę nie rusza starego rozstawu':'kontrola: w świetle da się dodać półkę',
     route==='plyta'?JSON.stringify(old)===JSON.stringify(data):data.length===old.length+1,JSON.stringify({old,data,pos}));
  ok(route+' bez błędów JS',!js.length,js.join(';'));
 }finally{await ctx.close();}
}
await b.close();
process.exitCode=errors?1:0;
