/* Ramka klocka z rzutu od przodu nie może zostać na widoku bez celu 2D. */
import pw from './pw.mjs';
import assert from 'node:assert/strict';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={name:'QA ramka',active:0,rooms:[{id:'p1',name:'Pokój'}],runs:[{id:'R',name:'Ściana 1',roomId:'p1',wallW:3000,gap:0,worktop:false,zabudowa:'szafa'}],
 items:[{roomId:'p1',runId:'R',cab:{name:'Szafa QA',W:850,H:2600,D:560,legs:{on:false},back:'hdf',
 levels:[{h:null,cols:[{kind:'doors',doors:1,shelfTargets:[520,null]}]}]}}]};
const p=await b.newPage({viewport:{width:1600,height:1200}});
const js=[];p.on('pageerror',e=>js.push(e.message));
let failures=0;
try{
 await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},fixture);
 await p.goto(url,{waitUntil:'networkidle'});await p.locator('[data-el=makieta] nav [data-zakl="szuflady"]').click();
 const tile=p.locator('[data-el=mak-klocki-karty] [data-el=mak-klocek][data-id="szu-1"]');
 const frames=p.locator('[data-el=mak-ramka]');
 const v=p.locator('[data-el=mak-widoki]');
 const widok=async id=>{await v.locator('button').first().click();await v.locator('[role=option][data-v="'+id+'"]').click();};
 const check=(name,ok)=>{console.log((ok?'  OK  ':'  BLAD ')+name);if(!ok)failures++;};
 await tile.click();await frames.first().waitFor();
 check('Ramki istnieją z przodu',await frames.count()>0);
 for(const id of ['3d','bok','iso']){
  await widok(id);
  await p.locator('[data-el=mak-widok-inny]').first().waitFor();
  await p.waitForTimeout(120);
  check('Bez ramek od przodu w widoku '+id,await frames.count()===0);
 }
 await widok('przod');
 await tile.click();await frames.first().waitFor();
 check('Rysunek od przodu nadal pozwala użyć klocka',await frames.count()>0);
 check('Brak błędów JS',js.length===0);
} finally {await b.close();}
process.exitCode=failures?1:0;
