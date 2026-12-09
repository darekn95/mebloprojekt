import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw, b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL || 'http://127.0.0.1:5292/standalone.html', base=process.env.QA_BASELINE==='1';
const fixture=worktop=>({name:'Zlew QA',active:0,rooms:[{id:'p',name:'Kuchnia'}],
 runs:[{id:'r',roomId:'p',name:'Kuchnia',wallW:4100,worktop,H:720,D:550,zabudowa:'kuchnia'}],
 items:[{roomId:'p',runId:'r',cab:{W:600,H:720,D:550,name:'Stara zlewowa bez zlewu',legs:{on:true,height:100},levels:[{h:null,cols:[{kind:'doors',doors:2,shelfTargets:[null]}]}]}}]});
async function one(mode,worktop,path){
 const p=await b.newPage({viewport:{width:1600,height:1000}});p.setDefaultTimeout(7500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(({f,mode})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(f));if(!localStorage.getItem('mp-tryb'))localStorage.setItem('mp-tryb',mode);},{f:fixture(worktop),mode});
 await p.goto(app);
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
 const addtab=p.locator('[data-el=makieta] nav [data-zakl=dodaj]'), door=p.locator('[data-dodaj=szafki]'), sink=p.locator('[data-el=mak-wzor][data-id=zlewowa]');
 await addtab.click();if(await door.getAttribute('aria-expanded')!=='true')await door.click();
 if(!await sink.count()) await p.locator('[data-el=mak-grupa]').filter({hasText:/Kuchnia.*dół/i}).locator('[data-el=mak-grupa-nagl]').first().click();
 await sink.waitFor();
 if(path==='tile'){await sink.click();await p.locator('[data-el=mak-wybrany-teraz]').click();}
 else {
   const dst=p.locator('[data-el=makieta-rysunek] [data-el=makieta-szafka][data-idx="0"]').last();
   await dst.scrollIntoViewIfNeeded();
   const pos=await dst.evaluate(q=>{const a=q.ownerSVGElement.createSVGPoint();a.x=480;a.y=350;const v=a.matrixTransform(q.getScreenCTM());return {x:v.x,y:v.y};});
   const dt=await p.evaluateHandle(()=>new DataTransfer());await sink.dispatchEvent('dragstart',{dataTransfer:dt});
   const target=(await p.evaluateHandle(({x,y})=>document.elementFromPoint(x,y),pos)).asElement();
   await target.dispatchEvent('dragover',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});await target.dispatchEvent('drop',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
 }
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.length===2);
 let pr=await read(), newIdx=pr.active, item=pr.items[newIdx].cab;
 assert.equal(item.W,800);
 assert.equal(!!pr.runs[0].worktop,worktop);
 assert.equal(pr.runs.length,1);
 assert.equal((pr.items.find(x=>x.cab.name==='Stara zlewowa bez zlewu').cab.blatWyciecia||[]).length,0);
 if(base){assert.equal((item.blatWyciecia||[]).length,0);console.log('BASELINE widoczna szafka 800, brak zlewu: '+mode+' '+path);await p.close();return;}
 assert.deepEqual(item.blatWyciecia.map(({typ,rozm})=>({typ,rozm})),[{typ:'zlew',rozm:'1'}]);
 assert.equal(item.levels[0].cols[0].shelfTargets.length,1);
 if(!worktop)await p.getByText(/Szafka ma zapisany zlew/).waitFor();
 const svgCut=p.locator(`[data-el=mak-plotno] [data-el=wyciecie-blatu][data-idx="${newIdx}"]`).first();
 const agd=p.locator('[data-dodaj=agd]');
 const checkAgd=async(top)=>{
   if(await agd.getAttribute('aria-expanded')!=='true')await agd.click();
   const card=p.locator('[data-el=makieta-karta-agd][data-rodz=wyc]');
   await card.waitFor();
   assert.match(await card.textContent(),/480 × 480 mm/);
   assert.equal(await card.locator('[data-el=agd-zlew-bez-blatu]').count(),top?0:1);
   if(top)await svgCut.waitFor();else assert.equal(await svgCut.count(),0);
 };
 const report=async()=>p.evaluate(()=>{window.dispatchEvent(new Event('beforeprint'));const txt=document.querySelector('.print-only')?.textContent||'';window.dispatchEvent(new Event('afterprint'));return txt});
 await checkAgd(worktop);
 let print=await report();
 if(worktop) assert.match(print,/wycięcie pod zlew 480 × 480/i);else assert.doesNotMatch(print,/wycięcie pod zlew/i);
 if(!worktop){
   await p.locator('[data-el=makieta] nav [data-zakl=ciag]').click();
   await p.locator('[data-el=mak-ciag-blat][data-v=tak]').click();
   await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).runs[0].worktop);
   await addtab.click(); await checkAgd(true);
   assert.match(await report(),/wycięcie pod zlew 480 × 480/i);
 }
 pr=await read();
 const rails=pr.items[newIdx].cab.levels[0].cols[0].rails;
 assert.ok(rails.some(x=>x.paraPodBlat&&x.orient==='front'&&!x.fromBack));
 await p.reload();
 await addtab.click();await checkAgd(true);
 assert.equal((await read()).items[newIdx].cab.blatWyciecia.length,1);
 await p.locator('[data-el=tryb] [data-tryb=techniczny]').click();
 await p.getByText('Wycięcia w blacie nad szafką',{exact:true}).first().waitFor();
 await p.locator('[data-el=korner-otworz]').first().click();
 await p.locator('[data-el=korner-tekst]').first().click();
 const csv=await p.locator('[data-el=korner-csv]').first().inputValue();
 assert.doesNotMatch(csv,/wycięcie pod zlew|^.*;480;480;/mi);
 if(mode==='szczegolowa' && worktop){
   const snapshot=await read();
   snapshot.name='Zlew QA po imporcie';
   await p.locator('[data-el="wczytaj-plik"] input').setInputFiles({name:'zlewy-qa.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(snapshot))});
   await p.locator('[data-el=import-zastap]').click();
   await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).name==='Zlew QA po imporcie');
   assert.equal((await read()).items.flatMap(x=>x.cab.blatWyciecia||[]).length,1);
 }
 assert.deepEqual(errors,[]);
 console.log('OK '+JSON.stringify({mode,worktop,path,'print':'480 × 480',csvRows:csv.trim().split(/\r?\n/).length}));
 await p.close();
}
try{
 await one('szczegolowa',true,'tile');
 await one('prosta',true,'drop');
 if(!base) await one('szczegolowa',false,'tile');
}finally{await b.close()}
