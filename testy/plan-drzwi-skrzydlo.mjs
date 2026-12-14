/* Skrzydlo drzwi w planie (uzytkownik 2026-12-13: „Dane drzwi w planie” — zawiasy z lewej / prawej patrzac z pokoju, do pokoju /
   na zewnatrz, szerokosc skrzydla; kontrola luku otwierania i przejscia, „pełna kontrola tak jak z kontrolą otwarcia”):
   - szafka sciany 1 odsunieta 300 mm od naroznika stoi przed drzwiami na scianie 4 → skrzydlo do pokoju uderza w nia
     (czerwone „Kolizja fizyczna”, kat pierwszego styku ok. 28° przy zawiasach od naroznika, ok. 22° przy zawiasach z drugiej strony);
   - skrzydlo na zewnatrz — bez kolizji, zostaje zolta uwaga o przejsciu;
   - bez danych skrzydla — uwaga o przejsciu z prosba o dane;
   - luk na rzucie, zapis skrzydla w planie, edycja wczytuje pola, skrzydlo szersze niz otwor — komunikat. */
import pw from './pw.mjs';
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

const P = { name: 'Skrzydło drzwi', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }],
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
// szafka 300 mm od sciany 4: patrzac ze sciany 4 stoi 300–900 mm w glab pokoju, przy jej prawym koncu (2419–3000 mm od lewej)
await dlg.getByLabel('Odsunięcie ciągu (mm)').fill('300');
await btn('Przypnij do wybranej ściany').click();
await dlg.getByLabel('Wybrana ściana').selectOption({ index: 3 });

const drzwi = async (zawiasy, kierunek, skW = '') => {
  await dlg.getByLabel('Typ otworu').selectOption('przejście');
  await dlg.getByLabel('Mierz poziomo od').selectOption('right');
  await dlg.getByLabel('Od prawej krawędzi (mm)').fill('0');
  await dlg.getByLabel('Szerokość otworu (mm)').fill('800');
  await dlg.getByLabel('Wysokość otworu (mm)').fill('2000');
  await dlg.locator('[data-el="plan-skrzydlo-zawiasy"]').selectOption(zawiasy);
  if (zawiasy) {
    await dlg.locator('[data-el="plan-skrzydlo-kierunek"]').selectOption(kierunek);
    await dlg.getByLabel('Szerokość skrzydła (mm)').fill(skW);
  }
  await dlg.getByRole('checkbox',{name:'Opaski przy otworze'}).uncheck();
  await btn('Dodaj otwór').click();
};
const usun = async () => { while (await dlg.getByRole('button', { name: 'Usuń', exact: true }).count()) await dlg.getByRole('button', { name: 'Usuń', exact: true }).first().click(); };
// rzut 2D (wybor sciany przelacza na widok sciany) — liczy luki skrzydel i wraca do sciany 4
const luki = async (kier) => {
  await btn('▦ Całe pomieszczenie · rzut 2D').click();
  const n = await dlg.locator(`[data-el="plan-2d-skrzydlo"]${kier ? `[data-kierunek="${kier}"]` : ''}`).count();
  await dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });
  await dlg.getByLabel('Wybrana ściana').selectOption({ index: 3 });
  return n;
};
const KOL = /Kolizja fizyczna: Ściana 4: skrzydło drzwi \(800 mm, zawiasy z (lewej|prawej), do pokoju\) uderza w szafka „Dolna” \(Ściana A, 0–720 mm\) przy otwarciu ok\. (\d+)° — drzwi nie otworzą się do 90°\./;
const PRZ = /Ściana 4: szafka „Dolna” \(Ściana A, 0–720 mm\) stoi w przejściu przed otworem drzwiowym \(2200–3000 mm od lewej, pas 800 mm w głąb pokoju\) — zajmuje 578 mm jego szerokości\./;

console.log('\n== skrzydło do pokoju, zawiasy od narożnika (z prawej) ==');
await drzwi('prawe', 'do-pokoju');
let u = await uw(), m = u.match(KOL);
ok('skrzydło uderza w szafkę — czerwone, kąt ok. 28°', !!m && m[1] === 'prawej' && Math.abs(Number(m[2]) - 28) <= 2, u);
ok('ta sama szafka bez drugiego komunikatu (przejście)', !PRZ.test(u), u);
ok('łuk skrzydła na rzucie (do pokoju)', (await luki('do-pokoju')) === 1);
ok('na liście: „skrzydło 800 mm, zawiasy z prawej, do pokoju”',
  /skrzydło 800 mm, zawiasy z prawej, do pokoju/.test(await dlg.locator('[data-el="plan-otwor-skrzydlo"]').first().innerText().catch(() => '')));
// czerwony komunikat
ok('komunikat kolizji na czerwono', await dlg.locator('[aria-live="polite"] p', { hasText: 'skrzydło drzwi' }).first()
  .evaluate((e) => /rgb\((1[5-9]\d|2\d\d), ?\d{1,2}, ?\d{1,2}\)/.test(getComputedStyle(e).color) || /red|rose/.test(e.className)).catch(() => false));

console.log('\n== edycja wczytuje skrzydło; zawiasy z lewej ==');
await dlg.getByRole('button', { name: 'Edytuj', exact: true }).first().click();
ok('edycja: zawiasy z prawej, do pokoju, 800', (await dlg.locator('[data-el="plan-skrzydlo-zawiasy"]').inputValue()) === 'prawe'
  && (await dlg.locator('[data-el="plan-skrzydlo-kierunek"]').inputValue()) === 'do-pokoju' && (await dlg.getByLabel('Szerokość skrzydła (mm)').inputValue()) === '800');
await dlg.locator('[data-el="plan-skrzydlo-zawiasy"]').selectOption('lewe');
await btn('Zaktualizuj otwór').click();
u = await uw(); m = u.match(KOL);
ok('zawiasy z lewej — kolizja ok. 22°', !!m && m[1] === 'lewej' && Math.abs(Number(m[2]) - 22) <= 2, u);

console.log('\n== skrzydło na zewnątrz ==');
await usun();
await drzwi('lewe', 'na-zewnatrz');
u = await uw();
ok('na zewnątrz — bez kolizji skrzydła', !KOL.test(u), u);
ok('przejście: szafka zajmuje 578 mm przejścia (żółta uwaga)', PRZ.test(u) && !/stoi w przejściu[^/]*Podaj skrzydło/.test(u), u);
ok('łuk na zewnątrz na rzucie', (await luki('na-zewnatrz')) === 1);

console.log('\n== bez danych skrzydła ==');
await usun();
await drzwi('', '');
u = await uw();
ok('przejście z prośbą o dane skrzydła', PRZ.test(u) && /zajmuje 578 mm jego szerokości\. Podaj skrzydło drzwi \(zawiasy, kierunek\), żeby sprawdzić otwieranie\./.test(u), u);
ok('bez łuku na rzucie', (await luki('')) === 0);

console.log('\n== skrzydło szersze niż otwór ==');
await usun();
await drzwi('prawe', 'do-pokoju', '900');
ok('komunikat „Szerokość skrzydła: od 100 do 800 mm”', /Szerokość skrzydła: od 100 do 800 mm/.test(await dlg.innerText()));
await btn('Porzuć nowy otwór').click().catch(() => {});

console.log('\n== zapis planu i ponowne otwarcie ==');
await usun();
await drzwi('prawe', 'do-pokoju', '700');
await btn('Zapisz plan').click();
await page.waitForFunction(() => (JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan?.openings || []).length === 1, null, { timeout: 5000 }).catch(() => {});
const plan = await page.evaluate(() => { const p = JSON.parse(localStorage.getItem('szafki:projekt')); return (p.rooms || []).map((r) => r.plan).find(Boolean); });
const o = plan && plan.openings.find((q) => q.kind === 'przejście');
ok('w zapisie: skrzydlo { zawiasy: prawe, kierunek: do-pokoju, w: 700 }', !!o && JSON.stringify(o.skrzydlo) === JSON.stringify({ zawiasy: 'prawe', kierunek: 'do-pokoju', w: 700 }), JSON.stringify(o));
if (!(await dlg.isVisible())) await btn('Plan pomieszczenia').click();
await dlg.getByLabel('Wybrana ściana').selectOption({ index: 3 });
ok('po ponownym otwarciu: „skrzydło 700 mm, zawiasy z prawej, do pokoju”',
  /skrzydło 700 mm, zawiasy z prawej, do pokoju/.test(await dlg.locator('[data-el="plan-otwor-skrzydlo"]').first().innerText().catch(() => '')));
ok('bez błędów JS', !errors.length, errors.join(' / '));

await b.close();
console.log(bledy ? `\n${bledy} BŁĘDÓW` : '\nWszystko OK');
process.exit(bledy ? 1 : 0);
