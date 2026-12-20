// 2026-12-14: okap nisko i wysoko pozostaje wewnątrz kadru pojedynczej pozycji.
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: AGD65-02 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - okap 250 mm poniżej i 150 mm powyżej szafek — geometria na zadanej wysokości, z przodu i z boku
   - nic nie jest pionowo ucięte w kadrze pojedynczej pozycji
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import {chromium} from './pw.mjs';
import assert from 'node:assert/strict';
const app=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
let errs=0;
function check(name,got,want){try{assert.deepEqual(got,want);console.log('  OK  ',name,got);}catch{console.log('  BLAD',name,JSON.stringify(got),'(oczekiwano '+JSON.stringify(want)+')');errs++;}}
try{
 for(const dol of [-250,150,850]){
 const p=await b.newPage({locale:'pl-PL',viewport:{width:1500,height:1000}});p.setDefaultTimeout(7500);
 const fx={wersja:2,name:'QA okap w kadrze',active:0,rooms:[{id:'p',name:'Kuchnia'}],runs:[{id:'g',roomId:'p',name:'Góra',tier:'gorny',mountY:1550}],items:[
  {roomId:'p',runId:'g',cab:{name:'Okap',W:600,H:720,D:360,sprzetCiagu:{typ:'okapK',szer:600,dol},levels:[{h:null,cols:[{kind:'open',doors:0,shelfTargets:[]}]}]}}]};
 try {
 await p.addInitScript(f=>{localStorage.setItem('mp-tryb','techniczny');localStorage.setItem('szafki:projekt', JSON.stringify(f));},fx);
 await p.goto(app);
 const el=p.locator('svg[data-el=sprzet-ciagu-widok]:visible').first();
 for(const side of [false,true]){
  if(side)await p.getByRole('button',{name:'Z boku',exact:true}).first().click();
  await el.waitFor();
  const result=await el.evaluate((svg)=>{
   const items=[...svg.querySelectorAll('path[data-el=okap-kominowy], rect[stroke-dasharray="8 6"], rect[data-el=komin-okapu]')];
   const bb=svg.viewBox.baseVal;
   return items.map(x=>{const box=x.getBBox();return {top:box.y,bottom:box.y+box.height,min:bb.y,max:bb.y+bb.height};});
  });
  const inc=side? result.some(x=>x.bottom===720-dol):result.some(x=>x.bottom===720-dol);
  check(dol+' mm '+(side?'z boku':'z przodu')+': geometria naprawdę na zadanej wysokości',inc,true);
  check(dol+' mm '+(side?'z boku':'z przodu')+': nic nie jest pionowo ucięte (min/max)',result.filter(x=>x.top<x.min||x.bottom>x.max),[]);
 }
 } finally{await p.close();}
 }
} finally{await b.close();}
process.exitCode=errs?1:0;
