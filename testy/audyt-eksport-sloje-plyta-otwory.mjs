/* Kolejna runda audytu: zmiana słojów przy zwężaniu, zamiana własnej płyty o identycznej nazwie,
   pozycja identycznego wycięcia w dwóch blatach. Wszystkie dane są syntetyczne. */
import pw from './pw.mjs';
import assert from 'node:assert/strict';
const url = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });
const ctx = await b.newContext({viewport:{width:1510,height:1010}});
await ctx.addInitScript(()=>{ window.print=()=>{window.__druk=[...document.querySelectorAll('.print-only [data-el="rozkroj-material"] [data-el="otwor-formatki"]')].map(e=>[Number(e.getAttribute('y'))-Number(e.parentElement.querySelector('rect').getAttribute('y')), e.getAttribute('height')]);}; });
const p = await ctx.newPage();
const errors=[]; p.on('pageerror', e=>errors.push(e.message));
let bad=0;
const test=async (name, f)=>{try {await f(); console.log('  OK   '+name);} catch(e){bad++;console.error('  BLAD '+name+' — '+e.message); } };
const PL={on:true,height:100,mode:'under',setback:0};
const cab=(o={})=>({name:'QA',version:6,W:800,H:720,D:560,plinth:PL,legs:{on:true,height:100},
 levels:[{h:null,cols:[{kind:'doors',doors:1,shelfTargets:[null]}]}],...o});
const mat=(id,c)=>({board:{name:'Ten sam podpis',color:c,thickness:18,decor:'Ten sam podpis',plyta:id}});
const board=(id,c)=>({id,nazwa:'Ten sam podpis',kolor:c,grubosc:18,arkusz:{w:2800,h:2070},cena:100});
const projekt=(s)=>({name:'QA zamówienia',active:0,rooms:[{id:'p1',name:'Pokój'}],runs:[],items:[{roomId:'p1',cab:cab()}],...s});
const open=async d=>{await p.evaluate(q=>{localStorage.setItem('mp-tryb','techniczny');localStorage.setItem('szafki:projekt',JSON.stringify(q));},d);
 await p.reload({waitUntil:'networkidle'});await p.locator('[data-el="zamowienia-otworz"]').waitFor();};
const order=async()=>{await p.locator('[data-el="zamowienia-otworz"]').click();await p.locator('[data-el="zamowienia-okno"]').waitFor();};
const seed=async fixture=>{await open(fixture); await order();await p.locator('[data-el="zamowienie-zapisz"]').click();
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).zamowienia?.length===1);
 return p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));};
try {
 await p.goto(url);
 await test('zwężone drzwi ze słojami zmienionymi na poprzek trafia do nowego zamówienia i CSV',async()=>{
   const q=await seed(projekt({items:[{roomId:'p1',cab:cab({sloje:{'Drzwi nakładane':'dl'}})}]}));
   assert.equal(q.zamowienia[0].formatki.find(w=>w.name==='Drzwi nakładane')?.sl,'dl',JSON.stringify(q.zamowienia[0].formatki));
   q.items[0].cab.W=700; q.items[0].cab.sloje={'Drzwi nakładane':'szer'};
   await open(q); await order();
   const row=p.locator('[data-el="roznica-zmieniona"]').filter({hasText:/Drzwi nakładane/}).first();
   await row.waitFor();
   assert.equal(await row.getAttribute('data-tryb'),'nowa',await row.innerText());
   assert.match(await row.innerText(),/zmienił się kierunek słojów/);
   await p.locator('[data-el="roznice-korner"] [data-el="korner-tekst"]').click();
   assert.match(await p.locator('[data-el="roznice-korner"] [data-el="korner-csv"]').inputValue(),/;Drzwi nakładane;/);
 });
 await test('zamiana dwóch własnych płyt o tej samej nazwie nie jest „bez zmian”',async()=>{
   const boards=[board('pw1','#dddddd'),board('pw2','#555555')];
   const q=await seed(projekt({plyty:[boards[0]],items:[{roomId:'p1',cab:cab(),mat:mat('pw1','#dddddd')}]}));
   q.plyty=[boards[1]]; // usunięto poprzednią płytę, ta sama nazwa jest znowu dostępna
   q.items[0].mat.board=mat('pw2','#555555').board;
   q.korner={'plyta:pw2':{kod:'QAINNAPLYTA'}};
   await open(q); await order();
   assert(await p.locator('[data-el="roznica-nowa"]').filter({hasText:/Dno|Wieniec/}).count(),await p.locator('[data-el="roznice-podsumowanie"]').innerText());
   assert(await p.locator('[data-el="roznica-niepotrzebna"]').filter({hasText:/Dno|Wieniec/}).count());
   await p.locator('[data-el="roznice-korner"] [data-el="korner-tekst"]').click();
   assert.match(await p.locator('[data-el="roznice-korner"] [data-el="korner-csv"]').inputValue(),/^QAINNAPLYTA;/m);
 });
 await test('starsze zamówienie bez identyfikatora płyty działa po wczytaniu',async()=>{
   const q=await seed(projekt({plyty:[board('pw1','#dddddd')],items:[{roomId:'p1',cab:cab(),mat:mat('pw1','#dddddd')}]}));
   for(const w of q.zamowienia[0].formatki) delete w.matId;
   await open(q); await order();
   assert.match(await p.locator('[data-el="roznice-podsumowanie"]').innerText(),/^Nowe: 0 szt., zmienione: 0 szt., niepotrzebne: 0 szt., bez zmian: [1-9]/);
 });
 await test('PDF rozkroju nie scala dwóch równych blatów z różną głębokością osadzenia wycięcia',async()=>{
   const runs=['A','B'].map(id=>({id,name:'Ściana '+id,roomId:'p1',gap:0,mountY:0,H:720,D:560,plinth:PL,worktop:true}));
   await open(projekt({runs,items:runs.map((r,i)=>({runId:r.id,roomId:'p1',
     cab:cab({name:'Szafka '+r.id,joints:{topL:'none',topR:'none'},blatWyciecia:[{typ:'plyta',odPrzodu:i===0?45:85}]})}))}));
   await p.getByRole('button',{name:'Zestawienie PDF',exact:true}).first().click();
   await p.waitForFunction(()=>window.__druk);
   const pos=(await p.evaluate(()=>window.__druk)).map(([y])=>y);
   assert.equal(pos.length,2,JSON.stringify(pos));
   assert.deepEqual([...pos].sort((a,b)=>a-b),[25,65],JSON.stringify(pos));
 });
 assert.deepEqual(errors,[]);
} finally { await b.close(); }
process.exitCode=bad?1:0;
