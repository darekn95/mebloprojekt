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
try {
 let p=await open(fx),q=await quote(p);
 await scope(q,'Projekt');
 await hinge(q,'nakładany').getByRole('textbox').fill('50');
 await p.waitForFunction(()=>Object.values(JSON.parse(localStorage['szafki:projekt']).prices||{}).includes(50));
 check('Projekt: nakładany 100, wpuszczany 6',[await zin(q,'nakładany'),await zin(q,'wpuszczany')],['100.00','6.00']);
 const target=p.getByRole('button',{name:'Biuro',exact:true});
 if(!await target.count())await p.locator('[data-el=pasek-pokoi]').click();
 await target.click();await scope(q,'Pomieszczenie');
 check('Biuro: cena nakładanych z innego pokoju nie wycieka do wpuszczanych',await zin(q,'wpuszczany'),'6.00');
 await scope(q,'Szafka');
 check('Szafka B: cena nakładanych z innej szafki także nie wycieka',await zin(q,'wpuszczany'),'6.00');
 await p.close();
 const only=(preset)=>({...fx,active:0,items:[fx.items[1]],rooms:[fx.rooms[1]],prices:preset});
 p=await open(only({'okucie:Zawias|stary opis':-125}));q=await quote(p);
 check('Ujemna cena spod starego klucza pominięta',await zin(q,'wpuszczany'),'6.00');
 await p.close();
 p=await open(only({'okucie:Zawias|stary opis':15}));q=await quote(p);
 check('Poprawna dodatnia cena spod starego klucza działa',await zin(q,'wpuszczany'),'30.00');
 await p.close();
 const fridge=item('p1','Lodowka QA',{W:680,H:1900,sprzetCiagu:{typ:'lodowka'}});
 const material=[fridge,...fx.items];
 for(const oneRoom of [false,true]){
   p=await open({...fx,rooms:oneRoom?[fx.rooms[0]]:[...fx.rooms,room('p3','Pusty')],items:material.map(i=>oneRoom?{...i,roomId:'p1'}:i)});
   const headers=await print(p);
   check((oneRoom?'Jedno pomieszczenie':'Wiele pomieszczeń')+': pierwsze karty rzeczywistych szafek numerowane bez AGD',
     [...new Set(headers.flatMap(s=>s.match(/[AB] (?:Nakładany|Wpuszczany) \(\d+ z \d+\)/g)||[]))],
     ['A Nakładany (1 z 2)','B Wpuszczany (2 z 2)']);
   await p.close();
 }
 check('Brak błędów JavaScript',errors,[]);
} finally { await b.close(); }
process.exitCode=failed?1:0;
