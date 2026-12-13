import pw from './pw.mjs';
import {readFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const csv=async(page)=>{
 const panel=page.locator('[data-el="korner"]'), toggle=page.locator('[data-el="korner-otworz"]').first();
 if(!await panel.isVisible())await toggle.click();
 const bytes=[];
 for(const button of await panel.locator('[data-el="korner-pobierz"]').all()){
  const [dl]=await Promise.all([page.waitForEvent('download'),button.click()]);
  bytes.push(await readFile(await dl.path(),'utf8'));
 }
 await toggle.click();
 return bytes.join("\u0000");
};
const pdfText=async(page)=>{
 await page.emulateMedia({media:'print'});
 await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
 await page.locator('.print-only').waitFor();
 const bytes=await page.pdf({printBackground:true,preferCSSPageSize:true});
 await page.emulateMedia({media:'screen'});
 return execFileSync('pdftotext',['-','-'],{input:bytes,encoding:'utf8'}).replace(/\s+/g,' ');
};
const URL = process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html'
  : 'http://127.0.0.1:5205/mebloprojekt-app.html');
let bledy = 0;
const ok = (l, c, e = '') => { if (!c) bledy++; console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : '')); };
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });

const PL = { on: true, height: 100, mode: 'under', setback: 0 };
const doors = (h) => ({ h, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] });
const sprz = (h, typ, extra = {}) => ({ h, cols: [{ kind: 'doors', doors: 0, w: null, shelfTargets: [null], sprzet: { typ, ...extra } }] });
const slupek = (piek = {}, mikro = {}, otwory) => ({ name: 'Słupek', W: 600, H: 2100, D: 560, plinth: PL, slupek: true,
  levels: [doors(700), sprz(590, 'piekarnik', piek), sprz(380, 'mikrofala', mikro), doors(null)], ...(otwory ? { otwory } : {}) });
const projekt = (cab) => ({ name: 'Gniazdka', active: 0, prices: {}, rooms: [{ id: 'p1', name: 'Kuchnia' }],
  runs: [{ id: 'A', name: 'Ściana A', roomId: 'p1', wallW: null, gap: 0, mountY: 0, worktop: false, corner: null }],
  items: [{ offset: 0, runId: 'A', roomId: 'p1', cab }] });

const otworz = async (P) => {
  const ctx = await b.newContext({ viewport: { width: 1360, height: 1000 } });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((d) => { if (!localStorage.getItem('szafki:projekt')) { localStorage.setItem('szafki:projekt', JSON.stringify(d)); localStorage.setItem('mp-tryb', 'techniczny'); } }, P);
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.getByText('Zapisz do pliku').first().waitFor();
  await page.waitForTimeout(600);
  const btn = (n) => page.getByRole('button', { name: n, exact: true });
  const dlg = page.getByRole('dialog', { name: 'Plan pomieszczenia' });
  return { page, ctx, errors, btn, dlg, uw: async () => (await dlg.locator('[aria-live="polite"] p').allInnerTexts()).join(' / '),
    zapis: () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt'))) };
};
// plan: prostokat, ciag A od lewej 0 na scianie 1, gniazdko (os od lewej, os nad podloga, wysuniecie)
const plan = async (o, gn) => {
  await o.btn('Plan pomieszczenia').click();
  await o.btn('Prostokąt 4 × 3 m').click();
  await o.dlg.getByLabel('Wybrana ściana').selectOption({ index: 0 });
  await o.dlg.getByLabel('Ciąg z bieżącego pomieszczenia').selectOption('A');
  await o.dlg.getByLabel('Odsunięcie ciągu (mm)').fill('0');
  await o.btn('Przypnij do wybranej ściany').click();
  for (const g of gn) await gniazdko(o, g);
};
const gniazdko = async (o, [os, z, d, opis]) => {
  await o.dlg.getByLabel('Rodzaj elementu').selectOption('socket');
  await o.dlg.getByLabel('Oś punktu od wybranej krawędzi (mm)').fill(String(os));
  await o.dlg.getByLabel('Oś punktu nad gotową podłogą (mm)').fill(String(z));
  await o.dlg.getByLabel('Wysunięcie ze ściany (mm)').fill(String(d));
  await o.dlg.getByLabel('Opis punktu').fill(opis);
  await o.btn('Dodaj element').click();
};

const split={name:'Dzielone plecy',W:600,H:720,D:560,back:'hdf',plinth:PL,
 levels:[{h:null,cols:[0,1].map(()=>({kind:'doors',doors:1,w:null,backMode:'hdf'}))}]};
{
 const o=await otworz(projekt(split));
 await plan(o,[[300,385,50,'']]);
 const buttons=o.dlg.locator('[data-el="plan-dodaj-otwor"]');
 const warning=await o.uw();
 ok('szew: kolizja bez przycisku niemożliwego otworu',/Kolizja z plecami/.test(warning) && /nie mieści się w jednej płycie/.test(warning) && await buttons.count()===0,warning+'; przyciski: '+await buttons.count());
 await o.btn('Zapisz plan').click();
 await o.page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).rooms[0].plan?.fixtures.length===1);
 ok('szew: po zapisie brak wadliwego otworu',!(await o.zapis()).items[0].cab.otwory?.length);
 ok('szew: bez błędów JS',!o.errors.length,o.errors.join(' / '));
 await o.ctx.close();
}
{
 const o=await otworz(projekt(slupek()));
 const csv0=await csv(o.page);
 await plan(o,[[135,1100,50,''],[455,1100,50,'']]);
 const buttons=o.dlg.locator('[data-el="plan-dodaj-otwor"]');
 const n=await buttons.count();
 ok('dwa takie same gniazdka: dwa osobne przyciski z pozycjami',n===2 && /135 mm od lewej/.test(await o.uw()) && /455 mm od lewej/.test(await o.uw()),await o.uw()+'; przyciski: '+n);
 if(n===2){
  await buttons.nth(1).click();
  ok('drugi otwór: zostaje pierwsze ostrzeżenie i kolizja z piekarnikiem',await buttons.count()===1 && /Kolizja z plecami:[^/]*135 mm od lewej/.test(await o.uw()) && /wchodzi w piekarnik/.test(await o.uw()),await o.uw());
  await o.btn('Zapisz plan').click();
  await o.page.waitForFunction(()=>JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.otwory?.length===1);
  const csv1=await csv(o.page);
  ok('pobrany CSV jest identyczny i nadal ma pełną formatkę HDF',csv0===csv1&&/WDCHDFLAK/.test(csv1));
  const druk=await pdfText(o.page);
  ok('PDF zawiera przycięcie montażowe drugiego gniazdka',/Plecy HDF: otwór 80 × 80 mm, 414 mm od lewej i 959 mm od dolnej krawędzi.*wyciąć przy montażu/.test(druk),druk.match(/Plecy HDF: otwór.{0,150}/)?.[0]||'brak zapisu');
  await o.page.reload();
  await o.btn('Plan pomieszczenia').click();
  ok('po przeładowaniu: drugi otwór zachował własną pozycję i zostało pierwsze ostrzeżenie',(await o.zapis()).items[0].cab.otwory?.[0]?.x===414 && await buttons.count()===1);
 }
 ok('dwa gniazdka: bez błędów JS',!o.errors.length,o.errors.join(' / '));
 await o.ctx.close();
}
await b.close();
process.exitCode=bledy?1:0;
