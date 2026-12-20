/* DR65-18: domyślny skręt po imporcie zapisanych wymiarów nie może być 0° pierwszej ściany. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: DR65-18 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - import tworzy dwa zapisane odcinki
   - trzeci odcinek dostaje domyślne 90° (nie 0° pierwszej ściany) i trafia w oś startu
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('./vendorpkg/package.json',import.meta.url))('playwright');
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const check=(label,v)=>{assert.ok(v,label);console.log('  OK   '+label)};
const run=(id,name,wallW,ceiling)=>({id,name,roomId:'p1',gap:0,mountY:0,worktop:false,wallW,ceiling});
const cab=(runId)=>({runId,roomId:'p1',cab:{name:'Szafka '+runId,W:600,H:720,D:550,levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}});
const P={name:'Rysowanie',active:0,rooms:[{id:'p1',name:'Kuchnia'}],runs:[run('c1','Ściana 1',3006,2435),{...run('c2','Ściana 2',2595,null),corner:{of:'c1',at:'end',owner:'self'}}],items:[cab('c1'),cab('c2')]};
try{
 const p=await b.newPage({viewport:{width:1360,height:950}});p.setDefaultTimeout(7500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(proj=>{window.MP_PLAN_TEST=true;if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','szczegolowa')}},P);
 const btn=n=>p.getByRole('button',{name:n,exact:true});
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 const svg=d.locator('[data-el="plan-2d"]'), ghost=svg.locator('[data-el="plan-podglad-odcinka"]');
 const det=()=>d.getByText('Ścianki i elementy techniczne',{exact:true}).count();
 const xy=async(x,y)=>svg.evaluate((s,[x,y])=>{const q=s.createSVGPoint();q.x=x;q.y=y;const r=q.matrixTransform((s.querySelector('[data-el=plan-warstwa-rzutu]')||s).getScreenCTM());return [r.x,r.y]},[x,y]);
 await p.goto(process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html'));
 await btn('Plan pomieszczenia').click();
 await btn('Wczytaj wymiary z projektu').click();await btn('Użyj 2435 mm jako bazy').click();await btn('Wstaw ściany na plan').click();
 check('import tworzy dwa zapisane odcinki',await svg.locator('[data-plan-sciana] > line').count()===2);
 const kat=await d.getByLabel('Skręt względem poprzedniej ściany (°)',{exact:true}).inputValue();
 await d.getByLabel('Długość (mm)',{exact:true}).fill('3006');
 await btn('Dodaj odcinek').click();
 const linie=await svg.locator('[data-plan-sciana] > line').evaluateAll(a=>a.map(e=>['x1','y1','x2','y2'].map(k=>Number(e.getAttribute(k)))));
 console.log(JSON.stringify({kat,linie,errors}));
 assert.equal(kat,'90','import to nie pierwszy odcinek: domyślny skręt = 90°');
 assert.deepEqual(linie.at(-1),[3006,2595,0,2595]);
 assert.deepEqual(errors,[]);
 console.log('  OK   po imporcie trzeci odcinek ma domyślne 90° i trafia w oś startu');
}catch(e){console.error('  BLAD kąt po imporcie: '+e.message);process.exitCode=1;}finally{await b.close();}
