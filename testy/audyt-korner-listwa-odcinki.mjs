/* Reszta po podziale nie może wyjść poza użyteczny arkusz. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: KO65-01 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - dla arkuszy 825 / 373 / 500 mm każdy odcinek listwy mieści się po okrawaniu
   - pełna długość obu warstw
   - najmniejsza liczba kawałków
   - brak błędów JS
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
 for(const [W,raw,max,n] of [[800,825,786.2,2],[1001,373,334.2,3],[1001,500,461.2,3]]) {
  const name='QA płyta '+raw;
  const f={name:'QA listwa',active:0,prices:{},plyty:[{id:'pqa',nazwa:name,kolor:'#dddddd',grubosc:18,arkusz:{w:raw,h:raw-25},cena:10}],korner:{'plyta:pqa':{kod:'QATEST'}},
   items:[{cab:{name:'W1',W,H:720,D:250,plinth:{on:false},legs:{on:false},hangerMode:'listwa',dystans:36,levels:[{h:null,cols:[{kind:'doors',doors:2,w:null,shelfTargets:[null]}]}]},mat:{board:{name,color:'#dddddd',thickness:18,plyta:'pqa'}}}]};
  await p.evaluate(f=>{localStorage.clear();localStorage.setItem('szafki:projekt',JSON.stringify(f));localStorage.setItem('mp-tryb','techniczny');},f);
  await p.reload({waitUntil:'networkidle'});
  await p.locator('[data-el="korner-otworz"]').first().click();
  await p.locator('[data-el="korner-tekst"]').click();
  const csv=await p.locator('[data-el="korner-csv"]').inputValue();
  const r=csv.split(/\r?\n/).map(x=>x.split(';')).filter(x=>/Listwa dystansowa/.test(x[4]||'')).map(x=>({a:+x[1],b:+x[2],q:+x[3]}));
  ok('arkusz '+raw+' — każdy odcinek mieści się po okrawaniu',r.length>0&&r.every(x=>x.a<=max&&x.b===60),JSON.stringify(r));
  ok('arkusz '+raw+' — pełna długość obu warstw',Math.abs(r.reduce((a,x)=>a+x.a*x.q,0)-2*W)<1e-5);
  ok('arkusz '+raw+' — najmniejsza liczba kawałków',r.reduce((a,x)=>a+x.q,0)===2*n);
 }
 ok('brak błędów JS',!errors.length,errors.join(';'));
}finally{await b.close();}
process.exitCode=failures.length?1:0;
