/* DR65-07 (dalszy wariant) — niezastosowana nazwa i długość ściany nie mogą zniknąć przy zapisie i zmianie ściany. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: DR65-07 (dalszy wariant) — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - zmiana ściany nie kasuje niezatwierdzonej nazwy ani długości
   - anulowanie odtwarza 4000 mm i odblokowuje zapis
   - zatwierdzona nazwa i 3850 mm trafiają do projektu
   - brak błędów JS
   Słowa / decyzja użytkownika: zgłoszenie z audytu, bez osobnej wypowiedzi użytkownika — zasada z opisu obszaru.
*/
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

// dolna szafka 600 mm od lewego konca sciany 1 (0–600 mm), drzwi od 620 mm — 20 mm odstepu
const P = { name: 'Drzwi i opaska', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }],
  runs: [{ id: 'A', name: 'Ściana A', roomId: 'p1', wallW: null, gap: 0, mountY: 0, worktop: false, corner: null }],
  items: [{ offset: 0, runId: 'A', roomId: 'p1', cab: { name: 'Dolna', W: 600, H: 720, D: 560 } }] };

const ctx = await b.newContext({ viewport: { width: 1360, height: 1000 } });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, P);
await page.goto(URL, { waitUntil: 'networkidle' });
await page.getByText('Zapisz do pliku').first().waitFor();
await page.waitForTimeout(600);
const btn = (n) => page.getByRole('button', { name: n, exact: true });
const dlg = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
const uw = async () => (await dlg.locator('[aria-live="polite"] p').allInnerTexts()).join(' / ');
await btn('Plan pomieszczenia').click();
await btn('Prostokąt 4 × 3 m').click();
await dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });
await dlg.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption('A');
await dlg.getByLabel('Odsunięcie ciągu (mm)').fill('0');
await btn('Przypnij do wybranej ściany').click();
await dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });

const len=dlg.getByLabel('Długość ściany (mm)',{exact:true}), name=dlg.getByLabel('Nazwa ściany',{exact:true}), save=btn('Zapisz plan');
await name.fill('Odcinek QA');await len.fill('3850');
const blocked=!(await save.isEnabled());
if(!blocked){
 await save.click();await dlg.waitFor({state:'hidden'});
 const q=await page.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0]?.plan?.points?.slice(0,2));
 ok('DR65-07: niezastosowana nazwa i długość powinny blokować zapis',false,JSON.stringify(q));
}else{
 await dlg.getByRole('button',{name:/^Ściana 2 ·/}).click();
 ok('zmiana ściany nie kasuje nazwy ani długości',await name.inputValue()==='Odcinek QA'&&await len.inputValue()==='3850');
 await btn('Anuluj nazwę lub długość').click();
 ok('anulowanie odtwarza 4000 i odblokowuje zapis',await len.inputValue()==='4000'&&await save.isEnabled());
 await name.fill('Odcinek QA');await len.fill('3850');await btn('Zastosuj nazwę lub długość').click();
 await dlg.locator('[data-el="plan-naprzeciw-tak"]').click();await save.click();
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0]?.plan?.points?.[0]?.name==='Odcinek QA');
 const pt=await page.evaluate(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan.points);
 ok('zatwierdzona nazwa i 3850 trafiają do projektu',pt[1].x===3850,JSON.stringify(pt));
}
ok('bez błędów JS',!errors.length,errors.join('; '));await b.close();process.exitCode=bledy?1:0;
