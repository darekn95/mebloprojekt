/* DR65-03 — po zapisaniu otworu zachowaj rozróżnienie wymiaru startowego i pomiaru. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: DR65-03 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - start nowych drzwi 70 — szerokości 745 / 780 / 850
   - po ponownym otwarciu zmiana na 80 przelicza domyślne szerokości (845 / 880 / 950)
   - zmierzone skrzydło 834 zostaje, a otwór i obrys idą na 90 (980 / 1050)
   - brak błędów JS
   Słowa / decyzja użytkownika: rozmiary drzwi standardowych (`DECYZJE.md` 2026-12-14, GPT).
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

const usun = async () => { while (await dlg.getByRole('button', { name: 'Usuń', exact: true }).count()) await dlg.getByRole('button', { name: 'Usuń', exact: true }).first().click(); };
const pole = (n) => dlg.getByLabel(n, { exact: true });
const OPASKA = 'Opaska (mm), puste = 60';
const drzwi = async ({ at = '620', w = '900', opaska = '', rozmiar = '', zawiasy = 'lewe' } = {}) => {
  await dlg.getByLabel('Typ otworu').selectOption('przejście');
  await dlg.getByLabel('Mierz poziomo od').selectOption('left');
  await dlg.getByLabel('Od lewej krawędzi (mm)').fill(at);
  await dlg.getByLabel('Szerokość otworu (mm)').fill(w);
  await dlg.getByLabel('Wysokość otworu (mm)').fill('2070');
  await dlg.locator('[data-el="plan-skrzydlo-zawiasy"]').selectOption(zawiasy);
  if (zawiasy) { await dlg.locator('[data-el="plan-skrzydlo-kierunek"]').selectOption('na-zewnatrz'); await dlg.locator('[data-el="plan-drzwi-rozmiar"]').selectOption(rozmiar); }
  await pole(OPASKA).fill(opaska);
};


const list = dlg.locator('[data-el="plan-otwor-skrzydlo"]');
const edit = () => dlg.getByRole('button',{name:'Edytuj',exact:true}).first();
const add = () => btn('Dodaj otwór').click();
const z = () => dlg.getByRole('checkbox',{name:'Opaski przy otworze'});

const get=()=>[pole('Szerokość skrzydła (mm)'),pole('Szerokość otworu (mm)'),pole('Szerokość obrysu z opaskami (mm)')];
const v=()=>Promise.all(get().map(x=>x.inputValue()));
const size=v=>dlg.locator('[data-el="plan-drzwi-rozmiar"]').selectOption(v);
const typ=v=>dlg.locator('[data-el="plan-drzwi-typ"]').selectOption(v);
const dimensions=(expected)=>v().then(got=>got.join()==expected.join());
const reopen=async()=>{await btn('Zapisz plan').click();await page.reload({waitUntil:'networkidle'});await btn('Plan pomieszczenia').click();await dlg.getByLabel('Wybrana ściana').selectOption({index:0});await edit().click();};
await drzwi({at:'1800',w:''});
await typ('przylgowe');await size('70');
await btn('Przywróć szerokości startowe').click();
ok('start dla nowych drzwi 70',await dimensions([745,780,850]), (await v()).join());
await add();await reopen();await size('80');
ok('DR65-03: po ponownym otwarciu domyślne szerokości zmieniają się na 80',await dimensions([845,880,950]),(await v()).join());
await btn('Przywróć szerokości startowe').click();
await get()[0].fill('834');
await btn('Zaktualizuj otwór').click();await reopen();await size('90');
ok('DR65-03: po ponownym otwarciu 834 zostaje, ale szerokość otworu i obrysu idą na 90',await dimensions([834,980,1050]),(await v()).join());
ok('bez błędów JS', !errors.length,errors.join(' / '));
await b.close();
process.exit(bledy?1:0);
