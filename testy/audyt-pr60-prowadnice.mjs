/* PR #60: brak półek nie gubi prowadnic, a różne cofnięcia nie dublują ich w PDF. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: PR #60 (półki −3 mm), punkt 4 `audyt/paczka-48/ODBIOR_AUDYTU_GPT.md` — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - kolumna bez półek — 2 prowadnice na zewnętrznym boku
   - kolumna z różnymi cofnięciami — 1 prowadnica na zewnętrznym boku; trzy szuflady łącznie — 6 prowadnic
   - osobne rzędy kołków dla półek 0 i 3 mm (50 / 53 i 510 mm od przedniej krawędzi)
   - brak błędów JS
   Słowa / decyzja użytkownika: półki −3 mm (`DECYZJE.md` 2026-12-13, #60).
*/
import pw from './pw.mjs';
const app=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const p=await b.newPage({viewport:{width:1450,height:1000}});
p.setDefaultTimeout(20000);
const errs=[]; p.on('pageerror',e=>errs.push(e.message));
let fail=0;
function ok(n,c,d=''){if(!c)fail++;console.log(c?'  OK  ':'  BLAD',n,d);}
const draw=n=>({kind:'drawers',drawers:Array.from({length:n},()=>({h:'auto'}))});
try {
 await p.goto(app,{waitUntil:'networkidle'});
 const fixture={name:'Sprawdzenie PR60',active:0,rooms:[{id:'p1',name:'Pokój'}],prices:{},
  items:[{roomId:'p1',cab:{name:'Mieszana 60',W:1000,H:1750,D:560,shelfExtraSetback:'auto',levels:[{h:null,cols:[
    {...draw(2),shelfTargets:[],w:470},
    {kind:'doors',doors:1,w:null,shelfTargets:[500,230,260,280,null],podzial:[0,2],segmenty:[draw(1),{kind:'doors',doors:1},{kind:'doors',doors:0}]}
  ]}]}}]};
 await p.evaluate(q=>{localStorage.clear();localStorage.setItem('szafki:projekt',JSON.stringify(q));localStorage.setItem('mp-tryb','techniczny');},fixture);
 await p.reload({waitUntil:'networkidle'});
 await p.evaluate(()=>{window.__pr60=null;window.print=()=>{
  const t=[...document.querySelectorAll('.rp-page table')].find(t=>t.querySelector('thead')?.textContent.includes('Otwory pod'));
  let panel='';
  window.__pr60=[...(t?.querySelectorAll('tbody tr')||[])].map(tr=>{ const [a,k,y,n]=[...tr.cells].map(e=>e.textContent.trim()); if(a)panel=a; return {panel,k,y,n}; });
 };});
 await p.getByRole('button',{name:'Zestawienie PDF',exact:true}).first().click();
 await p.waitForFunction(()=>window.__pr60!==null);
 const rows=await p.evaluate(()=>window.__pr60);
 const rails=rows.filter(q=>q.k==='prowadnica'), many=rs=>rs.reduce((a,r)=>a+r.y.split(',').length,0);
 ok('kolumna bez półek: 2 prowadnice na zewnętrznym boku',many(rails.filter(q=>q.panel==='Bok lewy'))===2,JSON.stringify(rails));
 ok('kolumna z różnymi cofnięciami: 1 prowadnica na zewnętrznym boku',many(rails.filter(q=>q.panel==='Bok prawy'))===1);
 ok('trzy szuflady łącznie: 6 prowadnic',many(rails)===6);
 const note=rows.filter(q=>q.k==='kołek półki').map(q=>q.n).join(' ');
 ok('osobne rzędy kołków dla półek 0 i 3 mm',/⌀5, 50 i/.test(note)&&/⌀5, 53 i/.test(note),note.slice(0,350));
 ok('brak błędów JS',!errs.length);
} finally { await b.close(); }
process.exitCode=fail?1:0;
