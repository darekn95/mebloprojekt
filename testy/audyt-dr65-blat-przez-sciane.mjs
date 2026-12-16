/* Nawis blatu wychodzący poza obrys, korpus wewnątrz. Styk z licem dozwolony. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: DR65-15 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - blat głębszy niż pomieszczenie (nawis poza obrys, korpus w środku) — komunikat „Blat … wychodzi poza ściany pomieszczenia”
   - styk blatu z licem ściany i większa głębokość pokoju — bez komunikatu
   - brak błędów JS
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const panel={mode:'blat',material:'worktop',widthMode:'outside',overL:20,overR:20,overFront:100,overBack:0};
const cab=(name,W,H,D,x={})=>({name,W,H,D,back:'hdf',legs:{on:false},plinth:{on:false},levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}],...x});
const fixture=tryb=>({name:'QA osobne blaty',active:0,rooms:[{id:'p1',name:'Pokój',plan:{v:1,sync:{R:4000},closed:true,points:[[0,0,'a'],[4000,0,'b'],[4000,1200,'c'],[0,1200,'d']].map(([x,y,id])=>({x,y,id,h:2600})),fixtures:[],openings:[],mounts:tryb==='wolna'?[]:[{runId:'R',wallId:'a',at:0,reverse:false}]}}],runs:tryb==='wolna'?[]:[{id:'R',roomId:'p1',name:'Ciąg z blatem',wallW:4000,ceiling:2600,worktop:false}],
 items:tryb==='wolna'?[{roomId:'p1',runId:null,planWolna:{roomId:'p1',wallId:'a',od:'right'},cab:cab('Własny blat',600,720,550,{top:{...panel,overR:0}})}]:[
 {roomId:'p1',runId:'R',cab:cab('Dolna pod blatem',600,720,550,{top:{...panel,overL:0}})},
 {roomId:'p1',runId:null,planWolna:{roomId:'p1',wallId:'d',od:'left'},cab:cab('Słupek wolnostojący',tryb==='kolizja'?620:500,2000,310)}
 ]});
let errors=0;
for(const depth of [625,650,700]){
 const f=fixture('rozsuniete');
 f.items=f.items.slice(0,1);
 f.rooms[0].plan.points[2].y=f.rooms[0].plan.points[3].y=depth;
 const ctx=await b.newContext({viewport:{width:1600,height:1200}}), p=await ctx.newPage();p.setDefaultTimeout(9000);
 const js=[];p.on('pageerror',e=>js.push(e.message));
 await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},f);
 try {
   await p.goto(url,{waitUntil:'networkidle'});
   await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
   const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
   await d.locator('[data-el="plan-2d-blat"]').first().waitFor();
   const [korp,blat]=await d.locator('[data-el=plan-2d-szafka],[data-el=plan-2d-blat]').evaluateAll(gs=>gs.map(g=>Math.max(...g.getAttribute('points').trim().split(/[,\s]+/).map(Number).filter((_,i)=>i%2))));
   const wiad=(await d.locator('[aria-live="polite"] p').allTextContents()).join(' ');
   const hit=/blat.+wychodzi poza ściany/i.test(wiad);
   const ok=korp<depth&&blat===650&&hit===(depth<650)&&!js.length;
   errors+=!ok;
   console.log((ok?'  OK   ':'  BLAD ')+' '+JSON.stringify({depth,korp,blat,wiad,js}));
 }finally{await ctx.close();}
}
await b.close();
process.exitCode=errors?1:0;
