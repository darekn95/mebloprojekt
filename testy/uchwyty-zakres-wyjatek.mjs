/* Regresja: ze zmiany zbiorczej wyłączamy lokalny wyjątek, nie całą zgodną szafkę. */
import assert from "node:assert/strict";
import fs from "node:fs";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
const Babel=require("./vendorpkg/node_modules/@babel/standalone");
const src=fs.readFileSync(new URL("../szafki.jsx",import.meta.url),"utf8")
  .replace(/^import React[^\n]*\n/,"const React={}; const useState=()=>{},useEffect=()=>{},useMemo=()=>{},useCallback=()=>{},useRef=()=>{};\n")
  .replace("export default function App","function App");
const out=Babel.transform(src,{presets:[["react",{runtime:"classic"}]],compact:true,filename:"szafki.jsx"}).code;
const F=new Function(out+"\nreturn {defaultCab,defaultMaterials,computeGeo,uchwytObrys,uchwytOut,scalOkucia,okuciaSzafki,przeniesModelUchwytu,hwDefaultPrice};")();
const cab=structuredClone(F.defaultCab), mat=F.defaultMaterials;
const g=(c)=>F.computeGeo(c,mat);
const r={id:"r1",roomId:"p1"};
function two(override){
  return {...cab,levels:[{...cab.levels[0],cols:[
    {kind:"doors",w:115,doors:1,handlePos:["gora"],...(override?{handleModels:[{model:"galka30",h:26}]}:{})},
    {kind:"doors",w:null,doors:1,handlePos:["gora"]}
  ]}]};
}
const B=two(true),C=two(false);
assert.equal(g(B).doors.filter(d=>d.type==="door"&&d.handle).length,2);
assert.ok(g(B).doors.some(d=>d.modelUchwytu?.typ==="galka"&&d.w<150));
assert.ok(g(B).doors.some(d=>!d.modelUchwytu&&d.w>180));
const items=[{...cab,handleModel:{model:"reling96"}},B,C].map(c=>({cab:c,roomId:"p1",runId:"r1",mat}));
const p={items,rooms:[{id:"p1",name:"Kuchnia"}],runs:[r],active:0};
const wynik=F.przeniesModelUchwytu(p,0,"pokoj",{pole:"model",wartosc:{model:"reling96"}},(proj,i)=>g(proj.items[i].cab));
assert.equal(wynik.n,1,"Lokalna gałka na wąskim froncie nie powinna blokować zmiany uchwytu dziedziczonego na drugim froncie.");
assert.equal(wynik.pominiete,1);
assert.deepEqual(wynik.projekt.items[1].cab.levels,B.levels,"Wyjątek lokalny nie został zmieniony.");
assert.equal(wynik.projekt.items[1].cab.handleModel.model,"reling96");
assert.equal(wynik.projekt.items[2],items[2],"Zachowaj szafkę z frontem, gdzie nowy model dziedziczony nie pasuje.");
console.log("  OK   Wyjątek jednego frontu nie blokuje zgodnych ustawień dziedziczonych.");
