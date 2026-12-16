/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; GPT nie dał nagłówka]
   Zgłoszenie: PDF65-01 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - krótka i długa notatka (nieprzerwany kod) w całości na pierwszej stronie PDF
   - cztery widoki w HTML wydruku, bez błędów JS
   - nagłówek bez poziomego przepełnienia
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const tmp=await fs.mkdtemp(path.join(os.tmpdir(),'mp-pdf-notatka-'));
const OUT=process.env.PDF_AUDIT_DIR||tmp;
let bad=0;
const check=(label,ok,extra='')=>{if(!ok)bad++;console.log((ok?'  OK  ':'  BLAD ')+label+(extra?' '+extra:''));};
try{
 for(const long of [false,true]){
  const code='DOKUMENTCNC'+('0123456789'.repeat(long?17:1))+'KONIECOPISU';
  const fx={wersja:2,name:'QA pierwszy wydruk',active:0,rooms:[{id:'p1',name:'Kuchnia'}],
    items:[{roomId:'p1',cab:{name:'Szafka z uwagą',W:600,H:720,D:560,note:'Instrukcja montażu:\n'+code,levels:[{h:null,cols:[{kind:'doors',doors:1,shelfTargets:[null]}]}]}}]};
  const p=await b.newPage({locale:'pl-PL',viewport:{width:718,height:1100}});
  p.setDefaultTimeout(7500);const js=[];p.on('pageerror',e=>js.push(e.message));
  await p.addInitScript(x=>{localStorage.setItem('mp-tryb','techniczny');if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(x));},fx);
  try{
   await p.goto(app,{waitUntil:'networkidle'});
   await p.locator('[data-mp-app]').waitFor();
   await p.emulateMedia({media:'print'});
   await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
   await p.locator('.rp-page').first().waitFor();
   const info=await p.locator('.rp-page').first().evaluate(s=>{const h=s.firstElementChild, r=h.getBoundingClientRect();return {w:r.width,scroll:h.scrollWidth,views:s.querySelectorAll('.rp-widok').length,p:s.textContent.includes('Instrukcja montażu:')};});
   const file=path.join(OUT,long?'dluga.pdf':'krotka.pdf');
   await p.pdf({path:file,preferCSSPageSize:true,printBackground:true});
   const txt=execFileSync('pdftotext',['-f','1','-l','1','-layout',file,'-'],{encoding:'utf8'});
   check((long?'Długa':'Krótka')+' notatka w całości na pierwszej stronie PDF',txt.replace(/\s/g,'').includes(code),JSON.stringify({w:info.w,scroll:info.scroll,koniec:txt.includes('KONIECOPISU')}));
   check('Cztery widoki obecne w HTML wydruku, bez błędów JS', info.views===4&&info.p&&!js.length);
   check('Nagłówek bez poziomego przepełnienia',info.scroll<=info.w+1);
  } finally {await p.close();}
 }
} finally {await b.close();await fs.rm(tmp,{recursive:true,force:true});}
process.exitCode=bad?1:0;
