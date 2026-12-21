import assert from 'node:assert/strict';
import pw from './pw.mjs';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={name:'Zmywarka i suwak 3D',active:0,rooms:[{id:'p',name:'Kuchnia'}],
  runs:[{id:'d',roomId:'p',name:'Dolny',zabudowa:'kuchnia',wallW:3300,worktop:true,D:550}],
  items:[
    {name:'Szuflady',levels:[{h:null,cols:[{kind:'drawers',drawers:[{h:'auto',handle:true},{h:'auto'}]}]}]},
    {name:'Zmywarka wolnostojąca',H:850,sprzetCiagu:{typ:'zmywarkaW',szer:600,pokrywa:true}},
    {name:'Zmywarka do zabudowy',sprzetCiagu:{typ:'zmywarka',szer:600}}
  ].map(c=>({runId:'d',roomId:'p',cab:{W:600,H:720,D:550,...c}}))};
try{
  for(const mode of ['szczegolowa','prosta']){
    const p=await b.newPage({viewport:{width:1440,height:950}});p.setDefaultTimeout(7500);
    const errors=[];p.on('pageerror',e=>errors.push(e.message));
    await p.addInitScript(({fixture,mode})=>{localStorage.setItem('mp-tryb',mode);if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(fixture));},{fixture,mode});
    await p.goto(app);
    const el=s=>p.locator('[data-el="'+s+'"]');
    const drop=async (name,v)=>{await el(name).locator('button').first().click();await el(name).locator('[role=option][data-v="'+v+'"]').click();};
    const draw=el('mak-widok-inny');
    const dish=draw.locator('[data-el="agd-3d-zmywarka"]');
    const drawer=draw.locator('polygon[data-el="front-szuflady-3d"]');
    const slider=el('mak-3d-kat');
    for(const [scope,view] of [['aktywny','iso'],['aktywny','3d'],['szafka','3d']]){
      await drop('mak-ciag',scope);
      await drop('mak-widoki',view);
      if(scope==='aktywny') {
        await dish.waitFor({state:'attached'});
        assert.ok(await dish.evaluate(x=>x.previousElementSibling?.tagName==='polygon' && x.getAttribute('pointer-events')==='none'));
        if(process.env.DISH_PNG && view==='3d' && mode==='szczegolowa') await draw.locator('svg[data-cykle]').first().screenshot({path:process.env.DISH_PNG});
      }
      const toggle=el('mak-3d-otwarcie').getByRole('button',{name:'zamknięte',exact:true});
      const sig=async()=>await drawer.evaluateAll(ns=>ns.map(n=>n.getAttribute('points')).sort());
      await drawer.first().waitFor({state:'attached'});
      const closed=await sig();
      await toggle.click();
      await slider.fill('0');
      assert.deepEqual(await sig(),closed,'0° cofa fronty całkowicie');
      await slider.fill('45');
      const half=await sig();
      assert.notDeepEqual(half,closed,'45° wysuwa szuflady');
      await slider.fill('90');
      const full=await sig();
      assert.notDeepEqual(full,half,'90° wysuwa dalej niż 45°');
      await slider.fill('110');
      assert.deepEqual(await sig(),full,'wysuw nie przekracza prowadnicy');
      await slider.fill('45');
      assert.deepEqual(await sig(),half,'cofnięcie suwaka wsuwa szuflady');
      await slider.fill('0');
      assert.deepEqual(await sig(),closed);
      await el('mak-3d-otwarcie').getByRole('button',{name:'otwarte',exact:true}).click();
    }
    await drop('mak-szafka',1);
    await dish.waitFor({state:'attached'});
    const equipment = el('mak-przel').locator('[data-p=agd]');
    for (const scope of ['aktywny','szafka']) {
      await drop('mak-ciag',scope);
      await dish.waitFor({state:'visible'});
      await equipment.click();
      // Widoczność potomnego SVG w Chromium może ignorować display:none grupy nadrzędnej.
      await p.locator('[data-el="mak-plotno"][data-agd="0"]').waitFor({state:'attached'});
      const nadalWidoczne=await dish.evaluateAll(els=>els.some(el=>{
        const r=el.getBoundingClientRect();
        if(!(r.width>0&&r.height>0))return false;
        for(let n=el;n;n=n.parentElement){
          const s=getComputedStyle(n);
          if(s.display==="none"||s.visibility==="hidden"||s.visibility==="collapse")return false;
        }
        return true;
      }));
      assert.equal(nadalWidoczne,false,'Wyłączenie wyposażenia chowa dekor zmywarki');
      await equipment.click();
      await dish.waitFor({state:'visible'});
    }
    await drop('mak-szafka',2);
    await draw.locator('[data-el="front-zmywarki"]').first().waitFor({state:'attached'});
    assert.equal(await dish.count(),0,'front meblowy nie dostaje dekoru wolnostojącej');
    const front = draw.locator('polygon[data-el="front-zmywarki"]');
    const podpis = async () => await front.evaluateAll(ns=>ns.map(n=>n.getAttribute('points')).sort());
    for (const scope of ['aktywny','szafka']) {
      await drop('mak-ciag',scope);
      await front.first().waitFor({state:'attached'});
      const dzialanie = scope === 'szafka' ? 'Pojedyncza zmywarka' : 'Zmywarka w ciągu';
      const closed = await podpis();
      await el('mak-3d-otwarcie').getByRole('button',{name:'zamknięte',exact:true}).click();
      await slider.fill('0');
      assert.deepEqual(await podpis(),closed,dzialanie+': 0° utrzymuje zamknięty front');
      await slider.fill('45');
      const half = await podpis();
      assert.notDeepEqual(half,closed,dzialanie+': 45° otwiera front');
      await slider.fill('90');
      assert.notDeepEqual(await podpis(),half,dzialanie+': ruch trwa od 45° do 90°');
      await slider.fill('0');
      assert.deepEqual(await podpis(),closed,dzialanie+': powrót do 0° zamyka front');
      await el('mak-3d-otwarcie').getByRole('button',{name:'otwarte',exact:true}).click();
    }
    assert.deepEqual(errors,[]);
    console.log('OK: '+mode+', zmywarki w ciągu i osobno, szuflady 0°–110° w 3D i 45°');
    await p.close();
  }
} finally { await b.close(); }
