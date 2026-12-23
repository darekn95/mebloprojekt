// Audyt „w każdej sekcji programu”, 23.12.2026. NL auto ma pochodzić z tabeli
// konkretnej szuflady. Nowe szuflady w makiecie dziedziczą wariant prowadnic.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const Babel=createRequire(import.meta.url)('./vendorpkg/node_modules/@babel/standalone');
const src=fs.readFileSync(new URL('../szafki.jsx',import.meta.url),'utf8')
  .replace(/^import React[^\n]*\n/,'const React={}; const useState=()=>{},useEffect=()=>{},useMemo=()=>{},useCallback=()=>{},useRef=()=>{};\n')
  .replace('export default function App','function App');
const code=Babel.transform(src,{presets:[['react',{runtime:'classic'}]],compact:true,filename:'szafki.jsx'}).code;
const F=new Function(code+';return {defaultCab,defaultMaterials,computeGeo,makUstawSzuflady,systemKontekstu,wartoscSystemu,ustawSystemIPush,newDrawer,MAK_SYSTEMY_SZUF};')();
const sz=(v,h='auto')=>({...F.ustawSystemIPush(F.newDrawer(),v),h});
function cab(D,drawers){
  return {...structuredClone(F.defaultCab),W:600,H:720,D,levels:[{h:null,cols:[{kind:'drawers',w:null,drawers}]}]};
}
function sprawdz(D,drawers,expected){
  const g=F.computeGeo(cab(D,drawers),F.defaultMaterials);
  const a=g.levels[0].cols[0].drawers.map(d=>d.nl);
  const err=g.msgs.filter(m=>m.level==='error').map(m=>m.text);
  assert.deepEqual(a,expected,JSON.stringify({D,a,expected,err}));
  assert.equal(!!err.length,expected.includes(null),JSON.stringify(err));
  assert.ok(!err.some(t=>t.includes('nie ma takiej długości')));
  console.log('  OK   D',D,drawers.map(F.wartoscSystemu),'NL',a);
  return g;
}
const mixed=sprawdz(700,[sz('vbox'),sz('tbx-65')],[600,650]);
assert.ok(mixed.hardware.some(h=>/V-BOX/.test(h.name)&&/600/.test(h.spec)));
assert.ok(mixed.hardware.some(h=>/TANDEMBOX/.test(h.name)&&/650/.test(h.spec)));
console.log('  OK   Zamówienie zawiera V-BOX 600 i TANDEMBOX 650');
const osie=mixed.drillPlan.flatMap(p=>p.rows || []).filter(r=>r.kind==='prowadnica').map(r=>r.note);
assert.ok(osie.some(n=>/prowadnicy, NL 600;/.test(n)));
assert.ok(osie.some(n=>/Blum 576, NL 650;/.test(n)));
console.log('  OK   Plan wierceń rozróżnia prowadnice 600 i 650');
sprawdz(700,[sz('tbx',79.5)],[550]);
sprawdz(410,[sz('tbx-65')],[null]);
sprawdz(265,[sz('tbx')],[null]);
sprawdz(380,[sz('tbx',79.5)],[null]);
sprawdz(700,[sz('dxs-push'),sz('tbx-65-push')],[550,650]);
for(const [v] of F.MAK_SYSTEMY_SZUF){
  const first=sz(v), c=cab(700,[first]), k=c.levels[0].cols[0];
  const p={rooms:[{id:'p1'}],runs:[],items:[{roomId:'p1',cab:c},{roomId:'p1',cab:cab(700,[])}]};
  const sys=F.systemKontekstu(p,1);
  const k2={kind:'doors',doors:1};
  F.makUstawSzuflady(k2,2,sys);
  assert.deepEqual(k2.drawers.map(F.wartoscSystemu),[v,v]);
  F.makUstawSzuflady(k,2,v==='vbox'?'tbx':'vbox');
  assert.deepEqual(k.drawers.map(F.wartoscSystemu),[v,v]);
  if(v.endsWith('-push')) assert.equal(k.drawers[1].handle,false);
  console.log('  OK   Nowy komplet z pokoju i dodatkowa szuflada z własnej kolumny',v);
}
