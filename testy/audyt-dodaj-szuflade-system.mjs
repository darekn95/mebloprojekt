// Audyt „w każdej sekcji programu”, 23.12.2026. „+ szuflada” ma zachować system
// kolumny, także nośność i otwieranie. Sprawdzamy wybór w edytorze i zapis.
import assert from 'node:assert/strict';
import pw from './pw.mjs';
const url = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
try {
  const page=await b.newPage({viewport:{width:1600,height:1100}});
  const col={kind:'drawers',w:null,nl:650,drawers:[{h:'auto',system:'tbx',nosnosc:65,push:true,handle:false}]};
  const cab={name:'Komoda',W:600,H:720,D:700,levels:[{h:null,cols:[col]}]};
  await page.addInitScript(cab=>{
    localStorage.setItem('mp-tryb','techniczny');
    if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify({
      name:'Nowa szuflada',active:0,rooms:[{id:'p1',name:'Pokój'}],runs:[],items:[{cab,roomId:'p1'}]}));
  },cab);
  await page.goto(url);
  const sel=page.locator('select[data-el="szuflada-system"]');
  if(!await sel.first().isVisible())await page.getByRole('heading',{name:'Struktura wnętrza',exact:true}).click();
  assert.equal(await sel.first().inputValue(),'tbx-push');
  assert.equal(await page.locator('[data-el=szuflada-nosnosc] select').inputValue(),'65');
  console.log('  OK   Wyjściowo TANDEMBOX 65 kg TIP-ON');
  await page.getByRole('button',{name:'+ szuflada',exact:true}).click();
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0].drawers.length===2);
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0]);
  const systems=await sel.evaluateAll(els=>els.map(e=>e.value));
  console.log('Systemy',systems,'NL',saved.nl);
  assert.deepEqual(systems,['tbx-push','tbx-push']);
  console.log('  OK   Obie szuflady mają te same prowadnice i otwieranie');
  assert.ok(saved.nl===650 && saved.drawers.every(d=>d.system==='tbx'&&d.nosnosc===65&&d.push&&d.handle===false));
  console.log('  OK   Po zapisie NL 650, 65 kg i TIP-ON bez uchwytów');
} finally {await b.close()}
