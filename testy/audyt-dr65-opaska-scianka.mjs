/* DR65-21: opaska drzwi i ścianka stojąca obok otworu.
   Nie myl blokady przejścia z kolizją ruchu skrzydła. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: DR65-21 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - ścianka działowa wchodząca na opaskę (60 mm) — „Kolizja fizyczna … wchodzi na opaskę”
   - ścianka obok opaski i ten sam układ bez opaski — bez kolizji
   - nie mylić blokady przejścia z kolizją ruchu skrzydła; brak błędów JS
   Słowa / decyzja użytkownika: „60 mm (Polecane)” (`DECYZJE.md` 2026-12-13, „Plan: opaska drzwi”).
*/
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
let failures=0;
try{
 for(const [at,opaska] of [[925,60],[850,60],[925,0]]){
 const fixture={name:'QA przejście przy działowej',active:0,rooms:[{id:'p1',name:'Pokój',plan:{v:1,closed:true,points:[[0,0,'a'],[4000,0,'b'],[4000,3000,'c'],[0,3000,'d']].map(([x,y,id])=>({x,y,id,h:2600})),fixtures:[{id:'P',wallId:'a',kind:'partition',at,w:50,z:0,h:2200,angle:90,depth:400}],openings:[{id:'O',wallId:'a',kind:'drzwi',at:1000,w:800,h:2050,z:0,opaska,skrzydlo:{zawiasy:'lewe',kierunek:'na-zewnatrz',w:745}}],mounts:[]}}],runs:[],items:[{roomId:'p1',runId:null,cab:{name:'Szafka nieprzypięta',W:600,H:720,D:550,levels:[{h:null,cols:[{kind:'doors',doors:1}]}]}}]};
 const c=await b.newContext({viewport:{width:1540,height:1100}}),p=await c.newPage();const js=[];p.on('pageerror',e=>js.push(e.message));
 await p.addInitScript(proj=>{localStorage.setItem('mp-tryb','szczegolowa');if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));},fixture);
 await p.goto(url);await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 const shape=d.locator('[data-el="plan-2d-scianka"] polygon').first();
 const pts=await shape.getAttribute('points',{timeout:5000});
 const w=(await d.locator('[aria-live="polite"] p').allTextContents()).join(' ');
 const hit=/ściank[aę] działow[aą].+opaskę/i.test(w);
 const ok=pts&&hit===(at===925&&opaska===60)&&!/skrzydło drzwi.+uderza/i.test(w)&&!js.length;
 failures+=!ok;
 console.log((ok?'  OK   ':'  BLAD ')+JSON.stringify({at,opaska,pts,hit,w,js}));
 await c.close();
 }
} finally{await b.close()}
process.exitCode=failures?1:0;
