import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('./vendorpkg/package.json',import.meta.url))('playwright');
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const check=(label,v)=>{assert.ok(v,label);console.log('  OK   '+label)};
const run=(id,name,roomId)=>({id,name,roomId,wallW:3000,gap:0,worktop:false});
const cab=(runId,roomId,name)=>({runId,roomId,cab:{name,W:450,H:720,D:560,levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}});
const P={name:'Nawigacja szafek',active:0,rooms:[{id:'p1',name:'Kuchnia'},{id:'p2',name:'Salon'}],
 runs:[{...run('c1','Ściana 1','p1'),ceiling:2435},run('c2','Ściana 2','p1'),run('c3','Ściana salonu','p2')],
 items:[cab('c1','p1','Kuchnia A1'),cab('c2','p1','Kuchnia B1'),cab('c1','p1','Kuchnia A2'),cab('c3','p2','Salon A'),cab('c2','p1','Kuchnia B2'),cab(null,'p1','Kuchnia wolna')]};
try{
 const p=await b.newPage({viewport:{width:1360,height:950}});
 p.setDefaultTimeout(7500);
 const jsErrors=[];p.on('pageerror',e=>jsErrors.push(e.message));
 await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','szczegolowa')}},P);
 const btn=n=>p.getByRole('button',{name:n,exact:true});
 const next=btn('Następna szafka'), prev=btn('Poprzednia szafka');
 const selection=p.locator('[data-el="makieta-karta"] h3');
 const name=async()=>await selection.textContent();
 const scope=async v=>{await p.locator('[data-el="mak-ciag"] button').first().click();await p.locator(`[data-el="mak-ciag"] [data-v="${v}"]`).click()};
 await p.goto(process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html'));
 await next.waitFor();
 check('brak lewej strzałki na początku ciągu',await prev.isDisabled());
 const topWall=p.locator('[data-el="makieta-rysunek"] [data-el="sciana"]').first();
 check('pas ściany 80 zamiast 100, lico za meblami bez przesunięcia',await topWall.locator('rect').getAttribute('height')==='80'&&await topWall.locator('line').getAttribute('y1')==='0');
 const rysSuf=p.locator('[data-el="rysunek-sufit"][data-wysokosc="2435"]').first();
 check('kreski dwa razy gęściej: 34 kreski ukośne i linia sufitu',await rysSuf.locator('line').count()===35);

 await next.press('Enter');
 check('następna szafka w tym samym ciągu klawiaturą, nie kolejna w pliku',await name()==='Kuchnia A2'&&await next.isDisabled());
 await prev.click();
 check('powrót na poprzednią szafkę',await name()==='Kuchnia A1');
 await scope('c2');
 await next.click();
 check('jawnie wybrany inny ciąg: od razu pierwsza szafka z rysowanej ściany',await name()==='Kuchnia B1');
 await p.locator('[data-el="mak-panel-zwin"]').click();
 await next.click();
 check('strzałka działa po zwinięciu panelu',await name()==='Kuchnia B2'&&await next.isDisabled());
 await p.locator('[data-el="mak-panel-zwin"]').click();
 await scope('wszystkie');
 await next.click();
 check('we wszystkich ciągach dostępna też szafka wolnostojąca',await name()==='Kuchnia wolna'&&await next.isDisabled());
 await scope('szafka');
 await prev.click();
 check('w widoku jednej szafki da się przeglądać bieżące pomieszczenie',await name()==='Kuchnia B2');
 check('nie powstała nawigacja pomieszczeń',!(await p.getByRole('group',{name:'Przełączanie pomieszczeń'}).count()));
 check('brak błędów JS',jsErrors.length===0);
} finally { await b.close(); }
