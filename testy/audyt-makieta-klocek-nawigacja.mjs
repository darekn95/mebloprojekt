/* MK65-04 — wybrany kafelek nie może przechwycić pierwszego kliknięcia
   rysunku po przejściu z „Szuflady” do „Półki” w Makiecie szczegółowej. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: MK65-04 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - wyjście z karty „Szuflady” odznacza wybrany klocek
   - kliknięcie w karcie „Półki” nie dodaje szuflady
   - Escape dalej anuluje wybrany klocek
   - brak błędów JS
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={name:'QA nawigacja klocków',active:0,rooms:[{id:'p1',name:'Kuchnia QA'}],runs:[{id:'c1',name:'Ściana 1',roomId:'p1',wallW:3000,gap:0,H:720,D:560,worktop:true,zabudowa:'kuchnia'}],items:[{roomId:'p1',runId:'c1',cab:{name:'Słupek QA',W:800,H:2000,D:560,slupek:true,back:'hdf',levels:[{h:null,cols:[{kind:'doors',doors:2,w:null,shelfTargets:[null,null,null]}]}]}}]};
let errors=0;
const ok=(name,on,detail='')=>{if(!on)errors++;console.log((on?'  OK   ':'  BLAD ')+name+(detail?' — '+detail:''));};
const ctx=await b.newContext({viewport:{width:1600,height:1200}}), p=await ctx.newPage();p.setDefaultTimeout(9000);const js=[];p.on('pageerror',e=>js.push(e.message));
await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},fixture);
try{
 await p.goto(url,{waitUntil:'networkidle'});await p.locator('[data-el=makieta] nav [data-zakl=szuflady]').click();
 const tile=p.locator('[data-el=mak-klocki-karty] [data-el=mak-klocek][data-id="szu-1"]'), pasek=p.locator('[data-el=mak-wybrany-pasek]');
 await tile.click();await pasek.waitFor();
 await p.locator('[data-el=makieta] nav [data-zakl=polki]').click();
 ok('MK65-04: wyjście z karty Szuflady dezaktywuje wybrany klocek',await pasek.count()===0);
 const cabinet=p.locator('[data-el=makieta-rysunek] [data-el=makieta-szafka][data-idx="0"]').last();
 await cabinet.scrollIntoViewIfNeeded();
 const pos=await cabinet.evaluate(q=>{const a=q.ownerSVGElement.createSVGPoint();a.x=200;a.y=310;const v=a.matrixTransform(q.getScreenCTM());return {x:v.x,y:v.y};});
 await p.mouse.click(pos.x,pos.y);
 await p.waitForTimeout(1000);
 const ls=await p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels);
 ok('MK65-04: zaznaczenie w karcie Półki nie dodaje szuflady',!ls.some(l=>l.cols.some(c=>c.kind==='drawers')));
 await p.locator('[data-el=makieta] nav [data-zakl=szuflady]').click();await tile.click();await pasek.waitFor();await p.keyboard.press('Escape');
 ok('Escape dalej anuluje wybrany klocek',await pasek.count()===0);
 ok('brak błędów JS',!js.length,js.join(';'));
}finally{await ctx.close();await b.close()}
process.exitCode=errors?1:0;
