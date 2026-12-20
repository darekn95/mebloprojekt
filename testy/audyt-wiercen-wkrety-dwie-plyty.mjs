/* WI65-04 — plan skręcenia pary przegród na styku (dwie płyty obok siebie, skręcone wkrętami 4 × 30 przez obie).
   Decyzja użytkownika (DECYZJE.md, 2026-12-15, 5 i 6 runda): miejsca wkrętów jak dotąd (przy dole i górze poziomu,
   z przodu i z tyłu; w grubości półki, gdy półka do 300 mm od dołu / góry), ale tam, gdzie dwa wypadały w jednym
   miejscu („×2” na rysunku), jest JEDEN wkręt — bez „rozstawu zastępczego” przy rogach:
     zwykła 720 × 560 — 4 wkręty; niska 300 × 560 z półką — 2 (na wysokości półki, z przodu i z tyłu);
     płytka 720 × 100 — 2 (u dołu i u góry, w jednej osi głębokości); niska i płytka 240 × 140 z półką — 1.
   Darek 2026-12-16 („Połącz bliskie w 1”): osie bliżej niż 20 mm — też jeden wkręt, w środku (720 × 110, 300 × 150 —
   sprawdza `funkcje.mjs`).
   Sprawdza: liczbę i położenie osi na płycie (od przodu), brak dwóch wkrętów w jednym miejscu, osie w granicach płyty,
   dopisek „jeden wkręt zamiast N” i kolejność montażu przy półce („wkręcić przed włożeniem półki”), brak błędu
   „za mało miejsca” (wcześniejsza poprawka GPT go zgłaszała) i brak błędów JS. */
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
  for (const [H,D,shelf] of [[720,560,true],[300,560,true],[720,100,false],[240,140,true]]) {
    const col = {kind:'open', w:null, doors:0, shelfTargets:shelf?[null,null]:[null]};
    const cab = {name:'Scalone dwie szafki', W:900, H,D,shelfMount:'pins', levels:[{h:null,cols:[{...col,przegrodaPodw:true},{...col,shelfTargets:[null]}]}]};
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
    const rows=(await p.evaluate(()=>window.__holes)).filter(r=>r.type==='wkręt łączący przegrody');
    const osie=rows.flatMap(r=>{
      const m=r.note.match(/^(-?\d+(?:\.\d)?) mm od (przedniej|tylnej) krawędzi płyty/);
      if(!m) throw Error(r.note);
      const z=m[2]==='przedniej'?+m[1]:D-Number(m[1]);
      return r.ys.split(',').map(y=>[+y.trim(),z]);
    });
    const label=H+' x '+D+' / '+(shelf?'z półką':'bez półki');
    console.log(label,JSON.stringify(osie));
    const chce={'720x560':4,'300x560':2,'720x100':2,'240x140':1}[H+'x'+D];
    check(label+' — liczba wkrętów (decyzja: po 1 tam, gdzie było ×2)', osie.length, chce);
    check(label+' — każdy wkręt w innym miejscu płyty', new Set(osie.map(JSON.stringify)).size, osie.length);
    check(label+' — osie w granicach styku',osie.every(([y,z])=>y>0&&y<H&&z>0&&z<D),true);
    if (H===300) check(label+' — oba na wysokości półki, 70 mm od przodu i od tyłu', [new Set(osie.map(o=>o[0])).size, osie.map(o=>o[1]).sort((a,b)=>a-b)], [1,[70,D-70]]);
    if (D===100) check(label+' — u dołu i u góry, w jednej osi głębokości', [new Set(osie.map(o=>o[1])).size, new Set(osie.map(o=>o[0])).size], [1,2]);
    if (chce<4) check(label+' — dopisek „jeden wkręt zamiast …”', rows.every(r=>/jeden wkręt zamiast [24] — ich osie wypadają w tym samym miejscu/.test(r.note)), true);
    if (shelf && H<=300) check(label+' — przy półce: wkręcić przed włożeniem półki', rows.every(r=>/wkręcić przed włożeniem półki/.test(r.note)), true);
    const uwagi=await p.evaluate(()=>document.body.innerText);
    check(label+' — bez błędu „za mało miejsca na … wkręty”', /za mało miejsca na cztery/i.test(uwagi), false);
    await p.close();
  }
  check('Brak błędów JS',errors,[]);
} finally { await b.close(); }
process.exitCode=fails?1:0;
