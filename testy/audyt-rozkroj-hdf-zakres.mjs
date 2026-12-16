// 2026-12-14: ten sam katalogowy arkusz w Rozkroju szafki, projektu, Wyceny i PDF.
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: ROZ65-01 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - katalogowy HDF 2850×2070: szafka i projekt — jeden zakup, bez utraty pleców
   - Wycena (szafki i projektu) i PDF zgodne z Rozkrojem
   - inny kod nie dostaje arkusza katalogowego
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const item=(name,H,back)=>({roomId:'p1',cab:{name,W:580,H,D:560,back,grainMatters:false,levels:[{h:null,cols:[{kind:'open',w:null,doors:0,shelfTargets:[]}]}]}});
let bad=0;
function check(name,got,want){try{assert.deepEqual(got,want);console.log('  OK  ',name,got);}catch{console.log('  BLAD',name,JSON.stringify(got),'(oczekiwano '+JSON.stringify(want)+')');bad++;}}
for(const [two,override] of [[false,false],[true,false],[true,true]]){
 const p=await b.newPage({locale:'pl-PL',viewport:{width:1500,height:1000}});
 const fx={wersja:2,name:'QA arkusz wysoki',active:0,rooms:[{id:'p1',name:'Kuchnia'}],items:[item('Słupek',2800,'hdf'),...(two?[item('Mała',720,'none')]:[])]};
 if(override) fx.korner={'HDF|#d8c3a0||3':{kod:'HDFTESTOBCE'}};
 const desired=override?{w:2800,h:2100,buy:0,rejected:[['Plecy HDF',578,2798]],parts:[]}:
   {w:2850,h:2070,buy:1,rejected:[],parts:[['Plecy HDF',2798,578]]};
 try{
  await p.addInitScript(f=>{window.__mpKartyOsobno=false;localStorage.setItem('mp-tryb','techniczny');if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt', JSON.stringify(f));},fx);
  await p.goto(app);await p.waitForFunction(()=>window.__audytRozkroj?.aktualny,{},{timeout:20000});
  const group=await p.evaluate(()=>{const g=window.__audytRozkroj.groups.find(g=>g.matLabel.startsWith('HDF'));return g&&{w:g.arkusz.w,h:g.arkusz.h,buy:g.kupic,rejected:g.rejected.map(r=>[r.name,r.w,r.h]),parts:g.sheets.flatMap(s=>s.parts.map(x=>[x.name,x.w,x.h]))}});
  check(override?'Inny kod nie dostaje arkusza katalogowego':(two?'Projekt':'Szafka')+': katalogowy arkusz, jeden zakup, bez utraty pleców',group,desired);
  const q=p.locator('section').filter({has:p.getByRole('heading',{name:'Wycena',exact:true})}).last();
  await q.getByRole('heading',{name:'Wycena',exact:true}).click();
  await q.locator('[data-el=wycena-razem]').waitFor();
  check((two?'Wycena projektu':'Wycena szafki')+': arkusz HDF w zakupach',await q.getByRole('row').filter({hasText:/^HDF/}).locator('td').nth(1).innerText(),desired.buy+' ark.');
  await p.emulateMedia({media:'print'});
  await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
  const pdfRow=p.locator('.rp-page').getByRole('row').filter({hasText:/^HDF/}).filter({has:p.locator('[data-el=pdf-arkuszy]')});
  await pdfRow.waitFor();
  check('PDF: rozkrój zgodny z projektem',await pdfRow.locator('[data-el=pdf-arkuszy]').innerText(),String(desired.buy));
 }finally{await p.close();}
}
await b.close();process.exitCode=bad?1:0;
