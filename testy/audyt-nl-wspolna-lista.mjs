// Audyt „w każdej sekcji programu”, 23.12.2026. NL kolumny musi pasować do wszystkich
// dziedziczących szuflad. Indywidualne długości pozostają dostępne.
import assert from 'node:assert/strict';
import pw from './pw.mjs';
const url = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
try {
  const page=await b.newPage({viewport:{width:1600,height:1100}});
  const col={kind:'drawers',w:null,drawers:[{h:'auto'},{h:'auto',system:'dxs'}]};
  const cab={name:'Komoda',W:600,H:720,D:700,levels:[{h:null,cols:[col]}]};
  await page.addInitScript(cab=>{
    localStorage.setItem('mp-tryb','techniczny');
    if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify({
      name:'Nowa szuflada',active:0,rooms:[{id:'p1',name:'Pokój'}],runs:[],items:[{cab,roomId:'p1'}]}));
  },cab);
  await page.goto(url);
  const sel=page.locator('select[data-el="szuflada-system"]');
  if(!await sel.first().isVisible())await page.getByRole('heading',{name:'Struktura wnętrza',exact:true}).click();

  const wspolna=page.getByText('głębokość NL',{exact:true}).locator('..').locator('select');
  const indywidualne=page.locator('select[title^="Głębokość NL tej szuflady"]');
  const opcje=el=>el.locator('option').evaluateAll(l=>l.map(o=>o.value));
  assert.equal(await sel.count(),2);
  const lista=await opcje(wspolna);
  console.log('Lista wspólna',lista);
  if(lista.includes('270')){
    await wspolna.selectOption('270');
    console.log((await page.locator('body').innerText()).match(/[^\n]*nie ma takiej długości[^\n]*/)?.[0]);
  }
  assert.ok(!lista.includes('270')&&lista.includes('300'));
  console.log('  OK   DXS-3D i V-BOX mają wspólną NL 300, bez 270');
  const vbox=indywidualne.nth(1);
  assert.ok((await opcje(vbox)).includes('270'));
  console.log('  OK   Własne NL 270 nadal dostępne dla V-BOX');
  await vbox.selectOption('270');
  await wspolna.selectOption('300');
  await page.waitForFunction(()=>{const c=JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels[0].cols[0];return c.nl===300 && c.drawers[0].nl===270});
  console.log('  OK   Własne 270 i wspólne 300 zapisane razem');
  assert.equal(await vbox.locator('option[value=""]').innerText(),'NL 300');
  console.log('  OK   Po usunięciu wyjątku lista zapowiada przejęcie 300 mm z kolumny');
} finally {await b.close()}
