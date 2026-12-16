/* Dwie odrębne płyty nie są dwoma licami jednej płyty (plan wierceń PDF). */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: WI65-01 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - wspólna płyta: równa wysokość półek, przedni i tylny otwór, przesunięcie (mijanie) 10 mm
   - dwie odrębne płyty (lewa / prawa): bez przesunięcia — to nie dwa lica jednej płyty
   Słowa / decyzja użytkownika: mijanie tylko na licach jednej płyty (`opisy/wiercenia.md`).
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
  for (const mount of ['pins','trojkaty']) for (const two of [false,true]) {
    const col = {kind:'doors', w:null, doors:1, shelfTargets:[null,null]};
    const cab = {name:'Dwie kolumny', W:900, H:720, D:560, shelfMount:mount, levels:[{h:null,cols:[{...col,przegrodaPodw:two},{...col,hinge:'right'}]}]};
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
    const all=await p.evaluate(()=>window.__holes); const rows=all.filter(r=>r.type===(mount==='pins'?'kołek półki':'trójkąt meblowy')&&r.panel.startsWith('Przegroda'));
    const tag=mount+' / '+(two?'dwie płyty':'wspólna płyta');
    check(tag+' — płyty',rows.map(r=>r.panel),two?['Przegroda 1 — lewa','Przegroda 1 — prawa']:['Przegroda 1','Przegroda 1']);
    check(tag+' — równa wysokość półek',rows.length===2 && rows[0].ys===rows[1].ys,true);
    const pos=rows.map(r=>r.note.match(/(\d+) i (\d+) mm od przedniej/)?.slice(1).map(Number));
    check(tag+' — przedni i tylny otwór',pos.length===2&&pos.every(a=>a?.length===2),true);
    if(pos.length===2&&pos.every(a=>a?.length===2))check(tag+' — przesunięcie tylko na wspólnej płycie',[pos[1][0]-pos[0][0],pos[0][1]-pos[1][1]],two?[0,0]:[10,10]);
    await p.close();
  }
  check('Brak błędów JS',errors,[]);
} finally { await b.close(); }
process.exitCode=fails?1:0;
