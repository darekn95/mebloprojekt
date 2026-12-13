import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const base=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const errors=[];
const failed=[];
async function run(name, fn, mouse=false) {
 const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:!mouse,isMobile:!mouse});
 page.on('pageerror',e=>errors.push(e.message));
 try {
  await page.addInitScript(()=>{if(!localStorage.getItem('szafki:projekt')){
   localStorage.setItem('szafki:projekt', JSON.stringify({name:'Plan QA',active:0,rooms:[{id:'p1',name:'Kuchnia'}],runs:[{id:'r1',roomId:'p1',name:'Dolne'}],items:[{roomId:'p1',runId:'r1',cab:{name:'Szafka',W:600,H:720,D:550}}]}));
   localStorage.setItem('mp-tryb','techniczny');
  }});
  await page.goto(base);
  const open=()=>page.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
  await open();
  const svg=page.locator('[data-el="plan-2d"]');
  await svg.scrollIntoViewIfNeeded();
  const cdp=await page.context().newCDPSession(page);
  const box=await svg.boundingBox();
  assert.ok(box?.width>100);
  const pt=(x,y,id=1)=>({x:Math.round(box.x+x*box.width),y:Math.round(box.y+y*box.height),id});
  const send=(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
  const count=()=>svg.locator('[data-plan-punkt]').count();
  const corners=svg.locator('[data-plan-punkt]');
  await fn({svg,page,pt,send,count,corners,open});
  console.log('  OK   '+name);
 } catch(e){failed.push(name);console.error('  BLAD '+name+': '+e.message)}
 finally {await page.close();}
}
try {
 await run('one-finger tap creates one corner',async({pt,send,count})=>{
  await send('touchStart',pt(.3,.4));await send('touchEnd');assert.equal(await count(),1);
 });
 await run('one-finger drag draws preview and wall; saves and reloads',async({svg,page,pt,send,count,open})=>{
  await send('touchStart',pt(.25,.36));await send('touchMove',pt(.7,.36));await svg.locator('[data-el="plan-podglad-odcinka"]').waitFor();await send('touchEnd');
  assert.equal(await count(),2);assert.equal(await svg.locator('[data-plan-sciana]').count(),1);
  await page.getByRole('button',{name:'Zapisz plan',exact:true}).click();
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan?.points?.length===2);
  await page.reload();await open();assert.equal(await count(),2);
 });
 await run('a second contact cannot replace the original wall',async({svg,page,pt,send,count})=>{
  const a=pt(.25,.35),b=pt(.68,.35),other=pt(.48,.66,2);
  await send('touchStart',a);await send('touchMove',b);await svg.locator('[data-el="plan-podglad-odcinka"]').waitFor();
  await send('touchStart',b,other);
  // CDP touchEnd with the first contact still present releases only the second.
  await send('touchEnd',b);await send('touchMove',pt(.74,.35));await send('touchEnd');
  assert.equal(await count(),2);assert.equal(await svg.locator('[data-plan-sciana]').count(),1);
  const line=svg.locator('[data-plan-sciana] line').first();
  assert.equal(await line.getAttribute('y1'),await line.getAttribute('y2'));
 });
 await run('own cancel drops draft; next drag works',async({svg,pt,send,count})=>{
  await send('touchStart',pt(.25,.36));await send('touchMove',pt(.7,.36));await svg.locator('[data-el="plan-podglad-odcinka"]').waitFor();await send('touchCancel');
  assert.equal(await count(),0);
  await send('touchStart',pt(.25,.36));await send('touchMove',pt(.7,.36));await send('touchEnd');assert.equal(await count(),2);
 });
 await run('mouse still draws a wall',async({page,pt,count})=>{
  const a=pt(.25,.36),b=pt(.7,.36);
  await page.mouse.move(a.x,a.y);await page.mouse.down();await page.mouse.move(b.x,b.y);await page.mouse.up();assert.equal(await count(),2);
 },true);
 assert.deepEqual(errors,[]);
 assert.deepEqual(failed,[]);
} finally {await browser.close();}
