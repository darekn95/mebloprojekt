import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT||'./pw.mjs');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const cab=(name,c)=>({name,W:600,H:1200,D:560,levels:[{h:null,cols:[c]}]});
const fixture={name:'Fikcyjny test drzwi odcinka',active:0,rooms:[{id:'p1',name:'Kuchnia'}],runs:[{id:'r1',roomId:'p1',name:'1',wallW:3200}],
items:[{cab:cab('Źródło',{kind:'doors',doors:1,handles:[true],hinge:'left'}),runId:'r1',roomId:'p1'},
{cab:cab('Cel',{kind:'doors',doors:0,w:null,shelfTargets:[null,null],podzial:[0],segmenty:[{doors:1,hinge:'left'},{doors:0}]}),runId:'r1',roomId:'p1'}]};
try{
 const p=await b.newPage({viewport:{width:1600,height:1100}});
 await p.addInitScript(proj=>{if(!sessionStorage.getItem('seed')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));sessionStorage.setItem('seed','1');}localStorage.setItem('mp-tryb','techniczny');},fixture);
 await p.goto(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
 const otw=p.locator('[data-el="otwieranie-szafki"]');
 if(!await otw.isVisible())await p.getByRole('heading',{name:'Struktura wnętrza',exact:true}).click();
 await otw.getByRole('button',{name:'tip-on',exact:true}).click();
 const zakres=p.locator('[data-el="zakres-zbiorczy"][data-typ="otwieranie"] [data-zakres="ciag"]');
 await zakres.click();
 const result=await p.locator('[data-el="zakres-zbiorczy-wynik"]').innerText();
 await p.waitForTimeout(1400);
 const target=await p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.levels[0].cols[0]);
 console.log('wynik',result,'cel',JSON.stringify(target));
 assert.equal(target.segmenty[0].otwieranie?.[0]??target.otwieranie?.[0],'tipon');
 assert.equal(target.segmenty[0].handles?.[0]??target.handles?.[0],false);
 console.log('  OK   Zakres obejmuje drzwi w odcinku kolumny otwartej.')
}finally{await b.close()}
