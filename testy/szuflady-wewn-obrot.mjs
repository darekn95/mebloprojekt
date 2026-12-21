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
for(const r of [false,true]) {
  const n={f:{ux:1,uy:0,vx:0,vy:1},at:(x,y)=>({x,y})};
  const u=r?600:0;
  const s=G.swingLeaf(n,u,0,r?-1:1,560,0,600,{id:"A",klucz:"A1",katDostepuWewn:107,tfDostepuWewn:38});
  const uchwyt={u0:518,u1:530,z0:210,z1:390,gleb:36};
  const b=(z0,z1)=>G.roomBox(n,r?766:-174,r?774:-166,491,499,z0,z1,{id:"B",klucz:"B1"});
  assert.equal(G.swingStop(s,[b(290,310)]),null,"sam front mija bryłę");
  const hit=G.swingStop({...s,uchwytDostepWewn:uchwyt},[b(290,310)]);
  assert(hit && hit.kat>90 && hit.kat<107,JSON.stringify({r,hit}));
  assert.equal(G.swingStop({...s,uchwytDostepWewn:uchwyt},[b(20,50)]),null);
  console.log("  OK   uchwyt wewnętrznej szuflady: "+(r?"prawy":"lewy")+" zawias");
}
{
  const m=G.defaultMaterials;
  const c={version:6,W:600,H:900,D:550,dnoCof:25,frontPodDnem:5};
  const geo=col=>G.computeGeo(G.migrateCab({...c,levels:[{cols:[col]}]},m),m);
  const a=geo({kind:"doors",hinge:"left",doors:1,shelfTargets:[500],szuflWewn:{n:1,pole:0,listwa:60,front:170,cof:3}});
  const q=a.doors.find(d=>d.wewnetrzna);
  assert(q && q.y>=q.dr.rail.y0 && q.y>0,JSON.stringify(q?.y));
  const b=geo({kind:"drawers",drawerMode:"inset",drawers:[{system:"vbox"}]});
  assert.equal(b.doors.find(d=>d.type==="drawer")?.y,-5,"reguła zewnętrznego frontu bez zmian");
  console.log("  OK   front wewnętrzny nie schodzi pod dno, zewnętrzny zachowuje cofnięcie");
}
