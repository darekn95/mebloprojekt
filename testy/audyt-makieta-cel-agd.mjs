/* MK65-03 — Makieta szczegółowa: ramka i napis upuszczenia nie mogą obiecywać
   dodania szuflady do zajętej przez urządzenie szafki. Obok wolna szafka to poprawny cel. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: MK65-03 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - ramka upuszczenia tylko na słupku, który przyjmie klocek
   - przy słupku zajętym przez urządzenie — bez napisu „upuść”
   - przeciąganie do wolnego słupka nadal z podpowiedzią
   - brak błędów JS
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const it=(n,sprzet)=>({roomId:'p1',runId:'c1',cab:{name:n,W:800,H:2000,D:560,slupek:true,back:'hdf',levels:[{h:null,cols:[{kind:'doors',doors:1,w:null,shelfTargets:[null],...(sprzet?{sprzet}:{})}]}]}});
const fixture={name:'QA cele szuflad',active:0,rooms:[{id:'p1',name:'Kuchnia QA'}],runs:[{id:'c1',name:'Ściana 1',roomId:'p1',wallW:3000,gap:0,H:720,D:560,worktop:true,zabudowa:'kuchnia'}],items:[it('Zajęta lodówką',{typ:'lodowka'}),it('Wolny słupek')]};
let errors=0;
const ok=(name,on,detail='')=>{if(!on)errors++;console.log((on?'  OK   ':'  BLAD ')+name+(detail?' — '+detail:''));};
const ctx=await b.newContext({viewport:{width:1600,height:1200}}), p=await ctx.newPage();p.setDefaultTimeout(9000);const js=[];p.on('pageerror',e=>js.push(e.message));
await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},fixture);
try{
 await p.goto(url,{waitUntil:'networkidle'});await p.locator('[data-el=makieta] nav [data-zakl=szuflady]').click();
 const tile=p.locator('[data-el=mak-klocki-karty] [data-el=mak-klocek][data-id="szu-1"]');
 await tile.click();
 const frame=p.locator('[data-el=mak-ramka]');
 await p.locator('[data-el=mak-ramka][data-idx="1"]').first().waitFor();
 const ids=await frame.evaluateAll(q=>q.map(v=>v.dataset.idx));
 ok('MK65-03: ramka tylko dla słupka, który przyjmie klocek',ids.includes('1')&&!ids.includes('0'),ids.join(','));
 await p.locator('[data-el=mak-wybrany-anuluj]').click();
 const dt=await p.evaluateHandle(()=>new DataTransfer());
 await tile.dispatchEvent('dragstart',{dataTransfer:dt});
 const move=async idx=>{
  const cabinet=p.locator('[data-el=makieta-rysunek] [data-el=makieta-szafka][data-idx="'+idx+'"]').last();
  await cabinet.scrollIntoViewIfNeeded();
  const pos=await cabinet.evaluate(q=>{const a=q.ownerSVGElement.createSVGPoint();a.x=200;a.y=310;const v=a.matrixTransform(q.getScreenCTM());return {x:v.x,y:v.y};});
  const target=await p.evaluateHandle(({x,y})=>document.elementFromPoint(x,y),pos);
  await target.asElement().dispatchEvent('dragover',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
 };
 await move(0);
 ok('MK65-03: przy urządzeniu nie pokazuje napisu upuść',await p.locator('[data-el=mak-cel]').count()===0, (await p.locator('[data-el=mak-cel]').allTextContents()).join());
 await move(1);
 ok('przeciąganie do wolnego słupka nadal ma podpowiedź upuszczenia',(await p.locator('[data-el=mak-cel]').allTextContents()).some(t=>t.includes('Wolny słupek')));
 ok('brak błędów JS',!js.length,js.join(';'));
}finally{await ctx.close();await b.close()}
process.exitCode=errors?1:0;
