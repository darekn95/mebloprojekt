import assert from 'node:assert/strict';
import pw from './pw.mjs';
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });
const app = process.env.PLAN_URL || 'http://127.0.0.1:5276/standalone.html';
const fixture = on => ({
  name: 'Cokół QA', active: 1, rooms: [{id:'p', name:'Kuchnia'}],
  runs: [{id:'r', roomId:'p', name:'Kuchnia QA', H:720, D:550, wallW:2800, worktop:true, zabudowa:'kuchnia',
    plinth:{on,height:100,mode:'under',setback:0}}],
  items: [['Lewa',500,{}],['Zmywarka QA',600,{sprzetCiagu:{typ:'zmywarka',szer:600}}],['Prawa',700,{}]].map(([name,W,more])=>({
    roomId:'p',runId:'r',cab:{name,W,H:720,D:550,plinth:{on,height:100,mode:'under',setback:0},legs:{on:true,height:100},
      levels:[{h:null,cols:[{kind:'doors',doors:1,shelfTargets:[null]}]}],...more}
  }))
});
const css = (p, el, val) => p.locator(`[data-el=${el}]${val === undefined ? '' : `[data-v="${val}"]`}`);
const open = async on => {
  const p = await b.newPage({viewport:{width:1600,height:1000}});
  const failures = [];
  p.on('pageerror', e => failures.push(e.message));
  p.setDefaultTimeout(7500);
  await p.addInitScript(f => {
    localStorage.setItem('mp-tryb','szczegolowa');
    if (!localStorage.getItem('szafki:projekt')) localStorage.setItem('szafki:projekt', JSON.stringify(f));
    localStorage.setItem('mp-mak-przel', JSON.stringify({zgory:true,fronty:true}));
    window.__audytBryl = [];
  }, fixture(on));
  await p.goto(app);
  const scope = css(p,'mak-ciag'); await scope.locator('button').first().click(); await scope.getByRole('option',{name:'Ciąg zaznaczonej szafki'}).click();
  if (!await css(p,'mak-cokol','under').count()) await p.locator('[data-zakl=cokol]').click();
  return {p, failures};
};
const getState = async p => p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
const saved = async (p, cond) => p.waitForFunction(cond);
const widths = async (p, el) => css(p,'mak-plotno').locator(`[data-el=${el}]`).evaluateAll(es=>es.map(e=>Number(e.getAttribute('width'))));
const position = async p => css(p,'mak-plotno').locator('[data-el=makieta-szafka][data-idx="1"]').first().getAttribute('transform');
const formatki = async p => {
  await p.locator('[data-zakl=zamowienie]').click();
  const t = css(p,'mak-zamowienie');
  const header = t.getByText(/^Formatki całego projektu/).first();
  await header.waitFor();
  const table = css(p,'opis-zakresu-formatki').first().locator('..').locator('table').first();
  if (!await table.isVisible()) await header.click();
  const rows = await table.locator('tbody tr').evaluateAll(rs => rs.map(r=>Array.from(r.cells,x=>x.textContent.trim())));
  await p.locator('[data-zakl=zamowienie]').click();
  return rows.filter(r=>r[0]==='Cokół'||r[0]==='Cokół ciągu');
};
try {
  const {p,failures}=await open(false);
  const y=await position(p);
  // zakres domyslnie „Cały ciąg” (decyzja uzytkownika 2026-12-13; GPT mial „Tylko ta szafka”) — tu cokol tylko pod zmywarka
  assert.equal(await css(p,'mak-cokol-zakres','ciag').getAttribute('aria-pressed'),'true','domyślnie „Cały ciąg”');
  console.log('OK: zakres cokołu domyślnie „Cały ciąg”');
  await css(p,'mak-cokol-zakres','szafka').click();
  await css(p,'mak-cokol','under').click();
  if (process.env.QA_BASELINE) {
    await saved(p,()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.every(x=>x.cab.plinth.on));
    assert.deepEqual(await widths(p,'cokol-ciagu'),[1800]); console.log('BASELINE: 1800 mm zamiast 600 mm'); await p.close();
  } else {
    await saved(p,()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.plinth.local);
    let st=await getState(p);
    assert.deepEqual(st.items.map(x=>[x.cab.plinth.on,!!x.cab.plinth.local]),[[false,false],[true,true],[false,false]]);
    assert.equal(st.runs[0].plinth.on,false);
    assert.equal(await position(p),y,'front nie zmienia wysokości');
    assert.deepEqual(await widths(p,'cokol-ciagu'),[]);
    assert.deepEqual(await widths(p,'cokol-szafki'),[600]);
    const widok = css(p,'mak-widoki');
    await widok.locator('button').first().click();
    await widok.locator('[role=option][data-v="3d"]').click();
    await p.waitForFunction(()=>window.__audytBryl.some(x=>x.tag==='cokol'));
    assert.deepEqual(await p.evaluate(()=>window.__audytBryl.filter(x=>x.tag==='cokol').map(x=>x.d)),[[600,100,18]]);
    await widok.locator('button').first().click();
    await widok.locator('[role=option][data-v="przod"]').click();
    let rows=await formatki(p);
    assert.deepEqual(rows.map(r=>r.slice(0,2).concat(r.slice(3,6))),[['Cokół','Zmywarka QA','600','100','1']]);
    // Projekt po odświeżeniu i wycofanie zmiany po kolejnym ustawieniu.
    await p.reload();
    await css(p,'mak-plotno').waitFor();
    assert.deepEqual(await widths(p,'cokol-szafki'),[600]);
    // szafka z cokolem lokalnym otwiera sie na „Tylko ta szafka”
    if (!await css(p,'mak-cokol','brak').count()) await p.locator('[data-zakl=cokol]').click();
    assert.equal(await css(p,'mak-cokol-zakres','szafka').getAttribute('aria-pressed'),'true','lokalny — „Tylko ta szafka”');
    console.log('OK: szafka z cokołem lokalnym otwiera się na „Tylko ta szafka”');
    if (!await css(p,'mak-cokol','brak').count()) await p.locator('[data-zakl=cokol]').click();
    await css(p,'mak-cokol','brak').click();
    await saved(p,()=>!JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.plinth.on);
    await p.keyboard.press('Control+z');
    await saved(p,()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.plinth.on);
    assert.deepEqual(await widths(p,'cokol-szafki'),[600]);
    assert.deepEqual(failures,[]);
    await p.close();
    const {p:q}=await open(true);
    assert.deepEqual(await widths(q,'cokol-ciagu'),[1800]);
    await css(q,'mak-cokol-zakres','szafka').click();
    await css(q,'mak-cokol','under').click();
    await saved(q,()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.plinth.local);
    assert.deepEqual(await widths(q,'cokol-ciagu'),[500,700]);
    assert.deepEqual(await widths(q,'cokol-szafki'),[600]);
    rows=await formatki(q);
    assert.deepEqual(rows.map(r=>r.slice(3,6).join('×')).sort(),['500×100×1','600×100×1','700×100×1']);
    await css(q,'mak-cokol','brak').click();
    await saved(q,()=>!JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.plinth.on);
    assert.deepEqual(await widths(q,'cokol-szafki'),[]);
    assert.deepEqual(await widths(q,'cokol-ciagu'),[500,700]);
    await css(q,'mak-cokol-przywroc').click();
    await saved(q,()=>!JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.plinth.local);
    assert.deepEqual(await widths(q,'cokol-ciagu'),[1800]);
    await css(q,'mak-cokol-zakres','ciag').click();
    await css(q,'mak-cokol','brak').click();
    await saved(q,()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.every(x=>!x.cab.plinth.on));
    assert.deepEqual(await widths(q,'cokol-ciagu'),[]);
    await q.close();
    // domyslny zakres: „pod korpusem” wlacza cokol calego ciagu, bez cokolow lokalnych
    const {p:r}=await open(false);
    await css(r,'mak-cokol','under').click();
    await saved(r,()=>JSON.parse(localStorage.getItem('szafki:projekt')).items.every(x=>x.cab.plinth.on));
    st=await getState(r);
    assert.deepEqual(st.items.map(x=>!!x.cab.plinth.local),[false,false,false]);
    assert.equal(st.runs[0].plinth.on,true);
    assert.deepEqual(await widths(r,'cokol-ciagu'),[1800]);
    await r.close();
    console.log('OK: domyślnie „pod korpusem” włącza cokół całego ciągu (1800), bez lokalnych');
    console.log('OK: lokalny cokół zmywarki, formatki, ponowne otwarcie, Cofnij, wspólny bez powielania i cały ciąg');
  }
} finally { await b.close(); }
