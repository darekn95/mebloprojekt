import assert from 'node:assert/strict';
import {chromium} from './pw.mjs';
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const app=process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const room=(id,name)=>({id,name});
const item=(roomId,name,extra={})=>({roomId,cab:{name,W:580,H:720,D:560,levels:[{h:null,cols:[{kind:'doors',w:null,doors:1,shelfTargets:[null]}]}],...extra}});
const fx={wersja:2,name:'QA zakres i wycena',active:0,rooms:[room('p1','Kuchnia'),room('p2','Biuro')],items:[item('p1','A Nakładany',{frontMode:'overlay'}),item('p2','B Wpuszczany',{frontMode:'inset'})]};
let failed=0; const errors=[];
function check(name,got,want){try{assert.deepEqual(got,want);console.log('  OK  ',name);}catch{console.log('  BLAD',name,'–',JSON.stringify(got),'(oczekiwano',JSON.stringify(want)+')');failed++;}}
const open=async(f)=>{
 const p=await b.newPage({locale:'pl-PL',viewport:{width:1500,height:1000}});p.setDefaultTimeout(7500);
 p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(f=>{window.__mpKartyOsobno=false;localStorage.setItem('mp-tryb','techniczny');if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt', JSON.stringify(f));},f);
 await p.goto(app);return p;
};
const quote=async(p)=>{
 const q=p.locator('section').filter({has:p.getByRole('heading',{name:'Wycena',exact:true})}).last();
 await q.getByRole('heading',{name:'Wycena',exact:true}).click();
 await q.locator('[data-el=wycena-razem]').waitFor();return q;
};
const hinge=(q,v)=>q.getByRole('row').filter({hasText:new RegExp('^Zawias\\s*'+v)});
const zin=(q,v)=>hinge(q,v).locator('td').nth(3).innerText();
const scope=(q,n)=>q.locator('[data-el=zakres-wycena]').getByRole('button',{name:n,exact:true}).click();
const print=async(p)=>{
 await p.evaluate(()=>{window.__prn='';window.print=()=>{const doc=document.documentElement.cloneNode(true);for(const el of doc.querySelectorAll('script'))el.remove();window.__prn='<!doctype html>'+doc.outerHTML;};});
 await p.getByRole('button',{name:'Zestawienie PDF',exact:true}).first().click();await p.waitForFunction(()=>window.__prn);
 const d=await b.newPage();await d.emulateMedia({media:'print'});await d.setContent(await p.evaluate(()=>window.__prn));
 const result=await d.locator('.rp-page').evaluateAll(s=>s.map(p=>p.firstElementChild.textContent.trim().slice(0,250)));
 await d.close();return result;
};
const f={...fx,items:[28,38].map((T,i)=>({...item('p'+(i+1),'Szafka '+T,{top:{mode:'blat',material:'worktop',overL:0,overR:0,overFront:0,overBack:0}}),mat:{worktop:{name:'Blat roboczy',color:'#8d7b68',thickness:T,depth:600}}}))};
const tape=(q,W)=>q.getByRole('row').filter({hasText:new RegExp('^Obrzeże ABS '+W+' × 2 mm')});
async function value(q,W){const r=tape(q,W);return r.count().then(async n=>n?{entered:await r.getByRole('textbox').first().inputValue(),text:await r.innerText()}:null);}
try {
 const p=await open(f),q=await quote(p); await scope(q,'Projekt');
 console.log('global0',await value(q,33),await value(q,43));
 await tape(q,33).getByRole('textbox').first().fill('50');
 await tape(q,43).getByRole('textbox').first().fill('100');
 console.log('global1',await value(q,33),await value(q,43),await p.evaluate(()=>JSON.parse(localStorage['szafki:projekt']).prices));
 for(const sc of ['Pomieszczenie','Szafka']){
   await scope(q,sc); console.log(sc,await value(q,33),await value(q,43));
   check(sc+' zachowuje cenę obrzeża ABS 33', (await value(q,33))?.entered,'50');
   check(sc+' wartość 1,3 mb = 65 zł', (await value(q,33)).text.endsWith('65.00'),true);
 }
 await tape(q,33).getByRole('textbox').first().fill('60');
 await scope(q,'Projekt'); console.log('global2',await value(q,33),await value(q,43));
 check('Edycja w zakres Szafka odświeża ten sam wariant w Projekcie', (await value(q,33)).entered,'60');
 check('Edycja 33 nie zmienia 43', (await value(q,43)).entered,'100');
 if(!await p.getByRole('button',{name:'Biuro',exact:true}).count()) await p.locator('[data-el=pasek-pokoi]').click();
 await p.getByRole('button',{name:'Biuro',exact:true}).click();
 await scope(q,'Pomieszczenie');
 check('Drugi pokój widzi swoją cenę ABS 43 przy tej samej szerokości', (await value(q,43)).entered,'100');
 await p.close();
 const p0=await open({...f,prices:{obrzezeBlat:27}}),q0=await quote(p0);
 for(const sc of ['Projekt','Pomieszczenie','Szafka']){
   await scope(q0,sc);
   check(sc+' zachowuje zapisaną cenę ze starego klucza', (await value(q0,33))?.entered,'27');
 }
 await scope(q0,'Projekt');
 check('Stary klucz nadal działa dla drugiej szerokości', (await value(q0,43))?.entered,'27');
 await p0.close();
 check('brak JS pageerror',errors,[]);
} finally { await b.close(); }
process.exitCode=failed?1:0;
