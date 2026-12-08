import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('./vendorpkg/package.json',import.meta.url))('playwright');
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const check=(label,v)=>{assert.ok(v,label);console.log('  OK   '+label)};
const run=(id,name,wallW,ceiling)=>({id,name,roomId:'p1',gap:0,mountY:0,worktop:false,wallW,ceiling});
const cab=(runId,W)=>({runId,roomId:'p1',cab:{name:'Szafka '+runId,W,H:720,D:550,levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}});
const P={name:'Zapisane wymiary',active:0,rooms:[{id:'p1',name:'Kuchnia'}],
 runs:[run('c1','Ściana 1',3006,2435),{...run('c2','Ściana 2',2595,null),corner:{of:'c1',at:'end',owner:'self',cut:'prosty'}},run('c3','Ściana niezależna',4100,2470),run('c4','Ściana bez długości',null,2380)],
 items:[cab('c1',600),cab('c2',600),cab('c3',450),cab('c4',450)]};
try{
 const p=await b.newPage({viewport:{width:1360,height:950}});
 p.setDefaultTimeout(7500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(proj=>{window.MP_PLAN_TEST=true;if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','szczegolowa')}},P);
 const btn=n=>p.getByRole('button',{name:n,exact:true});
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 const preview=d.getByRole('region',{name:'Podgląd zapisanych wymiarów'});
 await p.goto(process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html'));
 await btn('Plan pomieszczenia').click();await btn('Wczytaj wymiary z projektu').click();
 check('podgląd pokazuje 3006 × 2435 oraz 2595 bez wysokości',(await preview.innerText()).includes('Ściana 1 · 3006 mm · 2435 mm wys.')&&(await preview.innerText()).includes('Ściana 2 · 2595 mm · brak wysokości'));
 const select=preview.getByLabel('Ściany do wczytania',{exact:true});
 check('niezależna ściana osobno, bez dopisania arbitralnego narożnika',(await select.locator('option').allInnerTexts()).join('|')==='Ściana 1 + Ściana 2|Ściana niezależna');
 check('podgląd sygnalizuje brakującą długość',(await preview.innerText()).includes('Ściany bez zapisanej długości: Ściana bez długości.'));
 await btn('Wstaw ściany na plan').click();
 check('bez potwierdzenia nie przyjmuje wysokości drugiej ściany',await preview.count()===1&&await d.getByText('Podaj wspólną wysokość dla ścian bez wpisanego sufitu.').isVisible());
 await btn('Użyj 2435 mm jako bazy').click();await btn('Wstaw ściany na plan').click();
 const got=await d.getByRole('list',{name:'Narysowane ściany'}).locator('li').allInnerTexts();
 check('wstawia dwa odcinki, bez zamykania obrysu',JSON.stringify(got)===JSON.stringify(['Ściana 1 · 3006 mm','Ściana 2 · 2595 mm'])&&await btn('Zamknij obrys').isVisible());
 await btn('Zapisz plan').click();
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan?.points.length===3);
 const saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
 const {plan,ceilingBase}=saved.rooms[0];
 check('narożnik 90° pochodzi z danych; ściana 2 dziedziczy bazę',!plan.closed&&ceilingBase===2435&&plan.points[1].hInherited&&JSON.stringify(plan.points.map(q=>[q.x,q.y,q.h]))===JSON.stringify([[0,0,2435],[3006,0,2435],[3006,2595,2435]]));
 check('oddzielna ściana i wymiary szafek zostały bez zmian',saved.runs[2].wallW===4100&&saved.runs[2].ceiling===2470&&saved.items.map(x=>x.cab.W).join(',')==='600,600,450,450');
 await p.reload();await btn('Plan pomieszczenia').click();
 check('po zapisie nie wyświetla przycisku nadpisania planu',!(await btn('Wczytaj wymiary z projektu').count()));
 check('brak błędów JS',errors.length===0);
} finally { await b.close(); }
