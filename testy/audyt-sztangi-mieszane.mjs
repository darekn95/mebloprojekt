import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT||'/opt/node22/lib/node_modules/playwright/index.js');
const {chromium}=pw.chromium?pw:pw.default;
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const lengths=[760,760,680,580,580,560,520,520];
const fixture={name:'Fikcyjna wycena profili',active:0,rooms:[{id:'p1',name:'Kuchnia 1'}],runs:[{id:'r1',roomId:'p1',name:'Ciąg 1',wallW:7000}],
items:lengths.map((L,i)=>({cab:{name:'Szafka '+(i+1),version:6,W:L+64,H:720,D:560,levels:[{cols:[{kind:'doors',hinge:'left',doors:1,handlePos:['gora'],handles:[true]}]}],handleModel:{model:'profilDocinany',blacha:1,sztanga:2500,od1:30,od2:30,cena:100}},roomId:'p1',runId:'r1'}))};
try {
 const p=await b.newPage({viewport:{width:1600,height:1100}});
 await p.addInitScript(proj=>{localStorage.setItem('mp-tryb','techniczny');window.__mpBezZwijania=true;if(!sessionStorage.getItem('seed')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));sessionStorage.setItem('seed','1');}},fixture);
 await p.goto(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
 const q=p.locator('section').filter({has:p.getByRole('heading',{name:'Wycena',exact:true})}).last();
 await q.getByRole('heading',{name:'Wycena',exact:true}).click();
 await q.locator('[data-el="zakres-wycena"]').getByRole('button',{name:'Projekt',exact:true}).click();
 await q.getByText('Przeliczam rozkrój',{exact:false}).waitFor({state:'hidden'});
 const row=q.getByRole('row').filter({hasText:'Profil Γ do docięcia'});
 await row.waitFor();
 const cells=await row.locator('td').allTextContents();
 console.log(cells);
 assert.match(cells.join(' '),/200[,.]00/);
 assert.match(cells.join(' '),/760.*680.*520.*520.*760.*580.*580.*560/);
 console.log('  OK   Wycena projektu: dwie sztangi i 200 zł na osiem odcinków.');
}finally{await b.close()}
