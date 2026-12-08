/* Powtarzalne losowe kuchnie: słupek AGD, szuflady, płyta i narożnik.
   LOSOWE_AGD_ZIARNA=119,237 lub domyślny zestaw. */
import { createRequire } from 'node:module';
import { readFile,writeFile } from 'node:fs/promises';
const {chromium}=createRequire(new URL('./vendorpkg/package.json',import.meta.url))('playwright');
const app=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const seeds=(process.env.LOSOWE_AGD_ZIARNA||'119,237,381,499,633,809,971,1103,1259,1409').split(',').map(Number);
const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const plinth={on:true,height:100,mode:'under',setback:0};
const door=(typ)=>({kind:'doors',w:null,doors:typ?0:1,shelfTargets:[null],...(typ?{sprzet:{typ}}:{})});
const item=(runId,name,W,H,D,levels,more={})=>({roomId:'p1',runId,offset:0,cab:{name,W,H,D,plinth,legs:{on:false},back:'hdf',levels,...more}});
const run=(id,worktop,extra={})=>({id,roomId:'p1',name:'Ściana '+id,wallW:4000,ceiling:2600,gap:0,mountY:0,H:720,D:560,plinth,worktop,...extra});
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
let failures=0;
try {
  for(const seed of seeds){
    const R=rng(seed),pick=a=>a[Math.floor(R()*a.length)], mode=pick(['techniczny','szczegolowa','prosta']),
      E=pick(['mikrofala','ekspres','piekarnik']), W=pick([550,600,800,900]), D=pick([530,560,580]), H=pick([2050,2180,2320]),
      size=pick(['60','80']), from=pick([50,80,140]), z=pick([2050,2320,2480]), drawers=pick([2,3]),
      corner=pick([false,true]), under=pick([60,80,120]), rail=pick([false,true]), topD=pick([580,600,630]),
      cutW=size==='60'?560:750;
    const cols={kind:'drawers',w:null,drawers:Array.from({length:drawers},()=>({h:'auto'})),
      ...(rail?{rails:[{orient:'shelf',pos:'top',depth:100,atDepth:0,fromBack:false,paraPodBlat:true}]}:{})};
    const points=[[0,0],[4000,0],[4000,4000],[0,4000]].map(([x,y],i)=>({id:'w'+i,x,y,h:2600}));
    const plan={v:1,closed:true,points,openings:[],mounts:[{runId:'A',wallId:'w0',at:0,reverse:false},
      ...(!corner?[{runId:'B',wallId:'w1',at:0,reverse:false}]:[])],
      fixtures:[{id:'pasek',wallId:'w1',kind:'soffit',at:0,w:2000,h:2600-z,z,depth:600,angle:90,shape:'rect'}]};
    const project={name:'Losowa zabudowa '+seed,active:1,rooms:[{id:'p1',name:'Kuchnia '+seed,plan}],runs:[run('A',true,{blatGl:topD,offset:0,offsetFrom:corner?'right':'left'}),run('B',false,{offset:0,offsetFrom:'left',...(corner?{corner:{of:'A',at:'end',owner:'of',clear:0}}:{})})],
      items:[item('A','Dolna',600,720,D,[{h:null,cols:[door()]}]),
        item('A','Indukcja',W,720,D,[{h:null,cols:[cols]}],{joints:{topL:'none',topR:'none'},blatWyciecia:[{typ:'plyta',rozm:size,odPrzodu:from,podBlatem:under}]}),
        item('B','Słupek AGD',600,H,D,[{h:500,cols:[door()]},{h:E==='piekarnik'?590:E==='ekspres'?450:373,cols:[door(E)]},{h:null,cols:[door()]}],{slupek:true}),
        item('B','Niska obok',450,720,D,[{h:null,cols:[door()]}])]};
    const meta={mode,E,W,D,H,size,from,z,drawers,corner,under,rail,topD};
    const ctx=await b.newContext({viewport:{width:1440,height:1000}}), p=await ctx.newPage(), errors=[];
    p.setDefaultTimeout(7500);p.on('pageerror',e=>errors.push(e.message));
    await p.addInitScript(proj=>{window.MP_PLAN_TEST=true;if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','techniczny')}},project);
    const st=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
    const btn=n=>p.getByRole('button',{name:n,exact:true});
    const el=p.getByRole('dialog',{name:'Plan pomieszczenia'});
    const sp=d=>d.items[2].cab.levels.flatMap(l=>l.cols.map(c=>c.sprzet?.typ)).filter(Boolean);
    const check=(name,c,detail='')=>{if(!c){failures++;console.log('  BLAD ziarno '+seed+': '+name+' | '+JSON.stringify(meta)+' | '+detail);if(process.env.LOSOWE_AGD_ZRZUT)writeFile(process.env.LOSOWE_AGD_ZRZUT+'/agd-'+seed+'.json',JSON.stringify(project)).catch(console.error);}else console.log('  OK   ziarno '+seed+': '+name);};
    try {
      await p.goto(app);
      const note=await p.locator('[data-el="wyciecie-info"]').first().innerText();
      const warns=await p.locator('section').filter({has:p.getByRole('heading',{name:'Uwagi',exact:true})}).first().innerText();
      check('wymiar wycięcia',note.includes(cutW+' × 490'),note);
      check('kontrola kasety przy bokach',/płyta grzewcza \d+ mm wychodzi nad bok/.test(warns)===(cutW>W-36),warns.slice(0,2000));
      check('kontrola wycięcia za tylną krawędzią blatu',/wycięcie 490 mm zaczyna się[^.\n]*wychodzi \d+ mm poza tył blatu/.test(warns)===(from+490>topD),warns.slice(0,1200));
      check('oddzielna kontrola szkła wystającego za blat',/szkło płyty \(520 mm\) wychodzi \d+ mm poza tył blatu/.test(warns)===(from+505>topD),warns.slice(0,1200));
      const conflict=/korpus płyty[\s\S]{0,150}(wzmocnieni|szuflad)/.test(warns);
      if(rail&&from<=80&&under>38)check('indukcja: wykryta kolizja z przednim wzmocnieniem',/korpus płyty[\s\S]{0,170}wzmocnieni/.test(warns),warns.slice(0,2000));
      console.log('  INFO ziarno '+seed+': ostrzeżenie pod płytą (szuflada/wzmocnienie) '+conflict+', '+JSON.stringify(meta));
      check('AGD istnieje przed edycją',sp(await st()).includes(E));
      await p.locator('button[data-tryb="'+mode+'"]').click();
      await btn('Plan pomieszczenia').click();
      check('rzut pokazuje słupek i sąsiednie meble',await el.locator('[data-el="plan-2d-szafka"]').count()>=4);
      const text=(await el.locator('[aria-live="polite"] p').allTextContents()).join(' / ');
      if(!corner)check('słupek pod pasem: niezależna wysokość korpus + cokół',/Słupek AGD[^.]*nie zmieści się pod obniżeniem/.test(text)===(H+100>z+1),text);
      await btn('◇ Podgląd 3D').click();
      check('3D ma słupek, meble i pas',await el.locator('[data-el="plan-3d-ciag"]').count()>=4&&await el.locator('[data-el="plan-3d-soffit"]').count()===1);
      await el.getByLabel('Wybrana ściana').selectOption({index:1});
      await btn('Edytuj obniżenie').click();
      await el.getByLabel('Sufit w tym miejscu — od podłogi (mm)').fill(''+(z-50));
      await btn('Zaktualizuj obniżenie').click();await btn('Zapisz plan').click();
      await p.waitForFunction(x=>JSON.parse(localStorage.getItem('szafki:projekt'))?.rooms[0].plan?.fixtures[0]?.z===x,z-50);
      const pending=p.waitForEvent('download');await btn('Zapisz do pliku').click();
      const dl=await pending, snapshot=JSON.parse(await readFile(await dl.path(),'utf8'));
      check('eksport zachowuje AGD, szuflady, płytę i obniżenie',sp(snapshot).includes(E)&&snapshot.items[1].cab.blatWyciecia[0].rozm===size&&snapshot.items[1].cab.levels[0].cols[0].drawers.length===drawers&&snapshot.rooms[0].plan.fixtures[0].z===z-50);
      check('brak błędów JS',!errors.length,errors.join('; '));
    } catch(e){check('scenariusz przez interfejs',false,e.message.slice(0,1400));}
    await ctx.close();
  }
} finally {await b.close()}
process.exitCode=failures?1:0;
