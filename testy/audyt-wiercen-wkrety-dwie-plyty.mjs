/* Plan skręcenia pary przegród: cztery odrębne osie fizyczne. */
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
    check(label+' — cztery różne punkty w obu płytach', new Set(osie.map(JSON.stringify)).size,4);
    check(label+' — osie w granicach styku',osie.every(([y,z])=>y>0&&y<H&&z>0&&z<D),true);
    await p.close();
  }
  check('Brak błędów JS',errors,[]);
} finally { await b.close(); }
process.exitCode=fails?1:0;
