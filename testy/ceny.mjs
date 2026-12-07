import pw from './pw.mjs';
const { chromium } = pw;
const S = './';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await (await browser.newContext({ viewport: { width: 1500, height: 1200 } })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message));
page.on('console', (m) => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) errors.push('[console] ' + m.text()); });
const ok = (l, c, e = '') => console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));
await page.goto('http://127.0.0.1:5205/mebloprojekt-app.html', { waitUntil: 'networkidle' });
await page.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
const card = (re) => page.locator('section').filter({ has: page.locator('h2', { hasText: re }) }).first();
const wyc = card(/^Wycena$/);
await wyc.locator('h2').click();
await page.waitForTimeout(400);
const dump = async () => wyc.evaluate((sec) => ({
  rows: [...sec.querySelectorAll('tbody tr')].map(tr => {
    const td = [...tr.querySelectorAll('td')];
    const inp = tr.querySelector('input'), stala = tr.querySelector('[data-el="cena-stala"]');
    // pole ceny pokazuje przecinek (N237); stala stawka (Formatowanie, Korner) — tekst bez pola
    return { label: td[0].innerText.trim().split('\n')[0], spec: td[0].innerText.trim().split('\n').slice(1).join(' '), qty: td[1].innerText.trim(),
      cena: inp ? inp.value.replace(',', '.') : stala ? stala.innerText.trim().replace(/\s/g, '').replace(',', '.') : null, ph: inp ? inp.placeholder : null, wart: td[3].innerText.trim() };
  }),
  suma: (sec.innerText.match(/RAZEM\s+([\d.,]+)/i) || [])[1] || null,
  zlSuffix: /z\u0142 brutto/.test(sec.innerText),
}));

// bez rozkroju: obrzeze + oklejanie od razu
let d = await dump();
d.rows.forEach(r => console.log('    ', JSON.stringify(r)));
const find = (re) => d.rows.find(r => re.test(r.label));
ok('obrzeże 22 × 2 mm — domyślna 3,38 brutto', find(/Obrzeże/)?.ph === '3.38', JSON.stringify(find(/Obrzeże/)));
ok('oklejanie — domyślna 8,86 brutto', find(/Oklejanie/)?.ph === '8.86', JSON.stringify(find(/Oklejanie/)));

// policz rozkroj -> plyta + formatowanie
// rozkroj liczy sie sam (karta rozkroju cały czas, bez „Pokaż rozkrój” — 2026-09-30)
await page.waitForTimeout(2500);
d = await dump();
console.log('\n  po rozkroju:');
d.rows.forEach(r => console.log('    ', JSON.stringify(r)));
const f = (re) => d.rows.find(r => re.test(r.label));
// domyslny dekor plyty to dab sonoma, wiec cena kolorowa
ok('płyta laminowana 18 (dekor) → 240 brutto', f(/^Płyta /)?.ph === '240', JSON.stringify(f(/^Płyta /)));
// stala stawka Korner Go (decyzja uzytkownika 2026-12-06, N237): bez pola, arkusze × 51,66 brutto (42,00 netto, KORUSLFOR0011)
ok('formatowanie płyty → stała stawka 51,66 brutto bez pola, z kodem i netto w opisie', f(/Formatowanie/)?.ph === null && f(/Formatowanie/)?.cena === '51.66'
  && /KORUSLFOR0011: 42[.,]00 zł netto/.test(f(/Formatowanie/)?.spec || ''), JSON.stringify(f(/Formatowanie/)));
ok('formatowanie liczone od arkusza', /ark\./.test(f(/Formatowanie/)?.qty || ''), f(/Formatowanie/)?.qty);
ok('HDF 3 → 70 zł brutto', f(/HDF/)?.ph === '70', JSON.stringify(f(/HDF/)));

// obrzeze (material) ma doliczone 9 cm na kazdy oklejany bok, a usluga liczy sie od
// tej okleiny z zapasem, w gore do pelnego metra (uzytkownik 2026-09-29)
const mb = Number((f(/Obrzeże/)?.qty || '').replace(' mb', '').replace(',', '.'));
const kraw = Number(((f(/Obrzeże/)?.spec || '').match(/([\d.]+) mb krawędzi/) || [])[1]);
const okl = Number((f(/Oklejanie/)?.qty || '').replace(' mb', '').replace(',', '.'));
console.log('  krawędzie', kraw, 'mb, obrzeże z zapasem', mb, 'mb → oklejanie', okl, 'mb');
ok('oklejanie od okleiny z zapasem, w górę do pełnego metra', okl === Math.ceil(mb - 1e-9) && Number.isInteger(okl), `${mb} → ${okl}`);
ok('obrzeże: krawędzie + zapas okleiny (więcej niż same krawędzie)', mb > kraw, `${kraw} → ${mb}`);

// wartosci = ilosc x cena
const val = (r) => Number((r.wart || '0').replace(',', '.'));
const q = (r) => Number((r.qty || '0').replace(/[^\d.,]/g, '').replace(',', '.'));
[/^Płyta /, /HDF/, /Formatowanie/, /Obrzeże/, /Oklejanie/].forEach((re) => {
  const r = f(re);
  const cena = Number(r.cena || r.ph);
  const expect = Math.round(q(r) * cena * 100) / 100;
  ok('wartość ' + r.label, Math.abs(val(r) - expect) < 0.02, `${q(r)} × ${cena} = ${expect}, w tabeli ${val(r)}`);
});
console.log('  RAZEM:', d.suma);

// nadpisanie ceny wygrywa i przezywa przeladowanie
const inp = wyc.locator('tbody tr').filter({ hasText: 'Obrzeże' }).locator('input');
await inp.fill('3.10');
await page.waitForTimeout(900);
d = await dump();
ok('własna cena nadpisuje domyślną', Number(f(/Obrzeże/)?.cena) === 3.1, f(/Obrzeże/)?.cena);
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(2500);
await card(/^Wycena$/).locator('h2').click();
await page.waitForTimeout(500);
d = await dump();
ok('własna cena przetrwała przeładowanie', Number(f(/Obrzeże/)?.cena) === 3.1, f(/Obrzeże/)?.cena);
ok('reszta cen domyślnych działa dalej', f(/Oklejanie/)?.ph === '8.86' && f(/Oklejanie/)?.wart !== '—', JSON.stringify(f(/Oklejanie/)));

// wyczyszczenie pola = zero, a nie powrot do domyslnej
const inp2 = card(/^Wycena$/).locator('tbody tr').filter({ hasText: 'Oklejanie' }).locator('input');
await inp2.fill('0');
await page.waitForTimeout(900);
d = await dump();
ok('wpisane 0 zeruje pozycję', f(/Oklejanie/)?.wart === '—', JSON.stringify(f(/Oklejanie/)));
await inp2.fill('');
await page.waitForTimeout(900);
d = await dump();
ok('puste pole wraca do domyślnej', f(/Oklejanie/)?.wart !== '—' && f(/Oklejanie/)?.ph === '8.86', JSON.stringify(f(/Oklejanie/)));

console.log('\n  == okucia ==');
// nozki pojawiaja sie dopiero po ich wlaczeniu
const nogi = card(/^Nóżki$/);
await nogi.locator('h2').click();
await page.waitForTimeout(300);
// od 2026-10-24 nowa szafka stoi juz na nozkach — wlaczamy tylko, gdy wylaczone
if (!(await nogi.locator('label', { hasText: 'Nóżki pod szafką' }).locator('input').isChecked()))
  await nogi.getByText('Nóżki pod szafką', { exact: true }).click();
await page.waitForTimeout(1000);
d = await dump();
const hwRow = (re) => d.rows.find(r => re.test(r.label));
[['Zawias', '3'], ['Nóżka regulowana', '2.3'], ['Zaślepka na konfirmat', '0.7']].forEach(([n, p]) => {
  const r = hwRow(new RegExp('^' + n));
  ok('domyślna cena: ' + n, r && r.ph === p, JSON.stringify(r));
});
ok('zaślepki liczone w blistrach po 25', /op\./.test(hwRow(/^Zaślepka/)?.qty || ''), hwRow(/^Zaślepka/)?.qty);
ok('suma podana brutto', d.zlSuffix);

// karta rozkroju stoi teraz stale nad wycena — wycena bywa ponizej ekranu
await card(/^Wycena$/).scrollIntoViewIfNeeded(); await page.waitForTimeout(300);
const bb = await card(/^Wycena$/).boundingBox();
if (bb) await page.screenshot({ path: S + 'shot-ceny.png', clip: { x: bb.x, y: Math.max(0, bb.y), width: bb.width, height: Math.min(760, bb.height) } });
console.log('\nBLEDY:', errors.length ? errors.join('\n') : '(brak)');
await browser.close();
