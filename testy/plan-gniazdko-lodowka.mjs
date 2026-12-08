/* Warunki syntetyczne. 50 mm nie stanowi zalecenia montażowego. */
import pw from './pw.mjs';
import assert from 'node:assert/strict';
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
const page=await b.newPage({viewport:{width:1360,height:1000}});
page.setDefaultTimeout(7500);
const projekt={name:'QA: gniazdko za lodówką',active:0,rooms:[{id:'p1',name:'Kuchnia'}],
  runs:[{id:'A',name:'Ciąg z lodówką',roomId:'p1',wallW:null,offset:0,offsetFrom:'left',gap:0,mountY:0,worktop:false}],
  items:[{roomId:'p1',runId:'A',offset:0,cab:{name:'Lodówka QA',W:700,H:1850,D:550,plinth:{on:false},legs:{on:false},sprzetCiagu:{typ:'lodowka',lodW:600,lodH:1850,lodD:500,luzL:50,luzP:50,luzTyl:50},levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}}]};
await page.addInitScript(proj=>{window.MP_PLAN_TEST=true;localStorage.setItem('mp-tryb','techniczny');
  if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));},projekt);
const errors=[];page.on('pageerror',e=>errors.push(e.message));
const d=page.getByRole('dialog',{name:'Plan pomieszczenia'});
const btn=(name)=>page.getByRole('button',{name,exact:typeof name==='string'});
const fill=(name,v)=>d.getByLabel(name,{exact:true}).fill(String(v));
const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
const run=()=>d.getByLabel('Ciąg z bieżącego pomieszczenia');
const socket=()=>d.getByRole('listitem').filter({hasText:/^Gniazdko · QA lodówka/});
const warnings=()=>d.locator('[aria-live="polite"] p');
const verify=(n,x)=>{assert.ok(x,n);console.log('  OK   '+n);};
try{
 await page.goto(url,{waitUntil:'networkidle'});
 await btn('Plan pomieszczenia').click();
 await btn('Prostokąt 4 × 3 m').click();
 await btn(/^Ściana 1 · /).click();
 await run().selectOption('A');
 await fill('Odsunięcie ciągu (mm)',0);
 await btn('Przypnij do wybranej ściany').click();
 await d.getByLabel('Rodzaj elementu').selectOption('socket');
 await fill('Opis punktu','QA lodówka');
 await fill('Oś punktu od wybranej krawędzi (mm)',350);
 await fill('Oś punktu nad gotową podłogą (mm)',400);
 const rows=[];
 for(const [x,mm] of [[350,0],[350,20],[350,50],[350,53],[350,54],[15,54],[790,20],[350,20]]){
   const edit=(await socket().count())===1;
   if(edit)await socket().getByRole('button',{name:'Edytuj element'}).click();
   await fill('Oś punktu od wybranej krawędzi (mm)',x);
   await fill('Szerokość elementu (mm)',x===15?20:80);
   await fill('Wysunięcie ze ściany (mm)',mm);
   await btn(edit?'Zaktualizuj element':'Dodaj element').click();
   assert.equal(await socket().count(),1);
   const msg=(await warnings().allTextContents()).filter(t=>t.includes('QA lodówka'));
   rows.push({x,mm,red:msg.some(t=>t.includes('Kolizja fizyczna:')),amber:msg.some(t=>t.includes('sprawdź dostęp')),msg});
 }
 console.log(JSON.stringify(rows));
 assert.deepEqual(rows.map(({red,amber})=>[red,amber]),[[false,true],[false,true],[false,true],[false,true],[true,false],[false,true],[false,false],[false,true]]);
 verify('luz w projekcie 53 mm: 20 mm nie wchodzi w lodówkę, 53 mm styka się, a 54 mm fizycznie wchodzi; boczny luz i pozycja poza ciągiem',true);
 await btn('Zapisz plan').click();
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan?.fixtures.length===1);
 const first=(await read()).rooms[0].plan.fixtures[0];
 await btn('Plan pomieszczenia').click();await btn(/^Ściana 1 · /).click();
 await run().selectOption('A');
 await fill('Odsunięcie ciągu (mm)',1000);
 await btn('Przypnij do wybranej ściany').click();
 verify('po odsunięciu lodówki uwaga o gniazdku znika, oś zostaje 350 mm',!(await warnings().allTextContents()).some(t=>t.includes('QA lodówka'))&&/350 mm/.test(await socket().innerText()));
 await btn('Zapisz plan').click();
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).runs[0].offset===1000);
 const last=(await read()).rooms[0].plan.fixtures[0];
 verify('zapis po przesunięciu zachowuje cały punkt',Object.keys(first).length===Object.keys(last).length&&Object.keys(first).every(k=>first[k]===last[k]));
 verify('bez błędów JS',!errors.length);
}finally{await b.close();}
