import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const { chromium }=createRequire(new URL('./vendorpkg/package.json',import.meta.url))('playwright');
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const ok=(name,got,details='')=>{assert.ok(got,name);console.log('  OK   '+name+(details?' | '+details:''));};
const plinth={on:true,height:100,mode:'under',setback:0};
const cabinet={name:'Dolna 720 + 100',W:600,H:720,D:560,plinth,levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]};
const APP=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={name:'Kontrola blatu',active:0,rooms:[{id:'p1',name:'Kuchnia'}],runs:[{id:'A',name:'Ciąg z blatem',roomId:'p1',gap:0,mountY:0,worktop:true,ceiling:2600,offset:0}],items:[{roomId:'p1',runId:'A',cab:cabinet}]};
async function setup(withRun){
 const ctx=await b.newContext({viewport:{width:1360,height:950}});
 const page=await ctx.newPage();page.setDefaultTimeout(7500);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(proj=>{window.MP_PLAN_TEST=true;localStorage.setItem('mp-tryb','techniczny');if(proj&&!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));},withRun?fixture:null);
 await page.goto(APP);const btn=n=>page.getByRole('button',{name:n,exact:true});
 const d=page.getByRole('dialog',{name:'Plan pomieszczenia'});
 const l=n=>d.getByLabel(n,{exact:!['Ciąg z bieżącego pomieszczenia','Rodzaj elementu','Pozycja elementu od'].includes(n)});
 const st=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
 const open=()=>btn('Plan pomieszczenia').click();
 const warnings=()=>d.locator('[aria-live="polite"] p').allTextContents();
 const markers=d.locator('[data-el="plan-2d-element"] polygon[fill="#a8a29e"]');
 const band=async(left,right,depth,height)=>{await btn('Dodaj pas sufitu').click();await l('Nawrót w lewo (mm)').fill(''+left);await l('Nawrót w prawo (mm)').fill(''+right);await l('Głębokość pasa (mm)').fill(''+depth);await l('Wysokość pod pasem (mm od podłogi)').fill(''+height);await btn('Dodaj pas do planu').click();};
 const rect=async()=>{await open();await btn('Prostokąt 4 × 3 m').click();await l('Wybrana ściana').selectOption({index:0});};
 return {page,ctx,btn,d,l,st,open,warnings,markers,band,rect,errors};
}
try{
{
 const {ctx,btn,d,l,rect,band,warnings,errors}=await setup(true);
 await rect();await l('Ciąg z bieżącego pomieszczenia').selectOption('A');await btn('Przypnij do wybranej ściany').click();
 await band(0,0,600,850);
 await d.getByRole('button',{name:/^Ściana 1 ·/}).click();
 const t=await d.locator('[data-el="plan-elewacja-blat"] title').textContent();
 ok('kontrola: blat od 820 do 858 mm rzeczywiście jest na rysunku',t.includes('820–858 mm'),t);
 let w=await warnings();
 ok('sufit 850: wykryta kolizja 8 mm z wierzchem blatu 858',w.some(s=>s.includes('blat')&&s.includes('858 mm')&&s.includes('kolizja 8 mm')),w.join(' / '));
 await btn('Edytuj pas').click();await l('Wysokość pod pasem (mm od podłogi)').fill('860');await btn('Zaktualizuj pas').click();
 ok('sufit 860: blat 858 się mieści',!(await warnings()).some(s=>s.includes('blat „Ciąg z blatem”')&&s.includes('nie zmieści')));
 await btn('Edytuj pas').click();await l('Wysokość pod pasem (mm od podłogi)').fill('810');await btn('Zaktualizuj pas').click();
 ok('kontrola: dla sufitu 810 zgłasza kolizję korpusu zakończonego na 820', (await warnings()).some(s=>s.includes('810 mm')&&s.includes('nie zmieści')));
 ok('brak błędów JS (blat)',!errors.length);await ctx.close();
}
{
 const {page,ctx,btn,l,st,open,rect,band,markers,errors}=await setup(false);
 await rect();await band(1000,1000,600,2300);await btn('Zapisz plan').click();
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt'))?.rooms[0].plan?.fixtures.length===3);
 const original=JSON.stringify((await st()).rooms[0].plan.fixtures);
 await page.getByTitle('Cofnij (Ctrl+Z)',{exact:true}).click();
 await page.waitForFunction(()=>!JSON.parse(localStorage.getItem('szafki:projekt'))?.rooms[0].plan?.fixtures.length);
 ok('Cofnij usuwa cały zapis pasa w jednym kroku',!(await st()).rooms[0].plan?.fixtures.length);
 await page.getByTitle('Ponów (Ctrl+Shift+Z)',{exact:true}).click();
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt'))?.rooms[0].plan?.fixtures.length===3);
 ok('Ponów odtwarza wszystkie 3 odcinki z tymi samymi identyfikatorami',JSON.stringify((await st()).rooms[0].plan.fixtures)===original);
 await open();await l('Wybrana ściana').selectOption({index:0});await btn('Edytuj pas').click();
 await l('Wysokość pod pasem (mm od podłogi)').fill('2150');
 ok('Zapisz plan nieaktywny, gdy edycja pasa nie została zatwierdzona',!await btn('Zapisz plan').isEnabled());
 ok('przy zapisie widoczna instrukcja zatwierdzenia albo anulowania',await page.getByText('Zatwierdź lub anuluj edycję formularza przed zapisaniem planu.',{exact:true}).isVisible());
 await btn('Anuluj pas').click();
 ok('anulowanie edycji przywraca dostęp do zapisu',await btn('Zapisz plan').isEnabled());
 await btn('Edytuj pas').click();
 ok('anulowana wysokość 2150 nie wchodzi do pasa',await l('Wysokość pod pasem (mm od podłogi)').inputValue()==='2300');
 await l('Wysokość pod pasem (mm od podłogi)').fill('2150');
 await btn('Zaktualizuj pas').click();await btn('Zapisz plan').click();
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt'))?.rooms[0].plan?.fixtures.every(f=>f.z===2150));
 await open();
 ok('zatwierdzone 2150 zapisuje wszystkie trzy części',await markers.count()===3&&(await st()).rooms[0].plan.fixtures.every(f=>f.z===2150));
 ok('brak błędów JS (zapis)',!errors.length);await ctx.close();
}
{
 const {ctx,btn,d,l,open,band,warnings,markers,errors}=await setup(false);
 await open();
 await d.getByText('Dokładne współrzędne X/Y',{exact:true}).click();
 for(const [x,y] of [[0,0],[4000,0],[3500,3600],[500,3600]]){
   await l('Nowy X (mm)').fill(''+x);await l('Nowy Y (mm)').fill(''+y);await btn('Dodaj narożnik XY').click();}
 await btn('Zamknij obrys').click();
 await btn('Potwierdź zamknięcie po skosie').click();
 await l('Wybrana ściana').selectOption({index:0});
 await band(0,0,600,2300);
 await btn('▦ Całe pomieszczenie · rzut 2D').click();
 ok('pas pełnej ściany w trapezie zapisuje się przy 600 mm głębokości',await markers.count()===1&&await btn('Zapisz plan').isEnabled());
 const [a,b,c,q]=(await markers.getAttribute('points')).trim().split(/\s+/).map(v=>v.split(',').map(Number));
 ok('docina oba końce do ścian; na głębokości 600 końce przesunięte o 83,33 mm',a[0]===0&&b[0]===4000&&Math.abs(q[0]-83.3333)<0.02&&Math.abs(c[0]-3916.6667)<0.02,JSON.stringify([a,b,c,q]));
 await btn('◇ Podgląd 3D').click();
 ok('docięty pas ma bryłę w 3D',await d.locator('[data-el="plan-3d-soffit"]').count()===1);
 await l('Wybrana ściana').selectOption({index:0});await btn('Edytuj pas').click();await l('Głębokość pasa (mm)').fill('5000');await btn('Zaktualizuj pas').click();
 ok('dopasowanie nie omija walidacji przeciwległej ściany',!await btn('Zapisz plan').isEnabled()&&(await d.getByRole('alert').allTextContents()).some(s=>s.includes('wychodzi poza obrys')&&s.includes('3600 mm')));
 ok('brak błędów JS (skos)',!errors.length);await ctx.close();
}
{
 const {page,ctx,btn,d,l,st,open,rect,band,markers,errors}=await setup(true);
 await rect();await l('Ciąg z bieżącego pomieszczenia').selectOption('A');await btn('Przypnij do wybranej ściany').click();
 await band(1000,1000,600,2300);await btn('Zapisz plan').click();
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt'))?.rooms[0].plan?.fixtures.length===3);
 const exp=page.waitForEvent('download');
 await btn('Zapisz do pliku').click();
 const f=await exp, data=JSON.parse(await readFile(await f.path(),'utf8'));
 ok('pobrany JSON zawiera 3 części pasa i przypięty ciąg',data.rooms[0].plan.fixtures.length===3&&data.rooms[0].plan.mounts[0].runId==='A');
 await page.locator('[data-el="wczytaj-plik"] input').setInputFiles({name:'pas-qa.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
 await btn('Dodaj jako nowe pomieszczenie').click();
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt'))?.rooms.length===2);
 const joined=await st(), room=joined.rooms[1], run=joined.runs.find(r=>r.roomId===room.id);
 ok('import jako pokój: zachowuje grupę pasa i mapuje ciąg do nowego pokoju',room.plan.fixtures.length===3&&new Set(room.plan.fixtures.map(x=>x.band)).size===1&&run.id!=='A'&&room.plan.mounts[0].runId===run.id);
 for(const mode of ['prosta','szczegolowa','techniczny']){
   await page.locator('button[data-tryb="'+mode+'"]').click();await open();
   ok('tryb '+mode+': nowy pokój rysuje pas i mebel',await markers.count()===3&&await d.locator('[data-el="plan-2d-szafka"]').count()===1);
   await btn('Zamknij bez zapisu').click();
 }
 ok('brak błędów JS (eksport i dołączenie)',!errors.length);await ctx.close();
}
}finally{await b.close()}

