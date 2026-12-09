import assert from 'node:assert/strict';
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL || 'http://127.0.0.1:5205/mebloprojekt-app.html';
const fixture=(order,gap=0)=>{
 const cab=(name,W,H)=>({cab:{name,W,H,D:550,back:'none',slupek:H>1500,levels:[{h:null,cols:[{kind:'doors',doors:1,shelfTargets:[null]}]}]},roomId:'p',runId:'d'});
 const vit=cab('Witryna',800,2000), agd=cab('Słupek AGD',600,2000), nis=cab('Dolna',900,720), upper={...cab('Wisząca',600,740),runId:'g'};
 upper.cab.D=300;
 const by=[vit,agd,nis];
 return {name:'QA',active:order.length,rooms:[{id:'p',name:'Kuchnia'}],runs:[
  {id:'d',roomId:'p',name:'Dolny',wallW:4100,worktop:true,D:550,gap},
  {id:'g',roomId:'p',name:'Górny',tier:'gorny',wall:'d',mountY:1358,H:740,D:300,offset:0}
 ],items:[...order.map(i=>by[i]),upper]};
};
try{
 for(const mode of ['szczegolowa','prosta']){
 for(const [order,gap,caption,offset] of [
  [[0,1,2],0,'Słupek AGD',1400], [[0,1,2],5,'Słupek AGD',1405],
  [[1,0,2],0,'Witryna',1400], [[0,2,1],0,'Witryna',800], [[2,0,1],0,null,0]
 ]){
  const p=await b.newPage({viewport:{width:1450,height:1000}});p.setDefaultTimeout(7500);
  await p.addInitScript(({data,mode})=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(data));localStorage.setItem('mp-tryb',mode);},{data:fixture(order,gap),mode});
  await p.goto(app);await p.locator('[data-zakl=ciag]').click();
  const button=p.locator('[data-el=mak-gorny-przy-slupku]');
  await p.locator('[data-el=mak-gorny-pol-w]').waitFor();
  if(!caption) assert.equal(await button.count(),0);
  else {
   assert.equal(await button.innerText(),`przy słupku „${caption}” (${offset})`);
   await button.click();
   assert.equal(await p.locator('[data-el=mak-gorny-offset]').inputValue(),String(offset));
   await p.waitForFunction(n=>JSON.parse(localStorage.getItem('szafki:projekt')).runs[1].offset===n,offset);
  }
  await p.close();
 }
 console.log('OK: '+mode+', nazwa ostatniego słupka i ten sam wymiar dosunięcia');
 }
} finally { await b.close(); }
