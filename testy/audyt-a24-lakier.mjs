// 24.12.2026 „znajdź nowe błędy”. Lakier w całym projekcie:
// zgodne grupy, liczba faktycznych zmian, Cofnij, grubość MDF po wczytaniu.
import { chromium } from './pw.mjs';
const url =
  process.env.PLAN_URL ||
  (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html');
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });
const check = (v, title, detail = '') => {
  if (!v) process.exitCode = 1;
  console.log((v ? '  OK   ' : '  BLAD ') + title, detail);
};
const old = 'RAL 9001',
  fresh = 'RAL 5012';
const fixture = (groups) => ({
  name: 'A24',
  active: 0,
  rooms: [{ id: 'p', name: 'Pokój' }],
  runs: [],
  plyty: [{ id: 'm', nazwa: 'Własna 18', grubosc: 18, kolor: '#eeddaa', arkusz: { w: 2400, h: 1200 }, cena: 380 }],
  items: groups.map((g, i) => ({
    roomId: 'p',
    mat: Object.fromEntries(
      ['front', 'board', 'shelf'].map((k) => [k, { plyta: 'm', thickness: 18, color: '#eeddaa', name: 'Własna 18' }]),
    ),
    cab: {
      name: 'M' + i,
      W: 600,
      H: 720,
      D: 550,
      frontSameAsBoard: true,
      shelfSameAsBoard: true,
      levels: [{ cols: [{ kind: 'doors', doors: 1, shelfTargets: [null, null] }] }],
      lakier: { kolor: old, hex: '#efece6', ...g },
    },
  })),
});
const errors = [];
async function open(groups) {
  const page = await b.newPage({ viewport: { width: 1600, height: 1100 } });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((p) => {
    window.__mpBezZwijania = true;
    if (localStorage.getItem('szafki:projekt') === null) {
      localStorage.setItem('mp-tryb', 'techniczny');
      localStorage.setItem('szafki:projekt', JSON.stringify(p));
    }
  }, fixture(groups));
  await page.goto(url);
  const card = page.locator('[data-el="lakier-karta"]');
  const show = async () => {
    await page.getByRole('heading', { name: 'Struktura wnętrza', exact: true }).waitFor();
    if (!(await card.isVisible()))
      await page
        .locator('section', { has: page.locator('h2', { hasText: /^Płyty/ }) })
        .locator('h2')
        .first()
        .click();
    await card.waitFor();
  };
  await show();
  const scope = page.locator('[data-el="zakres-wykonczenia"]');
  const setName = async () => {
    const f = card.locator('[data-el=lakier-kolor]');
    await f.fill(fresh);
    await f.blur();
    await page.waitForFunction(
      (v) => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.lakier.kolor === v,
      fresh,
    );
  };
  const undo = () => page.getByTitle('Cofnij (Ctrl+Z)', { exact: true }).click();
  const project = () => page.evaluate(() => JSON.parse(localStorage.getItem('szafki:projekt')));
  const apply = async () => {
    await scope.getByRole('button', { name: 'Cały projekt', exact: true }).click();
    return page.getByRole('status').filter({ hasText: 'Zmieniono:' }).first().innerText();
  };
  return { page, card, scope, show, undo, setName, project, apply };
}
try {
  {
    const { page, apply, setName, project, undo } = await open([
      { polki: true },
      { polki: true },
      { opaski: true },
      { cokol: true },
      { polki: true, opaski: true },
      { polki: true, ukryte: true },
    ]);
    await setName();
    const text = await apply();
    await page.waitForFunction(
      (v) => JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.lakier.kolor === v,
      fresh,
    );
    const colors = (await project()).items.map((it) => it.cab.lakier.kolor);
    check(
      colors.join('|') === [fresh, fresh, old, old, old, fresh].join('|'),
      'A24-01. Kolor półek nie zmienia opasek, cokołów ani mieszanych grup',
      colors,
    );
    check(/Zmieniono: 2, pominięto: 3/.test(text), 'A24-01. Zgodne grupy i wyłączone ukryte', text);
    await undo();
    await page.waitForFunction(
      (v) => JSON.parse(localStorage.getItem('szafki:projekt')).items[1].cab.lakier.kolor === v,
      old,
    );
    check((await project()).items[0].cab.lakier.kolor === fresh, 'Cofnij cofa całą akcję bez zmiany źródła');
    check(
      !(await page.getByRole('status').filter({ hasText: 'Zmieniono:' }).count()),
      'A24-02. Po cofnięciu brak nieaktualnego podsumowania',
    );
    await page.close();
  }
  {
    const { page, scope, undo, setName, card } = await open([{ fronty: true }, { fronty: true }]);
    await setName();
    await scope.waitFor();
    await undo();
    await page.waitForFunction(
      (v) => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.lakier.kolor === v,
      old,
    );
    check(!(await scope.count()), 'A24-02. Nie można zastosować cofniętego koloru');
    await setName();
    await card.locator('[data-el=lakier-skrot][data-v=brak] button').click();
    await card.locator('[data-el=lakier-kolor]').waitFor({ state: 'hidden' });
    check(!(await scope.count()), 'A24-02. Bez lakieru nie ma wyboru zakresu');
    await page.close();
  }
  {
    const { page, card, apply, undo } = await open([
      { korpus: true },
      { korpus: true, hex: '#336699' },
      { korpus: true, ukryte: true },
      { korpus: true, polki: true },
    ]);
    await card.locator('[data-el=lakier-hex]').fill('#336699');
    await page.waitForFunction(
      () => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.lakier.hex === '#336699',
    );
    const text = await apply();
    check(
      /Zmieniono: 0, pominięto: 2/.test(text) && /już tak ustawione: 1/.test(text),
      'A24-03. Identyczny kolor nie jest zmianą, ukryte przy korpusie mają znaczenie',
      text,
    );
    await undo();
    await page.waitForFunction(() => !document.querySelector('[data-el=zakres-wykonczenia]'));
    check(
      (await card.locator('[data-el=lakier-hex]').inputValue()) === '#efece6',
      'A24-03. Brak pustego kroku Cofnij',
    );
    await page.close();
  }
  {
    const { page, card, apply, undo } = await open([{ fronty: true }, { fronty: true, hex: '#336699' }]);
    await card.locator('[data-el=lakier-hex]').fill('#336699');
    await page.waitForFunction(
      () => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].cab.lakier.hex === '#336699',
    );
    const text = await apply();
    check(
      /Zmieniono: 0, pominięto: 0/.test(text) && /już tak ustawione: 1/.test(text),
      'A24-03. Obie szafki już mają taki kolor',
      text,
    );
    await undo();
    check(
      (await card.locator('[data-el=lakier-hex]').inputValue()) === '#efece6',
      'A24-03. Pierwsze Cofnij przywraca kolor źródła',
    );
    await page.close();
  }
  {
    const { page, card, show, project } = await open([{ fronty: true, polki: true, korpus: true }, { fronty: true }]);
    const select = (g) => card.locator('[data-el=lakier-grubosc][data-g=' + g + '] select');
    for (const [g, k, n] of [
      ['fronty', 'front', 22],
      ['polki', 'shelf', 16],
      ['korpus', 'board', 19],
    ]) {
      await select(g).selectOption(String(n));
      await page.waitForFunction(
        ([k, n]) => JSON.parse(localStorage.getItem('szafki:projekt')).items[0].mat[k].thickness === n,
        [k, n],
      );
      const p = await project();
      check(
        !p.items[0].mat[k].plyta && !p.items[0].mat[k].arkusz,
        'A24-04. Po zmianie odłączony tylko zmieniony materiał ' + k,
      );
      if (k !== 'board')
        check(
          p.items[0].mat.board.plyta === 'm' && p.items[0].mat.board.arkusz.w === 2400,
          'Korpus nadal używa własnego arkusza',
        );
      check(
        p.items[1].mat.board.plyta === 'm' && p.plyty[0].grubosc === 18 && p.plyty[0].cena === 380,
        'Własna płyta i druga szafka pozostają bez zmian',
      );
    }
    await page.reload();
    await show();
    const got = await Promise.all(['fronty', 'polki', 'korpus'].map((g) => select(g).inputValue()));
    check(got.join() === '22,16,19', 'A24-04. Grubości frontów, półek i korpusu po wczytaniu', got);
    check(
      (await page.locator('[data-el=lakiernia]').first().innerText()).includes('MDF lakierowany 22 mm'),
      'Lakiernia po ponownym wczytaniu zawiera front 22 mm',
    );
    await page.close();
  }
  check(!errors.length, 'Brak błędów JS', errors);
} finally {
  await b.close();
}
