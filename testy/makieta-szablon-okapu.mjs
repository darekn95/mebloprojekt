import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw, b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL || 'http://127.0.0.1:5225/mebloprojekt-app.html';
const id='szafka-okap-podszafkowy';
const fixture=({H=null,active=0}={})=>{
 const box=(name,W,H,runId)=>({roomId:'p1',runId,cab:{name,W,H,D:runId==='G'?315:560,
  levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}],legs:{on:runId==='D',height:100}}});
 return {name:'Szablon okapu',active,rooms:[{id:'p1',name:'Kuchnia'}],runs:[
  {id:'D',name:'Dolne',roomId:'p1',wallW:2600,worktop:true,zabudowa:'kuchnia'},
  ...(H==null?[]:[{id:'G',name:'Górne',roomId:'p1',wall:'D',tier:'gorny',wallW:2600,clearance:700,H,D:315}])],
  items:[box('Dolna pod okapem',900,720,'D'),...(H==null?[]:[box('Górna sąsiednia',600,H,'G')])]};
};
async function setup(f,mode='szczegolowa'){
 const c=await b.newContext({viewport:{width:1540,height:1150}}), p=await c.newPage(),error=[];
 p.on('pageerror',e=>error.push(e.message));p.setDefaultTimeout(7500);
 await p.addInitScript(({f,mode})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(f));localStorage.setItem('mp-tryb',mode);localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:false,fronty:true}));},{f,mode});
 await p.goto(url);
 return {c,p,error,read:()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')))};
}
async function tile(p,n){
 if(!(await p.locator('[data-dodaj=szafki]').count()))await p.locator('[data-el=makieta] nav [data-zakl=dodaj]').click();
 const pane=p.locator('[data-dodaj=szafki]');
 if(await pane.getAttribute('aria-expanded')!=='true')await pane.click();
 const t=p.locator(`[data-el=mak-wzor][data-id="${n}"]`);
 if(!(await t.count()))await p.locator('[data-el=mak-grupa]').filter({hasText:/Kuchnia.*góra/i}).locator('[data-el=mak-grupa-nagl]').first().click();
 await t.click();await p.locator('[data-el=mak-wybrany-teraz]').click();
}
const waitN=(p,n)=>p.waitForFunction(n=>JSON.parse(localStorage.getItem('szafki:projekt')).items.length===n,n);
function dims(v,neighborH,D){
 const hood=v.items.find(i=>i.cab.okap);
 assert.ok(hood);
 const g=v.runs.find(r=>r.id===hood.runId);
 assert.equal(g.tier,'gorny');assert.equal(g.H,neighborH);
 assert.equal(hood.cab.H,neighborH-150);assert.equal(hood.cab.dolGorny,150);
 assert.equal(hood.cab.D,D);assert.equal(hood.cab.W,600);
 assert.deepEqual([hood.cab.okap.typ,hood.cab.okap.rozm],['podszafkowy','60']);
 assert.equal(hood.cab.legs.on,false);assert.equal(hood.cab.plinth.on,false);
 return {hi:v.items.indexOf(hood),ni:v.items.findIndex(i=>i.runId===g.id&&!i.cab.okap)};
}
async function checkAlignment(p,{hi,ni}){
 const front=p.locator('[data-el=mak-plotno] svg[data-el=ciag-z-przodu]');
 const a=front.locator(`[data-el=makieta-szafka][data-idx="${hi}"]`);
 const o=a.locator('rect[data-el=okap]'), d=front.locator(`[data-el=makieta-szafka][data-idx="${ni}"] > g > rect`).first();
 const box=async l=>l.evaluate(e=>{ const r=e.getBBox(), pt=e.ownerSVGElement.createSVGPoint(),m=e.getScreenCTM();pt.x=r.x;pt.y=r.y;const top=pt.matrixTransform(m).y;pt.y+=r.height;return [top,pt.matrixTransform(m).y];});
 const q=await box(a.locator(':scope > g > rect').first()), k=await box(o), z=await box(d);
 assert.ok(Math.abs(q[0]-z[0])<0.1,JSON.stringify({q,k,z}));
 assert.ok(Math.abs(q[1]-k[0])<0.1,JSON.stringify({q,k,z}));
 assert.ok(Math.abs(k[1]-z[1])<0.1,JSON.stringify({q,k,z}));
}
try{
 let s=await setup(fixture({H:742,active:1}));
 await tile(s.p,id);await waitN(s.p,3);
 const a=dims(await s.read(),742,315);
 await checkAlignment(s.p,a);assert.deepEqual(s.error,[]);await s.c.close();
 console.log('  OK   istniejący ciąg 742 mm: korpus 592 mm i okap w tej samej linii na rzeczywistym SVG');

 s=await setup(fixture());
 await tile(s.p,id);await waitN(s.p,2);dims(await s.read(),720,300);
 await tile(s.p,'wiszaca');await waitN(s.p,3);
 const v=await s.read(), n=dims(v,720,300);
 assert.equal(v.items[n.ni].cab.H,720);
 await checkAlignment(s.p,n);
 await s.p.reload();await checkAlignment(s.p,dims(await s.read(),720,300));
 assert.deepEqual(s.error,[]);await s.c.close();
 console.log('  OK   nowy ciąg od okapu: następna zwykła szafka nadal ma 720 mm; wyrównanie po ponownym otwarciu');

 s=await setup(fixture({H:800,active:1}),'techniczny');
 const upper=s.p.locator(`select[data-el=z-szablonu]`).filter({has:s.p.locator(`option[value="${id}"]`)});
 assert.equal(await upper.count(),1);await upper.selectOption(id);await waitN(s.p,3);
 dims(await s.read(),800,315);assert.deepEqual(s.error,[]);await s.c.close();
 console.log('  OK   Techniczny: szablon dostępny tylko dla góry i zachowuje wysokość ciągu 800 mm');

 s=await setup(fixture({H:360,active:1}));
 await tile(s.p,id);
 await s.p.getByText('Szafka z okapem wymaga co najmniej 400 mm wysokości górnego ciągu.').waitFor();
 assert.equal((await s.read()).items.length,2);
 assert.deepEqual(s.error,[]);await s.c.close();
 console.log('  OK   za niski górny ciąg: komunikat i brak szafki, bez zmiany wysokości sąsiada');
} finally {await b.close()}
