/* DR65-11/12 — blat może wejść w obcy korpus, choć korpusy się mijają;
   blat szafki samodzielnej powinien być widoczny w Planie, jak na rysunku głównym. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: DR65-11, DR65-12 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - sam blat wchodzący w sąsiedni słupek daje ostrzeżenie o kolizji, choć korpusy się mijają
   - kontrola: po odsunięciu słupka brak kolizji blatu
   - Plan rysuje blat szafki wolnostojącej (nawis 20 mm) tak jak główny rysunek
   - brak błędów JS w każdym wariancie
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
const ok=(name,on,detail='')=>{if(!on)errors++;console.log((on?'  OK   ':'  BLAD ')+name+(detail?' — '+detail:''));};
for(const route of ['kolizja','rozsuniete','wolna']){
 const ctx=await b.newContext({viewport:{width:1600,height:1200}}), p=await ctx.newPage();p.setDefaultTimeout(9000);const js=[];p.on('pageerror',e=>js.push(e.message));
 await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},fixture(route));
 try{
  await p.goto(url,{waitUntil:'networkidle'});
  const wRys=await p.locator('[data-el="mak-wymiar-blatu"]').allTextContents();
  await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
  const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
  await d.locator('[data-el="plan-2d-szafka"]').first().waitFor();
  const obrysy=await d.locator('[data-el="plan-2d-szafka"],[data-el="plan-2d-blat"]').evaluateAll(gs=>gs.map(g=>{
   const nums=g.getAttribute('points')?.trim().split(/[,\s]+/).map(Number)||[];
   const X=nums.filter((_,i)=>!(i%2)),Y=nums.filter((_,i)=>i%2);
   return {type:g.dataset.el,span:[Math.min(...X),Math.max(...X),Math.min(...Y),Math.max(...Y)]};
  }));
  const c=obrysy.find(x=>x.type==='plan-2d-blat'), B=obrysy.filter(x=>x.type==='plan-2d-szafka');
  const w=(await d.locator('[aria-live="polite"] p').allTextContents()).join(' ');
  if(route==='wolna'){
   await d.getByRole('button',{name:/^Ściana 1 ·/}).click();
   const wElewacji=await d.locator('[data-el="plan-elewacja-blat"] rect').evaluateAll(rs=>rs.map(r=>[2600-Number(r.getAttribute('y')),Number(r.getAttribute('height'))]));
   ok('DR65-12: Plan rysuje blat wolnostojący z nawisem 20 mm, jak główny rysunek',
    wRys.some(t=>t.includes('nawis 20 / 0'))&&c&&Math.round(c.span[1]-c.span[0])===620&&wElewacji.some(([g,h])=>g===720&&h===38),JSON.stringify({wRys,obrysy,wElewacji}));
  }else{
   const has=/blat.+nachodzi na.+Słupek wolnostojący/i.test(w);
   const bodies=B.length===2&&Math.min(B[0].span[3],B[1].span[3])<=Math.max(B[0].span[2],B[1].span[2]);
   const cut=c&&B.some(q=>q.span[2]>500&&c.span[3]>q.span[2]);
   ok(route==='kolizja'?'DR65-11: ostrzeżenie o kolizji samego blatu z sąsiednim słupkiem':'kontrola: po odsunięciu słupka brak kolizji blatu',
      route==='kolizja'?bodies&&cut&&has:bodies&&!cut&&!has,JSON.stringify({obrysy,w}));
  }
  ok(route+' bez błędów JS',!js.length,js.join(';'));
 }finally{await ctx.close();}
}
await b.close();
process.exitCode=errors?1:0;
