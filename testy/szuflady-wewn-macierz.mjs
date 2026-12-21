/* Deterministyczna macierz syntetycznych szuflad za drzwiami. QA_CASES ustala
   liczbę prób (domyślnie 36), QA_SEED zmienia kolejność. QA_SECONDS ustala
   dodatkowy limit czasu; przy samym QA_SECONDS bierz kolejne przypadki aż do
   upływu limitu. Niezgodności logujemy z kompletnym zapisem wymiarów. */
import pw from "./pw.mjs";
const url=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const duration=process.env.QA_SECONDS ? Number(process.env.QA_SECONDS)*1000 : Infinity;
const cases=Number(process.env.QA_CASES || (process.env.QA_SECONDS ? Infinity : 36));

const start=Date.now();
let seen=0, flags=0;
let x=Number(process.env.QA_SEED || (process.env.STD?792019:48521));
const rand=()=>((x=(1664525*x+1013904223)>>>0)/2**32);
const pick=a=>a[Math.floor(rand()*a.length)];
try {
  while(seen+flags<cases && Date.now()-start<duration) {
    const n=pick([1,1,2,2,3,4]), door=pick([1,2]), H=pick([780,980,1100,1450,1800,2150]),
      W=pick([310,440,610,645,880,1260,1280,1300]), D=pick([440,500,550,600]),
      pole=pick([0,1]), mode=pick(['overlay','inset']), hinge=pick(['left','right']), distinct=pick([true,false]),
      system=pick(['vbox','vbox-push','dxs','dxs-push','tandem','tandem-push','tbx','tbx-push','tbx-65','tbx-65-push']),
      front=pick([80,100,150,170,230]), cof=pick([3,5,20,45,75,80]), listwa=pick([35,60,90,100,170,200]), dnoCof=pick([0,25]);
    const f={n,door,H,W,D,pole,mode,hinge,system,front,cof,listwa,distinct,dnoCof}, p=await b.newPage({viewport:{width:1450,height:1040}});
    const pageerrors=[];p.on('pageerror',e=>pageerrors.push(e.message));p.setDefaultTimeout(11000);
    try {
      await p.addInitScript(f=>{
        localStorage.setItem('mp-tryb','techniczny');
        const col={kind:'doors',hinge:f.hinge,doors:f.door,shelfTargets:[Math.round(f.H*.56),null],szuflWewn:{n:f.n,pole:f.pole,listwa:f.listwa,front:f.front,cof:f.cof,system:f.system}};
        const cab={version:6,name:'QA syntetyczna',W:f.W,H:f.H,D:f.D,frontMode:f.mode,shelfSameAsBoard:!f.distinct,
          dnoCof:f.dnoCof,frontPodDnem:5,levels:[{cols:[col]}]};
        const mat=f.distinct?{board:{name:'Korpus',thickness:16,color:'#20354a'},shelf:{name:'Półka',thickness:18,color:'#ca7685'}}:undefined;
        localStorage.setItem('szafki:projekt',JSON.stringify({name:'QA',active:0,rooms:[{id:'p',name:'Pokój'}],runs:[],items:[{roomId:'p',cab,mat}]}));
        window.__audytBryl=[];
      },f);
      await p.goto(url);
      await p.getByRole('checkbox',{name:'Dodaj szuflady za drzwiami, zachowaj drzwi i półki'}).waitFor();
      const cut=await p.getByRole('row').filter({hasText:/Dystans prowadnicy —/}).evaluateAll(rows=>rows.map(r=>[...r.cells].map(c=>c.textContent.trim())));
      const uw=await p.getByText(/pełny wysuw za drzwiami od ok|do pełnego wysuwu potrzeba ok/).allTextContents();
      if(cut.some(c=>c[4]!=='2')) throw new Error('Dystans nie występuje jako para: '+JSON.stringify(cut));
      if(uw.length>f.n) throw new Error('Za dużo potwierdzeń wysuwu na jedną szafkę');
      const rail=await p.getByText(/NL 400 mm, 65 kg \(prowadnica 576\)/).allTextContents();
      if(rail.length && f.system.startsWith('tbx-65')) throw new Error('niedostępna prowadnica 65 kg 400 mm');
      if(cut.length && seen%3===0) {
        await p.getByRole('button',{name:'3D',exact:true}).first().click();
        await p.locator('[data-el="dystans-szuflady"]').first().waitFor();
        const dims=await p.evaluate(()=>window.__audytBryl.filter(q=>q.tag==='dystans-szuflady'));
        if(dims.length!==cut.length*2 || dims.some(q=>q.d[0]!==18 || q.d[1]!==f.listwa)) throw new Error('Niespójność liczby lub rozmiarów dystansów: '+JSON.stringify({cut,dims:dims.map(q=>q.d)}));
      }
      if(pageerrors.length) throw new Error(pageerrors.join('; '));
      seen++;
      console.log('  OK   '+JSON.stringify(f));
      if(seen%10===0) console.log('passed',seen,'flags',flags,'elapsed_sec',((Date.now()-start)/1000).toFixed(0));
    } catch(e) { flags++; console.log('  BLAD REVIEW', JSON.stringify(f), e.message); if(flags>=10)break; }
    finally {await p.close();}
  }
} finally { await b.close(); }
console.log('TOTAL',seen,'flags',flags,'elapsed_sec',((Date.now()-start)/1000).toFixed(0));
if(flags)process.exitCode=1;
