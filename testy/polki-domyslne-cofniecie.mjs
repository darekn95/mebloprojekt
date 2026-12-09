import assert from 'node:assert/strict';
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL || 'http://127.0.0.1:5205/mebloprojekt-app.html';
const col=(doors=1,shelfTargets=[null,null],more={})=>({kind:'doors',doors,shelfTargets,...more});
const lv=(...cols)=>({h:null,cols});
const cab=(name,levels,more={})=>({name,W:600,H:720,D:500,back:'none',shelfExtraSetback:'auto',levels,...more});
const cases=[
 [cab('Zamknięta QA',[lv(col())]),[['Półka',497,1]]],
 [cab('Otwarta QA',[lv(col(0))]),[['Półka',500,1]]],
 [cab('Mieszana QA',[lv(col(),col(0))],{W:1000}),[['Półka',497,1],['Półka',500,1]]],
 [cab('Dwa poziomy QA',[lv(col()),lv(col())]),[['Półka',497,2],['Półka przelotowa',500,1]]],
 [cab('Podział wewnątrz QA',[lv(col(1,[null,null,null,null],{podzial:[1],segmenty:[{doors:1},{doors:0}]}))]),[['Półka',497,1],['Półka',500,2]]],
 [cab('AGD QA',[{h:600,cols:[col(0,[null],{sprzet:{typ:'piekarnik'}})]},lv(col(0,[null],{sprzet:{typ:'mikrofala'}}))],{H:1100,D:560}),[['Półka przelotowa',560,1]]],
 [cab('Reczna QA',[lv(col())],{shelfExtraSetback:12}),[['Półka',488,1]]],
 [cab('Stara QA',[lv(col())],{shelfExtraSetback:0}),[['Półka',500,1]]],
 [cab('Archiwum QA',[lv(col())],{shelfExtraSetback:undefined}),[['Półka',500,1]]],
 [cab('Wpuszczany QA',[lv(col())],{frontMode:'inset'}),[['Półka',477,1]]],
];
const porzadek=(rows)=>rows.sort((a,b)=>a[0].localeCompare(b[0])||a[1]-b[1]);
const installPrint=async p=>p.evaluate(()=>{window.print=()=>{
 window.__polkiQA=[...document.querySelectorAll('.rp-page')].flatMap(e=>{
   const t=e.querySelector('.rp-tbl');
   if(t?.querySelector('th')?.textContent!=='Element')return [];
   return [{head:e.firstElementChild.textContent,rows:[...t.querySelectorAll('tbody tr')].map(tr=>[...tr.cells].map(td=>td.textContent)).filter(r=>/^Półka( |$)/.test(r[0])).map(r=>[r[0],Number(r[3]),Number(r[4])])}];
 });
};});
const print=async p=>{await installPrint(p);await p.getByRole('button',{name:'Zestawienie PDF',exact:true}).click();
 await p.waitForFunction(()=>window.__polkiQA); return p.evaluate(()=>window.__polkiQA);};
try{
 const p=await b.newPage({viewport:{width:1500,height:1000}});
 await p.addInitScript(projekt=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(projekt));localStorage.setItem('mp-tryb','techniczny');},
  {name:'Półki QA',active:0,rooms:[{id:'p',name:'Pokój'}],items:cases.map(([cab])=>({cab,roomId:'p'}))});
 await p.goto(app);const res=await print(p);
 for(const [x,expected] of cases){
   const item=res.find(r=>r.head.includes(x.name));
   assert.ok(item,x.name+': brak w PDF '+JSON.stringify(res.slice(0,2)));
   assert.deepEqual(porzadek(item.rows),porzadek(expected),x.name);
 }
 console.log('OK: 10 zestawień formatek: front vs otwarte, mieszana, poziom szafki i kolumny, AGD, stara, archiwalna, ręczna i wpuszczana');
 await p.close();
 const q=await b.newPage({viewport:{width:1500,height:1000}});
 await q.addInitScript(()=>localStorage.setItem('mp-tryb','techniczny'));
 await q.goto(app);
 await q.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')||'null')?.items?.length);
 assert.equal(await q.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.shelfExtraSetback),'auto','nowy projekt i szablon');
 await q.getByText('+ szafka',{exact:true}).first().click();
 await q.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.length===2);
 assert.equal(await q.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.shelfExtraSetback),'auto','dodanie bez szablonu');
 await q.reload();
 assert.equal(await q.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.shelfExtraSetback),'auto');
 console.log('OK: nowy projekt, świeża szafka, ponowne otwarcie');
 await q.close();
}finally{await b.close()}
