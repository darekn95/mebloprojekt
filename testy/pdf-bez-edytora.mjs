import assert from 'node:assert/strict';
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL || 'http://127.0.0.1:5205/mebloprojekt-app.html';
const fixture={
 name:'Kuchnia PDF QA',active:0,rooms:[{id:'p',name:'Kuchnia'}],
 runs:[{id:'k',roomId:'p',name:'Ściana 1',worktop:true,zabudowa:'kuchnia',wallW:4100}],
 items:[{roomId:'p',runId:'k',cab:{name:'Mikrofala QA',W:600,H:720,D:550,naBlacie:[{typ:'mikrofala',rozm:'20'}],levels:[{h:null,cols:[{kind:'doors',doors:2,shelfTargets:[null]}]}]}}]
};
const snapshot=()=>{const r=document.querySelector('.print-only'), app=r.parentElement;
 return { first:r.querySelector('.rp-page').textContent, editor:getComputedStyle(document.querySelector('[data-el=makieta], main')).display,
  visible:[...app.children].filter(e=>getComputedStyle(e).display!=='none').map(e=>[e.tagName,e.className]), report:getComputedStyle(r).display };
};
const check=(x,mode)=>{
 assert.match(x.first,/Kuchnia PDF QA/);
 assert.equal(x.report,'block');
 assert.equal(x.editor,'none',`wydruk ${mode} nie może pokazywać panelu edytora`);
 assert.equal(x.visible.length,1,`druk ma tylko raport: ${JSON.stringify(x.visible)}`);
};
try{
 for(const mode of ['szczegolowa','prosta','techniczny']){
  const p=await b.newPage({viewport:{width:1500,height:950}});p.setDefaultTimeout(7500);
  await p.addInitScript(({fixture,mode})=>{localStorage.setItem('mp-tryb',mode);localStorage.setItem('szafki:projekt',JSON.stringify(fixture));},{fixture,mode});
  await p.goto(app);
  const a=p.locator('[data-el=makieta]');
  if(mode!=='techniczny')await a.waitFor();
  await p.emulateMedia({media:'print'});
  await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
  await p.locator('.print-only').waitFor();
  const first=await p.evaluate(snapshot);
  check(first,mode+' Ctrl+P');
  if(process.env.PDF_QA && mode==='szczegolowa'){await p.pdf({path:process.env.PDF_QA,printBackground:true,preferCSSPageSize:true});}
  await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
  await p.locator('.print-only').waitFor({state:'detached'});
  await p.emulateMedia({media:'screen'});
  if(mode!=='techniczny')await a.waitFor();
  // Przycisk drukowania: klik na ekranie, a CSS druku sprawdzamy w synchronicznym window.print.
  const button=p.getByRole('button',{name:'Zestawienie PDF',exact:true});
  await button.waitFor();
  await p.evaluate(fn=>{window.print=()=>{
    // CDP media ustawiane jest przed kliknięciem; tymczasowo zasymuluj tylko regułę @media print.
    const style=[...document.querySelector('.print-only').querySelectorAll('style')].find(x=>x.textContent.includes('@media print'));
    style.textContent=style.textContent.replace('@media screen','@media not all').replace('@media print','@media all');
    window.__drukSnap=eval(fn)();
  };},'('+snapshot.toString()+')');
  await button.click();
  await p.waitForFunction(()=>window.__drukSnap);
  check(await p.evaluate(()=>window.__drukSnap),mode+' guzik');
  if(mode!=='techniczny')await a.waitFor();
  await p.close();console.log('OK: '+mode+', tylko zestawienie przy Ctrl+P i przycisku, powrót do edytora');
 }
} finally { await b.close(); }
