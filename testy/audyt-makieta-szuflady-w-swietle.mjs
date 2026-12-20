/* MK65-08: w Makiecie szczegółowej klocki 1–4 trafiają do wskazanego światła między istniejącymi półkami, a nie do całej
   kolumny (zielona ramka dokładnego światła; sąsiednie półki i drążek zostają na miejscu).
   Decyzje użytkownika (DECYZJE.md, MK65-08, 2026-12-14/15) — zamiast automatycznej półki i odmowy pytanie z przyciskami:
   - nad modułem (n × 220) zostaje ≥ 60 mm — „Zwiększ szuflady” (na całe światło) albo „Dołóż półkę nad szufladami”, a potem
     front nad półką: drzwi (1 / 2 skrzydła) albo klapa; do kliknięcia nic się nie zmienia;
   - moduł się nie mieści — „Niższa szuflada” (na całe światło) albo „Usuń półkę” (szuflada 220), nic nie pasuje — komunikat;
   - światło z drążkiem — komunikat bez zmian.
   Przypadki [n, światło k, droga]: przeciąganie (drag) i dotknięcie (click); „+polka” — dołóż półkę, drzwi 2 skrzydła;
   „+zwieksz” — szuflady na całe światło (bez nowej półki). Sprawdza dane po zmianie, ramkę światła przy przeciąganiu,
   liczbę półek na rysunku, zapis po przeładowaniu (click), to, że rysunek nie zmienia skali w trakcie przeciągania (etykieta „upuść”
   zawijała pasek), i brak błędów JS. Słupek 850 × 2600, światła 920 / 300 / 450 / reszta,
   drążek w ostatnim. */
import pw from './pw.mjs';
import assert from 'node:assert/strict';
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={name:'QA szuflady w świetle',active:0,rooms:[{id:'p1',name:'Pokój'}],runs:[{id:'R',name:'Ściana 1',roomId:'p1',wallW:3000,gap:0,worktop:false,zabudowa:'szafa'}],
 items:[{roomId:'p1',runId:'R',cab:{name:'Słupek z trzema półkami',frontMode:'overlay',W:850,H:2600,D:560,slupek:true,back:'hdf',legs:{on:false},plinth:{on:false},
 levels:[{h:null,cols:[{kind:'doors',doors:2,shelfTargets:[920,300,450,null],drazki:[3]}]}]}}]};
const data=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels);
let failures=0;
try{
 for(const [n,k,route,odp] of process.env.REPRO ? JSON.parse(process.env.REPRO) : [[1,0,'drag','polka'],[2,0,'drag','polka'],[3,0,'drag','polka'],[4,0,'drag'],[1,1,'drag','polka'],[1,1,'click','polka'],[1,1,'drag','zwieksz'],[4,1,'drag'],[1,3,'drag']]){
 const c=await b.newContext({viewport:{width:1600,height:1200}}), p=await c.newPage();p.setDefaultTimeout(9000);
 const js=[];p.on('pageerror',e=>js.push(e.message));
 await p.addInitScript(j=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(j));localStorage.setItem('mp-tryb','szczegolowa');},fixture);
 try{
 await p.goto(url,{waitUntil:'networkidle'});
 // autozapis po wczytaniu (800 ms; pod obciążeniem później) zamienia długi napis „wczytano i zaktualizowano starszy projekt”
 // na „zapisano …” i nagłówek traci jedną linię (71 → 43 px przy 1600 px) — czekamy na niego, żeby kontrola „rysunek stoi
 // w trakcie przeciągania” nie łapała zmiany nagłówka, tylko samo przeciąganie
 await p.locator('[data-el=naglowek]').getByText(/^zapisano /).first().waitFor({timeout:15000});
 const card=key=>p.locator('[data-el=makieta] nav [data-zakl="'+key+'"]');
 const widoczna=p.locator('[data-el=makieta-rysunek] [data-el=makieta-szafka][data-idx="0"]').last();
 const plakietki=()=>widoczna.locator('[data-u=polka]').evaluateAll(rs=>rs.map(r=>[Number(r.getAttribute('y')),Number(r.getAttribute('width'))]));
 await card('polki').click();
 const polekPrzed=await plakietki();
 await card('szuflady').click();
 const before=await data(p);
 const tile=p.locator('[data-el=mak-klocki-karty] [data-el=mak-klocek][data-id="szu-'+n+'"]');
 const cabinet=p.locator('[data-el=makieta-rysunek] [data-el=makieta-szafka][data-idx="0"]').last();
 await cabinet.scrollIntoViewIfNeeded();
 const gy=[450,1000,1400,2100][k];
 // położenie światła na ekranie — dopiero gdy strona przestanie się przesuwać (dwa jednakowe odczyty co 100 ms; po przewinięciu
 // i pod obciążeniem układ dochodzi chwilę), żeby kontrola „rysunek stoi w trakcie przeciągania” mierzyła tylko samo przeciąganie
 const gdzie=()=>cabinet.evaluate((q,gy)=>{const a=q.ownerSVGElement.createSVGPoint();a.x=400;a.y=2600-gy;const v=a.matrixTransform(q.getScreenCTM());return {x:v.x,y:v.y};},gy);
 const ustalone=async()=>{let a=await gdzie();for(let i=0;i<30;i++){await p.waitForTimeout(100);const b2=await gdzie();if(Math.abs(b2.x-a.x)<0.5&&Math.abs(b2.y-a.y)<0.5)return b2;a=b2;}return a;};
 const pos=await ustalone();
 const rozmiar=()=>cabinet.evaluate(q=>{const r=q.ownerSVGElement.getBoundingClientRect();return {w:r.width,h:r.height};});
 const roz=await rozmiar();
 const target=await p.evaluateHandle(({x,y})=>document.elementFromPoint(x,y),pos);
 assert.ok(await target.asElement()?.evaluate(el=>!!el.closest('[data-el=makieta-szafka]')),'cel rzeczywiście jest na widoku szafki');
 let highlight=null, dotyk=true, stoi=true, ruch=null;
 if(route==='click'){
  await tile.click();await p.locator('[data-el=mak-ramka][data-swiatlo="1"]').first().waitFor();
  dotyk=await p.locator('[data-el=mak-ramka][data-swiatlo="3"]').count()===0&&await p.locator('[data-el=mak-ramka]:not([data-swiatlo])').count()===0;
  await target.asElement().dispatchEvent('click',{clientX:pos.x,clientY:pos.y});
 }
 else {
  const dt=await p.evaluateHandle(()=>new DataTransfer());
  await tile.dispatchEvent('dragstart',{dataTransfer:dt});
  await target.asElement().dispatchEvent('dragover',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
  // rysunek nie może się przesunąć w trakcie przeciągania (etykieta „upuść: …” zawijała pasek — kursor trafiał w półkę)
  // rozmiar rysunku (skala) przed i po — przewinięcie strony pod obciążeniem nie jest błędem, zmiana skali (zawinięty pasek) tak
  const pos2=await ustalone(), roz2=await rozmiar();
  stoi=Math.abs(roz2.w-roz.w)<1&&Math.abs(roz2.h-roz.h)<1;
  ruch={dx:Math.round(pos2.x-pos.x),dy:Math.round(pos2.y-pos.y),dw:Math.round(roz2.w-roz.w),dh:Math.round(roz2.h-roz.h)};
  highlight=await p.locator('[data-el=mak-cel-swiatlo]').evaluateAll(rs=>rs.map(r=>[r.dataset.swiatlo,Number(r.getAttribute('y')),Number(r.getAttribute('height'))]));
  await target.asElement().dispatchEvent('drop',{dataTransfer:dt,clientX:pos.x,clientY:pos.y});
 }
 const valid=k===0||k===1&&n===1;
 // pytanie MK65-08 (≥ 60 mm nad modułem): do odpowiedzi nic się nie zmienia, potem odpowiedź z przypadku
 const pyt=p.locator('[data-el=mak-pyt-swiatlo]');
 let pytanie=null;
 if(odp){
  await pyt.first().waitFor({timeout:15000});
  pytanie=await pyt.first().getAttribute('data-v');
  const bezZmian=JSON.stringify(await data(p))===JSON.stringify(before);
  if(!bezZmian||pytanie!=='duzo'){failures++;console.log('  BLAD przed odpowiedzią: '+JSON.stringify({n,k,route,pytanie,bezZmian}));}
  if(odp==='polka'){
   await p.locator('[data-el=mak-pyt-swiatlo-polka]').click();
   await p.locator('[data-el=mak-pyt-swiatlo-front][data-v=drzwi]').click();
   await p.locator('[data-el=mak-pyt-swiatlo-skrzydla][data-v="2"]').click();
  } else await p.locator('[data-el=mak-pyt-swiatlo-zwieksz]').click();
 }
 if(valid)await p.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.levels.some(l=>l.cols.some(q=>q.kind==='drawers'||q.segmenty?.some(s=>s?.kind==='drawers'))),null,{timeout:15000});
 else await p.waitForFunction(()=>/za mało miejsca|drążek|nie zmieści się/i.test(document.querySelector('[data-el=makieta]').innerText),null,{timeout:15000}).catch(()=>{});
 const after=await data(p), col=after[0].cols[0], dx=col.segmenty?.findIndex(q=>q?.kind==='drawers');
 const saved=dx>=0?col.segmenty[dx].drawers?.length:0;
 const marks=k===0?[0]:[0,1], splitNew=valid&&odp==='polka';
 const hWant=k===0?920:300;
 const predicted=splitNew?[...before[0].cols[0].shelfTargets.slice(0,k),220*n,hWant-220*n-18,...before[0].cols[0].shelfTargets.slice(k+1)]:before[0].cols[0].shelfTargets;
 const same=JSON.stringify(col.shelfTargets)===JSON.stringify(predicted)&&JSON.stringify(col.drazki)===JSON.stringify([splitNew?4:3]);
 const komunikat=(await p.locator('[data-el=mak-komunikat]').allTextContents()).join(' ');
 const warned=/za mało miejsca|drążek|nie zmieści się/i.test(komunikat);
 // nowy odcinek nad półką: drzwi 2 skrzydła (odpowiedź „Drzwi” → „2 skrzydła”)
 const nadPolka=splitNew?col.segmenty?.[dx+1]:null, frontOk=!splitNew||(nadPolka?.kind==='doors'&&nadPolka?.doors===2&&!nadPolka?.klapa);
 await card('polki').click();
 const polekPo=await plakietki();
 const okRys=polekPrzed.length===3&&polekPo.length===3+Number(splitNew)&&polekPrzed.every(a=>polekPo.some(b=>a[0]===b[0]&&a[1]===b[1]));
 let okReopen=true;
 if(valid&&route==='click'){await p.reload();await p.locator('[data-el=makieta]').waitFor();okReopen=JSON.stringify(await data(p))===JSON.stringify(after);}
 // ramka światła przy przeciąganiu: tam, gdzie jest co zrobić (też pytanie „za mało” z przyciskiem) — 1 ramka wybranego światła
 const ramkaChce=k===3?0:1;
 const ramkaOk=route==='click'||(highlight?.length===ramkaChce&&(!ramkaChce||(Number(highlight[0][0])===k&&highlight[0][2]===hWant)));
 const pytanieMalo=k===1&&n===4?/Usuń półkę pod światłem/.test(komunikat)&&!/Niższe szuflady/.test(komunikat):true;
 const match=(valid ? after.length===1&&col.kind==='doors'&&col.doors===2&&same&&JSON.stringify(col.podzial)===JSON.stringify(marks)&&dx===k&&saved===n&&frontOk : JSON.stringify(after)===JSON.stringify(before)&&warned&&pytanieMalo)&&ramkaOk&&okRys&&okReopen&&dotyk&&stoi;
 if(!match||js.length)failures++;
 console.log((match&&!js.length?'  OK   ':'  BLAD ')+JSON.stringify({n,k,route,odp,pytanie,stoi,ruch,before,after,highlight,dx,saved,warned,frontOk,polekPrzed,polekPo,okReopen,dotyk,js}));
 } catch(e){failures++;console.log('  BLAD '+e.message);} finally{await c.close();}
 }
} finally{await b.close();}
process.exitCode=failures?1:0;
