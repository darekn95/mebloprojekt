// 2026-12-14: otwórz zapis, w którym wymiary arkusza zachowały się w materiale, a nie w spisie płyt.
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: ROZ65-02 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - Rozkrój zachowuje arkusz ze starszego zapisu (1000×800 ze starym ID, 3100×2100 z ID i bez)
   - PDF pokazuje ten sam arkusz
   - projekt nie skleja formatek z dwóch jawnie różnych formatów płyty
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const app=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const item=(name,H,D,arkusz,plyta)=>({roomId:'p1',cab:{name,W:580,H,D,back:'none',grainMatters:false,levels:[{h:null,cols:[{kind:'open',w:null,doors:0,shelfTargets:[]}]}]},
 mat:{board:{name:'Własna blacha testowa',decor:'Własna blacha testowa',thickness:18,color:'#d8c3a0',arkusz,...(plyta?{plyta}:{})}}});
let n=0;
function check(name,got,want){try{assert.deepEqual(got,want);console.log('  OK  ',name,got);}catch{console.log('  BLAD',name,JSON.stringify(got),'(oczekiwano '+JSON.stringify(want)+')');n++;}}
try {
 for(const [w,h,H,D,plyta,reject] of [[1000,800,1100,450,'legacy-id',true],[3100,2100,2850,400,'legacy-id',false],[3100,2100,2850,400,null,false]]){
  const p=await b.newPage({locale:'pl-PL',viewport:{width:1500,height:1000}});
  const fx={wersja:2,name:'QA arkusz ze starego pliku',active:0,rooms:[{id:'p1',name:'Kuchnia'}],items:[item('Szafka',H,D,{w,h},plyta)]};
  try {
   await p.addInitScript(f=>{localStorage.setItem('mp-tryb','techniczny');localStorage.setItem('szafki:projekt', JSON.stringify(f));},fx);
   await p.goto(app);await p.waitForFunction(()=>window.__audytRozkroj?.aktualny,{},{timeout:20000});
   const group=await p.evaluate(()=>{const g=window.__audytRozkroj.groups.find(g=>g.matLabel.includes('Własna blacha testowa'));return g&&{w:g.arkusz.w,h:g.arkusz.h,boki:g.rejected.filter(r=>r.name==='Bok').length};});
   check('Rozkrój zachowuje arkusz '+w+'×'+h+(plyta?' ze starym ID':' bez ID'),group,{w,h,boki:reject?2:0});
   await p.emulateMedia({media:'print'});await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
   const row=p.locator('.rp-page').getByRole('row').filter({hasText:/Własna blacha testowa/}).filter({has:p.locator('[data-el=pdf-arkuszy]')});
   await row.waitFor();check('PDF pokazuje ten sam arkusz',(await row.locator('td').nth(1).innerText()).startsWith(w+' × '+h+' mm'),true);
  } finally {await p.close();}
 }
 const p=await b.newPage({locale:'pl-PL',viewport:{width:1500,height:1000}});
 const fx={wersja:2,name:'QA dwa rozmiary',active:0,rooms:[{id:'p1',name:'Kuchnia'}],items:[
   item('Pierwsza',720,450,{w:1000,h:800},null),item('Druga',720,450,{w:1200,h:800},null)]};
 try {
  await p.addInitScript(f=>{localStorage.setItem('mp-tryb','techniczny');localStorage.setItem('szafki:projekt', JSON.stringify(f));},fx);
  await p.goto(app);await p.waitForFunction(()=>window.__audytRozkroj?.aktualny,{},{timeout:20000});
  const dims=await p.evaluate(()=>window.__audytRozkroj.groups.filter(g=>g.matLabel.includes('Własna blacha testowa')).map(g=>g.arkusz.w).sort((a,b)=>a-b));
  check('Projekt nie skleja formatek z dwóch jawnie różnych formatów płyty',dims,[1000,1200]);
 } finally {await p.close();}
} finally {await b.close();}
process.exitCode=n?1:0;
