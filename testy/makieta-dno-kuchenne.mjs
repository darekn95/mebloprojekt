import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw,b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL||'http://127.0.0.1:5296/standalone.html',base=process.env.QA_BASELINE==='1';
const makeCab=(name,patch={})=>({name,W:600,H:720,D:550,legs:{on:true,height:100},levels:[{h:null,cols:[{kind:'doors',doors:2,shelfTargets:[null]}]}],...patch});
const fixture={name:'QA dno',active:0,rooms:[{id:'p',name:'Kuchnia QA'}],runs:[
 {id:'k',roomId:'p',name:'Kuchnia',wallW:4100,H:720,D:550,worktop:true,zabudowa:'kuchnia'},
 {id:'g',roomId:'p',name:'Górne',tier:'gorny',wall:'k',mountY:1400,worktop:false,zabudowa:'kuchnia'},
 {id:'s',roomId:'p',name:'Szafa bez blatu',wallW:2600,worktop:false,zabudowa:'szafa'}],
 items:[{roomId:'p',runId:'k',cab:makeCab('Stara szafka',{bottomMode:'between',joints:{botL:'between',botR:'between'}})},
 {roomId:'p',runId:'g',cab:makeCab('Stara wisząca',{D:300,legs:{on:false}})},
 {roomId:'p',runId:'s',cab:makeCab('Stara szafa',{H:2000})}]};
async function setup(mode,src=fixture){
 const p=await b.newPage({viewport:{width:1600,height:1000}});p.setDefaultTimeout(7500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(({src,mode})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(src));if(!localStorage.getItem('mp-tryb'))localStorage.setItem('mp-tryb',mode);localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:false,fronty:true}));},{src,mode});
 await p.goto(app);
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
 const inc=async(n)=>{await p.waitForFunction(n=>JSON.parse(localStorage.getItem('szafki:projekt')).items.length===n,n);const pr=await read();return pr.items[pr.active]};
 const group=(name)=>p.locator('[data-el=pasek-ciagow-lista] > div').filter({has:p.getByRole('button',{name: name==='Kuchnia'?'Stara szafka':'Stara szafa',exact:true})});
 const add=async(name,tpl)=>{const gr=group(name).first();if(tpl)await gr.locator('[data-el=z-szablonu]').selectOption(tpl);else await gr.getByRole('button',{name:'+ szafka',exact:true}).click();};
 const tile=async(id)=>{const tab=p.locator('[data-el=makieta] nav [data-zakl=dodaj]'),cat=p.locator('[data-dodaj=szafki]'),q=p.locator(`[data-el=mak-wzor][data-id="${id}"]`);
   if(!(await cat.isVisible()))await tab.click();
   if(await cat.getAttribute('aria-expanded')!=='true')await cat.click();
   if(!(await q.count()))await p.locator('[data-el=mak-grupa]').filter({hasText:/Kuchnia.*dół/i}).locator('[data-el=mak-grupa-nagl]').first().click();
   await q.click();await p.locator('[data-el=mak-wybrany-teraz]').click();
 };
 return {p,errors,read,inc,add,tile,group};
}
const dno=(c)=>[c.joints?.botL??(c.bottomMode==='outside'?'over':'between'),c.joints?.botR??(c.bottomMode==='outside'?'over':'between')];
const check=(c,over)=>assert.deepEqual(dno(c),Array(2).fill(over?'over':'between'));
async function technical(){
 const {p,errors,read,inc,add,group}=await setup('techniczny');
 await add('Kuchnia');let x=await inc(4);assert.equal(x.runId,'k');check(x.cab,!base);
 if(base){console.log('BASELINE + szafka → dno między bokami');await p.close();return;}
 // CSV reports physically full-width bottom, not just checked buttons.
 await p.locator('[data-el=korner-otworz]').first().click();
 await p.locator('[data-el=korner-tekst]').first().click();
 const cutting=(await p.locator('[data-el=korner-csv]').first().inputValue()).trim().split(/\r?\n/).map(x=>x.split(';'));
 assert.ok(cutting.some(r=>r[4]==='Dno'&&[+r[1],+r[2]].includes(x.cab.W)));
 let old=(await read()).items.find(q=>q.cab.name==='Stara szafka').cab;check(old,false);
 // Explicit adjustment still wins over the newly chosen default and persists.
 const bottomControls=p.getByText('Dno',{exact:true}).filter({visible:true}).and(p.locator('span.w-16')).first().locator('..');
 await bottomControls.getByRole('button',{name:'między',exact:true}).first().click();
 await p.waitForFunction(()=>{const q=JSON.parse(localStorage.getItem('szafki:projekt'));return q.items[q.active].cab.joints?.botL==='between'});
 assert.deepEqual(dno((await read()).items.find(q=>q.cab.name===x.cab.name).cab),['between','over']);
 await p.getByRole('button',{name:'Stara szafka',exact:true}).first().click();
 const copy=p.getByRole('button',{name:'Stara szafka',exact:true}).first().locator('..').locator('[data-el=duplikuj]');
 if(await copy.count()===0) throw new Error('Nie znaleziono duplikowania starej szafki');
 await copy.click();check((await inc(5)).cab,false);
 await add('Kuchnia','slupek');x=await inc(6);assert.ok(x.cab.H>1500);check(x.cab,false);
 await add('Kuchnia','zmywarka');x=await inc(7);assert.equal(x.cab.sprzetCiagu.typ,'zmywarka');check(x.cab,false);
 await add('Szafa bez blatu','stojaca');x=await inc(8);assert.equal(x.runId,'s');check(x.cab,false);
 const groups=p.locator('[data-el=pasek-ciagow-lista] > div');
 const g=groups.filter({has:p.getByRole('button',{name:'Stara wisząca',exact:true})}).first();
 await g.locator('[data-el=z-szablonu]').selectOption('wiszaca');x=await inc(9);assert.equal(x.runId,'g');check(x.cab,false);
 await p.reload();
 old=(await read()).items.find(q=>q.cab.name==='Stara szafka').cab;check(old,false);
 assert.deepEqual(errors,[]);
 console.log('OK Techniczny: CSV Dno pełna szerokość, ręczna zmiana i kopia, górne, słupek, AGD bez korpusu, szafa bez blatu');await p.close();
}
async function mock(){
 const {p,errors,read,inc,tile}=await setup('szczegolowa');
 await tile('zlewowa');let x=await inc(4);assert.equal(x.cab.W,800);check(x.cab,!base);
 if(base){console.log('BASELINE szafka zlewowa → dno między bokami');await p.close();return;}
 assert.equal(x.cab.blatWyciecia[0].typ,'zlew');
 let pr=await read();
 const drawn=p.locator(`[data-el=makieta-rysunek] [data-el=makieta-szafka][data-idx="${pr.active}"] rect[x="0"][width="800"][height="18"]`);
 assert.ok(await drawn.count());
 await p.locator('[data-el=makieta] nav [data-zakl=ciag]').click();
 await p.locator('[data-el=mak-ciag-dno][data-v=tak]').click();
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).runs[0].wspolneDno);
 await tile('dolna1');x=await inc(5);assert.deepEqual(x.cab.dnoZCiagu,{botL:'over',botR:'over'});
 const sharedPrint=await p.evaluate(()=>{window.dispatchEvent(new Event('beforeprint'));const txt=document.querySelector('.print-only')?.textContent||'';window.dispatchEvent(new Event('afterprint'));return txt});
 assert.match(sharedPrint,/Dno ciągu/);
 await p.locator('[data-el=makieta] nav [data-zakl=ciag]').click();
 await p.locator('[data-el=mak-ciag-dno][data-v=nie]').click();
 await p.waitForFunction(()=>!JSON.parse(localStorage.getItem('szafki:projekt')).runs[0].wspolneDno);
 pr=await read();check(pr.items[pr.active].cab,true);check(pr.items.find(q=>q.cab.name==='Stara szafka').cab,false);
 assert.deepEqual(errors,[]);
 console.log('OK Makieta: zlew + rysunek, nowa szafka wspólnego dna, zdjęcie wspólnego dna odtwarza starą i nową konstrukcję');await p.close();
}
async function corner(){
 const {p,errors,inc}=await setup('techniczny');
 await p.getByTitle(/Nowy ciąg — szafki stojące/).click();
 const dialog=p.locator('[data-el=kreator-rogu]');await dialog.waitFor();
 const rog=dialog.getByRole('button',{name:'Pod kątem prostym (narożnik)',exact:true});
 await rog.click();
 await dialog.locator('select').filter({has:p.locator('option[value=L]')}).selectOption('L');
 await dialog.getByRole('button',{name:'Utwórz ciąg',exact:true}).click();
 const x=await inc(4);assert.equal(x.cab.corner.on,true);assert.ok(x.cab.corner.arm>0);check(x.cab,true);
 assert.deepEqual(errors,[]);
 console.log('OK kreator narożny: rzeczywisty korpus L na pełnym dnie');await p.close();
}
async function newProject(){
 const {p,errors,inc}=await setup('techniczny');
 await p.getByRole('button',{name:'Nowy projekt',exact:true}).click();
 await p.locator('[data-el=start-rodzaj][data-v=kuchnia]').click();
 const x=await inc(1);assert.equal(x.cab.W,800);check(x.cab,true);
 await p.locator('[data-el=tryb] [data-tryb=techniczny]').click();
 await p.locator('[data-el=korner-otworz]').first().click();
 await p.locator('[data-el=korner-tekst]').first().click();
 const cutting=(await p.locator('[data-el=korner-csv]').first().inputValue()).trim().split(/\r?\n/).map(x=>x.split(';'));
 assert.ok(cutting.some(r=>r[4]==='Dno'&&[+r[1],+r[2]].includes(800)));

 assert.deepEqual(errors,[]);
 console.log('OK nowa kuchnia: pierwsza szafka 800 na pełnym dnie');await p.close();
}
async function suspendedLegacy(){
 const legacy=structuredClone(fixture);legacy.runs[0].mountY=160;delete legacy.runs[0].zabudowa;
 const {p,errors,inc,add}=await setup('techniczny',legacy);
 await add('Kuchnia','stojaca');const x=await inc(4);assert.equal(x.runId,'k');check(x.cab,true);
 assert.deepEqual(errors,[]);
 console.log('OK mocowany niżej stary ciąg kuchenny bez własnego pola zabudowa');await p.close();
}
try{await technical();await mock();if(!base){await corner();await newProject();await suspendedLegacy();}}finally{await b.close()}
