/* Usunięty ciąg nie może przekazać przypisania nowemu ciągowi o tym samym ID. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: DR65-23 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - usunięcie ciągu usuwa jego kotwicę i długość synchronizacji
   - Cofnij odtwarza oryginalną kotwicę
   - nowy ciąg z tym samym ID i „bez przypisania” nie dziedziczy ściany; Plan pokazuje tylko zachowaną kotwicę
   - stary zapis z osieroconą kotwicą też nie przypisuje nowego ciągu
   - brak błędów JS
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import pw from './pw.mjs';
const URL=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await pw.chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const p=await b.newPage({viewport:{width:1450,height:1000}});
p.setDefaultTimeout(7500);
let fail=0; const err=[];
p.on('pageerror',e=>err.push(e.message));
const ok=(n,c,more='')=>{if(!c)fail++;console.log(c?'  OK  ':'  BLAD',n,more);};
const proj={name:'QA przydział nowego ciągu',active:0,rooms:[{id:'p1',name:'Kuchnia',plan:{
 v:1,closed:true,points:[[0,0],[3500,0],[3500,3000],[0,3000]].map(([x,y],i)=>({id:'s'+i,x,y,h:2600})),
 fixtures:[],openings:[],mounts:[{runId:'c1',wallId:'s0',at:330,reverse:false},{runId:'c2',wallId:'s1',at:0,reverse:false}],sync:{c1:3500,c2:3000},pierwszy:'plan'}}],
 runs:[{id:'c1',name:'Usuwany',roomId:'p1',wallW:3500,offset:330,worktop:true},{id:'c2',name:'Zostaje',roomId:'p1',wallW:3000,offset:0,worktop:true}],
 items:[{runId:'c1',roomId:'p1',cab:{name:'A',W:600,H:720,D:560}},{runId:'c2',roomId:'p1',cab:{name:'B',W:580,H:720,D:560}}]};
const btn=n=>p.getByRole('button',{name:n,exact:true});
const st=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
const bar=async()=>{if(!(await p.locator('[data-el="pasek-ciagow-lista"]').isVisible()))await p.locator('[data-el="pasek-ciagow"]').click();};
const c1=()=>p.getByTitle('Usuń ten ciąg razem z jego szafkami',{exact:true}).first();
try {
 await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','techniczny');},proj);
 await p.goto(URL,{waitUntil:'networkidle'}); await bar();
 await c1().click();
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).runs.length===1);
 const del=await st();
 ok('usuwanie usuwa kotwicę i długość synchronizacji tylko starego ciągu',del.rooms[0].plan.mounts.length===1&&!Object.hasOwn(del.rooms[0].plan.sync||{},'c1')&&del.rooms[0].plan.sync?.c2===3000,JSON.stringify(del.rooms[0].plan.mounts));
 await p.getByTitle('Cofnij (Ctrl+Z)',{exact:true}).click();
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).runs.length===2);
 ok('Cofnij odtwarza oryginalną kotwicę',(await st()).rooms[0].plan.mounts.some(x=>x.runId==='c1'&&x.at===330));
 await bar(); await c1().click();
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).runs.length===1);
 await bar(); await p.locator('button[title^="Nowy ciąg —"]').click();
 const wiz=p.locator('[data-el="kreator-rogu"]');
 await wiz.getByRole('button',{name:'Osobny ciąg',exact:true}).click();
 await wiz.locator('[data-el="kreator-sciana-planu"]').selectOption('');
 await btn('Utwórz ciąg').click();
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).runs.length===2);
 const nowe=await st();
 ok('odtworzone ID nie odziedziczyło ściany, bo wybrano brak przypisania',nowe.runs.some(x=>x.id==='c1'&&x.name!=='Usuwany')&&!nowe.rooms[0].plan.mounts.some(x=>x.runId==='c1'),JSON.stringify(nowe.rooms[0].plan.mounts));
 await btn('Plan pomieszczenia').click();
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 await d.getByLabel('Wybrana ściana',{exact:true}).selectOption({index:1});
 const bound=await d.locator('[data-el="plan-przypiety"]').allTextContents();
 ok('Plan pokazuje tylko zachowaną kotwicę, nie przywraca usuniętej',bound.length===1&&bound[0].includes('Zostaje'),JSON.stringify(bound));
 const stary={...proj,active:0,runs:[proj.runs[1]],items:[proj.items[1]]};
 await p.evaluate(q=>localStorage.setItem('szafki:projekt',JSON.stringify(q)),stary);
 await p.reload({waitUntil:'networkidle'});
 await bar(); await p.locator('button[title^="Nowy ciąg —"]').click();
 await wiz.getByRole('button',{name:'Osobny ciąg',exact:true}).click();
 await wiz.locator('[data-el="kreator-sciana-planu"]').selectOption('');
 await btn('Utwórz ciąg').click();
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).runs.length===2);
 ok('stary zapis z osieroconą kotwicą też nie przypisuje nowego ciągu',!(await st()).rooms[0].plan.mounts.some(x=>x.runId==='c1'));
 ok('bez błędów JS',!err.length,err.join(';'));
}finally{await b.close();}
process.exitCode=fail?1:0;
