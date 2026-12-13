import assert from 'node:assert/strict';
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL || 'http://127.0.0.1:5205/mebloprojekt-app.html';
const c=(i,back)=>({roomId:'p',cab:{name:'Szafka '+i,W:600,H:720,D:550,back,levels:[{h:null,cols:[{kind:'doors',doors:1,shelfTargets:[null]}]}]}});
try{
for(const back of ['hdf','none','board']){
const p=await b.newPage({locale:'pl-PL',viewport:{width:1450,height:950}});
p.setDefaultTimeout(10000);
await p.addInitScript(f=>{
 window.__mpKartyOsobno=false;
 localStorage.setItem('mp-tryb','szczegolowa');
 if (!localStorage.getItem('szafki:projekt')) localStorage.setItem('szafki:projekt',JSON.stringify(f));
}, {active:0,prices:{ciecie:3.5},rooms:[{id:'p',name:'Kuchnia'}],items:Array.from({length:20},(_,i)=>c(i,i===0?back:'hdf'))});
await p.goto(app);
await p.locator('[data-zakl=zamowienie]').click();
const q=p.locator('section').filter({has:p.getByRole('heading',{name:'Wycena',exact:true})}).last();
if (!await q.locator('[data-el="zakres-wycena"]').isVisible()) await q.getByRole('heading',{name:'Wycena',exact:true}).click();
await q.locator('[data-el="zakres-wycena"]').getByRole('button',{name:'Szafka',exact:true}).click();
const row=q.getByRole('row').filter({hasText:'Formatowanie płyty'});
const plan=p.locator('#rozkroj').count().then(async n=>n? p.locator('#rozkroj'):p.locator('section').filter({has:p.getByRole('heading',{name:/^Rozkrój na płycie/})}).last());
const groups=await (await plan).locator('[data-el="rozkroj-wymiary"]').evaluateAll(es=>es.map(e=>({label:e.previousElementSibling.textContent,sheet:e.parentElement.nextElementSibling.textContent})));
const qty=+(await row.locator('td').nth(1).innerText()).match(/^\d+/)[0];
console.log(back,qty,groups,await row.innerText());
assert.equal(qty,groups.reduce((n,g)=>n+Number(g.sheet.match(/^\d+/)[0]),0));

const input=row.getByRole('textbox',{name:'Cena brutto: Formatowanie płyty',exact:true});
const money=async ()=>(await row.locator('td').nth(3).innerText()).trim();
assert.equal(await input.inputValue(),'','stara cena nie jest wznawiana');
assert.equal(await input.getAttribute('placeholder'),'51.66');
assert.equal(await money(),(51.66*qty).toFixed(2));
await input.fill('3,50');
assert.equal(await money(),(3.5*qty).toFixed(2),'przecinek nie mnoży ceny przez 100');
await input.fill('-3,50');
assert.equal(await input.getAttribute('aria-invalid'),'true');
assert.equal(await money(),(3.5*qty).toFixed(2),'nieprawidłowa cena nie zmienia wyceny');
await input.press('Tab');
if(back==='hdf'){
  await q.locator('[data-el="zakres-wycena"]').getByRole('button',{name:'Projekt',exact:true}).click();
  await input.waitFor();
  const total=Number((await row.locator('td').nth(1).innerText()).match(/^\d+/)[0]);
  assert.ok(total>qty);
  assert.equal(await money(),(3.5*total).toFixed(2));
  await q.locator('[data-el="zakres-wycena"]').getByRole('button',{name:'Szafka',exact:true}).click();
}
await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).prices.formatowanieArkusza===3.5);
await p.reload();
if (!await q.isVisible()) await p.locator('[data-zakl=zamowienie]').click();
if (!await input.isVisible()) await q.getByRole('heading',{name:'Wycena',exact:true}).click();
assert.equal(await input.inputValue(),'3,5','zmiana zachowana po odświeżeniu');
await input.fill('0');
assert.equal(await money(),'—');
await input.fill('');
assert.equal(await money(),(51.66*qty).toFixed(2),'puste pole przywraca domyślną cenę');

await p.close();
}
console.log('OK: edycja ceny formatowania, przecinek, błędna i zerowa cena, domyślna, zapis, zgodność z rozkrojem i oba zakresy');
} finally {await b.close()}
