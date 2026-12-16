/* Trójkąty z jednej strony muszą trafić w cofniętą płytę. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: WI65-03 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - przegroda cofnięta o 0 i 120 mm: półka po jednej stronie, dwa trójkąty, wszystkie otwory na płycie
   - 480 mm cofnięcia: żadnych niewykonalnych wierceń i widoczna uwaga o braku miejsca (rodzaj — błąd — sprawdza `funkcje.mjs`)
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const app=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const errors=[]; let fails=0;
function check(name,got,want) {
  try { assert.deepEqual(got,want); console.log('  OK  ',name,JSON.stringify(got)); }
  catch { fails++; console.log('  BLAD',name,JSON.stringify(got),'oczekiwano',JSON.stringify(want)); }
}
try {
  for (const cof of [0,120,480]) {
    const col = {kind:'doors', w:null, doors:1, shelfTargets:[null,null]};
    const cab = {name:'Dwie kolumny', W:900, H:720, D:560, shelfMount:'trojkaty', przegrodyCof:cof, levels:[{h:null,cols:[col,{...col,shelfTargets:[null],hinge:'right'}]}]};
    const fixture={name:'QA plan wierceń',active:0,prices:{},runs:[],items:[{cab}]};
    const p=await b.newPage({viewport:{width:1500,height:1000}});
    p.on('pageerror',e=>errors.push(e.message));
    p.setDefaultTimeout(7500);
    await p.goto(app,{waitUntil:'networkidle'});
    await p.evaluate(f=>{localStorage.clear();localStorage.setItem('szafki:projekt',JSON.stringify(f));},fixture);
    await p.reload({waitUntil:'networkidle'});
    await p.waitForTimeout(700);
    const sz=p.getByRole('button',{name:'Szafka',exact:true});
    if(await sz.count()) await sz.first().click();
    await p.evaluate(()=>{window.__holes=null; window.print=()=>{
      const table=[...document.querySelectorAll('.print-only table')].find(t=>t.querySelector('thead')?.textContent.includes('Otwory pod'));
      let panel='';
      window.__holes=[...(table?.querySelectorAll('tbody tr')||[])].map(tr=>{
        const [part,type,ys,note]=[...tr.cells].map(td=>td.textContent.trim());
        if (part) panel=part;
        return {panel,type,ys,note};
      });
    };});
    await p.getByRole('button',{name:'Zestawienie PDF',exact:true}).first().click();
    await p.waitForFunction(()=>window.__holes!==null);
    const rows=(await p.evaluate(()=>window.__holes)).filter(r=>r.type==='trójkąt meblowy'&&r.panel==='Przegroda 1');
    const tag=cof+' mm cofnięcia';
    if (cof === 480) {
      check(tag+' — brak niewykonalnych wierceń przegrody', rows.length, 0);
      check(tag+' — widoczny błąd o braku miejsca (rodzaj błędu sprawdza funkcje.mjs)', /trójkąty półki na .{1,20} mm nie mieszczą się na cofniętej przegrodzie/.test(await p.locator('body').innerText()), true);
      await p.close(); continue;
    }
    check(tag+' — półka tylko po jednej stronie',rows.length===1,true);
    const pos=rows.map(r=>r.note.match(/(-?\d+(?:\.\d)?) i (-?\d+(?:\.\d)?) mm od przedniej/)?.slice(1).map(Number));
    check(tag+' — dwa trójkąty',pos.length===1&&pos.every(a=>a?.length===2),true);
    if(pos.length===1&&pos.every(a=>a?.length===2)){
      console.log(tag+' — osie w płycie',JSON.stringify(pos));
      check(tag+' — wszystkie otwory na płycie',pos.flat().every(z=>z>=20&&z<=560-cof-20),true);
    }
    await p.close();
  }
  check('Brak błędów JS',errors,[]);
} finally { await b.close(); }
process.exitCode=fails?1:0;
