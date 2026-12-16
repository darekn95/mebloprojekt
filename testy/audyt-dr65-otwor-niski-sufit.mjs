/* DR65-22: lokalne obniżenie nad otworem, odrębne od wysokości całej ściany.
   Nie myl blokady przejścia z kolizją ruchu skrzydła. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: DR65-22 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - lokalne obniżenie sufitu (1900 mm) nad otworem drzwi — „Kolizja fizyczna … wchodzi w otwór”
   - obniżenie obok otworu i obniżenie 2100 mm — bez kolizji
   - brak błędów JS
   Słowa / decyzja użytkownika: reguła do potwierdzenia przez Darka (paczka 48, pytanie 2026-12-16) — do odpowiedzi oczekiwanie bez zmian.
*/
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
let failures=0;
try{
 for(const [at,z] of [[1100,1900],[100,1900],[1100,2100]]){
 const fixture={name:'QA przejście przy działowej',active:0,rooms:[{id:'p1',name:'Pokój',plan:{v:1,closed:true,points:[[0,0,'a'],[4000,0,'b'],[4000,3000,'c'],[0,3000,'d']].map(([x,y,id])=>({x,y,id,h:2600})),fixtures:[{id:'P',wallId:'a',kind:'soffit',at,w:200,z,h:1,angle:90,depth:600}],openings:[{id:'O',wallId:'a',kind:'drzwi',at:1000,w:800,h:2050,z:0,opaska:0,skrzydlo:{zawiasy:'lewe',kierunek:'na-zewnatrz',w:745}}],mounts:[]}}],runs:[],items:[{roomId:'p1',runId:null,cab:{name:'Szafka nieprzypięta',W:600,H:720,D:550,levels:[{h:null,cols:[{kind:'doors',doors:1}]}]}}]};
 const c=await b.newContext({viewport:{width:1540,height:1100}}),p=await c.newPage();const js=[];p.on('pageerror',e=>js.push(e.message));
 await p.addInitScript(proj=>{localStorage.setItem('mp-tryb','szczegolowa');if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));},fixture);
 await p.goto(url);await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 const shape=d.locator('[data-el="plan-2d-element"] polygon').first();
 const pts=await shape.getAttribute('points',{timeout:5000});
 const w=(await d.locator('[aria-live="polite"] p').allTextContents()).join(' ');
 const hit=/obniżeni[ea].+(?:wchodzi|nachodzi).+otwór drzwiowy/i.test(w);
 const ok=pts&&hit===(at===1100&&z===1900)&&!/skrzydło drzwi.+uderza/i.test(w)&&!js.length;
 failures+=!ok;
 console.log((ok?'  OK   ':'  BLAD ')+JSON.stringify({at,z,pts,hit,w,js}));
 await c.close();
 }
} finally{await b.close()}
process.exitCode=failures?1:0;
