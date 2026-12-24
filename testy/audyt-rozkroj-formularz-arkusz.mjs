// Audyt „w każdej sekcji programu”, 23.12.2026. Dwa arkusze tego samego
// dekoru. Tylko kliknięta grupa ma pokazać formularz własnego kawałka.
import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
try {
  const page=await b.newPage({viewport:{width:1500,height:1200}});
  const item=(name,w,h)=>({cab:{name,W:600,H:720,D:250,levels:[{cols:[{kind:'doors',doors:0,shelfTargets:[null]}]}]},
    mat:{board:{name:'Wspólny dekor QA',color:'#d8c3a0',thickness:18,arkusz:{w,h}}}});
  await page.addInitScript(proj=>{
    window.__mpKartyOsobno=false;
    localStorage.setItem('mp-tryb','techniczny');
    localStorage.setItem('szafki:projekt',JSON.stringify(proj));
  },{name:'Dwa arkusze',active:0,items:[item('A',2800,2100),item('B',2400,1200)]});
  await page.goto(url);
  const rk=page.locator('#rozkroj');
  const grupy=rk.locator('div.space-y-3.border-t').filter({hasText:'Wspólny dekor QA'});
  const mala=grupy.filter({hasText:/2400 × 1200/});
  const duza=grupy.filter({hasText:/2800 × 2100/});
  await mala.locator('[data-el="resztki"] button').click();
  const szkic='[data-el="resztka-formularz"]';
  await mala.locator(szkic).waitFor();
  console.log('  OK   Formularz w grupie 2400 × 1200');
  assert.equal(await rk.locator(szkic).count(),1);
  assert.equal(await duza.locator('[data-el="resztki"] button').count(),1);
  console.log('  OK   Druga grupa tego samego dekoru zachowuje przycisk');
} finally {await b.close()}
