/* PDF: dla krótkiej i wysokiej wąskiej szafki pierwsza kartka zawiera cztery widoki. */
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
   const file=path.join(process.env.PDF_AUDIT_DIR||tmp,'szafka-'+W+'.pdf');
   await p.pdf({path:file,preferCSSPageSize:true,printBackground:true});
   const txt=execFileSync('pdftotext',['-f','1','-l','1','-layout',file,'-'],{encoding:'utf8'});
   const wanted=['Widok zamknięty','Widok otwarty','Widok z góry','Widok z tyłu'], got=wanted.filter(s=>txt.includes(s));
   const ok=got.length===wanted.length;
   if(!ok)bad++;
   console.log((ok?'  OK  ':'  BLAD ')+W+'×'+H+' '+JSON.stringify({got,...info}));
  } finally {await p.close();}
 }
} finally {await b.close();await fs.rm(tmp,{recursive:true,force:true});}
process.exitCode=bad?1:0;
