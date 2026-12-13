import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('./vendorpkg/package.json',import.meta.url))('playwright');
const app=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const ok=(name,got,detail='')=>{assert.ok(got,name+' '+JSON.stringify(detail));console.log('  OK   '+name)};
const base=(rev=false)=>{const a=[[0,0,'a'],[3000,0,'b'],[3000,2600,'c'],[0,2600,'d']];
 const pts=rev?[a[1],a[0],a[3],a[2]]:a; // ta sama górna ściana, odwrotna kolejność punktów
 return {name:'Test narożnika',active:0,rooms:[{id:'p1',name:'Kuchnia',plan:{v:1,closed:true,points:pts.map(([x,y,id])=>({x,y,id,h:2600})),fixtures:[],openings:[],mounts:[]}}],
 runs:[{id:'A',roomId:'p1',name:'Ciąg testowy',wallW:3600,offset:0,worktop:false}],
 items:[{roomId:'p1',runId:'A',cab:{name:'Szafka testowa',W:600,H:720,D:550,levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}}]};
};
async function setup(mode,rev=false){
 const c=await b.newContext({viewport:{width:1360,height:950}}),p=await c.newPage(),err=[];
 p.on('pageerror',e=>err.push(e.message));p.setDefaultTimeout(7500);
 await p.addInitScript(({data,mode})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(data));localStorage.setItem('mp-tryb',mode);},{data:base(rev),mode});
 await p.goto(app);const btn=n=>p.getByRole('button',{name:n,exact:true});
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 const st=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
 const wait=async(f,arg)=>p.waitForFunction(([s,a])=>Function('return ('+s+')')()(JSON.parse(localStorage.getItem('szafki:projekt')),a),[f.toString(),arg]);
 const span=loc=>loc.evaluateAll(v=>v.map(q=>{const x=q.getAttribute('points').split(' ').map(n=>Number(n.split(',')[0]));return [Math.round(Math.min(...x)),Math.round(Math.max(...x))]}).sort((a,b)=>a[0]-b[0]));
 return {c,p,btn,d,st,wait,span,err};
}
try{
 for(const rev of [false,true]){
   const x=await setup('techniczny',rev);
   await x.btn('Plan pomieszczenia').click();await x.d.getByLabel('Wybrana ściana',{exact:true}).selectOption({index:0});
   await x.d.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption('A');
   await x.btn('Prawy narożnik (0 mm)').click();await x.btn('Zapisz plan').click();
   await x.wait(q=>q.runs[0].offsetFrom==='right'&&q.runs[0].wallW===3000);
   let q=await x.st();
   ok('prawe 0 uwzględnia krótszą ścianę już przed pozycjonowaniem ('+rev+')',q.rooms[0].plan.mounts[0].wallId===(rev?'b':'a')&&q.runs[0].offset===0&&q.runs[0].planRozbudowaOdPrawej===true);
   await x.btn('Plan pomieszczenia').click();
   ok('pierwsza szafka 600 mm stoi w x=2400..3000 ('+rev+')',JSON.stringify(await x.span(x.d.locator('[data-el="plan-2d-szafka"]')))==='[[2400,3000]]');
   await x.btn('Zamknij bez zapisu').click();
   await x.p.locator('button[data-tryb="szczegolowa"]').click();await x.btn('Dodaj').click();
   const add=x.p.locator('[data-el="mak-dodaj"]'),sek=add.locator('[data-dodaj="szafki"]');
   await add.locator('[data-el="mak-cel-sciany-planu"]').selectOption(rev?'b':'a');
   if(await sek.getAttribute('aria-expanded')!=='true')await sek.click();
   const wybierzWzor=async id=>{const g=add.locator('[data-el="mak-grupa"]').filter({has:x.p.locator('[data-el="mak-wzor"][data-id="'+id+'"]')});
    if(!await add.locator('[data-el="mak-wzor"][data-id="'+id+'"]').count()){
      await add.locator('[data-el="mak-grupa-nagl"]').filter({hasText:id==='szafaW'?/wolnostojące/i:/Kuchnia.*dół/}).first().click();
    }
    await add.locator('[data-el="mak-wzor"][data-id="'+id+'"]').click();await x.btn('Na koniec ciągu').click();};
   await wybierzWzor('dolna2');await x.wait(q=>q.items.filter(c=>c.runId==='A').length===2);
   q=await x.st();
   ok('kolejna szafka rośnie w lewo i nie przestawia pierwszej ('+rev+')',q.items[1].cab.name==='Szafka testowa'&&q.items[1].runId==='A');
   await x.btn('Plan pomieszczenia').click();
   const ciag=await x.span(x.d.locator('[data-el="plan-2d-szafka"]'));
   ok('rysunek: pierwsza nadal stoi w prawym narożniku ('+rev+')',JSON.stringify(ciag[1])==='[2400,3000]'&&ciag[0][0]<2400,ciag);
   await x.btn('Zamknij bez zapisu').click();
   // Z przeciwległej ściany, gdzie nie ma zabudowy, dodaj oddzielną szafę.
   await add.locator('[data-el="mak-cel-sciany-planu"]').selectOption(rev?'d':'c');
   await add.locator('[data-el="mak-naroznik-start"]').selectOption('right');
   await wybierzWzor('szafaW');await x.wait(q=>q.items.some(c=>c.planWolna));
   q=await x.st();const it=q.items.find(c=>c.planWolna);
   ok('osobna pozostaje bez ciągu i zapisuje położenie tylko w planie ('+rev+')',!it.runId&&it.planWolna.od==='right'&&q.runs.length===1,it.planWolna);
   await x.p.reload();await x.btn('Plan pomieszczenia').click();
   const osobna=x.d.locator('[data-el="plan-2d-szafka"][data-wolnostojaca]');
   await osobna.waitFor({state:'attached'});
   const solo=await x.span(osobna);
   ok('osobna po ponownym wczytaniu trzyma prawy koniec drugiej ściany ('+rev+')',solo.length===1&&solo[0][0]===0&&solo[0][1]===it.cab.W,solo);
   await x.btn('Zamknij bez zapisu').click();
   await x.p.locator('button[data-tryb="techniczny"]').click();
   const pasek=x.p.locator('[data-el="pasek-ciagow"]');
   if(await pasek.isVisible()&&!(await x.p.locator('[data-el="pasek-ciagow-lista"]').isVisible()))await pasek.click();
   await x.p.locator('button[title^="Nowy ciąg —"]').click();
   const w2=rev?'a':'b';
   await x.p.locator('[data-el="kreator-sciana-planu"]').selectOption(w2);
   await x.p.locator('[data-el="kreator-naroznik"]').selectOption('left');
   await x.btn('Utwórz ciąg').click();
   await x.wait((q,id)=>q.rooms[0].plan.mounts.some(m=>m.wallId===id),w2);
   const v=await x.st(), nowy=v.runs.find(r=>r.id===v.rooms[0].plan.mounts.find(m=>m.wallId===w2).runId);
   ok('nowy niezależny ciąg można rozpocząć także od lewego 0 ('+rev+')',nowy.offsetFrom==='left'&&nowy.offset===0&&nowy.wallW===2600,nowy);
   ok('bez błędów JS ('+rev+')',!x.err.length);await x.c.close();
 }
}finally{await b.close()}
