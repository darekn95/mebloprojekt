/* MK65-06 — powtórzenie istniejącej liczby szuflad bez zmiany nastaw
   nie ma resetować ręcznie wymierzonych frontów w Makiecie szczegółowej. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: MK65-06 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - ponowne wybranie tej samej liczby szuflad (2) nie resetuje ręcznego frontu (karta i klocek)
   - zmiana liczby na 3 nadal działa, bez błędów JS
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={name:'QA fronty ręczne',active:0,rooms:[{id:'p1',name:'Kuchnia QA'}],runs:[{id:'c1',name:'Ściana 1',roomId:'p1',wallW:3000,gap:0,H:720,D:560,worktop:true,zabudowa:'kuchnia'}],items:[{roomId:'p1',runId:'c1',cab:{name:'Szuflady QA',W:800,H:720,D:560,back:'hdf',levels:[{h:null,cols:[{kind:'drawers',w:null,drawers:[{h:'auto',front:180,handle:true},{h:'auto',front:null,handle:true}]}]}]}}]};
let errors=0;
const ok=(name,on,detail='')=>{if(!on)errors++;console.log((on?'  OK   ':'  BLAD ')+name+(detail?' — '+detail:''));};
for(const route of ['card','tile']){
 const ctx=await b.newContext({viewport:{width:1600,height:1200}}), p=await ctx.newPage();p.setDefaultTimeout(9000);const js=[];p.on('pageerror',e=>js.push(e.message));
 await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},fixture);
 try{
  await p.goto(url,{waitUntil:'networkidle'});await p.locator('[data-el=makieta] nav [data-zakl=szuflady]').click();
  const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0].drawers.map(d=>d.front));
  const before=await read();
  if(route==='card') await p.locator('[data-el=mak-szuflady][data-v="2"]').first().click();
  else {
   const tile=p.locator('[data-el=mak-klocki-karty] [data-el=mak-klocek][data-id="szu-2"]');
   await tile.click();await p.locator('[data-el=mak-wybrany-teraz]').click();
  }
  await p.waitForTimeout(1000);
  const after=await read();
  ok('MK65-06: ponowne 2 nie resetuje ręcznego frontu — '+route,before[0]===180&&JSON.stringify(before)===JSON.stringify(after),JSON.stringify({before,after}));
  await p.locator('[data-el=mak-szuflady][data-v="3"]').first().click();
  await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0].drawers.length===3);
  ok('zmiana liczby na 3 nadal działa bez JS — '+route,!js.length,js.join(';'));
 }finally{await ctx.close();}
}
await b.close();
process.exitCode=errors?1:0;
