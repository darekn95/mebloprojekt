// 2026-12-14: cena odrzucona po wczytaniu nie może maskować braku wyceny.
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: WYC65-01 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - kontrola: element bez ceny domyślnej ma ostrzeżenie
   - edycja celuje w cenę maskownicy
   - po wczytaniu −125 albo tekstu cena liczy się jako brakująca, a pole nie udaje poprawnej ceny
   - 0 zł nie jest brakiem ceny
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import {chromium} from './pw.mjs';
import assert from 'node:assert/strict';
const app=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const cab={name:'Szafa przesuwna',W:1600,H:2200,D:600,back:'hdf',
 plinth:{on:true,height:100,mode:'inbody'},legs:{on:false},przesuwne:{on:true,n:2,podwBoki:{L:true,R:true}},
 levels:[{h:null,cols:[{kind:'doors',doors:1,w:null,shelfTargets:[null]}]}]};
const name='Maskownica toru dolnego EVO';
let fails=0;
function check(name,got,want){try{assert.deepEqual(got,want);console.log('  OK  ',name,got);}catch{console.log('  BLAD',name,JSON.stringify(got),'(oczekiwano '+JSON.stringify(want)+')');fails++;}}
async function setup(prices){
 const p=await b.newPage({locale:'pl-PL',viewport:{width:1500,height:1000}});
 const fx={wersja:2,name:'QA ceny ze starego projektu',active:0,rooms:[{id:'p1',name:'Pokój'}],prices,items:[{roomId:'p1',cab}]};
 await p.addInitScript(f=>{localStorage.setItem('mp-tryb','techniczny');if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt', JSON.stringify(f));},fx);
 await p.goto(app);
 const q=p.locator('section').filter({has:p.getByRole('heading',{name:'Wycena',exact:true})}).last();
 await q.getByRole('heading',{name:'Wycena',exact:true}).click();await q.locator('[data-el=wycena-razem]').waitFor();
 return [p,q,q.getByRole('textbox',{name:'Cena brutto: '+name,exact:true})];
}
try{
 let [p,q,input]=await setup({});
 const warning=async(q)=>(await q.locator('[data-el=wycena-bez-cen]').allTextContents()).some(t=>t.includes(name));
 check('Kontrola: element bez ceny domyślnej ma ostrzeżenie',await warning(q),true);
 await input.fill('123');
 await p.waitForFunction(()=>Object.values(JSON.parse(localStorage['szafki:projekt']).prices).includes(123));
 const key=await p.evaluate(()=>Object.entries(JSON.parse(localStorage['szafki:projekt']).prices).find(([,v])=>v===123)[0]);
 check('Edycja celuje w cenę maskownicy',key.startsWith('okucie:'+name+'|'),true);
 await p.close();
 for(const [pval,want] of [[-125,true],['błędna',true],[0,false],[15,false]]){
  [p,q,input]=await setup({[key]:pval});
  check('Po wczytaniu '+JSON.stringify(pval)+' poprawne kryterium brakującej ceny',await warning(q),want);
  check('Pole nie udaje poprawnej ceny '+JSON.stringify(pval),await input.inputValue(),want?'':String(pval));
  await p.close();
 }
} finally {await b.close();}
process.exitCode=fails?1:0;
