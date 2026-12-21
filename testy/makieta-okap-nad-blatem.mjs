import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw, b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture=({right=false,plyta=false,blat=true,poza=false}={})=>{
 const w=2600, dir=right?'right':'left';
 const box=(name,W,H,runId,more)=>({roomId:'p1',runId,cab:{name,W,H,D:runId==='G'?300:560,
  levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}],...more}});
 return {name:'Od blatu do okapu',active:0,rooms:[{id:'p1',name:'Kuchnia'}],runs:[
  {id:'D',name:'Dolne',roomId:'p1',wallW:w,worktop:blat,offsetFrom:dir,offset:poza?1300:0},
  {id:'G',name:'Górne',roomId:'p1',wall:'D',tier:'gorny',wallW:w,clearance:700,offsetFrom:dir}],items:[
  box('Pod okapem',600,720,'D',{legs:{on:true,height:100},...(plyta?{blatWyciecia:[{typ:'plyta',rozm:'60'}]}:{})}),
  box('Dolna obok',600,720,'D',{legs:{on:true,height:100}}),
  box('Szafka z okapem',600,720,'G',{okap:{typ:'podszafkowy',rozm:'60'}}),
  box('Górna sąsiednia',600,720,'G')]};
};
let fail=0;
const ok=(n,pass,details)=>{if(!pass)fail++; console.log((pass?'  OK   ':'  BLAD ')+n+(pass?'':' '+JSON.stringify(details)));};
async function setup(config){
 const c=await b.newContext({viewport:{width:1540,height:1150}}),p=await c.newPage(),error=[];
 p.on('pageerror',e=>error.push(e.message));p.setDefaultTimeout(7500);
 await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','szczegolowa');localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:false,fronty:true}));},fixture(config));
 await p.goto(url);
 const svg=p.locator('[data-el="mak-plotno"] svg[data-el="ciag-z-przodu"]'), hood=svg.locator('rect[data-el="okap"]'),measure=svg.locator('[data-el="mak-okap-blat"]');
 await hood.waitFor();
 return {c,p,error,svg,hood,measure};
}
try{
 const {c,p,error,svg,hood,measure}=await setup({});
 const get=async()=>await measure.isVisible()?Number(await measure.getAttribute('data-od')):null;
 ok('bez płyty: wymiar 550 mm od wierzchu blatu, nie od dna szafki',await get()===550,await get());
 if(await measure.isVisible()){
   ok('punkty wymiaru to wierzch blatu 858 i spód okapu 1408',await measure.getAttribute('data-wierzch')==='858'&&await measure.getAttribute('data-dol')==='1408');
   ok('na rysunku jest wymiar samego okapu 600 × 150',/600 × 150/.test(await svg.locator('[data-el="mak-okap-rozmiar"]').textContent()));
   await hood.click();
   const field=p.locator('[data-el="agd-okap-nad-blatem"]');
   ok('klik samego okapu otwiera kartę z wymiarem od blatu',await field.inputValue()==='550');
   ok('karta zawiera szerokość, wysokość i głębokość',/600 × 150 × 300/.test(await p.locator('[data-el="agd-okap-rozmiar"]').textContent()));
   await field.fill('620');await field.press('Enter');
   await measure.filter({has:p.locator('text',{hasText:'620 mm nad blatem'})}).waitFor();
   ok('zmiana w karcie ustawia odległość 620 na rysunku',await get()===620);
   await hood.scrollIntoViewIfNeeded();
   const a=await hood.evaluate(q=>{const s=q.ownerSVGElement.createSVGPoint(), m=q.getScreenCTM();s.x=Number(q.getAttribute('x'))+300;s.y=Number(q.getAttribute('y'))+75;
      const p1=s.matrixTransform(m);s.y-=72;const p2=s.matrixTransform(m);return {x:p1.x,y:p1.y,y2:p2.y};});
   await p.mouse.move(a.x,a.y); await p.mouse.down(); await p.mouse.move(a.x,a.y2,{steps:10});
   const line=svg.locator('[data-el="makieta-podglad"][data-rowno="1"]');
   await line.waitFor({state:'attached', timeout:3000});
   ok('przeciąganie od bryły daje zieloną prowadnicę przy dnie szafek',await line.getAttribute('stroke')==='#15803d'&&Number(await line.getAttribute('x1'))<Number(await line.getAttribute('x2')));
   await p.mouse.up();
   await measure.filter({has:p.locator('text',{hasText:'700 mm nad blatem'})}).waitFor();
   await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[2].cab.dolGorny===150);
   const v=await p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
   ok('po wyrównaniu okap jest 700 mm nad blatem; szafka zachowała górną krawędź',await get()===700&&v.items[2].cab.H===570&&v.items[2].cab.H+v.items[2].cab.dolGorny===720&&v.items[3].cab.H===720,v.items.map(i=>[i.cab.H,i.cab.dolGorny]));
   await p.locator('[data-p="agd"]').click();
   // Wykryj również display:none na grupie SVG (Chromium 131: isVisible potomka bywa mylące).
   await p.locator('[data-el="mak-plotno"][data-agd="0"]').waitFor({state:'attached'});
   const visible=(l)=>l.evaluateAll(els=>els.some(el=>{
    const r=el.getBoundingClientRect();
    if(!(r.width>0&&r.height>0))return false;
    for(let n=el;n;n=n.parentElement){
     const s=getComputedStyle(n);
     if(s.display==="none"||s.visibility==="hidden"||s.visibility==="collapse")return false;
    }
    return true;
   }));
   const pokazane=await Promise.all([visible(hood),visible(measure),visible(svg.locator('[data-el="mak-okap-rozmiar"]'))]);
   ok('po wyłączeniu Wyposażenia okap i oba jego wymiary się chowają',pokazane.every(v=>!v),pokazane);
 }
 ok('brak błędów JS',error.length===0,error);await c.close();
 for(const [name,config,expected] of [
  ['z płytą grzewczą',{plyta:true},true],['obydwa ciągi od prawej',{right:true},true],['bez blatu',{blat:false},false],['blat poza zasięgiem okapu',{poza:true},false]]){
   const {c,svg,measure,error}=await setup(config);
   ok(name+' — wymiar tylko nad realnym blatem',await measure.isVisible()===expected);
   if(expected)ok(name+' — dokładnie jedna miara 550 mm, bez duplikatu',await measure.count()===1&&await measure.getAttribute('data-od')==='550'&&await svg.locator('[data-el="mak-okap-plyta"]').count()===0);
   ok(name+' — brak błędów JS',error.length===0,error);await c.close();
 }
}finally{await b.close()}
process.exitCode=fail?1:0;
