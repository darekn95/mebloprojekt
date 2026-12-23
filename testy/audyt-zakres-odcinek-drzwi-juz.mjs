// Po poprawce A22-02: szafka z podzielona kolumna, ktora juz cala ma TIP-ON (dziedziczony z kolumny), w zakresie
// „cały ciąg” ma byc „już”, nie „Zmieniono” (Claude 2026-12-23, odbior A22-02).
import fs from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url), Babel=require('./vendorpkg/node_modules/@babel/standalone');
const src=fs.readFileSync(new URL('../szafki.jsx',import.meta.url),'utf8').replace(/^import React[^\n]*\n/,'const React={}; const useState=()=>{},useEffect=()=>{},useMemo=()=>{},useCallback=()=>{},useRef=()=>{};\n').replace('export default function App','function App');
const code=Babel.transform(src,{presets:[['react',{runtime:'classic'}]],compact:true,filename:'szafki.jsx'}).code;
const F=new Function(code+';return {defaultCab,defaultMaterials,computeGeo,przeniesOtwieranie};')();
const mk=(tip)=>{const cab=structuredClone(F.defaultCab);cab.W=600;cab.H=1200;
  const c={kind:'doors',doors:1,w:null,shelfTargets:[null,null],podzial:[0],segmenty:[null,{doors:2}]};
  if(tip){c.handles=[false];c.otwieranie=['tipon'];c.segmenty[1]={doors:2,handles:[false,false],otwieranie:['tipon','tipon']};}
  cab.levels=[{h:null,cols:[c]}];return cab;};
const p={items:[{cab:mk(true),roomId:'p1',runId:'r'},{cab:mk(true),roomId:'p1',runId:'r'},{cab:mk(false),roomId:'p1',runId:'r'}],
  rooms:[{id:'p1',name:'test'}],runs:[{id:'r',roomId:'p1',name:'1'}],active:0};
const w=F.przeniesOtwieranie(p,0,'ciag',true);
assert.equal(w.juz,1,JSON.stringify({n:w.n,juz:w.juz}));
assert.equal(w.n,1);
assert.deepEqual(w.projekt.items[1].cab,p.items[1].cab);
const drzwi=(cab)=>F.computeGeo(cab,F.defaultMaterials).doors.filter(d=>d.type==='door');
assert.equal(drzwi(w.projekt.items[2].cab).length,3);
assert.ok(drzwi(w.projekt.items[2].cab).every(d=>d.handle===false&&d.otwieranie==='tipon'));
// z powrotem na uchwyt — wszystkie trzy szafki zmienione
const b=F.przeniesOtwieranie(w.projekt,0,'ciag',false);
assert.equal(b.n,3);
assert.ok(b.projekt.items.every(it=>drzwi(it.cab).every(d=>d.handle===true&&d.otwieranie!=='tipon')));
console.log('  OK   Zakres otwierania: szafka już z TIP-ON w odcinkach liczona jako „już”.');
