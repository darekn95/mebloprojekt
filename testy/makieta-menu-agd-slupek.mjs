import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('./vendorpkg/package.json',import.meta.url))('playwright');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const issues=[]; let checks=0;
const ok=(name,got,detail='')=>{if(got){checks++;console.log('  OK   '+name)}else{issues.push(name);console.log('  BLAD '+name+' '+JSON.stringify(detail))}};
const fixture={name:'AGD pod prawym przyciskiem',active:0,rooms:[{id:'p1',name:'Kuchnia'}],
  runs:[{id:'R',roomId:'p1',name:'Kuchnia',wallW:3200,worktop:true,zabudowa:'kuchnia'},{id:'S',roomId:'p1',name:'Garderoba',wallW:2200,zabudowa:'szafa'}],
  items:[['Dolna',720,'R'],['Słupek',2000,'R'],['Garderoba',2300,'S']].map(([name,H,runId])=>({roomId:'p1',runId,cab:{name,W:600,H,D:560,levels:[{h:null,cols:[{kind:'doors',doors:2,w:null}]}]}}))};
const run=async (mode)=>{
 const ctx=await b.newContext({viewport:{width:1450,height:mode==='prosta'?690:950}}),p=await ctx.newPage(),error=[];
 p.on('pageerror',e=>error.push(e.message));p.setDefaultTimeout(7500);
 await p.addInitScript(({proj,mode})=>{
   if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));
   localStorage.setItem('mp-tryb',mode);localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:false,fronty:true}));},{proj:fixture,mode});
 await p.goto(app);
 const cab=i=>p.locator(`[data-el="mak-plotno"] svg [data-el="makieta-szafka"][data-idx="${i}"]`).first();
 const btnSel=p.locator('button[data-zakl="szafka"]');
 const menu=p.getByRole('dialog',{name:'Co zmienić?'});
 const agd=menu.getByRole('button',{name:'AGD',exact:true});
 const stored=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
 const wait=async(f,arg)=>p.waitForFunction(([s,a])=>Function('return ('+s+')')()(JSON.parse(localStorage.getItem('szafki:projekt')),a),[f.toString(),arg]);
 const right=async i=>{await cab(i).click({button:'right'});await menu.waitFor();};
 await right(1);
 ok(mode+': prawy klik wybrał właściwy słupek', (await menu.innerText()).includes('„Słupek”'));
 const ma=await agd.isVisible();
 ok(mode+': skrót AGD istnieje nawet dla słupka bez sprzętu',ma);
 if(ma){
   await agd.click();
   ok(mode+': skrót otwiera Dodaj → AGD', (await p.locator('[data-dodaj="agd"]').getAttribute('aria-expanded'))==='true'&&!(await menu.isVisible()));
   ok(mode+': słupek jest zaznaczony na rysunku',await cab(1).locator('[data-el="makieta-zaznaczona"]').isVisible());
   ok(mode+': wejście do palety nie dodaje od razu sprzętu', !((await stored()).items[1].cab.levels.some(x=>x.cols.some(c=>c.sprzet))));
   await p.locator('[data-el="mak-agd"][data-id="piekarnik"]').click();
   await p.locator('[data-el="mak-wybrany-teraz"]').click();
   await wait(q=>q.items[1].cab.levels.some(x=>x.cols.some(c=>c.sprzet?.typ==='piekarnik')));
   const after=await stored();
   ok(mode+': piekarnik trafia do wskazanego słupka, nie do sąsiada', after.items[1].cab.levels.some(x=>x.cols.some(c=>c.sprzet?.typ==='piekarnik'))&&!after.items[0].cab.levels.some(x=>x.cols.some(c=>c.sprzet)));
   await right(1);
   const baked=menu.getByRole('button',{name:/piekarnik/i});
   ok(mode+': nadal jest osobny skrót do już wstawionego piekarnika',await baked.isVisible());
   await baked.click();
   ok(mode+': skrót piekarnika zaznacza właściwy sprzęt na liście',await p.locator('[data-el="mak-agd-lista"] li[aria-current="true"]').filter({hasText:/piekarnik/i}).isVisible());
 }else await menu.getByRole('button',{name:'Zamknij',exact:true}).click();
 if((await btnSel.getAttribute('aria-pressed'))!=='true')await btnSel.click();
 const chip=p.locator('[data-el="mak-szer-v"][data-v="800"]');
 ok(mode+': przycisk 800 mm w karcie słupka',await chip.isVisible());
 if(await chip.isVisible()){
   await chip.click(); await wait(q=>q.items[1].cab.W===800);
   const after=await stored();
   ok(mode+': zmienia się tylko szerokość wskazanego słupka', after.items[1].cab.W===800&&after.items[1].cab.H===2000&&after.items[0].cab.W===600);
   ok(mode+': 800 jest podświetlone', (await chip.getAttribute('aria-pressed'))==='true');
   await p.reload(); await right(1);
   ok(mode+': po ponownym wczytaniu szerokość słupka nadal to 800 mm',(await stored()).items[1].cab.W===800);
   await menu.getByRole('button',{name:'Zamknij',exact:true}).click();
 }
 const runs=p.locator('[data-el="mak-ciag"]');
 await runs.locator('button').first().click();
 await runs.locator('[role="option"][data-v="wszystkie"]').click();
 await right(2);
 ok(mode+': garderoba nie dostaje palety kuchennego AGD', !(await agd.isVisible()));
 ok(mode+': bez błędów JS',error.length===0,error); await ctx.close();
};
try{await run('szczegolowa');await run('prosta')}finally{await b.close()}
console.log(checks+' OK, '+issues.length+' BLAD');
assert.deepEqual(issues,[]);
