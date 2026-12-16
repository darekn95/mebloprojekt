/* Szafka RTV wisząca w ciągu dolnym: okno ma się zderzać z korpusem,
   nie z pustym prześwitem pod nim. Bez zmiany wymiarów formatek. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: Plan, szafka RTV wisząca w ciągu dolnym (paczka 48, bez osobnego numeru) — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - okno na 620 mm (na wysokości korpusu 550–900) — ostrzeżenie „zachodzi na okno”
   - okno na 100 mm (w prześwicie pod szafką) — bez ostrzeżenia
   - jedna bryła szafki na elewacji; brak błędów JS
   Słowa / decyzja użytkownika: wzór „Szafka RTV wisząca” (`opisy/ciagi.md`, 2026-11-22).
*/
import pw from './pw.mjs';
import assert from 'node:assert/strict';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const projekty=(z)=>({name:'QA wisząca w ciągu',active:0,rooms:[{id:'p1',name:'Pokój',plan:{v:1,sync:{R:4000},closed:true,points:[[0,0,'a'],[4000,0,'b'],[4000,3000,'c'],[0,3000,'d']].map(([x,y,id])=>({x,y,id,h:2600})),fixtures:[],openings:[{id:'O',wallId:'a',kind:'okno',at:60,w:500,h:200,z}],mounts:[{runId:'R',wallId:'a',at:0,reverse:false}]}}],runs:[{id:'R',name:'Ciąg RTV',roomId:'p1',wallW:4000,ceiling:2600,mountY:0,worktop:false,zabudowa:'szafa'}],items:[{roomId:'p1',runId:'R',cab:{name:'RTV wisząca w ciągu',W:640,H:350,D:430,back:'hdf',legs:{on:false},plinth:{on:false},wiszacaRtv:true,dolGorny:550,hangerMode:'listwa',levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}}]});
let fails=0;
try{
 for(const z of [100,620]){
  const c=await b.newContext({viewport:{width:1540,height:1100}}), p=await c.newPage();
  const js=[]; p.on('pageerror',e=>js.push(e.message));
  await p.addInitScript(proj=>{localStorage.setItem('mp-tryb','szczegolowa');if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));},projekty(z));
  await p.goto(url);
  const gl=await p.locator('[data-el="makieta-szafka"][data-idx="0"]').evaluateAll(gs=>gs.map(g=>({t:g.getAttribute('transform'),p:g.parentElement.getAttribute('transform'),title:g.querySelector('title')?.textContent})));
  await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
  const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
  await d.getByRole('button',{name:/^Ściana 1 ·/}).click();
  const geo=await d.locator('[data-el="plan-elewacja-szafka"]').first().evaluate(g=>({name:g.querySelector('title').textContent,rects:[...g.querySelectorAll(':scope>rect')].map(r=>[Number(r.getAttribute('y')),Number(r.getAttribute('height'))])}));
  const warn=await d.locator('[aria-live="polite"] p').allTextContents();
  console.log(JSON.stringify({z,gl,geo,warn,js}));
  const ok=geo.name.endsWith('550–900 mm')&&geo.rects.length===1&&warn.some(w=>w.includes('zachodzi na okno'))===(z===620)&&!js.length;
  console.log((ok?'  OK   ':'  BLAD ')+'okno na '+z+' mm: prześwit a kolizja RTV');
  fails+=!ok;
  await c.close();
 }
} finally {await b.close();}
process.exitCode=fails?1:0;
