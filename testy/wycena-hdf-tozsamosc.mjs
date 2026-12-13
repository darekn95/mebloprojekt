import assert from 'node:assert/strict';
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const label='HDF';
const parts=(id,cena)=>({id,nazwa:label,kolor:'#d8c3a0',grubosc:18,arkusz:{w:2800,h:2100},cena});
const item=(id,roomId)=>({roomId,cab:{name:'Szafka '+id,W:900,H:720,D:550,back:'none',levels:[{h:null,cols:[{kind:'doors',doors:0,shelfTargets:[null]}]}]},mat:{board:{name:label,thickness:18,color:'#d8c3a0',plyta:id}}});
const fixture={wersja:2,name:'Wycena QA',active:1,rooms:[{id:'p1',name:'Pokój A'},{id:'p2',name:'Pokój B'}],runs:[],items:[item('idx-a','p1'),item('idx-b','p2')],plyty:[parts('idx-a',120),parts('idx-b',400)]};
fixture.items[0].cab.back='hdf';
fixture.items[0].mat={back:{name:'HDF',thickness:3,color:'#d8c3a0'}};
fixture.plyty.shift();
fixture.plyty[0].grubosc=3;
fixture.items[1].cab.back='hdf';
fixture.items[1].mat={back:{name:'HDF',thickness:3,color:'#d8c3a0',plyta:'idx-b'}};
const p=await b.newPage({locale:'pl-PL',viewport:{width:1450,height:950}});
p.setDefaultTimeout(7500);
const fails=[], errors=[];
p.on('pageerror',e=>errors.push(String(e)));
const same=(name,got,expected)=>{try{assert.deepEqual(got,expected);console.log('  OK   ',name,got);}catch{console.log('  BLAD ',name,got,'expected',expected);fails.push(name);}};
const q=p.locator('section').filter({has:p.getByRole('heading',{name:'Wycena',exact:true})}).last();
const bar=q.locator('[data-el="zakres-wycena"]');
const show=async()=>{
 if(!await q.isVisible())await p.locator('[data-zakl=zamowienie]').click();
 if(!await bar.isVisible())await q.getByRole('heading',{name:'Wycena',exact:true}).click();
};
const scope=async(name)=>{
 await bar.getByRole('button',{name,exact:true}).click();
 await q.getByRole('row').filter({hasText:'Formatowanie płyty'}).waitFor();
};
const amounts=async()=>await q.getByRole('row').filter({hasText:label}).evaluateAll(rs=>rs.map(r=>[r.cells[1].innerText.trim(),r.cells[3].innerText.trim()]).sort((a,b)=>a[1].localeCompare(b[1])));
const fmt=()=>q.getByRole('row').filter({hasText:'Formatowanie płyty'}).locator('td').nth(3).innerText();
try{
 await p.addInitScript(f=>{
  window.__mpKartyOsobno=false;
  window.__mpKartyOsobno=false;
  localStorage.setItem('mp-tryb','szczegolowa');
  if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(f));
 },fixture);
 await p.goto(app);
 await show();
 await scope('Szafka');same('szafka B',await amounts(),[['1 ark.','400.00']]);same('2 formatowania szafki: korpus i plecy',await fmt(),'103.32');
 await scope('Pomieszczenie');same('pokój B',await amounts(),[['1 ark.','400.00']]);
 await scope('Projekt');same('dwa arkusze różnych płyt',await amounts(),[['1 ark.','400.00'],['1 ark.','70.00']]);same('2 formatowania',await fmt(),'154.98');
 const own=q.getByRole('row').filter({hasText:label}).filter({hasText:'400.00'}).getByRole('textbox');
 if(await own.count()===1){
  const input=q.getByRole('row').filter({hasText:label}).getByRole('textbox').filter({visible:true});
  // select the custom panel's independent price input via its default amount
  const control=input.and(p.locator('[placeholder="400"]'));
  await control.fill('0');
  same('własna płyta za 0, zwykła nadal 70',await amounts(),[['1 ark.','—'],['1 ark.','70.00']]);
  await control.fill('490');
  await p.waitForFunction(()=>JSON.parse(localStorage['szafki:projekt']).prices['plytaw:idx-b']===490);
  await p.reload();await show();await scope('Szafka');same('po przeładowaniu szafka B ma własną cenę',await amounts(),[['1 ark.','490.00']]);
 }else{same('nie można edytować osobnej ceny własnej płyty',0,1);}
 same('bez błędów JS',errors,[]);
}finally{await b.close()}
process.exitCode=fails.length?1:0;
