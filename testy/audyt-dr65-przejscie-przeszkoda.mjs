/* DR65-20: ścianka działowa w pasie przejścia przy drzwiach otwieranych na zewnątrz lub bez skrzydła.
   Nie myl blokady przejścia z kolizją ruchu skrzydła. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: DR65-20 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - ścianka działowa w pasie przejścia przy drzwiach (głębokość 1750) — ostrzeżenie
   - ścianka dalej niż pas (900) — bez ostrzeżenia
   - to samo przy samym przejściu (bez skrzydła)
   Słowa / decyzja użytkownika: „Szerokość skrzydła (Polecane)” (`DECYZJE.md` 2026-12-13, „Plan: przejście przed drzwiami”).
*/
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
let failures=0;
try{
 for(const [depth,kind] of [[1750,'drzwi'],[900,'drzwi'],[1750,'przejście']]){
 const fixture={name:'QA przejście przy działowej',active:0,rooms:[{id:'p1',name:'Pokój',plan:{v:1,closed:true,points:[[0,0,'a'],[4000,0,'b'],[4000,3000,'c'],[0,3000,'d']].map(([x,y,id])=>({x,y,id,h:2600})),fixtures:[{id:'P',wallId:'d',kind:'partition',at:2450,w:100,z:0,h:2200,angle:90,depth}],openings:[{id:'O',wallId:'a',kind,at:1000,w:800,h:2050,z:0,opaska:0,...(kind==='drzwi'?{skrzydlo:{zawiasy:'lewe',kierunek:'na-zewnatrz',w:745}}:{})}],mounts:[]}}],runs:[],items:[{roomId:'p1',runId:null,cab:{name:'Szafka nieprzypięta',W:600,H:720,D:550,levels:[{h:null,cols:[{kind:'doors',doors:1}]}]}}]};
 const c=await b.newContext({viewport:{width:1540,height:1100}}),p=await c.newPage();const js=[];p.on('pageerror',e=>js.push(e.message));
 await p.addInitScript(proj=>{localStorage.setItem('mp-tryb','szczegolowa');if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));},fixture);
 await p.goto(url);await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 const shape=d.locator('[data-el="plan-2d-scianka"] polygon').first();
 const pts=await shape.getAttribute('points',{timeout:5000});
 const w=(await d.locator('[aria-live="polite"] p').allTextContents()).join(' ');
 const hit=/Ścianka działowa.+w przejściu/i.test(w);
 const ok=pts&&hit===(depth===1750)&&!/skrzydło drzwi.+uderza/i.test(w)&&!js.length;
 failures+=!ok;
 console.log((ok?'  OK   ':'  BLAD ')+JSON.stringify({depth,kind,pts,hit,w,js}));
 await c.close();
 }
} finally{await b.close()}
process.exitCode=failures?1:0;
