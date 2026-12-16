/* Kołki w cofniętej wspólnej przegrodzie na tej samej wysokości muszą się mijać w fizycznej płycie. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: WI65-02 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - przegroda cofnięta o 0 i 80 mm: obie strony na tej samej wysokości, po dwa kołki z każdej strony
   - wszystkie otwory na płycie
   - kołki z przeciwnych lic odległe o co najmniej 10 mm (mijanie)
   Słowa / decyzja użytkownika: mijanie kołków po obu stronach przegrody (`opisy/wiercenia.md`, `BLEDY.md` „Ustalone”).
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
  for (const cof of [0,80,120]) {
    const col = {kind:'doors', w:null, doors:1, shelfTargets:[null,null]};
    const cab = {name:'Dwie kolumny', W:900, H:720, D:560, shelfMount:'pins', przegrodyCof:cof, levels:[{h:null,cols:[col,{...col,hinge:'right'}]}]};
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
    const rows=(await p.evaluate(()=>window.__holes)).filter(r=>r.type==='kołek półki'&&r.panel==='Przegroda 1');
    const tag=cof+' mm cofnięcia';
    check(tag+' — obie strony i wysokość',rows.length===2 && rows[0].ys===rows[1].ys,true);
    const pos=rows.map(r=>r.note.match(/(-?\d+(?:\.\d)?) i (-?\d+(?:\.\d)?) mm od przedniej/)?.slice(1).map(Number));
    check(tag+' — dwa kołki na każdej stronie',pos.length===2&&pos.every(a=>a?.length===2),true);
    if(pos.length===2&&pos.every(a=>a?.length===2)){
      console.log(tag+' — osie w płycie',JSON.stringify(pos));
      check(tag+' — wszystkie otwory na płycie',pos.flat().every(z=>z>=20&&z<=560-cof-20),true);
      check(tag+' — kołki z przeciwnych lic odległe o min. 10 mm',pos[0].every(a=>pos[1].every(b=>Math.abs(a-b)>=10)),true);
    }
    await p.close();
  }
  check('Brak błędów JS',errors,[]);
} finally { await b.close(); }
process.exitCode=fails?1:0;
