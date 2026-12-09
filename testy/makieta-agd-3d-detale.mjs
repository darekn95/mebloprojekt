import assert from 'node:assert/strict';
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL || 'http://127.0.0.1:5205/mebloprojekt-app.html';
const lv=(more={})=>({h:null,cols:[{kind:'doors',doors:2,shelfTargets:[null],...more}]});
const fixture={name:'AGD 3D QA',active:0,rooms:[{id:'p',name:'Kuchnia'}],runs:[
 {id:'d',roomId:'p',name:'Główny',zabudowa:'kuchnia',wallW:4100,worktop:true,D:550},
 {id:'g',roomId:'p',name:'Wiszące',tier:'gorny',wall:'d',offset:690,mountY:1520}
],items:[
 {name:'Słupek AGD',slupek:true,H:2050,levels:[
   {...lv({doors:0,sprzet:{typ:'piekarnik'}}),h:600}, {...lv({doors:0,sprzet:{typ:'mikrofala'}}),h:362},lv()]},
 {name:'Ekspres',naBlacie:[{typ:'ekspres',rozm:'24'}]},
 {name:'Indukcja',blatWyciecia:[{typ:'plyta',rozm:'60'}]},
 {name:'Mikrofala na blacie',naBlacie:[{typ:'mikrofala',rozm:'20'}]},
 {name:'Okap podszafkowy',okap:{typ:'podszafkowy',rozm:'60'},D:300,H:650}
].map((c,i)=>({runId:i===4?'g':'d',roomId:'p',cab:{W:600,H:720,D:550,levels:[lv()],...c}}))};
const checks=async plot=>{
 for(const typ of ['piekarnik','mikrofala','ekspres','okap','plyta']) {
   const d=plot.locator(`[data-el=agd-3d-${typ}]`).first();
   await d.waitFor({state:'attached'});
   assert.ok(await d.evaluate(x=>x.previousElementSibling?.tagName==='polygon' && x.getAttribute('pointer-events')==='none'));
 }
 assert.equal(await plot.locator('[data-el=agd-3d-plyta] ellipse').count(),4,'pola są okrągłe na pojedynczej ścianie szkła');
 assert.equal(await plot.locator('polygon[data-el=pole-grzewcze]').count(),0,'pola nie są osobnymi bryłami');
};
try {
 for(const mode of ['szczegolowa','prosta']){
  const p=await b.newPage({viewport:{width:1540,height:1030}});p.setDefaultTimeout(7500);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(({fixture,mode})=>{localStorage.setItem('mp-tryb',mode);if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(fixture));},{fixture,mode});
  await p.goto(app);
  const css=(el)=>p.locator(`[data-el=${el}]`);
  const drop=async (el,v)=>{await css(el).locator('button').first().click();await css(el).locator(`[role=option][data-v="${v}"]`).click()};
  await drop('mak-ciag','aktywny');await drop('mak-widoki','iso');
  const plot=css('mak-plotno');
  await checks(plot);
  if(process.env.AGD3_PNG && mode==='szczegolowa') await plot.locator('svg[data-cykle]').first().screenshot({path:process.env.AGD3_PNG});
  await drop('mak-widoki','3d');
  const rotation=css('mak-3d').locator('svg[data-cykle]');await rotation.scrollIntoViewIfNeeded();
  const bb=await rotation.boundingBox();
  const drag=async(dx,dy)=>{const x=bb.x+bb.width*.55,y=bb.y+Math.min(bb.height*.65,300);
    await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+dx,y+dy,{steps:10});await p.mouse.up();};
  await drag(0,-110);await checks(plot);
  const left=await plot.locator('[data-el=agd-3d-plyta]').getAttribute('transform');
  await drag(145,0);await checks(plot);
  const right=await plot.locator('[data-el=agd-3d-plyta]').getAttribute('transform');
  assert.notEqual(left,right,'detale obracają się z bryłą');
  await drag(0,160);
  assert.equal(await plot.locator('[data-el=agd-3d-plyta]').count(),0,'spód nie pokazuje pól grzewczych');
  await plot.locator('[data-el=agd-3d-okap][data-strona="5"]').waitFor({state:'attached'});
  await drag(0,-160);
  await drop('mak-ciag','szafka');await drop('mak-szafka',2);
  assert.equal(await plot.locator('[data-el=agd-3d-plyta] ellipse').count(),4);
  assert.equal(await plot.locator('[data-el=agd-3d-okap], [data-el=agd-3d-ekspres]').count(),0);
  await drop('mak-szafka',4);
  await plot.locator('[data-el=agd-3d-okap]').first().waitFor({state:'attached'});
  assert.equal(await plot.locator('[data-el=agd-3d-plyta]').count(),0);
  assert.deepEqual(errors,[]);
  console.log('OK: '+mode+', 45°, obrót w lewo i prawo, spód okapu i zakres jednej szafki');
  await p.close();
 }
} finally { await b.close(); }
