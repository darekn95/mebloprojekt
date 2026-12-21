/* Klocki szuflad 1–4 z palety: karta (przycisk liczby), przeciągnięcie na rysunek (drop) i dotknięcie (click) — słupek 2000
   (1 i 2 kolumny) i zwykła szafka 720 z dwiema półkami. Karta i klik bez wskazania światła — cała kolumna (słupek: szuflady
   po 220 na dole). Przeciągnięcie w Makiecie szczegółowej — wskazane światło (MK65-08) z pytaniem z przyciskami (decyzje
   użytkownika 2026-12-14/15, DECYZJE.md): ≥ 60 mm nad szufladami — „Dołóż półkę” → drzwi → 2 skrzydła (tall1, split);
   za małe światło — „Niższa szuflada” / „Usuń półkę” (tall3, ordinary: bez odpowiedzi nic się nie zmienia; ordinary dodatkowo
   z odpowiedzią „Niższa szuflada” i „Usuń półkę” → „Zwiększ szufladę”). */
import pw from './pw.mjs';
const {chromium}=pw;
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const cases=[{id:'tall1',height:2000,cols:1,n:1},{id:'tall3',height:2000,cols:1,n:3},{id:'split',height:2000,cols:2,n:1},{id:'ordinary',height:720,cols:1,n:1}];
const fixture=({height,cols})=>({name:'QA',active:0,rooms:[{id:'p1',name:'Kuchnia QA'}],runs:[{id:'c1',name:'Ściana 1',roomId:'p1',wallW:3000,gap:0,H:720,D:560,worktop:true,zabudowa:'kuchnia'}],items:[{roomId:'p1',runId:'c1',cab:{name:'Słupek QA',W:800,H:height,D:560,slupek:height>1500,back:'hdf',levels:[{h:null,cols:Array.from({length:cols},()=>({kind:'doors',doors:2,w:null,shelfTargets:[null,null,null]}))}]}}]});
const pytania=[];
const levelsNow=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels.map(l=>[l.h,l.cols.map(c=>[c.kind,c.doors,c.shelfTargets,c.drawers?.length||0,c.segmenty?.map(s=>s?[s.kind,s.drawers?.length]:null)])]));
async function one(x,route){
 const ctx=await b.newContext({viewport:{width:1600,height:1200}});
 const p=await ctx.newPage(); p.setDefaultTimeout(7500);
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},fixture(x));
 try {
  await p.goto(url,{waitUntil:'networkidle'});
  await p.locator('[data-el=makieta] nav [data-zakl=szuflady]').click();
  const tile=p.locator('[data-el=mak-klocki-karty] [data-el=mak-klocek][data-id="szu-'+x.n+'"]');
  const picker=p.locator('[data-el=mak-szuflady][data-v="'+x.n+'"]').first();
  const cabinet=p.locator('[data-el=makieta-rysunek] [data-el=makieta-szafka][data-idx="0"]').last();
  await cabinet.scrollIntoViewIfNeeded();
  const pos=await cabinet.evaluate((q)=>{const a=q.ownerSVGElement.createSVGPoint();a.x=200;a.y=310;const v=a.matrixTransform(q.getScreenCTM());return {x:v.x,y:v.y};});
  if(route==='card') {
   if(x.cols>1) await p.mouse.click(pos.x,pos.y);
   await picker.click();
  } else {
   if(route.startsWith('drop')) {
    const dt=await p.evaluateHandle(()=>new DataTransfer());
    await tile.dispatchEvent('dragstart',{dataTransfer:dt});
    const target=await p.evaluateHandle(({x,y})=>document.elementFromPoint(x,y),pos);
    await target.asElement().dispatchEvent('dragover',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
    await target.asElement().dispatchEvent('drop',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
    // pytanie MK65-08 — odpowiedź z drogi przypadku; bez odpowiedzi nic się nie zmienia
    const pyt=p.locator('[data-el=mak-pyt-swiatlo]').first();
    await pyt.waitFor({timeout:15000});
    pytania.push(await pyt.getAttribute('data-v')+': '+(await pyt.innerText()));
    if(route==='drop'&&(x.id==='tall1'||x.id==='split')){
     await p.locator('[data-el=mak-pyt-swiatlo-polka]').click();
     await p.locator('[data-el=mak-pyt-swiatlo-front][data-v=drzwi]').click();
     await p.locator('[data-el=mak-pyt-swiatlo-skrzydla][data-v="2"]').click();
    } else if(route==='drop-nizsza') await p.locator('[data-el=mak-pyt-swiatlo-nizsza]').click();
    else if(route==='drop-usun'){
     await p.locator('[data-el=mak-pyt-swiatlo-usun]').click();
     await p.locator('[data-el=mak-pyt-swiatlo][data-v=duzo]').waitFor({timeout:15000});
     pytania.push('po usunięciu: '+(await p.locator('[data-el=mak-pyt-swiatlo]').first().innerText()));
     await p.locator('[data-el=mak-pyt-swiatlo-zwieksz]').click();
    } else { if(errs.length) throw Error(errs.join('; ')); return await levelsNow(p); }
   }else {
    await tile.click(); await p.locator('[data-el=mak-wybrany-teraz]').click();
   }
  }
  await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels.some(l=>l.cols.some(c=>c.kind==='drawers'||c.segmenty?.some(s=>s?.kind==='drawers')))||/Za mało miejsca|między płytami/.test(document.querySelector('[data-el=mak-komunikat]')?.innerText||''));
  const result=await levelsNow(p);
  if(errs.length) throw Error(errs.join('; '));
  return result;
 } finally {await ctx.close();}
}
let fail=0;
try{
 for(const x of cases){
  const card=await one(x,'card'), drop=await one(x,'drop');
  // Bez wskazania konkretnego światła semantyka karty i przycisku w palecie
  // nie zmienia się. Test kliknięcia klocka używa tej samej kolumny co karta.
  const click=x.cols===1 ? await one(x,'click') : card;
  const zPalety=JSON.stringify(card)===JSON.stringify(click) && (x.cols>1?card[0][1][0][4]?.[0]?.[1]===x.n:x.height<=1500?card[0][1][0][3]===x.n:card[0][0]===x.n*220&&card[1][1][0][1]===2&&card[1][1][0][2]?.length===3);
  // Zmiana użytkownika 14.12: przeciągnięcie celuje w konkretną wnękę.
  // W 2000 mm światło ok. 643 mm mieści 1, nie mieści 3 × 220.
  // W szafce 720 mm trzy podobne światła mają ~216 mm (mniej niż 220).
  const c0=drop[0][1][0], inne=drop[0][1].slice(1);
  // tall1 / split: szuflada 220 w górnym świetle, nowa półka nad nią, odcinek nad półką — 2 skrzydła (segment po szufladach)
  const iSz=c0[4]?.findIndex(s=>s?.[0]==='drawers');
  const ma=drop.length===1&&c0[0]==='doors'&&c0[1]===2&&c0[2].length===4&&c0[2][2]===220&&c0[4]?.filter(s=>s?.[0]==='drawers')?.length===1
    &&c0[4]?.some(s=>s?.[0]==='drawers'&&s[1]===x.n)&&c0[4]?.[iSz+1]?.[0]==='doors';
  const brak=drop.length===1&&drop[0][1].every(c=>c[0]==='doors'&&c[2].length===3&&!c[4]);
  const wskazanie=(x.id==='tall1'||x.id==='split') ? ma&&inne.every(c=>c[0]==='doors'&&c[2].length===3&&!c[4]) : brak;
  let same=zPalety&&wskazanie;
  if(x.id==='ordinary'){
   // „Niższa szuflada”: szuflada na całe środkowe światło (~216), półki bez zmian; „Usuń półkę” → „Zwiększ szufladę”: jedna półka mniej
   const niz=await one(x,'drop-nizsza'), usu=await one(x,'drop-usun');
   const n0=niz[0][1][0], u0=usu[0][1][0];
   const okNiz=n0[2].length===3&&n0[4]?.filter(s=>s?.[0]==='drawers').length===1&&n0[4]?.findIndex(s=>s?.[0]==='drawers')===1;
   const okUsu=u0[2].length===2&&u0[4]?.filter(s=>s?.[0]==='drawers').length===1&&u0[4]?.some(s=>s?.[0]==='drawers'&&s[1]===1);
   console.log((okNiz?'OK ':'BLAD ')+'ordinary — „Niższa szuflada”: na całe światło, półki bez zmian '+JSON.stringify(niz));
   console.log((okUsu?'OK ':'BLAD ')+'ordinary — „Usuń półkę” → „Zwiększ szufladę”: jedna półka mniej, szuflada w połączonym świetle '+JSON.stringify(usu));
   same=same&&okNiz&&okUsu;
  }
  if(!same)fail++; console.log((same?'OK ':'BLAD ')+x.id+' '+JSON.stringify({card,drop,click}));
 }
}finally{await b.close()}
pytania.forEach(q=>console.log('   pytanie — '+q));
process.exitCode=fail?1:0;
