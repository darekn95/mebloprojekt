/* Taki sam kolor nie pozwala zastąpić arkusza kodem innego rozmiaru. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: KO65-02 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - kod domyślny dekoru tylko przy zgodnym wymiarze arkusza (2800 i 2400)
   - inny wymiar — ostrzeżenie, a formatka nie dostaje kodu większej płyty
   - ręczny kod zachowany w pliku; sam ręczny kod nie ukrywa ostrzeżenia
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import pw from './pw.mjs';
const URL=process.env.PLAN_URL || (process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await pw.chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const p=await b.newPage({viewport:{width:1500,height:1200}});
const failures=[];const errors=[];
p.on('pageerror',e=>errors.push(e.message));
const ok=(name,got,info)=>{console.log(got?'  OK  ':'  BLAD',name,info??'');if(!got)failures.push(name);};
try {
 await p.goto(URL,{waitUntil:'networkidle'});
 for(const [w,h,compatible] of [[2800,2100,true],[2400,1200,false]]) {
  const name='QA arkusz '+w;
  const f={name,active:0,prices:{},items:[{cab:{name:'W1',W:600,H:720,D:250,levels:[{h:null,cols:[{kind:'doors',doors:2,w:null,shelfTargets:[null]}]}]},mat:{board:{name,color:'#d8c3a0',thickness:18,arkusz:{w,h}}}}]};
  await p.evaluate(f=>{localStorage.clear();localStorage.setItem('szafki:projekt',JSON.stringify(f));localStorage.setItem('mp-tryb','techniczny');},f);
  await p.reload({waitUntil:'networkidle'});
  await p.locator('[data-el="korner-otworz"]').first().click();
  const mat=p.locator('[data-el="korner-plyta"]').filter({hasText:name}).first();
  const field=mat.locator('[data-el="korner-kod"]');
  ok(name+' — kod domyślny tylko przy zgodnym arkuszu',(await field.inputValue())===(compatible?'WDCWIOLAM0295':''),await field.inputValue());
  ok(name+' — ostrzeżenie dla innego arkusza',(await mat.locator('[data-el="korner-poza-paleta"]').count()>0)===!compatible);
  await p.locator('[data-el="korner-tekst"]').click();
  const csv=()=>p.locator('[data-el="korner-csv"]').inputValue();
  const main=async()=>((await csv()).split(/\r?\n/).map(x=>x.split(';')).find(x=>/^Bok/.test(x[4]||''))||[])[0];
  const symbol=await main();
  ok(name+' — Bok lewy nie dostaje kodu większej płyty',compatible?symbol==='WDCWIOLAM0295':symbol?.includes(name)&&symbol!=='WDCWIOLAM0295',symbol);
  if(!compatible){
    await field.fill('KODNIETYPOWY');
    ok('ręczny kod zachowany w pliku',await main()==='KODNIETYPOWY');
    ok('sam ręczny kod nie ukrywa ostrzeżenia',await mat.locator('[data-el="korner-poza-paleta"]').count()===1);
  }
 }
 ok('brak błędów JS',!errors.length,errors.join(';'));
}finally{await b.close();}
process.exitCode=failures.length?1:0;
