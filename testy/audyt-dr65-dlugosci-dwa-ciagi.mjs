/* DR65-13 — dwa ciągi na tej samej ścianie zostały zmienione na różne długości.
   Nie przyjmuj w ciszy wymiaru pierwszego ciągu. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: DR65-13 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - dwa ciągi przy tej samej ścianie zmienione na różne długości — obie wartości pokazane przed wyborem
   - „Zapisz plan” czeka na wybór wspólnej długości; po wyborze oba ciągi mają tę samą długość
   - brak błędów JS
   Słowa / decyzja użytkownika: reguła do potwierdzenia przez Darka (paczka 48, pytanie 2026-12-16) — do odpowiedzi oczekiwanie bez zmian.
*/
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={name:'QA dwa ciągi na ścianie',active:0,rooms:[{id:'p1',name:'Pokój',plan:{v:1,sync:{R1:4000,R2:4000},closed:true,points:[[0,0,'a'],[4000,0,'b'],[4000,3000,'c'],[0,3000,'d']].map(([x,y,id])=>({x,y,id,h:2600})),fixtures:[],openings:[],mounts:[{runId:'R1',wallId:'a',at:0,reverse:false},{runId:'R2',wallId:'a',at:0,reverse:false}]}}],runs:[{id:'R1',roomId:'p1',name:'Pierwszy',wallW:3800,ceiling:2600,worktop:false,offset:0,offsetFrom:'left'},{id:'R2',roomId:'p1',name:'Drugi',wallW:4300,ceiling:2600,worktop:false,offset:1500,offsetFrom:'left'}],
 items:['R1','R2'].map((runId,i)=>({roomId:'p1',runId,cab:{name:'Szafka '+i,W:600,H:720,D:550,levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}}))};
let errors=0;
const ok=(name,on,detail='')=>{if(!on)errors++;console.log((on?'  OK   ':'  BLAD ')+name+(detail?' — '+detail:''));};
const ctx=await b.newContext({viewport:{width:1600,height:1200}}), p=await ctx.newPage();p.setDefaultTimeout(9000);const js=[];p.on('pageerror',e=>js.push(e.message));
await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},fixture);
try{
 await p.goto(url,{waitUntil:'networkidle'});await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 const pts=await d.locator('[data-el="plan-2d-szafka"]').evaluateAll(gs=>gs.map(g=>g.dataset.ciag));
 ok('oba ciągi są przy tej samej ścianie i widoczne',pts.includes('R1')&&pts.includes('R2'),pts.join(','));
 const clash=d.locator('[data-el="plan-sprzeczne-dlugosci"]');
 const txt=(await clash.allTextContents()).join(' ');
 ok('DR65-13: obie zmienione wartości pokazane przed wyborem',txt.includes('3800')&&txt.includes('4300'),txt||(await d.locator('[data-el="plan-pytanie-naprzeciw"]').allTextContents()).join(' '));
 if(await clash.count()){
   const save=d.getByRole('button',{name:'Zapisz plan',exact:true});
   ok('zapis czeka na wybór wspólnej długości',await save.isDisabled());
   await clash.getByRole('button',{name:'Użyj 4300 mm',exact:true}).click();
   await d.getByRole('button',{name:'Tak — kąty proste zostają',exact:true}).click();
   await save.click();
   await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).runs.every(r=>r.wallW===4300));
   ok('po wyborze oba ciągi zapisują tę samą długość',true);
 }
 ok('brak błędów JS',!js.length,js.join(';'));
}finally{await ctx.close();await b.close()}
process.exitCode=errors?1:0;
