/* MK65-05 — standardowe dolne szuflady słupka nie mogą po cichu zabrać
   wysokości sąsiedniego poziomu. 220 mm na szufladę, wcześniej ustalone. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: MK65-05 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - 4 × 220 w poziomie 920 mm słupka — reszta słupka bez zmian i podpowiedź (karta i klocek)
   - przy 1100 mm — 4 szuflady i zostaje reszta poziomu
   - brak błędów JS
   Słowa / decyzja użytkownika: 220 mm na szufladę w słupku (`MAK_SZUFL_SLUPEK`, `DECYZJE.md` 2026-12-15).
*/
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture=h=>({name:'QA wysokość szuflad',active:0,rooms:[{id:'p1',name:'Kuchnia QA'}],runs:[{id:'c1',name:'Ściana 1',roomId:'p1',wallW:3000,gap:0,H:720,D:560,worktop:true,zabudowa:'kuchnia'}],items:[{roomId:'p1',runId:'c1',cab:{name:'Słupek QA',W:800,H:2000,D:560,slupek:true,back:'hdf',levels:[{h,cols:[{kind:'doors',doors:2,w:null,shelfTargets:[null,null,null]}]},{h:null,cols:[{kind:'doors',doors:1,w:null,shelfTargets:[null,null]}]}]}}]});
let errors=0;
const ok=(name,on,detail='')=>{if(!on)errors++;console.log((on?'  OK   ':'  BLAD ')+name+(detail?' — '+detail:''));};
const one=async(h,route)=>{
 const ctx=await b.newContext({viewport:{width:1600,height:1200}}), p=await ctx.newPage();p.setDefaultTimeout(9000);const js=[];p.on('pageerror',e=>js.push(e.message));
 await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},fixture(h));
 try{
  await p.goto(url,{waitUntil:'networkidle'});await p.locator('[data-el=makieta] nav [data-zakl=szuflady]').click();
  await p.locator('[data-el=mak-kol][data-v="0-0"]').click();
  const tile=p.locator('[data-el=mak-klocki-karty] [data-el=mak-klocek][data-id="szu-4"]');
  if(route==='card') await p.locator('[data-el=mak-szuflady][data-v="4"]').first().click();
  if(route==='tile'){await tile.click();await p.locator('[data-el=mak-wybrany-teraz]').click();}
  await p.waitForTimeout(1000);
  const levels=await p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels.map(l=>[l.h,l.cols[0].kind,l.cols[0].drawers?.length||0]));
  const info=(await p.locator('[data-el=makieta]').innerText()).includes('Za mało miejsca');
  ok(route+' '+h+' bez błędów JS',!js.length,js.join(';'));
  return {levels,info};
 }finally{await ctx.close();}
};
try{
 for(const route of ['card','tile']){
  const low=await one(920,route);
  ok('MK65-05: 4 × 220 w poziomie 920 mm nie przestawia reszty słupka i daje podpowiedź: '+route,
     low.levels.length===2&&low.levels[0][0]===920&&!low.levels.some(q=>q[1]==='drawers')&&low.info,JSON.stringify(low));
  const high=await one(1100,route);
  ok('przy 1100 mm są 4 szuflady i zostaje reszta poziomu: '+route,high.levels.length===3&&high.levels[0][0]===880&&high.levels[0][2]===4&&high.levels[1][1]==='doors',JSON.stringify(high));
 }
}finally{await b.close()}
process.exitCode=errors?1:0;
