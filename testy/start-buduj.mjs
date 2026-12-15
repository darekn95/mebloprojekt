/* Budowa pliku testu startowego (`testy/dane/start.json`) — przez interfejs aplikacji, jak użytkownik: wzory z palety Makiety,
   sprzęty, cokół i nóżki, potem Plan pomieszczenia (prostokąt, ciągi na ścianach, drzwi, obniżenie sufitu, okno) i „Zapisz do
   pliku”. Na koniec jeden obieg wczytaj → zapisz, żeby plik był w postaci, której aplikacja przy wczytaniu już nie zmienia
   (dopisuje pola domyślne `offset`, `wallGap`). Projekt całkowicie fikcyjny (decyzja Darka 2026-12-15, `DECYZJE.md`).

     STD=1 node testy/start-buduj.mjs /sciezka/nowy-start.json

   Tylko standalone (pobranie pliku). Nie nadpisuje `testy/dane/start.json` — nowy plik podmienia się ręcznie, razem z oczekiwanymi
   wynikami i wpisem w DECYZJE.md albo BLEDY.md (decyzja Darka 2026-12-15). To nie suita: `pelny.sh` go nie bierze. */
import pw from './pw.mjs';
import fs from 'node:fs';
const DO = process.argv[2];
if (!DO || !process.env.STD) { console.log('Użycie: STD=1 node testy/start-buduj.mjs /sciezka/nowy-start.json'); process.exit(1); }
const URL = 'http://127.0.0.1:5199/standalone-local.html';
const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await (await b.newContext({ viewport: { width: 1500, height: 1000 }, acceptDownloads: true })).newPage();
p.setDefaultTimeout(8000);
const err=[]; p.on('pageerror',e=>err.push(e.message));
const SK={name:'Mieszkanie testowe',active:0,rooms:[{id:'A',name:'Kuchnia A'},{id:'B',name:'Łazienka B'},{id:'C',name:'Pokój C'}],runs:[],
  items:[{roomId:'A',runId:null,cab:{name:'Tymczasowa A',W:600,H:720,D:550}},{roomId:'C',runId:null,cab:{name:'Tymczasowa C',W:600,H:720,D:550}}]};
await p.addInitScript(d=>{if(!localStorage.getItem('szafki:projekt')){localStorage.setItem('szafki:projekt',JSON.stringify(d));localStorage.setItem('mp-tryb','szczegolowa');}},SK);
await p.goto(URL,{waitUntil:'networkidle'});
await p.waitForTimeout(1200);
const st=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')));
const pokaz=async(t)=>{const s=await st(); console.log('--',t,'| runs',JSON.stringify(s.runs.map(r=>[r.id,r.roomId,r.name,r.tier,r.wall,r.corner&&r.corner.of,r.worktop,r.plinth&&r.plinth.on])),'| items',JSON.stringify(s.items.map((i,k)=>[k,i.roomId,i.runId,i.cab.name,i.cab.W,i.cab.H,i.cab.legs&&i.cab.legs.on?'N':'-',i.cab.plinth&&i.cab.plinth.on?'C':'-',(i.cab.levels||[]).flatMap(l=>l.cols.map(c=>c.sprzet&&c.sprzet.typ)).filter(Boolean).join('+'),i.cab.sprzetCiagu&&i.cab.sprzetCiagu.typ])),'active',s.active);
  const k=await p.locator('[data-el="makieta"] [role="alert"], [data-el="mak-komunikat"]').allInnerTexts().catch(()=>[]); if(k.filter(Boolean).length) console.log('   komunikat:',k.join(' / ').slice(0,300));};
const czekaj=()=>p.waitForTimeout(800);
const zakl=async k=>{const x=p.locator(`[data-el="makieta"] nav [data-zakl="${k}"]`); if((await x.getAttribute('aria-pressed'))!=='true' || !(await p.locator('[data-el="mak-karta-panel"]').count())) await x.click(); await p.waitForTimeout(300);};
const sekcja=async k=>{await zakl('dodaj'); const s=p.locator(`[data-el="mak-dodaj"] [data-dodaj="${k}"]`); await s.waitFor(); if((await s.getAttribute('aria-expanded'))!=='true'){await s.click(); await p.waitForTimeout(300);} };
const wzor=async id=>{await sekcja('szafki'); const t0=p.locator(`[data-el="mak-wzor"][data-id="${id}"]`);
  if(!(await t0.count())) for (const g of await p.locator('[data-el="mak-grupa"]').all()) { const h=g.locator('[data-el="mak-grupa-nagl"]'); if((await h.getAttribute('aria-expanded'))!=='true'){ await h.click(); await p.waitForTimeout(200); if(await t0.count()) break; } }
  await t0.click(); const t=p.locator('[data-el="mak-wybrany-teraz"]'); await t.waitFor({timeout:3000}); await t.click(); await czekaj(); };
const wybor=async(el,v)=>{await p.locator(`[data-el="${el}"]`).first().click(); await p.locator(`[role="option"][data-v="${v}"]`).first().click(); await czekaj();};
const szafka=async name=>{let s=await st(); const i=s.items.findIndex(x=>x.cab.name===name); if(i<0) throw new Error('brak szafki '+name); if(s.items[s.active]?.roomId!==s.items[i].roomId) await wybor('mak-pomieszczenie',s.items[i].roomId); await wybor('mak-szafka',i);};
const agd=async(id,montaz)=>{await sekcja('agd'); const t0=p.locator(`[data-el="mak-agd"][data-id="${id}"]`); await t0.click(); await p.waitForTimeout(400);
  const mv=p.locator(`[data-el="mak-agd-montaz-v"][data-v="${montaz}"]`);
  if(montaz && await mv.count()){ await mv.click(); await p.waitForTimeout(400); }
  const dl=p.locator('div.fixed.inset-0.z-50'); if(await dl.count()){ console.log('   OKNO:', (await dl.innerText()).replace(/\s+/g,' ').slice(0,400), (await dl.locator('button').evaluateAll(es=>es.map(e=>(e.dataset.el||'')+'/'+(e.dataset.v||'')))).join(' ')); throw new Error('okno'); }
  const t=p.locator('[data-el="mak-wybrany-teraz"]'); if(await t.count()) { await t.click(); } else console.log('   brak mak-wybrany-teraz po',id); await czekaj(); };
const nazwijAkt=async(nowa)=>{await zakl('szafka'); const f=p.locator('[data-pole="nazwa"]').first(); await f.fill(nowa); await f.press('Enter'); await czekaj();};
const usun=async name=>{await szafka(name); await zakl('szafka'); const u=p.getByRole('button',{name:'Usuń szafkę',exact:true}); await u.first().click(); await p.waitForTimeout(400);
  const dl=p.locator('div.fixed.inset-0.z-50'); if(await dl.count()){ const t=dl.getByRole('button',{name:/Usuń/}); if(await t.count()) await t.first().click(); } await czekaj(); };
await pokaz('start');
// Kuchnia A, sciana 1: dolne pod blatem, zmywarka, narożnik L na końcu; sciana 2: dolna, dwa słupki i zabudowa lodówki (blat na wysokości dolnych)
await wzor('dolna2'); await nazwijAkt('Dolna 800');
await agd('zmywarka','zab');
await wzor('szuflady'); await nazwijAkt('Szuflady 600');
await wzor('naroznikL'); await nazwijAkt('Narożnik L');
await pokaz('sciana 1');
await wybor('mak-ciag','c2'); await wzor('dolna1'); await nazwijAkt('Dolna 450');
await wzor('slupek'); await nazwijAkt('Słupek piekarnik + mikrofala'); await agd('piekarnik'); await agd('mikrofala','zab');
await wzor('slupek'); await nazwijAkt('Słupek ekspres'); await agd('ekspres','zab');
// lodówka do zabudowy — osobna „Zabudowa lodówki” (Darek 2026-12-15: lodówka nigdy w słupku); nazwa z palety
await agd('lodowkaM','zabudowa');
await pokaz('sciana 2');
await wybor('mak-ciag','c1'); await szafka('Dolna 800'); await wzor('wiszaca'); await nazwijAkt('Górna 1'); await wzor('wiszaca'); await nazwijAkt('Górna 2'); await pokaz('gorne');
await szafka('Dolna 800'); await zakl('cokol'); await p.locator('[data-el="mak-cokol-zakres"][data-v="ciag"]').click(); await czekaj(); await p.locator('[data-el="mak-cokol"][data-v="under"]').click(); await czekaj();
await szafka('Dolna 450'); await zakl('cokol'); await p.locator('[data-el="mak-cokol-zakres"][data-v="ciag"]').click(); await czekaj(); await p.locator('[data-el="mak-cokol"][data-v="under"]').click(); await czekaj(); await pokaz('cokoly');
await usun('Tymczasowa A');
await wybor('mak-pomieszczenie','B'); await p.locator('[data-el="pusty-dodaj"]').click(); await czekaj();
const tymB=(await st()).items.find(x=>x.roomId==='B'&&!x.runId).cab.name;
await wzor('dolna1'); await nazwijAkt('Dolna bez nóżek'); await zakl('cokol'); await p.locator('[data-el="mak-nozki"][data-v="nie"]').click(); await czekaj(); await usun(tymB);
await wybor('mak-pomieszczenie','C'); await wzor('komoda'); await usun('Tymczasowa C'); await pokaz('B i C');
await wybor('mak-pomieszczenie','A');
const btn=n=>p.getByRole('button',{name:n,exact:true});
const dlg=p.getByRole('dialog',{name:'Plan pomieszczenia'});
await btn('Plan pomieszczenia').click(); await dlg.waitFor();
await btn('Prostokąt 4 × 3 m').click(); await p.waitForTimeout(300);
const pin=async(idx,run,off,od='left')=>{await dlg.getByLabel('Wybrana ściana').selectOption({index:idx}); await dlg.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption(run); await dlg.getByLabel('Odsunięcie ciągu (mm)').fill(String(off)); await dlg.getByLabel('Odsunięcie od').selectOption(od).catch(e=>console.log('odsuniecie od',e.message.slice(0,80))); await btn('Przypnij do wybranej ściany').click(); await p.waitForTimeout(300);};
console.log('sciany', (await dlg.getByLabel('Wybrana ściana').locator('option').allInnerTexts()).join(' | '));
console.log('ciagi', (await dlg.getByLabel('Ciąg z bieżącego pomieszczenia').locator('option').evaluateAll(es=>es.map(e=>e.value+'='+e.textContent))).join(' | '));
const uw=async()=>(await dlg.locator('[aria-live="polite"] p').allInnerTexts()).join(' / ');
await dlg.getByLabel('Wybrana ściana').selectOption({index:1}); await dlg.getByLabel('Długość ściany (mm)').fill('3600'); await btn('Zastosuj nazwę lub długość').click(); await p.waitForTimeout(300);
if(await dlg.locator('[data-el="plan-naprzeciw-tak"]').count()) await dlg.locator('[data-el="plan-naprzeciw-tak"]').click(); await p.waitForTimeout(300);
console.log('sciany po 3600', (await dlg.getByLabel('Wybrana ściana').locator('option').allInnerTexts()).join(' | '));
await pin(0,'c1',0,'right'); console.log('uwagi po c1:', (await uw()).slice(0,600)); await pin(1,'c2',0);
console.log('uwagi po pin:', (await uw()).slice(0,1200));
// drzwi na Ścianie 3
await dlg.getByLabel('Wybrana ściana').selectOption({index:2});
await dlg.getByLabel('Typ otworu').selectOption('przejście');
await dlg.getByLabel('Mierz poziomo od').selectOption('left');
console.log('pola otworu:', (await dlg.locator('label').evaluateAll(es=>es.map(e=>e.childNodes[0]&&e.childNodes[0].textContent&&e.childNodes[0].textContent.trim()).filter(Boolean))).join(' | ').slice(0,1500));
await dlg.getByLabel('Od lewej krawędzi (mm)').fill('1600');
await dlg.getByLabel('Szerokość otworu (mm)').fill('900');
await dlg.getByLabel('Wysokość otworu (mm)').fill('2070');
await dlg.locator('[data-el="plan-skrzydlo-zawiasy"]').selectOption('lewe');
await dlg.locator('[data-el="plan-skrzydlo-kierunek"]').selectOption('do-pokoju').catch(e=>console.log('kierunek',e.message.slice(0,100)));
await dlg.locator('[data-el="plan-drzwi-typ"]').selectOption('przylgowe'); await dlg.locator('[data-el="plan-drzwi-rozmiar"]').selectOption('80'); await btn('Przywróć szerokości startowe').click(); await p.waitForTimeout(200);
await dlg.getByLabel('Od lewej krawędzi (mm)').fill('1600');
console.log('drzwi pola:', await dlg.getByLabel('Szerokość otworu (mm)').inputValue(), await dlg.getByLabel('Szerokość skrzydła (mm)').inputValue().catch(()=>'-'), await dlg.getByLabel('Szerokość obrysu z opaskami (mm)').inputValue().catch(()=>'-'));
await btn('Dodaj otwór').click(); await p.waitForTimeout(400);
console.log('uwagi po drzwiach:', (await uw()).slice(0,1200));
// obnizenie sufitu na Scianie 3
await dlg.getByLabel('Rodzaj elementu').selectOption('soffit'); await p.waitForTimeout(200);
await dlg.getByLabel('Pozycja elementu od').selectOption('left');
await dlg.getByLabel('Odstęp elementu od krawędzi (mm)').fill('2700');
await dlg.getByLabel('Szerokość obniżenia (mm)').fill('1000');
await dlg.getByLabel('Sufit w tym miejscu — od podłogi (mm)').fill('2300');
await dlg.getByLabel('Obniżenie od ściany w głąb pokoju (mm)').fill('600');
await btn('Dodaj element').click(); await p.waitForTimeout(400);
console.log('uwagi po obnizeniu:', (await uw()).slice(0,1200));
// okno na Scianie 4
await dlg.getByLabel('Wybrana ściana').selectOption({index:3});
await dlg.getByLabel('Typ otworu').selectOption('okno'); await p.waitForTimeout(200);
console.log('pola okna:', (await dlg.locator('label').evaluateAll(es=>es.map(e=>e.childNodes[0]&&e.childNodes[0].textContent&&e.childNodes[0].textContent.trim()).filter(Boolean))).join(' | ').slice(0,700));
await dlg.getByLabel('Mierz poziomo od').selectOption('left');
await dlg.getByLabel('Od lewej krawędzi (mm)').fill('1500');
await dlg.getByLabel('Szerokość otworu (mm)').fill('1000');
await dlg.getByLabel('Wysokość otworu (mm)').fill('1200');
await dlg.getByLabel('Dolna krawędź nad podłogą (mm)').fill('900');
await btn('Dodaj otwór').click(); await p.waitForTimeout(400);
console.log('uwagi po oknie:', (await uw()).slice(0,1200));
console.log('zapisz plan disabled?', await btn('Zapisz plan').isDisabled());
await btn('Zapisz plan').click(); await p.waitForFunction(()=>!!JSON.parse(localStorage.getItem('szafki:projekt')).rooms.find(r=>r.id==='A').plan, null, {timeout:8000});
await p.waitForTimeout(800);
{ const s2=await st(); const pl=s2.rooms.find(r=>r.id==='A').plan; console.log('PLAN', JSON.stringify({pts:pl.points.map(q=>[q.id,q.x,q.y,q.h]),openings:pl.openings,fixtures:pl.fixtures,mounts:pl.mounts,sync:pl.sync}).slice(0,2500)); }
if (await dlg.count() && await dlg.isVisible()) { const z=p.getByRole('button',{name:'Zamknij',exact:true}); if(await z.count()) await z.first().click(); }
await p.waitForTimeout(500);
const hb=p.locator('header button, button').filter({hasText:/błęd|błąd|ostrzeże/}); console.log('naglowek uwag:', (await hb.allInnerTexts()).join(' | '));
// zapis do pliku, potem jeden obieg wczytaj → zapisz (postać stała)
const pobierz = async () => { const [dl] = await Promise.all([p.waitForEvent('download',{timeout:8000}), p.getByRole('button',{name:'Zapisz do pliku',exact:true}).first().click()]); return fs.readFileSync(await dl.path(),'utf8'); };
const pierwszy = await pobierz();
await p.locator('[data-el="wczytaj-plik"] input').setInputFiles({ name:'start.json', mimeType:'application/json', buffer:Buffer.from(pierwszy) });
const zast=p.locator('[data-el="import-zastap"]'); await zast.waitFor({timeout:2500}).then(()=>zast.click(),()=>{});
await p.waitForTimeout(1000);
fs.writeFileSync(DO, await pobierz()); console.log('ZAPISANO', DO);
if (err.length) { console.log('błędy strony:', err.join(' / ')); process.exitCode = 1; }
await b.close();
