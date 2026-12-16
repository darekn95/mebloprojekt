/* DR65-19: przy drzwiach elewacja 2D nie zastępuje odległości od ściany.
   Oddziel kolizję w otworze, ostrzeżenie w pasie przejścia i wolne przejście. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: DR65-19 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - szafka przy ścianie (0 mm) w otworze drzwi — kolizja w otworze
   - szafka odsunięta o 350 mm — ostrzeżenie „stoi w przejściu przed otworem” (pas przejścia)
   - szafka odsunięta o 930 mm — bez uwag
   - brak błędów JS
   Słowa / decyzja użytkownika: „Szerokość skrzydła (Polecane)” (`DECYZJE.md` 2026-12-13, „Plan: przejście przed drzwiami”).
*/
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
let failures=0;
try{
 for(const gap of [0,350,930]){
 const fixture={name:'QA odstęp od drzwi',active:0,rooms:[{id:'p1',name:'Pokój',plan:{v:1,sync:{R:4000},closed:true,points:[[0,0,'a'],[4000,0,'b'],[4000,3000,'c'],[0,3000,'d']].map(([x,y,id])=>({x,y,id,h:2600})),fixtures:[],openings:[{id:'O',wallId:'a',kind:'drzwi',at:0,w:800,h:2050,z:0,opaska:0,skrzydlo:{zawiasy:'lewe',kierunek:'na-zewnatrz',w:745}}],mounts:[{runId:'R',wallId:'a',at:0,reverse:false}]}}],runs:[{id:'R',name:'Ciąg QA',roomId:'p1',wallW:4000,ceiling:2600,worktop:false,wallGap:{bottom:gap,top:gap}}],items:[{roomId:'p1',runId:'R',cab:{name:'Odsunięta',W:600,H:720,D:550,back:'hdf',legs:{on:false},plinth:{on:false},levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}}]};
 const c=await b.newContext({viewport:{width:1540,height:1100}}),p=await c.newPage();const js=[];p.on('pageerror',e=>js.push(e.message));
 await p.addInitScript(proj=>{localStorage.setItem('mp-tryb','szczegolowa');if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));},fixture);
 await p.goto(url);await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'}), poly=d.locator('[data-el="plan-2d-szafka"]').first();await poly.waitFor();
 const depths=await poly.evaluate(g=>g.getAttribute('points').trim().split(/[,\s]+/).map(Number).filter((_,i)=>i%2));
 const w=(await d.locator('[aria-live="polite"] p').allTextContents()).join(' ');
 const typ=/zachodzi na otwór|wchodzi w otwór/i.test(w)?'otwór':/stoi w przejściu/.test(w)?'pas':'brak';
 const ok=Math.abs(Math.min(...depths)-gap)<=3&&typ===({0:'otwór',350:'pas',930:'brak'})[gap]&&!js.length;
 failures+=!ok;
 console.log((ok?'  OK   ':'  BLAD ')+JSON.stringify({gap,depths,typ,w,js}));
 await c.close();
 }
} finally{await b.close()}
process.exitCode=failures?1:0;
