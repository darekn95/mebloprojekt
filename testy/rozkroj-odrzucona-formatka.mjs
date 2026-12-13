import {chromium} from './pw.mjs';
import assert from 'node:assert/strict';
const url=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const menu=[[600,1200],[700,1200],[1400,1000],[2900,850]];
async function go(n, own = false, onlyOversized = false) {
  const page=await b.newPage({locale:'pl-PL',viewport:{width:1500,height:1000}});
  const fx={wersja:2,name:'QA rozkrój',active:0,rooms:[{id:'p1',name:'Kuchnia'}],items:[{roomId:'p1',mat:{front:{name:'Płyta',thickness:18,color:'#e8e6e1'}},cab:{name:'QA korpus',W:580,D:560,H:720,frontSameAsBoard:false,grainMatters:false,levels:[{h:null,cols:[{kind:'open',w:null,doors:0,shelfTargets:[]}]}],extraParts:menu.slice(0,n).map(([a,b],i)=>({id:String(i),name:'QA P'+(i+1),qty:1,a,b,matKey:'front'})),sloje:{'#dodatkowa:0':'dl','#dodatkowa:1':'dow','#dodatkowa:2':'dl','#dodatkowa:3':'dow'}}}]};
  if(onlyOversized) fx.items[0].cab.extraParts=fx.items[0].cab.extraParts.slice(-1);
  if(own) fx.resztki=[{id:'fragment1',matLabel:'Płyta Biały mat',w:3000,h:900,qty:1}];
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  try {
    await page.addInitScript(f=>{window.__mpKartyOsobno=false;localStorage.setItem('mp-tryb','techniczny');if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt', JSON.stringify(f));},fx);
    await page.goto(url);
    await page.waitForFunction(()=>window.__audytRozkroj?.aktualny,{},{timeout:20000});
    const groups=await page.evaluate(()=>window.__audytRozkroj.groups.map(g=>({label:g.matLabel,ark:g.arkusz,kupic:g.kupic,zWlasnych:g.zWlasnych,rejected:g.rejected, sheets:g.sheets.map(s=>(s.placed||s.parts||[]).map(p=>p.name))})));
    const roz=page.locator('section').filter({has:page.getByRole('heading',{name:/^Rozkrój na płycie/})}).last();
    const q=page.locator('section').filter({has:page.getByRole('heading',{name:'Wycena',exact:true})}).last();
    await q.getByRole('heading',{name:'Wycena',exact:true}).click();
    await q.locator('[data-el=wycena-razem]').waitFor();
    console.log(JSON.stringify({n,own,onlyOversized,groups,roz:(await roz.innerText()).split('\n').filter(l=>/arkusz|nie mieści/.test(l)).slice(0,20),quote:(await q.innerText()).split('\n').filter(l=>/ark\.|Razem/.test(l)),errors}));
    assert.deepEqual(errors,[]);
    return groups.find(g=>g.label==='Płyta Biały mat');
  } finally {await page.close();}
}
try {
  const reg=await go(3), over=await go(4), saved=await go(4,true), rejected=await go(4,false,true);
  assert(reg&&over,'Fixture group not found');
  assert.equal(reg.kupic,1);
  assert.equal(over.kupic,1);
  assert.deepEqual(over.rejected.map(r=>r.name), ['QA P4']);
  assert.deepEqual(over.sheets.flat().sort(), reg.sheets.flat().sort());
  assert.equal(saved.kupic,1);
  assert.equal(saved.zWlasnych,1);
  assert.deepEqual(saved.rejected,[]);
  assert.deepEqual(saved.sheets.flat().sort(),['QA P1','QA P2','QA P3','QA P4']);
  assert.equal(rejected.kupic,0);
  assert.deepEqual(rejected.rejected.map(r=>r.name), ['QA P4']);
  console.log('  OK   Cztery przypadki: niezmienny rozkrój, odrzut, własny kawałek i wszystkie odrzucone');
} catch(err){console.error('  BLAD rozkrój:',err.message);process.exitCode=1;}finally {await b.close();}
