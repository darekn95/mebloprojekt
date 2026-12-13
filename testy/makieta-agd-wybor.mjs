import pw from './pw.mjs';
import assert from 'node:assert/strict';
const {chromium}=pw, b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html'), base=process.env.QA_BASELINE==='1';
const fixture={name:'AGD QA',active:0,rooms:[{id:'p',name:'Kuchnia'}],
 runs:[{id:'r',roomId:'p',name:'Kuchnia',wallW:4100,worktop:true,zabudowa:'kuchnia'},{id:'u',roomId:'p',name:'Górne',tier:'gorny',wall:'r',wallW:4100,mountY:1500,zabudowa:'kuchnia'}],
 items:[['Okapowa','u',{okap:{typ:'teleskopowy',rozm:'60'}}],['Zlewowa','r',{blatWyciecia:[{typ:'zlew',rozm:'1'}]}],['Pusta','r',{}],['Wiele','r',{blatWyciecia:[{typ:'plyta',rozm:'30'}],naBlacie:[{typ:'ekspres'}]}]]
 .map(([name,runId,more])=>({roomId:'p',runId,cab:{W:800,H:720,D:560,name,levels:[{h:null,cols:[{kind:'doors',doors:2,shelfTargets:[null]}]}],...more}}))};
const run=async(mode)=>{
 const p=await b.newPage({viewport:{width:1600,height:1000}});p.setDefaultTimeout(7500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(({fixture,mode})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(fixture));localStorage.setItem('mp-tryb',mode);localStorage.setItem('mp-mak-przel',JSON.stringify({zgory:false,fronty:true}));},{fixture,mode});
 await p.goto(app);
 const agd=p.locator('[data-dodaj=agd]'), title=p.locator('[data-el=makieta-karta-agd] b').first();
 const card=p.locator('[data-el=makieta-karta-agd]'), local=p.locator('[data-el=mak-agd-szafka]');
 const option=local.locator('[data-el=mak-agd-szafka-wybierz]');
 const next=p.getByRole('button',{name:'Następna szafka',exact:true});
 const prev=p.getByRole('button',{name:'Poprzednia szafka',exact:true});
 const cabinet=i=>p.locator(`[data-el=makieta-rysunek] [data-el=makieta-szafka][data-idx="${i}"]`).last();
 const devices=p.locator('[data-el=mak-agd-wybierz]');
 const dropdown=async i=>{const el=p.locator('[data-el=mak-szafka-wybor], [data-el=mak-szafka]').filter({has:p.locator('button[aria-haspopup]')}).first();await el.locator('button').first().click();await el.locator(`[role=option][data-v="${i}"]`).click()};
 const active=async i=>p.waitForFunction(i=>JSON.parse(localStorage.getItem('szafki:projekt')).active===i,i);
 const assertTitle=async(name)=>{await card.waitFor();assert.match(await title.textContent(),name)};
 const cabClick=async i=>{const c=cabinet(i);await c.scrollIntoViewIfNeeded();const pt=await c.evaluate(q=>{const t=q.ownerSVGElement.createSVGPoint();t.x=220;t.y=220;const x=t.matrixTransform(q.getScreenCTM());return {x:x.x,y:x.y}});await p.mouse.click(pt.x,pt.y);await active(i)};
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.map(({cab:c})=>({name:c.name,okap:c.okap,blatWyciecia:c.blatWyciecia,naBlacie:c.naBlacie})));
 const added=()=>p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[3].cab.blatWyciecia.some(x=>x.typ==='zlew'));
 await p.locator('[data-el=makieta] nav [data-zakl=dodaj]').click();
 if(await agd.getAttribute('aria-expanded')!=='true') await agd.click();
 await devices.filter({hasText:/Okap/i}).click(); await assertTitle(/Okap/i);
 const initial=await read();
 await cabClick(1);
 if(base){await assertTitle(/Okap/i);console.log('BASELINE stale hood → sink drawing '+mode);await p.close();return;}
 await assertTitle(/^Zlew$/);
 await card.getByRole('button',{name:'Zamknij',exact:true}).click();
 await card.waitFor({state:'detached'});
 assert.equal(await option.count(),1);
 if(mode==='szczegolowa') await next.click(); else await dropdown(2); await active(2);
 await p.locator('[data-el=mak-agd-szafka-pusta]').waitFor();await card.waitFor({state:'detached'});
 assert.match(await local.textContent(),/Pusta/);
 if(mode==='szczegolowa') await prev.click(); else await dropdown(1); await active(1); await assertTitle(/^Zlew$/);
 await dropdown(3);await active(3);
 await card.waitFor({state:'detached'});
 assert.equal(await option.count(),2);
 await option.filter({hasText:/Ekspres/i}).click(); await assertTitle(/Ekspres/i);
 await option.filter({hasText:/Płyta/i}).click(); await assertTitle(/Płyta/i);
 assert.deepEqual(await read(),initial);
 const tile=p.locator('[data-el=mak-agd][data-id=zlew]');
 // Klik i bezpośrednio do wybranej szafki (ma już inne urządzenia).
 await tile.click(); await p.locator('[data-el=mak-wybrany-teraz]').click();
 await added();await assertTitle(/^Zlew$/);
 await card.locator('[data-el=agd-rozm-v][data-v="2"]').click();
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[3].cab.blatWyciecia[1]?.rozm==='2');
 const changed=await read();
 assert.deepEqual(changed[0],initial[0]);assert.deepEqual(changed[1],initial[1]);assert.deepEqual(changed[3].blatWyciecia[0],initial[3].blatWyciecia[0]);
 // Przeciągnij zlew z nadal otwartej karty okapu bez wstępnej zmiany aktywnej szafki.
 await devices.filter({hasText:/Okap/i}).click();await assertTitle(/Okap/i);
 const dst=cabinet(2);await dst.scrollIntoViewIfNeeded();
 const pos=await dst.evaluate(q=>{const a=q.ownerSVGElement.createSVGPoint();a.x=220;a.y=220;const x=a.matrixTransform(q.getScreenCTM());return {x:x.x,y:x.y};});
 const dt=await p.evaluateHandle(()=>new DataTransfer());await tile.dispatchEvent('dragstart',{dataTransfer:dt});
 const target=(await p.evaluateHandle(({x,y})=>document.elementFromPoint(x,y),pos)).asElement();
 await target.dispatchEvent('dragover',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});await target.dispatchEvent('drop',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
 await active(2);await assertTitle(/^Zlew$/);
 assert.equal((await read())[2].blatWyciecia[0].typ,'zlew');
 assert.deepEqual(errors,[]);
 console.log('OK '+mode+': rysunek, strzałki, lista szafek, zamknij, brak, kilka, edycja właściwego zlewu, klik i przeciągnięcie');await p.close();
};
try{for(const m of ['szczegolowa','prosta'])await run(m)}finally{await b.close()}
