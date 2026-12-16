/* DR65-16: przekątna dotyczy poprzedniej i właśnie dodawanej ściany.
   Po dodaniu nie może wpływać na wymiary trzeciej ściany. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: DR65-16 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - przekątna 5000 mm ustala drugi odcinek 3000 mm
   - trzeci odcinek ma 1500 mm i 90°, nie dziedziczy przekątnej
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import pw from './pw.mjs';
import assert from 'node:assert/strict';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
try{
 const p=await b.newPage({viewport:{width:1540,height:1100}});
 const js=[]; p.on('pageerror',e=>js.push(e.message));
 await p.addInitScript(()=>{localStorage.setItem('mp-tryb','szczegolowa');localStorage.setItem('szafki:projekt',JSON.stringify({name:'QA przekątna',active:0,rooms:[{id:'p1',name:'Pokój'}],runs:[],items:[]}));});
 await p.goto(url);
 await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 const btn=(name)=>d.getByRole('button',{name,exact:true});
 await btn('Dodaj punkt startowy').click();
 const len=d.getByLabel('Długość (mm)',{exact:true}), diag=d.getByLabel('Przekątna (mm, opcj.)',{exact:true});
 const walls=()=>d.locator('[data-el="plan-2d"] [data-plan-sciana] > line').evaluateAll(a=>a.map(e=>['x1','y1','x2','y2'].map(k=>Number(e.getAttribute(k)))));
 await len.fill('4000');
 await btn('Dodaj odcinek').click();
 await len.fill('3000');
 await diag.fill('5000');
 await btn('Dodaj odcinek').click();
 assert.deepEqual((await walls()).slice(0,2),[[0,0,4000,0],[4000,0,4000,3000]]);
 console.log('  OK   przekątna 5000 ustala drugi odcinek 3000');
 const stara=await diag.inputValue();
 await len.fill('1500');
 await btn('W prawo').click();
 await btn('Dodaj odcinek').click();
 const g=await walls(), msg=await d.locator('[aria-live="polite"]').allTextContents();
 console.log(JSON.stringify({g,stara,msg,js}));
 assert.equal(stara,'','poprzednia przekątna nie zostaje w formularzu');
 assert.deepEqual(g,[[0,0,4000,0],[4000,0,4000,3000],[4000,3000,2500,3000]]);
 assert.deepEqual(js,[]);
 console.log('  OK   trzeci odcinek ma 1500 mm i 90°, nie dziedziczy przekątnej');
} catch(e){console.error('  BLAD przekątna: '+e.message);process.exitCode=1;} finally {await b.close();}
