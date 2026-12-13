/* Otwór okrągły: obrys elewacji != prostokąt ograniczający. */
import pw from './pw.mjs';
const url = process.env.PLAN_URL || (process.env.STD
  ? 'http://127.0.0.1:5199/standalone-local.html?allow=1'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const base={name:"Instalacje QA",active:0,rooms:[{id:"p1",name:"Kuchnia"}],runs:[{id:"A",roomId:"p1",name:"Ściana A",worktop:false,mountY:0,gap:0}],items:[{roomId:"p1",runId:"A",cab:{name:"Korpus",W:600,H:720,D:560,plinth:{on:true,height:100,mode:"under"}}}]};
(async()=>{let b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium",args:['--no-sandbox']});
let p=await b.newPage({viewport:{width:1500,height:1000}});p.setDefaultTimeout(5000);p.on("pageerror",e=>console.log("error",e.message));
let btn=(name)=>p.getByRole("button",{name,exact:true}), d=p.getByRole("dialog",{name:"Plan pomieszczenia"}), f=(l,v)=>d.getByLabel(l).fill(String(v)), s=(l,v)=>d.getByLabel(l).selectOption(v);
let msg=()=>d.locator('[aria-live="polite"] p').allInnerTexts();
await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','techniczny');localStorage.setItem('mebloprojekt-standalone-unlocked','1');}},base);
try{
await p.goto(url);
await btn('Plan pomieszczenia').click();await btn('Prostokąt 4 × 3 m').click();await btn('Ściana 1 · 4000 mm').click();
await s('Ciąg z bieżącego pomieszczenia','A');await f('Odsunięcie ciągu (mm)',0);await btn('Przypnij do wybranej ściany').click();

let checks=[];
const check=(label,got,expected)=>{checks.push({label,got,expected});console.log((got === expected ? "  OK   " : "  BLAD ") + label + " — otrzymano " + got + ", oczekiwano " + expected)};
const add=async(shape,x,z)=>{
  await s('Rodzaj elementu','vent');await s('Kształt otworu',shape);
  await f('Odstęp elementu od krawędzi (mm)',x);
  await f(shape==="round"?"Średnica otworu (mm)":"Szerokość elementu (mm)",100);
  if(shape==="rect") await f("Wysokość elementu (mm)",100);
  await f('Element nad podłogą (mm)',z);await btn('Dodaj element').click();
};
const blocked=async()=> (await msg()).some(x=>x.includes('wentylacyjny: zasłonięty'));
const clear=async()=>{await d.locator("li").filter({hasText:"Otwór kominowy / wentylacyjny"}).getByRole('button',{name:'Usuń element',exact:true}).last().click()};
for(const [shape,x,z,expected,label] of [
  ['round',590,810,false,'Ø100 outside corner clearance > radius'],
  ['round',580,810,false,'Ø100 corner exact tangent 30:40:50'],
  ['round',579,810,true,'Ø100 enters corner'],
  ['rect',590,810,true,'100×100 rectangle in overlapping corner'],
  ['rect',600,810,false,'100×100 rectangle touches side'],
]){await add(shape,x,z);check(label,await blocked(),expected);await clear();}
if (checks.some(c=>c.got!==c.expected)) process.exitCode = 1;
}finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});
