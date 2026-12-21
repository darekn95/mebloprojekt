/* Drzwi pokojowe mijają korpus, ale zahaczają o wysunięty uchwyt. */
import assert from "node:assert/strict";
import pw from "./pw.mjs";
const url=process.env.PLAN_URL || (process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium"});
try {
  for (const [out,kierunek,hit] of [[100,"do-pokoju",true],[20,"do-pokoju",false],[100,"na-zewnatrz",false]]) {
    const p=await b.newPage({viewport:{width:1460,height:1040}});
    const errors=[];
    p.on("pageerror",e=>errors.push(e.message));
    await p.addInitScript(({out,kierunek})=>{
      if(localStorage.getItem("szafki:projekt"))return;
      localStorage.setItem("mp-tryb","techniczny");
      const roomId="p1";
      const plan={v:1,pierwszy:"plan",closed:true,points:[{id:"w1",x:0,y:0},{id:"w2",x:1600,y:0},{id:"w3",x:1600,y:3000},{id:"w4",x:0,y:3000}],
        mounts:[{runId:"A",wallId:"w1",at:300}],openings:[{wallId:"w2",id:"door",kind:"przejście",at:170,w:800,z:0,h:2000,opaska:0,skrzydlo:{w:800,zawiasy:"prawe",kierunek}}]};
      const run={id:"A",name:"Ściana A",roomId,wallW:1600,gap:0,mountY:0,worktop:false,corner:null};
      const cab={name:"Dolna",version:6,W:600,H:720,D:560,levels:[{cols:[{kind:"doors",hinge:"left",doors:1,handles:[true],handleOuts:[out]}]}]};
      localStorage.setItem("szafki:projekt",JSON.stringify({name:"Uchwyt a drzwi",active:0,rooms:[{id:roomId,name:"Kuchnia",plan}],runs:[run],items:[{offset:0,runId:"A",roomId,cab}]}));
    },{out,kierunek});
    await p.goto(url);
    await p.getByRole("button",{name:"Plan pomieszczenia",exact:true}).click();
    const dlg=p.getByRole("dialog",{name:"Plan pomieszczenia"});
    await dlg.waitFor();
    const uw=(await dlg.locator('[aria-live="polite"] p').allInnerTexts()).join("\n");
    assert.equal(/uderza w uchwyt — szafka „Dolna”/.test(uw),hit,uw);
    assert.equal(/uderza w szafka „Dolna”/.test(uw),false,uw);
    if(hit) assert.match(uw,/ok\. 67°/);
    assert.deepEqual(errors,[]);
    console.log("  OK   "+out+" mm, "+kierunek+": "+(hit?"kolizja uchwytu":"bez kolizji skrzydła"));
    await p.close();
  }
} finally { await b.close(); }
