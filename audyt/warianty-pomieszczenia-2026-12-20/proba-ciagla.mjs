import assert from "node:assert/strict";
const pw = await import(process.env.PLAYWRIGHT || "/opt/node22/lib/node_modules/playwright/index.js");
const { chromium } = pw.chromium ? pw : pw.default;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium", args: ["--no-sandbox"] });
const url = process.env.URL || (process.env.STD ? "http://127.0.0.1:5199/standalone-local.html" : "http://127.0.0.1:5205/mebloprojekt-app.html");
const duration = Number(process.env.AUDIT_MS ?? 610000);
const stamp = () => new Date().toISOString();
const start = Date.now();
let iteration = 0, checks = 0;
const check = (v, msg) => { assert.ok(v, msg); checks++; };
console.log(JSON.stringify({start:stamp(),duration,url}));
async function proba(i) {
  const page = await browser.newPage({ viewport:{width:1540,height:1040} });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.setDefaultTimeout(11000);
  try {
    const groups = 1 + (i % 3), other = 1 + (i % 2);
    const rooms = [], items = [], allowed0 = [];
    for (let j = 0; j < groups + other; j++) {
      const variants = j < groups ? 2 + ((i+j)%3) : 1;
      const chosen = (i+j*2)%variants;
      for (let k = 0; k < variants; k++) {
        const id = 'p'+(rooms.length+1), roomName = 'Pokój QA ' + j;
        const name = roomName+(variants > 1 ? ' · Wariant '+(k+1) : '');
        rooms.push({ id, name, ...(variants>1 ? { grupaWariantow:'w'+(j+1), nazwaGrupyWariantow:roomName, wariantDoWyceny:k===chosen } : {}) });
        if(k===chosen) allowed0.push(id);
        const c = 1 + ((i+k+j)%2);
        for(let l=0;l<c;l++) items.push({roomId:id,cab:{name:'WSP'+id+'-'+l,W:500+((i*149+j*61+k*37+l*27)%600),H:720,D:540,
          frontMode:(i+j+k)%2?'overlay':'inset',levels:[{h:null,cols:[{kind:'doors',w:null,doors:1}]}]},
          mat:{back:{name:'HDF',thickness:3,color:(i+j+k)%4===0?'#000000':'#d8c3a0'}}});
      }
    }
    const doc = { name:'Projekt QA '+i, active:i%items.length, rooms, items, prices:{'plyta:HDF':222} };
    await page.addInitScript(f => {
      window.__mpBezZwijania = true;
      localStorage.setItem('mp-tryb','techniczny');
      if(!localStorage.getItem('szafki:projekt')) localStorage.setItem('szafki:projekt',JSON.stringify(f));
      window.print = () => { window.__qaPrinted = document.querySelector('.print-only')?.textContent || ''; };
    }, doc);
    await page.goto(url,{waitUntil:"domcontentloaded"});
    const q=page.locator('section').filter({has:page.getByRole('heading',{name:'Wycena',exact:true})}).last();
    if(!await q.locator('[data-el="zakres-wycena"]').isVisible()) await q.getByRole('heading',{name:'Wycena',exact:true}).click();
    const scope=q.locator('[data-el="zakres-wycena"]'), pane=page.locator('[data-pasek="pomieszczenia"]');
    const select=scope.locator('[data-el="wariant-do-wyceny"]');
    const projectScope=()=>scope.getByRole('button',{name:'Projekt',exact:true}).click();
    const storage=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
    const untilSave=(count)=>page.waitForFunction(count=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms.length===count,count);
    let allowed=new Set(allowed0);
    const checkQuote=async (target=allowed)=>{
      const count=items.filter(c=>target.has(c.roomId)).length;
      const t=await scope.innerText();
      check(t.includes(count+' '+(count===1?'szafka':count<5?'szafki':'szafek')),'niepoprawna liczba sztuk: '+t);
      await q.getByText('Przeliczam rozkrój',{exact:false}).waitFor({state:'hidden',timeout:15000});
      check(/\d+\.\d{2} zł brutto/.test(await q.locator('[data-el="wycena-razem"]').innerText()),'brak sumy');
    };
    await projectScope(); await checkQuote();
    check(await select.count() === groups,'brak selektora grup');
    for(let j=0;j<groups;j++){
      const group = rooms.filter(r=>r.grupaWariantow==='w'+(j+1));
      const prev=await select.nth(j).inputValue(), next=group[(group.findIndex(r=>r.id===prev)+1)%group.length].id;
      await select.nth(j).selectOption(next); allowed.delete(prev); allowed.add(next);
    }
    await checkQuote();
    if(i%3===0) {
      // Lokalny zapis migawki, nie kontakt z dostawcą ani wysłanie zamówienia.
      await page.locator('[data-el="zamowienia-otworz"]').click();
      await page.locator('[data-el="zamowienie-zapisz"]').click();
      await page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).zamowienia?.length===1);
      const saved=await storage();
      const names=new Set(saved.zamowienia[0].formatki.map(x=>x.gn));
      for(const it of items) check(names.has(it.cab.name)===allowed.has(it.roomId),'migawka zawiera ukrytą szafkę albo pomija wybraną: '+it.cab.name);
    } else if (i%3===1) {
      await page.getByRole('button',{name:'Zestawienie PDF',exact:true}).click();
      await page.waitForFunction(()=>window.__qaPrinted?.length>20);
      const t=await page.evaluate(()=>window.__qaPrinted);
      for(const it of items) check(t.includes(it.cab.name)===allowed.has(it.roomId),'PDF zawiera ukrytą szafkę albo pomija wybraną: '+it.cab.name);
    } else {
      const drawingRoom=rooms.find(r=>r.grupaWariantow&&!allowed.has(r.id));
      await pane.locator('[data-pokoj="'+drawingRoom.id+'"] button').first().click();
      check(!allowed.has(drawingRoom.id),'błędna próbka aktywny ≠ wybrany');
      await checkQuote();
      await scope.getByRole('button',{name:'Pomieszczenie',exact:true}).click();
      await checkQuote(new Set([drawingRoom.id]));
      await pane.locator('[data-el="utworz-wariant"]').click();
      await untilSave(rooms.length+1);
      const st=await storage(), r=st.rooms.find(x=> !rooms.some(o=>o.id===x.id));
      check(r.grupaWariantow===drawingRoom.grupaWariantow,'kopia przypisana do złej grupy');
      check(st.items[st.active]?.roomId===r.id,'rysunek nie przeszedł do kopii');
      check(st.items.filter(x=>x.roomId===r.id).length===items.filter(x=>x.roomId===drawingRoom.id).length,'kopia zgubiła szafkę');
      check(new Set(st.items.map(x=>x.nr)).size===st.items.length,'powtórzony numer szafki');
      await projectScope(); await checkQuote();
    }
    check(!errors.length,errors.join('; '));
  } finally { await page.close(); }
}
try {
  do {
    await proba(iteration);
    iteration++;
    console.log(JSON.stringify({iteration,checks,seconds:(Date.now()-start)/1000,at:stamp()}));
  } while (Date.now()-start < duration);
  console.log(JSON.stringify({result:"OK",iteration,checks,activeSeconds:(Date.now()-start)/1000,finished:stamp()}));
} finally { await browser.close(); }
