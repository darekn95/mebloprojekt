import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT||'./pw.mjs');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const cab=(name,nl)=>({name,W:600,H:720,D:560,levels:[{h:null,cols:[{kind:'drawers',w:null,nl,drawers:[{h:'auto'},{h:'auto'}]}]}]});
const fixture={name:'Fikcyjny test NL',active:0,rooms:[{id:'p1',name:'Kuchnia'}],runs:[{id:'r1',roomId:'p1',name:'1',wallW:3200}],
items:[{cab:cab('Źródło',null),runId:'r1',roomId:'p1'},{cab:cab('Cel',270),runId:'r1',roomId:'p1'}]};
try{
 const p=await b.newPage({viewport:{width:1600,height:1100}});
 await p.addInitScript(proj=>{if(!sessionStorage.getItem('seed')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));sessionStorage.setItem('seed','1');}localStorage.setItem('mp-tryb','techniczny');},fixture);
 await p.goto(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
 const sel=p.locator('select[title^="System szuflady"]').first();
 if(!await sel.isVisible())await p.getByRole('heading',{name:'Struktura wnętrza',exact:true}).click();
 await sel.selectOption('dxs');
 await p.locator('[data-el="zakres-zbiorczy"][data-typ="szuflady"] [data-zakres="ciag"]').click();
 const result=await p.locator('[data-el="zakres-zbiorczy-wynik"]').innerText();
 await p.waitForTimeout(1400);
 const target=await p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.levels[0].cols[0]);
 console.log('wynik',result,'cel',JSON.stringify(target));
 assert.ok(target.drawers.every(d=>d.system==='dxs'));
 assert.equal(target.nl??null,null,'Długość niedostępna w DXS-3D powinna wrócić na auto.');
 console.log('  OK   Zakres systemu szuflad kasuje niezgodną długość NL kolumny.');
}finally{await b.close()}
