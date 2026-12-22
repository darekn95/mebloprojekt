import fs from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url), Babel=require('./vendorpkg/node_modules/@babel/standalone');
const src=fs.readFileSync(new URL('../szafki.jsx',import.meta.url),'utf8').replace(/^import React[^\n]*\n/,'const React={}; const useState=()=>{},useEffect=()=>{},useMemo=()=>{},useCallback=()=>{},useRef=()=>{};\n').replace('export default function App','function App');
const code=Babel.transform(src,{presets:[['react',{runtime:'classic'}]],compact:true,filename:'szafki.jsx'}).code;
const F=new Function(code+';return {defaultCab,defaultMaterials,computeGeo,przeniesOtwieranie};')();
const cab=structuredClone(F.defaultCab);cab.W=600;cab.H=1200;
cab.levels=[{h:null,cols:[{kind:'doors',doors:0,w:null,shelfTargets:[null,null],podzial:[0],segmenty:[{doors:1,hinge:'left'}, {doors:0}]}]}];
const g0=F.computeGeo(cab,F.defaultMaterials);
const d0=g0.doors.filter(d=>d.type==='door');
console.log('przed',d0.map(d=>({key:d.key,handle:d.handle,tip:d.otwieranie})));
assert.equal(d0.length,1);assert.equal(d0[0].handle,true);
const p={items:[{cab,roomId:'p1'}],rooms:[{id:'p1',name:'test'}],runs:[],active:0};
const w=F.przeniesOtwieranie(p,0,'szafka',true);
const d1=F.computeGeo(w.projekt.items[0].cab,F.defaultMaterials).doors.filter(d=>d.type==='door');
console.log('po',w.n,d1.map(d=>({key:d.key,handle:d.handle,tip:d.otwieranie})));
assert.equal(d1.length,1);assert.equal(d1[0].handle,false);
assert.deepEqual(w.projekt.items[0].cab.levels[0].cols[0].segmenty[1],cab.levels[0].cols[0].segmenty[1]);
const back=F.przeniesOtwieranie(w.projekt,0,'szafka',false);
assert.equal(F.computeGeo(back.projekt.items[0].cab,F.defaultMaterials).doors.filter(d=>d.type==='door')[0].handle,true);
assert.equal(cab.levels[0].cols[0].segmenty[0].handles,undefined);

console.log('  OK   Zakres otwierania obejmuje drzwi w odcinku kolumny otwartej.')
