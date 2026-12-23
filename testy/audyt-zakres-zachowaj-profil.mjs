// Audyt „w każdej sekcji programu”, 23.12.2026. Przy zbiorczym wyborze modelu
// sprawdź zachowanie istniejącego profilu, jego ceny i odcinka w wycenie.
import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const profil={model:'profilDocinany',blacha:1,sztanga:2500,od1:30,od2:50,cena:70};
const fixture={name:'Profil',active:0,rooms:[{id:'p1',name:'Pokój'}],runs:[],
  items:['A','B','C'].map((name,i)=>({roomId:'p1',cab:{name,W:600,H:720,D:550,
    levels:[{cols:[{kind:'doors',doors:1,handlePos:['gora'],handles:[true]}]}],
    ...(i===1?{handleModel:profil}:{})}}))};
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
try {
  const p=await b.newPage({viewport:{width:1600,height:1100}});
  await p.addInitScript(proj=>{
    window.__mpKartyOsobno=false;
    localStorage.setItem('mp-tryb','techniczny');
    if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));
  },fixture);
  await p.goto(url);
  const model=p.locator('[data-el="model-uchwytu-szafki"] select');
  if(!await model.isVisible())await p.getByRole('heading',{name:'Struktura wnętrza',exact:true}).click();
  await model.selectOption('profilDocinany');
  await p.locator('[data-el="zakres-modelu-uchwytu"] [data-zakres=pokoj]').click();
  await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[2].cab.handleModel?.model==='profilDocinany');
  console.log('  OK   Nowy model trafił do szafki C');
  const zapis=await p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.handleModel);
  assert.deepEqual(zapis,profil);
  console.log('  OK   Szafka B zachowuje cenę, sztangę i oba odsunięcia');
  const q=p.locator('section').filter({has:p.getByRole('heading',{name:'Wycena',exact:true})}).last();
  await q.getByRole('heading',{name:'Wycena',exact:true}).click();
  await q.locator('[data-el="zakres-wycena"]').getByRole('button',{name:'Projekt',exact:true}).click();
  const row=q.getByRole('row').filter({hasText:'Profil Γ do docięcia'});
  await row.waitFor();
  const txt=await row.innerText();
  console.log(txt);
  assert.match(txt,/70[,.]00/);
  assert.match(txt,/516/);
  console.log('  OK   Wycena projektu nadal obejmuje profil 516 mm za 70 zł');
}finally{await b.close()}
