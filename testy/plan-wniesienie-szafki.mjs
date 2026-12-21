/* Próba wniesienia: oba buildy, ustawienie światła ościeżnicy, sufity i zapis. */
import assert from "node:assert/strict";
const {default:pw}=await import(process.env.PLAYWRIGHT || "./pw.mjs");
const url=process.env.PLAN_URL || (process.env.STD?"http://127.0.0.1:5199/standalone-local.html":"http://127.0.0.1:5205/mebloprojekt-app.html");
const browser=await pw.chromium.launch({executablePath:process.env.CHROMIUM || "/opt/pw-browsers/chromium"});
const roomId="p1";
const passage=(w=880,h=2000,extra={})=>({id:"door",wallId:"w2",kind:"przejście",at:800,w,h,z:0,opaska:0,...extra});
const nominal=passage(880,2000,{skrzydlo:{rozmiar:80,typ:"przylgowe",w:845,zawiasy:"lewe",kierunek:"na-zewnatrz"}});
const low={id:"low",wallId:"w1",kind:"soffit",at:100,w:900,z:2600,h:100,depth:900,angle:90,shape:"rect"};
const variants=[
  {name:"Domyślne światło nominalne",H:2400,openings:[nominal],door:/światło 800 × 2000/,up:/możliwe przez tył/},
  {name:"Ręczne światło ma pierwszeństwo",H:2400,openings:[{...nominal,swiatloW:580}],door:/brakuje 20 mm na szerokość/,warn:true},
  {name:"Równo 10 mm zapasu",H:2400,openings:[passage(610,610)],door:/wniesienie możliwe/},
  {name:"Wysokość z zapasem tylko 9 mm",H:2400,openings:[passage(800,609)],door:/luz na wysokość 9 mm/,warn:true},
  {name:"Niski sufit",H:2600,sufit:2650,openings:[nominal],up:/nie postawisz.*sufit 2650 mm/,warn:true},
  {name:"Wysoki sufit",H:2600,sufit:2700,openings:[nominal],up:/możliwe przez tył/},
  {name:"Obniżenie pod szafką",H:2600,sufit:2750,openings:[nominal],fixtures:[{...low,z:2650}],up:/nie postawisz.*sufit 2650 mm/,warn:true},
  {name:"Obniżenie z dala od szafki",H:2600,sufit:2750,openings:[nominal],fixtures:[{...low,z:2650,at:1900}],up:/możliwe przez tył/},
  {name:"Obrót na bok",H:2600,W:400,D:800,sufit:2650,openings:[nominal],up:/tylko przez obrót na bok/},
  {name:"Najlepsze drzwi",H:2400,openings:[passage(580),{...nominal,id:"alt",wallId:"w3"}],door:/Ściana 3/},
  {name:"Brak wysokości",H:2400,openings:[passage(800,null)],door:/uzupełnij wysokość drzwi/,skipPass:true},
  {name:"Brak drzwi",H:2400,openings:[],excluded:true},
  {name:"Narożna w L liczona wraz z ramieniem",H:2200,W:900,D:600,openings:[nominal],corner:true,door:/nie przejdzie przez drzwi/,warn:true},
  {name:"Wisząca",H:1000,openings:[nominal],upper:true,excluded:true}
];
let count=0;
try {
  for (const q of variants) {
    const page=await browser.newPage({viewport:{width:1460,height:1040}}), errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    await page.addInitScript(({roomId,q})=>{
      localStorage.setItem("mp-tryb","techniczny");
      if(localStorage.getItem("szafki:projekt"))return;
      const h=q.sufit||2700;
      const plan={v:1,pierwszy:"plan",closed:true,points:[[0,0],[3600,0],[3600,3600],[0,3600]].map(([x,y],i)=>({id:"w"+(i+1),x,y,h})),
        mounts:[{runId:"A",wallId:"w1",at:0}],openings:q.openings,fixtures:q.fixtures||[]};
      const run={id:"A",name:"Ciąg A",roomId,wallW:3600,gap:0,mountY:0,worktop:false,corner:null,offset:200,...(q.upper?{tier:"gorny"}:{})};
      const cab={name:"Testowa szafa",version:6,W:q.W||600,H:q.H,D:q.D||600,levels:[{cols:[{kind:"doors",hinge:"left",doors:1}]}]};
      const runs=[run], items=[{offset:0,runId:"A",roomId,cab}];
      if(q.corner){
        run.offset=2700;
        cab.corner={on:true,arm:500,doors:"wsporniki"};
        runs.push({id:"B",name:"Ciąg B",roomId,wallW:3600,gap:0,mountY:0,worktop:false,corner:{of:"A",at:"end",owner:"of",clear:0}});
        items.push({offset:0,runId:"B",roomId,cab:{...cab,corner:undefined,name:"Osobny korpus",H:720,W:700}});
      }
      localStorage.setItem("szafki:projekt",JSON.stringify({name:"Próba wniesienia",active:0,rooms:[{id:roomId,name:"Kuchnia",plan}],runs,items}));
    },{roomId,q});
    await page.goto(url);
    const open=()=>page.getByRole("button",{name:"Plan pomieszczenia",exact:true}).click();
    async function csv() {
      const panel=page.locator('[data-el="korner"]');
      await page.locator('[data-el="korner-otworz"]').first().click();
      if (!(await panel.locator('[data-el="korner-csv"]').count())) await panel.locator('[data-el="korner-tekst"]').click();
      const ret=await panel.locator('[data-el="korner-csv"]').inputValue();
      assert.match(ret,/Bok/);
      await page.locator('[data-el="korner-otworz"]').first().click();
      return ret;
    }
    const before=q===variants[0]?await csv():null;
    await open();
    const dlg=page.getByRole("dialog",{name:"Plan pomieszczenia"});
    const trial=dlg.locator('[data-el="plan-wniesienie"]');
    if(q.excluded) assert.equal(await trial.count(),0,q.name);
    else {
      await trial.locator("summary").click();
      const wynik=await trial.innerText();
      if(q.door) assert.match(wynik,q.door,q.name+"\n"+wynik);
      if(q.up) assert.match(wynik,q.up,q.name+"\n"+wynik);
      if(q.corner) assert.match(wynik,/Osobny korpus.*wniesienie możliwe/);
      if(q.skipPass) assert.doesNotMatch(wynik,/wniesienie możliwe|nie przejdzie/);
      if(q.warn) {
        const warning=dlg.locator('[aria-live="polite"] p').filter({hasText:/nie przejdzie przez|nie postawisz jej/}).first();
        assert.match((await warning.getAttribute("class"))||"",/text-amber/);
        assert.equal(await warning.getByRole("button",{name:"Pokaż",exact:true}).count(),1);
      }
    }
    if(q===variants[0]){
      await dlg.getByLabel("Wybrana ściana").selectOption("w2");
      await dlg.getByRole("button",{name:"Edytuj",exact:true}).click();
      await dlg.getByLabel("Światło ościeżnicy (mm)",{exact:true}).fill("580");
      await dlg.getByRole("button",{name:"Zaktualizuj otwór",exact:true}).click();
      assert.match(await trial.innerText(),/brakuje 20 mm na szerokość/);
      await dlg.getByRole("button",{name:"Zapisz plan",exact:true}).click();
      await page.waitForFunction(()=>JSON.parse(localStorage.getItem("szafki:projekt")||"{}").rooms?.[0]?.plan?.openings?.[0]?.swiatloW===580);
      await page.reload();
      await open();
      await trial.locator("summary").click();
      assert.match(await trial.innerText(),/brakuje 20 mm na szerokość/);
      await dlg.getByRole("button",{name:"Zamknij bez zapisu",exact:true}).click();
      assert.equal(await csv(),before,"Identyczny CSV przed i po ostrzeżeniu");
    }
    assert.deepEqual(errors,[],q.name);
    console.log("  OK   "+q.name);
    count++;
    await page.close();
  }
} finally { await browser.close(); }
console.log(count+" scenariuszy wniesienia i postawienia");
