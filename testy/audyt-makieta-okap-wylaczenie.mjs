// 2026-12-14: „Wyposażenie” chowa daszek i komin okapu, ale nie sąsiednie szafki.
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: AGD65-01 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - wyłączenie „Wyposażenie” chowa daszek i komin okapu (widoki iso i 3D)
   - sąsiednie szafki zostają; po włączeniu daszek wraca
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import {chromium} from './pw.mjs';
import assert from 'node:assert/strict';
const app=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const cab=(name,H,D,more={})=>({name,W:600,H,D,levels:[{h:null,cols:[{kind:'doors',doors:1,w:null,shelfTargets:[]}]}],...more});
const fixture={wersja:2,name:'QA okap kominowy',active:0,rooms:[{id:'p',name:'Kuchnia'}],runs:[
  {id:'d',roomId:'p',name:'Dół',wallW:3600,worktop:true,D:550},{id:'g',roomId:'p',name:'Góra',tier:'gorny',wall:'d',mountY:1550}
],items:[{roomId:'p',runId:'g',cab:cab('Okap kominowy',720,360,{sprzetCiagu:{typ:'okapK',szer:600}})},
 {roomId:'p',runId:'g',cab:cab('Sąsiednia',720,360)},{roomId:'p',runId:'d',cab:cab('Dolna',720,550)}]};
let fails=0;
function check(name,got,want){try{assert.deepEqual(got,want);console.log('  OK  ',name,got);}catch{console.log('  BLAD',name,JSON.stringify(got),'(oczekiwano '+JSON.stringify(want)+')');fails++;}}
try {
 for(const mode of ['szczegolowa','prosta']){
  const p=await b.newPage({locale:'pl-PL',viewport:{width:1500,height:1000}});p.setDefaultTimeout(7500);
  await p.addInitScript(({fixture,mode})=>{localStorage.setItem('mp-tryb',mode);localStorage.setItem('szafki:projekt', JSON.stringify(fixture));},{fixture,mode});
  try {
   await p.goto(app);
   const el=s=>p.locator('[data-el="'+s+'"]');
   const pick=async (name,v)=>{await el(name).locator('button').first().click();await el(name).locator('[role=option][data-v="'+v+'"]').click();};
   const equipment=el('mak-przel').locator('[data-p=agd]');
   const plot=el('mak-plotno');
   const chimney=plot.locator('[data-el=komin-okapu]');
   // W Chromium 131 potomny SVG bywa zgłaszany jako visible mimo display:none na rodzicu <g>.
   // Sprawdź również warstwy nadrzędne: okap w elewacji jest schowany jako grupa.
   const visible=(l)=>l.evaluateAll(els=>els.some(el=>{
    const r=el.getBoundingClientRect();
    if(!(r.width>0&&r.height>0))return false;
    for(let n=el;n;n=n.parentElement){
     const s=getComputedStyle(n);
     if(s.display==="none"||s.visibility==="hidden"||s.visibility==="collapse")return false;
    }
    return true;
   }));
   for(const [scope,view] of [['aktywny','iso'],['aktywny','3d'],['szafka','3d'],['aktywny','przod']]){
    await pick('mak-ciag',scope);await pick('mak-widoki',view);
    await chimney.first().waitFor({state:'visible'});
    const drawable=plot.locator('[data-el=sprzet], [data-el=okap-kominowy]');
    check(mode+' '+scope+' '+view+': daszek przed zmianą',await visible(drawable),true);
    await equipment.click();
    await plot.evaluate(e=>{if(e.getAttribute('data-agd')!=='0')throw new Error('Nie przełączono wyposażenia');});
    check(mode+' '+scope+' '+view+': komin znika',await visible(chimney),false);
    check(mode+' '+scope+' '+view+': daszek znika',await visible(drawable),false);
    await equipment.click();await chimney.first().waitFor({state:'visible'});
    check(mode+' '+scope+' '+view+': przywraca się daszek',await visible(drawable),true);
   }
  }finally{await p.close();}
 }
} finally {await b.close();}
process.exitCode=fails?1:0;
