import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('./vendorpkg/package.json',import.meta.url))('playwright');
const app=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const ok=(name,got)=>{assert.ok(got,name);console.log('  OK   '+name)};
const cab=(runId,name)=>({runId,roomId:'p1',cab:{name,W:600,H:720,D:550,levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}});
const run=(id,name,wallW=3000)=>({id,name,wallW,roomId:'p1',offset:0,worktop:true});
function project(){
 const points=[[0,0],[3500,0],[3500,3000],[0,3000]].map(([x,y],i)=>({id:'s'+i,x,y,h:2600}));
 const plan={v:1,closed:true,points,fixtures:[{id:'p1g',wallId:'s0',kind:'socket',at:900,w:80,h:80,depth:10,z:1050,angle:90,shape:'rect'}],openings:[],mounts:[{runId:'c1',wallId:'s0',at:0,reverse:false}]};
 return {name:'Ściany test',active:0,rooms:[{id:'p1',name:'Kuchnia',plan}],runs:[run('c1','Baza',3500),run('c2','Osobny ciąg')],items:[cab('c1','A'),cab('c2','B')]};
}
async function setup(mode,data=project()){
 const c=await b.newContext({viewport:{width:1360,height:950}}),p=await c.newPage(),err=[];
 p.on('pageerror',e=>err.push(e.message));p.setDefaultTimeout(7500);
 await p.addInitScript(({data,mode})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(data));localStorage.setItem('mp-tryb',mode);},{data,mode});
 const btn=n=>p.getByRole('button',{name:n,exact:true});
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 const save=()=>btn('Zapisz plan').click(),open=()=>btn('Plan pomieszczenia').click();
 const st=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
 const wait=async(f,arg)=>p.waitForFunction(([s,a])=>Function('return ('+s+')')()(JSON.parse(localStorage.getItem('szafki:projekt')),a),[f.toString(),arg]);
 await p.goto(app);
 return {c,p,btn,d,save,open,st,wait,err};
}
try{
 const {c,p,btn,d,save,open,st,wait,err}=await setup('techniczny');
 await open();
 await d.getByLabel('Wybrana ściana',{exact:true}).selectOption({index:1});
 await d.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption('c1');
 ok('wybór już przypiętego ciągu nie cofa do Ściany 1',await d.getByLabel('Wybrana ściana',{exact:true}).inputValue()==='s1'&&/Obecnie: Ściana 1.*Ściana docelowa: Ściana 2/.test(await d.locator('[data-el="plan-cel-ciagu"]').innerText()));
 await btn('Przypnij do wybranej ściany').click();await save();
 await wait(q=>q.rooms[0].plan.mounts.some(m=>m.runId==='c1'&&m.wallId==='s1'));
 const k=await st();
 ok('przeniesienie nie duplikuje przypięcia, aktualizuje szerokość tylko tego ciągu i nie przesuwa gniazdka',k.rooms[0].plan.mounts.length===1&&k.rooms[0].plan.fixtures[0].wallId==='s0'&&k.runs.find(r=>r.id==='c1').wallW===3000);
 await p.getByTitle('Cofnij (Ctrl+Z)',{exact:true}).click();
 await wait(q=>q.rooms[0].plan.mounts.some(m=>m.runId==='c1'&&m.wallId==='s0'));
 ok('Cofnij przywraca ścianę i długość ciągu',(await st()).runs.find(r=>r.id==='c1').wallW===3500);
 await p.locator('button[data-tryb="techniczny"]').click();
 const pasek=p.locator('[data-el="pasek-ciagow"]');
 if(await pasek.isVisible() && !(await p.locator('[data-el="pasek-ciagow-lista"]').isVisible()))await pasek.click();
 await p.locator('button[title^="Nowy ciąg —"]').click();
 await p.locator('[data-el="kreator-sciana-planu"]').selectOption('s2');
 await btn('Utwórz ciąg').click();
 await wait(q=>q.rooms[0].plan.mounts.some(m=>m.wallId==='s2'));
 const n=await st(), m=n.rooms[0].plan.mounts.find(x=>x.wallId==='s2'),r=n.runs.find(x=>x.id===m.runId);
 ok('Techniczny tworzy ciąg na wybranej ścianie gotowego planu',r.name==='Ściana 3'&&r.wallW===3500&&r.ceiling===2600);
 await open();await save();
 await wait(q=>q.rooms[0].plan.mounts.some(m=>m.wallId==='s2'));
 ok('zapis planu nie odpina nowego ciągu bez szafek',(await st()).rooms[0].plan.mounts.find(x=>x.wallId==='s2').runId===r.id);
 ok('bez błędów JS w Technicznym',!err.length);await c.close();

 const a=await setup('szczegolowa');
 const add=a.p.locator('[data-el="mak-dodaj"]');
 await a.btn('Dodaj').click();
 await add.locator('[data-el="mak-cel-sciany-planu"]').selectOption('s1');
 const sek=add.locator('[data-dodaj="szafki"]');
 if(await sek.getAttribute('aria-expanded')!=='true')await sek.click();
 const wzor=add.locator('[data-el="mak-wzor"][data-id="dolna2"]');
 if(!await wzor.count())await add.locator('[data-grupa="Kuchnia — dół"] [data-el="mak-grupa-nagl"]').click();
 const place=async()=>{await wzor.click();await a.btn('Na koniec ciągu').click();};
 await place();
 await a.wait(q=>q.items.length===3&&q.rooms[0].plan.mounts.some(m=>m.wallId==='s1'));
 let q=await a.st(), target=q.rooms[0].plan.mounts.find(m=>m.wallId==='s1').runId;
 ok('Makieta: pierwsza nowa szafka tworzy ciąg na wskazanej pustej ścianie',q.items.filter(x=>x.runId===target).length===1&&q.runs.find(r=>r.id===target).wallW===3000&&q.items.filter(x=>x.runId==='c1').length===1);
 await place();
 await a.wait((q,id)=>q.items.filter(x=>x.runId===id).length===2,target);
 q=await a.st();
 ok('kolejna szafka dopisuje się do tego samego ciągu bez duplikatu',q.rooms[0].plan.mounts.filter(m=>m.wallId==='s1').length===1&&q.runs.length===3);
 await add.locator('[data-el="mak-cel-sciany-planu"]').selectOption('s0');await place();
 await a.wait(q=>q.items.filter(x=>x.runId==='c1').length===2);
 ok('zmiana celu na zajętą ścianę używa istniejącego ciągu', (await a.st()).runs.length===3);
 await a.p.reload();await a.open();
 ok('po przeładowaniu oba ciągi i gniazdko mają zachowane ściany',JSON.stringify((await a.st()).rooms[0].plan.mounts.map(m=>m.wallId))==='["s0","s1"]'&&(await a.st()).rooms[0].plan.fixtures[0].wallId==='s0');
 ok('bez błędów JS w Makiecie',!a.err.length);await a.c.close();
}finally{await b.close()}
