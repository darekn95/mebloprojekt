import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT||'./pw.mjs');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={name:"Uchwyty fikcyjne",active:0,rooms:[{id:"p1",name:"Kuchnia 1"}],runs:[{id:"r1",roomId:"p1",name:"Ciąg 1",wallW:3200}],
items:[["Źródło",420],["Szersza",750]].map(([name,W])=>({cab:{name,version:6,W,H:720,D:560,levels:[{cols:[{kind:"doors",hinge:"left",doors:1,handlePos:["gora"]}]}],handleModel:{model:"profilDocinany",blacha:1,sztanga:2000}},roomId:"p1",runId:"r1"}))};
try {
 {
 const mode=process.env.STD?'standalone':'artifact';
 const ctx=await b.newContext({viewport:{width:1600,height:1100}});
 const p=await ctx.newPage();p.setDefaultTimeout(10000);
 await p.addInitScript(projekt=>{if(!sessionStorage.getItem('seed')){localStorage.setItem('szafki:projekt',JSON.stringify(projekt));sessionStorage.setItem('seed','1');}localStorage.setItem('mp-tryb','techniczny');window.__mpBezZwijania=true;},fixture);
 await p.goto(url);
 await p.getByRole('heading',{name:'Struktura wnętrza',exact:true}).waitFor();
 const param=p.locator('[data-el="model-uchwytu-szafki"] [data-param=sztanga]');
 if(!await param.isVisible())await p.getByRole('heading',{name:'Struktura wnętrza',exact:true}).click();
 await param.fill('500');await param.press('Enter');
 await p.locator('[data-el="zakres-modelu-uchwytu"] [data-zakres=pokoj]').click();
 const status=await p.getByRole('status').filter({hasText:'Zmieniono:'}).innerText();
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.handleModel.sztanga===500);
 assert.match(status,/Zmieniono: 0, pominięto: 1/);
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.handleModel.sztanga),2000);
 console.log('  OK   Szersza szafka zachowuje sztangę wystarczającą do docięcia.');
 await ctx.close();
 }
}finally{await b.close()}
