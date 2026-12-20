/* DR65-09 — opaska obok okna i opaska niekolidująca na różnych wysokościach. */
/* [Uzupełnienie nagłówka — Claude 2026-12-16, paczka 48, `KONTROLA.md` pkt 3; tekst GPT powyżej bez zmian]
   Zgłoszenie: DR65-09 — audyt GPT po PR #65 (2026-12-14; `audyt/paczka-48/AUDYT_DRZWI_PLAN_GPT.md`); wiersz w `BLEDY.md` „Naprawione”. Suita GPT z 2026-12-14.
   Sprawdza:
   - opaska drzwi wchodząca na sąsiednie okno — ostrzeżenie, choć same otwory się nie przecinają
   - okno powyżej opaski — bez ostrzeżenia
   - brak błędów JS
   Słowa / decyzja użytkownika: „60 mm (Polecane)” (`DECYZJE.md` 2026-12-13, „Plan: opaska drzwi”).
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

const dodajOkno=async z=>{
 await dlg.getByLabel('Typ otworu').selectOption('okno');
 await pole('Od lewej krawędzi (mm)').fill('2730');
 await pole('Szerokość otworu (mm)').fill('600');
 await pole('Wysokość otworu (mm)').fill('350');
 await pole('Dolna krawędź nad podłogą (mm)').fill(z);
 await add();
};
await drzwi({at:'1800',w:'900',zawiasy:''});await add();
await dodajOkno('1000');
const first=await uw();
ok('DR65-09: opaska drzwi wchodzi na okno obok, choć otwory same się nie przecinają',/opaska.*zachodzi na okno/i.test(first),first);
await usun();
await drzwi({at:'1800',w:'900',zawiasy:''});await add();
await dodajOkno('2200');
ok('okno powyżej opaski nie daje ostrzeżenia',!/opaska.*zachodzi na okno/i.test(await uw()),await uw());
ok('bez błędów JS', !errors.length,errors.join(' / '));
await b.close();
process.exit(bledy?1:0);
