// 2026-12-14: zestawienie PDF rozróżnia karty szafek i pozycje AGD bez korpusu.
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: PDF65-03 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - nagłówek zestawienia liczy szafki, a AGD bez korpusu podaje osobno
   - same szafki — licznik bez dopisku AGD
   - brak błędów JS
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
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
const print=async(p)=>{
 await p.evaluate(()=>{window.__prn='';window.print=()=>{const doc=document.documentElement.cloneNode(true);for(const el of doc.querySelectorAll('script'))el.remove();window.__prn='<!doctype html>'+doc.outerHTML;};});
 await p.getByRole('button',{name:'Zestawienie PDF',exact:true}).first().click();await p.waitForFunction(()=>window.__prn);
 const d=await b.newPage();await d.emulateMedia({media:'print'});await d.setContent(await p.evaluate(()=>window.__prn));
 const result=await d.locator('.rp-page').evaluateAll(s=>s.map(p=>p.firstElementChild.textContent.trim().slice(0,250)));
 await d.close();return result;
};
try {
 const fridge=item('p1','Lodowka QA',{W:680,H:1900,sprzetCiagu:{typ:'lodowka'}});
 const material=[fridge,...fx.items];
 for(const oneRoom of [false,true]){
   const p=await open({...fx,rooms:oneRoom?[fx.rooms[0]]:[...fx.rooms,room('p3','Pusty')],items:material.map(i=>oneRoom?{...i,roomId:'p1'}:i)});
   const headers=await print(p);
   console.log(headers);
   const titles=headers.filter(s=>/Formatki (całego projektu|pomieszczenia)|Zbiorcze zamówienie/.test(s));
   check('Nagłówek liczy szafki, a AGD bez korpusu podaje osobno',titles.map(s=>s.match(/(?:\d+ szaf(?:ka|ki|ek))(?: \+ \d+ poz(?:ycja|ycje|ycji) AGD)?/)?.[0]),oneRoom?['2 szafki + 1 pozycja AGD']:['1 szafka + 1 pozycja AGD','2 szafki + 1 pozycja AGD']);
   await p.close();
 }
 const control=await open({...fx,rooms:[fx.rooms[0]],items:fx.items.map(i=>({...i,roomId:'p1'}))});
 check('Same szafki: licznik bez dopisku AGD',(await print(control)).some(s=>s.endsWith('Formatki całego projektu — 2 szafki')),true);
 await control.close();
 check('Brak błędów JavaScript',errors,[]);
} finally { await b.close(); }
process.exitCode=failed?1:0;
