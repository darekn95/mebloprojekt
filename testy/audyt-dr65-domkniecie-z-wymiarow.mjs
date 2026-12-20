/* DR65-17: ostatnia ściana z wymiarów projektu ma zamknąć geometrię,
   zachować nazwę i wysokość, przypiąć samodzielny ciąg. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: DR65-17 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - odcinek 3000 mm z wymiarów projektu domyka czworobok
   - ostatnia ściana zachowuje nazwę, wysokość (2435 mm) i przypisanie samodzielnego ciągu
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import pw from './pw.mjs';
import assert from 'node:assert/strict';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
try{
 const p=await b.newPage({viewport:{width:1540,height:1100}});
 const js=[]; p.on('pageerror',e=>js.push(e.message));
 const proj={name:'QA ściana zamykająca',active:0,rooms:[{id:'p1',name:'Pokój',plan:{v:1,closed:false,points:[[0,0,'a'],[4000,0,'b'],[4000,3000,'c'],[0,3000,'d']].map(([x,y,id])=>({x,y,id,h:2600})),fixtures:[],openings:[],mounts:[]}}],runs:[{id:'R',name:'Ściana z istniejącego ciągu',roomId:'p1',wallW:3000,ceiling:2435,worktop:false,zabudowa:'kuchnia'}],items:[{roomId:'p1',runId:'R',cab:{name:'Szafka do przypięcia',W:600,H:720,D:550,levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}}]};
 await p.addInitScript(proj=>{localStorage.setItem('mp-tryb','szczegolowa');if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));},proj);
 await p.goto(url);
 await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 const btn=(name)=>d.getByRole('button',{name,exact:true});
 await d.getByLabel('Wymiary ściany z projektu',{exact:true}).selectOption('R');
 assert.equal(await d.getByLabel('Długość (mm)',{exact:true}).inputValue(),'3000');
 assert.equal(await d.getByLabel('Wysokość bazowa nowej ściany (mm)',{exact:true}).inputValue(),'2435');
 await btn('W prawo').click();
 await btn('Dodaj odcinek').click();
 assert.equal(await d.locator('[data-el="plan-2d"] [data-plan-sciana] > line').count(),4);
 console.log('  OK   odcinek 3000 mm domyka czterobok');
 await btn('Zapisz plan').click();
 await d.waitFor({state:'hidden'});
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan.closed);
 const plan=await p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan);
 console.log(JSON.stringify({closing:plan.points[3],mounts:plan.mounts,js}));
 assert.equal(plan.points[3].name,'Ściana z istniejącego ciągu');
 assert.equal(plan.points[3].h,2435);
 assert.equal(plan.points[3].sourceRunId,'R');
 assert.equal(plan.mounts.find(x=>x.runId==='R')?.wallId,'d');
 assert.deepEqual(js,[]);
 console.log('  OK   ostatnia ściana przyjęła nazwę, 2435 mm i przypisanie ciągu');
} catch(e){console.error('  BLAD ściana zamykająca: '+e.message);process.exitCode=1;} finally {await b.close();}
