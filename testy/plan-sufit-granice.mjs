import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new globalThis.URL('./vendorpkg/package.json',import.meta.url))('playwright');
const URL=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const ok=(name,got)=>{assert.ok(got,name); console.log('  OK   '+name)};
const points=(rev=false)=>((rev?[[3500,3000],[3500,0],[0,0],[0,3000]]:[[0,0],[3500,0],[3500,3000],[0,3000]])).map(([x,y],i)=>({id:'s'+i,x,y,h:2600}));
const fixture=(id,wallId,at,w,depth,z)=>({id,wallId,at,w,depth,z,h:2600-z,kind:'soffit',angle:90,shape:'rect'});
async function start(opts={}){
 const ctx=await b.newContext({viewport:{width:1360,height:950}}),p=await ctx.newPage();
 const pts=points(opts.rev), wall=opts.rev?'s0':'s1'; const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const plan={v:1,closed:true,points:pts,openings:[],mounts:[],fixtures:[fixture('lewy',wall,opts.rev?1500:0,1500,500,2450),...(opts.legacy?[fixture('stary',wall,opts.rev?0:2500,500,7000,2350)]:[])]};
 await p.addInitScript(plan=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify({name:'Test sufitu 3500 × 3000',active:0,rooms:[{id:'p1',name:'Kuchnia',plan}],runs:[{id:'C',roomId:'p1',name:'Ciąg'}],items:[{roomId:'p1',runId:'C',cab:{name:'Szafka',W:600,H:720,D:550}}]}));localStorage.setItem('mp-tryb','techniczny')},plan);
 await p.goto(URL);const btn=n=>p.getByRole('button',{name:n,exact:true});
 await btn('Plan pomieszczenia').click();
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'}), l=n=>d.getByLabel(n,{exact:true});
 const side=()=>d.getByLabel('Pozycja elementu od');
 const fields=['Odstęp elementu od krawędzi (mm)','Szerokość obniżenia (mm)','Obniżenie od ściany w głąb pokoju (mm)','Sufit w tym miejscu — od podłogi (mm)'];
 const select=()=>l('Wybrana ściana').selectOption({index:opts.rev?0:1});
 const fill=async(vals)=>{for(const [i,v] of vals.entries())await l(fields[i]).fill(String(v))};
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan.fixtures);
 const alert=()=>d.getByRole('alert').allTextContents().then(x=>x.join(' '));
 return {ctx,p,btn,d,l,side,fields,select,fill,read,alert,errors,wall};
}
try {
 const a=await start();
 const {btn,d,l,side,select,fill,alert,read}=a;
 await select();await btn('Dodaj odcinek obniżonego sufitu').click();await side().selectOption('right');
 const A=()=>btn('Dodaj element').click();
 const cases=[
  [[0,500,7000,2350],/maksymalna głębokość.*3500 mm/i,'0 od prawej + 7000 ze zdjęcia: limit 3500, a nie błąd zera'],
  [[0,500,3501,2350],/3500 mm/,'głębokość o 1 za duża'],
  [[0,500,0,2350],/dodatnią głębokość/,'głębokość 0'],
  [[0,500,-1,2350],/dodatnią głębokość/,'głębokość ujemna'],
  [[0,500,'',2350],/dodatnią głębokość/,'pusta głębokość'],
  [[0,0,500,2350],/Szerokość.*od 1 do 3000/,'szerokość 0'],
  [[0,3001,500,2350],/Szerokość.*od 1 do 3000/,'szerokość o 1 za duża'],
  [[500,2501,500,2350],/Szerokość.*od 1 do 2500/,'suma odstępu i szerokości przekracza ścianę'],
  [[3000,1,500,2350],/Odstęp.*od 0 do 2999/,'odstęp na końcu bez miejsca na szerokość'],
  [[-1,500,500,2350],/Odstęp.*od 0 do 2999/,'odstęp ujemny'],
  [['',500,500,2350],/Odstęp.*od 0 do 2999/,'pusty odstęp, nie utożsamiaj z 0'],
  [[0,500,500,2600],/Wysokość.*od 1 do 2599/,'wysokość równa bazowej'],
  [[0,500,500,2601],/Wysokość.*od 1 do 2599/,'wysokość o 1 nad bazową'],
  [[0,500,500,0],/Wysokość.*od 1 do 2599/,'wysokość 0'],
 ];
 for(const [values,re,name] of cases){
  await fill(values);await A();
  ok(name,re.test(await alert())&&await d.getByRole('button',{name:'Edytuj obniżenie',exact:true}).count()===1&&await l(a.fields[2]).inputValue()===String(values[2]));
 }
 await fill([0,500,3500,2350]);await A();
 ok('0 od prawej i dokładnie 3500 głębokości: zapis możliwy',await btn('Zapisz plan').isEnabled());
 await btn('Dodaj odcinek obniżonego sufitu').click();await fill([0,3000,1,2599]);await A();
 ok('0 od lewej; pełna długość, głębokość 1 i wysokość 2599: zapis możliwy',await btn('Zapisz plan').isEnabled()&&await d.getByRole('button',{name:'Edytuj obniżenie',exact:true}).count()===3);
 await btn('Zapisz plan').click();
 await a.p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan.fixtures.length===3);
 const got=await read();
 ok('zapis zachował trzy wymagane odcinki i wartości graniczne',got[1].at===2500&&got[1].depth===3500&&got[2].at===0&&got[2].w===3000&&got[2].depth===1&&got[2].z===2599);
 await a.p.reload();await btn('Plan pomieszczenia').click();await select();
 ok('po przeładowaniu oba nowe odcinki dalej można edytować',await d.getByRole('button',{name:'Edytuj obniżenie',exact:true}).count()===3);
 ok('bez błędów JS',!a.errors.length);await a.ctx.close();

 const r=await start({rev:true,legacy:true});
 ok('starszy projekt: poza obrysem, szybka poprawa dostępna z rzutu',await r.btn('Popraw obniżenie').isVisible()&&!await r.btn('Zapisz plan').isEnabled());
 await r.btn('Popraw obniżenie').click();
 ok('otwiera właściwą ścianę i ogniskuje pole 7000 mm',await r.l(r.fields[2]).inputValue()==='7000'&&await r.l(r.fields[2]).evaluate(e=>e===document.activeElement));
 await r.l(r.fields[2]).fill('700');await r.btn('Zaktualizuj obniżenie').click();await r.btn('Zapisz plan').click();
 await r.p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan.fixtures.some(f=>f.id==='stary'&&f.depth===700));
 ok('przeciwny kierunek obrysu: korekta bez zmiany strony, szerokości i sąsiedniego odcinka',(await r.read()).every(f=>f.wallId===r.wall)&&JSON.stringify((await r.read()).map(f=>[f.id,f.at,f.w,f.depth]))===JSON.stringify([['lewy',1500,1500,500],['stary',0,500,700]]));
 ok('bez błędów JS w starym projekcie',!r.errors.length);await r.ctx.close();

 const q=await start(); await q.select();await q.btn('Dodaj pas sufitu').click();
 const fields=['Nawrót w lewo (mm)','Nawrót w prawo (mm)','Głębokość pasa (mm)','Wysokość pod pasem (mm od podłogi)'];
 const bandCases=[
  [[-1,0,500,2300],/Nawrót w lewo/],
  [[0,3501,500,2300],/Nawrót w prawo/],
  [[0,0,0,2300],/dodatnią głębokość pasa/],
  [[0,0,500,2600],/Wysokość pod pasem/],
  [[0,0,3501,2300],/maksymalna głębokość.*3500 mm/i],
 ];
 for(const [vals,re] of bandCases){for(const [i,v] of vals.entries())await q.l(fields[i]).fill(String(v));await q.btn('Dodaj pas do planu').click();ok('pas odrzuca błędne wymiary '+vals.join('/'),re.test(await q.alert())&&await q.btn('Dodaj pas do planu').isVisible());}
 await q.l(fields[2]).fill('3500');await q.btn('Dodaj pas do planu').click();
 ok('oba nawroty 0 i maksymalna głębokość tworzą prawidłowy pojedynczy pas',await q.btn('Edytuj pas').count()===1&&await q.btn('Zapisz plan').isEnabled());
 await q.ctx.close();
} finally {await b.close()}
