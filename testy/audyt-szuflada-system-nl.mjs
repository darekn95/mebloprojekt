// Zmiana systemu jednej szuflady w technicznym (bez zakresu): wspolna NL 270 kolumny nie zostaje przy DXS-3D
// (blad „nie ma takiej długości w DXS-3D”); druga szuflada V-BOX zachowuje 270 jako wlasna (Claude 2026-12-23, podobny do A22-03).
import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT||'./pw.mjs');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const cab={name:'Szuflady',W:600,H:720,D:560,levels:[{h:null,cols:[{kind:'drawers',w:null,nl:270,drawers:[{h:'auto'},{h:'auto'}]}]}]};
const fixture={name:'Fikcyjny test NL',active:0,rooms:[{id:'p1',name:'Kuchnia'}],runs:[{id:'r1',roomId:'p1',name:'1',wallW:3200}],
  items:[{cab,runId:'r1',roomId:'p1'}]};
try{
  const p=await b.newPage({viewport:{width:1600,height:1100}});
  await p.addInitScript(proj=>{if(!sessionStorage.getItem('seed')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));sessionStorage.setItem('seed','1');}localStorage.setItem('mp-tryb','techniczny');},fixture);
  await p.goto(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
  const sel=p.locator('select[data-el="szuflada-system"]');
  if(!await sel.first().isVisible())await p.getByRole('heading',{name:'Struktura wnętrza',exact:true}).click();
  assert.equal(await sel.count(),2);
  await sel.first().selectOption('dxs');
  await p.waitForTimeout(1400);
  const col=await p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0]);
  console.log('kolumna',JSON.stringify({nl:col.nl,drawers:col.drawers.map(d=>({system:d.system,nl:d.nl}))}));
  assert.equal(col.nl??null,null,'Wspólna NL 270 powinna wrócić na auto.');
  const dxs=col.drawers.filter(d=>d.system==='dxs'), vbox=col.drawers.filter(d=>d.system!=='dxs');
  assert.equal(dxs.length,1); assert.equal(dxs[0].nl??null,null);
  assert.equal(vbox.length,1); assert.equal(vbox[0].nl,270,'Szuflada V-BOX zachowuje NL 270.');
  const tekst=await p.locator('body').innerText();
  assert.ok(!/nie ma takiej długości w DXS-3D/.test(tekst),'Brak błędu nieistniejącej prowadnicy.');
  console.log('  OK   Zmiana systemu jednej szuflady nie zostawia NL spoza katalogu DXS-3D.');
}finally{await b.close()}
