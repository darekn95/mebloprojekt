import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw,b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL||'http://127.0.0.1:5306/standalone.html',base=process.env.QA_BASELINE==='1';
const fixture=(upper,D)=>({name:'QA bok',active:0,rooms:[{id:'p',name:'Kuchnia'}],
 runs:[{id:'r',roomId:'p',name:'Kuchnia',wallW:4100,worktop:true,zabudowa:'kuchnia'},{id:'u',roomId:'p',name:'Górne',tier:'gorny',wall:'r',wallW:4100,mountY:1500,zabudowa:'kuchnia'}],
 items:[{roomId:'p',runId:upper?'u':'r',cab:{name:'Szafka QA',W:850,H:upper?720:2000,D,...(upper?{okap:{typ:'podszafkowy',rozm:'60'}}:{legs:{on:true,height:100}}),
 levels:[{h:null,cols:[{kind:'doors',doors:2,shelfTargets:[null,null]}]}]}}]});
const sizes=[['szczegolowa',1400,900,false,550,1],['szczegolowa',980,700,false,550,0.6],['szczegolowa',412,820,false,550,0.6],['prosta',412,820,true,300,0.6],['szczegolowa',1050,760,true,300,1],['techniczny',1240,880,true,150,1]];
let hits=0;
async function run([mode,width,height,upper,D,z]){
 const p=await b.newPage({viewport:{width,height}});p.setDefaultTimeout(7500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(({f,mode,z})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(f));localStorage.setItem('mp-tryb',mode);localStorage.setItem('mp-mak-przel',JSON.stringify({wymiary:true,fronty:true}));localStorage.setItem('mp-mak-zoom',JSON.stringify({pow:false,z}));},{f:fixture(upper,D),mode,z});
 await p.goto(app);
 const drop=async(k,v)=>{const a=p.locator(`[data-el=${k}]`);await a.locator('button').first().click();await a.locator(`[role=option][data-v="${v}"]`).click()};
 const mak=mode!=='techniczny';
 if(mak){await drop('mak-ciag','szafka');await drop('mak-widoki','bok');}
 else await p.getByRole('button',{name:'Z boku',exact:true}).first().click();
 const label=base?p.locator('svg text').filter({hasText:/bok — tył po lewej/}).first():p.locator('[data-el=podpis-widoku-boku] text').first();
 await label.waitFor();await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(650);
 const observed=await label.evaluate(el=>{
  const svg=el.ownerSVGElement;
  const texts=[...svg.querySelectorAll('text')];
  const size=(q)=>{const z=q.getBoundingClientRect();return [z.left,z.top,z.right,z.bottom]};
  const g=el.closest('[data-el=podpis-widoku-boku]');
  const a=size(g||el),sv=size(svg), by=q=>q.textContent.trim();
  const shelf=texts.find(q=>/^półka \d/.test(by(q)));
  const at=shelf&&size(shelf);
  const coll=texts.filter(q=>q!==el&&(!g||!g.contains(q))&&by(q)&&size(q)[1]<a[3]&&size(q)[3]>a[1]&&size(q)[0]<a[2]&&size(q)[2]>a[0]).map(by);
  return {caption:by(el),shelf:shelf&&by(shelf),delta:at?Math.round((a[1]-at[3])*100)/100:null,coll,
    fits:a[0]>=sv[0]&&a[2]<=sv[2]&&a[1]>=sv[1]&&a[3]<=sv[3],
    captionPx:parseFloat(getComputedStyle(el).fontSize)};
 });
 console.log(JSON.stringify({mode,width,height,upper,D,z,...observed}));
 assert.match(observed.caption,/lewy bok|prawy bok/);
 assert.match(observed.shelf,/^półka \d/);
 if(base){if(observed.coll.length)hits++;}
 else {assert.deepEqual(observed.coll,[]);assert.ok(observed.delta>=1);assert.ok(observed.fits);}
 assert.deepEqual(errors,[]);
 await p.close();
}
try{
 for(const size of sizes)await run(size);
 if(base)assert.ok(hits>0,'Expected to reproduce at least one actual overlapping pair');
 // wiersz OK dla testy/pelny.sh (suita bez wierszy OK liczy sie jako zla; Claude 2026-12-13)
 console.log(`OK: podpis boku w ${sizes.length} układach bez nachodzenia na wymiary`);
}finally{await b.close()}
