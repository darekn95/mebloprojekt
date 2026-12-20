/* W geometrii produkcyjnej szuflada wymaga >90°: sąsiednia bryła może
   zatrzymać skrzydło w dodatkowym wycinku. Umowne mm, dane syntetyczne. */
import fs from "node:fs";
import assert from "node:assert/strict";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
const Babel=require("./vendorpkg/node_modules/@babel/standalone");
let src=fs.readFileSync(process.env.QA_JSX || new URL("../szafki.jsx",import.meta.url),"utf8")
  .replace(/^import React[^\n]*\n/,"").replace("export default function App","function App");
const out=Babel.transform("function qa(){"+src+"\nreturn {computeGeo,migrateCab,defaultMaterials,swingLeaf,roomBox,swingStop};}",{presets:[["react",{runtime:"classic"}]],compact:true}).code;
const G=new Function(out+"\nreturn qa();")();
const m={...G.defaultMaterials,front:{...G.defaultMaterials.front,thickness:38}};
for(const r of [false,true]) {
  const cab=G.migrateCab({version:6,W:600,H:900,D:550,frontSameAsBoard:false,frontMode:"inset",levels:[{cols:[{
    kind:"doors",hinge:r?"right":"left",doors:1,shelfTargets:[500],szuflWewn:{n:1,pole:0,listwa:60,front:170,cof:3}
  }]}]},m);
  const g=G.computeGeo(cab,m);
  const d=g.doors.find(d=>d.type==="door" && d.katDostepuWewn>90);
  assert(d,"fixture wewnętrznej szuflady za grubym frontem ma wymagać >90°");
  const n={f:{ux:1,uy:0,vx:0,vy:1},at:(x,y)=>({x,y})}, hu=r?600:0;
  const s=G.swingLeaf(n,hu,0,r?-1:1,560,0,600,{id:"A",klucz:"A1",katDostepuWewn:d.katDostepuWewn,tfDostepWewn:g.tf});
  const p=G.roomBox(n,r?650:-62,r?662:-50,290,320,0,500,{id:"B",klucz:"B1"});
  const traf=G.swingStop(s,[p]);
  assert(traf && traf.kat>90 && traf.kat<d.katDostepuWewn,JSON.stringify({r,traf,d:d.katDostepuWewn}));
  assert.equal(G.swingStop({...s,katDostepuWewn:90},[p]),null);
  const daleko=G.roomBox(n,r?750:-162,r?762:-150,720,750,0,500,{id:"B",klucz:"B1"});
  assert.equal(G.swingStop(s,[daleko]),null);
  console.log(`  OK   ${r?"prawy":"lewy"} zawias: przeszkoda przy ${traf.kat}° przed wymaganym ${d.katDostepuWewn}°`);
}
