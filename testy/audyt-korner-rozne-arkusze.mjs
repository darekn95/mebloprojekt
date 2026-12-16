/* Dwa arkusze tej samej grubości i dekoru, niezależne kody CSV. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: KO65-03 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - osobne ustawienia eksportu dla dwóch arkuszy tego samego dekoru
   - wieloznaczny kod historyczny nie trafia do pliku; ostrzeżenie dla obu wariantów
   - kod mniejszego arkusza nie przechodzi na większy; po ponownym otwarciu oba kody na swoich rozmiarach
   - zakres jednej szafki: kod standardu bez przecieku; jednoznaczny stary kod zostaje
   - brak błędów JS
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import pw from './pw.mjs';
const URL=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await pw.chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const p=await b.newPage({viewport:{width:1500,height:1200}});
await p.addInitScript(()=>{window.__mpKartyOsobno=false;});
p.setDefaultTimeout(7500);
const failures=[];const errors=[];
p.on('pageerror',e=>errors.push(e.message));
const ok=(name,got,info)=>{console.log(got?'  OK  ':'  BLAD',name,info??'');if(!got)failures.push(name);};
try {
 await p.goto(URL,{waitUntil:'networkidle'});
 const name='Wspólny dekor QA';
 const item=(n,w,h)=>({cab:{name:n,W:600,H:720,D:250,levels:[{h:null,cols:[{kind:'doors',doors:2,w:null,shelfTargets:[null]}]}]},mat:{board:{name,color:'#d8c3a0',thickness:18,arkusz:{w,h}}}});
 const oldKey=name+'|#d8c3a0||18';
 const f={name:'Dwa rozmiary',active:0,prices:{},korner:{[oldKey]:{kod:'STARYKOD'}},items:[item('Standard',2800,2100),item('Niestandard',2400,1200)]};
 await p.evaluate(f=>{localStorage.clear();localStorage.setItem('szafki:projekt',JSON.stringify(f));localStorage.setItem('mp-tryb','techniczny');},f);
 await p.reload({waitUntil:'networkidle'});
 await p.locator('[data-el="zakres-formatki"]').getByRole('button',{name:'Projekt',exact:true}).click();
 await p.locator('[data-el="korner-otworz"]').first().click();
 const mats=p.locator('[data-el="korner-plyta"]').filter({hasText:name});
 ok('osobne ustawienia dla dwóch arkuszy tego samego dekoru',await mats.count()===2,await mats.count());
 await p.locator('[data-el="korner-tekst"]').click();
 const get=async()=>((await p.locator('[data-el="korner-csv"]').inputValue()).split(/\r?\n/).map(x=>x.split(';')).filter(x=>/^Bok/.test(x[4]||''))).map(x=>[x[16],x[0]]);
 const before=await get();
 console.log('CSV przed edycją',JSON.stringify(before));
 ok('wieloznaczny kod historyczny nie trafia do pliku',before.length>1&&before.every(([,k])=>k!=='STARYKOD'));
 ok('przy wieloznacznym zapisie ostrzeżenie dla obu wariantów',await mats.locator('[data-el=korner-kod-niejednoznaczny]').count()===2);
 const custom=mats.filter({has:p.locator('[data-el="korner-poza-paleta"]')});
 const field=await custom.count()===1?custom.locator('[data-el="korner-kod"]'):mats.first().locator('[data-el="korner-kod"]');
 await field.fill('KODNIETYPOWY');
 const csv=await get();
 console.log('CSV po edycji',JSON.stringify(csv));
 ok('kod mniejszego arkusza nie przechodzi na większy',csv.some(([n,k])=>n==='Niestandard'&&k==='KODNIETYPOWY')&&csv.some(([n,k])=>n==='Standard'&&k==='WDCWIOLAM0295'));
 await p.waitForFunction(()=>Object.values(JSON.parse(localStorage.getItem('szafki:projekt')||'{}').korner||{}).some(x=>x.kod==='KODNIETYPOWY'));
 await p.reload({waitUntil:'networkidle'});
 await p.locator('[data-el="zakres-formatki"]').getByRole('button',{name:'Projekt',exact:true}).click();
 await p.locator('[data-el="korner-otworz"]').first().click();
 await p.locator('[data-el="korner-tekst"]').click();
 const saved=await get();
 ok('po ponownym otwarciu oba kody pozostają na właściwych rozmiarach',JSON.stringify(saved)===JSON.stringify(csv));
 await p.locator('[data-el="zakres-formatki"]').getByRole('button',{name:'Szafka',exact:true}).click();
 // Aktywna standardowa szafka pozostaje izolowana również po zmianie zakresu.
 if(!(await p.locator('[data-el="korner-csv"]').count())) await p.locator('[data-el="korner-tekst"]').click();
 const cabinet=await get();
 ok('zakres jednej szafki: kod standardu bez przecieku starego lub wpisanego obok',cabinet.length>0&&cabinet.every(([,symbol])=>symbol==='WDCWIOLAM0295'));
 await p.evaluate(f=>{localStorage.clear();localStorage.setItem('szafki:projekt',JSON.stringify(f));localStorage.setItem('mp-tryb','techniczny');}, {...f,items:[f.items[1]]});
 await p.reload({waitUntil:'networkidle'});
 await p.locator('[data-el="korner-otworz"]').first().click();
 ok('jednoznaczny stary kod własnej wersji zostaje',await p.locator('[data-el="korner-plyta"]').filter({hasText:name}).locator('[data-el=korner-kod]').inputValue()==='STARYKOD');
 ok('brak błędów JS',!errors.length,errors.join(';'));
}finally{await b.close();}
process.exitCode=failures.length?1:0;
