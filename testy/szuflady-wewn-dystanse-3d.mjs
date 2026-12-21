/* Osobne płyty 18 mm i ich podświetlenie z listy formatek. */
import assert from "node:assert/strict";
import pw from "./pw.mjs";
const url=process.env.PLAN_URL || (process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium",args:["--no-sandbox","--disable-dev-shm-usage"]});
try {
 for (const [oddzielna,lakier,kolor] of [
  [false,null,null], [true,null,"#ca7685"],
  [true,{korpus:true,ukryte:true,hex:"#00995a"},"#00995a"],
  [true,{korpus:true,polki:true,ukryte:false,hex:"#00995a"},"#ca7685"],
 ]) {
  const p=await b.newPage({viewport:{width:1460,height:1040}});
  const errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  await p.addInitScript(({oddzielna,lakier})=>{
    window.__audytBryl=[];
    if(localStorage.getItem("szafki:projekt"))return;
    localStorage.setItem("mp-tryb","techniczny");
    localStorage.setItem("szafki:projekt",JSON.stringify({name:"Dwa dystanse",active:0,rooms:[{id:"r1",name:"Test"}],runs:[],items:[{roomId:"r1", ...(oddzielna?{mat:{board:{name:"Korpus",thickness:16,color:"#20354a"},shelf:{name:"Półka",thickness:18,color:"#ca7685"}}}:{}),cab:{
      name:"Dwa dystanse",version:6,W:650,H:900,D:550, ...(lakier?{lakier}:{}), ...(oddzielna?{shelfSameAsBoard:false,realColors:true}:{}), levels:[{cols:[{kind:"doors",doors:2,hinge:"auto",shelfTargets:[500],
        szuflWewn:{n:1,pole:0,listwa:60,front:170,cof:3}}]}]
    }}]}));
  },{oddzielna,lakier});
  const read=()=>p.evaluate(()=>window.__audytBryl.filter(q=>q.tag==="dystans-szuflady"));
  await p.goto(url);
  const left=p.getByRole("button",{name:/^Dystans prowadnicy — lewy/});
  const right=p.getByRole("button",{name:/^Dystans prowadnicy — prawy/});
  if(lakier?.ukryte) {
    await p.getByRole("checkbox",{name:"Dodaj szuflady za drzwiami, zachowaj drzwi i półki"}).waitFor();
    assert(await p.locator("tr").filter({hasText:/Dystans prowadnicy — lewy/}).count());
  } else await left.waitFor();
  await p.getByRole("button",{name:"3D",exact:true}).first().click();
  await p.locator('[data-el="dystans-szuflady"]').first().waitFor();
  const raw=await read();
  assert(raw.length>=4,JSON.stringify(raw));
  assert(raw.every(q=>q.d[0]===18 && q.d[1]===60),JSON.stringify(raw));
  if(kolor) assert(raw.every(q=>q.color===kolor),JSON.stringify({kolor,raw}));
  const side=q=>q.p[0]<325?"left":"right";
  for(const [ctrl,wanted] of (lakier?.ukryte?[]:[[left,"left"],[right,"right"]])) {
    await ctrl.click();
    assert.equal(await ctrl.getAttribute("title"),"Zdejmij podświetlenie");
    const highlighted=(await read()).filter(q=>q.color==="#2563eb");
    assert.equal(highlighted.length,2,JSON.stringify(highlighted));
    assert(highlighted.every(q=>side(q)===wanted),JSON.stringify(highlighted));
  }
  assert.deepEqual(errors,[]);
  console.log("  OK   3D: po dwie płyty 18 mm; wybór tylko właściwej strony"+(kolor?" i kolor "+kolor:""));
  await p.close();
 }
} finally { await b.close(); }
