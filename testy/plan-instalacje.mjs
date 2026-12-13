/* QA instalacji: uruchom na lokalnym buildzie, PLAN_URL nadpisuje adres. */
import pw from './pw.mjs';
import {readFile} from 'node:fs/promises';
const URL=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-sandbox','--disable-dev-shm-usage'] });

const PL = { on: true, height: 100, mode: 'under', setback: 0 };
const cab = (o = {}) => ({ name: 'S', W: 600, H: 720, D: 560, plinth: PL, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null }] }], ...o });
const RUN = (id, o = {}) => ({ id, name: 'Ściana ' + id, roomId: 'p1', wallW: null, gap: 0, mountY: 0, worktop: true, corner: null, ...o });
const it = (runId, o, roomId = 'p1') => ({ offset: 0, runId, roomId, cab: cab(o) });
const KUCHNIA = { name: 'Plan — szafki', active: 0, prices: {},
  rooms: [{ id: 'p1', name: 'Kuchnia' }, { id: 'p2', name: 'Pokój' }],
  runs: [RUN('A'), RUN('B', { corner: { of: 'A', at: 'end', owner: 'of', clear: 0 } }),
    // gorny „od prawej 1200” — przy scianie 4000 wisi nad A1 (2200–2800)
    { id: 'G', name: 'Góra A', roomId: 'p1', tier: 'gorny', wall: 'A', wallW: null, gap: 0, mountY: 0, worktop: false, corner: null, clearance: 500, offset: 1200, offsetFrom: 'right' },
    RUN('R', { roomId: 'p2', worktop: false })],
  items: [it('A', { name: 'A1' }), it('A', { name: 'A2' }), it('A', { name: 'A3' }), it('B', { name: 'B1' }), it('B', { name: 'B2' }),
    it('G', { name: 'G1', H: 720, D: 320, plinth: { on: false } }), it('R', { name: 'R1', W: 1200 }, 'p2')] };

const otworz = async (flaga, projekt) => {
  const ctx = await b.newContext({ viewport: { width: 1360, height: 1000 } });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  if (flaga) await page.addInitScript(() => { window.MP_PLAN_TEST = true; });
  await page.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, projekt);
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.getByText('Zapisz do pliku').first().waitFor();
  await page.waitForTimeout(500);
  return { page, ctx, errors };
};

const { page, ctx, errors } = await otworz(true, KUCHNIA);
const btn = (n) => page.getByRole('button', { name: n, exact: true });
const dlg = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
const uwagi = async () => (await dlg.locator('[aria-live="polite"] p').allInnerTexts());
const zapis = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));
await page.waitForTimeout(1500);   // autozapis po wczytaniu (projekt uporzadkowany przez program)
const przed = await zapis();
await btn('Plan pomieszczenia').click();
await dlg.getByText('Plan pomieszczenia · Kuchnia', { exact: true }).waitFor();
page.setDefaultTimeout(7500);
await btn('Prostokąt 4 × 3 m').click();
const wybierzSciane = (i) => dlg.getByLabel('Wybrana ściana').selectOption({ index: i });
await wybierzSciane(0);
const sel = dlg.getByLabel('Ciąg z bieżącego pomieszczenia');
ok('do wyboru same ciągi dolne pokoju (górny staje z dolnym)', JSON.stringify(await sel.locator('option').allTextContents()) === JSON.stringify(['Wybierz', 'Ściana A · 1800 mm', 'Ściana B · 1200 mm']),
  JSON.stringify(await sel.locator('option').allTextContents()));
await wybierzSciane(0);
await sel.selectOption('A');
await btn('Przypnij do wybranej ściany').click();
const lista = (await dlg.locator('[data-el="plan-przypiety"]').allInnerTexts()).join(' / ');
ok('puste odsunięcie: ciąg od prawej 0 — róg z programu w narożniku planu', /Ściana A · Ściana 1 · 0 mm od prawej/.test(lista), lista);
ok('ciąg w rogu i ciąg górny stają same (B na ścianie 2, góra na ścianie 1)', /razem z: .*Ściana B — Ściana 2/.test(lista) && /Ściana A \(góra\) — Ściana 1/.test(lista), lista);
await btn('▦ Całe pomieszczenie · rzut 2D').click();
ok('rzut: każda szafka osobno (3 + 2 dolne, 1 górna) i dwa blaty', (await dlg.locator('[data-el="plan-2d-szafka"]').count()) === 6 && (await dlg.locator('[data-el="plan-2d-blat"]').count()) === 2,
  `${await dlg.locator('[data-el="plan-2d-szafka"]').count()} / ${await dlg.locator('[data-el="plan-2d-blat"]').count()}`);
ok('bez uwag, gdy wszystko pasuje', (await uwagi()).length === 0, (await uwagi()).join(' / '));


const wybierz = (i) => dlg.getByLabel('Wybrana ściana').selectOption({index:i});
const typ = dlg.getByLabel('Rodzaj elementu');
const field=(s,v)=>dlg.getByLabel(s,{exact:true}).fill(String(v));
await dlg.getByRole('button', { name: /^Ściana 1 · / }).click();
const add=async(kind,x,z,w,h,d)=>{await typ.selectOption(kind);await field('Odstęp elementu od krawędzi (mm)',x);await field('Szerokość elementu (mm)',w);await field('Wysokość elementu (mm)',h);await field('Element nad podłogą (mm)',z); if(kind!=='vent')await field('Wysunięcie ze ściany (mm)',d);await btn('Dodaj element').click();};

const woda=()=>dlg.getByRole('listitem').filter({hasText:/^Podejście wody · od lewej 2450/});
const zapisz=btn('Zapisz plan');
const sciana=dlg.getByLabel('Wybrana ściana');
const op=dlg.getByLabel('Pozycja elementu od');
const box=()=>dlg.getByRole('listitem').filter({hasText:/^Puszka przyłączeniowa · Indukcja/});
const contains=async re=>(await uwagi()).some(x=>re.test(x));
await wybierz(0);
await add('water',2450,300,50,50,0);
ok('punkt za meblem: ostrzeżenie o dostępie, nie obietnica wycięcia',await contains(/za „A1”.*sprawdź dostęp/) && !await contains(/dostęp przez plecy/));
await woda().getByRole('button',{name:'Edytuj element'}).click();
await field('Element nad podłogą (mm)',330);
ok('podczas edycji zapis planu zablokowany',await zapisz.isDisabled());
await wybierz(1);
ok('zmiana ściany nie gubi edycji',await sciana.evaluate(e=>e.selectedIndex===0)&&await dlg.getByLabel('Element nad podłogą (mm)').inputValue()==='330');
await btn('Zaktualizuj element').click();
ok('edycja aktualizuje jeden punkt',await woda().count()===1&&await dlg.locator('[data-el="plan-elewacja-element"] title').first().textContent()==='Podejście wody · 330 mm nad podłogą');
await add('water',2450,330,50,50,0);
ok('duplikat punktu nie przechodzi bez ostrzeżenia',await contains(/nakładają się elementy/));
await woda().last().getByRole('button',{name:'Usuń element'}).click();
ok('po usunięciu duplikatu ostrzeżenie znika',!await contains(/nakładają się elementy/));
await field('Od lewej krawędzi (mm)',1000);
await field('Szerokość otworu (mm)',800);
await field('Wysokość otworu (mm)',900);
await field('Dolna krawędź nad podłogą (mm)',1100);
await btn('Dodaj otwór').click();
await add('obstacle',1200,1300,100,100,50);
ok('przeszkoda w świetle okna',await contains(/Wystająca przeszkoda nachodzi na okno/));
await add('water',2600,830,50,18,0);
ok('płaski punkt przy blacie: wymaga sprawdzenia dostępu',await contains(/na wysokości blatu.*sprawdź dostęp/));
await add('water',2700,830,50,18,40);
ok('element wystający: odrębna kolizja fizyczna',await contains(/wchodzi w blat/));

const elektryka=async (kind,x,z,status='planned',note='',od='left')=>{
  await typ.selectOption(kind);await op.selectOption(od);
  await field('Oś punktu od wybranej krawędzi (mm)',x);
  await field('Oś punktu nad gotową podłogą (mm)',z);
  await dlg.getByLabel('Status punktu').selectOption(status);
  await field('Opis punktu',note);
  await field('Wysunięcie ze ściany (mm)',0);
  if(kind==='junction')await field('Szerokość elementu (mm)',81);
  await btn('Dodaj element').click();
};
await elektryka('socket',2000,1100);
await elektryka('switch',2000,1200,'existing');
await elektryka('junction',750,845,'existing','Indukcja','right');
ok('elewacja ma trzy różne symbole elektryczne',JSON.stringify(await dlg.locator('[data-el="plan-elewacja-elektryka"] text').allTextContents())===JSON.stringify(['G','W','P']));
ok('pozycja puszki od prawej przeliczona na oś od lewej',await box().count()===1 && /oś od lewej 3250 mm · 845 mm nad podłogą · istniejący/.test(await box().innerText()));
ok('puszka przy blacie zgłoszona',await contains(/Puszka przyłączeniowa · Indukcja: na wysokości blatu/));
await btn('▦ Całe pomieszczenie · rzut 2D').click();
ok('rzut z góry ma wszystkie symbole punktów',await dlg.locator('[data-el="plan-2d-elektryka"]').count()===3);
const rzut=dlg.locator('[data-el="plan-warstwa-rzutu"]');
const sn=()=>rzut.evaluate(g=>{
  const svg=g.ownerSVGElement, p=(x,y,n)=>{const a=svg.createSVGPoint();a.x=x;a.y=y;const b=a.matrixTransform(n.getCTM());return [b.x,b.y]};
  // Porównuj nośnik znacznika; litera jest celowo obracana w przeciwną stronę, aby pozostała czytelna.
  const selector='[data-el="plan-2d-elektryka"] > circle, [data-el="plan-2d-element"] > :is(rect,polygon), [data-plan-sciana] > line:has(title)';
  return Array.from(g.querySelectorAll(selector),n=>{const q=n.points?.numberOfItems?n.points.getItem(0):null;const x=+(n.getAttribute('x1')||n.getAttribute('x')||q?.x||0),y=+(n.getAttribute('y1')||n.getAttribute('y')||q?.y||0);return {poz:p(x,y,n),surowe:n.outerHTML};});
});
const bezObrotu=await sn(), komunikaty=await uwagi();
await btn('↶ Obróć w lewo o 90°').click();
const poObrocie=await sn();
ok('gniazdko, włącznik, puszka, punkty wody i okno obracają się z rzutem',bezObrotu.length===8&&poObrocie.length===bezObrotu.length&&poObrocie.every((v,i)=>v.surowe===bezObrotu[i].surowe&&Math.hypot(v.poz[0]-bezObrotu[i].poz[0],v.poz[1]-bezObrotu[i].poz[1])>1),JSON.stringify(bezObrotu.map(v=>v.poz)));
ok('obrót nie zmienia ostrzeżeń o kolizji',JSON.stringify(await uwagi())===JSON.stringify(komunikaty));
await btn('↷ Obróć w prawo o 90°').click();
ok('powrót przywraca pozycję wszystkich elementów',JSON.stringify(await sn())===JSON.stringify(bezObrotu));
await btn('↷ Obróć w prawo o 90°').click();
await zapisz.click();
await page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan?.fixtures.length===7);
const po=await zapis(), j=po.rooms[0].plan.fixtures.find(x=>x.kind==='junction');
ok('zapis zachował pozycję, opis i status, meble bez zmian',j?.at===3210&&j?.z===805&&j?.existing===true&&j?.note==='Indukcja'&&JSON.stringify(po.items)===JSON.stringify(przed.items));
ok('po zapisie obróconego widoku punkty i otwór zachowały tę samą ścianę',po.rooms[0].plan.fixtures.every(f=>f.wallId===po.rooms[0].plan.points[0].id)&&po.rooms[0].plan.openings[0].wallId===po.rooms[0].plan.points[0].id);
await page.reload({waitUntil:'networkidle'});
await btn('Plan pomieszczenia').click();
ok('po przeładowaniu trzy punkty przechodzą normalizację',await dlg.locator('[data-el="plan-2d-elektryka"]').count()===3);
await dlg.getByRole('button',{name:/^Ściana 1 · /}).click();
await box().getByRole('button',{name:'Edytuj element'}).click();
ok('edycja odczytuje dokładną oś i wysokość',await dlg.getByLabel('Oś punktu od wybranej krawędzi (mm)').inputValue()==='3250'&&await dlg.getByLabel('Oś punktu nad gotową podłogą (mm)').inputValue()==='845');
await btn('Anuluj edycję elementu').click();
// 1 mm faktycznego wejścia w obrys nie może zostać zignorowany przez tolerancję dla sąsiadujących szafek.
await typ.selectOption('socket');
await op.selectOption('left');
await field('Oś punktu od wybranej krawędzi (mm)',2161);
await field('Oś punktu nad gotową podłogą (mm)',400);
await field('Opis punktu','Test grubości');
await btn('Dodaj element').click();
ok('brak pomiaru gniazdka nie jest traktowany jak 0 mm',await dlg.getByRole('alert').getByText(/Podaj całkowite wysunięcie/).count()===1);
await field('Wysunięcie ze ściany (mm)',20);
await btn('Dodaj element').click();
const red=dlg.locator('[data-el="plan-kolizja-fizyczna"]');
const gniazdo=dlg.getByRole('listitem').filter({hasText:/^Gniazdko · Test grubości/});
ok('1 mm poziomego zachodzenia i 20 mm wysunięcia: czerwona kolizja',await red.filter({hasText:/20 mm od ściany.*A1/}).count()===1);
ok('kolizja pozwala zapisać szkic do poprawienia',await zapisz.isEnabled());
await gniazdo.getByRole('button',{name:'Edytuj element'}).click();
await field('Oś punktu od wybranej krawędzi (mm)',2160);
await btn('Zaktualizuj element').click();
ok('sam styk krawędzi bez nakładania nie daje kolizji',await red.count()===0);
await gniazdo.getByRole('button',{name:'Edytuj element'}).click();
await field('Oś punktu od wybranej krawędzi (mm)',2450);
await field('Wysunięcie ze ściany (mm)',0);
await btn('Zaktualizuj element').click();
ok('punkt płaski za szafką daje uwagę o dostępie, nie czerwoną kolizję',await red.count()===0&&await contains(/Test grubości: za „A1”.*sprawdź dostęp/));
await gniazdo.getByRole('button',{name:'Usuń element'}).click();

await sel.selectOption('A');
await field('Odsunięcie ciągu (mm)',0);
await dlg.getByLabel('Odsunięcie od').selectOption('left');
await btn('Przypnij do wybranej ściany').click();
ok('przesunięcie mebli nie przesuwa instalacji i czyści ostrzeżenie puszki',!/Puszka przyłączeniowa/.test((await uwagi()).join(' '))&&/3250 mm/.test(await box().innerText()));
await zapisz.click();
await page.waitForFunction(()=>{const a=JSON.parse(localStorage.getItem('szafki:projekt')).runs.find(r=>r.id==='A'); return a && a.offset===0 && a.offsetFrom!=='right';},undefined,{timeout:6500});
const poPrzesunieciu=(await zapis()).rooms[0].plan.fixtures.find(f=>f.id===j.id);
ok('po przesunięciu ciągu punkt jest identyczny w zapisie',!!poPrzesunieciu&&Object.keys(j).length===Object.keys(poPrzesunieciu).length&&Object.keys(j).every(k=>j[k]===poPrzesunieciu[k]));
const waitFile=page.waitForEvent('download');await btn('Zapisz do pliku').click();
const snapshot=JSON.parse(await readFile(await (await waitFile).path(),'utf8'));
ok('pobrany projekt zawiera punkty elektryczne',snapshot.rooms[0].plan.fixtures.filter(f=>['socket','switch','junction'].includes(f.kind)).length===3);
const current=snapshot.rooms[0];
await page.locator('[data-el="wczytaj-plik"] input').setInputFiles({name:'instalacje-qa.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({...snapshot,rooms:[current],runs:snapshot.runs.filter(r=>r.roomId===current.id),items:snapshot.items.filter(x=>x.roomId===current.id)}))});
await btn('Dodaj jako nowe pomieszczenie').click();
await page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms.length===3);
const merged=await zapis(), copied=merged.rooms.at(-1), imported=copied.plan.fixtures.find(f=>f.id===j.id);
ok('import jako pomieszczenie zachowuje instalację i przypina nowy ciąg',copied.id!==current.id&&imported?.note==='Indukcja'&&imported?.at===j.at&&copied.plan.mounts[0].runId!=='A'&&merged.runs.some(r=>r.id===copied.plan.mounts[0].runId&&r.roomId===copied.id));
ok('bez błędów JS' ,!errors.length,errors.join(' / '));
await btn('Plan pomieszczenia').click();
await wybierz(0);
await typ.selectOption('socket');
await field('Oś punktu od wybranej krawędzi (mm)',2800);
await field('Oś punktu nad gotową podłogą (mm)',1000);
ok('wpisany nowy punkt wymaga dodania albo porzucenia przed zapisem',await zapisz.isDisabled());
const discard=btn('Porzuć nowy element');
if(await discard.count()){await discard.click();ok('porzucenie szkicu odblokowuje zapis',await zapisz.isEnabled());}
await ctx.close();await b.close();process.exitCode=bledy?1:0;
