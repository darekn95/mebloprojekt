/* PDF: dla krótkiej i wysokiej wąskiej szafki pierwsza kartka zawiera cztery widoki. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: PDF65-02 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - dla szafek 600×720, 350×2400, 450×2400, 300×1950, 400×1100, 351×1380, 301×1200 pierwsza kartka A4 ma cztery widoki
   - (zamknięty, otwarty, z góry, z tyłu)
   - najmniejsze pismo w rzutach co najmniej 2,2 mm na papierze — nie mniej niż na zwykłej szafce 600×720 na `main` (pomiar Claude
     2026-12-16; przegląd paczki 48: rzuty wysokich szafek zmniejszone do 108 mm, a brakowało kontroli pisma)
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import {execFileSync} from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const tmp=await fs.mkdtemp(path.join(os.tmpdir(),'mp-pdf-rzuty-'));
let bad=0;
try{
 for(const [W,H,D] of [[600,720,560],[350,2400,600],[450,2400,350],[300,1950,480],[400,1100,550],[351,1380,560],[301,1200,480]]){
  const fx={wersja:2,name:'QA pierwszy wydruk',active:0,rooms:[{id:'p1',name:'Kuchnia'}],
    items:[{roomId:'p1',cab:{name:'Sprawdzenie czterech rzutów',W,H,D,note:'Sprawdzić położenie rury.',levels:[{h:null,cols:[{kind:'doors',doors:1,shelfTargets:[null]}]}]}}]};
  const p=await b.newPage({locale:'pl-PL',viewport:{width:718,height:1100}});p.setDefaultTimeout(7500);
  await p.addInitScript(x=>{localStorage.setItem('mp-tryb','techniczny');if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(x));},fx);
  try{
   await p.goto(app,{waitUntil:'networkidle'});await p.locator('[data-mp-app]').waitFor();
   await p.emulateMedia({media:'print'});
   await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
   await p.locator('.rp-page').first().waitFor();
   const info=await p.locator('.rp-page').first().evaluate(s=>({h:s.getBoundingClientRect().height,views:[...s.querySelectorAll('.rp-widok')].map(e=>[e.firstElementChild.textContent,Math.round(e.getBoundingClientRect().height)])}));
   // pomiar pisma przed zapisem PDF (po p.pdf strona wraca z trybu druku)
   const pismo=await p.locator('.rp-page').first().evaluate(s=>{const mm=190/s.getBoundingClientRect().width;let m=null;
     for(const t of s.querySelectorAll('.rp-widok svg text')){if(!t.textContent.trim())continue;const v=t.getBoundingClientRect().height/1.16*mm;if(m===null||v<m.mm)m={mm:+v.toFixed(2),t:t.textContent.trim().slice(0,20)};}
     return m;});
   const file=path.join(process.env.PDF_AUDIT_DIR||tmp,'szafka-'+W+'.pdf');
   await p.pdf({path:file,preferCSSPageSize:true,printBackground:true});
   const txt=execFileSync('pdftotext',['-f','1','-l','1','-layout',file,'-'],{encoding:'utf8'});
   const wanted=['Widok zamknięty','Widok otwarty','Widok z góry','Widok z tyłu'], got=wanted.filter(s=>txt.includes(s));
   const ok=got.length===wanted.length;
   if(!ok)bad++;
   console.log((ok?'  OK  ':'  BLAD ')+W+'×'+H+' '+JSON.stringify({got,...info}));
   // pismo w zmniejszonych rzutach (108 mm) nie mniejsze niż na zwykłej szafce: wysokość napisu w mm papieru
   // (pole napisu / 1,16, strona A4 z marginesami 10 mm = 190 mm treści). Pomiar Claude 2026-12-16: na `main` szafka 600×720
   // ma najmniejsze pismo ok. 2,3 mm (opisy „100”, „widok od tyłu”); cel `DRUK_PISMO_MM` 2,6 dotyczy podstawowych opisów
   const okP=!!pismo&&pismo.mm>=2.2;
   if(!okP)bad++;
   console.log((okP?'  OK  ':'  BLAD ')+W+'×'+H+' najmniejsze pismo w rzutach ≥ 2,2 mm (jak zwykła szafka na main) '+JSON.stringify(pismo));
  } finally {await p.close();}
 }
} finally {await b.close();await fs.rm(tmp,{recursive:true,force:true});}
process.exitCode=bad?1:0;
