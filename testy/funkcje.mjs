/* Funkcje obliczen z `szafki.jsx` wywolane wprost w node (bez przegladarki) — tam,
   gdzie scenariusz trudno ulozyc formularzem (audyt GPT 2026-10-28):
   - N92 rozkroj na wlasnym kawalku zdejmuje te formatke, ktora na nim lezy;
   - N93 podsumowanie grupy liczy tez wlasne kawalki;
   - N95 dwie wlasne plyty o tej samej nazwie — osobne grupy; stary zapis dostaje numer;
   - N94 stary kawalek (bez tozsamosci plyty) dostaje ja przy wczytaniu;
   - N90 wiersz rury w zamowieniu projektu z planem zakupu i ciecia;
   - N109 para wzmocnien pod blat w szafce narożnej (stojaca z przodu) przy nowym poziomie
     i przy powrocie do wienca;
   - N110–N139 (audyt GPT 2026-10-28): przeszkody i DXS, wiercenia, wspolne dno, prześwit,
     ramie szafki w L (zawiasy, uchwyt, wzmocnienia, polki, plecy, katownik, fronty
     skrecone), noga pod wycieciem;
   - decyzje uzytkownika 2026-10-28: krotszy wkret frontu DXS (N117), nozka przesunieta spod
     wyciecia (N122), dwa fronty w ramieniu (N132);
   - N140–N149: kolory blatow w rozkroju, scalanie przy roznym montazu frontow, wlasne blaty
     na roznych wysokosciach, rura a wzmocnienie, wspornik a NL szuflady, tip-on, blaty
     gornych ciagow w rogu, przelot bez przegrody, listwa przy roznych wysokosciach,
     zawieszka w wycieciu;
   - sprzety w ciagu bez korpusu (2026-11-05): zmywarka (front meblowy, cokol ciagu idzie dalej)
     i lodowka wolnostojaca (stoi na podlodze: cokol z przerwa, blat konczy sie przy niej). */
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const Babel = require(path.join(DIR, 'vendorpkg/node_modules/@babel/standalone'));
const ok = (l, c, e = '') => console.log((c ? '  OK   ' : '  BLAD ') + l + (e ? ' — ' + e : ''));

let src = fs.readFileSync(path.join(DIR, '..', 'szafki.jsx'), 'utf8');
src = src.replace(/^import React[^\n]*\n/, 'const React = { createElement: () => null, Fragment: "f" };\n'
  + 'const useState=()=>[null,()=>{}],useEffect=()=>{},useMemo=(f)=>f(),useCallback=(f)=>f,useRef=()=>({current:null});\n');
src = src.replace(/export default function App/, 'function App');
const nazwy = ['makSzufladyWSwietle', 'runTopPanels', 'worktopLevel', 'prostokatyBez', 'hwDefaultPrice', 'buildCutPlan', 'loadProject', 'scalOkucia', 'tozsamoscPlyty', 'defaultMaterials', 'migrateCab', 'bezWienca', 'utrzymajPodBlat', 'zWiencem', 'jestParaPodBlat',
  'computeGeo', 'projectLayout', 'projectParts', 'runBottom', 'wysokoscWienca', 'wedlugCiagu', 'cornerArmParts', 'cornerPairMsgs', 'armPlan', 'wierceniaDodatkowe', 'openingMsgs', 'armCtxOf',
  'ambiguousThickness', 'matyUzyte', 'matLabelOf', 'scalSzafki', 'cabDoGeo', 'okuciaSzafki', 'wierszBlatu', 'scalenieBlad', 'runTop', 'worktopMsgs', 'runTopZlacza', 'tierMountY', 'bladPlikuProjektu', 'otwPoza', 'ruchDoluCiagu', 'zastosujRuchDoluCiagu', 'runRail', 'kolumnaZPrzelotu', 'roznePlyty', 'kolumnaNaDwie', 'odScianyMsgs', 'odstepOdSciany',
  'runPlinth', 'runPlinthPanels', 'lodowkaWSlupku', 'zabLodUstaw', 'zabLodRozmiar', 'makSlupekBezWypelnienia', 'makSlupekJednaSzuflada', 'runCabMsgs', 'makeFromTemplate', 'runWideMsgs', 'runItems', 'biurkoUstawLaczenie',
  'szczytSciany', 'makWylicz', 'makLapaniePolek', 'makLapanieWys', 'makSzuflWys', 'makSzuflKto', 'sprzetWysokoMsgs', 'sufitSciany', 'ustawSufitSciany', 'gornyBlendaDoSufitu', 'tierMsgs', 'blendaH', 'makLapanieBlendy', 'makLapanieDol', 'makGrupaBlendy', 'blendoIle',
  'przesuwneWymiary', 'przesuwneLiczba', 'przesuwneTor', 'przesuwneOdslania', 'przesuwneOdsun', 'sufitSzafyMsgs', 'szafaMaxH', 'przesuwneKolumny', 'cokolKey', 'kolorCokolu', 'sprzetCiagu', 'przegrodyCofOf', 'wzorBezUwag', 'MAK_PALETA', 'makOdPodlogi', 'makLapaniePion', 'ustawPushSzuflady', 'ustawSystemIPush', 'polkiPozaZawiasami', 'przyciskPolekZawiasy', 'zawiasyGtv', 'MAK_SYSTEMY_SZUF', 'SZUF_PROWADNICE', 'SZUF_NOSNOSC', 'grupaSystemu', 'rodzinaSystemu', 'podstawaSystemu', 'geoZProjektu', 'ramieSzafki', 'grupaLakieru', 'zLakierem', 'lakierGrubosc', 'gruboscGrupyLakieru', 'm2Formatek', 'matLabelOf', 'jestLakier', 'LAKIER_CENA', 'przodMaskownicy', 'tozsamoscPlyty', 'offsetSzafki', 'wyrownanieCiagu', 'naprawProjekt', 'kornerTekst', 'kornerKod', 'kornerCsv', 'kornerUwagi', 'dolaczJakoPomieszczenia', 'kornerDomyslne', 'kornerInfoSzafek', 'slojeFormatki', 'slojeRegula', 'rozdzielWyjatekNazwy', 'groupPanels', 'migrateCab', 'kluczeWiersza', 'kornerOdcinki', 'kornerUwagi', 'etykietySzafek', 'opisZrodel', 'wolneRogiL', 'kopiaLDoRogu', 'bezKopiiL', 'podzielUwage', 'zaWaskaDoPliku', 'maleFormatkiMsgs', 'arkuszKatalogowy', 'arkuszWlasnej', 'matZKawalkami', 'uwagiRozkroju', 'splitMsgs', 'opisCiec', 'packSheets'];
src += '\nmodule.exports = {' + nazwy.map((n) => `${n}: typeof ${n} !== "undefined" ? ${n} : undefined`).join(',') + '};\n';
const out = Babel.transform(src, { presets: [['react', { runtime: 'classic' }]], filename: 'szafki.jsx', compact: true }).code;
const m = { exports: {} };
new Function('module', 'exports', 'window', 'localStorage', out)(m, m.exports, {}, { getItem: () => null, setItem: () => {} });
const G0 = m.exports;
/* Testy logiki wzmocnien (paski przy wycieciu, rozstaw lacznikow) spisane przy wzmocnieniach 100 mm — od 2026-11-12 domyslne
   maja 70 (`WZM_DOM`); tu para pod blat dalej 100 mm, a domyslne 70 sprawdza osobny test nizej. */
const bezWienca100 = (c, tf) => { const w = G0.bezWienca(c, tf);
  (w.levels || []).forEach((lv) => (lv.cols || []).forEach((k) => (k.rails || []).forEach((r) => { if (!r.paraPodBlat) return; if (r.orient === 'shelf') r.depth = 100; else if (r.h === 70) r.h = 100; })));
  return w; };
const G = { ...G0, bezWienca: bezWienca100 };

console.log('== N92: własny kawałek zdejmuje właściwą formatkę ==');
{
  const plan = G.buildCutPlan([
    { name: 'Drzwi nakładane', qty: 1, a: 500, b: 800, rotatable: false, matLabel: 'X', matId: 'X' },
    { name: 'Drzwi nakładane', qty: 1, a: 800, b: 500, rotatable: false, matLabel: 'X', matId: 'X' },
  ], [{ id: 'r1', matLabel: 'X', matId: 'X', w: 800, h: 500, qty: 1 }]);
  const ul = plan[0].sheets.map((s) => (s.wlasna ? 'W:' : 'K:') + s.parts.map((p) => `${p.w}×${p.h}`).join(','));
  ok('na kawałku 800 × 500, na kupnym arkuszu 500 × 800 (obie orientacje, bez obracania)', JSON.stringify(ul) === '["W:800×500","K:500×800"]', JSON.stringify(ul));
  const plan2 = G.buildCutPlan([
    { name: 'Bok', qty: 3, a: 700, b: 400, rotatable: false, matLabel: 'X', matId: 'X' },
    { name: 'Bok', qty: 2, a: 400, b: 700, rotatable: false, matLabel: 'X', matId: 'X' },
  ], [{ id: 'r1', matLabel: 'X', matId: 'X', w: 720, h: 420, qty: 2 }]);
  const wszystkie = plan2[0].sheets.flatMap((s) => s.parts.map((p) => `${p.w}×${p.h}`)).sort();
  ok('ilości > 1: 3 × 700 × 400 i 2 × 400 × 700 — razem właściwe orientacje', JSON.stringify(wszystkie) === JSON.stringify(['400×700', '400×700', '700×400', '700×400', '700×400']), JSON.stringify(wszystkie));
}

console.log('\n== N93: podsumowanie z własnymi kawałkami ==');
{
  const g = G.buildCutPlan([{ name: 'Półka', qty: 1, a: 400, b: 300, rotatable: true, matLabel: 'X', matId: 'X' }],
    [{ id: 'r1', matLabel: 'X', matId: 'X', w: 800, h: 500, qty: 1 }])[0];
  ok('0 do kupienia, 1 własny; wykorzystanie 30 %, 2 cięcia, zrzut 497 × 500', g.kupic === 0 && g.zWlasnych === 1 && Math.round(g.usedPct) === 30 && g.cuts === 2
    && g.biggestRect && g.biggestRect.w === 497 && g.biggestRect.h === 500, JSON.stringify({ k: g.kupic, w: g.zWlasnych, p: g.usedPct, c: g.cuts, z: g.biggestRect }));
  const bez = G.buildCutPlan([{ name: 'Półka', qty: 1, a: 400, b: 300, rotatable: true, matLabel: 'X', matId: 'X' }])[0];
  ok('bez kawałków — jak dotąd (1 arkusz)', bez.kupic === 1 && bez.cuts > 0);
}

console.log('\n== N95: dwie własne płyty o tej samej nazwie ==');
{
  const plan = G.buildCutPlan([
    { name: 'Bok', qty: 1, a: 800, b: 500, rotatable: true, matLabel: 'Płyta własna', matId: 'plyta:a' },
    { name: 'Bok', qty: 1, a: 800, b: 500, rotatable: true, matLabel: 'Płyta własna', matId: 'plyta:b' },
  ]);
  ok('dwie grupy, nie jeden arkusz', plan.length === 2 && plan.every((g) => g.sheets.length === 1), plan.map((g) => g.matIds.join(',')).join(' / '));
  const M = G.defaultMaterials;
  const cab = { name: 'S', W: 600, H: 720, D: 560, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1 }] }] };
  const p = G.loadProject({ name: 'P', plyty: [{ id: 'a', nazwa: 'Płyta własna', grubosc: 18 }, { id: 'b', nazwa: 'Płyta własna', grubosc: 18 }],
    items: [{ cab, mat: { ...M, board: { name: 'Płyta własna', thickness: 18, color: '#fff', plyta: 'b' } } }] });
  ok('wczytanie: druga „Płyta własna (2)”, szafka z nią ma nową nazwę i arkusz', p.plyty.map((q) => q.nazwa).join('|') === 'Płyta własna|Płyta własna (2)'
    && p.items[0].mat.board.name === 'Płyta własna (2)' && p.items[0].mat.board.arkusz && p.items[0].mat.board.arkusz.w === 2800, JSON.stringify(p.items[0].mat.board));
}

console.log('\n== N94: stary kawałek dostaje tożsamość płyty ==');
{
  const M = G.defaultMaterials;
  const cab = { name: 'S', W: 600, H: 720, D: 560, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1 }] }] };
  const board = { name: 'Płyta', thickness: 18, color: '#c19a6b', decor: 'Dąb sonoma' };
  const p = G.loadProject({ name: 'P', resztki: [{ id: 'r1', matLabel: 'Płyta Dąb sonoma', w: 800, h: 500 }], items: [{ cab, mat: { ...M, board } }] });
  ok('matId z materiału o tej etykiecie', p.resztki[0].matId === G.tozsamoscPlyty(board), JSON.stringify(p.resztki[0]));
  // etykieta z grubością („… 18”), kawałek po tożsamości dalej pasuje
  const plan = G.buildCutPlan([{ name: 'Półka', qty: 1, a: 400, b: 300, rotatable: true, matLabel: 'Płyta Dąb sonoma 18', matId: G.tozsamoscPlyty(board) },
    { name: 'Półka', qty: 1, a: 400, b: 300, rotatable: true, matLabel: 'Płyta Dąb sonoma 16', matId: G.tozsamoscPlyty({ ...board, thickness: 16 }) }], p.resztki);
  const g18 = plan.find((g) => /18$/.test(g.matLabel)), g16 = plan.find((g) => /16$/.test(g.matLabel));
  ok('grupa 18 mm z własnego kawałka, 16 mm — bez niego (kupiony arkusz)', g18.zWlasnych === 1 && g18.kupic === 0 && g16.zWlasnych === 0 && g16.kupic === 1,
    JSON.stringify(plan.map((g) => [g.matLabel, g.kupic, g.zWlasnych])));
}

console.log('\n== N90: rura na wieszaki w zamówieniu projektu ==');
{
  const r = G.scalOkucia([
    { name: 'Rura na wieszaki ⌀25', unit: 'mb', qty: 0.562, odcinek: 562, gdzie: 'A', spec: 'docięta' },
    { name: 'Rura na wieszaki ⌀25', unit: 'mb', qty: 0.9, odcinek: 900, gdzie: 'B', spec: 'docięta' },
  ]).find((h) => /^Rura/.test(h.name));
  ok('różne długości: plan zakupu i cięcia z nazwami szafek', /^kupić/.test(r.spec) && /562 \(A\)/.test(r.spec) && /900 \(B\)/.test(r.spec) && /odpad/.test(r.spec), r.spec);
}

console.log('\n== N109: para pod blat w szafce narożnej ==');
{
  const M = G.defaultMaterials;
  const kol = () => ({ kind: 'doors', doors: 1, w: null, shelfTargets: [null] });
  const naroz = G.migrateCab({ name: 'N', W: 1000, H: 720, D: 560, corner: { on: true, side: 'left', arm: 400 }, levels: [{ h: null, cols: [kol()] }] }, M);
  const z = { ...naroz, ...G.bezWienca(naroz) };
  const para = (lv) => lv.cols.flatMap((c) => (c.rails || []).filter(G.jestParaPodBlat).map((r) => `${r.orient}/${r.fromBack ? 'tył' : 'przód'}`));
  ok('bez wieńca: para — stojąca z przodu i z tyłu', JSON.stringify(para(z.levels[0])) === '["front/przód","front/tył"]', JSON.stringify(para(z.levels[0])));
  const L2 = G.utrzymajPodBlat(z, [...JSON.parse(JSON.stringify(z.levels)), { h: null, cols: [kol()] }]);
  ok('nowy poziom: obie płyty pary w najwyższym, w niższym żadnej', para(L2[0]).length === 0 && JSON.stringify(para(L2[1])) === '["front/przód","front/tył"]',
    JSON.stringify(L2.map(para)));
  const zw = G.zWiencem({ ...z, levels: L2 });
  ok('powrót do wieńca: para znika w całości', zw.levels.every((lv) => lv.cols.every((c) => !(c.rails || []).length)), JSON.stringify(zw.levels.map((lv) => lv.cols.map((c) => (c.rails || []).length))));
  // reczne wzmocnienie czolowe 100 mm z przodu — nie jest para, zostaje
  const r = { orient: 'front', pos: 'top', side: 'left', h: 100, depth: 100, atDepth: 0, fromBack: false };
  ok('ręczne czołowe 100 mm z przodu nie jest parą', !G.jestParaPodBlat(r));
}

/* ---------- audyt GPT N110–N139 ---------- */
const M0 = G.defaultMaterials;
const geo = (cab, mat = M0) => G.computeGeo(G.migrateCab(JSON.parse(JSON.stringify(cab)), mat), mat);
const uw = (g, re) => g.msgs.filter((x) => re.test(x.text));
const nogi = { plinth: { on: false }, legs: { on: false } };
const drzwi = (o = {}) => ({ kind: 'doors', doors: 1, w: null, shelfTargets: [], ...o });

console.log('\n== N110/N111: DXS przy przeszkodzie ==');
{
  const dxs = (nl, ob) => ({ name: 'T', W: 600, H: 720, D: 560, ...nogi, obstacles: [{ on: true, w: 80, d: 280, side: 'left', fromSide: 200, fromBack: 0, fullHeight: false, mask: false, ...ob }],
    levels: [{ h: null, cols: [{ kind: 'drawers', w: null, drawers: [{ h: null, nl, system: 'dxs', sideH: 80 }] }] }] });
  const m = uw(geo(dxs(300, { fromBottom: 100, h: 100 })), /NL 300 sięga elementu/);
  ok('N110: NL 300 przy przeszkodzie — od razu NL 250 z katalogu DXS (nie 270)', m.length === 1 && /NL 250/.test(m[0].text) && /\|fixnl:0:0:0:250$/.test(m[0].text), m.map((x) => x.text).join(' / '));
  ok('N111: przeszkoda 18–28 mm pod skrzynką (bok od 37) — bez kolizji', !uw(geo(dxs(550, { fromBottom: 0, h: 10 })), /NL 550 sięga/).length);
  ok('N111: kontrola — przeszkoda 118–218 mm na drodze skrzynki', uw(geo(dxs(550, { fromBottom: 100, h: 100 })), /NL 550 sięga/).length === 1);
}

console.log('\n== N112–N114: zabudowa przeszkody przy dwóch poziomach ==');
{
  const open = () => ({ kind: 'open', w: null, shelfTargets: [] });
  const dwa = (ob, gor) => ({ name: 'T', W: 600, H: 1200, D: 560, ...nogi, levels: [{ h: 591, cols: [open()] }, { h: null, cols: gor }],
    obstacles: [{ on: true, w: 80, d: 80, h: 100, side: 'left', fromSide: 320, fromBack: 0, fromBottom: 100, fullHeight: false, mask: true, maskType: 'auto', maskFront: 'over', ...ob }] });
  const g2 = geo(dwa({}, [open(), open()])), g1 = geo(dwa({}, [open()]));
  ok('N112: przegroda górnego poziomu nie jest bokiem dolnej zabudowy — U z trzema ściankami jak przy jednej kolumnie',
    g2.geoObs[0].maskChosen === 'U' && g2.geoObs[0].maskWalls.length === 3 && g1.geoObs[0].maskWalls.length === 3, `${g2.geoObs[0].maskChosen}/${g2.geoObs[0].maskWalls.length}`);
  ok('N113: płyta między poziomami to „półka nad” elementem', g1.geoObs[0].shelfAbove != null, String(g1.geoObs[0].shelfAbove));
  const g3 = geo(dwa({ fromSide: 200, fromBottom: 530, mask: false }, [open()]));
  ok('N114: element przez płytę między poziomami — uwaga z wymiarem otworu', uw(g3, /przechodzi przez płytę między poziomami 1 i 2/).length === 1 && /potrzebne w niej wycięcie 80 × 80 z tyłu, 182 mm od lewej/.test(uw(g3, /przechodzi przez płytę/)[0].text), uw(g3, /przechodzi przez płytę/).map((x) => x.text).join(' / '));
  const g4 = geo(dwa({ fromSide: 251, fromBottom: 800, mask: false }, [open(), open()]));
  ok('N114: element przez przegrodę między kolumnami — uwaga', uw(g4, /przechodzi przez przegrodę między kolumnami 1 i 2/).length === 1);
}

console.log('\n== N115/N116/N121: plan wierceń ==');
{
  const g = geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, joints: { topL: 'between', topR: 'over', botL: 'between', botR: 'over' }, levels: [{ h: null, cols: [drzwi()] }] });
  const r = (g.drillPlan.find((p) => p.panel === 'Dno') || { rows: [] }).rows.find((x) => /konfirmat — bok prawy/.test(x.kind));
  ok('N115: dno 582 z lewym końcem między bokami — prawy konfirmat 573 mm od lewego końca płyty (było 591)', g.panels.some((p) => p.a === 582) && r && r.ys[0] === 573, JSON.stringify(r));
  const wsp = (rails) => geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, levels: [{ h: null, cols: [drzwi({ hinge: 'left', fix: { side: 'left', w: 100, mode: 'overlay', support: true, supportDepth: 100 }, rails })] }] });
  const gw = wsp([{ orient: 'front', pos: 'bottom', side: 'left', h: 100, depth: 100, atDepth: 50, fromBack: false, reducesDoor: false }]);
  const s = gw.levels[0].cols[0].support;
  const zaw = (gw.drillPlan.find((p) => /Wspornik/.test(p.panel)) || { rows: [] }).rows.find((x) => x.kind === 'zawias');
  ok('N116: wspornik skrócony wzmocnieniem (118–702) — bez płyty pod nim, zawiasy w jego zakresie', s.y0 === 118 && s.pod === false && zaw && zaw.ys.every((y) => y >= 0 && y <= s.h), JSON.stringify({ s, zaw: zaw && zaw.ys }));
  const hdf = (bm) => geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, back: 'hdf', backGroove: { on: true, offset: 3, depth: 16, play: 1 }, levels: [{ h: null, cols: [drzwi({ backMode: bm })] }] });
  const frezy = (g2) => g2.drillPlan.flatMap((p) => p.rows.filter((x) => /frez pod HDF/.test(x.kind))).length;
  ok('N121: kolumna bez pleców — bez frezów pod HDF; kontrola z plecami — 4 frezy', frezy(hdf('none')) === 0 && frezy(hdf('inherit')) === 4, `${frezy(hdf('none'))} / ${frezy(hdf('inherit'))}`);
}

console.log('\n== N117/N128: DXS — wkręty frontu i wysoki tył ==');
{
  const dx = (o = {}, H = 720) => ({ name: 'T', W: 600, H, D: 560, ...nogi, shelfSameAsBoard: false, frontSameAsBoard: false,
    levels: [{ h: null, cols: [{ kind: 'drawers', w: null, drawers: [{ h: null, system: 'dxs', nl: 500, sideH: 80, ...o }] }] }] });
  const mat = (ts, tf) => ({ ...M0, shelf: { ...M0.shelf, thickness: ts }, front: { ...M0.front, thickness: tf } });
  // decyzja uzytkownika 2026-10-28: krotszy wkret dobiera sie sam, z ostrzezeniem i przyciskiem do notatki
  const g117 = geo(dx(), mat(16, 12));
  const w117 = uw(g117, /wkręty do frontu 4 × 25 zamiast 4 × 30/);
  const h117 = g117.hardware.find((h) => /do frontu szuflady/.test(h.name)) || {};
  const p117 = g117.drillPlan.flatMap((q) => q.rows.filter((r) => r.kind === 'front od środka').map((r) => r.note)).join(' ');
  ok('N117: przód 16 + front 12 — zamówienie 4 × 25, ostrzeżenie z „Dopisz do notatki”, plan z 4 × 25',
    h117.name === 'Wkręt 4 × 25 do frontu szuflady' && h117.qty === 4 && /krótszy niż zwykły 4 × 30/.test(h117.spec)
    && w117.length === 1 && w117[0].level === 'warn' && /\|notatka:/.test(w117[0].text) && /4 wkręty 4 × 25/.test(p117), `${h117.name} | ${w117.map((x) => x.text.slice(0, 90))} | ${p117}`);
  const g117b = geo(dx(), mat(8, 8));
  ok('N117: przód 8 + front 8 — za cienko nawet na 4 × 16: błąd, bez wkrętów w zamówieniu', uw(g117b, /frontu nie da się przykręcić od środka/).length === 1
    && !g117b.hardware.some((h) => /do frontu szuflady/.test(h.name)));
  ok('N117: kontrola 18 + 18 — 4 × 30, bez uwagi', !uw(geo(dx(), mat(18, 18)), /wkręt/).length
    && geo(dx(), mat(18, 18)).hardware.some((h) => h.name === 'Wkręt 4 × 30 do frontu szuflady'));
  const m = uw(geo(dx({ backHeight: 260 }, 300)), /tył 260 mm sięga/);
  ok('N128: tył 260 w korpusie 300 — błąd „wchodzi w nie” z naprawą', m.length === 1 && m[0].level === 'error' && /\|fixback:/.test(m[0].text), m.map((x) => x.text).join(' / '));
}

console.log('\n== N118/N133: wspólne dno ciągu ==');
{
  const run = { id: 'c1', name: 'Ściana', wallW: null, gap: 20, mountY: 0, H: 720, D: 500, plinth: { on: true, height: 100, mode: 'under', setback: 0 }, worktop: false, corner: null, wspolneDno: true };
  const cab = (n, o = {}) => ({ name: n, W: 600, H: 720, D: 500, plinth: run.plinth, levels: [{ h: null, cols: [drzwi()] }], ...o });
  const mk = (it = [{}, {}], co = [{}, {}]) => {
    const P = G.loadProject({ name: 'P', runs: [run], items: [0, 1].map((k) => ({ cab: cab('S' + k, co[k]), runId: 'c1', ...it[k] })) });
    const h = G.wysokoscWienca(P.items, P.runs[0]);
    P.items = P.items.map((x) => ({ ...x, cab: G.wedlugCiagu(x.cab, x.mat, P.runs[0], h) }));
    return P;
  };
  const rb = (P) => G.runBottom(P, P.runs[0]);
  ok('N118: obrzeże dna wyłączone — dalej wspólne dno 1220', JSON.stringify(rb(mk([{}, {}], [{}, { edgeOverrides: { Dno: { b1: false, b2: false } } }])).lens) === '[1220]');
  const P = mk([{}, { offset: 100 }]);
  const r = rb(P);
  const dna = G.projectParts(P).flatMap((g) => g.panels.filter((p) => /^Dno/.test(p.name)).map((p) => `${p.name} ${p.a}×${p.b}`));
  ok('N133: szafka wysunięta o 100 — bez wspólnego dna, z powodem; każda zostaje przy swoim dnie', r.brak && /wysunięte z lica/.test(r.powod) && dna.length === 2 && dna.every((d) => d === 'Dno 600×500'), `${r.powod} | ${dna.join(', ')}`);
}

console.log('\n== N120: prześwit 0 po wczytaniu ==');
{
  const P = (c) => G.loadProject({ name: 'P', runs: [{ id: 'd', name: 'D', H: 720, D: 560 }, { id: 'g', name: 'G', tier: 'gorny', wall: 'd', clearance: c, H: 720, D: 300 }],
    items: [{ cab: { name: 'S', W: 600, H: 720, D: 560, levels: [{ h: null, cols: [drzwi()] }] }, runId: 'd' }] }).runs[1].clearance;
  ok('0 zostaje 0, 300 zostaje, brak / ujemny → 500', P(0) === 0 && P(300) === 300 && P(undefined) === 500 && P(-5) === 500, [P(0), P(300), P(undefined), P(-5)].join(','));
}

console.log('\n== N122: nóżka pod pełnym wycięciem narożnika ==');
{
  const c = (cut, legs = true) => geo({ name: 'T', W: 600, H: 720, D: 560, plinth: { on: false }, legs: { on: legs, height: 100 }, cutout: { on: true, w: 100, d: 100, fullHeight: true, mask: true, ...cut },
    levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }] });
  // decyzja uzytkownika 2026-10-28: nozka sama przesuwa sie tuz za wyciecie (10 mm), tam gdzie blizej
  const m = (g) => JSON.stringify(g.legs.miejsca.map((q) => [q.x, q.odTylu]));
  const g1 = c({});
  ok('100 × 100: tylna lewa nóżka przesunięta do przodu na 110 mm od tyłu, informacja', m(g1) === '[[40,480],[40,110],[520,480],[520,40]]'
    && uw(g1, /Nóżka spod wycięcia narożnika \(lewy\) przesunięta o 70 mm do przodu — stoi 40 mm od lewego boku i 110 mm od tyłu/).length === 1, m(g1));
  const g2 = c({ w: 100, d: 300 });
  ok('100 × 300 (głębokie): przesunięta w prawo na 110 mm od lewego boku', m(g2) === '[[40,480],[110,40],[520,480],[520,40]]', m(g2));
  const g3 = c({ w: 560, d: 520 });
  ok('wycięcie prawie na całą szafkę: nie ma gdzie — ostrzeżenie, nóżki bez zmian', uw(g3, /obok wycięcia nie ma na nią miejsca/).length === 4 && !g3.legs.miejsca.some((q) => q.przesunieta));
  ok('wycięcie 30 × 30 (nóżka obok), bez nóżek — bez uwagi', !uw(c({ w: 30, d: 30 }), /nóżk/i).length && !uw(c({}, false), /nóżk/i).length);
}

console.log('\n== N123–N139: ramię szafki w L ==');
{
  const PL = { on: true, height: 100, mode: 'under', setback: 0 };
  const kol = (o = {}) => ({ kind: 'doors', doors: 1, w: null, shelfTargets: [null, null], ...o });
  const RUN = (id, name, o = {}) => ({ id, name, wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PL, worktop: true, corner: null, ...o });
  const szafka = (name, o = {}) => ({ name, W: 600, H: 720, D: 560, plinth: PL, legs: { on: true, height: 100 }, levels: [{ h: null, cols: [kol({ shelfTargets: [null] })] }], ...o });
  const Lcab = (o = {}, c = {}) => ({ name: 'L', W: 900, H: 720, D: 560, plinth: PL, legs: { on: true, height: 100 }, corner: { on: true, arm: 640, doors: 'wsporniki', ...c }, levels: [{ h: null, cols: [kol()] }], ...o });
  const proj = (L, o = {}) => G.loadProject({ name: 'P', active: 1, prices: {},
    runs: [RUN('c1', 'Ściana 1', o.run1), RUN('c2', 'Ściana 2', { corner: { of: 'c1', at: 'end', owner: 'self', clear: 0 } })],
    items: [{ cab: szafka('A1', o.a1), runId: 'c1' }, { cab: L, runId: 'c2' }, { cab: szafka('B2'), runId: 'c2', offset: o.b2off || 0 }] });
  const ramie = (P) => { const Ly = G.projectLayout(P); const n = [...Ly.info.values()].find((x) => x.arm); return { Ly, n, a: n.arm }; };
  const uwagiRogu = (P) => [...G.projectLayout(P).info.values()].flatMap((x) => G.cornerPairMsgs(x, false));
  const pod = (L) => ({ ...L, ...G.bezWienca(G.migrateCab(L, M0)) });

  let P = proj(Lcab({ H: 900, frontSameAsBoard: false }));
  P.items[1].mat = { ...P.items[1].mat, front: { ...P.items[1].mat.front, thickness: 16 } };
  let ap = G.cornerArmParts(ramie(P).a);
  ok('N123: front ramienia 18 mm sąsiada H900 — 3 zawiasy (nie 2 z 16 mm właściciela)', (ap.hardware.find((h) => h.name === 'Zawias') || {}).qty === 3);
  P = proj(Lcab({ handleName: 'Uchwyt wpuszczany', handleOut: 0 }));
  ok('N124: uchwyt ramienia zamówiony także przy wystawaniu 0', ap.hardware.some((h) => h.pk === 'Uchwyt') && G.cornerArmParts(ramie(P).a).hardware.some((h) => h.pk === 'Uchwyt'));
  const m125 = (w) => uwagiRogu(proj(pod(Lcab({ H: 900 }, { railW: { przod: w, tyl: null } })))).filter((m) => /wzmocnienie ramienia czołowe/.test(m.text));
  ok('N125: własne wzmocnienie ramienia 1000 w H900 — błąd „najwyżej 882”; 60 bez uwagi', m125(1000).length === 1 && /Najwyżej 882 mm/.test(m125(1000)[0].text) && !m125(60).length);
  const glPolki = (tb) => { const Q = proj(Lcab({ back: 'none' }), { a1: { back: 'none' } }); Q.items.forEach((x) => { x.mat = { ...x.mat, back: { ...x.mat.back, thickness: tb } }; });
    return (G.cornerArmParts(ramie(Q).a).panels.find((p) => p.name === 'Półka ramienia') || {}).b; };
  ok('N126: bez pleców półka ramienia nie zależy od grubości HDF (3 / 4 mm)', glPolki(3) === glPolki(4) && glPolki(3) > 0, `${glPolki(3)} / ${glPolki(4)}`);
  P = proj(Lcab({ edgeOverrides: { 'Front ramienia': { a1: false, a2: false, b1: false, b2: false } } }));
  ok('N130: oklejanie frontu ramienia z tabeli formatek działa', JSON.stringify(G.cornerArmParts(ramie(P).a).panels.find((p) => p.name === 'Front ramienia').edges) === '{"a1":false,"a2":false,"b1":false,"b2":false}');
  P = proj(Lcab({ levels: [{ h: null, cols: [kol({ shelfMount: 'confirmat' })] }] }));
  const r131 = ramie(P).a;
  ap = G.cornerArmParts(r131);
  const plan = G.wierceniaDodatkowe(r131).flatMap((p) => p.rows.map((x) => `${p.panel}|${x.kind}`));
  ok('N131: kolumna na konfirmatach — półka ramienia też (okucia i plan), bez kołków 4 na półkę',
    ap.hardware.some((h) => /półki ramienia do boku/.test(h.spec || '')) && !ap.hardware.some((h) => h.spec === 'półki ramienia, po cztery na półkę')
    && plan.includes('Bok ramienia|konfirmat — półka ramienia') && !plan.includes('Bok ramienia|kołek półki'), plan.join(' / '));
  // decyzja uzytkownika 2026-10-28: dwa fronty w ramieniu, w linii z frontami korpusu
  P = proj(Lcab({ H: 900, levels: [{ h: 450, cols: [kol()] }, { h: null, cols: [kol()] }] }));
  let r132 = ramie(P).a;
  ap = G.cornerArmParts(r132);
  const fr = ap.panels.filter((p) => /^Front ramienia/.test(p.name)).map((p) => `${p.name} ${p.a}×${p.b}`);
  const zaw132 = (G.wierceniaDodatkowe(r132).find((q) => q.panel === 'Bok ramienia').rows.find((r) => r.kind === 'zawias') || {}).ys;
  ok('N132: dwa poziomy — dwa fronty ramienia (dolny 472, górny 418), maskownica 894, 4 zawiasy, 2 uchwyty',
    JSON.stringify(fr) === '["Front ramienia — dolny 558×472","Front ramienia — górny 558×418"]'
    && ap.panels.filter((p) => /^Maskownica/.test(p.name)).every((p) => p.b === 894)
    && (ap.hardware.find((h) => h.name === 'Zawias') || {}).qty === 4 && (ap.hardware.find((h) => h.pk === 'Uchwyt') || {}).qty === 2
    && JSON.stringify(zaw132) === '[103,375,579,797]', `${fr.join(', ')} | ${JSON.stringify(zaw132)}`);
  ok('N132: bez błędu, z informacją o dwóch frontach', !uwagiRogu(P).some((m) => m.level === 'error' && /fronty jeden nad drugim/.test(m.text))
    && uwagiRogu(P).some((m) => m.level === 'info' && /są 2 fronty jeden nad drugim — ramię ma tyle samo/.test(m.text)));
  ap = G.cornerArmParts(ramie(proj(Lcab({ H: 900 }))).a);
  ok('N132: kontrola — jeden poziom: jeden „Front ramienia” 558 × 894, 3 zawiasy', JSON.stringify(ap.panels.filter((p) => /^Front ramienia/.test(p.name)).map((p) => `${p.name} ${p.a}×${p.b}`)) === '["Front ramienia 558×894"]'
    && (ap.hardware.find((h) => h.name === 'Zawias') || {}).qty === 3);
  P = proj(Lcab({ H: 900, plinth: { on: true, height: 100, mode: 'inbody', setback: 0 }, legs: { on: false } }));
  ok('N134: cokół w obrysie — kątownik 900 − 18 − 118 = 764 mm (nad dnem)', G.cornerArmParts(ramie(P).a).panels.filter((p) => /^Kątownik narożnika/.test(p.name)).every((p) => p.b === 764));
  const kol135 = (doors, off) => { const Q = proj(Lcab({}, { doors }), { b2off: off }); const Ly = G.projectLayout(Q).pokoje.values().next().value; return G.openingMsgs(Ly, Q).map((m) => m.text); };
  const sk = kol135('skrecone', 350);
  ok('N135: skręcone 90° — zespół na zawiasach korpusu, styk z wysuniętą B2 (jedno skrzydło, bez osobnego frontu ramienia)',
    sk.length === 1 && /^Skrzydło skręcone z frontem ramienia/.test(sk[0]) && /B2/.test(sk[0]) && !/Przełóż zawiasy/.test(sk[0]), sk.join(' / '));
  ok('N135: kontrola — bez wysunięcia brak kolizji', !kol135('skrecone', 0).length);
  P = proj(Lcab({ shelfPin: { dFront: 250, dBack: 50 } }), { run1: { D: 200 }, a1: { D: 200 } });
  const m136 = uwagiRogu(P).filter((m) => /kołki półek 250 mm/.test(m.text));
  ok('N136: płytkie ramię (półka 182) — kołki 250/50 to błąd z przyciskiem dla tej szafki', m136.length === 1 && /półce ramienia głębokości 182 mm/.test(m136[0].text) && /\|kolki:50:50:1$/.test(m136[0].text));
  const dwieKol = pod(Lcab({ W: 1000, levels: [{ h: null, cols: [kol({ w: 500 }), kol({ doors: 0 })] }] }));
  ap = G.cornerArmParts(ramie(proj(dwieKol)).a);
  ok('N137: dwie kolumny z parą pod blat — w ramieniu 2 wzmocnienia (nie 4), 8 wkrętów', ap.panels.filter((p) => /^Wzmocnienie ramienia/.test(p.name)).length === 2
    && /wzmocnienia 2×4/.test((ap.hardware.find((h) => h.name === 'Wkręt 4 × 30') || {}).spec || ''));
  ap = G.cornerArmParts(ramie(proj(Lcab({ H: 900 }))).a);
  ok('N138: plecy ramienia 1197 × 898 — 42 zszywki', ap.panels.some((p) => p.name === 'Plecy ramienia' && p.a === 1197 && p.b === 898)
    && (ap.hardware.find((h) => h.name === 'Zszywka / gwoździk do pleców') || {}).qty === 42);
  P = proj(Lcab({ levels: [{ h: null, cols: [{ kind: 'drawers', w: null, drawers: [{ h: null, system: 'dxs', nl: 400, sideH: 80 }] }] }] }));
  const Ly = G.projectLayout(P);
  const g139 = G.computeGeo(P.items[1].cab, P.items[1].mat, G.armCtxOf(Ly, 1));
  ok('N139: szuflady w kolumnie przy ramieniu — błąd montażu', g139.msgs.some((m) => m.level === 'error' && /szuflady w kolumnie przy ramieniu/.test(m.text)));
}

console.log('\n== N140–N149 ==');
{
  const M = G.defaultMaterials;
  const wt = (c) => ({ ...M.worktop, name: 'Blat roboczy', color: c });
  const mats = [{ ...M, worktop: wt('#e8e6e1') }, { ...M, worktop: wt('#2b2a28') }];
  const amb = G.ambiguousThickness(mats);
  const rows = mats.map((m) => { const lab = G.matLabelOf(m.worktop, 'worktop', amb);
    return { name: 'Blat', qty: 1, a: 1000, b: 600, matId: G.tozsamoscPlyty(m.worktop), matLabel: lab, ...G.wierszBlatu({ a: 1000, b: 600, matKey: 'worktop' }, m, lab) }; });
  const plan = G.buildCutPlan(rows);
  ok('N140: biały i czarny „Blat roboczy” — dwie etykiety, dwie grupy, dwa arkusze', rows[0].matLabel !== rows[1].matLabel && plan.length === 2 && plan.every((g) => g.sheets.length === 1),
    rows.map((r) => r.matLabel).join(' / '));
  ok('N140: kontrola — jeden kolor bez dopisku', G.matLabelOf(mats[0].worktop, 'worktop', G.ambiguousThickness([mats[0], mats[0]])) === 'Blat roboczy');
  // dwie plyty w kolorach spoza wzornika pod jedna nazwa — z kodem koloru, jedna — „kolor własny”
  const wl = (c) => ({ ...M, board: { ...M.board, name: 'Płyta', color: c, decor: '' } });
  const amb2 = G.ambiguousThickness([wl('#cc2222'), wl('#22aa22')]);
  ok('N140: dwa „kolory własne” płyty — etykiety z kodem koloru', G.matLabelOf(wl('#cc2222').board, 'board', amb2) === 'Płyta kolor #cc2222'
    && G.matLabelOf(wl('#22aa22').board, 'board', amb2) === 'Płyta kolor #22aa22');
  // nieuzywany domyslny front (#c2a880) i polka (#d0bb96) tez sa spoza wzornika — nie licza sie
  const cabD = G.migrateCab({});
  const amb1 = G.ambiguousThickness([wl('#cc2222')], [G.matyUzyte(cabD, wl('#cc2222'))]);
  ok('N140: jeden „kolor własny” — bez zmian (nieużywany front i półka się nie liczą)', G.matLabelOf(wl('#cc2222').board, 'board', amb1) === 'Płyta kolor własny', [...amb1].join(','));
  const cabF = { ...cabD, frontSameAsBoard: false };
  const amb3 = G.ambiguousThickness([wl('#cc2222')], [G.matyUzyte(cabF, wl('#cc2222'))]);
  ok('N140: front z własnej płyty w innym kolorze własnym — oba z kodem koloru', G.matLabelOf(wl('#cc2222').board, 'board', amb3) === 'Płyta kolor #cc2222'
    && G.matLabelOf(wl('#cc2222').front, 'front', amb3) === 'Płyta kolor #c2a880', [...amb3].join(','));

  const run = (o = {}) => ({ id: 'c1', name: 'Ściana', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: { on: false }, worktop: false, corner: null, ...o });
  const sz = (n, o = {}) => ({ name: n, W: 600, H: 720, D: 560, plinth: { on: false }, legs: { on: true, height: 100 }, levels: [{ h: null, cols: [drzwi({ shelfTargets: [null] })] }], ...o });
  const P2 = (a, b, r = run()) => G.loadProject({ name: 'P', runs: [r], items: [{ cab: a, runId: 'c1' }, { cab: b, runId: 'c1' }] });
  ok('N141: scalanie drzwi nakładanych z wpuszczanymi — zablokowane z powodem', /różny montaż frontów \(nakładane i wpuszczane\)/.test(G.scalenieBlad(P2(sz('A'), sz('B', { frontMode: 'inset' })), [0, 1]) || ''));
  ok('N141: kontrola — ten sam montaż scala się', G.scalenieBlad(P2(sz('A'), sz('B')), [0, 1]) === null);

  const blat = { top: { mode: 'blat', material: 'board', overFront: 30 } };
  let P = P2(sz('A', { ...blat }), sz('B', { ...blat, H: 900 }));
  const bl = G.projectParts(P).flatMap((g) => g.panels.filter((x) => /^Blat/.test(x.name)).map((x) => `${x.name} ${x.a}×${x.b}`));
  ok('N142: własne blaty H720 i H900 — dwa blaty szafek, bez „Blatu ciągu”, uwaga o wysokościach', G.runTop(P, P.runs[0]) == null && bl.length === 2 && bl.every((x) => /^Blat 600×590$/.test(x))
    && G.worktopMsgs(P, P.runs[0]).some((m) => /na różnych wysokościach \(720 i 900 mm\)/.test(m.text)), bl.join(', '));
  P = P2(sz('A', { ...blat }), sz('B', { ...blat }));
  ok('N142: kontrola — H720 i H720: jeden blat ciągu 1200', JSON.stringify((G.runTop(P, P.runs[0]) || {}).lens) === '[1200]');

  const R43 = (o) => ({ orient: 'vertical', pos: 'top', side: 'left', h: 400, depth: 100, atDepth: 230, fromBack: false, reducesDoor: false, ...o });
  const rura = (rails) => geo({ name: 'T', W: 600, H: 2000, D: 560, ...nogi, levels: [{ h: null, cols: [drzwi({ shelfTargets: [null], drazki: [0], rails })] }] });
  const m43 = uw(rura([R43()]), /przecina rurę na wieszaki/);
  ok('N143: pionowe wzmocnienie w drodze rury — błąd z „Usuń rurę”', m43.length === 1 && m43[0].level === 'error' && /\|drazek:0:0:0:0$/.test(m43[0].text));
  ok('N143: kontrola — wzmocnienie przy licu (poza rurą) i bez wzmocnień — bez uwagi', !uw(rura([R43({ atDepth: 0 })]), /przecina rurę/).length && !uw(rura([]), /przecina rurę/).length);

  const wsp = (sd, nl) => geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, levels: [{ h: null, cols: [{ kind: 'drawers', w: null,
    fix: { side: 'left', w: 100, mode: 'overlay', support: true, supportDepth: sd }, drawers: [{ h: null, system: 'dxs', nl }] }] }] });
  ok('N144: wspornik 400 przy NL 400 wybranym w szufladzie — bez błędu o NL 550', !uw(wsp(400, 400), /wspornik ma/).length);
  ok('N144: wspornik 300 przy NL 400 — błąd „daj minimum 400”', uw(wsp(300, 400), /wspornik ma 300 mm, a prowadnica NL 400/).length === 1);

  const tip = (o) => geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, handles: false, levels: [{ h: null, cols: [drzwi({ shelfTargets: [null], handles: [false], otwieranie: ['tipon'] })] }], ...o });
  ok('N145: tip-on w szafce D80 — błąd „wchodzi w plecy”', uw(tip({ D: 80, H: 300 }), /tip-on ma 89 mm długości w głąb, a do pleców jest 80 mm/).length === 1);
  ok('N145: tip-on bez dna, wieńca i półek — błąd „nie ma płyty do przykręcenia”', uw(tip({ joints: { topL: 'none', topR: 'none', botL: 'none', botR: 'none' } }), /tip-on nie ma płyty do przykręcenia/).length === 1);
  ok('N145: kontrola D560 — bez uwag o tip-on', !uw(tip({}), /tip-on/).length);
  // przyciski (retest N145): uchwyt zamiast tip-on i glebokosc o tyle, ile brakuje odbojnikowi
  const m145 = uw(tip({ D: 80, H: 300 }), /wchodzi w plecy/)[0];
  ok('N145: błąd ma przyciski „uchwyt:0:0:0” i „glebokosc:89”', !!m145 && /\|uchwyt:0:0:0\|glebokosc:89$/.test(m145.text), m145 && m145.text.split('|').slice(1).join(' | '));
  const tipU = geo({ name: 'T', W: 600, H: 300, D: 80, ...nogi, handles: false, levels: [{ h: null, cols: [drzwi({ shelfTargets: [null], handles: [true], otwieranie: [null] })] }] });
  ok('N145: po „Uchwyt zamiast tip-on” — bez błędu i bez tip-on w zamówieniu', !uw(tipU, /tip-on/).length && !G.okuciaSzafki(tipU, {}).some((h) => /SALTO|tip-on/i.test(h.name + ' ' + (h.spec || ''))));
  ok('N145: po „Głębokość szafki 89 mm” — bez błędu o plecach', !uw(tip({ D: 89, H: 300 }), /wchodzi w plecy/).length);

  const PL = { on: true, height: 100, mode: 'under', setback: 0 };
  const R = (id, o) => ({ id, name: id, wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PL, worktop: true, corner: null, ...o });
  const cabH = (n, H, D = 560) => ({ name: n, W: 600, H, D, plinth: PL, levels: [{ h: null, cols: [drzwi({ shelfTargets: [null] })] }] });
  const P46 = (h1, h2) => G.loadProject({ name: 'P', items: [{ cab: cabH('A', h1), runId: 'd1' }, { cab: cabH('B', h2), runId: 'd2' }, { cab: cabH('GA', 900, 320), runId: 'g1' }, { cab: cabH('GB', 900, 320), runId: 'g2' }],
    runs: [R('d1', { H: h1 }), R('d2', { H: h2, corner: { of: 'd1', at: 'end', owner: 'self', clear: 0 } }),
      R('g1', { tier: 'gorny', wall: 'd1', clearance: 500, H: 900, D: 320, plinth: null }), R('g2', { tier: 'gorny', wall: 'd2', clearance: 500, H: 900, D: 320, plinth: null, corner: { of: 'g1', at: 'end', owner: 'self', clear: 0 } })] });
  let q = P46(720, 900); let g2 = q.runs.find((r) => r.id === 'g2');
  ok('N146: górne ciągi nad H720 i H900 (montaż auto) — bez złączy w rogu, uwaga o 180 mm', !(G.runTopZlacza(q, g2) || []).some((z) => /w rogu/.test(z.use))
    && G.worktopMsgs(q, g2).some((m) => /różnica 180 mm/.test(m.text)));
  q = P46(720, 720); g2 = q.runs.find((r) => r.id === 'g2');
  ok('N146: kontrola — równe dolne: złącza w rogu są', (G.runTopZlacza(q, g2) || []).some((z) => /w rogu/.test(z.use)));

  const nd = (v) => geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [null, null], noDiv: v }, { kind: 'open', w: null, shelfTargets: [null, null] }] }] });
  ok('N147: przelot (noDiv) — bez wierceń w „Przegrodzie 1”, błąd o półkach w powietrzu', !nd(true).drillPlan.some((x) => /^Przegroda/.test(x.panel)) && uw(nd(true), /nie ma przegrody \(przelot\), a półki kończą się tam w powietrzu/).length === 1);
  ok('N147: kontrola — z przegrodą: wiercenia w niej, bez uwagi', nd(false).drillPlan.some((x) => x.panel === 'Przegroda 1') && !uw(nd(false), /przelot/).length);
  // przyciski (retest N147): przywroc przegrode albo jedna kolumna na cala szerokosc
  const m147 = uw(nd(true), /nie ma przegrody \(przelot\)/)[0];
  ok('N147: błąd ma przyciski „przelot:0:0:przegroda” i „przelot:0:0:jedna:564”', !!m147 && /\|przelot:0:0:przegroda\|przelot:0:0:jedna:564$/.test(m147.text), m147 && m147.text.split('|').slice(1).join(' | '));
  const jd = (cols, w) => geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, levels: [{ h: null, cols: G.kolumnaZPrzelotu(cols, 0, w) }] });
  const k147 = [drzwi({ w: null, shelfTargets: [null, null], noDiv: true, handles: [false] }), drzwi({ w: null, shelfTargets: [null, null], hinge: 'right' })];
  const g147 = jd(k147, 564);
  ok('N147: „Jedna kolumna” — jedna kolumna 564, dwoje drzwi, bez błędu o przelocie', g147.levels[0].cols.length === 1 && Math.round(g147.levels[0].cols[0].w) === 564
    && g147.doors.filter((d) => d.type === 'door').length === 2 && !uw(g147, /przelot/).length && !g147.msgs.some((x) => x.level === 'error'),
    g147.levels[0].cols.map((c) => Math.round(c.w)).join() + ' drzwi ' + g147.doors.length);
  const kp = G.kolumnaZPrzelotu(k147, 0, 564)[0];
  ok('N147: „Jedna kolumna” — uchwyty drzwi zostają (false, domyślny), bez noDiv, zawias auto', JSON.stringify(kp.handles) === '[false,true]' && kp.noDiv === undefined && kp.hinge === 'auto', JSON.stringify(kp.handles));
  const k3 = [{ kind: 'open', w: 200, shelfTargets: [null], noDiv: true }, { kind: 'open', w: null, shelfTargets: [null, null], drazki: [0] }, { kind: 'open', w: null, shelfTargets: [null] }];
  const p3 = G.kolumnaZPrzelotu(k3, 0, 380);
  ok('N147: „Jedna kolumna” przy innej kolumnie auto — szerokość z rysunku (380), półki i rura z prawej', p3.length === 2 && p3[0].w === 380 && p3[0].shelfTargets.length === 2 && JSON.stringify(p3[0].drazki) === '[0]');
  const p4 = G.kolumnaZPrzelotu([{ kind: 'open', w: 200, shelfTargets: [null], noDiv: true }, { kind: 'open', w: null }, { kind: 'open', w: 150 }], 0, 380);
  ok('N147: „Jedna kolumna”, reszta zadana — auto (weźmie dokładnie to, co obie)', p4[0].w === null);
  const gP = geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [null, null] }, { kind: 'open', w: null, shelfTargets: [null, null] }] }] });
  ok('N147: po „Przywróć przegrodę” — bez błędu o przelocie', !uw(gP, /przelot/).length);

  const wis = (n, H) => ({ name: n, W: 600, H, D: 300, plinth: { on: false }, legs: { on: false }, hangerMode: 'listwa', levels: [{ h: null, cols: [drzwi({ shelfTargets: [null] })] }] });
  const rr = (h1, h2) => G.runRail(G.loadProject({ name: 'P', runs: [run({ mountY: 1500, D: 300, plinth: null, hangerMode: 'listwa' })], items: [{ cab: wis('A', h1), runId: 'c1' }, { cab: wis('B', h2), runId: 'c1' }] }), run({ mountY: 1500, D: 300, plinth: null, hangerMode: 'listwa' }));
  ok('N148: H720 i H900 — listwa w dwóch odcinkach (zawieszki 702 i 882)', JSON.stringify(rr(720, 900).odcinki.map((o) => [o.len, o.wys])) === '[[600,702],[600,882]]');
  ok('N148: kontrola H720 i H720 — jedna listwa 1200', JSON.stringify(rr(720, 720).odcinki.map((o) => o.len)) === '[1200]');

  const zw = (li, full, cu = {}) => geo({ name: 'T', W: 600, H: 1200, D: 560, ...nogi, hangers: 'always', cutout: { on: true, w: 100, d: 100, fullHeight: full, levelIndex: li, mask: true, ...cu },
    levels: [{ h: 591, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }, { h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }] });
  const zaw = (g) => g.drillPlan.filter((p) => p.rows.some((r) => r.kind === 'zawieszka')).map((p) => p.panel);
  /* uzytkownik 2026-10-30 (retest N149): zawieszka nie moze wisiec w powietrzu — idzie na scianke
     zabudowy wyciecia, ktora dochodzi do sciany; bez zabudowy blad z przyciskiem, ktory ja wlacza */
  let g149 = zw(1, false);
  ok('N149: wycięcie w górnym poziomie z zabudową — zawieszka na ściance zabudowy, bez błędu', !uw(g149, /Zawieszka/).some((m) => m.level === 'error')
    && zaw(g149).some((p) => /^Poziom 2 — Zabudowa wycięcia \(lewy\) — ścianka boczna/.test(p)) && !zaw(g149).some((p) => /Bok lewy/.test(p)) && zaw(g149).some((p) => /Bok prawy/.test(p))
    && uw(g149, /Zawieszka przy lewym boku na ściance bocznej zabudowy wycięcia/).length === 1, zaw(g149).join(' / '));
  ok('N149: zamówienie — „jedna na ściance zabudowy przy narożniku”', G.okuciaSzafki(g149, {}).some((h) => /Zawieszka/.test(h.name) && h.qty === 2 && /jedna na ściance zabudowy przy narożniku/.test(h.spec)));
  g149 = zw(1, true);
  ok('N149: wycięcie na całą wysokość (bok skrócony, nie dochodzi do ściany) — też na ściance zabudowy', zaw(g149).some((p) => /Zabudowa wycięcia \(lewy\) — ścianka boczna/.test(p)) && !zaw(g149).some((p) => /Bok lewy/.test(p)), zaw(g149).join(' / '));
  const m149 = uw(zw(1, false, { mask: false }), /Zawieszka przy lewym boku wypada w wycięciu narożnika \(lewy, poziom 2\)/);
  ok('N149: bez zabudowy — błąd „zawisłaby w powietrzu” z przyciskiem „zabudowa:wyc:L”', m149.length === 1 && m149[0].level === 'error' && /zawisłaby w powietrzu/.test(m149[0].text) && /\|zabudowa:wyc:L$/.test(m149[0].text), m149[0] && m149[0].text);
  const k149 = uw(zw(1, false, { d: 20 }), /ścianka zabudowy ma tylko/);
  ok('N149: płytkie wycięcie (20) — błąd z „zabudowaglab:wyc:L:N”, po pogłębieniu do N bez błędu', k149.length === 1 && /\|zabudowaglab:wyc:L:\d+$/.test(k149[0].text)
    && !uw(zw(1, false, { d: Number(k149[0].text.split(':').pop()) }), /Zawieszka/).some((m) => m.level === 'error'), k149[0] && k149[0].text);
  ok('N149: kontrola — wycięcie w dolnym poziomie — zawieszki na bokach, bez uwagi', !uw(zw(0, false), /Zawieszka/).length && zaw(zw(0, false)).join() === 'Poziom 2 — Bok lewy,Poziom 2 — Bok prawy', zaw(zw(0, false)).join());
  // element w rogu (przy boku i z tylu, na cala wysokosc) — to samo co wyciecie
  const el = (mask) => geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, hangers: 'always', obstacles: [{ on: true, side: 'right', w: 120, d: 120, fromSide: 0, fromBack: 0, fullHeight: true, mask }],
    levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }] });
  const e149 = uw(el(false), /Zawieszka przy prawym boku wypada/);
  ok('N149: element w prawym rogu bez zabudowy — błąd z „zabudowa:el:0”', e149.length === 1 && /\|zabudowa:el:0$/.test(e149[0].text), e149[0] && e149[0].text);
  ok('N149: element w rogu z zabudową — zawieszka na jej ściance, bez błędu', !uw(el(true), /Zawieszka/).some((m) => m.level === 'error') && zaw(el(true)).some((p) => /^Zabudowa: Element kolizyjny — ścianka/.test(p)), zaw(el(true)).join(' / '));
}

console.log('\n== Rura: niska rura — przesunięcie półki w tym samym ostrzeżeniu (użytkownik 2026-10-29) ==');
{
  // jak Szafka 6 w projekcie uzytkownika: swiatla 250 / auto / 250, rura w srodkowym
  const rura = (st, o = {}, H = 1600) => ({ name: 'T', W: 600, H, D: 560, ...nogi, levels: [{ h: null, cols: [drzwi({ shelfTargets: st, drazki: [1], ...o })] }] });
  const akcje = (g) => (uw(g, /pod rurą tylko/)[0] || { text: '' }).text.split('|').slice(1);
  const zastosuj = (cab, a) => { const c = JSON.parse(JSON.stringify(cab)); const st = c.levels[0].cols[0].shelfTargets;
    a.split(':')[7].split(',').forEach((q) => { const [i, v] = q.split('=').map(Number); st[i] = v; }); return c; };
  const c1 = rura([250, null, 250]);
  const g1 = geo(c1), a1 = akcje(g1).filter((a) => a.startsWith('drazekpolka:'));
  const brak = 1060 - g1.levels[0].cols[0].openings[1].h;   // 1000 pod rura + 60 (os rury pod plyta, od 2026-11-15)
  ok('ostrzeżenie z „przesunąć półkę o N mm” i dwoma przyciskami (wyżej / niżej)', a1.length === 2 && a1.some((a) => /:gora:/.test(a)) && a1.some((a) => /:dol:/.test(a))
    && uw(g1, new RegExp(`Wystarczy przesunąć półkę o ${brak} mm`)).length === 1, a1.join(' / '));
  ok('po kliknięciu (obie wersje): 1000 mm pod rurą, ostrzeżenie znika, bez nowych uwag o światłach', a1.every((a) => { const g = geo(zastosuj(c1, a));
    return g.levels[0].cols[0].drazki[0].pod >= 1000 && !uw(g, /pod rurą tylko|światło|zadane światła/).length; }), a1.join(' / '));
  // wszystkie swiatla automatyczne (4) — zmiana obu jawnie, reszta bez zmian
  const c2 = rura([null, null, null, null], {}, 2400), g2 = geo(c2), a2 = akcje(g2).filter((a) => a.startsWith('drazekpolka:'));
  const h2 = g2.levels[0].cols[0].openings.map((o) => o.h);
  ok('światła automatyczne: po kliknięciu rura ma 1000 mm, nieruszane światło bez zmian', a2.length && a2.every((a) => { const g = geo(zastosuj(c2, a));
    const h = g.levels[0].cols[0].openings.map((o) => o.h); const nb = +a.split(':')[5]; const inne = [0, 1, 2, 3].filter((i) => i !== 1 && i !== nb);
    return g.levels[0].cols[0].drazki[0].pod >= 1000 && inne.every((i) => Math.abs(h[i] - h2[i]) <= 1) && !uw(g, /zadane światła/).length; }), JSON.stringify(h2) + ' ' + a2.join(' / '));
  // sasiad za niski (60 − brak < 50), granica poziomu kolumny i rura w samym swietle — bez propozycji
  const a3 = akcje(geo(rura([80, null], {}, 1100))), a4 = akcje(geo(rura([null], { drazki: [0] }, 1000)));
  ok('kontrola: sąsiad za niski i światło od dna do wieńca — ostrzeżenie bez przycisku przesunięcia', a3.length && a4.length
    && ![...a3, ...a4].some((a) => a.startsWith('drazekpolka:')), [...a3, ...a4].join(' / '));
  const a5 = akcje(geo(rura([250, null, 250], { podzial: [0, 1] })));
  ok('kontrola: półka będąca granicą poziomu kolumny się nie przesuwa', a5.length && !a5.some((a) => a.startsWith('drazekpolka:')), a5.join(' / '));
}

console.log('\n== Scalanie „dwie przegrody” (użytkownik 2026-10-29) ==');
{
  const RUN = { id: 'c1', name: 'Ściana', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: { on: false }, worktop: false, corner: null };
  const sz = (n, col, o = {}) => ({ name: n, W: 600, H: 720, D: 560, plinth: { on: false }, legs: { on: true, height: 100 }, levels: [{ h: null, cols: [col] }], ...o });
  const scal = (a, b, run = RUN, mat) => { const P = G.loadProject({ name: 'P', runs: [run], items: [{ cab: a, runId: 'c1', ...(mat ? { mat } : {}) }, { cab: b, runId: 'c1', ...(mat ? { mat } : {}) }] });
    const Q = G.scalSzafki(P, [0, 1], null, 'dwie'); const it = Q.items[Q.active]; return { Q, g: G.computeGeo(G.cabDoGeo(Q, it), it.mat) }; };
  const wk = (g) => g.drillPlan.flatMap((p) => p.rows.filter((r) => r.kind === 'wkręt łączący przegrody').map((r) => ({ panel: p.panel, ...r })));
  // A: drzwi z zawiasem przy styku i polka 200 od dolu; B: drzwi z zawiasem przy styku, bez polek
  const { g } = scal(sz('A', drzwi({ hinge: 'right', shelfTargets: [200, null] })), sz('B', drzwi({ hinge: 'left', shelfTargets: [null] })));
  ok('1200: kolumny 564 / 564, dwie przegrody obok siebie (582 i 600), fronty jak w osobnych szafkach', g.W === 1200 && g.levels[0].cols.map((c) => Math.round(c.w)).join() === '564,564'
    && g.dividers.map((d) => `${d.x}${d.para}`).join() === '582L,600P' && g.doors.map((d) => `${Math.round(d.x)}+${Math.round(d.w)}`).join() === '2+596,602+596',
    g.dividers.map((d) => `${d.x}${d.para}`).join() + ' ' + g.doors.map((d) => `${Math.round(d.x)}+${Math.round(d.w)}`).join());
  const w = wk(g);
  const opis = w.map((r) => `${r.panel} ${r.ys} ${r.note.split(';').slice(0, 2).join(';')}`).join(' / ');
  ok('4 wkręty: dolne nad kołkiem półki 200, w jej grubości (209; 70 mm od przodu i tyłu), górny przedni 20 mm nad zawiasem w jego osi (40), górny tylny 100 pod górą (50)',
    w.length === 4 && w.filter((r) => String(r.ys) === '209' && /^70 mm/.test(r.note) && /w grubości półki/.test(r.note)).length === 2
    && w.some((r) => /^40 mm od przedniej/.test(r.note) && /20 mm nad górnym zawiasem/.test(r.note))
    && w.some((r) => /^50 mm od tylnej/.test(r.note) && /100 mm pod górą/.test(r.note)), opis);
  ok('zamówienie: 4 × „Wkręt 4 × 30” (dwie przegrody na styku 1×4)', G.okuciaSzafki(g, {}).some((h) => h.name === 'Wkręt 4 × 30' && h.qty >= 4 && /dwie przegrody na styku 1×4/.test(h.spec)));
  ok('obie płyty pary osobno w planie wierceń (zawiasy każdej strony na swojej)', g.drillPlan.some((p) => p.panel === 'Przegroda 1 — lewa' && p.rows.some((r) => r.kind === 'zawias'))
    && g.drillPlan.some((p) => p.panel === 'Przegroda 1 — prawa' && p.rows.some((r) => r.kind === 'zawias')));
  // bez polek i zawiasow przy styku — 100 mm od dolu / gory, 50 od krawedzi
  const g2 = scal(sz('A', drzwi({ hinge: 'left', shelfTargets: [null] })), sz('B', drzwi({ hinge: 'right', shelfTargets: [null] }))).g;
  ok('bez półki i zawiasu przy styku: 4 wkręty 100 mm od dołu / góry, 50 mm od krawędzi', wk(g2).length === 4 && wk(g2).every((r) => /^50 mm/.test(r.note) && /100 mm/.test(r.note)), wk(g2).map((r) => r.ys + ' ' + r.note.slice(0, 40)).join(' / '));
  // plyta 16 mm — 4 × 30 wyszedlby z drugiej plyty (32 mm), wiec 4 × 25 osobna pozycja
  const M16 = JSON.parse(JSON.stringify(G.defaultMaterials)); M16.board.thickness = 16;
  const g3 = scal(sz('A', drzwi({ shelfTargets: [null] })), sz('B', drzwi({ shelfTargets: [null] })), RUN, M16).g;
  ok('płyta 16: wkręt 4 × 25 (osobna pozycja), w planie „4 × 25”', G.okuciaSzafki(g3, {}).some((h) => h.name === 'Wkręt 4 × 25' && h.qty === 4) && wk(g3).every((r) => /4 × 25/.test(r.note)),
    G.okuciaSzafki(g3, {}).filter((h) => /Wkręt/.test(h.name)).map((h) => h.name + ' ' + h.qty).join(', '));
  /* WI65-04 (decyzja użytkownika 2026-12-15): gdzie dwa wkręty wypadały w jednym miejscu — jeden wkręt; zamówienie liczy
     prawdziwą liczbę (niska z półką 1×2, niska i płytka 1×1, a przy dwóch parach różnych — „1×4 + 1×2”) */
  {
    const para = (H, D, shelf) => { const col = { kind: 'open', w: null, doors: 0, shelfTargets: shelf ? [null, null] : [null] };
      const P = G.loadProject({ name: 'P', runs: [], items: [{ cab: { name: 'S', W: 900, H, D, shelfMount: 'pins', levels: [{ h: null, cols: [{ ...col, przegrodaPodw: true }, { ...col, shelfTargets: [null] }] }] } }] });
      const it = P.items[0]; return G.computeGeo(G.cabDoGeo(P, it), it.mat); };
    const wkSpec = (g) => G.okuciaSzafki(g, {}).filter((h) => h.name === 'Wkręt 4 × 30').map((h) => h.spec).join(' / ');
    const n1 = para(300, 560, true), n2 = para(240, 140, true), n3 = para(720, 100, false);
    ok('WI65-04: niska 300 × 560 z półką — 2 wkręty, zamówienie „dwie przegrody na styku 1×2”', wk(n1).length === 2 && /dwie przegrody na styku 1×2/.test(wkSpec(n1)), wkSpec(n1));
    ok('WI65-04: niska i płytka 240 × 140 — 1 wkręt, „1×1”', wk(n2).length === 1 && /dwie przegrody na styku 1×1/.test(wkSpec(n2)), wkSpec(n2));
    ok('WI65-04: płytka 720 × 100 — 2 wkręty w jednej osi głębokości', wk(n3).length === 2 && new Set(wk(n3).map((r) => r.note.split(';')[0])).size === 1, wk(n3).map((r) => r.ys + ' ' + r.note.split(';')[0]).join(' / '));
    ok('WI65-04: bez błędu „za mało miejsca na cztery wkręty”', ![n1, n2, n3].some((g) => g.msgs.some((x) => /wkręt/.test(x.text || ''))), '');
    /* Darek 2026-12-16: „Połącz bliskie w 1” — osie bliżej niż 20 mm (`PARA_BLISKO`) — jeden wkręt w środku między nimi */
    const n4 = para(720, 110, false), n5 = para(300, 150, true), n6 = para(720, 560, true);
    ok('WI65-04: płytka 720 × 110 — przedni i tylny 10 mm od siebie: 2 wkręty, 55 mm od przedniej krawędzi (środek), „1×2”',
      wk(n4).length === 2 && wk(n4).every((r) => /^55 mm od przedniej/.test(r.note) && /10 mm od siebie, wkręt w środku/.test(r.note)) && /dwie przegrody na styku 1×2/.test(wkSpec(n4)),
      wk(n4).map((r) => r.ys + ' ' + r.note.slice(0, 90)).join(' / '));
    ok('WI65-04: niska i płytka 300 × 150 z półką — 1 wkręt, „1×1”', wk(n5).length === 1 && /dwie przegrody na styku 1×1/.test(wkSpec(n5)), wkSpec(n5));
    ok('WI65-04: zwykła 720 × 560 — dalej 4 osobne wkręty, bez łączenia', wk(n6).length === 4 && wk(n6).every((r) => !/jeden wkręt zamiast/.test(r.note)), wkSpec(n6));
  }
  /* WI65-03: trójkąty półki nie mieszczą się na przegrodzie cofniętej o 480 mm — w Uwagach BŁĄD (nie ostrzeżenie; półki tej
     strony nie da się zamocować), z przyciskiem zmiany mocowania; bez wierceń trójkątów w przegrodzie */
  {
    const col = { kind: 'doors', w: null, doors: 1, shelfTargets: [null, null] };
    const P = G.loadProject({ name: 'P', runs: [], items: [{ cab: { name: 'D', W: 900, H: 720, D: 560, shelfMount: 'trojkaty', przegrodyCof: 480, levels: [{ h: null, cols: [col, { ...col, shelfTargets: [null], hinge: 'right' }] }] } }] });
    const it = P.items[0], g = G.computeGeo(G.cabDoGeo(P, it), it.mat);
    const m = g.msgs.filter((x) => /trójkąty półki na .{1,20} mm nie mieszczą się na cofniętej przegrodzie/.test(x.text || ''));
    ok('WI65-03: przegroda cofnięta 480 — trójkąty się nie mieszczą: błąd (nie ostrzeżenie), z przyciskiem mocowania, bez wierceń w przegrodzie',
      m.length > 0 && m.every((x) => x.level === 'error' && /\|polkimont:/.test(x.text))
      && !g.drillPlan.some((p) => p.panel === 'Przegroda 1' && p.rows.some((r) => r.kind === 'trójkąt meblowy')), m.map((x) => x.level + ' ' + x.text.slice(0, 60)).join(' / '));
  }
  /* MK65-08 (decyzje użytkownika 2026-12-14/15, `DECYZJE.md`): granice klocka szuflad w świetle — 1 szuflada = 220 mm, półka 18 mm,
     `MAK_MIN` 60 mm. Nad modułem zostaje 59 mm — szuflady na całe światło bez pytania; 60 mm — pytanie „Zwiększ szuflady” /
     „Dołóż półkę”; światło niższe niż 220 — pytanie „Niższa szuflada” (od 100 mm na szufladę) / „Usuń półkę”; nic nie pasuje — komunikat.
     Uzupełnienie przeglądu paczki 48 (Claude 2026-12-16: brakowało sprawdzenia granicy 59 / 61 mm). */
  {
    const sw = (H, nast = 500, n = 1) => G.makSzufladyWSwietle({ kind: 'doors', doors: 1, shelfTargets: [H, null] },
      { openings: [{ h: H }, { h: nast }], shelves: [] }, {}, 18, 0, n, 'blum');
    const r59 = sw(297), r60 = sw(298), r61 = sw(299);
    ok('MK65-08: nad szufladą zostaje 59 mm — bez pytania, szuflada na całe światło', !!r59 && typeof r59.zmien === 'function' && !r59.pytanie, JSON.stringify(r59 && { p: r59.pytanie }));
    ok('MK65-08: zostaje 60 i 61 mm — pytanie „duzo” (zwiększ szuflady / dołóż półkę)', r60?.pytanie === 'duzo' && r60.zostaje === 60 && r61?.pytanie === 'duzo' && r61.zostaje === 61,
      JSON.stringify([r60, r61]));
    const m219 = sw(219), m99 = sw(99, 100), m100 = sw(100, 100);
    ok('MK65-08: światło 219 mm — pytanie „malo”: niższa szuflada i usunięcie półki nad światłem', m219?.pytanie === 'malo' && m219.nizsza && m219.usun === 0 && m219.nad, JSON.stringify(m219));
    ok('MK65-08: światło 100 mm (następne 100) — tylko niższa szuflada (100 mm na szufladę), bez usuwania półki', m100?.pytanie === 'malo' && m100.nizsza && m100.usun == null, JSON.stringify(m100));
    ok('MK65-08: światło 99 mm (następne 100) — nic się nie zmieści: komunikat, bez zmiany', !!m99?.blad && /Nic się tu nie zmieści/.test(m99.blad) && !m99.zmien, JSON.stringify(m99));
  }
  // przy lacznej szczelinie miedzy korpusami (luz ciagu 2 mm) — luz idzie na kolumny, przegrody dalej obok siebie
  const g4 =scal(sz('A', drzwi({ shelfTargets: [null] })), sz('B', drzwi({ shelfTargets: [null] })), { ...RUN, gap: 2 }).g;
  ok('luz ciągu 2 mm: szafka 1202, kolumny 565 / 565, bez błędów', g4.W === 1202 && g4.levels[0].cols.map((c) => Math.round(c.w)).join() === '565,565' && !g4.msgs.some((x) => x.level === 'error'),
    g4.W + ' ' + g4.levels[0].cols.map((c) => Math.round(c.w)).join());
  // osobne dna i wieńce (użytkownik 2026-11-08): dno i góra do wyboru przy scalaniu
  const scalO = (opcje, a = sz('A', drzwi({ shelfTargets: [null] })), b = sz('B', drzwi({ shelfTargets: [null] }))) => {
    const P = G.loadProject({ name: 'P', runs: [RUN], items: [{ cab: a, runId: 'c1' }, { cab: b, runId: 'c1' }] });
    const Q = G.scalSzafki(P, [0, 1], null, 'pojedyncze', opcje); const it = Q.items[Q.active]; return { cab: it.cab, g: G.computeGeo(G.cabDoGeo(Q, it), it.mat) }; };
  const o1 = scalO({ dno: 'osobne', gora: 'osobne' });
  const nazwy = o1.g.panels.filter((p) => /^(Dno|Wieniec|Przegroda)/.test(p.name)).map((p) => `${p.name} ${p.qty}×${p.a}×${p.b}`).join(', ');
  ok('scalanie: osobne dna i wieńce — same wymuszają dwie przegrody; Dno lewe / prawe 564, Wieniec lewy / prawy 564, przegrody pary na całą wysokość 720',
    o1.g.dividers.map((d) => `${d.para}${d.y0}-${d.y1}`).join() === 'L0-720,P0-720'
    && /Dno lewe 1×564×560, Dno prawe 1×564×560, Wieniec lewy 1×564×560, Wieniec prawy 1×564×560/.test(nazwy) && /Przegroda pionowa 2×720×560/.test(nazwy), nazwy);
  const plan1 = o1.g.drillPlan.filter((q) => /^Przegroda 1/.test(q.panel)).flatMap((q) => q.rows.map((r) => `${q.panel}: ${r.kind} ${r.ys}`));
  ok('… konfirmaty dna i wieńca przez przegrody pary (9 i 711 mm od dołu przegrody), bez konfirmatu przegrody w dnie / wieńcu',
    ['Przegroda 1 — lewa: konfirmat — dno 9', 'Przegroda 1 — lewa: konfirmat — wieniec 711', 'Przegroda 1 — prawa: konfirmat — dno 9', 'Przegroda 1 — prawa: konfirmat — wieniec 711'].every((x) => plan1.includes(x))
    && !o1.g.drillPlan.some((q) => /^(Dno|Wieniec)/.test(q.panel) && q.rows.some((r) => /przegroda/.test(r.kind))), plan1.join(' / '));
  const o2 = scalO({ dno: 'osobne', gora: 'wieniec' });
  ok('… osobne dna + wspólny wieniec: wieniec jeden (1164), przegrody od spodu dna do wieńca (0–702), konfirmaty przegród w wieńcu',
    o2.g.panels.some((p) => p.name === 'Wieniec' && p.a === 1164) && o2.g.dividers.every((d) => d.y0 === 0 && d.y1 === 702)
    && (o2.g.drillPlan.find((q) => q.panel === 'Wieniec') || { rows: [] }).rows.filter((r) => /konfirmat — przegroda/.test(r.kind)).length === 2,
    JSON.stringify(o2.g.dividers.map((d) => [d.y0, d.y1])));
  const o3 = scalO({ dno: 'wspolne', gora: 'blat' }), o4 = scalO({ dno: 'wspolne', gora: 'roboczy' });
  ok('… góra „blat z płyty”: blat na bokach (isBlat); „blat roboczy”: bez wieńca, para wzmocnień pod blat w obu kolumnach; jedna przegroda',
    o3.g.isBlat && o3.g.dividers.length === 1 && !o4.g.hasTop && o4.g.levels[0].cols.every((c) => (c.rails || []).length === 2),
    JSON.stringify({ blat: o3.g.isBlat, top4: o4.g.hasTop, r: o4.g.levels[0].cols.map((c) => (c.rails || []).length) }));
  const o5 = scalO({ dno: 'osobne', gora: 'roboczy' });
  ok('… osobne dna pod blatem roboczym: dno w dwóch kawałkach, wzmocnienia każdej kolumny na swojej przegrodzie (konfirmaty, bez trójkątów)',
    o5.g.panels.filter((p) => /^Dno (lewe|prawe)/.test(p.name)).length === 2 && !o5.g.msgs.some((x) => /wzmocnienia z obu stron/.test(x.text))
    && o5.g.levels[0].cols[1].rails[0].laczniki[0].moc === 'konfirmaty', o5.g.msgs.map((x) => x.text).join(' // ').slice(0, 400));
  // nóżki przy osobnych dnach (2026-11-08): „osobne po 4” albo „wspólne na łączeniu”, od 900 mm części para pośrodku
  const nozkiA = (sz('A', drzwi({ shelfTargets: [null] }))), nozkiB = sz('B', drzwi({ shelfTargets: [null] }));
  const nOs = scalO({ dno: 'osobne', gora: 'wieniec', nozki: 'osobne' }, nozkiA, nozkiB).g.legs, nWs = scalO({ dno: 'osobne', gora: 'wieniec' }, nozkiA, nozkiB).g.legs;
  ok('nóżki przy osobnych dnach: osobne — po 4 na część (40, 520, 640, 1120), wspólne — para pod łączeniem (40, 580, 1120)',
    JSON.stringify(nOs.xs) === '[40,520,640,1120]' && nOs.ile === 8 && JSON.stringify(nWs.xs) === '[40,580,1120]' && nWs.ile === 6,
    JSON.stringify([nOs.xs, nOs.ile, nWs.xs, nWs.ile]));
  const duze = (n) => ({ ...sz(n, drzwi({ shelfTargets: [null] })), W: 1000 });
  const nDuze = scalO({ dno: 'osobne', gora: 'wieniec', nozki: 'osobne' }, duze('A'), duze('B')).g.legs;
  ok('… część 1000 mm „osobne”: 3 w rzędzie na część (dodatkowa para pośrodku)', nDuze.xs.length === 6 && nDuze.ile === 12, JSON.stringify(nDuze.xs));
  const PR = G.loadProject({ name: 'P', runs: [RUN], items: [{ cab: sz('A', drzwi({ shelfTargets: [null] })), runId: 'c1' }, { cab: sz('B', drzwi({ shelfTargets: [null] })), runId: 'c1' }] });
  const QR = G.scalSzafki(PR, [0, 1], null, 'pojedyncze', { dno: 'wspolne', gora: 'roboczy' });
  ok('„blat roboczy” w ciągu bez blatu — włącza blat roboczy ciągu', QR.runs.find((r) => r.id === 'c1').worktop === true, JSON.stringify(QR.runs));
  const bledy5 = [o1, o2, o3, o4, o5].flatMap((o) => o.g.msgs.filter((x) => x.level === 'error').map((x) => x.text));
  ok('… żadnych błędów w tych wariantach', !bledy5.length, bledy5.join(' // '));
}

console.log('\n== N150–N156 (audyt GPT 2026-10-30) ==');
{
  const M = G.defaultMaterials;
  // N150: jedna wlasna resztka blatu 1000 × 1000 — nie moze isc do dwoch grup (arkusz 600 i 1200)
  const lab = G.matLabelOf(M.worktop, 'worktop', G.ambiguousThickness([M]));
  const id = G.tozsamoscPlyty(M.worktop);
  const rows = [[1000, 300], [1000, 700]].map(([a, b]) => ({ name: 'Blat', qty: 1, a, b, matId: id, matLabel: lab, ...G.wierszBlatu({ a, b, matKey: 'worktop' }, M, lab) }));
  const plan = (qty) => G.buildCutPlan(rows, [{ id: 'r1', matId: id, matLabel: lab, w: 1000, h: 1000, qty }]);
  const p1 = plan(1);
  ok('N150: jedna resztka 1000 × 1000 — tylko w jednej grupie, druga kupuje arkusz', p1.length === 2 && p1.filter((g) => g.zWlasnych).length === 1 && p1.reduce((a, g) => a + g.kupic, 0) === 1,
    p1.map((g) => `${g.arkusz.w}×${g.arkusz.h}: własne ${g.zWlasnych}, kupić ${g.kupic}`).join(' / '));
  const p2 = plan(2);
  ok('N150: dwie takie resztki — obie grupy z resztek, zakup 0', p2.every((g) => g.zWlasnych === 1 && g.kupic === 0), p2.map((g) => `${g.zWlasnych}/${g.kupic}`).join(' '));

  // N151: wysoka szafka z wlasnym blatem w ciagu z blatem roboczym — jej blat zostaje
  const run = (o = {}) => ({ id: 'c1', name: 'Ściana', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: { on: false }, worktop: true, corner: null, ...o });
  const blat = { top: { mode: 'blat', material: 'board', overFront: 30 } };
  const sz = (n, o = {}) => ({ name: n, W: 600, H: 720, D: 560, plinth: { on: false }, legs: { on: true, height: 100 }, levels: [{ h: null, cols: [drzwi({ shelfTargets: [null] })] }], ...o });
  let P = G.loadProject({ name: 'P', runs: [run()], items: [{ cab: sz('A', blat), runId: 'c1' }, { cab: sz('B', { ...blat, H: 2000 }), runId: 'c1' }] });
  const bl = (Q) => G.projectParts(Q).flatMap((g) => g.panels.filter((x) => /^Blat/.test(x.name)).map((x) => `${g.name}: ${x.name} ${x.a}×${x.b}`));
  ok('N151: blat ciągu nad A, słupek B zostaje ze swoim blatem 600 × 590', (G.runTop(P, P.runs[0]).pokryte || []).join() === '0' && bl(P).some((x) => /^B: Blat 600×590$/.test(x)) && !bl(P).some((x) => /^A: /.test(x)), bl(P).join(' / '));

  // N154: wspolne dno — ta sama nazwa i kolor, rozny dekor
  const runD = { id: 'c1', name: 'Ściana', wallW: null, gap: 20, mountY: 0, H: 720, D: 500, plinth: { on: true, height: 100, mode: 'under', setback: 0 }, worktop: false, corner: null, wspolneDno: true };
  const dek = (d) => ({ ...M, board: { ...M.board, name: 'Płyta', color: '#d8c3a0', decor: d } });
  const mk = (d1, d2) => {
    const Q = G.loadProject({ name: 'P', runs: [runD], items: [d1, d2].map((d, k) => ({ cab: { name: 'S' + k, W: 600, H: 720, D: 500, plinth: runD.plinth, levels: [{ h: null, cols: [drzwi()] }] }, runId: 'c1', mat: dek(d) })) });
    const h = G.wysokoscWienca(Q.items, Q.runs[0]);
    Q.items = Q.items.map((x) => ({ ...x, cab: G.wedlugCiagu(x.cab, x.mat, Q.runs[0], h) }));
    return Q;
  };
  const rbx = G.runBottom(mk('Oak', 'Ash'), runD);
  ok('N154: dekor Oak i Ash — bez wspólnego dna („różnych płyt”), każda szafka ze swoim dnem', rbx && rbx.brak && /różnych płyt/.test(rbx.powod)
    && G.projectParts(mk('Oak', 'Ash')).flatMap((g) => g.panels.filter((p) => /^Dno/.test(p.name))).length === 2, rbx && rbx.powod);
  ok('N154: kontrola — ten sam dekor: wspólne dno 1220', JSON.stringify((G.runBottom(mk('Oak', 'Oak'), runD) || {}).lens) === '[1220]');

  // N155: model tip-on zostaje w zbiorczej liscie
  const gT = G.computeGeo(G.migrateCab({ name: 'T', W: 600, H: 720, D: 560, plinth: { on: false }, legs: { on: true, height: 100 }, handles: false, levels: [{ h: null, cols: [drzwi({ shelfTargets: [null], handles: [false], otwieranie: ['tipon'] })] }] }, M), M);
  const tip = G.scalOkucia([...gT.hardware, ...gT.hardware]).find((h) => /tip-on/.test(h.name));
  ok('N155: zbiorcza lista — tip-on z modelem AM-SVN-DL-MG-30, 2 szt.', !!tip && /AM-SVN-DL-MG-30/.test(tip.spec) && tip.qty === 2, tip && tip.spec);

  // N156: drugie scalanie z „dwie przegrody” — podwojna przegroda z pierwszego zostaje
  const P3 = G.loadProject({ name: 'P', runs: [run({ worktop: false })], items: ['A', 'B', 'C'].map((n) => ({ cab: sz(n), runId: 'c1' })) });
  let Q = G.scalSzafki(P3, [0, 1], null, 'dwie');
  Q = G.scalSzafki(Q, [Q.active, Q.items.length - 1], null, 'dwie');
  const it = Q.items[Q.active];
  const gS = G.computeGeo(G.cabDoGeo(Q, it), it.mat);
  const prz = gS.panels.filter((p) => /^Przegroda/.test(p.name)).reduce((a, p) => a + p.qty, 0);
  ok('N156: A + B, potem + C, oba razy „dwie przegrody” — 4 przegrody, szafka 1800, kolumny 564 × 3', prz === 4 && gS.W === 1800 && gS.levels[0].cols.map((c) => Math.round(c.w)).join() === '564,564,564',
    `${prz} przegród, W ${gS.W}, ${gS.levels[0].cols.map((c) => Math.round(c.w)).join()}`);

  // N152: rozne plecy — kreator pokazuje roznice, plecy z wybranej szafki
  const P4 = G.loadProject({ name: 'P', runs: [run({ worktop: false })], items: [{ cab: sz('A', { back: 'none' }), runId: 'c1' }, { cab: sz('B', { back: 'hdf' }), runId: 'c1' }] });
  const rz = G.roznePlyty(P4, [0, 1]).find((r) => r.k === 'back');
  ok('N152: A bez pleców, B HDF — w kreatorze różnica „plecy”', !!rz && rz.plyty[0] === 'bez pleców' && rz.plyty[1] === 'HDF 3 mm', rz && rz.plyty.join(' | '));
  const plecy = (wzor) => { const R = G.scalSzafki(P4, [0, 1], wzor); const x = R.items[R.active]; return G.computeGeo(G.cabDoGeo(R, x), x.mat).panels.filter((p) => /^Plecy/.test(p.name)).map((p) => `${p.a}×${p.b}`); };
  ok('N152: „płyty jak w B” — scalona ma plecy HDF; „jak w A” — bez pleców', plecy(1).length === 1 && plecy(0).length === 0, `B: ${plecy(1).join()} / A: ${plecy(0).join()}`);
}

console.log('\n== N153: rura dłuższa niż 3 m / ugięcie od 2 m (decyzja użytkownika 2026-10-30) ==');
{
  const szafa = (W, cols) => ({ name: 'S', W, H: 2000, D: 560, plinth: { on: false }, legs: { on: true, height: 100 }, levels: [{ h: null, cols }] });
  const kol = (o = {}) => drzwi({ doors: 2, shelfTargets: [400, null], drazki: [1], ...o });
  const g31 = geo(szafa(3100, [kol()]));
  const m31 = uw(g31, /rura ma 3062 mm/);
  ok('3100: rura 3062 — błąd „dłuższa niż … 3 m” z „podzielkol:0:0:3064:18”', m31.length === 1 && m31[0].level === 'error' && /\|podzielkol:0:0:3064:18\|/.test(m31[0].text), m31[0] && m31[0].text.split('|').slice(1).join(' | '));
  const cols = G.kolumnaNaDwie(szafa(3100, [kol()]).levels[0].cols, 0, 3064, 18);
  const gP = geo(szafa(3100, cols));
  ok('po „Podziel kolumnę przegrodą”: dwie kolumny po 1523, po jednych drzwiach, rury 1521, bez uwag o długości rury', cols.length === 2 && gP.levels[0].cols.map((c) => Math.round(c.w)).join() === '1523,1523'
    && cols.every((c) => c.doors === 1) && gP.levels[0].cols.every((c) => c.drazki.length === 1 && c.drazki[0].len === 1521) && !uw(gP, /rura ma/).length,
    gP.levels[0].cols.map((c) => `${Math.round(c.w)}:${c.drazki.map((d) => d.len)}`).join(' '));
  const m21 = uw(geo(szafa(2100, [kol()])), /rura ma 2062 mm/);
  ok('2100: rura 2062 — ostrzeżenie o uginaniu z „Podziel kolumnę przegrodą”', m21.length === 1 && m21[0].level === 'warn' && /ugina się/.test(m21[0].text) && /\|podzielkol:0:0:/.test(m21[0].text));
  ok('kontrola 2000: rura 1962 — bez uwagi o długości', !uw(geo(szafa(2000, [kol()])), /rura ma/).length);
}

console.log('\n== N148 (wariant): szafka wisząca z dala od ściany (decyzja użytkownika 2026-10-30) ==');
{
  const RUN = { id: 'c1', name: 'Górne', wallW: null, gap: 0, mountY: 1500, H: 720, D: 300, plinth: null, worktop: false, corner: null, hangerMode: 'listwa' };
  const wis = (n, o = {}) => ({ name: n, W: 600, H: 720, D: 300, plinth: { on: false }, legs: { on: false }, hangerMode: 'listwa', levels: [{ h: null, cols: [drzwi({ shelfTargets: [null] })] }], ...o });
  const P = (items) => G.loadProject({ name: 'P', runs: [RUN], items: items.map(([cab, offset = 0]) => ({ cab, runId: 'c1', offset })) });
  let Q = P([[wis('A')], [wis('B'), 100]]);
  let m = G.odScianyMsgs(Q, 1);
  ok('B wysunięta o 100 — błąd „wisi 100 mm od ściany” z „dosciany:1:0” i „dystans:1:100”', m.length === 1 && m[0].level === 'error' && /wisi 100 mm od ściany \(wysunięta z lica o 100 mm\)/.test(m[0].text)
    && /\|dosciany:1:0\|dystans:1:100$/.test(m[0].text), m[0] && m[0].text);
  ok('kontrola: A przy ścianie — bez uwagi', !G.odScianyMsgs(Q, 0).length);
  Q = P([[wis('A')], [wis('B', { D: 250 })]]);
  m = G.odScianyMsgs(Q, 1);
  ok('B płytsza (250 przy 300) — błąd z „płytsza od ciągu o 50 mm” i „dosciany:1:-50”', m.length === 1 && /płytsza od ciągu o 50 mm/.test(m[0].text) && /\|dosciany:1:-50\|dystans:1:50$/.test(m[0].text), m[0] && m[0].text);
  // po „Do ściany” (wysuniecie −50) — bez bledu; po „na dystansie 50” — informacja, dystans w zamowieniu
  ok('po „Do ściany”: bez uwagi', !G.odScianyMsgs(P([[wis('A')], [wis('B', { D: 250 }), -50]]), 1).length);
  const Qd = P([[wis('A')], [wis('B', { D: 250, dystans: 50 })]]);
  m = G.odScianyMsgs(Qd, 1);
  const hwB = G.computeGeo(G.cabDoGeo(Qd, Qd.items[1]), Qd.items[1].mat).hardware;
  // dystans 50 — nie 18 / 36, wiec kantowka 50 × 60 (uzytkownik 2026-10-31)
  ok('po „Listwa na dystansie 50 mm”: informacja, w zamówieniu kantówka dystansowa 50 × 60 mm na 600', m.length === 1 && m[0].level === 'info' && /listwa montażowa na kantówce dystansowej 50 × 60 mm \(w zamówieniu\)/.test(m[0].text)
    && hwB.some((h) => h.name === 'Kantówka dystansowa' && h.wariant === '50 × 60 mm' && h.qty === 0.6), m[0] && m[0].text);
  ok('dystans 50 = odstęp 50: bez zdania o reszcie odstępu', !/zostaje|grubszy/.test(m[0].text));
  // uzytkownik 2026-11-03: kantowka do najblizszych 5 mm, a w uwadze — ile zostaje odstepu
  const m52 = G.odScianyMsgs(P([[wis('A')], [wis('B', { D: 248, dystans: 52 })]]), 1)[0] || {};
  ok('odstęp 52, kantówka 50: „zostaje 2 mm do ściany: wyrówna go regulacja wysunięcia zawieszek”', m52.level === 'info'
    && /kantówce dystansowej 50 × 60 mm/.test(m52.text) && /Odstęp 52 mm, dystans 50 mm — zostaje 2 mm do ściany: wyrówna go regulacja wysunięcia zawieszek/.test(m52.text), m52.text);
  const m20 = G.odScianyMsgs(P([[wis('A')], [wis('B', { D: 280, dystans: 20 })]]), 1)[0] || {};
  ok('odstęp 20, listwa z płyty 18: „listwie dystansowej z płyty 18 mm … zostaje 2 mm”', m20.level === 'info'
    && /listwie dystansowej z płyty 18 mm \(w formatkach: 1 warstwa/.test(m20.text) && /Odstęp 20 mm, dystans 18 mm — zostaje 2 mm/.test(m20.text), m20.text);
  ok('cena kantówki dystansowej 5 zł/m', G.hwDefaultPrice({ name: 'Kantówka dystansowa' }) === 5);
  const rr = G.runRail(Qd, Qd.runs[0]);
  ok('listwa ciągu w dwóch odcinkach (B na dystansie)', rr && rr.odcinki.length === 2 && rr.odcinki[1].dyst === 50, rr && JSON.stringify(rr.odcinki));
  ok('dystans przy szafce dosuniętej do ściany — ostrzeżenie „niepotrzebny” z „dystans:1:0”', /\|dystans:1:0$/.test((G.odScianyMsgs(P([[wis('A')], [wis('B', { dystans: 40 })]]), 1)[0] || {}).text || ''));
}

console.log('\n== N149: mocowanie ścianki zabudowy z zawieszką (decyzja użytkownika 2026-10-30) ==');
{
  const zw = (cu = {}) => geo({ name: 'T', W: 600, H: 1200, D: 560, ...nogi, hangers: 'always', cutout: { on: true, w: 100, d: 100, fullHeight: false, levelIndex: 1, mask: true, ...cu },
    levels: [{ h: 591, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }, { h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }] });
  const m0 = uw(zw(), /na ściance bocznej zabudowy wycięcia/)[0];
  ok('bez wyboru: informacja z „zawmoc:wyc:L:konfirmaty” i „zawmoc:wyc:L:trojkaty”', !!m0 && m0.level === 'info' && /2 konfirmaty przez wieniec albo 2 trójkąty/.test(m0.text)
    && /\|zawmoc:wyc:L:konfirmaty\|zawmoc:wyc:L:trojkaty$/.test(m0.text), m0 && m0.text.split('|').slice(1).join(' | '));
  const gK = zw({ zawMocowanie: 'konfirmaty' });
  const wien = gK.drillPlan.find((p) => /Wieniec$/.test(p.panel));
  const kon = G.okuciaSzafki(gK, {}).find((h) => h.name === 'Konfirmat 7 × 50');
  const kon0 = G.okuciaSzafki(zw(), {}).find((h) => h.name === 'Konfirmat 7 × 50');
  ok('„2 konfirmaty”: wiersz w planie wieńca (x 91 od wewnętrznej strony lewego boku, 33 i 67 mm od tyłu), +2 konfirmaty w zamówieniu, informacja z drugą opcją', !!wien && wien.rows.some((r) => r.kind === 'konfirmat — ścianka zabudowy' && r.ys.join() === '91' && /33 i 67 mm od tylnej/.test(r.note))
    && kon.qty === kon0.qty + 2 && /ścianka zabudowy z zawieszką do wieńca 2/.test(kon.spec)
    && /złączona z wieńcem 2 konfirmatami.*\|zawmoc:wyc:L:trojkaty$/.test(uw(gK, /na ściance bocznej zabudowy/)[0].text),
    wien && JSON.stringify(wien.rows.filter((r) => /ścianka/.test(r.kind))));
  const gT = zw({ zawMocowanie: 'trojkaty' });
  ok('„2 trójkąty”: wiersz na ściance zabudowy, 2 trójkąty w zamówieniu', gT.drillPlan.some((p) => /Zabudowa wycięcia/.test(p.panel) && p.rows.some((r) => r.kind === 'trójkąt meblowy — wieniec'))
    && G.okuciaSzafki(gT, {}).some((h) => h.name === 'Trójkąt meblarski' && h.qty === 2 && /ścianka zabudowy/.test(h.spec + ' ' + (h.use || ''))));
}

console.log('\n== N157–N169 (audyt GPT 2026-10-30, druga seria) ==');
{
  const szafa = (W, cols, o = {}) => ({ name: 'S', W, H: 2000, D: 560, plinth: { on: false }, legs: { on: true, height: 100 }, levels: [{ h: null, cols }], ...o });
  const kol = (o = {}) => drzwi({ doors: 2, shelfTargets: [400, null], drazki: [1], ...o });
  // N158: kolumna bez drzwi zostaje bez drzwi
  let cols = G.kolumnaNaDwie([kol({ doors: 0 })], 0, 2064, 18);
  ok('N158: podział kolumny bez drzwi — obie bez drzwi', cols.length === 2 && cols.every((c) => c.doors === 0), cols.map((c) => c.doors).join());
  // N159: wpisana szerokosc drzwi idzie na auto
  cols = G.kolumnaNaDwie([kol({ doorWidths: [600, null] })], 0, 2064, 18);
  let g = geo(szafa(2100, cols));
  ok('N159: drzwi 600 + auto — po podziale bez wpisanych szerokości, bez błędu „nie wypełniają pasma”', cols.every((c) => !c.doorWidths) && !uw(g, /nie wypełniają pasma/).length, uw(g, /pasma/).map((x) => x.text).join(' / '));
  // N164: fix lewy zostaje tylko w lewej kolumnie (z nim wspornik)
  cols = G.kolumnaNaDwie([kol({ fix: { side: 'left', w: 100, mode: 'overlay', support: true } })], 0, 2064, 18);
  g = geo(szafa(2100, cols));
  const fixy = g.panels.filter((p) => /stały|Element stały|Fix/i.test(p.name)).reduce((a, p) => a + p.qty, 0);
  ok('N164: fix lewy — w lewej kolumnie tak, w prawej nie; jeden element stały w formatkach', !!cols[0].fix && !cols[1].fix && fixy === 1, `${JSON.stringify(cols.map((c) => c.fix && c.fix.side))}, formatki ${fixy}`);
  // N165: para — lewe skrzydlo na lewym boku, prawe na prawym
  cols = G.kolumnaNaDwie([kol()], 0, 2064, 18);
  g = geo(szafa(2100, cols));
  ok('N165: para auto — po podziale zawiasy lewej kolumny z lewej, prawej z prawej', g.doors.map((d) => d.hingeSide).join() === 'left,right', g.doors.map((d) => d.hingeSide).join());
  cols = G.kolumnaNaDwie([kol({ doors: 1 })], 0, 2064, 18);
  ok('N165: jedne drzwi auto — lewa „auto”, prawa z prawej (jak para)', geo(szafa(2100, cols)).doors.map((d) => d.hingeSide).join() === 'left,right');
  // N153 (retest): reczna 2065 przy 2101 — 1023 + 1024, bez przekroczenia o 1 mm
  cols = G.kolumnaNaDwie([kol({ w: 2065 })], 0, 2065, 18);
  g = geo(szafa(2101, cols));
  ok('N153: kolumna 2065 (nieparzysta reszta) — 1023 i 1024, bez błędu szerokości', cols.map((c) => c.w).join() === '1023,1024' && !uw(g, /przekracza|za szerok|o 1 mm/).length, cols.map((c) => c.w).join() + ' ' + uw(g, /szerok/).map((x) => x.text).join(' / '));
  // N157: przelot — wybor wnetrza prawej
  const a = { kind: 'open', w: null, noDiv: true, shelfTargets: [300, null] }, b = { kind: 'open', w: null, shelfTargets: [200, 200, null] };
  const msg = uw(geo(szafa(600, [a, b], { H: 1200 })), /nie ma przegrody \(przelot\)/)[0];
  ok('N157: obie kolumny z półkami — dwa przyciski „wnętrze lewej (1 półka)” / „prawej (2 półki)”', !!msg && /\|przelot:0:0:jedna:\d+:L:1 półka\|przelot:0:0:jedna:\d+:P:2 półki$/.test(msg.text), msg && msg.text.split('|').slice(1).join(' | '));
  const jP = G.kolumnaZPrzelotu([a, b], 0, 564, 'P'), jL = G.kolumnaZPrzelotu([a, b], 0, 564, 'L');
  ok('N157: „prawej” — półki prawej (200, 200), „lewej” — lewej (300)', jP.length === 1 && JSON.stringify(jP[0].shelfTargets) === '[200,200,null]' && JSON.stringify(jL[0].shelfTargets) === '[300,null]');
  // N169: 198 recznie + 2 auto przy luzie 2 — tylko przycisk, ktory daje identyczne
  const trzy = (o) => geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, levels: [{ h: null, cols: [drzwi({ doors: 3, ...o })] }] });
  const m169 = uw(trzy({ doorWidths: [198, null, null] }), /drzwi różnią się/)[0];
  ok('N169: drzwi 198 + 2 auto — „wpisana ręcznie”, przycisk „rowno:0:0:4:d:1” (bez zwiększania luzu, który tylko pogłębia różnicę)', !!m169 && /szerokość 198 mm jest wpisana ręcznie/.test(m169.text)
    && /\|rowno:0:0:4:d:1$/.test(m169.text) && !/fixgap/.test(m169.text), m169 && m169.text);
  const po = trzy({ gapBetween: 4 });
  ok('N169: po kliknięciu (auto, luz 4) — 196 × 3, bez ostrzeżenia', po.levels[0].cols[0].doorWs.map(Math.round).join() === '196,196,196' && !uw(po, /różnią się/).length, po.levels[0].cols[0].doorWs.join());
  const szuf = (o) => geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, levels: [{ h: null, cols: [{ kind: 'drawers', w: null, drawers: [{ h: 'auto', front: 238 }, { h: 'auto' }, { h: 'auto' }], ...o }] }] });
  const s169 = uw(szuf(), /fronty szuflad różnią się/)[0];
  ok('N169: szuflady 238 + 2 auto — „Wszystkie fronty równo, luz 3 mm” (rowno:…:3:s:1)', !!s169 && /wysokość 238 mm jest wpisana ręcznie/.test(s169.text) && /\|rowno:0:0:3:s:1$/.test(s169.text), s169 && s169.text);
  // N166 / N167: para pod blat z miejscem w glab i regula narozna
  const plytka = geo({ name: 'T', W: 600, H: 300, D: 80, ...nogi, joints: { topL: 'none', topR: 'none' }, levels: [{ h: null, cols: [drzwi()] }] });
  const p166 = uw(plytka, /nie ma wieńca ani wzmocnienia/)[0];
  ok('N166: D80 — przycisk „parablat:0:0:62:0” (płaskie 62 mm, nie 100)', !!p166 && /\|parablat:0:0:62:0$/.test(p166.text), p166 && p166.text.split('|').slice(1).join());
  // para z przycisku (railPair z tym miejscem) — bez bledu „poza korpus”
  const zPara = geo({ name: 'T', W: 600, H: 300, D: 80, ...nogi, joints: { topL: 'none', topR: 'none' }, levels: [{ h: null, cols: [drzwi({ rails: [
    { orient: 'shelf', pos: 'top', depth: 62, atDepth: 0, fromBack: false, paraPodBlat: true, side: 'left', h: 100 },
    { orient: 'front', pos: 'top', h: 100, atDepth: 0, fromBack: true, paraPodBlat: true, side: 'left', depth: 100 }] })] }] });
  ok('N166: po kliknięciu — bez błędu „poza korpus” i bez „nie ma wieńca”', !uw(zPara, /poza korpus|nie ma wieńca ani wzmocnienia/).length, uw(zPara, /poza korpus|wieńca/).map((x) => x.text).join(' / '));
  const zly = geo({ name: 'T', W: 600, H: 300, D: 80, ...nogi, joints: { topL: 'none', topR: 'none' }, levels: [{ h: null, cols: [drzwi({ rails: [
    { orient: 'shelf', pos: 'top', depth: 100, atDepth: 0, fromBack: false, side: 'left', h: 100 }] })] }] });
  const e166 = uw(zly, /wychodzi o 20 mm poza korpus/)[0];
  ok('N166: płaskie 100 w D80 — błąd z przyciskiem „wzmgleb:0:0:0:depth:80”', !!e166 && /\|wzmgleb:0:0:0:depth:80$/.test(e166.text), e166 && e166.text);
  const rog = geo({ name: 'L', W: 1000, H: 720, D: 560, ...nogi, joints: { topL: 'none', topR: 'none' }, corner: { on: true, arm: 400, doors: 'wsporniki' }, levels: [{ h: null, cols: [drzwi()] }] });
  const p167 = uw(rog, /nie ma wieńca ani wzmocnienia/)[0];
  ok('N167: szafka narożna — przycisk z cofnięciem o front (…:18), jak „Dołóż parę wzmocnień”', !!p167 && /\|parablat:0:0:\d+:18$/.test(p167.text), p167 && p167.text.split('|').slice(1).join());
  // N145: tip-on bez plyty — uchwyt albo polka
  const tip = (o = {}) => geo({ name: 'T', W: 600, H: 300, D: 300, ...nogi, joints: { topL: 'none', topR: 'none', botL: 'none', botR: 'none' },
    levels: [{ h: null, cols: [drzwi({ handles: [false], otwieranie: ['tipon'], ...o })] }] });
  const t145 = uw(tip(), /tip-on nie ma płyty do przykręcenia/)[0];
  ok('N145: tip-on bez płyty — „uchwyt:0:0:0” i „polkatipon:0:0”', !!t145 && /\|uchwyt:0:0:0\|polkatipon:0:0$/.test(t145.text), t145 && t145.text.split('|').slice(1).join());
  ok('N145: po „Dołóż półkę” — tip-on ma płytę (bez błędu)', !uw(tip({ shelfTargets: [null, null] }), /tip-on nie ma płyty/).length);
  // N161: scianka zabudowy z zawieszka bez wienca
  const zw = (o = {}, cu = {}) => geo({ name: 'T', W: 600, H: 1200, D: 560, ...nogi, hangers: 'always', ...o, cutout: { on: true, w: 100, d: 100, fullHeight: false, levelIndex: 1, mask: true, ...cu },
    levels: [{ h: 591, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }, { h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }] });
  const bez = zw({ joints: { topL: 'none', topR: 'none' } }, { zawMocowanie: 'trojkaty' });
  const w161 = uw(bez, /na ściance bocznej zabudowy wycięcia/)[0];
  ok('N161: bez wieńca — ostrzeżenie z „Dodaj wieniec”, bez „złączona z wieńcem”, bez trójkątów w planie i zamówieniu', !!w161 && w161.level === 'warn' && /\|dodajwieniec$/.test(w161.text) && !/złączona/.test(w161.text)
    && !bez.drillPlan.some((p) => p.rows.some((r) => /trójkąt meblowy/.test(r.kind))) && !G.okuciaSzafki(bez, {}).some((h) => h.name === 'Trójkąt meblarski'), w161 && w161.text);
  // N162: wyciecie 100 × 100 w elemencie 200 × 150 (ten sam rog, cala wysokosc)
  const el = (cu = {}) => geo({ name: 'T', W: 600, H: 1200, D: 560, ...nogi, hangers: 'always', cutout: { on: true, w: 100, d: 100, fullHeight: true, mask: true, ...cu },
    obstacles: [{ on: true, w: 200, d: 150, side: 'left', fromSide: 0, fromBack: 0, fullHeight: true, mask: true }],
    levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }] });
  const g162 = el();
  const e162 = uw(g162, /leży w całości w elemencie/)[0];
  ok('N162: zabudowa wycięcia w środku elementu — błąd z „bezzabudowy:wyc:L”', !!e162 && e162.level === 'error' && /\|bezzabudowy:wyc:L$/.test(e162.text), e162 && e162.text);
  ok('N162: zawieszka na ściance zabudowy elementu, nie wycięcia', g162.zawieszki.naZabudowie.length === 1 && !/wycięcia/.test(g162.zawieszki.naZabudowie[0]), JSON.stringify(g162.zawieszki.naZabudowie));
  const g162b = el({ mask: false });
  ok('N162: po „Bez zabudowy wycięcia” — bez błędu i bez ostrzeżenia o odsłoniętym otworze', !uw(g162b, /leży w całości|Wycięcie narożnika \(.*\) nie ma zabudowy/).length);
  ok('N162: kontrola — samo wycięcie bez zabudowy dalej ostrzega', uw(geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, cutout: { on: true, w: 100, d: 100, fullHeight: true, mask: false }, levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }] }), /nie ma zabudowy — otwór/).length === 1);
  // N160 / N163: zbiorcze zamowienie
  const lista = G.scalOkucia([
    { name: 'Listwa dystansowa pod listwę montażową', use: 'szafka wisząca z dala od ściany', wariant: 'grubość 50 mm', spec: 'x', qty: 0.6, unit: 'mb' },
    { name: 'Listwa dystansowa pod listwę montażową', use: 'szafka wisząca z dala od ściany', wariant: 'grubość 100 mm', spec: 'y', qty: 0.6, unit: 'mb' }]);
  ok('N160: dystans 50 i 100 mm — dwa wiersze z grubością', lista.length === 2 && lista.every((h) => /^grubość \d+ mm — /.test(h.spec)), lista.map((h) => h.spec).join(' / '));
  const wis = () => geo({ name: 'W', W: 600, H: 720, D: 300, ...nogi, levels: [{ h: null, cols: [drzwi()] }] });
  const hw = [wis(), wis(), wis()].flatMap((x) => G.okuciaSzafki(x, {}));
  const w163 = G.scalOkucia(hw).find((h) => h.name === 'Wkręt 4 × 30');
  ok('N163: trzy wiszące bez wzmocnień — w projekcie „zawieszki, 2 na zawieszkę”, nie „wzmocnienia i kątownik”', !!w163 && /zawieszki, 2 na zawieszkę/.test(w163.spec) && !/wzmocnienia/.test(w163.spec), w163 && `${w163.qty}: ${w163.spec}`);
}

console.log('\n== N168: zaślepki konfirmatów ramienia szafki w L ==');
{
  const PL = { on: true, height: 100, mode: 'under', setback: 0 };
  const kol = (o = {}) => ({ kind: 'doors', doors: 1, w: null, shelfTargets: [null, null], ...o });
  const RUN = (id, name, o = {}) => ({ id, name, wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PL, worktop: true, corner: null, ...o });
  const szafka = (name) => ({ name, W: 600, H: 720, D: 560, plinth: PL, legs: { on: true, height: 100 }, levels: [{ h: null, cols: [kol({ shelfTargets: [null] })] }] });
  const L = { name: 'L', W: 900, H: 720, D: 560, plinth: PL, legs: { on: true, height: 100 }, corner: { on: true, arm: 640, doors: 'wsporniki' }, levels: [{ h: null, cols: [kol()] }] };
  const P = G.loadProject({ name: 'P', active: 1, prices: {},
    runs: [RUN('c1', 'Ściana 1'), RUN('c2', 'Ściana 2', { corner: { of: 'c1', at: 'end', owner: 'self', clear: 0 } })],
    items: [{ cab: szafka('A1'), runId: 'c1' }, { cab: L, runId: 'c2' }, { cab: szafka('B2'), runId: 'c2' }] });
  const n = [...G.projectLayout(P).info.values()].find((x) => x.arm);
  const hw = G.cornerArmParts(n.arm).hardware;
  const konf = hw.filter((h) => h.name === 'Konfirmat 7 × 50').reduce((a, h) => a + h.qty, 0);
  const zasl = hw.filter((h) => h.name === 'Zaślepka na konfirmat').reduce((a, h) => a + h.qty, 0);
  ok('ramię: zaślepek tyle, ile konfirmatów (jak w szafce)', konf > 0 && zasl === konf, `konfirmaty ${konf}, zaślepki ${zasl}`);
  const razem = G.scalOkucia([...G.okuciaSzafki(G.computeGeo(G.cabDoGeo(P, P.items[1]), P.items[1].mat), {}), ...hw]);
  const zR = razem.find((h) => h.name === 'Zaślepka na konfirmat'), kR = razem.find((h) => h.name === 'Konfirmat 7 × 50');
  ok('szafka + ramię: jeden wiersz zaślepek, tyle sztuk co konfirmatów', !!zR && zR.qty === kR.qty, `${zR && zR.qty} / ${kR && kR.qty}`);
}

console.log('\n== N114: element przechodzi przez płytę — przyciski (decyzja użytkownika 2026-10-30) ==');
{
  const sz = (ob = {}, o = {}) => geo({ name: 'T', W: 600, H: 1200, D: 560, ...nogi, obstacles: [{ on: true, w: 200, d: 150, side: 'left', fromSide: 0, fromBack: 0, fullHeight: true, mask: false, ...ob }],
    levels: [{ h: 591, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }, { h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }], ...o });
  const g = sz();
  const m = uw(g, /przechodzi przez płytę między poziomami/)[0];
  ok('element na całą wysokość — ostrzeżenie z „otwory:el:0”, bez przesuwania poziomu', !!m && m.level === 'warn' && /\|otwory:el:0$/.test(m.text), m && m.text.split('|').slice(1).join());
  const gO = sz({ otwory: true });
  const mO = uw(gO, /przechodzi przez płytę między poziomami/)[0];
  const pO = gO.panels.find((p) => /^Półka przelotowa — /.test(p.name));
  ok('po „Wycinam otwory”: informacja, formatka „Półka przelotowa — wycięcie 182 × 150 w lewym tylnym rogu”', !!mO && mO.level === 'info' && !!pO && pO.name === 'Półka przelotowa — wycięcie 182 × 150 w lewym tylnym rogu' && pO.qty === 1,
    `${mO && mO.level} ${pO && pO.name}`);
  // element 300 mm wysoki od 400 mm — plyta na 591: przesuniecie nad / pod
  const gP = sz({ fullHeight: false, fromBottom: 400, h: 300 });
  const mP = uw(gP, /przechodzi przez płytę między poziomami/)[0];
  ok('element 400–700 mm — przyciski „poziomh:0:700:nad:446” i „poziomh:0:382:pod:764” (poziom 2 o tyle mniejszy)', !!mP && /\|otwory:el:0\|poziomh:0:700:nad:446\|poziomh:0:382:pod:764$/.test(mP.text), mP && mP.text.split('|').slice(1).join());
  ok('po „Płyta nad element” (poziom 1: 700) — płyta nie przecina elementu', !uw(sz({ fullHeight: false, fromBottom: 400, h: 300 }, { levels: [{ h: 700, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }, { h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }] }), /przechodzi przez płytę/).length);
  // polka kolumny i przegroda
  const gk = (ob = {}) => geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, obstacles: [{ on: true, w: 100, d: 100, side: 'left', fromSide: 250, fromBack: 0, fullHeight: true, mask: false, ...ob }],
    levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [null, null] }, { kind: 'open', w: null, shelfTargets: [null, null] }] }] });
  const g1 = gk();
  ok('półka i przegroda przecięte — ostrzeżenia z „otwory:el:0”', uw(g1, /półka na .* koliduje z elementem/).every((x) => /\|otwory:el:0$/.test(x.text)) && uw(g1, /przechodzi przez przegrodę/).length === 1
    && /\|otwory:el:0$/.test(uw(g1, /przechodzi przez przegrodę/)[0].text));
  const g2 = gk({ otwory: true });
  const nazwy = g2.panels.map((p) => p.name).filter((n) => /otwór|wycięcie/.test(n));
  ok('po „Wycinam otwory”: półki „— wycięcie … w lewym / prawym tylnym rogu”, przegroda „— wycięcie … z tyłu”, bez ostrzeżeń o kolizji', nazwy.some((n) => /^Półka — wycięcie 41 × 100 w lewym tylnym rogu$/.test(n)) && nazwy.some((n) => /^Półka — wycięcie 41 × 100 w prawym tylnym rogu$/.test(n)) && nazwy.some((n) => /^Przegroda pionowa — wycięcie 100 × 684 z tyłu$/.test(n))
    && !uw(g2, /koliduje z elementem|potrzebne w niej/).length, nazwy.join(' / '));
}

console.log('\n== N170–N190 (audyt GPT 2026-10-31) ==');
{
  const dwaPoz = (obs, o = {}) => geo({ name: 'T', W: 800, H: 1200, D: 560, ...nogi, obstacles: obs,
    levels: [{ h: 591, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }, { h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }], ...o });
  const el = (o) => ({ on: true, w: 100, d: 100, side: 'left', fromSide: 0, fromBack: 0, fullHeight: true, mask: false, otwory: true, ...o });
  // N171: dwa elementy — oba otwory w nazwie
  const g171 = dwaPoz([el({}), el({ side: 'right', w: 150, d: 120 })]);
  const n171 = g171.panels.filter((p) => /^Półka przelotowa/.test(p.name)).map((p) => p.name);
  ok('N171: dwa elementy — „Półka przelotowa — wycięcie 82 × 100 w lewym tylnym rogu + wycięcie 132 × 120 w prawym tylnym rogu”',
    n171.length === 1 && n171[0] === 'Półka przelotowa — wycięcie 82 × 100 w lewym tylnym rogu + wycięcie 132 × 120 w prawym tylnym rogu', n171.join(' / '));
  // N172: informacja z tym samym wymiarem co formatka
  const m172 = uw(dwaPoz([el({})]), /przechodzi przez płytę między poziomami/)[0];
  ok('N172: informacja „wycięcie 82 × 100 w lewym tylnym rogu” — jak w nazwie formatki', !!m172 && /wycięcie 82 × 100 w lewym tylnym rogu/.test(m172.text), m172 && m172.text);
  // N173: dwie plyty z otworami po roznych stronach — dwa wiersze
  const g173 = geo({ name: 'T', W: 800, H: 1800, D: 560, ...nogi, obstacles: [el({ fullHeight: false, fromBottom: 400, h: 200 }), el({ side: 'right', fullHeight: false, fromBottom: 900, h: 200 })],
    levels: [{ h: 500, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }, { h: 500, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }, { h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }] });
  const n173 = g173.panels.filter((p) => /^Półka przelotowa/.test(p.name)).map((p) => `${p.name} ×${p.qty}`);
  ok('N173: otwór z lewej i z prawej — dwa wiersze po 1 szt.', n173.length === 2 && n173.every((x) => / ×1$/.test(x)) && n173.some((x) => /lewym/.test(x)) && n173.some((x) => /prawym/.test(x)), n173.join(' / '));
  // N174: element 0–5 mm od tylu przed polka cofnieta o plecy 18 — bez ostrzezenia
  const g174 = dwaPoz([el({ otwory: false, w: 100, d: 5, fromSide: 200 })], { back: 'board', backPos: 'inside' });
  ok('N174: element 5 mm za tylną krawędzią półki — bez ostrzeżenia o płycie', !uw(g174, /przechodzi przez płytę/).length, uw(g174, /przechodzi przez płytę/).map((x) => x.text).join(' / '));
  // N175: polka na kolkach z wycieciem w tylnym lewym rogu — tylny kolek przed wycieciem
  const g175 = geo({ name: 'T', W: 600, H: 1200, D: 560, ...nogi, obstacles: [el({ w: 200, d: 150 })],
    levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [null, null] }] }] });
  const k175 = (g175.drillPlan.find((p) => p.panel === 'Bok lewy') || { rows: [] }).rows.find((r) => r.kind === 'kołek półki');
  ok('N175: tylny kołek lewego boku przed wycięciem (560 − 150 − 30 = 380 od przodu)', !!k175 && /50 i 380 mm od przedniej krawędzi/.test(k175.note) && /przed wycięciem/.test(k175.note), k175 && k175.note);
  // N176: plyta nad element — przycisk z wysokoscia nastepnego poziomu
  const g176 = geo({ name: 'T', W: 800, H: 1800, D: 560, ...nogi, obstacles: [el({ otwory: false, fullHeight: false, fromBottom: 400, h: 300 })],
    levels: [{ h: 500, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }, { h: 500, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }, { h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }] });
  const m176 = uw(g176, /przechodzi przez płytę między poziomami 1 i 2/)[0];
  ok('N176: „poziomh:0:700:nad:300” — poziom 2 zmniejsza się o tyle, ile rośnie 1', !!m176 && /\|poziomh:0:700:nad:300/.test(m176.text), m176 && m176.text.split('|').slice(1).join());
  // N177, N179, N185, N190: przyciski
  ok('N177: luz między drzwiami 1 mm — „luzdrzwi:2”', /\|luzdrzwi:2$/.test((uw(geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, gaps: { edge: 2, between: 1, top: 3, bottom: 3, inset: 2 }, levels: [{ h: null, cols: [drzwi({ doors: 2 })] }] }), /poniżej 2 mm/)[0] || {}).text || ''));
  const m179 = uw(geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, shelfExtraSetback: 560, levels: [{ h: null, cols: [drzwi({ shelfTargets: [null, null] })] }] }), /Głębokość półki wychodzi zero/)[0];
  ok('N179: cofnięcie 560 — „polkicof:460” (półka 100) i „polkicof:0”', !!m179 && /\|polkicof:4\d\d\|polkicof:0$/.test(m179.text), m179 && m179.text.split('|').slice(1).join());
  const m185 = uw(geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, levels: [{ h: null, cols: [drzwi()] }] }, { ...M0, board: { ...M0.board, thickness: 0 } }), /musi być większa od zera/)[0];
  ok('N185: grubość korpusu 0 — jeden przycisk „grubosc:board:18”', !!m185 && /\|grubosc:board:18$/.test(m185.text), m185 && m185.text.split('|').slice(1).join());
  const m190 = uw(geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, back: 'hdf', backGroove: { on: true, depth: 18, offset: 3, play: 1 }, levels: [{ h: null, cols: [drzwi()] }] }), /^Frez 18 mm/)[0];
  ok('N190: frez 18 przy płycie 18 — „równy grubości płyty”, przycisk „frez:16”', !!m190 && /równy grubości płyty/.test(m190.text) && /\|frez:16$/.test(m190.text), m190 && m190.text);
  // N180: polka w wycieciu naroznym — wyciety rog w nazwie formatki, informacja
  const g180 = geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, cutout: { on: true, w: 100, d: 100, fullHeight: true, mask: true }, levels: [{ h: null, cols: [drzwi({ shelfTargets: [null, null] })] }] });
  const p180 = g180.panels.filter((p) => /^Półka/.test(p.name)).map((p) => p.name);
  ok('N180: półka — „wycięcie 100 × 118 w lewym tylnym rogu” w nazwie, informacja zamiast „przytnij na miejscu”', p180.some((n) => /^Półka — wycięcie \d+ × \d+ w lewym tylnym rogu$/.test(n))
    && uw(g180, /wchodzi w wycięcie narożnika — ma wycięcie/).every((x) => x.level === 'info') && !uw(g180, /przytnij ją na miejscu/).length, p180.join(' / '));
  // N183: dwa wyciecia 400 × 100 przy W600
  const m183 = uw(geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, back: 'none', cutout: { on: true, w: 400, d: 100, fullHeight: true, mask: true }, cutoutR: { on: true, w: 400, d: 100, fullHeight: true, mask: true },
    levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }] }), /nachodzą na siebie/)[0];
  ok('N183: błąd z „wycszer:L:164” i „wycszer:P:164”', !!m183 && m183.level === 'error' && /\|wycszer:L:164\|wycszer:P:164$/.test(m183.text), m183 && m183.text);
  // N184: element obok skrzynki (za fixem) — bez kolizji i bez zapetlenia
  const sz184 = (nl) => geo({ name: 'T', W: 800, H: 720, D: 560, ...nogi, back: 'none', obstacles: [el({ otwory: false, w: 100, fromSide: 20 })],
    levels: [{ h: null, cols: [{ kind: 'drawers', w: null, nl, fix: { side: 'left', w: 200, mode: 'overlay', support: true, supportDepth: 550 }, drawers: [{ h: 'auto' }] }] }] });
  ok('N184: element 20–120, skrzynka od 200 — bez „sięga elementu”, bez „głębsza NL”', !uw(sz184(550), /sięga elementu|głębsza NL/).length, uw(sz184(550), /NL/).map((x) => x.text).join(' / '));
  const sz184b = (nl) => geo({ name: 'T', W: 800, H: 720, D: 560, ...nogi, back: 'none', obstacles: [el({ otwory: false, w: 100, fromSide: 300 })],
    levels: [{ h: null, cols: [{ kind: 'drawers', w: null, nl, drawers: [{ h: 'auto' }] }] }] });
  ok('N184: element na drodze — NL 550 „sięga” z NL 450, a przy NL 450 nie ma „głębsza NL 550”', uw(sz184b(550), /NL 550 sięga elementu/).length === 1 && !uw(sz184b(450), /głębsza NL/).length);
  // N186: element bez zabudowy — przycisk
  ok('N186: element bez zabudowy — „zabuduj:el:0”', /\|zabuduj:el:0$/.test((uw(dwaPoz([el({ otwory: false })]), /nie ma zabudowy — nie jest zakryty/)[0] || {}).text || ''));
  // N188 / N189: tip-on
  const tip = (o = {}) => geo({ name: 'T', W: 600, H: 2000, D: 560, ...nogi, ...o, levels: [{ h: null, cols: [drzwi({ handles: [false], otwieranie: ['tipon'], shelfTargets: [null, null] })] }] });
  const t188 = tip({ joints: { topL: 'none', topR: 'none', botL: 'none', botR: 'none' }, shelfExtraSetback: 200 });
  const m188 = uw(t188, /tip-on nie ma płyty/)[0];
  ok('N188: półka cofnięta o 200 — „nie ma płyty” z powodem i „polkicof:0”', !!m188 && /półki są cofnięte o 200 mm/.test(m188.text) && /\|uchwyt:0:0:0\|polkicof:0$/.test(m188.text), m188 && m188.text);
  const t189 = geo({ name: 'T', W: 600, H: 720, D: 560, ...nogi, back: 'none', obstacles: [el({ otwory: false, w: 40, fromSide: 550, fromBack: 460 })],
    levels: [{ h: null, cols: [drzwi({ handles: [false], otwieranie: ['tipon'] })] }] });
  const m189 = uw(t189, /tip-on wchodzi w/)[0];
  ok('N189: odbojnik w elemencie — błąd z „uchwyt” i „hingeflip” (druga krawędź wolna)', !!m189 && m189.level === 'error' && /\|uchwyt:0:0:0\|hingeflip:0:0:right$/.test(m189.text), m189 && m189.text);
  // N170: rozne dekory o tym samym kolorze — osobne wiersze i grupy (projectCutList jest w App — sprawdzamy klucz)
  ok('N170: tożsamość płyty rozróżnia dekor', G.tozsamoscPlyty({ name: 'Płyta', color: '#d8c3a0', decor: 'Oak', thickness: 18 }) !== G.tozsamoscPlyty({ name: 'Płyta', color: '#d8c3a0', decor: 'Ash', thickness: 18 }));
}

console.log('\n== Decyzje 2026-10-31: kątownik szuflady > 600 (N178), podpora rury WP-10 (N181/N182) ==');
{
  const szuf = (W) => geo({ name: 'T', W, H: 720, D: 560, ...nogi, levels: [{ h: null, cols: [{ kind: 'drawers', w: null, drawers: [{ h: 'auto' }, { h: 'auto' }, { h: 'auto' }] }] }] });
  const g800 = szuf(800), hw800 = G.okuciaSzafki(g800, {});
  const kat = hw800.find((h) => h.name === 'Kątownik mocujący Sevroll 40343'), wk = hw800.find((h) => h.name === 'Wkręt 3,5 × 13');
  ok('N178: W800, 3 szuflady V-BOX — 3 kątowniki 40343 i 12 wkrętów 3,5 × 13, informacja zamiast ostrzeżenia', !!kat && kat.qty === 3 && !!wk && wk.qty === 12
    && uw(g800, /szersza niż 600 mm/).every((x) => x.level === 'info'), `${kat && kat.qty} / ${wk && wk.qty}`);
  ok('N178: kontrola W600 — bez kątownika', !G.okuciaSzafki(szuf(600), {}).some((h) => h.name === 'Kątownik mocujący Sevroll 40343'));
  const szafa = (o = {}) => geo({ name: 'S', W: 2100, H: 2000, D: 560, plinth: { on: false }, legs: { on: true, height: 100 },
    levels: [{ h: null, cols: [drzwi({ doors: 2, shelfTargets: [400, null], drazki: [1], ...o })] }] });
  const m = uw(szafa(), /rura ma 2062 mm/)[0];
  ok('rura 2062 — ostrzeżenie z „podpora:0:0” przed „podzielkol”', !!m && /\|podpora:0:0\|podzielkol:/.test(m.text), m && m.text.split('|').slice(1).join());
  const gP = szafa({ drazekPodpora: true });
  const hwP = G.okuciaSzafki(gP, {});
  const plan = gP.drillPlan.find((p) => p.rows.some((r) => /podpora rury WP-10/.test(r.kind)));
  ok('po „Podpora rury na środku”: informacja, w zamówieniu 1 × WP-10, w planie wierceń na płycie nad rurą', uw(gP, /podparta na środku/).length === 1 && !uw(gP, /ugina się/).length
    && (hwP.find((h) => h.name === 'Podpora rury ⌀25 GTV WP-10') || {}).qty === 1 && !!plan && plan.panel === 'Wieniec', plan && plan.panel);
  // ceny uzytkownika 2026-10-31: WP-10 i katownik po 4 zl, klocek 1 zl, wkrety bez ceny jak 4 × 30
  const c = (name, pk) => G.hwDefaultPrice({ name, pk });
  // listwa dystansowa (uzytkownik 2026-10-31): 18 / 36 z plyty (formatka 60 × W, bez okleiny, dzielona), inna — kantowka co 5 mm
  const wis = (o = {}) => geo({ name: 'W', W: 800, H: 720, D: 320, ...nogi, hangerMode: 'listwa', levels: [{ h: null, cols: [drzwi()] }], ...o });
  const ld = (g) => g.panels.filter((p) => p.name === 'Listwa dystansowa');
  const hwD = (g) => g.hardware.filter((h) => /dystans|Kantówka/i.test(h.name));
  const g18 = wis({ dystans: 18 }), g36 = wis({ dystans: 36 }), g20 = wis({ dystans: 20 }), g50 = wis({ dystans: 50 }), g52 = wis({ dystans: 52 });
  ok('dystans 18: formatka „Listwa dystansowa” 800 × 60, 1 szt., bez okleiny, dzielona; bez okucia dystansu',
    ld(g18).length === 1 && ld(g18)[0].qty === 1 && ld(g18)[0].a === 800 && ld(g18)[0].b === 60 && ld(g18)[0].dzielona
    && !Object.values(ld(g18)[0].edges).some(Boolean) && !hwD(g18).length, JSON.stringify(ld(g18)[0]));
  ok('dystans 36: 2 warstwy (2 szt.); 20 (w tolerancji 2 mm): 1 warstwa', ld(g36)[0]?.qty === 2 && ld(g20)[0]?.qty === 1 && !hwD(g36).length);
  ok('dystans 50 / 52: bez formatki, kantówka 50 × 60 mm na 0,8 mb', !ld(g50).length && !ld(g52).length
    && hwD(g50).length === 1 && hwD(g50)[0].name === 'Kantówka dystansowa' && hwD(g50)[0].wariant === '50 × 60 mm' && hwD(g50)[0].qty === 0.8
    && hwD(g52)[0]?.wariant === '50 × 60 mm', hwD(g52).map((h) => h.wariant).join());
  const gH = wis({ dystans: 18, hangerMode: 'haczyki' });
  ok('haki: klocek dystansowy pod hak, bez listwy z płyty', !ld(gH).length && hwD(gH).length === 1 && hwD(gH)[0].name === 'Klocek dystansowy pod hak');
  // rozkroj: listwa dzielona w zrzutach — bez dodatkowego arkusza, najmniej kawalkow
  const wr = (name, a, b, qty = 1, o = {}) => ({ name, a, b, qty, rotatable: true, matLabel: 'X', matId: 'X', sheet: null, ...o });
  const planR = (rows) => G.buildCutPlan(rows)[0];
  const czesci = (g) => g.sheets.flatMap((q) => q.parts.filter((p) => /^Listwa dystansowa/.test(p.name)));
  const dl = (ps) => ps.reduce((s2, p) => s2 + Math.max(p.w, p.h), 0);
  const p1 = planR([wr('Bok', 2600, 1900), wr('Listwa dystansowa', 1000, 60, 1, { dzielona: true })]);
  ok('rozkrój: listwa 1000 w zrzucie obok boku — 1 arkusz, 1 kawałek', p1.kupic === 1 && czesci(p1).length === 1 && dl(czesci(p1)) === 1000);
  const p2 = planR([wr('Bok', 2600, 1900), wr('Listwa dystansowa', 2800, 60, 1, { dzielona: true })]);
  ok('rozkrój: listwa 2800 (dłuższa niż arkusz) — 2 kawałki w zrzutach, razem 2800, 1 arkusz, każdy ≥ 60',
    p2.kupic === 1 && czesci(p2).length === 2 && Math.abs(dl(czesci(p2)) - 2800) < 1e-6 && czesci(p2).every((p) => Math.max(p.w, p.h) >= 60 && Math.min(p.w, p.h) === 60)
    && czesci(p2).every((p) => /kawałek [12]\/2$/.test(p.name)), czesci(p2).map((p) => p.name + ' ' + Math.round(p.w) + '×' + Math.round(p.h)).join(' / '));
  const p3 = planR([wr('Bok', 2761.2, 2061.2), wr('Listwa dystansowa', 800, 60, 2, { dzielona: true })]);
  ok('rozkrój: arkusz bez zrzutów — listwy całe (2 × 800) na drugim arkuszu', p3.kupic === 2 && czesci(p3).length === 2 && czesci(p3).every((p) => Math.max(p.w, p.h) === 800));
  const p4 = G.buildCutPlan([wr('Bok', 2600, 1900), wr('Listwa dystansowa', 800, 60, 1, { dzielona: true })], [{ id: 'r1', matLabel: 'X', w: 900, h: 100, qty: 1 }])[0];
  ok('rozkrój: własny kawałek 900 × 100 — listwa na nim (zrzut), kupny arkusz 1', p4.kupic === 1 && p4.zWlasnych === 1 && p4.sheets.some((q) => q.wlasna && q.parts.some((p) => p.name === 'Listwa dystansowa')));
  // dno i wieniec przy elemencie / wycieciu na cala wysokosc (uzytkownik 2026-11-04)
  const szE = (o = {}) => geo({ name: 'T', W: 600, H: 720, D: 560, plinth: { on: false }, legs: { on: true, height: 100 },
    levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [null, null] }] }], ...o });
  const elP = { on: true, w: 100, d: 100, side: 'right', fromSide: 0, fromBack: 0, fullHeight: true, mask: false };
  const nDW = (g) => g.panels.filter((p) => /^(Dno|Wieniec)/.test(p.name)).map((p) => `${p.name} ×${p.qty}`).join(' / ');
  const gE0 = szE({ obstacles: [elP] }), gE1 = szE({ obstacles: [{ ...elP, otwory: true }] });
  ok('element na całą wysokość bez otworów: dno / wieniec bez zmian, ostrzeżenie z „otwory:el:0”', nDW(gE0) === 'Dno / wieniec ×2'
    && uw(gE0, /na całą wysokość przechodzi przez dno i wieniec — potrzebne w nich: wycięcie 82 × 100 w prawym tylnym rogu\.\|otwory:el:0$/).length === 1, nDW(gE0));
  ok('… z otworami: „Dno / wieniec — wycięcie 82 × 100 w prawym tylnym rogu” ×2 i informacja', nDW(gE1) === 'Dno / wieniec — wycięcie 82 × 100 w prawym tylnym rogu ×2'
    && uw(gE1, /przechodzi przez dno i wieniec — w obu: wycięcie 82 × 100/).every((x) => x.level === 'info'), nDW(gE1));
  const gE2 = szE({ obstacles: [{ ...elP, fullHeight: false, fromBottom: 200, h: 200, otwory: true }] });
  ok('element nie na całą wysokość: dno / wieniec bez wycięcia', nDW(gE2) === 'Dno / wieniec ×2', nDW(gE2));
  const gC = szE({ cutout: { on: true, w: 100, d: 100, fullHeight: true, mask: true } });
  ok('wycięcie narożnika na całą wysokość: dno / wieniec z wycięciem 82 × 100 (bez ścianek zabudowy), półka 100 × 118', nDW(gC) === 'Dno / wieniec — wycięcie 82 × 100 w lewym tylnym rogu ×2'
    && gC.panels.some((p) => p.name === 'Półka — wycięcie 100 × 118 w lewym tylnym rogu') && uw(gC, /Wycięcie narożnika \(lewy\) na całą wysokość przechodzi przez dno i wieniec/).length === 1, nDW(gC));
  const gB = szE({ obstacles: [{ ...elP, otwory: true }], top: { mode: 'blat', material: 'board', overFront: 30 } });
  ok('z blatem na szafce: „Dno — …” i „Blat — …” osobno, gdy wymiar inny', gB.panels.some((p) => /^Dno — wycięcie/.test(p.name)) && gB.panels.some((p) => /^Blat — wycięcie/.test(p.name)),
    gB.panels.filter((p) => /^(Dno|Blat)/.test(p.name)).map((p) => p.name).join(' / '));
  // otwory na rysunkach (uzytkownik 2026-11-04): kawalki plyty wokol otworow, dane otworow w geo i formatce
  const kaw = G.prostokatyBez([0, 0, 564, 560], [[0, 0, 82, 100], [362, 0, 462, 100]]);
  const pole = kaw.reduce((a2, [a0, b0, a1, b1]) => a2 + (a1 - a0) * (b1 - b0), 0);
  ok('prostokatyBez: płyta 564 × 560 bez dwóch wycięć — kawałki bez nakładania, pole = całość − otwory',
    pole === 564 * 560 - 82 * 100 - 100 * 100 && kaw.every(([a0, b0, a1, b1]) => a1 > a0 && b1 > b0) && kaw.length <= 4, JSON.stringify(kaw));
  const gO = szE({ obstacles: [{ ...elP, fromSide: 120, otwory: true }] });
  const sh0 = gO.levels[0].cols[0].shelves[0];
  const fP = gO.panels.find((p) => /^Półka — /.test(p.name)), fD = gO.panels.find((p) => /^Dno \/ wieniec — /.test(p.name));
  ok('otwór w półce: geo (x 380–480, od tyłu 0–100) i formatka (u 362, v 0, 100 × 100); dno / wieniec tak samo',
    sh0.otwory && sh0.otwory.length === 1 && sh0.otwory[0].x0 === 380 && sh0.otwory[0].x1 === 480 && sh0.otwory[0].zb0 === 0 && sh0.otwory[0].zb1 === 100
    && fP && JSON.stringify(fP.otwory) === '[{"u":362,"v":0,"du":100,"dv":100}]' && fD && JSON.stringify(fD.otwory) === '[{"u":362,"v":0,"du":100,"dv":100}]'
    && gO.dnoOtwory.length === 1 && gO.wienOtwory.length === 1, JSON.stringify([sh0.otwory, fP && fP.otwory]));
  const plO = G.buildCutPlan([{ name: fP.name, a: fP.a, b: fP.b, qty: 1, rotatable: true, matLabel: 'X', matId: 'X', sheet: null, otwory: fP.otwory }])[0];
  ok('rozkrój: formatka na arkuszu niesie swoje otwory', plO.sheets[0].parts[0].otwory && plO.sheets[0].parts[0].otwory.length === 1);
  ok('ceny: WP-10 4 zł, kątownik 40343 4 zł, klocek pod hak 1 zł; wkręty 3,5 × 13, do frontu DXS (też krótszy), 4 × 40 — 0,08 zł jak 4 × 30',
    c('Podpora rury ⌀25 GTV WP-10') === 4 && c('Kątownik mocujący Sevroll 40343') === 4 && c('Klocek dystansowy pod hak') === 1
    && c('Wkręt 3,5 × 13') === 0.08 && c('Wkręt 4 × 25 do frontu szuflady', 'Wkręt 4 × 30 do frontu szuflady') === 0.08 && c('Wkręt 4 × 40') === 0.08 && c('Zawias') === 3,
    [c('Wkręt 3,5 × 13'), c('Wkręt 4 × 40')].join(' / '));
}

console.log('\n== Sprzęty: piekarnik i mikrofala we wnęce poziomu (użytkownik 2026-11-04) ==');
{
  const slupek = (o = {}, sp = { typ: 'piekarnik' }, h2 = 590) => ({ name: 'S', W: 600, H: 2100, D: 560, plinth: { on: true, height: 100 }, legs: { on: false },
    levels: [{ h: 720, cols: [{ kind: 'drawers', w: null, drawers: [{ h: 'auto' }, { h: 'auto' }] }] },
      { h: h2, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null, null], sprzet: sp }] },
      { h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }], ...o });
  const sp = (g) => g.levels[1].cols[0].sprzet;
  const tx = (g) => g.msgs.map((x) => `${x.level} ${x.text}`).join(' // ');
  const g0 = geo(slupek());
  const c0 = g0.levels[1].cols[0];
  ok('słupek 600, piekarnik w poziomie 590: wnęka 564 × 590 × 560, front 595 × 595 od dołu wnęki (y 756), bez uwag',
    sp(g0) && sp(g0).wneka.w === 564 && sp(g0).wneka.h === 590 && sp(g0).wneka.d === 560 && sp(g0).x1 - sp(g0).x0 === 595 && sp(g0).y0 === 756 && sp(g0).y1 === 1351
    && !g0.msgs.some((x) => /sprzęt|piekarnik/.test(x.text)), JSON.stringify(sp(g0) && { ...sp(g0), bryla: undefined }));
  ok('… we wnęce bez drzwi, półek i zawiasów: drzwi tylko na górze (1 × 740), 2 zawiasy, 3 uchwyty (2 szuflady + drzwi)',
    c0.count === 0 && !c0.shelves.length && g0.panels.filter((p) => /^Drzwi/.test(p.name)).map((p) => `${p.a}×${p.b}×${p.qty}`).join() === '740×596×1'
    && (g0.hardware.find((h) => h.name === 'Zawias') || {}).qty === 2 && (g0.hardware.find((h) => h.name === 'Uchwyt') || {}).qty === 3,
    g0.panels.map((p) => p.name).join(' / '));
  const gW = geo(slupek({ W: 640 }));
  ok('szafka 640: ostrzeżenie „wnęka … 604 mm szerokości — 560–568” z przyciskiem szafki 600 (wnęka 564)',
    /warn Poziom 2, kolumna 1: wnęka na piekarnik ma 604 mm szerokości — piekarnik potrzebuje 560–568 mm[^/]*\|sprzetw:1:0:564:600/.test(tx(gW)), tx(gW));
  const gW2 = geo(slupek({ W: 520 }));
  ok('szafka 520: błąd (wnęka 484 < 560) z tym samym przyciskiem', gW2.msgs.some((x) => x.level === 'error' && /wnęka na piekarnik ma 484 mm szerokości.*\|sprzetw:1:0:564:600$/.test(x.text)), tx(gW2));
  const gK = geo({ ...slupek(), W: 1200, levels: [{ h: 720, cols: [{ kind: 'drawers', w: null, drawers: [{ h: 'auto' }] }] },
    { h: 590, cols: [{ kind: 'doors', doors: 0, w: 640, shelfTargets: [null], sprzet: { typ: 'piekarnik' } }, { kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] },
    { h: null, cols: [{ kind: 'doors', doors: 2, w: null }] }] });
  ok('dwie kolumny, wnęka 640: przycisk tylko na kolumnę (bez szerokości szafki)', gK.msgs.some((x) => /wnęka na piekarnik ma 640 mm szerokości.*\|sprzetw:1:0:564:$/.test(x.text)), tx(gK));
  const gH = geo(slupek({}, { typ: 'piekarnik' }, 500));
  const mH = gH.msgs.filter((x) => /piekarnik/.test(x.text));
  ok('wnęka 500 wys.: jeden błąd „co najmniej 585 mm (586 … front nad nim)” z przyciskiem poziomu 586', mH.length === 1 && mH[0].level === 'error'
    && /wnęka na piekarnik ma 500 mm wysokości — potrzeba co najmniej 585 mm \(586 mm, żeby front sprzętu nie wchodził na front nad nim\)\.\|sprzeth:1:586:$/.test(mH[0].text), tx(gH));
  const gD = geo(slupek({ D: 450 }));
  ok('szafka 450 głęb.: błąd „450 mm głębokości — co najmniej 550” z przyciskiem głębokości 550', gD.msgs.some((x) => x.level === 'error' && /450 mm głębokości \(do pleców\) — potrzeba co najmniej 550 mm\.\|glebokosc:550$/.test(x.text)), tx(gD));
  const gM = geo(slupek({}, { typ: 'mikrofala' }));
  ok('mikrofala w poziomie 590: front 594 × 382, ostrzeżenie o 208 mm otwartej wnęki z „obniż poziom do 373”',
    sp(gM).x1 - sp(gM).x0 === 594 && sp(gM).y1 - sp(gM).y0 === 382
    && gM.msgs.some((x) => x.level === 'warn' && /zostaje 208 mm otwartej wnęki — obniż poziom do 373 mm.*\|sprzeth:1:373:$/.test(x.text)), tx(gM));
  const gM2 = geo(slupek({}, { typ: 'mikrofala' }, 373));
  ok('… poziom 373: bez uwag o sprzęcie', !gM2.msgs.some((x) => /sprzęt|mikrofala/.test(x.text)), tx(gM2));
  const gM3 = geo(slupek({}, { typ: 'mikrofala' }, 362));
  ok('… poziom 362 (minimum wnęki): front 382 wchodzi 9 mm na drzwi nad nim — błąd z przyciskiem 373', gM3.msgs.some((x) => x.level === 'error'
    && /front sprzętu \(mikrofala, 594 × 382 mm\) zachodzi o 9 mm na drzwi nad nim — podnieś płytę nad wnęką \(wnęka 373 mm\)\.\|sprzeth:1:373:$/.test(x.text)), tx(gM3));
  const gP = geo(slupek({}, { typ: 'piekarnik', frontH: 600, hMin: 590 }, 590));
  ok('własne wymiary z karty (front 600, wnęka od 590): front 600 kryje połowę płyty nad wnęką — bez uwag', sp(gP).y1 - sp(gP).y0 === 600
    && !gP.msgs.some((x) => /piekarnik/.test(x.text)), tx(gP));
  const gP2 = geo(slupek({}, { typ: 'piekarnik', frontH: 610, hMin: 590 }, 590));
  ok('… front 610: zachodzi 9 mm na drzwi nad nim — przycisk wnęki 601', gP2.msgs.some((x) => x.level === 'error' && /front sprzętu \(piekarnik, 595 × 610 mm\) zachodzi o 9 mm.*\|sprzeth:1:601:$/.test(x.text)), tx(gP2));
  const gO = geo({ name: 'R', W: 1218, H: 720, D: 560, plinth: { on: true, height: 100 }, legs: { on: false },
    levels: [{ h: null, cols: [{ w: 600, kind: 'doors', doors: 1 }, { w: null, kind: 'doors', doors: 0, sprzet: { typ: 'piekarnik' } }] }] });
  ok('piekarnik w kolumnie za przegrodą 18 mm: front 595 wchodzi 4 mm na drzwi obok (623 mm) — błąd z radą „w osobnej szafce”',
    gO.msgs.some((x) => x.level === 'error' && /front sprzętu \(piekarnik, 595 × 595 mm\) zachodzi o 4 mm na drzwi obok — postaw piekarnik w osobnej szafce — w szafce z kolumnami front sprzętu kryje prawie całą przegrodę/.test(x.text)), tx(gO));
  // otwieranie: drzwi sprzetu w zaslonietej czesci slepego rogu
  const PLs = { on: true, height: 100, mode: 'under', setback: 0 };
  const RUNs = (id, name, o = {}) => ({ id, name, wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PLs, worktop: false, corner: null, ...o });
  const CABs = (name, W, runId, cols) => ({ cab: { name, W, H: 720, D: 560, plinth: PLs, levels: [{ h: null, cols }] }, runId, offset: 0 });
  const rog = (typ, przyRogu) => {
    const kol = [{ w: 600, kind: 'doors', doors: 0, sprzet: { typ } }, { w: null, kind: 'doors', doors: 1 }];
    const P = G.loadProject({ name: 'R', active: 0, prices: {}, runs: [RUNs('c1', 'Ściana A'), RUNs('c2', 'Ściana B', { corner: { of: 'c1', at: 'end', owner: 'self', clear: 0 } })],
      items: [CABs('A1', 600, 'c1', [{ w: null, kind: 'doors', doors: 2 }]), CABs('A2', 600, 'c1', [{ w: null, kind: 'doors', doors: 2 }]),
        przyRogu ? CABs('R', 1200, 'c2', kol) : CABs('R', 1218, 'c2', [{ w: 600, kind: 'doors', doors: 1 }, { ...kol[0], w: null }])] });
    return G.openingMsgs(G.projectLayout(P).pokoje.values().next().value, P).map((x) => x.text);
  };
  const rP = rog('piekarnik', true), rM = rog('mikrofala', true);
  ok('piekarnik w zasłoniętej części ślepego rogu: „nie otworzą się wcale: tuż przed nimi stoi korpus szafki „A2”” + rada o rogu',
    rP.length === 1 && /^Drzwi sprzętu \(piekarnik\) w szafce „R" \(ciąg „Ściana B"\) nie otworzą się wcale: tuż przed nimi stoi korpus szafki „A2" z ciągu „Ściana A"\. Przesuń sprzęt dalej od rogu/.test(rP[0]), rP.join(' / '));
  ok('mikrofala (zawias z lewej) tak samo', rM.length === 1 && /^Drzwi sprzętu \(mikrofala\) .* nie otworzą się wcale: tuż przed nimi stoi korpus szafki „A2"/.test(rM[0]), rM.join(' / '));
  const rK = [...rog('piekarnik', false), ...rog('mikrofala', false)];
  ok('kontrola: sprzęt w kolumnie za drzwiami 600 (od rogu 636 mm) — jego drzwi otwierają się', !rK.some((t) => /^Drzwi sprzętu/.test(t)), rK.join(' / '));
}

console.log('\n== Sprzęty: lodówka w kolumnie (użytkownik 2026-11-05) ==');
{
  const slup = (sp, h1 = 1781, o = {}) => ({ name: 'L', W: 600, H: 2100, D: 560, plinth: { on: true, height: 100 }, legs: { on: false },
    levels: [{ h: h1, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null, null], sprzet: sp }] }, { h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }], ...o });
  const tx = (g) => g.msgs.map((x) => `${x.level} ${x.text}`).join(' // ');
  const fr = (g) => g.panels.filter((p) => /^Front lodówki/.test(p.name)).map((p) => `${p.name} ${p.a}×${p.b}`).join(' / ');
  const zaw = (g) => (g.hardware.find((h) => h.name === 'Zawias') || {}).qty;
  const g1 = geo(slup({ typ: 'lodowka' }));
  ok('ślizgowo, 1 front: „Front lodówki 1803 × 596”, zawiasy szafki (4 + 2 drzwi nad nią), informacja o prowadnicy, bez podpowiedzi rury',
    fr(g1) === 'Front lodówki 1803×596' && zaw(g1) === 6 && g1.msgs.some((x) => x.level === 'info' && /prowadnicą ślizgową z kompletu lodówki/.test(x.text))
    && !g1.msgs.some((x) => /rura na wieszaki/.test(x.text)) && !g1.levels[0].cols[0].shelves.length, `${fr(g1)} | ${zaw(g1)} | ${tx(g1)}`);
  const g2 = geo(slup({ typ: 'lodowka', fronty: 2, dolny: 700, montaz: 'staly', drzwi: 'prawe' }));
  ok('na stałe, 2 fronty (dolny 700): dolny 700 i górny 1101 (luz 3 mm), zawias z prawej, bez zawiasów meblowych (zostają 2 drzwi nad nią)',
    fr(g2) === 'Front lodówki — dolny 700×596 / Front lodówki — górny 1101×596' && zaw(g2) === 2
    && g2.doors.filter((d) => d.lodowka).every((d) => d.hingeSide === 'right' && d.hinges === 0 && !d.hingePts.length)
    && g2.msgs.some((x) => /przykręcony do drzwi lodówki okuciami z kompletu lodówki — bez zawiasów meblowych/.test(x.text)), `${fr(g2)} | ${zaw(g2)}`);
  const g3 = geo(slup({ typ: 'lodowka', fronty: 2 }));
  ok('2 fronty bez wysokości dolnego: ostrzeżenie „wpisz wysokość dolnego frontu z karty lodówki”, podział po równo',
    g3.msgs.some((x) => x.level === 'warn' && /wpisz wysokość dolnego frontu z karty lodówki \(teraz podział po równo\)/.test(x.text))
    && fr(g3) === 'Front lodówki — dolny 901×596 / Front lodówki — górny 900×596', fr(g3));
  const g4 = geo(slup({ typ: 'lodowka' }, 1700));
  ok('wnęka 1700 (lodówka 1772–1790): błąd z przyciskiem „Poziom 1781 mm”', g4.msgs.some((x) => x.level === 'error' && /wnęka na lodówkę ma 1700 mm wysokości — lodówka do zabudowy potrzebuje 1772–1790 mm\.\|sprzeth:0:1781:$/.test(x.text)), tx(g4));
  const g5 = geo(slup({ typ: 'lodowka' }, 1781, { W: 640 }));
  ok('szafka 640 (wnęka 604): ostrzeżenie z „Szafka 601 mm (wnęka 565)”', g5.msgs.some((x) => x.level === 'warn' && /wnęka na lodówkę ma 604 mm szerokości — lodówka do zabudowy potrzebuje 560–570 mm.*\|sprzetw:0:0:565:601$/.test(x.text)), tx(g5));
  const g6 = geo(slup({ typ: 'lodowka', montaz: 'brak' }, 1900, { W: 720 }));
  const s6 = g6.levels[0].cols[0].sprzet;
  ok('wolnostojąca we wnęce 684 × 1900: bez frontu meblowego, luz z boku 42 < 50 i nad nią 50 < 100 — ostrzeżenia z przyciskami, wystaje 140 mm (informacja)',
    !fr(g6) && s6.front === true && s6.x1 - s6.x0 === 600 && s6.y1 - s6.y0 === 1850 && s6.fz0 === -140
    && g6.msgs.some((x) => x.level === 'warn' && /zostaje 42 mm z boku — na wentylację potrzeba 50 mm.*\|sprzetw:0:0:700:736$/.test(x.text))
    && g6.msgs.some((x) => x.level === 'warn' && /nad lodówką zostaje 50 mm — na wentylację potrzeba 100 mm.*\|sprzeth:0:1950:$/.test(x.text))
    && g6.msgs.some((x) => x.level === 'info' && /wystaje 140 mm przed lico szafki/.test(x.text)), tx(g6));
  const g7 = geo(slup({ typ: 'lodowka', montaz: 'brak' }, 1900));
  ok('wolnostojąca we wnęce 564: błąd „lodówka ma 600 mm”', g7.msgs.some((x) => x.level === 'error' && /wnęka na lodówkę ma 564 mm szerokości — lodówka ma 600 mm/.test(x.text)), tx(g7));
}

console.log('\n== Wycięcia w blacie: płyta i zlew nad szafką (użytkownik 2026-11-05) ==');
{
  const PLw = { on: true, height: 100, mode: 'under', setback: 0 };
  const RUNw = { id: 'c1', name: 'Ściana A', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PLw, worktop: true, corner: null };
  const szW = (name, W, wyc) => { const c = G.migrateCab({ name, W, H: 720, D: 560, plinth: PLw, levels: [{ h: null, cols: [{ kind: 'doors', doors: W > 500 ? 2 : 1, w: null, shelfTargets: [null] }] }] }, M0);
    return { cab: { ...c, ...G.bezWienca(c, 18), ...(wyc ? { blatWyciecia: wyc } : {}) }, runId: 'c1', offset: 0 }; };
  const projW = (items) => G.loadProject({ name: 'P', active: 0, prices: {}, runs: [RUNw], items });
  const P1 = projW([szW('A', 400), szW('Płyta', 600, [{ typ: 'plyta', odPrzodu: 140 }]), szW('Zlew', 800, [{ typ: 'zlew', odPrzodu: 70 }]), szW('B', 600)]);
  const rt1 = G.runTop(P1, P1.runs[0]);
  const f1 = G.runTopPanels(rt1);
  ok('płyta nad 600 i zlew nad 800: wycięcia na środku szafek (x 420–980 i 1010–1790)', JSON.stringify(rt1.wyciecia.map((q) => [q.typ, q.x0, q.x1])) === '[["plyta",420,980],["zlew",1010,1790]]', JSON.stringify(rt1.wyciecia.map((q) => [q.typ, q.x0, q.x1])));
  ok('formatka blatu: „Blat ciągu — wycięcia pod płytę 560 × 490 i zlew 780 × 480”, otwory od tyłu (v = 600 − od przodu − głęb., także ujemne — N326)',
    f1.length === 1 && f1[0].name === 'Blat ciągu — wycięcia pod płytę 560 × 490 i zlew 780 × 480'
    && JSON.stringify(f1[0].otwory) === '[{"u":420,"v":-30,"du":560,"dv":490},{"u":1010,"v":50,"du":780,"dv":480}]', JSON.stringify(f1)); // N326: za głębokie wycięcie nie przesuwa się do tyłu (v −30 — wystaje poza formatkę)
  const m1 = G.worktopMsgs(P1, P1.runs[0]).map((x) => `${x.level} ${x.text}`);
  ok('płyta 140 od przodu + 490 w blacie 600: błąd „wychodzi 30 mm poza tył blatu” z przyciskiem „60 mm od przodu”', m1.some((t) => /^error .*płyta nad szafką „Płyta”: blat ma 600 mm głębokości, a wycięcie 490 mm zaczyna się 140 mm od przodu — wychodzi 30 mm poza tył blatu\.\|wycblatu:1:0:odPrzodu:60$/.test(t)), m1.join(' // '));
  ok('zlew 780 nad szafką 800: informacja o komorze i ociekaczu (wnętrze 764 mm)', m1.some((t) => /^info .*wycięcie zlewu \(780 mm\) wychodzi nad bok szafki — komora zlewu musi zmieścić się we wnętrzu szafki \(764 mm\)/.test(t)), m1.join(' // '));
  const P2 = projW([szW('Płyta', 600, [{ typ: 'plyta' }]), szW('B', 600)]);
  const m2 = G.worktopMsgs(P2, P2.runs[0]).map((x) => `${x.level} ${x.text}`);
  /* blat z calego arkusza 600 przy D560 wystaje przed drzwi 17 mm — wyciecie 50 mm od przodu blatu to 13 mm za licem korpusu (bylo
     liczone z nawisem 10 mm: 20 mm; poprawka 2026-12-20, `BLEDY.md`). „Wycięcie 67 mm od przodu” zostawiloby za wycieciem 490 mm tylko
     43 mm blatu (co najmniej 50) — bez tego przycisku; przycisk przy plycie plytszej — nizej (480 mm) */
  /* plyta nad przednim wzmocnieniem — ostrzezenie (zolte), pierwszy przycisk „Usuń całe przednie wzmocnienie”, potem stojace / wyciecie
     (Darek 2026-12-20: „w miejscu gdzie jest wstawiana płyta indukcyjna po prostu trzeba nie dawać wzmocnienia z przodu”; „Żółte, Usuń
     pierwsze”, `DECYZJE.md`); bledu przy plycie juz nie ma — zlew dalej blad (nizej) */
  ok('płyta 50 od przodu nad parą wzmocnień: ostrzeżenie — korpus płyty (60 od wierzchu, 22 pod blat) wchodzi w leżące wzmocnienie (13 mm za licem — blat 600 wystaje 17 mm); najpierw „Usuń całe przednie wzmocnienie”, potem „Wzmocnienie stojące”, pasek 13 mm, bez „Wycięcie N mm od przodu” (za wycięciem zostałoby 43 mm)',
    m2.some((t) => /^warn .*korpus płyty sięga 60 mm od wierzchu blatu \(22 mm pod blat\), a wycięcie zaczyna się 13 mm za licem korpusu — nad leżącym wzmocnieniem przednim \(100 mm w głąb\), korpus płyty w nie wchodzi\. Pod płytą przedniego wzmocnienia zwykle się nie daje \(i tak w dużej części idzie do wycięcia\) — usuń je\. Inaczej: postaw je na sztorc — na wycięcie we wzmocnieniu zostałby pasek 13 mm[^|]*\|wzmblat:0:0:0:0:usun\|wzmblat:0:0:0:0:stoj$/.test(t))
    && !m2.some((t) => /^error .*korpus płyty/.test(t)), m2.join(' // '));
  const P2b = projW([szW('Płyta', 600, [{ typ: 'plyta', d: 480 }]), szW('B', 600)]);
  const m2c = G.worktopMsgs(P2b, P2b.runs[0]).map((x) => `${x.level} ${x.text}`);
  ok('… wycięcie 480 mm w głąb: przycisk „Wycięcie 67 mm od przodu blatu” (pasek 30 mm przed wycięciem, za nim 53 mm)',
    m2c.some((t) => /^warn .*a wycięcie zaczyna się 13 mm za licem korpusu — nad leżącym wzmocnieniem przednim[^|]*\|wzmblat:0:0:0:0:usun\|wzmblat:0:0:0:0:stoj\|wycblatu:0:0:odPrzodu:67$/.test(t)), m2c.join(' // '));
  ok('płyta 20 mm od początku blatu: ostrzeżenie „za blisko końca blatu” (co najmniej 30 mm, uzytkownik 2026-11-13) z przyciskiem przesunięcia o 10', m2.some((t) => /^warn .*za blisko końca blatu — między wycięciem a końcem blatu musi zostać co najmniej 30 mm blatu\.\|wycblatu:0:0:przesun:10$/.test(t)), m2.join(' // '));
  const P3 = projW([szW('Płyta', 450, [{ typ: 'plyta', przesun: 100 }]), szW('B', 600)]);
  const m3 = G.worktopMsgs(P3, P3.runs[0]).map((x) => `${x.level} ${x.text}`);
  ok('płyta 560 nad szafką 450: błąd „wychodzi nad bok szafki — wnętrze 414 mm” (bez przycisku — nie zmieści się)', m3.some((t) => /^error .*płyta grzewcza 560 mm wychodzi nad bok szafki — jej korpus pod blatem nie zmieści się we wnętrzu szafki \(414 mm\)\.$/.test(t)), m3.join(' // '));
  const P4 = projW([szW('A', 1200), szW('B', 1200), szW('C', 1100), szW('Płyta', 600, [{ typ: 'plyta', przesun: 300 }]), szW('D', 1200)]);
  const rt4 = G.runTop(P4, P4.runs[0]);
  const m4 = G.worktopMsgs(P4, P4.runs[0]).map((x) => `${x.level} ${x.text}`);
  const f4 = G.runTopPanels(rt4);
  ok('blat w dwóch kawałkach (4100 + 1200): płyta na łączeniu — błąd z przyciskami przesunięcia w obie strony',
    rt4.lens.length === 2 && m4.some((t) => /^error .*wycięcie wypada na łączeniu blatu \(4100 mm od początku blatu\).*\|wycblatu:3:0:przesun:-\d+\|wycblatu:3:0:przesun:\d+$/.test(t)), `${JSON.stringify(rt4.lens)} | ${m4.join(' // ')}`);
  ok('… otwory rozdzielone na oba kawałki blatu', f4.filter((p) => (p.otwory || []).length).length === 2, JSON.stringify(f4.map((p) => [p.name, p.a, p.otwory])));
}

console.log('\n== Sprzęt w ciągu bez korpusu: zmywarka i lodówka wolnostojąca (użytkownik 2026-11-05) ==');
{
  const PLs = { on: true, height: 100, mode: 'under', setback: 0 };
  const RUNs = { id: 'c1', name: 'Ściana A', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PLs, worktop: true, corner: null, hangerMode: 'listwa' };
  const szS = (name, W) => { const c = G.migrateCab({ name, W, H: 720, D: 560, plinth: PLs, levels: [{ h: null, cols: [{ kind: 'doors', doors: 2, w: null, shelfTargets: [null] }] }] }, M0);
    return { cab: { ...c, ...G.bezWienca(c, 18) }, runId: 'c1', offset: 0 }; };
  const zmS = (o = {}) => ({ cab: { ...G.makeFromTemplate('zmywarka'), plinth: PLs, ...o }, runId: 'c1', offset: 0 });
  const loS = (o = {}) => ({ cab: { ...G.makeFromTemplate('lodowka-wolno'), ...o }, runId: 'c1', offset: 0 });
  const projS = (items) => G.loadProject({ name: 'P', active: 0, prices: {}, runs: [RUNs], items });
  const tx = (g) => g.msgs.map((x) => `${x.level} ${x.text}`).join(' // ');
  const gz = geo(zmS().cab);
  // 2026-11-14: front zmywarki z uchwytem (uzytkownik: „brak w niej uchwytu”) — w okuciach tylko „Uchwyt” 1 szt.
  ok('zmywarka: bez korpusu — tylko cokół i „Front zmywarki 714 × 596” z płyty frontów (fronty z płyty korpusu → board), z okuć tylko uchwyt frontu, bez wierceń',
    gz.bezKorpusu && gz.panels.map((q) => `${q.name} ${q.a}×${q.b} ${q.matKey}`).join(' / ') === 'Cokół 600×100 board / Front zmywarki 714×596 board'
    && gz.hardware.length === 1 && gz.hardware[0].name === 'Uchwyt' && gz.hardware[0].qty === 1 && !gz.drillPlan.length && !gz.doors.length && gz.sprzetCiagu.front.w === 596,
    gz.panels.map((q) => `${q.name} ${q.a}×${q.b} ${q.matKey}`).join(' / '));
  const gz2 = geo(zmS({ W: 590 }).cab);
  ok('zmywarka w miejscu 590: błąd „potrzebuje 600–605 mm” z przyciskiem „Miejsce 600 mm”', gz2.msgs.some((x) => x.level === 'error' && /Miejsce na zmywarkę ma 590 mm — zmywarka 60 cm potrzebuje 600–605 mm\.\|sprzetcw:600$/.test(x.text)), tx(gz2));
  const gz3 = geo(zmS({ H: 800 }).cab);
  ok('zmywarka pod blatem 900 mm od podłogi: błąd „potrzebuje 815–875 mm”', gz3.msgs.some((x) => x.level === 'error' && /Od podłogi do spodu blatu jest 900 mm — zmywarka do zabudowy potrzebuje 815–875 mm/.test(x.text)), tx(gz3));
  const gl = geo(loS().cab);
  // szablon lodowki wolnostojacej 550 w glab od 2026-11-14 (wczesniej 560): wystaje 150 / 130
  ok('lodówka wolnostojąca 700: bez formatek, bryła 600 × 1850 na podłodze, wystaje 150 mm przed korpusy (130 przed fronty)',
    gl.bezKorpusu && !gl.panels.length && gl.sprzetCiagu.x1 - gl.sprzetCiagu.x0 === 600 && gl.sprzetCiagu.y1 === 1850
    && gl.msgs.some((x) => x.level === 'info' && /wystaje 150 mm przed korpusy szafek \(130 mm przed ich fronty\)/.test(x.text)), tx(gl));
  const gl2 = geo(loS({ W: 640, H: 1800 }).cab);
  ok('lodówka w miejscu 640 × 1800: luz 20 < 50 z boku i za niska pozycja — ostrzeżenia z „Miejsce 700 mm” i „Wysokość 1850 mm”',
    gl2.msgs.some((x) => x.level === 'warn' && /zostaje 20 mm z boku — na wentylację potrzeba 50 mm.*\|sprzetcw:700$/.test(x.text))
    && gl2.msgs.some((x) => x.level === 'warn' && /Pozycja ma 1800 mm wysokości, a lodówka 1850 mm\.\|sprzetch:1850$/.test(x.text)), tx(gl2));
  const gl3 = geo(loS({ W: 590 }).cab);
  ok('lodówka w miejscu 590: błąd „lodówka ma 600 mm”', gl3.msgs.some((x) => x.level === 'error' && /Miejsce na lodówkę ma 590 mm — lodówka ma 600 mm/.test(x.text)), tx(gl3));

  // ciag: A 600 | zmywarka 600 | lodowka 700 | B 600
  const P1 = projS([szS('A', 600), zmS(), loS(), szS('B', 600)]);
  const r1 = P1.runs[0];
  const rp1 = G.runPlinth(P1, r1);
  ok('lodówka w środku ciągu: cokół z przerwą pod nią — odcinki 0–1200 i 1900–2500, formatki 1200 i 600',
    JSON.stringify(rp1.segmenty) === '[[0,1200],[1900,2500]]' && JSON.stringify(rp1.luki) === '[[1200,1900]]'
    && JSON.stringify(G.runPlinthPanels(rp1).map((q) => [q.a, q.qty])) === '[[1200,1],[600,1]]', JSON.stringify(rp1));
  const rt1 = G.runTop(P1, r1);
  ok('… blat nad szafkami i zmywarką, bez lodówki (pokryte 0, 1, 3) — dwa kawałki', JSON.stringify(rt1.pokryte) === '[0,1,3]' && G.runTopPanels(rt1).length === 2,
    `${JSON.stringify(rt1.pokryte)} ${G.runTopPanels(rt1).map((q) => q.a).join(',')}`);
  const w1 = G.worktopMsgs(P1, r1).map((x) => `${x.level} ${x.text}`);
  ok('… uwaga: „Lodówka stoi w środku ciągu — blat dzieli się …, cokół ma pod nią przerwę”; zmywarka bez „nie ma ani wieńca”',
    w1.some((t) => /^info Lodówka „Lodówka" stoi w środku ciągu — blat dzieli się przy niej na dwa kawałki, a cokół ciągu ma pod nią przerwę/.test(t))
    && !w1.some((t) => /Zmywarka.*nie ma ani wieńca|Lodówka.*wyższa od reszty ciągu/.test(t)), w1.join(' // '));
  const rw1 = G.runWideMsgs(r1, 2500, rp1, rt1, 0).map((x) => x.text);
  ok('… bez uwagi „cokół nie zmieści się w jednym arkuszu” (2 części to przerwa, nie cięcie)', !rw1.some((t) => /Cokół ciągu/.test(t)), rw1.join(' // '));
  const inne = (i) => G.runItems(P1, 'c1').filter((x) => x.i !== i).map((x) => x.it.cab);
  const c2 = G.runCabMsgs(r1, P1.items[2].cab, inne(2)), c1 = G.runCabMsgs(r1, P1.items[1].cab, inne(1));
  ok('… lodówka bez uwag zgodności z ciągiem (wysokość 1850, bez cokołu); zmywarka bez uwag o wieszaniu', !c2.length && !c1.some((x) => /zawiesz|wiesza/.test(x.text)),
    [...c2, ...c1].map((x) => x.text).join(' // '));
  ok('… „Scal szafki”: zmywarka się nie scala', /zmywarka i lodówka w ciągu nie mają korpusu/.test(G.scalenieBlad(P1, [0, 1]) || ''), G.scalenieBlad(P1, [0, 1]));
  // zabudowa lodówki w ciągu (Darek 2026-12-15: „Bez cokołu, drzwi nisko”): stoi na podłodze jak lodówka wolnostojąca — cokół ciągu
  // ma pod nią przerwę, bez uwag o wysokości / cokole / nóżkach ciągu, blat kończy się przy jej bokach
  const zbS = () => ({ cab: G.makeFromTemplate('zabudowa-lodowki'), runId: 'c1', offset: 0 });
  const PZ = projS([szS('A', 600), zbS(), szS('B', 600)]), rpZ = G.runPlinth(PZ, PZ.runs[0]), rtZ = G.runTop(PZ, PZ.runs[0]);
  ok('zabudowa lodówki w środku ciągu: cokół z przerwą pod nią (0–600 i 1200–1800), blat nad A i B', JSON.stringify(rpZ.segmenty) === '[[0,600],[1200,1800]]'
    && JSON.stringify(rpZ.luki) === '[[600,1200]]' && JSON.stringify(rtZ.pokryte) === '[0,2]', JSON.stringify([rpZ.segmenty, rpZ.luki, rtZ.pokryte]));
  const cZ = G.runCabMsgs(PZ.runs[0], PZ.items[1].cab, G.runItems(PZ, 'c1').filter((x) => x.i !== 1).map((x) => x.it.cab));
  ok('… zabudowa bez uwag zgodności z ciągiem (wysokość 1799, bez cokołu i nóżek)', !cZ.length, cZ.map((x) => x.text).join(' // '));
  const P2 = projS([szS('A', 600), zmS(), szS('B', 600), loS()]);
  const rp2 = G.runPlinth(P2, P2.runs[0]);
  ok('lodówka na końcu ciągu: cokół 1800 w jednym odcinku, uwaga „stoi na końcu ciągu — blat i cokół kończą się przy jej boku”',
    rp2.total === 1800 && rp2.segmenty.length === 1 && !rp2.luki.length
    && G.worktopMsgs(P2, P2.runs[0]).some((x) => x.level === 'info' && /Lodówka „Lodówka" stoi na końcu ciągu — blat i cokół kończą się przy jej boku/.test(x.text)), JSON.stringify(rp2));
  const P3 = projS([szS('A', 600), loS({ W: 900 })]);
  const rt3 = G.runTop(P3, P3.runs[0]);
  ok('ciąg: szafka 600 i szersza lodówka 900 — blat nad szafką, nie nad lodówką', JSON.stringify(rt3.pokryte) === '[0]', JSON.stringify(rt3.pokryte));
}

console.log('\n== Pod wycięciem w blacie: nachodzenie, wzmocnienie stojące / z wycięciem, łączniki (użytkownik 2026-11-05) ==');
{
  const PLk = { on: true, height: 100, mode: 'under', setback: 0 };
  const RUNk = { id: 'c1', name: 'Ściana A', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PLk, worktop: true, corner: null };
  const szK = (name, W, wyc, cols = null, zmien = null) => {
    const c = G.migrateCab({ name, W, H: 720, D: 560, plinth: PLk,
      levels: [{ h: null, cols: cols || [{ kind: 'doors', doors: W > 500 ? 2 : 1, w: null, shelfTargets: [null] }] }] }, M0);
    const cab = { ...c, ...G.bezWienca(c, 18), ...(wyc ? { blatWyciecia: wyc } : {}) };
    if (zmien) zmien(cab);
    return { cab, runId: 'c1', offset: 0 };
  };
  const projK = (items) => G.loadProject({ name: 'P', active: 0, prices: {}, runs: [RUNk], items });
  const msgs = (P) => G.worktopMsgs(P, P.runs[0]).map((x) => `${x.level} ${x.text}`);
  const P1 = projK([szK('Płyta', 600, [{ typ: 'plyta', odPrzodu: 80 }]), szK('B', 600)]);
  const m1 = msgs(P1);
  // blat 600 przy D560 wystaje 17 mm przed drzwi: 80 mm od przodu blatu = 43 mm za licem (2026-12-20; bylo liczone 50)
  ok('płyta 80 od przodu (zostaje pasek 43): ostrzeżenie (Darek 2026-12-20) — najpierw „Usuń całe przednie wzmocnienie”, potem „Wzmocnienie stojące” i „Wycięcie we wzmocnieniu”',
    m1.some((t) => /^warn .*nad leżącym wzmocnieniem przednim \(100 mm w głąb\), korpus płyty w nie wchodzi\. Pod płytą przedniego wzmocnienia zwykle się nie daje \(i tak w dużej części idzie do wycięcia\) — usuń je\. Inaczej: postaw je na sztorc albo wytnij w nim wycięcie \(zostaje pasek 43 mm\)\.\|wzmblat:0:0:0:0:usun\|wzmblat:0:0:0:0:stoj\|wzmblat:0:0:0:0:wyc$/.test(t))
    && !m1.some((t) => /^error .*korpus płyty w nie wchodzi/.test(t)), m1.join(' // '));
  /* zlew nad przednim wzmocnieniem — bez zmian: blad, „Usuń całe przednie wzmocnienie” na koncu (zasada Darka 2026-12-20 dotyczy tylko plyty) */
  const Pz = projK([szK('Zlew', 800, [{ typ: 'zlew', rozm: '1', odPrzodu: 80 }]), szK('B', 600)]);
  const mz = msgs(Pz);
  ok('zlew 80 od przodu nad leżącym przednim wzmocnieniem: dalej błąd, „Usuń całe przednie wzmocnienie” ostatni (ostrzeżenie zamiast błędu tylko pod płytą — Darek 2026-12-20)',
    mz.some((t) => /^error .*nad leżącym wzmocnieniem przednim \(100 mm w głąb\), komora zlewu w nie wchodzi\. Postaw je na sztorc[^|]*\|wzmblat:0:0:0:0:stoj\|[^|]+\|wzmblat:0:0:0:0:usun$/.test(t))
    && !mz.some((t) => /^warn .*komora zlewu w nie wchodzi/.test(t)) && !mz.some((t) => /Pod płytą przedniego wzmocnienia/.test(t)), mz.join(' // '));
  const wyc = (cab) => { cab.levels[0].cols[0].rails[0].podWyciecie = true; };
  const P2 = projK([szK('Płyta', 600, [{ typ: 'plyta', odPrzodu: 80 }], null, wyc), szK('B', 600)]);
  const g2 = G.computeGeo(G.cabDoGeo(P2, P2.items[0]), P2.items[0].mat);
  const r2 = g2.levels[0].cols[0].rails[0];
  const f2 = g2.panels.find((p) => /^Wzmocnienie poziome/.test(p.name));
  ok('„Wycięcie we wzmocnieniu”: otwór 560 × 57 od tyłu (od 43 mm za licem, tam gdzie otwór w blacie), formatka „Wzmocnienie poziome — wycięcie 560 × 57 z tyłu, 2 mm od lewej” z otworem',
    JSON.stringify(r2.otwory.map((o) => [o.x0, o.x1, o.z0, o.z1])) === '[[20,580,43,100]]'
    && f2 && f2.name === 'Wzmocnienie poziome — wycięcie 560 × 57 z tyłu, 2 mm od lewej' && JSON.stringify(f2.otwory) === '[{"u":2,"v":0,"du":560,"dv":57}]',
    `${JSON.stringify(r2.otwory)} | ${f2 && f2.name} ${JSON.stringify(f2 && f2.otwory)}`);
  ok('… konfirmaty (2026-11-06): wycięcie 2 mm od końców — przestawione przed wycięcie, po 2 na koniec (11 i 32 mm od lica w pasku 43); informacja z „Wkręty 4 × 30”',
    JSON.stringify(r2.laczniki.map((l) => [l.strona, l.moc, l.poz])) === '[["lewy","konfirmaty",[11,32]],["prawy","konfirmaty",[11,32]]]'
    && g2.msgs.some((x) => x.level === 'info' && /konfirmaty przez boki przestawione poza wycięcie — lewy koniec 11 i 32 mm od lica, prawy koniec 11 i 32 mm od lica\.\|wzmmoc:0:0:0:wkrety$/.test(x.text)),
    `${JSON.stringify(r2.laczniki)} | ${g2.msgs.map((x) => x.text).join(' // ')}`);
  const konf2 = g2.hardware.find((h) => h.name === 'Konfirmat 7 × 50') || {};
  ok('… zamówienie: konfirmaty wzmocnień 8 (2 wzmocnienia × 2 końce × 2), bez wkrętów 4 × 30',
    /wzmocnienia 8/.test(konf2.spec || '') && !g2.hardware.some((h) => h.name === 'Wkręt 4 × 30'), `${konf2.spec} | ${g2.hardware.map((h) => h.name).join(', ')}`);
  const pl2 = (g2.drillPlan || []).filter((q) => /Bok lewy/.test(q.panel)).flatMap((q) => q.rows);
  ok('… plan wierceń boku: „konfirmat — wzmocnienie poziome” 11, 32 mm od przodu i „— tylne” na dwóch wysokościach',
    pl2.some((h) => h.kind === 'konfirmat — wzmocnienie poziome' && /11, 32 mm od przedniej krawędzi; w czole wzmocnienia ⌀5 × 50/.test(h.note))
    && pl2.filter((h) => h.kind === 'konfirmat — wzmocnienie tylne').flatMap((h) => h.ys).length === 2, JSON.stringify(pl2.filter((h) => /wzmocnienie/.test(h.kind))));
  const P2w = projK([szK('Płyta', 600, [{ typ: 'plyta', odPrzodu: 80 }], null, (cab) => { wyc(cab); cab.levels[0].cols[0].rails[0].mocowanie = 'wkrety'; }), szK('B', 600)]);
  const g2w = G.computeGeo(G.cabDoGeo(P2w, P2w.items[0]), P2w.items[0].mat);
  const wk2 = (g2w.hardware.find((h) => h.name === 'Wkręt 4 × 30') || {}).qty;
  ok('„Wkręty 4 × 30” przy wzmocnieniu z wycięciem: po jednym na stronę (22 mm od lica) — 2 wkręty, tylne zostaje na 4 konfirmatach',
    JSON.stringify(g2w.levels[0].cols[0].rails[0].laczniki.map((l) => [l.moc, l.poz])) === '[["wkrety",[22]],["wkrety",[22]]]' && wk2 === 2
    && g2w.msgs.some((x) => /wkręty przez boki przestawione poza wycięcie — lewy koniec 22 mm od lica, prawy koniec 22 mm od lica \(miejsca tylko na jeden — po jednym na stronę\)\.$/.test(x.text)),
    `${wk2} | ${g2w.msgs.map((x) => x.text).join(' // ')}`);
  ok('… uwagi ciągu: płyta już nie wchodzi we wzmocnienie', !msgs(P2).some((t) => /leżącym wzmocnieniem/.test(t)), msgs(P2).join(' // '));
  const P3 = projK([szK('Płyta', 600, [{ typ: 'plyta' }], null, wyc), szK('B', 600)]);
  const g3 = G.computeGeo(G.cabDoGeo(P3, P3.items[0]), P3.items[0].mat);
  /* blat 600 przy D560 wystaje 17 mm przed drzwi: plyta 50 mm od przodu blatu to 13 mm za licem (2026-12-20; bylo liczone 20) —
     pasek 13 mm, konfirmat (i wkret) sie w nim nie miesci: blad przy obu bokach z „Wzmocnienie stojące” i „Wkręty 4 × 30” */
  /* pod plyta najpierw „Usuń całe przednie wzmocnienie” z rada „usuń je” (Darek 2026-12-20, `DECYZJE.md`) */
  ok('wycięcie we wzmocnieniu przy płycie 50 od przodu: ostrzeżenie „zostaje pasek 13 mm” — rada „usuń je”, najpierw „Usuń całe przednie wzmocnienie”, potem „Przesuń płytę do tyłu o 17 mm” (pasek 30, Darek 2026-12-20: „wszystkie trzy”) i „Wzmocnienie stojące”; przy obu bokach błąd „nie ma gdzie go przykręcić”',
    g3.msgs.some((x) => x.level === 'warn' && /z wycięciem pod płytę — przy wycięciu zostaje pasek 13 mm, za wąski[^|]*\. Pod płytą przedniego wzmocnienia zwykle się nie daje — usuń je\. Inaczej: przesuń płytę o 17 mm do tyłu \(pasek 30 mm\) albo daj wzmocnienie stojące\.\|wzmblatusun:0:0:0\|plytatyl:0:67:17\|wzmstoj:0:0:0$/.test(x.text))
    && ['lewym', 'prawym'].every((b) => g3.msgs.some((x) => x.level === 'error' && new RegExp(`z wycięciem: przy ${b} boku nie ma gdzie go przykręcić — wycięcie zabiera całe czoło wzmocnienia\\. Daj wzmocnienie stojące albo wkręty 4 × 30 \\(wchodzą płycej\\)\\.\\|wzmstoj:0:0:0\\|wzmmoc:0:0:0:wkrety`).test(x.text))),
    g3.msgs.map((x) => x.text).join(' // '));
  /* plyta — kazde gorne przednie wzmocnienie pod nia: zolte ostrzezenie z „Usuń całe przednie wzmocnienie”, takze gdy nic nie
     wchodzi (Darek 2026-12-20: „Tak, zawsze pod płytą”, `DECYZJE.md`); bez powtorki, gdy szafka sama ma juz uwage z „Usuń” (pasek 13) */
  const mP2 = msgs(P2);
  ok('płyta 80 od przodu nad wzmocnieniem z wycięciem (pasek 43 — nic nie wchodzi): ostrzeżenie „pod płytą jest przednie wzmocnienie (leżące, z wycięciem pod płytę)” z „Usuń całe przednie wzmocnienie”, bez koliz',
    mP2.some((t) => /^warn .*płyta nad szafką „Płyta”: pod płytą jest przednie wzmocnienie \(leżące, z wycięciem pod płytę\)\. Pod płytą przedniego wzmocnienia zwykle się nie daje \(i tak w dużej części idzie do wycięcia\) — usuń je\.\|wzmblat:0:0:0:0:usun$/.test(t))
    && !G.worktopMsgs(P2, P2.runs[0]).some((x) => x.koliz) && !mP2.some((t) => /korpus płyty w nie wchodzi/.test(t)), mP2.join(' // '));
  const mP3 = msgs(P3);
  ok('… płyta 50 (pasek 13): uwaga szafki ma już „Usuń” — bez drugiej uwagi „pod płytą jest przednie wzmocnienie”', !mP3.some((t) => /pod płytą jest przednie wzmocnienie/.test(t)), mP3.join(' // '));
  const Pst = projK([szK('Płyta', 600, [{ typ: 'plyta', odPrzodu: 80 }], null, (cab) => { Object.assign(cab.levels[0].cols[0].rails[0], { orient: 'front', h: 60 }); }), szK('B', 600)]);
  const mPst = msgs(Pst);
  ok('… stojące przednie wzmocnienie 60 przy licu, płyta 80 od przodu (nic nie wchodzi): ostrzeżenie „(stojące)” z „Usuń”',
    mPst.some((t) => /^warn .*pod płytą jest przednie wzmocnienie \(stojące\)\. .*— usuń je\.\|wzmblat:0:0:0:0:usun$/.test(t)) && !mPst.some((t) => /wchodzi w przednie stojące/.test(t)), mPst.join(' // '));
  const Pzw = projK([szK('Zlew', 800, [{ typ: 'zlew', rozm: '1', odPrzodu: 80 }], null, wyc), szK('B', 600)]);
  ok('… zlew nad wzmocnieniem z wycięciem: bez uwagi „pod płytą” (zasada tylko dla płyty)', !msgs(Pzw).some((t) => /pod płytą jest przednie wzmocnienie/.test(t)), msgs(Pzw).join(' // '));
  const P4 = projK([szK('A', 600), szK('Zlew', 800, [{ typ: 'zlew' }], [{ kind: 'drawers', w: null, drawers: [{ h: 'auto' }, { h: 'auto' }, { h: 'auto' }] }])]);
  const m4 = msgs(P4);
  ok('zlew (200 od wierzchu) nad szafką z szufladami: błąd „wchodzi w szufladę 3” (górna)', m4.some((t) => /^error .*zlew nad szafką „Zlew”: komora zlewu sięga 200 mm od wierzchu blatu \(162 mm pod blat\) i wchodzi w szufladę \d.*[Pp]od zlew daj drzwi/.test(t)), m4.join(' // '));
  const P5 = projK([szK('A', 600), szK('Zlew', 800, [{ typ: 'zlew', podBlatem: 150 }], [{ kind: 'doors', doors: 2, w: null, shelfTargets: [620, null] }])]);
  const m5 = msgs(P5);
  const g5 = G.computeGeo(G.cabDoGeo(P5, P5.items[1]), P5.items[1].mat);
  ok('zlew 150 od wierzchu nad półką 64 mm pod blatem: błąd „wchodzi w półkę … obniż ją o 48 mm”', m5.some((t) => /^error .*komora zlewu sięga 150 mm od wierzchu blatu \(112 mm pod blat\) i wchodzi w półkę \(64 mm pod blatem\) — obniż ją o 48 mm/.test(t)), JSON.stringify(g5.levels[0].cols[0].shelves) + ' ' + m5.join(' // '));
  const P6 = projK([szK('A', 600), szK('Zlew', 800, [{ typ: 'zlew', podBlatem: 30 }])]);
  ok('pod blat 30 przy blacie 38: sprzęt nie sięga pod blat — bez uwag o nachodzeniu', !msgs(P6).some((t) => /wchodzi w/.test(t)), msgs(P6).join(' // '));
}

console.log('\n== Wzmocnienia domyślnie 70 mm (użytkownik 2026-11-12) ==');
{
  const c = G0.migrateCab({ name: 'D70', W: 600, H: 720, D: 560, plinth: { on: true, height: 100 }, levels: [{ h: null, cols: [{ kind: 'doors', doors: 2, w: null, shelfTargets: [null] }] }] }, M0);
  const r = G0.bezWienca(c, 18).levels[0].cols[0].rails;
  ok('para pod blat: leżące 70 mm w głąb, tylne stojące 70 mm wysokości', r.length === 2 && r[0].orient === 'shelf' && r[0].depth === 70 && r[1].h === 70, JSON.stringify(r.map((q) => [q.orient, q.depth, q.h])));
  const g = G0.computeGeo(G0.migrateCab({ ...c, ...G0.bezWienca(c, 18) }, M0), M0);
  ok('konfirmaty na końcu wzmocnienia 70: 18 i 53 mm od krawędzi', JSON.stringify(g.levels[0].cols[0].rails[0].laczniki.map((l) => l.poz)) === '[[18,53],[18,53]]', JSON.stringify(g.levels[0].cols[0].rails[0].laczniki));
}

console.log('\n== Biurko: płyta z tyłu na mimośrodach (użytkownik 2026-11-13, oś 34 mm, katalog GTV s. 248) ==');
{
  const c = G0.migrateCab(G0.makeFromTemplate('biurko'), M0);
  G0.biurkoUstawLaczenie(c, 'mimosrody');
  const g = G0.computeGeo(c, M0);
  const r = g.levels[0].cols.flatMap((k) => (k.rails || []).filter((q) => q.przyTyle));
  ok('łączniki płyty 300: mimośrody na obu końcach, po 2', r.length === 1 && r[0].laczniki.every((l) => l.moc === 'mimosrody' && l.poz.length === 2), JSON.stringify(r.map((q) => q.laczniki)));
  const hw = (re) => g.hardware.find((h) => re.test(h.name));
  const mm = hw(/^Mimośród z trzpieniem$/) || {};
  ok('zamówienie (płyta 18): „Mimośród z trzpieniem” 4 szt. — mimośród ⌀15 × 13 (WK-CAM-15-13-D) + trzpień 6,3 × 45 (WK-DOW63X45B-D), bez konfirmatów płyty',
    mm.qty === 4 && /WK-CAM-15-13-D/.test(mm.spec || '') && /WK-DOW63X45B-D/.test(mm.spec || '') && !/wzmocnienia/.test((hw(/^Konfirmat/) || {}).spec || ''), g.hardware.map((h) => `${h.name}:${h.qty}`).join(' | '));
  ok('cena: komplet 0,30 zł (100 szt. za 30 zł)', G0.hwDefaultPrice(mm) === 0.3, String(G0.hwDefaultPrice(mm)));
  const w = (g.drillPlan || []).flatMap((p) => p.rows.filter((q) => /mimośród/.test(q.kind)).map((q) => q.note));
  ok('plan wierceń: w boku ⌀5 × 12 pod trzpień; we wzmocnieniu ⌀8 × 34 w czole i ⌀15 × 13, oś 34 mm od czoła', w.length === 2 && w.every((n) => /⌀5 × 12/.test(n) && /⌀8 × 34/.test(n) && /⌀15 × 13/.test(n) && /oś 34 mm od czoła/.test(n)), JSON.stringify(w));
}

console.log('\n== Wzmocnienia na konfirmatach (użytkownik 2026-11-06) ==');
{
  const dwie = G.migrateCab({ name: 'D', W: 800, H: 720, D: 560, plinth: { on: true, height: 100 },
    levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }, { kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] }, M0);
  const gD = geo({ ...dwie, ...G.bezWienca(dwie, 18) });
  const [k0, k1] = gD.levels[0].cols;
  ok('pod blatem, 2 kolumny: leżące konfirmaty 25 / 75 mm przy bokach; przy przegrodzie (2026-11-08) trójkąty po 2 — lewa 20 / 60, prawa 40 / 80',
    JSON.stringify(k0.rails[0].laczniki.map((l) => [l.moc, l.poz])) === '[["konfirmaty",[25,75]],["trojkaty",[20,60]]]'
    && JSON.stringify(k1.rails[0].laczniki.map((l) => [l.moc, l.poz])) === '[["trojkaty",[40,80]],["konfirmaty",[25,75]]]',
    JSON.stringify([k0.rails[0].laczniki, k1.rails[0].laczniki]));
  const y0T = k1.rails[1].y0;
  ok('… tylne stojące tak samo, na wysokościach (lewa +20 / +60, prawa +40 / +80 od spodu wzmocnienia)',
    JSON.stringify(k0.rails[1].laczniki[1].poz) === JSON.stringify([y0T + 20, y0T + 60]) && JSON.stringify(k1.rails[1].laczniki[0].poz) === JSON.stringify([y0T + 40, y0T + 80])
    && k1.rails[1].laczniki[0].moc === 'trojkaty', JSON.stringify([k0.rails[1].laczniki, k1.rails[1].laczniki]));
  const prz = (gD.drillPlan || []).filter((q) => /Przegroda 1/.test(q.panel)).flatMap((q) => q.rows);
  const trPoz = prz.filter((h) => h.kind === 'trójkąt meblowy — wzmocnienie poziome');
  ok('… plan wierceń przegrody: trójkąty wzmocnień z obu stron (20, 60 i 40, 80 — pod wzmocnieniem), bez konfirmatów wzmocnień',
    trPoz.length === 2 && trPoz.some((h) => /2 szt\. pod wzmocnieniem, 20, 60 mm/.test(h.note)) && trPoz.some((h) => /40, 80 mm .*wkręty się mijają/.test(h.note))
    && prz.filter((h) => h.kind === 'trójkąt meblowy — wzmocnienie tylne').length === 2 && !prz.some((h) => /^konfirmat — wzmocnienie/.test(h.kind)), JSON.stringify(prz));
  const ostP = gD.msgs.filter((x) => /przy przegrodzie 1 wzmocnienia z obu stron/.test(x.text));
  ok('… ostrzeżenie z przyciskami: 1 konfirmat, przegroda niższa, dwie przegrody (wspólne / osobne dna), tak zostaje',
    ostP.length === 1 && ostP[0].level === 'warn' && /nie da się skręcić po kolei/.test(ostP[0].text)
    && /\|wzmprzegr:0:1:0,1:jeden\|przegrnizsza:0:0\|przegrpodw:0:0:wspolne:18\|przegrpodw:0:0:osobne:18\|wzmprzegr:0:1:0,1:trojkaty$/.test(ostP[0].text),
    gD.msgs.filter((x) => /przegrodzie/.test(x.text)).map((x) => x.text).join(' // '));
  const konfD = gD.hardware.find((h) => h.name === 'Konfirmat 7 × 50') || {};
  const trD = gD.hardware.find((h) => h.name === 'Trójkąt meblarski' && /przy przegrodzie/.test(h.use)) || {};
  ok('… zamówienie: konfirmaty wzmocnień 8 (przy bokach), trójkąty 8 (4 końce przy przegrodzie × 2)',
    /wzmocnienia 8/.test(konfD.spec || '') && trD.qty === 8, JSON.stringify([konfD.spec, trD]));
  const zWyb = (v) => { const c2 = JSON.parse(JSON.stringify({ ...dwie, ...G.bezWienca(dwie, 18) })); c2.levels[0].cols[1].rails.forEach((r) => { r.przyPrzegrodzie = v; }); return geo(c2); };
  const gT = zWyb('trojkaty');
  ok('„Tak zostaje”: trójkąty, informacja zamiast ostrzeżenia (bez przycisku „Tak zostaje”)',
    !gT.msgs.some((x) => x.level === 'warn' && /przegrodzie 1/.test(x.text)) && gT.msgs.some((x) => x.level === 'info' && /przy przegrodzie 1 wzmocnienia poziome 1 \| 1, tylne 2 \| 2 na trójkątach/.test(x.text) && !/:trojkaty($|\|)/.test(x.text))
    && gT.levels[0].cols[1].rails[0].laczniki[0].moc === 'trojkaty', gT.msgs.filter((x) => /przegrodzie/.test(x.text)).map((x) => x.text).join(' // '));
  const gJ = zWyb('jeden');
  const pJ = (gJ.drillPlan || []).filter((q) => /Przegroda 1/.test(q.panel)).flatMap((q) => q.rows).filter((h) => h.kind === 'konfirmat — wzmocnienie poziome');
  ok('„Prawa na 1 konfirmacie”: prawa 1 w środku (50), lewa 2 (25 / 75), plan wierceń i kolejność montażu w notatce',
    JSON.stringify(gJ.levels[0].cols[1].rails[0].laczniki[0].poz) === '[50]' && JSON.stringify(gJ.levels[0].cols[0].rails[0].laczniki[1].poz) === '[25,75]'
    && pJ.some((h) => /50 mm .*jeden w środku czoła/.test(h.note)) && (gJ.montazKolejnosc || []).length === 2
    && /1\) przykręć je do przegrody jednym konfirmatem w środku czoła .*2\) obróć wzmocnienie na nim do pionu.*4\) obróć/.test(gJ.montazKolejnosc[0])
    && gJ.msgs.some((x) => x.level === 'info' && /prawa kolumna na 1 konfirmacie/.test(x.text) && /:trojkaty/.test(x.text)),
    JSON.stringify({ l: gJ.levels[0].cols[1].rails[0].laczniki, k: gJ.montazKolejnosc, pJ }));
  const konfJ = gJ.hardware.find((h) => h.name === 'Konfirmat 7 × 50') || {};
  ok('… zamówienie: konfirmaty wzmocnień 14 (8 przy bokach + 2 × 2 lewe + 2 × 1 prawe), bez trójkątów wzmocnień',
    /wzmocnienia 14/.test(konfJ.spec || '') && !gJ.hardware.some((h) => h.name === 'Trójkąt meblarski' && /przy przegrodzie/.test(h.use)), konfJ.spec);
  const dwieW = JSON.parse(JSON.stringify({ ...dwie, ...G.bezWienca(dwie, 18) }));
  dwieW.levels[0].cols[1].rails.forEach((r) => { r.mocowanie = 'wkrety'; });
  const gW = geo(dwieW);
  ok('… prawa kolumna na wkrętach: przy przegrodzie i tak trójkąty, przy boku wkręty 20 / 80',
    JSON.stringify(gW.levels[0].cols[1].rails[0].laczniki.map((l) => [l.moc, l.poz])) === '[["trojkaty",[40,80]],["wkrety",[20,80]]]',
    JSON.stringify(gW.levels[0].cols[1].rails[0].laczniki));
  const podw = JSON.parse(JSON.stringify({ ...dwie, ...G.bezWienca(dwie, 18) }));
  podw.levels[0].cols[0].przegrodaPodw = true;
  const gPw = geo(podw);
  ok('dwie przegrody na styku: każda kolumna na swoich konfirmatach (25 / 75), bez ostrzeżenia, konfirmaty wzmocnień 16',
    JSON.stringify(gPw.levels[0].cols[1].rails[0].laczniki.map((l) => l.poz)) === '[[25,75],[25,75]]'
    && !gPw.msgs.some((x) => /wzmocnienia z obu stron/.test(x.text)) && /wzmocnienia 16/.test((gPw.hardware.find((h) => h.name === 'Konfirmat 7 × 50') || {}).spec || ''),
    JSON.stringify(gPw.levels[0].cols[1].rails[0].laczniki));
  // „Przegroda niższa” (2026-11-08): to, co robi przycisk — przegroda o płytę niżej, górne wzmocnienia na płask
  const nizsza = (moc) => {
    const c2 = JSON.parse(JSON.stringify({ ...dwie, ...G.bezWienca(dwie, 18) }));
    c2.levels[0].cols[0].przegrodaNizsza = true;
    if (moc) c2.levels[0].cols[0].przegrodaNizszaMoc = moc;
    c2.levels[0].cols.forEach((k) => (k.rails || []).forEach((r) => { if (r.pos === 'top' && r.orient === 'front') { r.przedNizsza = { orient: r.orient, h: r.h, depth: r.depth }; r.orient = 'shelf'; r.depth = r.h || 100; } }));
    return geo(c2);
  };
  const gN = nizsza();
  const dvN = gN.dividers[0];
  const czN = gN.panels.filter((p) => /^Wzmocnienie/.test(p.name));
  ok('przegroda niższa: przegroda o 18 mm niżej, formatki „Wzmocnienie poziome nad przegrodą” 764 × 100 (przód i tył), innych wzmocnień brak',
    dvN.nizsza && dvN.y1 === gN.levels[0].y1 - 18 && czN.length === 2 && czN.every((p) => p.name === 'Wzmocnienie poziome nad przegrodą' && p.qty === 1 && p.a === 764 && p.b === 100),
    JSON.stringify({ dv: dvN, cz: czN.map((p) => [p.name, p.qty, p.a, p.b]) }));
  const prtN = gN.panels.find((p) => /^Przegroda pionowa/.test(p.name)) || {};
  ok('… formatka przegrody krótsza o płytę, bez trójkątów i ostrzeżenia przy przegrodzie; informacja z „Przegroda do góry”',
    prtN.a === Math.round(gN.levels[0].h - 18) && !gN.msgs.some((x) => /wzmocnienia z obu stron/.test(x.text))
    && gN.msgs.some((x) => x.level === 'info' && /Poziom 1: przegroda 1 niższa o płytę \(18 mm\) — nad nią 2 wzmocnienia przez obie kolumny.*konfirmaty 7 × 50 przez wzmocnienie w czoło przegrody.*\|przegrnizsza:0:0:off$/.test(x.text))
    && !gN.hardware.some((h) => /przy przegrodzie/.test(h.use || '')),
    JSON.stringify({ prtN, m: gN.msgs.filter((x) => /przegrod/.test(x.text)).map((x) => x.text) }));
  const nadPlan = (gN.drillPlan || []).find((q) => q.panel === 'Wzmocnienie poziome nad przegrodą');
  const konfN = gN.hardware.find((h) => h.name === 'Konfirmat 7 × 50') || {};
  ok('… plan wierceń: konfirmat przez każde wzmocnienie w czoło przegrody (oś przegrody 382 mm od lewego końca formatki, 50 mm od przodu); zamówienie: wzmocnienia 8 (przy bokach) + przegroda niższa 2',
    nadPlan && nadPlan.rows.length === 2 && nadPlan.rows.every((h) => /50 mm od przedniej krawędzi; w czole przegrody od góry/.test(h.note) && h.ys[0] === 382)
    && /wzmocnienia 8/.test(konfN.spec || '') && /przegroda niższa do wzmocnień nad nią 2/.test(konfN.spec || ''),
    JSON.stringify({ nadPlan, s: konfN.spec }));
  const gNt = nizsza('trojkaty'), gNw = nizsza('wkrety');
  const trNt = gNt.hardware.find((h) => h.name === 'Trójkąt meblarski' && /przegroda niższa/.test(h.use)) || {};
  const prNt = (gNt.drillPlan || []).filter((q) => /Przegroda 1/.test(q.panel)).flatMap((q) => q.rows).filter((h) => /wzmocnienie nad przegrodą/.test(h.kind));
  ok('… na trójkątach: 4 szt. (po 1 z każdej strony pod każdym), w planie przegrody 40 / 60 mm; na wkrętach: 4 × wkręt 4 × 30 bez konfirmatów przegrody',
    trNt.qty === 4 && prNt.length === 2 && prNt.some((h) => /od kolumny 1 40 mm, od kolumny 2 60 mm/.test(h.note))
    && /przegroda niższa 4/.test((gNw.hardware.find((h) => h.name === 'Wkręt 4 × 30') || {}).spec || '') && !/przegroda niższa/.test((gNw.hardware.find((h) => h.name === 'Konfirmat 7 × 50') || {}).spec || ''),
    JSON.stringify({ trNt, prNt, w: (gNw.hardware.find((h) => h.name === 'Wkręt 4 × 30') || {}).spec }));
  const bezNad = JSON.parse(JSON.stringify({ ...dwie, ...G.bezWienca(dwie, 18) }));
  bezNad.levels[0].cols[0].przegrodaNizsza = true;
  const gB = geo(bezNad);
  ok('… tylne zostało stojące (bez przycisku): błąd „kończy się na niej” z „Przegroda do góry”',
    gB.msgs.some((x) => x.level === 'error' && /górne wzmocnienia kończą się na niej \(stojące nr 2, stojące nr 2\)/.test(x.text) && /\|przegrnizsza:0:0:off$/.test(x.text)),
    gB.msgs.filter((x) => /przegroda 1/.test(x.text)).map((x) => x.text).join(' // '));
  const pion = G.migrateCab({ name: 'P', W: 600, H: 720, D: 560, levels: [{ h: null, cols: [{ kind: 'doors', doors: 2, w: null, shelfTargets: [null],
    rails: [{ orient: 'vertical', pos: 'top', side: 'left', h: 300, depth: 100, atDepth: 0 }] }] }] }, M0);
  const gP = geo(pion);
  ok('wzmocnienie pionowe przy boku zostaje na wkrętach 4 × 30 (4 szt.)', /wzmocnienia 1×4/.test((gP.hardware.find((h) => h.name === 'Wkręt 4 × 30') || {}).spec || '') && gP.levels[0].cols[0].rails[0].mocowanie === 'wkrety'
    && !/wzmocnienia/.test((gP.hardware.find((h) => h.name === 'Konfirmat 7 × 50') || {}).spec || ''),
    JSON.stringify({ hw: gP.hardware.filter((h) => /Wkręt|Konfirmat/.test(h.name)).map((h) => [h.name, h.qty, h.spec]), r: gP.levels[0].cols[0].rails }));
}

console.log('\n== 2026-11-15: przegroda na środek (±15), półka do półki obok, szuflady osobno, sprzęt wysoko ==');
{
  const M0 = G.defaultMaterials;
  const geo = (c) => G.computeGeo(c, M0);
  // przegroda: dwie kolumny, przeciagniecie 10 mm od srodka — na srodek
  const dw = G.migrateCab({ name: 'D', W: 800, H: 720, D: 550, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: 300, shelfTargets: [null] }, { kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] }, M0);
  const gD = geo(dw), lv = gD.levels[0], c0 = lv.cols[0], suma = c0.w + lv.cols[1].w;
  const wP = G.makWylicz(dw, gD, { u: 'przeg', li: 0, j: c0.j }, { x: c0.x0 + suma / 2 + 10 + gD.t / 2, y: 300 });
  ok('przegroda 10 mm od środka — na środek („— na środku”)', !!wP && wP.wartosc === Math.round(suma / 2) && /na środku/.test(wP.napis), wP && `${wP.wartosc} ${wP.napis}`);
  const wP2 = G.makWylicz(dw, gD, { u: 'przeg', li: 0, j: c0.j }, { x: c0.x0 + suma / 2 + 40 + gD.t / 2, y: 300 });
  ok('przegroda 40 mm od środka — bez przyciągania', !!wP2 && wP2.wartosc !== Math.round(suma / 2) && !/na środku/.test(wP2.napis), wP2 && wP2.napis);
  // polka: cel 25 mm od kursora — lapie (napis „równo z półką”)
  const pk = G.migrateCab({ name: 'P', W: 600, H: 720, D: 550, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null, null] }] }] }, M0);
  const gK = geo(pk), colK = gK.levels[0].cols[0], a = colK.openings[0];
  const yc = a.from + 200 + gK.ts / 2;
  const wK = G.makWylicz(pk, gK, { u: 'polka', li: 0, j: colK.j, k: 0, lapP: [{ y: yc, nazwa: 'Szafka obok' }] }, { x: 100, y: pk.H - (yc + 25) });
  ok('półka 25 mm od półki obok — staje równo („równo z półką”)', !!wK && wK.wartosc === 200 && wK.rowno && /równo z półką/.test(wK.napis), wK && `${wK.wartosc} ${wK.napis}`);
  const wK2 = G.makWylicz(pk, gK, { u: 'polka', li: 0, j: colK.j, k: 0, lapP: [{ y: yc, nazwa: 'Szafka obok' }] }, { x: 100, y: pk.H - (yc + 80) });
  ok('półka 80 mm od półki obok — bez przyciągania', !!wK2 && !wK2.rowno, wK2 && wK2.napis);
  // szuflady na cala szafke: wpisana dolna — roznice bierze najwyzsza, srodkowa bez zmian
  const sz = G.migrateCab({ name: 'S', W: 600, H: 720, D: 550, levels: [{ h: null, cols: [{ kind: 'drawers', w: null, drawers: [{ h: 'auto' }, { h: 'auto' }, { h: 'auto' }] }] }] }, M0);
  const gS = geo(sz), drS = [...gS.levels[0].cols[0].drawers].sort((x, y) => x.i - y.i).map((d) => Math.round(d.h));
  const wS = G.makSzuflWys(sz, gS, 0, gS.levels[0].cols[0].j, 0, drS[0] + 40);
  const sz2 = JSON.parse(JSON.stringify(sz)); if (wS) wS.zmien(sz2);
  const drS2 = [...geo(sz2).levels[0].cols[0].drawers].sort((x, y) => x.i - y.i).map((d) => Math.round(d.h));
  ok('szuflada 1 +40: środkowa bez zmian, najwyższa −40 (każda osobno)', !!wS && drS2[0] === drS[0] + 40 && drS2[1] === drS[1] && drS2[2] === drS[2] - 40, `${drS} → ${drS2}`);
  ok('kto przejmuje różnicę: „najwyzsza”', G.makSzuflKto(sz, gS, 0, gS.levels[0].cols[0].j, 0) === 'najwyzsza');
  // mikrofala wysoko — uwaga (szafka wolnostojaca na nozkach)
  const sl = G.migrateCab({ name: 'Słupek', W: 600, H: 2000, D: 550, slupek: true, legs: { on: true, height: 100 }, levels: [{ h: 1250, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] },
    { h: 373, cols: [{ kind: 'doors', doors: 0, w: null, shelfTargets: [null], sprzet: { typ: 'mikrofala' } }] }, { h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] }, M0);
  const pr = G.loadProject({ name: 'P', active: 0, prices: {}, runs: [], items: [{ cab: sl, mat: M0, runId: null }] });
  const mw = G.sprzetWysokoMsgs(pr, 0);
  ok('mikrofala z dołem ponad 1300 — „Mikrofala wysoko”', mw.some((m) => m.level === 'warn' && /Mikrofala wysoko — dół \d+ mm od podłogi/.test(m.text)), JSON.stringify(mw));
  /* slupek z 3 sprzetami — ostrzezenie (uzytkownik 2026-12-15: „raczej nie powinno być więcej niż 2”, „Tak, ostrzeżenie”);
     2 sprzety — bez uwagi */
  const lvSp = (typ, h) => ({ h, cols: [{ kind: 'doors', doors: 0, w: null, shelfTargets: [null], sprzet: { typ } }] });
  const lvDr = (h) => ({ h, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] });
  const s3 = G.migrateCab({ name: 'Słupek 3', W: 600, H: 2200, D: 560, slupek: true, legs: { on: true, height: 100 },
    levels: [lvDr(300), lvSp('piekarnik', 590), lvSp('mikrofala', 373), lvSp('ekspres', 455), lvDr(null)] }, M0);
  const w3 = geo(s3).msgs.filter((m) => /W słupku \d+ sprzęt/.test(m.text));
  ok('słupek z 3 sprzętami — ostrzeżenie „W słupku 3 sprzęty … najwyżej 2”', w3.length === 1 && w3[0].level === 'warn'
    && /W słupku 3 sprzęty \(piekarnik, mikrofala, ekspres\) — w jednym słupku najwyżej 2/.test(w3[0].text), JSON.stringify(w3));
  const s2 = JSON.parse(JSON.stringify(s3)); s2.levels.splice(3, 1);
  ok('słupek z 2 sprzętami — bez ostrzeżenia o liczbie', !geo(s2).msgs.some((m) => /W słupku \d+ sprzęt/.test(m.text)));
  /* zabudowa lodowki (uzytkownik 2026-12-15: „tylko boki i górę i wzmocnienie z tyłu na dole w pionie … 1 lub 2 drzwi”, „Bez cokołu,
     drzwi nisko”, „B: wnęka z karty lodówki”, „10 mm”, „100 mm”); lodowka do zabudowy w slupku — ostrzezenie z przyciskiem `lodzabud` */
  const zl = G.makeFromTemplate('zabudowa-lodowki'), gZ = geo(zl);
  ok('zabudowa lodówki: 600 × 1799, bez dna, pleców, cokołu i nóżek, jedna kolumna z lodówką', !!zl.zabudowaLodowki && zl.W === 600 && zl.H === 1799
    && zl.back === 'none' && zl.joints.botL === 'none' && zl.joints.botR === 'none' && !zl.plinth.on && !zl.legs.on && zl.levels.length === 1
    && zl.levels[0].cols.length === 1 && zl.levels[0].cols[0].sprzet.typ === 'lodowka', JSON.stringify([zl.W, zl.H, zl.back, zl.joints, zl.plinth.on, zl.legs.on]));
  const wzZ = (zl.levels[0].cols[0].rails || [])[0];
  ok('zabudowa lodówki: pionowe wzmocnienie 100 mm z tyłu na dole', !!wzZ && wzZ.orient === 'front' && wzZ.pos === 'bottom' && wzZ.fromBack && wzZ.h === 100, JSON.stringify(wzZ));
  const uwZ = gZ.msgs.filter((m) => m.level === 'error' || m.level === 'warn');
  ok('zabudowa lodówki: bez błędów i ostrzeżeń (wnęka 1781 z karty lodówki)', uwZ.length === 0, JSON.stringify(uwZ.map((m) => m.text)));
  // luz u dołu 10 mm dozwolony tylko w zabudowie lodówki (odstęp od podłogi); więcej — dalej ostrzeżenie, w zwykłej szafce — jak było
  const luzD = (c, v) => geo({ ...JSON.parse(JSON.stringify(c)), gaps: { ...c.gaps, bottom: v } }).msgs.filter((m) => m.level === 'warn' && /^Luz u dołu/.test(m.text)).map((m) => m.text);
  ok('zabudowa lodówki: luz u dołu 12 mm — ostrzeżenie (granica 10)', luzD(zl, 12).length === 1 && /maksimum 10 mm/.test(luzD(zl, 12)[0]), JSON.stringify(luzD(zl, 12)));
  ok('zwykła szafka: luz u dołu 10 mm — ostrzeżenie jak dawniej (granica 5)', luzD(G.makeFromTemplate('stojaca'), 10).length === 1, JSON.stringify(luzD(G.makeFromTemplate('stojaca'), 10)));
  const drZ = gZ.doors.filter((d) => d.type === 'door');
  ok('front lodówki: dół 10 mm nad podłogą, góra 3 mm pod górą zabudowy', drZ.length === 1 && Math.round(drZ[0].y) === 10 && Math.round(drZ[0].y + drZ[0].h) === 1799 - 3,
    JSON.stringify(drZ.map((d) => [d.y, d.h])));
  const PZ = G.loadProject({ name: 'P', active: 0, prices: {}, runs: [], items: [{ cab: zl, mat: M0, runId: null }] });
  const fZ = G.projectParts(PZ).flatMap((g) => g.panels.map((x) => x.name));
  ok('formatki zabudowy: boki, wieniec, wzmocnienie; bez dna i pleców', fZ.some((n) => /^Bok/.test(n)) && fZ.some((n) => /^Wieniec/.test(n))
    && fZ.some((n) => /zmocnienie/.test(n)) && !fZ.some((n) => /^Dno|^Plecy/.test(n)), JSON.stringify(fZ));
  const sLod = G.migrateCab({ name: 'Słupek lodówka', W: 600, H: 2000, D: 567, slupek: true, plinth: { on: true, height: 100, mode: 'under' },
    levels: [lvDr(87), { h: 1781, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null], sprzet: { typ: 'lodowka', fronty: 2, dolny: 700, montaz: 'staly' } }] },
      { h: null, cols: [{ kind: 'doors', doors: 2, w: null, shelfTargets: [null] }] }] }, M0);
  const wL = geo(sLod).msgs.filter((m) => /Lodówka w słupku/.test(m.text));
  ok('lodówka do zabudowy w słupku — ostrzeżenie z przyciskiem „Zamień na zabudowę lodówki”', wL.length === 1 && wL[0].level === 'warn' && /\|lodzabud$/.test(wL[0].text), JSON.stringify(wL));
  const zS = G.zabLodUstaw(JSON.parse(JSON.stringify(sLod)), 18, G.lodowkaWSlupku(sLod));
  const spS = zS.levels[0].cols[0].sprzet;
  ok('„Zamień na zabudowę lodówki”: zabudowa, ustawienia lodówki zostają (2 fronty, dolny 700, na stałe), bez ostrzeżenia',
    !!zS.zabudowaLodowki && zS.H === 1799 && zS.levels.length === 1 && spS.fronty === 2 && spS.dolny === 700 && spS.montaz === 'staly'
    && !geo(zS).msgs.some((m) => /Lodówka w słupku/.test(m.text)), JSON.stringify([zS.H, zS.levels.length, spS]));
  /* lodowka wolnostojaca we wnece slupka (uzytkownik 2026-12-15, 6 runda: „Ostrzeżenie że nie powinna być w słupku tylko w zabudowie
     do lodówki i wtedy są opcje że z drzwiami lub bez drzwi ale domyślnie bez drzwi”) — ostrzezenie z przyciskiem, zabudowa bez drzwi */
  const sWolna = JSON.parse(JSON.stringify(sLod)); sWolna.levels[1].cols[0].sprzet = { typ: 'lodowka', montaz: 'brak' };
  const wW = geo(sWolna).msgs.filter((m) => /Lodówka wolnostojąca w słupku/.test(m.text));
  ok('lodówka wolnostojąca w słupku — ostrzeżenie „nie powinna stać w słupku” z przyciskiem, wnęka 700 × 1950',
    wW.length === 1 && wW[0].level === 'warn' && /\|lodzabud$/.test(wW[0].text) && /bez drzwi/.test(wW[0].text) && /wnęka 700 × 1950 mm/.test(wW[0].text), JSON.stringify(wW.map((m) => m.text)));
  const zW = G.zabLodUstaw(JSON.parse(JSON.stringify(sWolna)), 18, G.lodowkaWSlupku(sWolna)), gZW = geo(zW);
  const uwZW = gZW.msgs.filter((m) => m.level === 'error' || m.level === 'warn');
  ok('zamiana wolnostojącej: zabudowa bez drzwi 736 × 1968 (lodówka 600 × 1850 + 50 z boków, 100 nad nią), bez błędów i ostrzeżeń',
    !!zW.zabudowaLodowki && zW.W === 736 && zW.H === 1968 && zW.levels[0].cols[0].sprzet.montaz === 'brak' && uwZW.length === 0
    && !gZW.doors.some((d) => d.type === 'door'), JSON.stringify([zW.W, zW.H, uwZW.map((m) => m.text)]));
  // opcja „z drzwiami”: front ślizgowo — zabudowa wraca do wnęki lodówki do zabudowy (600 × 1799), front od 10 mm nad podłogą
  const zD = JSON.parse(JSON.stringify(zW)); delete zD.levels[0].cols[0].sprzet.montaz; G.zabLodRozmiar(zD, 18);
  const uwZD = geo(zD).msgs.filter((m) => m.level === 'error' || m.level === 'warn');
  ok('zabudowa: bez drzwi → z drzwiami — 600 × 1799, bez błędów; z powrotem bez drzwi — 736 × 1968', zD.W === 600 && zD.H === 1799 && uwZD.length === 0
    && (() => { const z = JSON.parse(JSON.stringify(zD)); z.levels[0].cols[0].sprzet.montaz = 'brak'; G.zabLodRozmiar(z, 18); return z.W === 736 && z.H === 1968; })(),
    JSON.stringify([zD.W, zD.H, uwZD.map((m) => m.text)]));
  ok('zabudowa z palety — dalej z frontem (lodówka do zabudowy, 600 × 1799)', zl.W === 600 && zl.H === 1799 && !zl.levels[0].cols[0].sprzet.montaz);
  // lodówka i piekarnik w jednym słupku: zamiana zdjęłaby piekarnik — ostrzeżenie bez przycisku, z prośbą o przeniesienie
  const sDwa = JSON.parse(JSON.stringify(sLod)); sDwa.levels[0] = { h: 590, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null], sprzet: { typ: 'piekarnik' } }] };
  const wD = geo(sDwa).msgs.filter((m) => /Lodówka w słupku/.test(m.text));
  ok('lodówka z piekarnikiem w słupku — ostrzeżenie bez przycisku: „przenieś go najpierw do innego słupka”', wD.length === 1 && !/\|lodzabud/.test(wD[0].text)
    && /W słupku jest też piekarnik — przenieś go najpierw do innego słupka/.test(wD[0].text), JSON.stringify(wD.map((m) => m.text)));
  /* pod sprzetem w slupku mniej niz 100 mm (uzytkownik 2026-12-15, 6 runda: „ostrzeżenie że się nic nie zmieści i propozycja
     sprzęt na dno lub sprzęt wyżej tak żeby się zmieściła 1 szuflada”) — ostrzezenie z dwoma przyciskami zamiast ogolnego */
  const sMalo = G.migrateCab({ name: 'Słupek P', W: 600, H: 2000, D: 567, slupek: true, legs: { on: true, height: 100 }, plinth: { on: false, height: 100, mode: 'under' },
    levels: [lvDr(64), { h: 590, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null], sprzet: { typ: 'piekarnik' } }] },
      { h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] }, M0);
  const gM = geo(sMalo), wM = gM.msgs.filter((m) => /Pod sprzętem/.test(m.text));
  ok('pod piekarnikiem 64 mm — ostrzeżenie „nic się tam nie zmieści” z „sprzetdno” i „sprzet1sz”, bez ogólnego „Poziom 1 ma tylko”',
    wM.length === 1 && wM[0].level === 'warn' && /Pod sprzętem \(piekarnik\) zostaje 64 mm — nic się tam nie zmieści/.test(wM[0].text)
    && /\|sprzetdno:0\|sprzet1sz:0$/.test(wM[0].text) && !gM.msgs.some((m) => /Poziom 1 ma tylko/.test(m.text)), JSON.stringify(gM.msgs.map((m) => m.text)));
  const sOk = JSON.parse(JSON.stringify(sMalo)); sOk.levels[0].h = 114;
  ok('pod piekarnikiem 114 mm — bez tego ostrzeżenia', !geo(sOk).msgs.some((m) => /Pod sprzętem/.test(m.text)));
  const dno = JSON.parse(JSON.stringify(sMalo)); G.makSlupekBezWypelnienia(gM, 0)(dno);
  const gDno = geo(dno);
  ok('„Sprzęt na dno słupka”: piekarnik na poziomie 1 (na dnie), wnęka 590, bez ostrzeżenia', dno.levels.length === 2 && !!dno.levels[0].cols[0].sprzet
    && dno.levels[0].h === 590 && dno.levels[1].h == null && !gDno.msgs.some((m) => /Pod sprzętem|Poziom \d+ ma tylko/.test(m.text)),
    JSON.stringify([dno.levels.map((l) => l.h), gDno.msgs.map((m) => m.text)]));
  const j1 = JSON.parse(JSON.stringify(sMalo)); G.makSlupekJednaSzuflada(gM, 0, 'vbox')(j1);
  const gJ1 = geo(j1), uwJ1 = gJ1.msgs.filter((m) => m.level === 'error' || (m.level === 'warn' && /Pod sprzętem|Poziom|szuflad/i.test(m.text)));
  ok('„Sprzęt wyżej — 1 szuflada”: pod piekarnikiem 1 szuflada, światło 100 mm, piekarnik wyżej o 36 mm, bez błędów', j1.levels.length === 3
    && j1.levels[0].cols[0].kind === 'drawers' && j1.levels[0].cols[0].drawers.length === 1 && Math.round(gJ1.levels[0].h) === 100
    && Math.round(gJ1.levels[1].y0 - gM.levels[1].y0) === 36 && uwJ1.length === 0, JSON.stringify([gJ1.levels.map((l) => Math.round(l.h)), uwJ1.map((m) => m.text)]));
}

console.log('\n== 2026-11-15: sufit ściany, blenda i dół szafki górnej ==');
{
  const runs = [{ id: 'r1', tier: 'dolny', ceiling: 2500 }, { id: 'g1', tier: 'gorny', wall: 'r1', ceiling: null }, { id: 'r2', tier: 'dolny', ceiling: null }];
  ok('sufit z ciągu dolnego działa dla górnego tej ściany', G.sufitSciany({ runs }, runs[1]) === 2500 && G.sufitSciany({ runs }, runs[0]) === 2500 && G.sufitSciany({ runs }, runs[2]) === null);
  ok('blendaH: wyłączona — 0, włączona — wysokość', G.blendaH({ topFiller: { on: false, height: 100 } }) === 0 && G.blendaH({ topFiller: { on: true, height: 120 } }) === 120);
  const M0 = G.defaultMaterials;
  const c = G.migrateCab({ name: 'G', W: 400, H: 720, D: 320, topFiller: { on: true, height: 100 }, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] }, M0);
  const g = G.computeGeo(c, M0);
  const wB = G.makWylicz(c, g, { u: 'blenda', lapB: [{ h: 300, nazwa: 'sufit', opis: 'do sufitu' }] }, { x: 100, y: -280 });
  ok('blenda 20 mm od sufitu — łapie („blenda 300 — do sufitu”)', !!wB && wB.wartosc === 300 && wB.rowno && /blenda 300 — do sufitu/.test(wB.napis), wB && wB.napis);
  const wB2 = G.makWylicz(c, g, { u: 'blenda', lapB: [{ h: 300, nazwa: 'sufit', opis: 'do sufitu' }] }, { x: 100, y: -200 });
  ok('blenda 100 mm od sufitu — co 10 mm (200)', !!wB2 && wB2.wartosc === 200 && !wB2.rowno, wB2 && wB2.napis);
  const wD = G.makWylicz(c, g, { u: 'dol', lapD: [], dol0: 1358 }, { x: 100, y: 720 - 100 });
  const c2 = JSON.parse(JSON.stringify(c)); if (wD) wD.zmien(c2);
  ok('dół +100: „dół 1458 od podłogi”, wysokość 620, własny dół 100', !!wD && /dół 1458 od podłogi/.test(wD.napis) && c2.H === 620 && c2.dolGorny === 100, wD && `${wD.napis} ${c2.H} ${c2.dolGorny}`);
}

console.log('\n== 2026-11-15: Sevroll Blendo — cokół i blenda nad szafką ==');
{
  const M0 = G.defaultMaterials;
  const base = { name: 'B', W: 800, H: 720, D: 550, legs: { on: true, height: 100 }, plinth: { on: true, height: 100, setback: 0 },
    levels: [{ h: null, cols: [{ kind: 'doors', doors: 2, w: null, shelfTargets: [null] }] }] };
  const hw = (c) => G.computeGeo(G.migrateCab(c, M0), M0).hardware;
  const kl = hw(base), bl = hw({ ...base, plinth: { ...base.plinth, mocowanie: 'blendo' } });
  const ile = (h, n) => h.filter((x) => x.name === n).reduce((a, x) => a + x.qty, 0);
  ok('cokół domyślnie na klipsach (bez Blendo)', ile(kl, 'Złączka do cokołu') > 0 && ile(kl, 'Złącze Sevroll Blendo 07025') === 0, JSON.stringify(kl.filter((x) => /cokoł|Blendo/i.test(x.name + x.use))));
  ok('cokół na Blendo 800: 3 komplety (co ok. 600, 50 od końców), bez klipsów', ile(bl, 'Złącze Sevroll Blendo 07025') === 3 && ile(bl, 'Złączka do cokołu') === 0,
    JSON.stringify(bl.filter((x) => /Blendo|cokoł/i.test(x.name + x.use)).map((x) => [x.name, x.qty, x.spec])));
  ok('blendoIle: 400 → 2, 600 → 2, 1200 → 3, 2400 → 5', G.blendoIle(400) === 2 && G.blendoIle(600) === 2 && G.blendoIle(1200) === 3 && G.blendoIle(2400) === 5,
    [400, 600, 1200, 2400].map(G.blendoIle).join(','));
  const tb = hw({ ...base, topFiller: { on: true, height: 120, mocowanie: 'blendo' } }), tz = hw({ ...base, topFiller: { on: true, height: 120 } }),
    tk = hw({ ...base, topFiller: { on: true, height: 120, mocowanie: 'klipsy' } });
  ok('blenda nad szafką domyślnie na Blendo (3 komplety)', ile(tb, 'Złącze Sevroll Blendo 07025') === 3 && ile(tz, 'Złącze Sevroll Blendo 07025') === 3);
  ok('blenda „nóżki i klipsy (jak cokół)”: +2 nóżki ok. 120 mm i +2 klipsy, bez Blendo', ile(tk, 'Złącze Sevroll Blendo 07025') === 0
    && ile(tk, 'Nóżka regulowana') === ile(kl, 'Nóżka regulowana') + 2 && ile(tk, 'Złączka do cokołu') === ile(kl, 'Złączka do cokołu') + 2,
    JSON.stringify(tk.filter((x) => /Nóżka|Złączka|Blendo/.test(x.name)).map((x) => [x.name, x.qty, x.spec])));
}

console.log('\n== 2026-11-15: blenda przy ścianie (pozycja ciągu bez korpusu) ==');
{
  const M0 = G.defaultMaterials;
  const bl = (o) => G.migrateCab({ name: 'Blenda przy ścianie', W: 200, H: 720, D: 550, legs: { on: true, height: 100 }, plinth: { on: true, height: 100, setback: 0 },
    sprzetCiagu: { typ: 'blenda', strona: 'prawa', auto: true, pas: 0, ...o }, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] }, M0);
  const g0 = G.computeGeo(bl({}), M0), g1 = G.computeGeo(bl({ pas: 100 }), M0);
  const nm = (g) => g.panels.map((x) => x.name);
  ok('bez pasa: formatka „Blenda przy ścianie” (196 × 714) i cokół, bez korpusu; trójkąty do boku', g0.bezKorpusu && nm(g0).includes('Blenda przy ścianie') && !nm(g0).some((n) => /Bok|Dno|Wieniec/.test(n))
    && g0.hardware.some((h) => h.name === 'Trójkąt meblarski') && g0.sprzetCiagu.blendaSc, JSON.stringify(g0.panels.map((x) => [x.name, x.a, x.b])));
  ok('z pasem 100: „Pas blendy” 100 mm z płyty korpusu, wkręty 4 × 30 od środka szafki, pas przy lewej krawędzi (szafka z lewej)', nm(g1).includes('Pas blendy')
    && g1.panels.find((x) => x.name === 'Pas blendy').b === 100 && g1.hardware.some((h) => h.name === 'Wkręt 4 × 30') && g1.sprzetCiagu.pasRect.x0 === 0, JSON.stringify(g1.sprzetCiagu.pasRect));
}

console.log('\n== 2026-11-16: drzwi przesuwne GTV NOVO S (wzory z instrukcji, formatki, okucia, waga, dostęp do kolumn) ==');
{
  const M0 = G.defaultMaterials;
  // wzory instrukcji GTV NOVO S (18), s. 23: SD = (SO − 3 + k·34)/n (ze szczotka), WD = WO − 40, SW = SD − 36, WW = WD − 3, DLP = SD − 52
  const w2 = G.przesuwneWymiary(1964, 2364, {}), w3 = G.przesuwneWymiary(1964, 2364, { n: 3 }), w4 = G.przesuwneWymiary(1964, 2364, { n: 4 }), wb = G.przesuwneWymiary(1964, 2364, { szczotka: false });
  ok('2 skrzydła, otwór 1964 × 2364: SD 997, WD 2324, SW 961, WW 2321, DLP 945', w2.n === 2 && w2.SD === 997 && w2.WD === 2324 && w2.SW === 961 && w2.WW === 2321 && w2.DLP === 945, JSON.stringify(w2));
  ok('3 skrzydła: SD = (1964 − 3 + 2·34)/3 = 676', w3.n === 3 && w3.SD === 676, String(w3.SD));
  ok('4 skrzydła (symetrycznie — jak 2 na pół otworu): SD = (982 − 3 + 34)/2 = 506', w4.n === 4 && w4.SD === 506, String(w4.SD));
  ok('bez szczotki: SD = (1964 + 34)/2 = 999', wb.SD === 999, String(wb.SD));
  ok('skrzydła na torach: 2 — tylne z lewej; 3 — środkowe z tyłu; zakładka 34', w2.skrzydla[0].tor === 1 && w2.skrzydla[1].tor === 0 && w2.skrzydla[0].x1 - w2.skrzydla[1].x0 === 30
    && w3.skrzydla.map((q) => q.tor).join() === '0,1,0', JSON.stringify(w2.skrzydla));
  ok('liczba skrzydeł sama: do 2000 — 2, do 3000 — 3, wyżej — 4', G.przesuwneLiczba(1964) === 2 && G.przesuwneLiczba(2500) === 3 && G.przesuwneLiczba(3600) === 4 && G.przesuwneLiczba(3600, 3) === 3);
  ok('tor GTV: 1964 → 2350, 2400 → 3000, 6000 → 6000, 6001 i 7000 → brak', G.przesuwneTor(1964) === 2350 && G.przesuwneTor(2400) === 3000 && G.przesuwneTor(6000) === 6000 && G.przesuwneTor(6001) === null && G.przesuwneTor(7000) === null);
  const szafa = (o = {}, cols) => G.migrateCab({ name: 'Szafa', W: 2000, H: 2400, D: 600, plinth: { on: true, height: 100 }, legs: { on: false }, przesuwne: { on: true, ...o },
    levels: [{ h: null, cols: cols || [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null, null, null] }, { kind: 'doors', doors: 1, w: null, shelfTargets: [null, 300], drazki: [0] }] }] }, M0);
  const g = G.computeGeo(szafa(), M0), ile = (n) => g.hardware.filter((h) => h.name === n).reduce((a, h) => a + h.qty, 0);
  const wyp = g.panels.find((x) => x.name === 'Wypełnienie drzwi przesuwnych');
  ok('szafa 2000 × 2400: wypełnienie 2 × 2321 × 961 z płyty frontu, bez okleiny', wyp && wyp.qty === 2 && wyp.a === 2321 && wyp.b === 961 && !Object.values(wyp.edges || {}).some(Boolean), JSON.stringify(wyp));
  ok('bez drzwi na zawiasach i bez zawiasów', !(g.doors || []).some((d) => d.type === 'door') && !g.hardware.some((h) => /Zawias/.test(h.name)));
  ok('okucia: tor górny i dolny 2350, 4 rączki, 4 wózki, 4 prowadniki, szczotka', ile('Tor górny GTV') === 1 && ile('Tor dolny EVO') === 1 && ile('Rączka NOVO S') === 4 && ile('Wózek dolny EVO') === 4
    && ile('Prowadnik górny 18 mm') === 4 && ile('Szczotka odbojowa 14,5 × 4') === 2 && /2 ?350/.test(g.hardware.find((h) => h.name === 'Tor górny GTV').spec));
  ok('półki cofnięte o 80 za tory (głębokość półki ≤ korpus − 80)', g.shelfDepth <= g.carcassDepth - 80 && g.dividerDepth <= g.carcassDepth - 80, `${g.shelfDepth} / ${g.dividerDepth} / ${g.carcassDepth}`);
  ok('geo.przesuwne: 2 skrzydła na wózkach nad torem dolnym, w strefie 8–52 mm od lica', g.przesuwne.n === 2 && g.przesuwne.skrzydla.every((q) => q.z0 >= 8 && q.z1 <= 8 + 24 + 20), JSON.stringify(g.przesuwne.skrzydla));
  const gc = G.computeGeo(G.migrateCab({ ...szafa(), W: 4200, H: 2700 }, M0), M0);
  ok('4200 × 2700 — sama 4 skrzydła, bez błędu wagi', gc.przesuwne.n === 4 && !gc.msgs.some((m) => /waży/.test(m.text)), `${gc.przesuwne.n} ${gc.przesuwne.kg} kg`);
  const gw = G.computeGeo(G.migrateCab({ ...szafa({ n: 2 }), W: 3000, H: 2700 }, M0), M0);
  ok('3000 × 2700 na 2 skrzydłach — za ciężkie (> 50 kg) albo za szerokie: uwaga z przyciskiem „3 skrzydła”', gw.msgs.some((m) => m.level !== 'info' && /\|przesn:3/.test(m.text)), gw.msgs.filter((m) => /przesn/.test(m.text)).map((m) => m.text).join(' / '));
  // kolumna z szufladami pod dwoma skrzydłami (przegroda nie na styku) — ostrzeżenie
  const gs = G.computeGeo(szafa({}, [{ kind: 'doors', doors: 1, w: 600, shelfTargets: [null, null] }, { kind: 'drawers', w: null, drawers: [{ h: 'auto' }, { h: 'auto' }], shelfTargets: [null] }]), M0);
  ok('szuflady pod dwoma skrzydłami — ostrzeżenie „szuflada się nie wysunie”', gs.msgs.some((m) => m.level === 'warn' && /szuflada się nie wysunie/.test(m.text)), gs.msgs.filter((m) => /Kolumna/.test(m.text)).map((m) => m.text).join(' / '));
  const gr = G.computeGeo(szafa(), M0);
  ok('kolumny równo ze skrzydłami (przegroda na środku) — bez uwagi o dostępie', !gr.msgs.some((m) => /wypada pod dwoma skrzydłami/.test(m.text)));
  // sufit: szafa w ciągu ze ścianą 2600
  const run = { id: 'r1', name: 'S', tier: 'dolny', ceiling: 2600, mountY: 0 }, it = (H, D = 600, legs = false) => ({ runId: 'r1', mat: M0, cab: { ...szafa(), H, D, legs: { on: legs, height: 100 } } });
  const sm = (H, D, legs) => G.sufitSzafyMsgs({ runs: [run], items: [it(H, D, legs)] }, 0).map((m) => m.level + ':' + m.text);
  ok('sufit 2600, cokół 100, H 2400: info „może sięgać sufitu” z przyciskiem', sm(2400).some((t) => /^info:.*zostaje 100 mm do sufitu.*\|szafasufit:0/.test(t)), sm(2400).join(' / '));
  ok('H 2497 (luz 3): ostrzeżenie „zostaw co najmniej 5 mm”', sm(2497).some((t) => /^warn:.*co najmniej 5 mm/.test(t)), sm(2497).join(' / '));
  ok('H 2550: błąd „nie zmieści się o 50 mm”', sm(2550).some((t) => /^error:.*nie zmieści się o 50 mm/.test(t)), sm(2550).join(' / '));
  ok('H 2495, D 800: przekątna 2620 > 2600 — „skręcaj na stojąco”', sm(2495, 800).some((t) => /^info:.*przekątna boku 2 ?620 mm.*na stojąco/.test(t)), sm(2495, 800).join(' / '));
  ok('H 2495, D 600 bez nóżek: przekątna 2566 — bez uwagi o montażu', !sm(2495, 600).some((t) => /przekątna/.test(t)), sm(2495, 600).join(' / '));
  ok('bez sufitu: info „podaj wysokość ściany”', G.sufitSzafyMsgs({ runs: [{ ...run, ceiling: null }], items: [it(2400)] }, 0).some((m) => /podaj wysokość ściany/.test(m.text)));
}

console.log('\n== 2026-11-17: odsunięcie jednego skrzydła (2, 3 i 4 skrzydła — za / przed sąsiednie, bez mijania na tym samym torze) ==');
{
  const M0 = G.defaultMaterials;
  const w2 = G.przesuwneWymiary(1964, 2364, {}), w3 = G.przesuwneWymiary(1964, 2364, { n: 3 }), w4 = G.przesuwneWymiary(1964, 2364, { n: 4 });
  const o = (w) => w.skrzydla.map((q) => { const r = G.przesuwneOdsun(w, q.i); return `${r.x}:${r.x0}-${r.x1}`; }).join(' ');
  ok('2 skrzydła: lewe za prawe (x 967, odsłania 0–967), prawe przed lewe (x 0, odsłania 997–1964)', o(w2) === '967:0-967 0:997-1964', o(w2));
  ok('3 skrzydła: skrajne na przednim torze stają na drugim skrajnym (x 612 / 676), środkowe w lewo za lewe — każde odsłania 612', o(w3) === '612:0-612 0:676-1288 676:1352-1964', o(w3));
  ok('4 skrzydła: każde za / przed sąsiada ze swojej połowy — odsłania 476', o(w4) === '476:0-476 0:506-982 1458:982-1458 982:1488-1964', o(w4));
  ok('dostęp do kolumn liczony z tego samego odsunięcia', JSON.stringify(G.przesuwneOdslania(w3).map((q) => [q.x0, q.x1])) === '[[0,612],[676,1288],[1352,1964]]');
  const szafa = (o2) => G.migrateCab({ name: 'Szafa', W: 2000, H: 2400, D: 600, plinth: { on: true, height: 100 }, legs: { on: false }, przesuwne: { on: true, ...o2 },
    levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null, null] }, { kind: 'doors', doors: 1, w: null, shelfTargets: [null, 300], drazki: [0] }] }] }, M0);
  const g0 = G.computeGeo(szafa({}), M0), g1 = G.computeGeo(szafa({ odsun: 1 }), M0), g9 = G.computeGeo(szafa({ odsun: 5 }), M0), x0i = g1.interior.x0;
  ok('odsun 1 (prawe): skrzydło na x 0 światła, oznaczone, reszta na miejscu', g1.przesuwne.skrzydla[1].x === Math.round(x0i) && g1.przesuwne.skrzydla[1].odsuniete && g1.przesuwne.skrzydla[0].x === g0.przesuwne.skrzydla[0].x
    && g1.przesuwne.odsun && g1.przesuwne.odsun.i === 1, JSON.stringify(g1.przesuwne.skrzydla.map((q) => [q.x, q.odsuniete])));
  ok('odsunięcie nie zmienia formatek ani okuć', JSON.stringify(g1.panels) === JSON.stringify(g0.panels) && JSON.stringify(g1.hardware) === JSON.stringify(g0.hardware));
  ok('odsun spoza liczby skrzydeł — wszystkie zamknięte', !g9.przesuwne.odsun && !g9.przesuwne.skrzydla.some((q) => q.odsuniete));
}

console.log('\n== 2026-11-16: szuflady za drzwiami przesuwnymi (zabudowa pod szuflady jak u użytkownika: boki + wieniec, cofnięta 80, szyna 18 nad dnem, podfrez, opcja V-BOX 127) ==');
{
  const M0 = G.defaultMaterials;
  const szafa = (cols, o = {}) => G.migrateCab({ name: 'Szafa', W: 2000, H: 2400, D: 600, plinth: { on: true, height: 100 }, legs: { on: false }, przesuwne: { on: true, ...o },
    levels: [{ h: null, cols }] }, M0);
  const polki = { kind: 'doors', doors: 1, w: null, shelfTargets: [null, null, null] };
  // kolumna 2: na dole poziom kolumny z 2 szufladami (441 mm), nad nim drazek i polka 300
  const kol2 = (sz = {}) => ({ kind: 'doors', doors: 1, w: null, shelfTargets: [441, null, 300], drazki: [1], podzial: [0],
    segmenty: [{ kind: 'drawers', drawers: [{ h: 'auto', front: null, handle: true }, { h: 'auto', front: null, handle: true }], ...sz }, null] });
  const g = G.computeGeo(szafa([polki, kol2()]), M0), dr = g.doors.filter((d) => d.type === 'drawer'), p = g.przesuwne;
  const x0i = g.interior.x0, bz = p.listwy || [];
  ok('2 szuflady: fronty wewnętrzne, cofnięte o 80 mm, z podfrezem (bez uchwytów)', dr.length === 2 && dr.every((d) => d.inset && d.cof === 80 && d.podfrez && !d.handle), JSON.stringify(dr.map((d) => [d.x, d.w, d.y, d.h, d.cof, d.podfrez, d.handle])));
  ok('najniższa prowadnica 18 mm nad dnem, front 13 mm (5 mm poniżej prowadnicy)', dr[0].dr.rail.y0 === Math.round(g.interior.y0 + 18) && dr[0].y === Math.round(g.interior.y0 + 13), `${dr[0].dr.rail.y0} / ${dr[0].y}`);
  ok('bok V-BOX „auto” — najwyższy, jaki się zmieści (178 przy froncie 194)', dr.every((d) => d.dr.hClass === 178), dr.map((d) => d.dr.hClass).join(','));
  const gn = G.computeGeo(szafa([polki, kol2()], { niskieSzuflady: true }), M0), drn = gn.doors.filter((d) => d.type === 'drawer');
  ok('opcja „niski bok” szafy przesuwnej — V-BOX 127 (jak u użytkownika)', drn.length === 2 && drn.every((d) => d.dr.hClass === 127), drn.map((d) => d.dr.hClass).join(','));
  ok('fronty równe (pas 441), bez uwagi o 1 mm', dr[0].h === dr[1].h && !g.msgs.some((m) => /różnią się o/.test(m.text)), dr.map((d) => d.h).join(','));
  ok('zabudowa: bok 18 mm tylko przy przegrodzie (lewa ścianka kolumny 2), cofnięty 80, od dna do wieńca szuflad; przy boku szafy — prowadnica na boku', bz.length === 1 && bz[0].side === 'left'
    && bz.every((q) => q.t === 18 && q.z0 === 80 && q.y0 === Math.round(g.interior.y0) && q.y1 === Math.round(g.interior.y0 + 441)), JSON.stringify(bz));
  ok('front szuflady ≥ 5 mm od krawędzi odsuniętego skrzydła', dr.every((d) => d.x - x0i >= p.SD + 5), `${dr[0].x - x0i} vs ${p.SD}`);
  const pl = g.panels.find((x) => /^Bok zabudowy szuflad/.test(x.name));
  ok('formatka „Bok zabudowy szuflad — kolumna 2” 1 szt. z płyty korpusu, 441 × głębokość przegród', !!pl && pl.name === 'Bok zabudowy szuflad — kolumna 2' && pl.qty === 1 && pl.a === 441 && pl.matKey === 'board' && pl.b === g.dividerDepth, JSON.stringify(pl));
  ok('wkręty 4 × 30 do boków zabudowy', g.hardware.some((h) => h.name === 'Wkręt 4 × 30' && /boki zabudowy szuflad/.test(h.use)));
  const wl = (g.drillPlan || []).find((x) => /^Bok zabudowy szuflad/.test(x.panel));
  ok('plan wierceń: prowadnice na bokach zabudowy, 18 mm od dołu boku, odległości od jego krawędzi', !!wl && wl.rows.some((r) => r.kind === 'prowadnica' && /cofnięta o 18 mm/.test(r.note) && r.ys[0] === 18), JSON.stringify(wl));
  ok('uwaga: zabudowa pod szuflady (bok przy przegrodzie, wieniec), szyna 18 nad dnem; bez „szuflada się nie wysunie”', g.msgs.some((m) => /zabudowa pod szuflady — 1 bok 18 mm przy przegrodach/.test(m.text) && /dolna prowadnica 18 mm nad dnem/.test(m.text))
    && !g.msgs.some((m) => /szuflada się nie wysunie/.test(m.text)));
  // uchwyty wybrane recznie (fingerGrip: false) — zahacza o skrzydla
  const gu = G.computeGeo(G.migrateCab({ ...szafa([polki, kol2({ fingerGrip: false })]), handleOut: 35 }, M0), M0);
  const gu20 = G.computeGeo(szafa([polki, kol2({ fingerGrip: false })]), M0);
  ok('uchwyt 20 mm (do skrzydeł 28 mm) — bez ostrzeżenia', !gu20.msgs.some((m) => /zahaczą/.test(m.text)));
  ok('uchwyt 35 mm za drzwiami przesuwnymi — ostrzeżenie „zamknięte drzwi o niego zahaczą”', gu.msgs.some((m) => m.level === 'warn' && /zahaczą/.test(m.text)), gu.msgs.filter((m) => /uchwyt/.test(m.text)).map((m) => m.text).join(' / '));
  // jedna szeroka kolumna szuflad pod dwoma skrzydlami — zabudowa nie pomoze
  const gs = G.computeGeo(szafa([{ kind: 'drawers', w: null, drawers: [{ h: 'auto' }, { h: 'auto' }], shelfTargets: [null] }]), M0);
  ok('szuflady na całą szerokość pod dwoma skrzydłami — ostrzeżenie', gs.msgs.some((m) => m.level === 'warn' && /szuflada się nie wysunie/.test(m.text)));
  // bez drzwi przesuwnych: szuflady jak dawniej
  const gz = G.computeGeo(szafa([polki, kol2()], { on: false }), M0);
  ok('na zawiasach: szuflady bez cofnięcia, bez zabudowy, z uchwytami', gz.doors.filter((d) => d.type === 'drawer').every((d) => !d.cof && d.handle) && !gz.panels.some((x) => /zabudowy/.test(x.name)));
}

console.log('\n== 2026-11-16: podwójne boki szafy do zabudowy (zewnętrzny + wewnętrzny cofnięty 80), wiercenia przegród cofniętych ==');
{
  const M0 = G.defaultMaterials;
  const szafa = (cols, o = {}) => G.migrateCab({ name: 'Szafa', W: 2000, H: 2400, D: 600, plinth: { on: true, height: 100, mode: 'inbody' }, legs: { on: false }, przesuwne: { on: true, ...o },
    levels: [{ h: null, cols }] }, M0);
  const polki = { kind: 'doors', doors: 1, w: null, shelfTargets: [null, null, null] };
  const kol2 = { kind: 'doors', doors: 1, w: null, shelfTargets: [441, null, 300], drazki: [1], podzial: [0],
    segmenty: [{ kind: 'drawers', drawers: [{ h: 'auto', front: null, handle: true }, { h: 'auto', front: null, handle: true }] }, null] };
  const g1 = G.computeGeo(szafa([polki, kol2]), M0), g2 = G.computeGeo(szafa([polki, kol2], { podwBoki: { L: true, R: true } }), M0);
  const wiersze = (g, re) => (g.drillPlan || []).filter((e) => re.test(e.panel)).flatMap((e) => e.rows.map((r) => ({ panel: e.panel, ...r })));
  // przegrody cofniete (bez podwojnych bokow): odleglosci od przedniej krawedzi przegrody
  const kp = wiersze(g1, /^Przegroda 1/).find((r) => r.kind === 'kołek półki');
  ok('przegroda cofnięta o 80: kołki 50 i 470 mm od przedniej krawędzi przegrody (nie od lica korpusu)', !!kp && /50 i 470 mm od przedniej krawędzi/.test(kp.note), kp && kp.note);
  const kd = wiersze(g1, /^Dno$/).find((r) => /przegroda 1/.test(r.kind));
  ok('konfirmaty z dna w przegrodę cofniętą: 130, 340, 550 mm (od lica dna — przegroda zaczyna się na 80)', !!kd && /130, 340, 550 mm/.test(kd.note), kd && kd.note);
  // podwojne boki
  const bw = g2.panels.filter((x) => /^Bok wewnętrzny/.test(x.name));
  ok('formatki: bok wewnętrzny lewy i prawy, od dna do wieńca × głębokość przegród', bw.length === 2 && bw.every((x) => x.a === Math.round(g2.interior.y1 - g2.interior.y0) && x.b === g2.dividerDepth), JSON.stringify(bw.map((x) => [x.name, x.qty, x.a, x.b])));
  const c1 = g2.levels[0].cols[0], c2 = g2.levels[0].cols[1];
  ok('kolumny zaczynają się za bokiem wewnętrznym (18 mm węższe z każdej strony)', Math.round(c1.x0) === 36 && Math.round(c2.x1) === 1964, `${c1.x0}..${c2.x1}`);
  ok('drzwi przesuwne między bokami zewnętrznymi (otwór 1964 jak bez podwójnych boków)', g2.przesuwne.SO === 1964 && g2.przesuwne.SO === g1.przesuwne.SO);
  ok('bez konfirmatów dna / wieńca przez bok zewnętrzny', !wiersze(g2, /^Bok (lewy|prawy)$/).some((r) => /konfirmat — (dno|wieniec)/.test(r.kind)), JSON.stringify(wiersze(g2, /^Bok (lewy|prawy)$/).map((r) => r.kind)));
  const kw = wiersze(g2, /^(Dno|Wieniec)$/).filter((r) => /bok wewnętrzny/.test(r.kind));
  ok('dno i wieniec: konfirmaty w bok wewnętrzny (od spodu dna / od góry wieńca), 130 / 340 / 550 mm', kw.length === 4 && kw.every((r) => /130, 340, 550 mm/.test(r.note)), JSON.stringify(kw.map((r) => [r.panel, r.kind])));
  const kbw = wiersze(g2, /^Bok wewnętrzny lewy/).find((r) => r.kind === 'kołek półki');
  ok('kołki kolumny 1 na boku wewnętrznym lewym, od jego krawędzi (50 i 470)', !!kbw && /50 i 470 mm od przedniej krawędzi/.test(kbw.note), kbw && kbw.note);
  ok('prowadnice szuflad przy boku szafy — na boku wewnętrznym prawym (cofnięta o 18 mm)', wiersze(g2, /^Bok wewnętrzny prawy/).some((r) => r.kind === 'prowadnica' && /cofnięta o 18 mm/.test(r.note)));
  ok('wkręty bok wewnętrzny → zewnętrzny w planie i w zamówieniu', wiersze(g2, /^Bok wewnętrzny/).some((r) => /wkręt 4 × 30 — bok zewnętrzny/.test(r.kind))
    && g2.hardware.some((h) => h.name === 'Wkręt 4 × 30' && /podwójne boki/.test(h.use)));
  // wieniec zabudowy szuflad: od przegrody trojkaty, od boku konfirmat
  ok('wieniec zabudowy: od przegrody 2 trójkąty od dołu na boku zabudowy (bez konfirmatu w przegrodzie)', wiersze(g2, /^Bok zabudowy/).some((r) => /trójkąt meblowy — wieniec zabudowy/.test(r.kind))
    && !wiersze(g2, /^Przegroda 1/).some((r) => /konfirmat — półka/.test(r.kind)) && g2.hardware.some((h) => h.name === 'Trójkąt meblarski' && /wieniec zabudowy/.test(h.use) && h.qty === 2));
  ok('wieniec zabudowy od strony boku — konfirmat w boku wewnętrznym', wiersze(g2, /^Bok wewnętrzny prawy/).some((r) => /konfirmat — półka/.test(r.kind)));
  ok('uwaga „Podwójne boki (z obu stron)”', g2.msgs.some((m) => /Podwójne boki \(z obu stron\)/.test(m.text)));
  const gL = G.computeGeo(szafa([polki, kol2], { podwBoki: { L: true } }), M0);
  ok('tylko z lewej: jeden bok wewnętrzny, prawy jak zwykle (konfirmaty dna przez bok prawy)', gL.panels.filter((x) => /^Bok wewnętrzny/.test(x.name)).length === 1
    && wiersze(gL, /^Bok prawy$/).some((r) => /konfirmat — dno/.test(r.kind)));
  /* wzor „Szafa do zabudowy z szufladami” (uzytkownik 2026-11-17: „szuflady po obu stronach, bez drążka”): wience zabudowy po obu stronach
     przegrody na tej samej wysokosci — od przegrody oba na trojkatach, wiec bez bledu „konfirmaty po obu stronach przegrody” */
  const kolSz = () => ({ kind: 'doors', doors: 1, w: null, shelfTargets: [441, null, null, null], podzial: [0],
    segmenty: [{ kind: 'drawers', drawers: [{ h: 'auto', front: null, handle: true }, { h: 'auto', front: null, handle: true }] }, null] });
  const gO = G.computeGeo(szafa([kolSz(), kolSz()], { podwBoki: { L: true, R: true } }), M0);
  ok('szuflady po obu stronach przegrody: bez błędu „konfirmaty po obu stronach przegrody” (wieńce od przegrody na trójkątach)', !gO.msgs.some((m) => m.level === 'error'),
    gO.msgs.filter((m) => m.level === 'error').map((m) => m.text).join(' / '));
  ok('… 2 boki zabudowy przy przegrodzie (po jednym w kolumnie), 4 trójkąty, w przegrodzie bez złącza wieńca', gO.panels.filter((x) => /^Bok zabudowy/.test(x.name)).reduce((a, x) => a + x.qty, 0) === 2
    && gO.hardware.some((h) => h.name === 'Trójkąt meblarski' && /wieniec zabudowy/.test(h.use) && h.qty === 4)
    && !wiersze(gO, /^Przegroda 1/).some((r) => /konfirmat — półka/.test(r.kind) && r.ys.some((y) => Math.abs(y - 441 - 9) <= 1 || Math.abs(y - 441) <= 1)),
    JSON.stringify(gO.hardware.filter((h) => /Trójkąt/.test(h.name))));
  ok('… wkręty boków zabudowy z obu stron przegrody 1 przesunięte o 20 mm (formatka, zamówienie, uwaga)', gO.panels.filter((x) => /^Bok zabudowy/.test(x.name)).every((x) => /przesunięte o ok. 20 mm/.test(x.note))
    && gO.hardware.some((h) => h.name === 'Wkręt 4 × 30' && /przegrodzie 1 z obu stron/.test(h.spec)) && gO.msgs.some((m) => /Przegroda 1 ma boki zabudowy z obu stron/.test(m.text)));
  const g1s = G.computeGeo(szafa([polki, kol2]), M0);
  ok('… z jednej strony — bez uwagi o przesunięciu wkrętów', !g1s.msgs.some((m) => /z obu stron — wkręty/.test(m.text)) && !g1s.panels.some((x) => /przesunięte o ok. 20 mm/.test(x.note || '')));
  ok('… szuflady w obu kolumnach się wysuwają (bez „nie wysunie się”)', !gO.msgs.some((m) => /nie wysunie/.test(m.text)) && gO.doors.filter((d) => d.type === 'drawer').length === 4);
}

console.log('\n== 2026-11-21 (analiza): najwyższa szafa z arkusza, rączka NOVO S 2700, wypełnienie na arkuszu, 4 skrzydła ==');
{
  const M0 = G.defaultMaterials;
  const szafa = (o = {}, x = {}) => G.migrateCab({ name: 'Szafa', W: 2400, H: 2400, D: 600, plinth: { on: true, height: 100, mode: 'inbody' }, legs: { on: false }, przesuwne: { on: true, ...o }, ...x,
    levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null, null] }] }] });
  const run = { id: 'r1', name: 'S', tier: 'dolny', ceiling: 2900, mountY: 0 };
  const sm = (cab, mat = M0) => G.sufitSzafyMsgs({ runs: [run], items: [{ runId: 'r1', mat, cab }] }, 0);
  const g24 = G.computeGeo(szafa(), M0), mx = G.szafaMaxH(szafa(), g24, M0);
  ok('najwyższa szafa (cokół w obrysie, bok = wysokość korpusu): 2761 mm — bok, nie rączka', mx.H === 2761 && !mx.raczka, JSON.stringify(mx));
  const s1 = sm(szafa());
  ok('sufit 2900, szafa 2400: info „do sufitu się nie da … najwyżej 2761 mm” z przyciskiem „szafah:2761”, bez „Do sufitu z luzem”', s1.some((m) => m.level === 'info' && /do sufitu się nie da.*najwyżej 2 ?761 mm/.test(m.text) && /\|szafah:2761:0\|szafablenda:0\|nadstawka:0$/.test(m.text))
    && !s1.some((m) => /\|szafasufit:/.test(m.text)), s1.map((m) => m.text).join(' / '));
  const g29 = G.computeGeo(szafa({}, { H: 2895 }), M0);
  ok('szafa 2895: błąd rączki (skrzydło 2719 > 2700) z przyciskiem do 2761 (niższa z granic: bok)', g29.msgs.some((m) => m.level === 'error' && /rączka NOVO S.*2 ?700 mm/.test(m.text) && /\|szafah:2761$/.test(m.text)),
    g29.msgs.filter((m) => /rączka/.test(m.text)).map((m) => m.text).join(' / '));
  ok('… bez drugiej rady w sufitSzafyMsgs (błąd rączki już ma przycisk)', !sm(szafa({}, { H: 2895 })).some((m) => /najwyższa szafa z jednego arkusza/.test(m.text)));
  const Mx = { ...M0, board: { ...M0.board, arkusz: { w: 3050, h: 2070 } } };
  const mx2 = G.szafaMaxH(szafa({}, { H: 2995 }), G.computeGeo(szafa({}, { H: 2995 }), Mx), Mx);
  ok('własna płyta 3050: granicą rączka — 2876 mm', mx2.H === 2876 && mx2.raczka, JSON.stringify(mx2));
  const g2400 = G.computeGeo(szafa(), M0);
  ok('szafa 2400: bez błędu rączki i wypełnienia', !g2400.msgs.some((m) => /rączka NOVO S|Wypełnienie drzwi przesuwnych .* nie mieści/.test(m.text)));
  const Mm = { ...M0, board: { ...M0.board, arkusz: { w: 2000, h: 1000 } } };
  const gm = G.computeGeo(szafa(), Mm);
  ok('mały arkusz płyty frontu (2000 × 1000): błąd „Wypełnienie drzwi przesuwnych … nie mieści się na arkuszu”', gm.msgs.some((m) => m.level === 'error' && /^Wypełnienie drzwi przesuwnych .* nie mieści się na arkuszu/.test(m.text)));
  const g4 = G.computeGeo(G.migrateCab({ ...szafa(), W: 6500 }, M0), M0);
  ok('6500 mm, 4 skrzydła po 1631: ostrzeżenie z wyborem — „5 skrzydeł” albo „Podziel na dwie szafy” (2026-11-22)', g4.przesuwne.n === 4 && g4.msgs.some((m) => /Skrzydło drzwi przesuwnych ma 1 ?631 mm/.test(m.text) && /dwie szafy/.test(m.text) && /\|przesn:5\|przesdziel$/.test(m.text)),
    g4.msgs.filter((m) => /Skrzydło/.test(m.text)).map((m) => m.text).join(' / '));
}

console.log('\n== 2026-11-21: przegrody na stykach skrzydeł (tyle kolumn, ile skrzydeł), przesunięta — ostrzeżenie ==');
{
  const M0 = G.defaultMaterials;
  const szafa = (W, cols) => G.migrateCab({ name: 'Szafa', W, H: 2400, D: 600, plinth: { on: true, height: 100, mode: 'inbody' }, legs: { on: false }, przesuwne: { on: true, podwBoki: { L: true, R: true } },
    levels: [{ h: null, cols }] });
  const k = (w) => ({ kind: 'doors', doors: 1, w, shelfTargets: [null, null] });
  const g = G.computeGeo(szafa(2400, [k(null), k(null)]), M0);
  ok('2400 mm (3 skrzydła), 2 kolumny: ostrzeżenie (nie informacja) z przyciskiem „przesprzeg”', g.msgs.some((m) => m.level === 'warn' && /wypada pod dwoma skrzydłami/.test(m.text) && /\|przesprzeg$/.test(m.text)),
    g.msgs.filter((m) => /wypada/.test(m.text)).map((m) => m.level + ' ' + m.text).join(' / '));
  const sw = G.przesuwneKolumny(szafa(2400, [k(null), k(null)]), g, 18);
  ok('przesuwneKolumny: 3 kolumny — 751, 791, reszta', JSON.stringify(sw) === '[751,791,null]', JSON.stringify(sw));
  const g3 = G.computeGeo(szafa(2400, sw.map(k)), M0);
  ok('… po ustawieniu: bez uwag o kolumnach pod dwoma skrzydłami', !g3.msgs.some((m) => /wypada pod dwoma skrzydłami/.test(m.text)), g3.msgs.filter((m) => /wypada/.test(m.text)).map((m) => m.text).join(' / '));
  const g5 = G.computeGeo(szafa(2400, [k(360), k(373), k(380), k(393), k(null)]), M0);
  ok('więcej kolumn niż skrzydeł, przegrody na stykach i pomiędzy: bez uwag', !g5.msgs.some((m) => /wypada pod dwoma skrzydłami/.test(m.text)), g5.msgs.filter((m) => /wypada/.test(m.text)).map((m) => m.text).join(' / '));
  const g2 = G.computeGeo(szafa(2000, [k(null), k(null)]), M0);
  ok('2000 mm, 2 skrzydła, przegroda na środku (wzór): bez uwag; przesuwneKolumny = [955, null]', !g2.msgs.some((m) => /wypada/.test(m.text)) && JSON.stringify(G.przesuwneKolumny(szafa(2000, [k(null), k(null)]), g2, 18)) === '[955,null]',
    JSON.stringify(G.przesuwneKolumny(szafa(2000, [k(null), k(null)]), g2, 18)));
}

console.log('\n== 2026-11-22: 5 i 6 skrzydeł (6 jak 4 — dwie połowy po 3; 5 naprzemiennie), samo dalej najwyżej 4 ==');
{
  const o = (w) => w.skrzydla.map((q) => `${q.x0}-${q.x1}:${q.tor}`).join(' ');
  const w5 = G.przesuwneWymiary(5964, 2400, { n: 5 }), w6 = G.przesuwneWymiary(5964, 2400, { n: 6 });
  ok('5 skrzydeł na 5964: SD 1219, tory 0 1 0 1 0, zakładki po 34', w5.n === 5 && w5.SD === 1219 && o(w5) === '0-1219:0 1186-2405:1 2373-3592:0 3559-4778:1 4745-5964:0', o(w5));
  ok('6 skrzydeł na 5964: SD 1015, dwie połowy po 3 (0 1 0 | 0 1 0), na środku na styk', w6.n === 6 && w6.SD === 1015 && o(w6) === '0-1015:0 984-1999:1 1967-2982:0 2982-3997:0 3966-4981:1 4949-5964:0', o(w6));
  const r6 = G.przesuwneOdslania(w6).map((r) => `${r.x0}-${r.x1}`).join(' ');
  ok('6 skrzydeł: każde odsłania ok. 952 mm (środkowe stają na sobie na styku)', r6 === '0-952 1015-1967 2030-2982 2982-3934 3997-4949 5012-5964', r6);
  ok('samo (bez wyboru) przy 5964 — dalej 4 skrzydła', G.przesuwneWymiary(5964, 2400, {}).n === 4);
  const M0 = G.defaultMaterials;
  const cab = G.migrateCab({ name: 'Szafa', W: 6000, H: 2400, D: 600, plinth: { on: true, height: 100, mode: 'inbody' }, legs: { on: false }, przesuwne: { on: true, n: 6, podwBoki: { L: true, R: true } },
    levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] });
  const g = G.computeGeo(cab, M0);
  ok('6000 mm na 6 skrzydłach: bez uwagi o szerokim skrzydle, 12 wózków, 12 rączek', !g.msgs.some((m) => /Skrzydło drzwi przesuwnych ma/.test(m.text))
    && g.hardware.some((h) => h.name === 'Wózek dolny EVO' && h.qty === 12) && g.hardware.some((h) => h.name === 'Rączka NOVO S' && h.qty === 12));
  ok('przegrody na stykach 6 skrzydeł: 957, 997, 966, 966, 997, reszta', JSON.stringify(G.przesuwneKolumny(cab, g, 18)) === '[957,997,966,966,997,null]', JSON.stringify(G.przesuwneKolumny(cab, g, 18)));
  // N357: otwór ponad 6000 — nie zamawiaj torów, zachowaj komunikat i resztę okuć.
  const g65 = G.computeGeo({ ...cab, W: 6500 }, M0), e65 = g65.msgs.find((m) => /tor GTV ma najwyżej 6000 mm/.test(m.text));
  const nazwyTorow = ['Tor górny GTV', 'Tor dolny EVO', 'Maskownica toru dolnego EVO'];
  ok('N357: otwór 6464 mm, błąd i przycisk podziału, bez niewykonalnych pozycji w zamówieniu',
    !!e65 && e65.level === 'error' && /\|przesdziel$/.test(e65.text) && !!g65.przesuwne.uwagaTorow
    && !g65.hardware.some((h) => nazwyTorow.includes(h.name)) && g65.hardware.some((h) => h.name === 'Wózek dolny EVO'), e65?.text);
  ok('N357 kontrola: otwór 5964 mm — po jednej pozycji z docinką i bez blokady',
    !g.przesuwne.uwagaTorow && nazwyTorow.every(n => g.hardware.some(h => h.name === n && h.qty === 1 && h.docinki?.[0] === 5964)));
}

console.log('\n== 2026-11-24: TANDEMBOX TIP-ON BLUMOTION (katalog Blum s. 407–409; decyzje użytkownika: prowadnica 3 mm nad dnem, zestaw do 20 kg domyślnie) ==');
{
  const M0 = G.defaultMaterials;
  const sz = (W, ext = {}) => G.migrateCab({ name: 'T', W, H: 720, D: 560, levels: [{ h: null, cols: [{ kind: 'drawers', w: null,
    drawers: [0, 1, 2].map(() => ({ h: 'auto', front: null, handle: false, system: 'tbx', push: true, ...ext })) }] }] }, M0);
  const hw = (g, re) => (g.hardware || []).filter((h) => re.test(h.name));
  const g8 = G.computeGeo(sz(800), M0), d8 = g8.levels[0].cols[0].drawers;
  ok('najniższa prowadnica 3 mm nad dnem; push bez uchwytu; zestaw L1 (do 20 kg) × 3', Math.abs(d8[0].rail.y0 - g8.interior.y0 - 3) < 0.01 && d8.every((d) => d.push && d.tiponJ === 'L1')
    && hw(g8, /^Zestaw Blum TIP-ON BLUMOTION/).reduce((a, h) => a + h.qty, 0) === 3 && hw(g8, /^Zestaw Blum TIP-ON/).every((h) => /T60B3330/.test(h.spec)), JSON.stringify(hw(g8, /TIP-ON/).map((h) => [h.qty, h.spec])));
  ok('korpus 800: reling T60.1125W na LW − 240 = 524 × 3, uchwyt T60B000H i kątownik Z96.2011 przy najniższej (po 1)', hw(g8, /^Reling synchronizacji/).some((h) => h.qty === 3 && /524 mm/.test(h.spec))
    && hw(g8, /^Uchwyt relingu/).some((h) => h.qty === 1) && hw(g8, /^Kątownik podpierający dno/).some((h) => h.qty === 1));
  ok('… info „front 2,5 mm od korpusu”, notatka montażowa TIP-ON', g8.msgs.some((m) => /TIP-ON BLUMOTION \(3\): front 2,5 mm od korpusu/.test(m.text)) && (g8.montazKolejnosc || []).some((t) => /TIP-ON BLUMOTION: prowadnica najniższej szuflady 3 mm nad dnem/.test(t)));
  const g6 = G.computeGeo(sz(600), M0), g3 = G.computeGeo(sz(300), M0), g2 = G.computeGeo(sz(260), M0);
  ok('korpus 600: bez uchwytu relingu; 300: synchronizacja kwadratowa T60.300D (LW − 214 = 50); 260: błąd LW < 238 z przyciskiem TANDEMBOX', !hw(g6, /^Uchwyt relingu/).length
    && hw(g3, /kwadratowa/).some((h) => /50 mm/.test(h.spec) && h.qty === 3) && g2.msgs.some((m) => m.level === 'error' && /od szerokości wnętrza 238 mm/.test(m.text) && /\|sysszuf:0:0:0:tbx$/.test(m.text)));
  ok('ceny (użytkownik 2026-11-24): zestaw TIP-ON 70 zł, reling 16, T60.300D 5, uchwyt 1, kątownik 5', [['Zestaw Blum TIP-ON BLUMOTION do TANDEMBOX', 70], ['Reling synchronizacji TIP-ON BLUMOTION', 16],
    ['Synchronizacja TIP-ON BLUMOTION (kwadratowa)', 5], ['Uchwyt relingu synchronizacji TIP-ON BLUMOTION', 1], ['Kątownik podpierający dno TANDEMBOX', 5]].every(([n, c]) => G.hwDefaultPrice({ name: n }) === c));
  const gL3 = G.computeGeo(sz(600, { tiponJ: 'L3' }), M0), g65 = G.computeGeo(sz(800, { nosnosc: 65 }), M0);
  ok('udźwig L3 (15–30 kg) → T60B3530; 65 kg → L5 T60B3560', hw(gL3, /^Zestaw Blum TIP-ON/).every((h) => /T60B3530/.test(h.spec)) && hw(g65, /^Zestaw Blum TIP-ON/).every((h) => /T60B3560/.test(h.spec)));
  const w = G.ustawSystemIPush({ h: 'auto', handle: true, nl: 450 }, 'tbx-65-push'), w2 = G.ustawSystemIPush({ ...w, tiponJ: 'L5' }, 'tbx');
  ok('wybór „TANDEMBOX 65 kg TIP-ON”: tbx, 65 kg, push, bez uchwytu; powrót na „TANDEMBOX” — uchwyt wraca, bez tiponJ', w.system === 'tbx' && w.nosnosc === 65 && w.push === true && w.handle === false
    && !w2.push && w2.handle === true && !('tiponJ' in w2) && !('nosnosc' in w2) && G.MAK_SYSTEMY_SZUF.length === 10, JSON.stringify([w, w2]));
  // 2026-12-01: wybór w krokach — boki → prowadnica → nośność (TANDEMBOX) → otwieranie
  ok('grupy prowadnic: metalowe V-BOX / TANDEMBOX, z płyty DXS-3D / TANDEM; nośność tylko TANDEMBOX (30 / 65)',
    JSON.stringify(G.SZUF_PROWADNICE.metal.map((x) => x[0])) === '["vbox","tbx"]' && JSON.stringify(G.SZUF_PROWADNICE.plyta.map((x) => x[0])) === '["dxs","tandem"]'
    && JSON.stringify(G.SZUF_NOSNOSC.map((x) => x[0])) === '["tbx","tbx-65"]'
    && G.MAK_SYSTEMY_SZUF.every(([v]) => G.grupaSystemu(v) === (/^(dxs|tandem)/.test(v) ? 'plyta' : 'metal'))
    && G.rodzinaSystemu('tbx-65-push') === 'tbx' && G.podstawaSystemu('tbx-65-push') === 'tbx-65' && G.rodzinaSystemu('tandem-push') === 'tandem');
  const w3 = G.ustawSystemIPush({ system: 'tbx', nosnosc: 65, push: true, handle: false, tiponJ: 'L5', nl: 500 }, 'dxs');
  ok('TANDEMBOX 65 kg TIP-ON → DXS-3D: bez nośności i zestawu TIP-ON, uchwyt wraca', w3.system === 'dxs' && !('nosnosc' in w3) && !('tiponJ' in w3) && !w3.push && w3.handle === true, JSON.stringify(w3));
}

console.log('\n== 2026-11-24: Blum TANDEM 560F z TIP-ON (katalog s. 536–537) ==');
{
  const M0 = G.defaultMaterials;
  const szD = (ext = {}, o = {}) => G.migrateCab({ name: 'T', W: 600, H: 720, D: 560, ...o, levels: [{ h: null, cols: [{ kind: 'drawers', w: null,
    drawers: [0, 1, 2].map(() => ({ h: 'auto', front: null, handle: false, system: 'dxs', blum: true, push: true, ...ext })) }] }] }, M0);
  const g = G.computeGeo(szD(), M0), dr = g.levels[0].cols[0].drawers, hw = (re) => (g.hardware || []).filter((h) => re.test(h.name));
  ok('TANDEM TIP-ON: spód dna 28,5 nad szyną (zwykły 27,5), boki 16,5, push, bez błędów', dr.every((d) => d.dnoOd === 28.5 && d.bokOd === 16.5 && d.tipon && d.push)
    && !(g.msgs || []).some((m) => m.level === 'error'), JSON.stringify(dr.map((d) => [d.dnoOd, d.bokOd, d.tipon])));
  ok('zamówienie: „Prowadnica Blum TANDEM 560F z TIP-ON” 560F{NL}T × 3 (110 zł), reling T57.1140S na LW − 39 = 525 × 3 (17 zł), bez zwykłego TANDEM', hw(/^Prowadnica Blum TANDEM 560F z TIP-ON$/).reduce((a, h) => a + h.qty, 0) === 3
    && hw(/^Prowadnica Blum TANDEM 560F z TIP-ON$/).every((h) => /^560F\d{4}T, NL/.test(h.spec)) && hw(/^Reling synchronizacji TIP-ON do TANDEM$/).some((h) => h.qty === 3 && /525 mm/.test(h.spec))
    && !hw(/^Prowadnica Blum TANDEM 560F$/).length && G.hwDefaultPrice({ name: 'Prowadnica Blum TANDEM 560F z TIP-ON' }) === 110 && G.hwDefaultPrice({ name: 'Reling synchronizacji TIP-ON do TANDEM' }) === 17,
    JSON.stringify(hw(/TANDEM/).map((h) => [h.name, h.qty, h.spec.slice(0, 40)])));
  const plan = (g.drillPlan || []).flatMap((p) => p.rows || []).map((r) => r.note || '');
  ok('info „front co najmniej 3,5 mm od korpusu”, plan wierceń: TANDEM 560F z TIP-ON, wkręty w osi 38', g.msgs.some((m) => /TANDEM z TIP-ON \(3\): front co najmniej 3,5 mm/.test(m.text))
    && plan.some((n) => /prowadnicy Blum TANDEM 560F z TIP-ON, NL \d+; wkręty w osi 38 mm/.test(n)), plan.find((n) => /TANDEM/.test(n)) || '');
  const w = G.ustawSystemIPush({ h: 'auto', handle: true, nl: 270 }, 'tandem-push'), w2 = G.ustawSystemIPush(w, 'tandem');
  ok('wybór „TANDEM TIP-ON”: dxs + blum + push, bez uchwytu, NL 270 zostaje; powrót na „TANDEM” — uchwyt wraca', w.system === 'dxs' && w.blum && w.push && w.handle === false && w.nl === 270
    && w2.blum && !w2.push && w2.handle === true, JSON.stringify([w, w2]));
  // wpuszczany: korpus NL + X + 7 — przy glebokosci 560 i froncie 18 NL 500 (500 + 18 + 7 = 525), zwykly TANDEM tez 500 (550 + 18 + 3 = 571 > 557)
  const gW = G.computeGeo(szD({}, { frontMode: 'inset', D: 548 }), M0), gWz = G.computeGeo(szD({ push: false }, { frontMode: 'inset', D: 548 }), M0);
  ok('wpuszczany, korpus 548: TIP-ON NL 500 (500 + 18 + 7 ≤ 530), zwykły TANDEM NL 500 — oba bez błędów', gW.levels[0].cols[0].drawers.every((d) => d.nl === 500) && !gW.msgs.some((m) => m.level === 'error')
    && gWz.levels[0].cols[0].drawers.every((d) => d.nl === 500), JSON.stringify([gW.levels[0].cols[0].drawers.map((d) => d.nl), gWz.levels[0].cols[0].drawers.map((d) => d.nl)]));
}

console.log('\n== 2026-11-24: zawiasy Blum CLIP top BLUMOTION 110° (wybór GTV / Blum, katalog Blum s. 69–70) ==');
{
  const M0 = G.defaultMaterials;
  const sz = (o = {}, H = 720, doors = 2) => G.migrateCab({ name: 'D', W: 800, H, D: 560, ...o, levels: [{ h: null, cols: [{ kind: 'doors', doors, w: null, shelfTargets: [null] }] }] }, M0);
  const zaw = (g) => (g.hardware || []).filter((h) => /^Zawias|^Prowadnik krzyżakowy/.test(h.name)).map((h) => [h.name, h.qty, h.spec.split(' — ')[0]]);
  const gG = G.computeGeo(sz(), M0), gB = G.computeGeo(sz({ zawiasyBlum: true }), M0);
  ok('domyślnie GTV: „Zawias” nakładany × 4, bez prowadnika Blum', JSON.stringify(zaw(gG)) === JSON.stringify([['Zawias', 4, 'nakładany, liczba wg tabeli GTV (waga frontu)']]), JSON.stringify(zaw(gG)));
  ok('Blum: „Zawias Blum CLIP top BLUMOTION 110°” 71B3550 × 4 + prowadnik 173L6100 × 4', JSON.stringify(zaw(gB)) === JSON.stringify([['Zawias Blum CLIP top BLUMOTION 110°', 4, '71B3550'], ['Prowadnik krzyżakowy Blum CLIP 0 mm', 4, '173L6100']]), JSON.stringify(zaw(gB)));
  const gW = G.computeGeo(sz({ zawiasyBlum: true, frontMode: 'inset' }), M0);
  ok('Blum wpuszczany: 71B3750', zaw(gW).some(([n, q, k]) => /^Zawias Blum/.test(n) && k === '71B3750'), JSON.stringify(zaw(gW)));
  ok('tabela Blum: 5 zawiasów do 22 kg (GTV do 20) — front 2400 mm 21 kg', G.zawiasyGtv(2400, 600, 18, false, 2.5, true).n === 5 && G.zawiasyGtv(2400, 600, 18, false, 2.5, true).prod === 'Blum'
    && !G.zawiasyGtv(2400, 600, 18, false, 2.5, true).poza && G.zawiasyGtv(2400, 600, 18, false, 2.5).poza, JSON.stringify(G.zawiasyGtv(2400, 600, 18, false, 2.5, true)));
  // ramie szafki w L: front ramienia tez na zawiasach Blum, gdy szafka ma Blum (2026-11-24)
  { const PL = { on: true, height: 100, mode: 'under', setback: 0 };
    const RUN = (id, name, o = {}) => ({ id, name, wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PL, worktop: true, corner: null, ...o });
    const Lc = (o = {}) => ({ name: 'L', W: 900, H: 720, D: 560, plinth: PL, legs: { on: true, height: 100 }, corner: { on: true, arm: 640, doors: 'wsporniki' }, ...o,
      levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] });
    const P = (o) => G.loadProject({ name: 'P', active: 1, prices: {}, runs: [RUN('c1', 'Ściana 1'), RUN('c2', 'Ściana 2', { corner: { of: 'c1', at: 'end', owner: 'self', clear: 0 } })],
      items: [{ cab: { ...Lc(), name: 'A1', corner: undefined }, runId: 'c1' }, { cab: Lc(o), runId: 'c2' }] });
    const ram = (Q) => { const n = [...G.projectLayout(Q).info.values()].find((x) => x.arm); return n ? G.cornerArmParts(n.arm).hardware.map((h) => h.name) : []; };
    ok('ramię szafki w L z zawiasami Blum: „Zawias Blum CLIP top BLUMOTION 110°” + prowadnik (GTV — „Zawias”)', ram(P({ zawiasyBlum: true })).includes('Zawias Blum CLIP top BLUMOTION 110°')
      && ram(P({ zawiasyBlum: true })).includes('Prowadnik krzyżakowy Blum CLIP 0 mm') && ram(P({})).includes('Zawias'), JSON.stringify([ram(P({ zawiasyBlum: true })), ram(P({}))])); }
  ok('ceny: zawias Blum 14 zł, prowadnik 1 zł', G.hwDefaultPrice({ name: 'Zawias Blum CLIP top BLUMOTION 110°' }) === 14 && G.hwDefaultPrice({ name: 'Prowadnik krzyżakowy Blum CLIP 0 mm' }) === 1);
}

console.log('\n== 2026-11-24 (#46, krok przed układem ścian): osobne ciągi w jednym pokoju obok siebie, nie w jednym miejscu ==');
{
  const PL = { on: true, height: 100, mode: 'under', setback: 0 };
  const RUN = (id, name, o = {}) => ({ id, name, wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PL, worktop: true, corner: null, ...o });
  const sz = (name, W) => ({ name, W, H: 720, D: 560, plinth: PL, legs: { on: true, height: 100 }, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] });
  const P = G.loadProject({ name: 'P', active: 0, prices: {}, runs: [RUN('c1', 'Ściana 1'), RUN('c2', 'Ściana 2'), RUN('c3', 'Ściana 3', { wallW: 3000 })],
    items: [{ cab: sz('A', 1200), runId: 'c1' }, { cab: sz('B', 600), runId: 'c2' }, { cab: sz('C', 800), runId: 'c3' }] });
  const n = [...G.projectLayout(P).info.values()], po = (id) => n.find((x) => x.run.id === id);
  ok('ciąg 1 na 0, ciąg 2 za nim (1200 + 260), ciąg 3 za ciągiem 2 (1460 + 600 + 260); każdy na swojej ścianie',
    po('c1').f.ox === 0 && po('c2').f.ox === 1460 && po('c3').f.ox === 2320 && new Set(n.map((x) => x.wall)).size === 3,
    JSON.stringify(n.map((x) => [x.run.id, x.f.ox, x.wall, x.ex])));
  // stary zapis ciagu gornego (sam mountY 1450, bez tier „gorny”) — nad dolnym, nie obok (ciag6)
  const Q = G.loadProject({ name: 'T', active: 0, prices: {}, runs: [RUN('c1', 'Dolne'), RUN('c2', 'Górne', { mountY: 1450, H: 600, D: 320, plinth: { on: false } })],
    items: [{ cab: sz('d1', 800), runId: 'c1' }, { cab: { ...sz('g1', 800), H: 600, D: 320, plinth: { on: false }, legs: { on: false } }, runId: 'c2' }] });
  const q = [...G.projectLayout(Q).info.values()];
  ok('… ciąg z samym mountY 1450 (stary zapis górnego) zostaje nad dolnym: ox 0, ta sama ściana', q.every((x) => x.f.ox === 0 && x.wall === 0), JSON.stringify(q.map((x) => [x.run.id, x.f.ox, x.wall])));
}

console.log('\n== 2026-11-24: „Półki poza zawiasami” — przycisk przy ostrzeżeniu „zawias przesunięty” (szafa 1200 × 2761, 5 półek, 6 zawiasów) ==');
{
  const M0 = G.defaultMaterials;
  const cab = G.migrateCab({ name: 'Szafa', W: 1200, H: 2761, D: 600, legs: { on: false }, plinth: { on: true, height: 100, mode: 'inbody' },
    levels: [{ h: null, cols: [{ kind: 'doors', doors: 2, w: null, shelfTargets: [null, null, null, null, null] }] }] }, M0);
  const g = G.computeGeo(cab, M0), przes = (gg) => gg.msgs.filter((m) => /: zawias przesunięty z /.test(m.text));
  const zP = G.przyciskPolekZawiasy(g.msgs, 3, cab, M0).filter((m) => /: zawias przesunięty z /.test(m.text));
  ok('8 zawiasów przesuniętych przez półki — przy każdym przycisk „polkizaw:3”', przes(g).length === 8 && zP.length === 8 && zP.every((m) => /\|polkizaw:3$/.test(m.text)), String(przes(g).length));
  const c2 = JSON.parse(JSON.stringify(cab)), zm = G.polkiPozaZawiasami(c2, M0), g2 = G.computeGeo(c2, M0);
  ok('po kliknięciu: półki nad / pod zawiasami, żaden zawias nie jest przesunięty, bez błędów', zm && !przes(g2).length && !g2.msgs.some((m) => m.level === 'error'),
    JSON.stringify(c2.levels[0].cols[0].shelfTargets));
  // front 2655 mm (ponad tabelę GTV do 2500) — 6 zawiasów (użytkownik 2026-11-24), ostrzeżenie „poza tabelą” zostaje
  const drz = g.doors.filter((d) => d.type === 'door');
  ok('front 597 × 2655 mm: 6 zawiasów na skrzydło (ponad 2500 mm), ostrzeżenie „poza tabelą zawiasów GTV” zostaje', drz.length === 2 && drz.every((d) => d.hinges === 6)
    && g.msgs.some((m) => /poza tabelą zawiasów GTV/.test(m.text)) && G.zawiasyGtv(2500, 597).n === 5, JSON.stringify(drz.map((d) => [Math.round(d.h), d.hinges])));
  const c3 = JSON.parse(JSON.stringify(cab)); c3.levels[0].cols[0].shelfTargets = [null, null, null, null];
  const g3 = G.computeGeo(c3, M0);
  ok('bez kolizji (4 półki): bez przycisku', !G.przyciskPolekZawiasy(g3.msgs, 3, c3, M0).some((m) => /polkizaw/.test(m.text)));
}

console.log('\n== 2026-12-01: wyrównanie szafek w ciągu — korpusy / fronty / plecy (wybór użytkownika) ==');
{
  const M0 = G.defaultMaterials;
  const kol = (o = {}) => ({ kind: 'doors', doors: 1, w: null, shelfTargets: [null], ...o });
  const SZ = (name, D, o = {}) => ({ cab: { name, W: 600, H: 2000, D, legs: { on: false }, plinth: { on: true, height: 100, mode: 'under', setback: 0 }, levels: [{ h: null, cols: [kol()] }], ...o }, runId: 'c1' });
  const P = (w, items) => G.loadProject({ name: 'W', active: 0, prices: {}, items,
    runs: [{ id: 'c1', name: 'Ściana', wallW: null, gap: 0, mountY: 0, H: 2000, D: 600, plinth: { on: true, height: 100, mode: 'under', setback: 0 }, worktop: false, corner: null, ...(w ? { wyrownanie: w } : {}) }] });
  const uklad = (Q) => { const n = G.projectLayout(Q).info.get('c1');
    return n.g.cabs.map((c) => ({ tyl: Math.round(n.depth + c.offset - c.geo.glebOdSciany), lico: Math.round(n.depth + c.offset + (c.cab.frontMode === 'inset' ? 0 : c.geo.tf + 2)) })); };
  const its = () => [SZ('Słupek', 600), SZ('Biurko', 620, { frontMode: 'inset' }), SZ('Słupek 2', 600)];
  const k = uklad(P(null, its())), f = uklad(P('front', its())), pl = uklad(P('plecy', its()));
  ok('korpusy w linii (domyślnie, jak dotąd): głębsze biurko odsuwa słupki 20 mm od ściany', G.wyrownanieCiagu({}) === 'korpus' && k[0].tyl === 20 && k[1].tyl === 0 && k[2].tyl === 20, JSON.stringify(k));
  ok('fronty w linii: biurko z frontem wpuszczanym wychodzi o 20 — wszystko tyłem do ściany, lica 623 bez uskoku', f.every((q) => q.tyl === 0) && f.every((q) => q.lico === 623), JSON.stringify(f));
  ok('plecy przy ścianie: każda szafka tyłem do ściany', pl.every((q) => q.tyl === 0), JSON.stringify(pl));
  const its2 = () => [SZ('A', 600), SZ('B', 500), SZ('C', 600, { frontMode: 'inset' })];
  const p2 = uklad(P('plecy', its2())), f2 = uklad(P('front', its2()));
  ok('plecy: płytsza (500) cofnięta frontem o 100, tył przy ścianie', p2.every((q) => q.tyl === 0) && p2[0].lico - p2[1].lico === 100, JSON.stringify(p2));
  ok('fronty: korpusy 600 nakładana i wpuszczana — wpuszczana wysunięta o 20 (lico równe), tył 20 dalej od ściany', f2[0].lico === f2[2].lico && f2[2].tyl - f2[0].tyl === 20
    && G.offsetSzafki(P('front', its2()), 2) === 20 && G.offsetSzafki(P(null, its2()), 2) === 0, JSON.stringify(f2));
  const Q = P('plecy', its()); Q.items[1].offset = 15;
  ok('własne wysunięcie z karty dodaje się do wyrównania', G.offsetSzafki(Q, 1) === 15 && G.offsetSzafki(Q, 0) === -20);
  // zgloszenie 2026-12-01: maskownice przy biurku 620 miedzy slupkami 600 braly 620 od biurka i odsuwaly slupki od sciany
  const MASK = (sp, D = 620) => ({ cab: { name: 'Maskownica boku', W: 18, H: 2100, D, legs: { on: false }, plinth: { on: true, height: 100, mode: 'under', setback: 0 },
    levels: [{ h: null, cols: [{ kind: 'open', w: null }] }], sprzetCiagu: { typ: 'maskownica', kolor: 'korpus', ...sp } }, runId: 'c1' });
  const zM = (w, m1, m2) => G.naprawProjekt(P(w, [SZ('Słupek', 600), MASK(m1), SZ('Biurko', 620, { frontMode: 'inset', H: 250 }), MASK(m2), SZ('Słupek 2', 600)]), null);
  const uM = (Q) => { const n = G.projectLayout(Q).info.get('c1');
    return n.g.cabs.map((c) => { const sc = c.geo.sprzetCiagu, pr = sc && sc.maskownica ? sc.przod : c.cab.frontMode === 'inset' ? 0 : c.geo.tf + 2;
      return { D: c.cab.D, tyl: Math.round(n.depth + c.offset - c.geo.glebOdSciany), lico: Math.round(n.depth + c.offset + pr) }; }); };
  const m1 = uM(zM('front', { gl: 'front', glWyb: true }, { gl: 'front', glWyb: true }));
  ok('maskownice biorą głębokość od słupka (600, nie 620 od biurka); fronty w linii — wszystko tyłem do ściany, lica 623', m1[1].D === 600 && m1[3].D === 600
    && m1.every((q) => q.tyl === 0) && m1.every((q) => q.lico === 623), JSON.stringify(m1));
  const m2 = uM(zM('front', { gl: 'front', glWyb: true }, { gl: 'korpus' }));
  ok('maskownice różnie (frontów / korpusu): ta do korpusu kończy się na licu korpusu słupka (603), nic się nie odsuwa', m2.every((q) => q.tyl === 0) && m2[1].lico === 623 && m2[3].lico === 603, JSON.stringify(m2));
  const Qs = P(null, [{ ...SZ('Słupek', 600), offset: 20 }, MASK({ gl: 'korpus' }, 600), SZ('S2', 600)]);
  ok('maskownica idzie za wysunięciem słupka, który maskuje (+20)', G.offsetSzafki(Qs, 1) === 20 && G.offsetSzafki(Qs, 2) === 0);
  const Qr = G.naprawProjekt(P(null, [SZ('Słupek', 600), MASK({ gl: 'korpus', dReczna: true }, 580), SZ('S2', 600)]), null);
  ok('głębokość maskownicy wpisana ręcznie (dReczna) zostaje — bez niej wraca do słupka', Qr.items[1].cab.D === 580
    && G.naprawProjekt(P(null, [SZ('Słupek', 600), MASK({ gl: 'korpus' }, 580), SZ('S2', 600)]), null).items[1].cab.D === 600);
  ok('wczytanie projektu zachowuje wyrównanie (front / plecy), inne wartości — korpusy', P('front', its()).runs[0].wyrownanie === 'front' && !('wyrownanie' in P('xx', its()).runs[0]));
}

console.log('\n== 2026-11-26: lakierowanie — MDF lakierowany przy szafce, poza rozkrojem i okleiną ==');
{
  const M0 = G.defaultMaterials;
  const gr = (name, o = {}) => G.grupaLakieru({ name, matKey: 'board', ...o });
  ok('grupy: drzwi / front szuflady / klapa / fix → fronty; blenda, maskownice, wstawka → opaski; cokół; półka; bok, dno, wieniec, przegroda → korpus',
    gr('Drzwi nakładane') === 'fronty' && gr('Front szuflady') === 'fronty' && gr('Klapa') === 'fronty' && gr('Element stały (fix)') === 'fronty' && gr('Front ramienia') === 'fronty'
    && gr('Blenda nad szafką') === 'opaski' && gr('Maskownica boku') === 'opaski' && gr('Maskownica kątownika — nachodząca') === 'opaski' && gr('Wstawka w rogu') === 'opaski'
    && gr('Cokół', { rola: 'cokol' }) === 'cokol' && gr('Cokół ciągu') === 'cokol' && gr('Półka') === 'polki' && gr('Półka ramienia') === 'polki'
    && ['Bok lewy', 'Dno', 'Wieniec', 'Przegroda pionowa', 'Dno / wieniec'].every((n) => gr(n) === 'korpus'));
  ok('niewidoczne w osobnej grupie („ukryte”): wzmocnienia, kątowniki w środku, listwy, skrzynki szuflad; plecy HDF i blat roboczy nigdy',
    ['Wzmocnienie czołowe', 'Wzmocnienie tylne', 'Kątownik narożnika — doczołowy', 'Kątownik przy ramieniu — bok', 'Listwa wstawki', 'Bok szuflady', 'Tył szuflady', 'Dno szuflady', 'Przód skrzynki'].every((n) => gr(n) === 'ukryte')
    && gr('Plecy HDF', { matKey: 'back' }) === null && gr('Blat ciągu', { matKey: 'worktop' }) === null);
  {
    const wz = [{ name: 'Wzmocnienie czołowe', matKey: 'board', qty: 1, a: 564, b: 100, edges: { a1: true, a2: false, b1: false, b2: false } }];
    const lak = (l) => G.jestLakier(G.zLakierem({ lakier: l }, M0, wz)[0]);
    ok('przełącznik „niewidoczne też z MDF” (decyzja 2026-12-01): tylko przy lakierowanym korpusie; domyślnie z płyty',
      !lak({ korpus: true }) && lak({ korpus: true, ukryte: true }) && !lak({ fronty: true, ukryte: true }));
  }
  const cab0 = G.migrateCab({ name: 'S', W: 600, H: 720, D: 550, plinth: { on: true, height: 100, mode: 'under' }, legs: { on: false },
    levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] }, M0);
  const g0 = G.computeGeo(cab0, M0), g1 = G.computeGeo({ ...cab0, lakier: { fronty: true, kolor: 'RAL 9016' } }, M0);
  const drz = (g) => g.panels.find((p) => /^Drzwi/.test(p.name));
  ok('fronty lakierowane: drzwi na MDF lakierowanym 18 mm (grubość jak płyta), bez okleiny; geometria bez zmian', G.jestLakier(drz(g1)) && drz(g1).zPlyty.thickness === 18
    && Object.values(drz(g1).edges).every((v) => !v) && drz(g0).a === drz(g1).a && drz(g0).b === drz(g1).b && g1.tf === g0.tf && !G.jestLakier(g1.panels.find((p) => /^Bok/.test(p.name))));
  ok('etykieta „MDF lakierowany 18 mm — RAL 9016”, tożsamość płyty z kolorem lakieru', G.matLabelOf(drz(g1).zPlyty, 'board') === 'MDF lakierowany 18 mm — RAL 9016'
    && G.tozsamoscPlyty(drz(g1).zPlyty) !== G.tozsamoscPlyty({ ...drz(g1).zPlyty, kolorLakieru: 'RAL 7016' }));
  ok('informacja w uwagach o lakierze (1 formatka)', g1.msgs.some((m) => m.level === 'info' && /^Lakierowane z MDF \(RAL 9016\): fronty — 1 formatka, /.test(m.text)) && !g0.msgs.some((m) => /Lakierowane z MDF/.test(m.text)));
  ok('m² formatek: drzwi 2000 × 500 = 1 m² (przykład użytkownika), cena domyślna 400 zł/m²', G.m2Formatek([{ qty: 1, a: 2000, b: 500 }]) === 1 && G.LAKIER_CENA === 400);
  // grubosc MDF — domyslnie jak plyta, zmiana odlacza grupe od plyty korpusu (geometria z nowej grubosci)
  const it = { cab: { ...cab0, lakier: { fronty: true } }, mat: M0 };
  const it22 = G.lakierGrubosc(it, 'fronty', 22), g22 = G.computeGeo(it22.cab, it22.mat);
  ok('grubość MDF frontów 22: fronty z własnej płyty 22, korpus 18, w geometrii tf 22, w lakierni 22 mm', G.gruboscGrupyLakieru(it.cab, M0, 'fronty') === 18
    && it22.cab.frontSameAsBoard === false && it22.mat.front.thickness === 22 && it22.mat.board.thickness === 18 && g22.tf === 22 && drz(g22).zPlyty.thickness === 22);
  const itK = G.lakierGrubosc({ cab: { ...cab0, lakier: { korpus: true } }, mat: M0 }, 'korpus', 19);
  ok('grubość MDF korpusu 19: fronty i półki odłączone ze starą grubością 18 (nielakierowane się nie zmieniają)', itK.mat.board.thickness === 19
    && itK.cab.frontSameAsBoard === false && itK.mat.front.thickness === 18 && itK.cab.shelfSameAsBoard === false && itK.mat.shelf.thickness === 18);
  // cokol ciagu — z MDF tylko, gdy wszystkie szafki ciagu maja lakierowany cokol
  const RUNc = { id: 'c1', name: 'Ś', wallW: null, gap: 0, mountY: 0, H: 720, D: 550, plinth: { on: true, height: 100, mode: 'under', setback: 0 }, worktop: true, corner: null };
  const Pc = (l2) => G.loadProject({ name: 'P', active: 0, prices: {}, runs: [RUNc], items: [{ cab: { ...cab0, lakier: { cokol: true } }, runId: 'c1' }, { cab: { ...cab0, name: 'S2', lakier: l2 }, runId: 'c1' }] });
  const cokCiagu = (P) => G.projectParts(P).flatMap((x) => x.panels).find((p) => p.name === 'Cokół ciągu');
  ok('cokół ciągu: jedna szafka bez lakierowanego cokołu — z płyty; obie — MDF lakierowany', !G.jestLakier(cokCiagu(Pc(null))) && !G.jestLakier(cokCiagu(Pc({ fronty: true })))
    && G.jestLakier(cokCiagu(Pc({ cokol: true }))), JSON.stringify([cokCiagu(Pc(null)), cokCiagu(Pc({ cokol: true }))].map((p) => p && p.zPlyty)));
  ok('maskownica boku domyślnie do lica korpusu (2026-12-01); „do lica frontów” tylko wybrane (glWyb) — stare bez wyboru wracają do korpusu',
    G.sprzetCiagu({ sprzetCiagu: { typ: 'maskownica' } }).gl === 'korpus' && G.sprzetCiagu({ sprzetCiagu: { typ: 'maskownica', gl: 'front' } }).gl === 'korpus'
    && G.sprzetCiagu({ sprzetCiagu: { typ: 'maskownica', gl: 'front', glWyb: true } }).gl === 'front');
  ok('maskownica boku: przód 20 mm przed korpusem przy „do lica frontów”, 0 przy „do lica korpusu” i dla zwykłej szafki',
    G.przodMaskownicy({ sprzetCiagu: { maskownica: true, przod: 20 } }) === 20 && G.przodMaskownicy({ sprzetCiagu: { maskownica: true, przod: 0 } }) === 0 && G.przodMaskownicy(g0) === 0);
}

console.log('\n== 2026-11-26: szafka w L poza widokiem technicznym — z kontekstem rogu (makieta liczyła drzwi 896 zamiast 285) ==');
{
  const M0 = G.defaultMaterials;
  const RUNL = (id, name, o = {}) => ({ id, name, wallW: null, gap: 0, mountY: 0, H: 720, D: 550, plinth: { on: false }, worktop: true, corner: null, ...o });
  const kolL = { kind: 'doors', doors: 1, w: null, shelfTargets: [null] };
  const L0 = { name: 'L', W: 900, H: 720, D: 550, legs: { on: true, height: 100 }, corner: { on: true, arm: 650, doors: 'wsporniki' }, levels: [{ h: null, cols: [kolL] }] };
  const L = { ...L0, ...G.bezWienca(G.migrateCab(L0, M0)) };   // pod blat (para wzmocnien), jak szablon „Narożnik L”
  const P = G.loadProject({ name: 'P', active: 1, prices: {},
    runs: [RUNL('c1', 'Ściana 1'), RUNL('c2', 'Ściana 2', { corner: { of: 'c1', at: 'end', owner: 'of', clear: 0 } })],
    items: [{ cab: { name: 'S2', W: 800, H: 720, D: 550, legs: { on: true, height: 100 }, levels: [{ h: null, cols: [{ kind: 'doors', doors: 2, w: null, shelfTargets: [null] }] }] }, runId: 'c1' },
      { cab: L, runId: 'c1' }] });
  const drz = (g) => g.doors.filter((d) => d.type === 'door').map((d) => `${Math.round(d.w)}×${Math.round(d.h)}/${d.hinges}`);
  const bez = G.computeGeo(G.cabDoGeo(P, P.items[1]), P.items[1].mat), z = G.geoZProjektu(P, 1), a = G.ramieSzafki(P, 1);
  ok('bez kontekstu rogu drzwi na całą szerokość korpusu (tak liczyła makieta) — z `geoZProjektu` front od tej strony, jak w zamówieniu',
    drz(bez)[0] !== drz(z)[0] && a && drz(z).length === 1 && Math.round(z.doors.find((d) => d.type === 'door').w) === a.front, `${drz(bez)} → ${drz(z)}, ramię front ${a && a.front}`);
  ok('front korpusu 285 × 714 na 2 zawiasach, ramię 650 po prawej (`ramieSzafki`), zwykła szafka bez ramienia', drz(z)[0] === '285×714/2'
    && a.len === 650 && a.side === 'right' && G.ramieSzafki(P, 0) === null && drz(G.geoZProjektu(P, 0)).join() === drz(G.computeGeo(G.cabDoGeo(P, P.items[0]), P.items[0].mat)).join());
  // zawias przesuniety przez stojace wzmocnienie czolowe w L — przesuniecie polek nic nie da, wiec bez przycisku
  const ctx = G.armCtxOf(G.projectLayout(P), 1), zw = z.msgs.filter((m) => /: zawias przesunięty z .* kolizja z wzmocnieniem/.test(m.text));
  ok('„zawias przesunięty — kolizja z wzmocnieniem”: bez przycisku „Półki poza zawiasami” (jest tylko przy kolizji z półką)', zw.length > 0
    && !G.przyciskPolekZawiasy(z.msgs, 1, P.items[1].cab, P.items[1].mat, ctx).some((m) => /polkizaw/.test(m.text)), String(zw.length));
}

console.log('\n== 2026-11-22: kolor cokołu — domyślnie jak fronty, do wyboru jak korpus ==');
{
  const M0 = { ...G.defaultMaterials, front: { ...G.defaultMaterials.front, color: '#112233' }, board: { ...G.defaultMaterials.board, color: '#ddccbb' } };
  const cab = (o = {}) => G.migrateCab({ name: 'S', W: 600, H: 720, D: 550, plinth: { on: true, height: 100, mode: 'under', ...o }, legs: { on: true, height: 100 }, frontSameAsBoard: false });
  const pan = (c) => G.computeGeo(c, M0).panels.find((x) => x.name === 'Cokół');
  ok('fronty z innej płyty: formatka cokołu z płyty frontów (domyślnie)', pan(cab()).matKey === 'front' && G.cokolKey(cab()) === 'front', pan(cab()).matKey);
  ok('… „jak korpus”: formatka z płyty korpusu', pan(cab({ kolor: 'korpus' })).matKey === 'board');
  /* szafa szersza niz plyta (#42, decyzja uzytkownika 2026-11-22: „podwójna przegroda na styku”): przycisk „dnowienstyk” */
  { const kolS = () => ({ kind: 'doors', w: null, doors: 1, shelfTargets: [null, null], drazki: [], drawers: [], doorWidths: [], mirrors: [], handles: [], hinges: [], rails: [] });
    const c0 = { name: 'S', W: 3000, H: 2400, D: 600, back: 'none', plinth: { on: false }, legs: { on: true, height: 100 }, levels: [{ h: null, cols: [kolS(), kolS()] }] };
    const g0 = geo(c0), e0 = g0.msgs.filter((m) => /^(Dno|Wieniec|Dno \/ wieniec) \d.* nie mieści się na arkuszu/.test(m.text));
    ok('szafa 3000: dno i wieniec za długie — błąd z przyciskiem „dnowienstyk”', e0.length >= 1 && e0.every((m) => /\|dnowienstyk/.test(m.text)), e0.map((m) => m.text).join(' / ').slice(0, 300));
    // to, co robi przycisk: dwie przegrody na styku, osobne dna i wience
    const c1 = JSON.parse(JSON.stringify(c0)); Object.assign(c1.levels[0].cols[0], { przegrodaPodw: true, przegrodaOsobneDna: true, przegrodaOsobneWience: true });
    const g1 = geo(c1), kaw = g1.panels.filter((q) => /^(Dno|Wieniec) (lewe|prawe|lewy|prawy)$/.test(q.name)), pr = g1.panels.filter((q) => /^Przegroda/.test(q.name));
    ok('po kliknięciu: dwie przegrody na styku, dno i wieniec z dwóch kawałków, bez błędów arkusza',
      kaw.length >= 4 && pr.reduce((a, q) => a + q.qty, 0) === 2 && !g1.msgs.some((m) => /nie mieści się na arkuszu/.test(m.text)),
      JSON.stringify({ kaw: kaw.map((q) => [q.name, q.a, q.qty]), pr: pr.map((q) => [q.name, q.a, q.b, q.qty]) })); }
  /* plecy HDF za duze na arkusz (2026-11-22, #43): przycisk „Plecy z kawałków” — plecy w kolumnach, laczenia na przegrodach i polkach */
  { const kolP = () => ({ kind: 'doors', w: null, doors: 1, shelfTargets: [null, null], drazki: [], drawers: [], doorWidths: [], mirrors: [], handles: [], hinges: [], rails: [] });
    const c0 = { name: 'S', W: 2400, H: 2500, D: 600, back: 'hdf', plinth: { on: false }, legs: { on: false }, levels: [{ h: null, cols: [kolP(), kolP()] }] };
    const g0 = geo(c0), e0 = g0.msgs.find((m) => /^Plecy HDF .* nie mieści się na arkuszu/.test(m.text));
    ok('plecy HDF 2398 × 2498 za duże: błąd z przyciskiem „plecykawalki”', !!e0 && /\|plecykawalki/.test(e0.text), e0 ? e0.text : g0.msgs.map((m) => m.text).join(' / ').slice(0, 300));
    const c1 = JSON.parse(JSON.stringify(c0)); c1.levels.forEach((lv) => lv.cols.forEach((k) => { k.backMode = 'hdf'; }));
    const g1 = geo(c1), pl = g1.panels.filter((q) => q.name === 'Plecy HDF');
    ok('po kliknięciu: plecy z dwóch kawałków (łączenie na przegrodzie), bez błędu arkusza', pl.length === 2 && !g1.msgs.some((m) => /nie mieści się na arkuszu/.test(m.text)),
      JSON.stringify(pl.map((q) => [q.a, q.b])));
    const c2 = { ...c0, levels: [{ h: null, cols: [kolP()] }] }, e2 = geo(c2).msgs.find((m) => /^Plecy HDF .* nie mieści się/.test(m.text));
    ok('bez przegród i poziomów — bez przycisku, rada „dodaj przegrodę albo poziom”', !!e2 && !/\|plecykawalki/.test(e2.text) && /dodaj przegrodę/.test(e2.text), e2 && e2.text); }
  /* wzory z palety makiety bez ostrzezen od razu po wstawieniu (2026-11-22, #40): „Szafa”, „Szafa, 1 drzwi” — polki poza zawiasami;
     „Dolna z szufladami” — luz, przy ktorym fronty sa rowne */
  { const wz = G.MAK_PALETA.flatMap((gr) => gr.wzory || []);
    const uwagi = (id) => { const w = wz.find((q) => q.id === id); let c = G.makeFromTemplate(w.tpl); c = JSON.parse(JSON.stringify(c.cab || c)); w.mod(c, 'vbox');
      c = G.migrateCab(c, M0); G.wzorBezUwag(c, M0); return geo(c).msgs.filter((q) => q.level !== 'info').map((q) => q.text.slice(0, 90)); };
    for (const id of ['szafaW', 'szafa1', 'szuflady', 'dolna2'])
      { const u = uwagi(id); ok(`wzór „${(wz.find((q) => q.id === id) || {}).nazwa}” z palety — bez ostrzeżeń (zawiasy poza półkami, równe fronty)`, !u.length, JSON.stringify(u)); } }
  /* przegrody pionowe cofniete (uzytkownik 2026-11-22): biurko wiszace — przegrody o grubosc frontu krotsze, fronty szuflad przed nimi,
     miedzy frontami tylko luz; pole recznie dla kazdej szafki */
  { const tp = G.makeFromTemplate('biurko-wiszace');
    const c0 = tp.cab || tp, gB = geo(c0), gZ = geo({ ...c0, przegrodyCof: 0 });
    const fr = (g) => (g.levels[0].cols || []).flatMap((c) => (c.drawers || []).map((d) => ({ x: d.x, w: d.w }))).sort((a, b) => a.x - b.x);
    const f = fr(gB), f0 = fr(gZ), luz = f.slice(1).map((d, k) => Math.round((d.x - (f[k].x + f[k].w)) * 10) / 10);
    ok('biurko wiszące: przegrody cofnięte o 18 (głębokość −18), fronty szersze, między frontami luz 2 mm, fronty równe', G.przegrodyCofOf(c0) === 18 && gZ.dividerDepth - gB.dividerDepth === 18
      && f.length === 3 && f[1].w > f0[1].w + 10 && luz.every((v) => v === 2) && Math.max(...f.map((d) => d.w)) - Math.min(...f.map((d) => d.w)) <= 1
      && Math.abs(f[0].x - 20) < 0.6 && Math.abs(f[2].x + f[2].w - (c0.W - 20)) < 0.6,
      JSON.stringify({ cof: G.przegrodyCofOf(c0), d: [gZ.dividerDepth, gB.dividerDepth], w: [f0.map((d) => d.w), f.map((d) => d.w)], x: f.map((d) => d.x), luz }));
    const fP = (gB.panels || []).find((q) => /^Przegroda pionowa/.test(q.name));
    ok('formatka „Przegroda pionowa” krótsza o cofnięcie', fP && fP.b === gB.dividerDepth, JSON.stringify(fP && { a: fP.a, b: fP.b }));
    ok('za drzwiami przesuwnymi — większe z dwóch cofnięć', G.przegrodyCofOf({ __przegrodyCof: 80, przegrodyCof: 18 }) === 80 && G.przegrodyCofOf({ przegrodyCof: 30 }) === 30); }
  /* blat biurka wiszacego na mimosrodach (uzytkownik 2026-11-23): trzpienie od spodu wienca, mimosrody w bokach i przegrodach
     34 mm pod ich gora; bez konfirmatow wienca (lby na wierzchu blatu); w zamowieniu „Mimośród z trzpieniem”, kolejnosc montazu */
  { const tp = G.makeFromTemplate('biurko-wiszace'), c0 = tp.cab || tp, g = geo(c0);
    const plan = (n) => (g.drillPlan || []).filter((p) => p.panel === n || p.panel.endsWith(n)).flatMap((p) => p.rows || []);
    const wien = plan('Wieniec'), bokL = plan('Bok lewy'), prz = (g.drillPlan || []).filter((p) => /Przegroda/.test(p.panel)).flatMap((p) => p.rows || []);
    const mimoBok = bokL.find((r) => /^mimośród — wieniec/.test(r.kind)), mimoPrz = prz.filter((r) => /^mimośród — wieniec/.test(r.kind));
    const hw = (g.hardware || []).find((h) => h.name === 'Mimośród z trzpieniem');
    const nPrzeg = (g.dividers || []).length;
    ok('biurko wiszące: wieniec bez konfirmatów do boków i przegród, trzpienie od spodu (boki + przegrody)', !wien.some((r) => /^konfirmat/.test(r.kind))
      && wien.filter((r) => /^trzpień mimośrodu/.test(r.kind)).length === 2 + nPrzeg, JSON.stringify(wien.map((r) => r.kind)));
    ok('mimośród w boku 34 mm pod górą boku, w przegrodach też', !!mimoBok && mimoBok.ys.length === 1 && Math.abs(mimoBok.ys[0] - (c0.H - 18 - 34 - (g.leftY0 || 0))) <= 1 && mimoPrz.length === nPrzeg,
      JSON.stringify({ bok: mimoBok && mimoBok.ys, prz: mimoPrz.map((r) => r.ys), H: c0.H }));
    ok('zamówienie: „Mimośród z trzpieniem” na każde złącze blatu, kolejność montażu w notatce', !!hw && hw.qty >= 2 * 2 + nPrzeg * 2
      && (g.montazKolejnosc || []).some((m) => /Blat \(wieniec\) na mimośrodach/.test(m)), JSON.stringify({ hw: hw && hw.qty, nPrzeg })); }
  /* przeciaganie biurka wiszacego (uzytkownik 2026-11-23: „nie przyciąga się do półek szafki obok i nie pokazuje tej linii”): szafa
     obok z szufladami na dole i polka miedzy poziomami tuz pod biurkiem — lapala tylko polki w kolumnach, polki miedzy poziomami nie */
  { const tp = G.makeFromTemplate('biurko-wiszace'), bw = JSON.parse(JSON.stringify(tp.cab || tp)); bw.dolGorny = 700;
    const szafa = { name: 'Szafa', W: 600, H: 2500, D: 600, plinth: { on: true, height: 100, mode: 'under', setback: 0 },
      levels: [{ h: 530, cols: [{ kind: 'drawers', w: null, drawers: [{ h: 'auto', front: null, handle: true }, { h: 'auto', front: null, handle: true }] }] },
        { h: null, cols: [{ kind: 'doors', w: null, doors: 1, shelfTargets: [null, null] }] }] };
    const mt = () => JSON.parse(JSON.stringify(G.defaultMaterials));
    const pr = { name: 'T', active: 1, prices: {}, runs: [{ id: 'c1', name: 'Ściana', mountY: 0, H: 2500, D: 600, gap: 0, tier: 'dolny' }],
      items: [{ cab: G.migrateCab(szafa), mat: mt(), runId: 'c1', offset: 0 }, { cab: G.migrateCab(bw), mat: mt(), runId: 'c1', offset: 0 }] };
    const l = G.makLapaniePion(pr, 1).filter((q) => /półki między poziomami/.test(q.opis)).map((q) => q.dy).sort((a, b) => a - b);
    ok('biurko wiszące 700 nad podłogą przy szafie (cokół 100, szuflady 530): łapie półkę między poziomami — dół −52 (spód) i −34 (wierzch)',
      l.includes(-52) && l.includes(-34), JSON.stringify(l)); }
  /* szuflady push to open (uzytkownik 2026-11-23): V-BOX 3D Slim PUSH II i DXP-3D Synchro PUSH (katalog Sevroll 2026 s. 38–43, 114–117) */
  { const szaf = (sys) => ({ name: 'P', W: 600, H: 720, D: 560, levels: [{ h: null, cols: [{ kind: 'drawers', w: null,
      drawers: [0, 1, 2].map(() => ({ h: 'auto', front: null, handle: false, push: true, ...(sys === 'dxs' ? { system: 'dxs' } : {}) })) }] }] });
    const gV = geo(szaf('vbox')), gD = geo(szaf('dxs'));
    const hw = (g, re) => (g.hardware || []).filter((h) => re.test(h.name));
    const pV = hw(gV, /^Prowadnica Sevroll V-BOX 3D Slim PUSH II/), drz = hw(gV, /^Drążek synchronizujący/)[0], moc = hw(gV, /^Mocowania drążka/)[0];
    const LW = 600 - 2 * 18;
    ok('V-BOX PUSH II: prowadnice PUSH II, drążek synchronizujący na szufladę (LS = LW − 106), 2 kpl. mocowań na drążek',
      pV.reduce((a, h) => a + h.qty, 0) === 3 && drz && drz.qty === 3 && new RegExp(`LS ${LW - 106} mm`).test(drz.spec) && moc && moc.qty === 6,
      JSON.stringify({ pV: pV.map((h) => h.name + ' ' + h.qty), drz, moc }));
    const pD = hw(gD, /^Prowadnica Sevroll DXP-3D Synchro PUSH/), nlD = (gD.levels[0].cols[0].drawers || []).map((d) => d.nl);
    ok('DXP-3D PUSH: komplet na szufladę, NL najwyżej 550 (korpus 560 dałby 550 i tak; bez DXS-3D w zamówieniu)', pD.reduce((a, h) => a + h.qty, 0) === 3
      && nlD.every((v) => v <= 550) && !hw(gD, /^Prowadnica Sevroll DXS-3D/).length, JSON.stringify({ pD: pD.map((h) => h.spec), nlD }));
    const gD6 = geo({ ...szaf('dxs'), D: 650 }), nl6 = (gD6.levels[0].cols[0].drawers || []).map((d) => d.nl);
    ok('DXP-3D PUSH w korpusie 650: NL 550 (DXS-3D dałby 600)', nl6.every((v) => v === 550), JSON.stringify(nl6));
    ok('uwaga: front min. 4 mm od korpusu, drążek w zamówieniu', (gV.msgs || []).some((m) => /push to open.*co najmniej 4 mm/.test(m.text)), '');
    // drazek tylko przy froncie szerszym niz 500 mm (uzytkownik 2026-11-23); ceny 11 zl / 10 zl
    const gV5 = geo({ ...szaf('vbox'), W: 500 }), drz5 = hw(gV5, /^Drążek synchronizujący/);
    ok('V-BOX PUSH II w szafce 500 (front ok. 496): bez drążka; w 600 — z drążkiem; ceny drążek 11, mocowania 10',
      !drz5.length && hw(gV5, /^Prowadnica Sevroll V-BOX 3D Slim PUSH II/).length > 0 && G.hwDefaultPrice({ name: 'Drążek synchronizujący V-BOX 3D Slim PUSH II' }) === 11
      && G.hwDefaultPrice({ name: 'Mocowania drążka synchronizującego V-BOX PUSH II' }) === 10, JSON.stringify(drz5));
  }
  /* Blum TANDEMBOX antaro (uzytkownik 2026-11-23): boki jak V-BOX, tabele Blum; dno i tyl z 18 — stale ostrzezenie o frezie do 16 */
  { const szT = (ext = {}, D = 560) => ({ name: 'T', W: 600, H: 720, D, levels: [{ h: null, cols: [{ kind: 'drawers', w: null,
      drawers: [0, 1, 2].map(() => ({ h: 'auto', front: null, handle: true, system: 'tbx', ...ext })) }] }] });
    const g = geo(szT()), ds = g.levels[0].cols[0].drawers, LW = 600 - 36;
    const err = (g.msgs || []).filter((m) => m.level === 'error').map((m) => m.text.slice(0, 120));
    ok('TANDEMBOX: 3 szuflady bez błędów, system tbx, wysokości z tabeli Blum, NL z listy 270–600', !err.length && ds.length === 3 && ds.every((d) => d.system === 'tbx'
      && [79.5, 95.5, 127.5, 176, 208].includes(d.hClass) && [270, 300, 350, 400, 450, 500, 550, 600].includes(d.nl)), JSON.stringify({ err, h: ds.map((d) => [d.hClass, d.nl]) }));
    const hw = (g.hardware || []).filter((h) => h.name === 'Szuflada Blum TANDEMBOX antaro');
    ok('zamówienie: „Szuflada Blum TANDEMBOX antaro” 3 kpl. (litera, NL, 30 kg — 578), cena 205; bez prowadnic V-BOX', hw.reduce((a, h) => a + h.qty, 0) === 3
      && hw.every((h) => /^[NMKCD], NL \d+ mm, 30 kg \(prowadnica 578\)/.test(h.spec)) && G.hwDefaultPrice({ name: 'Szuflada Blum TANDEMBOX antaro' }) === 205
      && !(g.hardware || []).some((h) => /^Prowadnica Sevroll V-BOX/.test(h.name)), JSON.stringify(hw.map((h) => h.spec)));
    const dno = (g.panels || []).filter((p) => /dno szuflady/i.test(p.name)), tyl = (g.panels || []).filter((p) => /tył szuflady/i.test(p.name));
    const d0 = ds[0];
    ok('formatki: dno LW − 75 × NL − 24, tył LW − 87 × (69 / 84 / 116 / 167 / 199)', dno.length > 0 && tyl.length > 0
      && dno.some((p) => [p.a, p.b].includes(LW - 75) && [p.a, p.b].includes(d0.nl - 24))
      && tyl.some((p) => [p.a, p.b].includes(LW - 87) && [69, 84, 116, 167, 199].some((v) => [p.a, p.b].includes(v))),
      JSON.stringify({ dno: dno.map((p) => [p.a, p.b]), tyl: tyl.map((p) => [p.a, p.b]), nl: d0.nl }));
    const st = (g.msgs || []).find((m) => m.staly);
    ok('stałe ostrzeżenie: frez dna i tyłu z 18 do 16 mm; w notatce montażowej', !!st && /frezuj do 16 mm/.test(st.text) && (g.montazKolejnosc || []).some((m) => /TANDEMBOX.*16 mm/.test(m)),
      st && st.text.slice(0, 120));
    const plan = (g.drillPlan || []).flatMap((p) => p.rows || []).map((r) => r.note || '');
    ok('plan wierceń: prowadnica Blum 578, oś 33 mm, otwory z tabeli', plan.some((n) => /prowadnicy Blum 578, NL \d+; wkręty w osi 33 mm/.test(n)), plan.find((n) => /Blum/.test(n)) || '');
    const g65 = geo(szT({ nosnosc: 65 }, 700)), d65 = g65.levels[0].cols[0].drawers;
    ok('TANDEMBOX 65 kg w korpusie 700: NL 650, bez wysokości N, w zamówieniu 576', d65.every((d) => d.nl === 650 && d.hClass !== 79.5 && d.nosnosc === 65)
      && (g65.hardware || []).some((h) => h.name === 'Szuflada Blum TANDEMBOX antaro' && /65 kg \(prowadnica 576\)/.test(h.spec)), JSON.stringify(d65.map((d) => [d.hClass, d.nl, d.nosnosc])));
    // 576 — otwory z katalogu Blum s. 345 (2026-11-24): NL 650 — 19, 28, 37, 115, 261, 293; 28 tylko 4 × 15, 293 tylko EURO; opcjonalny 549
    const n65 = (g65.drillPlan || []).flatMap((p) => p.rows || []).map((r) => r.note || '').find((n) => /prowadnicy Blum 576/.test(n)) || '';
    ok('plan wierceń 576 (NL 650): otwory 19, 28, 37, 115, 261, 293; 28 — wkręt 4 × 15, 293 — EURO; opcjonalnie 549', /19, 28, 37, 115, 261, 293 mm od przedniej krawędzi \(28 — tylko wkręt do płyty wiórowej 4 × 15, 293 — tylko wkręt EURO Ø6 × 14,5\); opcjonalnie dla stabilności 549 mm/.test(n65), n65);
    const gN = geo(szT({ h: 79.5, nl: 300 })), eN = (gN.msgs || []).find((m) => /TANDEMBOX N ma prowadnice tylko NL/.test(m.text));
    ok('TANDEMBOX N z NL 300: błąd z przyciskiem NL 400', !!eN && /\|fixnl:0:0:\d:400$/.test(eN.text), eN && eN.text);
    /* Blum TANDEM 17–19 (560F): jak DXS-3D z liczbami Blum (uzytkownik 2026-11-23) */
    const szD = (ext = {}) => ({ name: 'T', W: 600, H: 720, D: 560, levels: [{ h: null, cols: [{ kind: 'drawers', w: null,
      drawers: [0, 1, 2].map(() => ({ h: 'auto', front: null, handle: true, system: 'dxs', ...ext })) }] }] });
    const gT = geo(szD({ blum: true })), gX = geo(szD()), dT = gT.levels[0].cols[0].drawers, dX = gX.levels[0].cols[0].drawers;
    const errT = (gT.msgs || []).filter((m) => m.level === 'error').map((m) => m.text.slice(0, 100));
    ok('TANDEM: bez błędów; najniższa prowadnica na dnie (DXS-3D 2 mm wyżej), spód dna 27,5 nad szyną, boki 12 pod dnem', !errT.length
      && dT.every((d) => d.blum && d.dnoOd === 27.5 && d.bokOd === 15.5) && Math.abs((dX[0].rail.y0 - dT[0].rail.y0) - 2) < 0.01 && Math.abs(dX[0].rail.y0 - gX.interior.y0 - 2) < 0.01, JSON.stringify({ errT, y: [dT[0].rail.y0, dX[0].rail.y0, gX.interior.y0], d: dT.map((d) => [d.dnoOd, d.bokOd]) }));
    ok('DXS-3D: notatka montażowa „dolna prowadnica 2 mm nad dnem” (2026-11-24); TANDEM bez niej', (gX.montazKolejnosc || []).some((t) => /Szuflady DXS-3D \(1 — najniższe w kolumnach\): dolna prowadnica 2 mm nad dnem szafki/.test(t))
      && !(gT.montazKolejnosc || []).some((t) => /dolna prowadnica 2 mm nad dnem/.test(t)), (gX.montazKolejnosc || []).join(' / '));
    const hT = (gT.hardware || []).filter((h) => h.name === 'Prowadnica Blum TANDEM 560F');
    ok('TANDEM w zamówieniu: „Prowadnica Blum TANDEM 560F” 3 kpl., 100 zł; bez kompletów DXS-3D', hT.reduce((a, h) => a + h.qty, 0) === 3
      && G.hwDefaultPrice({ name: 'Prowadnica Blum TANDEM 560F' }) === 100 && !(gT.hardware || []).some((h) => /^Prowadnica Sevroll DXS/.test(h.name)), JSON.stringify(hT.map((h) => h.spec)));
    const planT = (gT.drillPlan || []).flatMap((p) => p.rows || []).map((r) => r.note || '');
    ok('plan wierceń TANDEM: kreska spodu prowadnicy, wkręty w osi 37, pierwszy 37 od przodu', planT.some((n) => /prowadnicy Blum TANDEM 560F, NL \d+; wkręty w osi 37 mm nad kreską, pierwszy 37 mm/.test(n)), planT.find((n) => /TANDEM/.test(n)) || '');
    ok('wybór „TANDEM”: DXS z flagą blum, NL z listy TANDEM (270 zostaje, DXS-3D go nie ma); powrót do DXS-3D zdejmuje flagę',
      G.ustawSystemIPush({ h: 'auto', nl: 270 }, 'tandem').blum === true && G.ustawSystemIPush({ h: 'auto', nl: 270 }, 'tandem').nl === 270
      && G.ustawSystemIPush({ h: 'auto', nl: 270 }, 'tandem').system === 'dxs' && !('blum' in G.ustawSystemIPush({ system: 'dxs', blum: true, nl: 270 }, 'dxs'))
      && G.ustawSystemIPush({ system: 'dxs', blum: true, nl: 270 }, 'dxs').nl === null);
    ok('wybór „TANDEMBOX 65 kg” / powrót do V-BOX czyści nośność', G.ustawSystemIPush({ h: 'auto', handle: true }, 'tbx-65').nosnosc === 65
      && G.ustawSystemIPush({ system: 'tbx', nosnosc: 65, nl: 650 }, 'tbx').nl === null && !('nosnosc' in G.ustawSystemIPush({ system: 'tbx', nosnosc: 65 }, 'vbox')));
    ok('przełączenie wersji: push — bez uchwytu, NL 600 DXS → puste przy DXP; powrót — uchwyt wraca',
      G.ustawPushSzuflady({ system: 'dxs', nl: 600, handle: true }, true).nl === null && G.ustawPushSzuflady({ system: 'dxs', nl: 600, handle: true }, true).handle === false
      && G.ustawPushSzuflady({ push: true, handle: false }, false).handle === true && !('push' in G.ustawPushSzuflady({ push: true }, false))); }
  { const mk = (sp) => G.sprzetCiagu({ sprzetCiagu: { typ: 'maskownica', ...sp } }).kolor;
    ok('maskownica: domyślnie jak korpus, stare „front” bez wyboru — korpus, wybrane — fronty', mk({}) === 'korpus' && mk({ kolor: 'front' }) === 'korpus' && mk({ kolor: 'front', kolorWyb: true }) === 'front'); }
  ok('kolor na rysunku: jak fronty / jak korpus', G.kolorCokolu(cab(), M0) === '#112233' && G.kolorCokolu(cab({ kolor: 'korpus' }), M0) === '#ddccbb');
  const same = { ...cab(), frontSameAsBoard: true };
  ok('fronty z płyty korpusu: formatka z płyty korpusu (ta sama płyta)', G.cokolKey(same) === 'board');
}

/* Eksport do Korner Go (2026-12-03): pola tekstu do schowka (import sprawdzony w Kornerze: bez naglowka, kropka, polskie litery,
   Opis do 30 znakow), kody, zapis w projekcie */
{
  console.log('\n== Korner Go: tekst do importu ==');
  ok('tekst: polskie litery zostają, × → x, myślnik → -, średnik → przecinek, bez cudzysłowu',
    G.kornerTekst('Blat ciągu — wycięcie pod płytę 560 × 490; „x”') === 'Blat ciągu - wycięcie pod płytę 560 x 490, x', G.kornerTekst('Blat ciągu — wycięcie pod płytę 560 × 490; „x”'));
  ok('kod: wielkie litery, bez spacji, bez polskich liter', G.kornerKod(' wdc wiolam0263 ') === 'WDCWIOLAM0263' && G.kornerKod('ł1') === 'L1');
  const W = [{ name: 'Bok', a: 720.4, b: 560, qty: 2, edges: { a1: true, a2: false, b1: true, b2: true }, matId: 'P', matName: 'Płyta Biały', matKey: 'board', rotatable: false, szafki: 'Szafka 1' },
    { name: 'Blat ciągu — wycięcie pod płytę 560 × 490', a: 1800, b: 600, qty: 1, edges: { a1: true, a2: false, b1: false, b2: false }, matId: 'B', matName: 'Blat roboczy', matKey: 'worktop', rotatable: true, szafki: 'Ściana 1' }];
  const c = G.kornerCsv(W, { P: { kod: 'wdcwiolam0263', obrzeze: 'SIGOBRABS1260' } }).split('\r\n');
  ok('wiersz bez nagłówka: kod, wymiar z kropką, lewy (wzdłuż długości), górny i dolny, Struktura 1, Info1; blat domyślnie poza tekstem',
    c.length === 2 && c[1] === '' && c[0] === 'WDCWIOLAM0263;720.4;560;2;Bok;SIGOBRABS1260;;SIGOBRABS1260;SIGOBRABS1260;1;;;0;;0;;Szafka 1;;;;;;;;;;;', c.join(' / '));
  const c2 = G.kornerCsv(W, { B: { plik: true } }).split('\r\n');
  const b2 = (c2[1] || '').split(';');
  ok('bez kodu: nazwa z programu i „obrzeże …”; blat zaznaczony — w tekście; nazwa > 30 znaków — skrót w Opis, cała w Info2',
    c2[0].startsWith('Płyta Biały;720.4;560;2;Bok;obrzeże Płyta Biały;;') && b2.length === 28 && b2[0] === 'Blat roboczy' && b2[4] === 'Blat ciągu - wycięcie pod p...'
    && b2[4].length === 30 && b2[16] === 'Ściana 1' && b2[17] === 'Blat ciągu - wycięcie pod płytę 560 x 490', c2.join(' / '));
  ok('pusta lista — pusty tekst', G.kornerCsv([], {}) === '');
  // Info: lista szafek po przecinkach w kawalki do 50 znakow — Info1, potem Info3..5 (2026-12-05)
  const dl = Array.from({ length: 14 }, (_, i) => `Szafka ${i + 1}`).join(', ');
  const inf = G.kornerInfoSzafek(dl);
  ok('długa lista szafek: kawałki ≤ 50 znaków, cięte na przecinkach, najwyżej 4 pola', inf.length >= 2 && inf.length <= 4 && inf.every((x) => x.length <= 50) && inf[0].startsWith('Szafka 1, Szafka 2') && !inf[0].endsWith(','), JSON.stringify(inf));
  const r = G.kornerCsv([{ ...W[0], szafki: dl }], {}).split(';');
  ok('w wierszu: Info1 = początek listy, Info3 = dalszy ciąg (Info2 wolne dla długiej nazwy)', r[16] === inf[0] && r[17] === '' && r[18] === inf[1] && r.length === 28, JSON.stringify(r.slice(16, 21)));
  // audyt GPT N192: jedna dluga nazwa szafki — Info1 puste, urwany poczatek w Info3 (regresja z #46)
  // 60 znakow — nazwa z audytu; 49 / 50 / 51 — bez spacji na koncu (tekst do Kornera jest przyciety)
  const nz = (n) => (n === 60 ? 'Szafka pod umywalkę obok pralki z koszem i dwiema szufladami' : 'Szafka pod umywalkę ' + 'ł'.repeat(n - 20));
  const i49 = G.kornerInfoSzafek(nz(49)), i50 = G.kornerInfoSzafek(nz(50)), i51 = G.kornerInfoSzafek(nz(51)), i60 = G.kornerInfoSzafek(nz(60));
  ok('N192: nazwa szafki 49 i 50 znaków — cała w Info1; 51 i 60 — skrót z „...” w Info1 (≤ 50), nic w Info3',
    i49.length === 1 && i49[0] === nz(49) && i50.length === 1 && i50[0] === nz(50)
    && [i51, i60].every((x) => x.length === 1 && x[0].length <= 50 && x[0].endsWith('...') && x[0].startsWith('Szafka pod umywalkę')), JSON.stringify([i51, i60]));
  const i60l = G.kornerInfoSzafek(`${nz(60)}, Szafka 2, ${nz(55)}`);
  ok('N192: lista z długimi nazwami — Info1 zaczyna się od pierwszej szafki, każde pole ≤ 50, skróty z „...”',
    i60l[0].startsWith('Szafka pod umywalkę') && i60l[0].endsWith('...') && i60l.every((x) => x.length <= 50) && i60l.some((x) => x.includes('Szafka 2')), JSON.stringify(i60l));
  const r60 = G.kornerCsv([{ ...W[0], szafki: nz(60) }], {}).split(';');
  ok('N192: w wierszu CSV Info1 = skrót nazwy, Info3 puste', r60[16] === i60[0] && r60[18] === '', JSON.stringify(r60.slice(16, 21)));
  ok('obróbka: formatka z otworem albo „wycięcie” w nazwie trafia do uwagi', G.kornerUwagi([{ ...W[0], otwory: [{ u: 1, v: 1, du: 5, dv: 5 }] }, { ...W[1], name: 'Półka — wycięcie 100 × 50' , matKey: 'board' }], { B: { plik: true } }).obrobka.length === 2);
  ok('N280: „Maskownica otworu” bez otworu — bez uwagi o obróbce (dopisek programu „— wycięcie …” dalej tak)',
    G.kornerUwagi([{ ...W[1], name: 'Maskownica otworu', matKey: 'board' }], { B: { plik: true } }).obrobka.length === 0);
  // domyslne kody (uzytkownik 2026-12-04: „domyślna biały mat” — WDCWIOLAM0263)
  const bialy = { name: 'Płyta', color: '#E8E6E1', thickness: 18 };
  ok('domyślny kod: biały mat 18 — WDCWIOLAM0263 + obrzeże SIGOBRABS1260; HDF biały 3 — WDCHDFLAK0001',
    JSON.stringify(G.kornerDomyslne(bialy, 'board')) === '{"kod":"WDCWIOLAM0263","obrzeze":"SIGOBRABS1260"}'
    && JSON.stringify(G.kornerDomyslne({ name: 'HDF', color: '#e8e6e1', thickness: 3 }, 'back')) === '{"kod":"WDCHDFLAK0001"}');
  ok('bez domyślnego: inny kolor, inna grubość, własna płyta, dekor, lakier, blat, biała płyta 18 jako plecy',
    [G.kornerDomyslne({ color: '#7a5638', thickness: 18 }, 'board'), G.kornerDomyslne({ color: '#7a5638', thickness: 3 }, 'back'), G.kornerDomyslne({ ...bialy, thickness: 16 }, 'board'), G.kornerDomyslne({ ...bialy, plyta: 'p1' }, 'board'),
      G.kornerDomyslne({ ...bialy, decor: 'Egger W1000' }, 'board'), G.kornerDomyslne({ ...bialy, lakier: true }, 'front'), G.kornerDomyslne(bialy, 'worktop'), G.kornerDomyslne(bialy, 'back')].every((x) => x === null));
  ok('domyślny kod: Dąb wotan 18 — WDCWIOLAM0044 z obrzeżem POKOBRABS0019, HDF wotan 3 — WDCHDFLAK0048 („domyślny wotan”, „hdf wotan”)',
    G.kornerDomyslne({ color: '#B39A76', thickness: 18 }, 'shelf').kod === 'WDCWIOLAM0044' && G.kornerDomyslne({ color: '#b39a76', thickness: 3 }, 'back').kod === 'WDCHDFLAK0048'
    && G.kornerDomyslne({ color: '#b39a76', thickness: 18 }, 'board').obrzeze === 'POKOBRABS0019');
  // reguly slojow szafki (2026-12-05)
  const pb = (name, matKey = 'board') => ({ name, matKey });
  const cabR = { grainMatters: true, slojeNiew: true, slojeFronty: 'szer' };
  ok('reguły słojów: bok wzdłuż, półka (niewidoczna) dowolnie, front w poprzek, plecy dowolnie; wyjątek ma pierwszeństwo',
    G.slojeFormatki(pb('Bok'), cabR) === 'dl' && G.slojeFormatki(pb('Półka przelotowa'), cabR) === 'dow' && G.slojeFormatki(pb('Front szuflady'), cabR) === 'szer'
    && G.slojeFormatki(pb('Plecy HDF', 'back'), cabR) === 'dow' && G.slojeFormatki({ ...pb('Front szuflady'), sloje: 'dl' }, cabR) === 'dl');
  ok('reguła frontów działa też bez „Kierunek usłojenia” (reszta dowolnie); stare wywołanie z samym grainMatters',
    G.slojeFormatki(pb('Drzwi nakładane'), { grainMatters: false, slojeFronty: 'dl' }) === 'dl' && G.slojeFormatki(pb('Bok'), { grainMatters: false, slojeFronty: 'dl' }) === 'dow'
    && G.slojeFormatki(pb('Bok'), true) === 'dl' && G.slojeFormatki(pb('Bok'), false) === 'dow');
  ok('przyciski zbiorcze: „fronty w poprzek” zdejmuje tylko wyjątki frontów', JSON.stringify(G.slojeRegula({ sloje: { 'Front szuflady': 'dl', 'Półka': 'dl' } }, 'fronty-szer')) === '{"slojeFronty":"szer","sloje":{"Półka":"dl"}}');
  ok('domyślny kod: HDF sonoma 3 — WDCHDFLAK0005 („hdf sonoma”)', G.kornerDomyslne({ color: '#d8c3a0', thickness: 3 }, 'back').kod === 'WDCHDFLAK0005');
  ok('domyślny kod: Dąb sonoma 18 — WDCWIOLAM0295 z obrzeżem SIGOBRABS1119 („domyślna okleina sonoma”)', JSON.stringify(G.kornerDomyslne({ name: 'Płyta', color: '#d8c3a0', thickness: 18 }, 'front')) === '{"kod":"WDCWIOLAM0295","obrzeze":"SIGOBRABS1119"}');
  const WD = [{ ...W[0], matName: 'Płyta Biały mat', kornerDom: G.kornerDomyslne(bialy, 'board') }];
  ok('tekst: bez wpisanego kodu — domyślny kod płyty i obrzeża', G.kornerCsv(WD, {}).startsWith('WDCWIOLAM0263;720.4;560;2;Bok;SIGOBRABS1260;;SIGOBRABS1260;SIGOBRABS1260;'), G.kornerCsv(WD, {}));
  ok('tekst: kod wpisany w panelu ma pierwszeństwo przed domyślnym', G.kornerCsv(WD, { P: { kod: 'inny1', obrzeze: 'obr2' } }).startsWith('INNY1;720.4;560;2;Bok;OBR2;;OBR2;OBR2;'));
  ok('uwagi: z domyślnym kodem płyta nie jest „bez kodu”', G.kornerUwagi(WD, {}).bezKodu.length === 0 && G.kornerUwagi(WD, {}).bezObrzeza.length === 0);
  // audyt GPT N193: same spacje w polu kodu — panel ostrzegal o braku, CSV mial domyslny; ta sama regula wszedzie
  const sp = { P: { kod: '   ', obrzeze: ' ' } };
  ok('N193: kod z samych spacji = pusty — w pliku domyślny, w uwagach bez „bez kodu”, w tabeli domyślny z dopiskiem',
    G.kornerCsv(WD, sp).startsWith('WDCWIOLAM0263;720.4;560;2;Bok;SIGOBRABS1260;') && G.kornerUwagi(WD, sp).bezKodu.length === 0 && G.kornerUwagi(WD, sp).bezObrzeza.length === 0,
    JSON.stringify(G.kornerUwagi(WD, sp).bezKodu));
  ok('N193: płyta bez domyślnego + same spacje — „bez kodu” i nazwa w pliku; własny kod — bez uwagi',
    G.kornerUwagi(W.slice(0, 1), sp).bezKodu.length === 1 && G.kornerCsv(W.slice(0, 1), sp).startsWith('Płyta Biały;')
    && G.kornerUwagi(W.slice(0, 1), { P: { kod: 'k9', obrzeze: 'o9' } }).bezKodu.length === 0);
  const u = G.kornerUwagi(W, { B: { plik: true } });
  ok('uwagi: płyty bez kodu, bez kodu obrzeża, długa nazwa', u.bezKodu.length === 2 && u.bezObrzeza.length === 2 && u.dlugie.length === 1 && u.wierszy === 2 && u.sztuk === 3);
  const P = G.loadProject({ items: [{ cab: { name: 'A', W: 600, H: 720, D: 560 } }], korner: { 'x|y': { kod: ' K1 ', obrzeze: '', plik: false }, zle: 5 } });
  ok('wczytanie projektu: kody Kornera zostają (przycięte), puste i złe wpisy wypadają', JSON.stringify(P.korner) === '{"x|y":{"kod":"K1","plik":false}}', JSON.stringify(P.korner));
  const Q = G.dolaczJakoPomieszczenia({ ...P }, { ...G.loadProject({ items: [{ cab: { name: 'B', W: 600, H: 720, D: 560 } }], korner: { 'x|y': { kod: 'K2' }, 'z': { kod: 'K3' } } }) });
  ok('dołączenie projektu jako pomieszczenia: kody obu, przy tej samej płycie — bieżącego', Q.korner['x|y'].kod === 'K1' && Q.korner.z.kod === 'K3', JSON.stringify(Q.korner));
}

console.log('\n== audyt GPT N197–N200 (2026-12-05): dołączanie pliku, klucz formatki z otworem ==');
{
  const pl = (id, nazwa, kolor, grubosc) => ({ id, nazwa, kolor, grubosc, arkusz: { w: 2800, h: 2070 }, cena: 100 });
  const szafka = (name, p) => ({ cab: { name, W: 600, H: 720, D: 560 }, mat: { board: { name: p.nazwa, color: p.kolor, thickness: p.grubosc, plyta: p.id } } });
  const A = G.loadProject({ items: [szafka('A', pl('pw1', 'Płyta QA', '#eeeeee', 18))], plyty: [pl('pw1', 'Płyta QA', '#eeeeee', 18)],
    korner: { 'plyta:pw1': { kod: 'QATEST18' } }, resztki: [{ id: 'rk1', matLabel: 'Płyta QA', matId: 'plyta:pw1', w: 900, h: 600, qty: 1 }] });
  const B = G.loadProject({ items: [szafka('B', pl('pw1', 'Płyta QA', '#333333', 22))], plyty: [pl('pw1', 'Płyta QA', '#333333', 22)],
    korner: { 'plyta:pw1': { kod: 'QATEST22' } }, resztki: [{ id: 'rk1', matLabel: 'Płyta QA', matId: 'plyta:pw1', w: 1100, h: 500, qty: 1 }] });
  const uw = [];
  const J = G.dolaczJakoPomieszczenia(A, B, uw);
  const mB = J.items[1].mat.board, plB = J.plyty.find((q) => q.id === mB.plyta);
  ok('N197: inna płyta pod tym samym identyfikatorem — osobna płyta (nowy identyfikator i nazwa), szafka z pliku przepięta (22 mm, ciemna)',
    J.plyty.length === 2 && plB && plB.id !== 'pw1' && plB.grubosc === 22 && plB.nazwa === 'Płyta QA (2)' && mB.thickness === 22 && mB.color === '#333333'
    && J.items[0].mat.board.plyta === 'pw1', JSON.stringify({ plyty: J.plyty, mB }));
  ok('N197: kody Kornera — szafka z pliku pod nowym kluczem z QATEST22, szafka projektu QATEST18',
    J.korner['plyta:pw1'].kod === 'QATEST18' && (J.korner[`plyta:${plB.id}`] || {}).kod === 'QATEST22', JSON.stringify(J.korner));
  // po zapisie i ponownym wczytaniu (jak po F5) — szafka z pliku zostaje na swojej plycie
  const R = G.loadProject(JSON.parse(JSON.stringify(J)));
  const tB = G.tozsamoscPlyty(R.items[1].mat.board);
  ok('N197: po ponownym wczytaniu szafka z pliku nadal 22 mm, ciemna, z kodem QATEST22', R.items[1].mat.board.thickness === 22 && R.items[1].mat.board.color === '#333333'
    && (R.korner[tB] || {}).kod === 'QATEST22' && R.items[0].mat.board.thickness === 18, JSON.stringify({ m: R.items[1].mat.board, k: R.korner }));
  ok('N197: uwaga o płycie dodanej osobno', uw.some((t) => /płyta „Płyta QA” z pliku ma grubość 22 mm, inny kolor niż płyta „Płyta QA” w projekcie — dodana osobno jako „Płyta QA \(2\)”/.test(t)), JSON.stringify(uw));
  ok('N198: kawałki o tym samym identyfikatorze, różne wymiary — oba, różne identyfikatory, kawałek z pliku na nowej płycie',
    J.resztki.length === 2 && new Set(J.resztki.map((q) => q.id)).size === 2 && J.resztki[1].w === 1100 && J.resztki[1].matId === `plyta:${plB.id}` && J.resztki[1].matLabel === 'Płyta QA (2)',
    JSON.stringify(J.resztki));
  // ta sama plyta (te same dane i kod) — bez dubla; ten sam kawalek — nie dochodzi drugi raz
  const uw2 = [];
  const J2 = G.dolaczJakoPomieszczenia(A, G.loadProject(JSON.parse(JSON.stringify(A))), uw2);
  ok('N197/N198: dołączenie kopii tego samego projektu — jedna płyta, jeden kawałek (z uwagą), szafka na tej samej płycie',
    J2.plyty.length === 1 && J2.resztki.length === 1 && J2.items[1].mat.board.plyta === 'pw1' && uw2.length === 1 && /1 własny kawałek z pliku już jest w projekcie/.test(uw2[0]), JSON.stringify(uw2));
  // te same dane plyty, inny kod Kornera — osobna plyta
  const B3 = G.loadProject({ ...JSON.parse(JSON.stringify(A)), korner: { 'plyta:pw1': { kod: 'INNYKOD' } } });
  const J3 = G.dolaczJakoPomieszczenia(A, B3, []);
  ok('N197: ta sama płyta z innym kodem Kornera — osobna płyta, kod z pliku przy niej', J3.plyty.length === 2
    && (J3.korner[`plyta:${J3.items[1].mat.board.plyta}`] || {}).kod === 'INNYKOD' && J3.korner['plyta:pw1'].kod === 'QATEST18', JSON.stringify(J3.korner));
  // zapis sprzed poprawki: dwa kawalki o tym samym identyfikatorze — przy wczytaniu drugi dostaje nowy
  const S = G.loadProject({ items: [szafka('A', pl('pw1', 'Płyta QA', '#eeeeee', 18))], plyty: [pl('pw1', 'Płyta QA', '#eeeeee', 18)],
    resztki: [{ id: 'rk1', matLabel: 'Płyta QA', w: 900, h: 600 }, { id: 'rk1', matLabel: 'Płyta QA', w: 1100, h: 500 }] });
  ok('N198: stary zapis z dwoma kawałkami o tym samym identyfikatorze — po wczytaniu różne identyfikatory', new Set(S.resztki.map((q) => q.id)).size === 2, JSON.stringify(S.resztki));
  // N199: trzy razy ten sam pokoj; zajete (2) i (3)
  const pokoj = (n) => G.loadProject({ rooms: [{ id: 'p1', name: n }], items: [{ cab: { name: 'S', W: 600, H: 720, D: 560 }, roomId: 'p1' }] });
  let K = pokoj('Kuchnia QA');
  K = G.dolaczJakoPomieszczenia(K, pokoj('Kuchnia QA')); K = G.dolaczJakoPomieszczenia(K, pokoj('Kuchnia QA'));
  ok('N199: trzy razy „Kuchnia QA” — „Kuchnia QA”, „(2)”, „(3)”', JSON.stringify(K.rooms.map((r) => r.name)) === '["Kuchnia QA","Kuchnia QA (2)","Kuchnia QA (3)"]', JSON.stringify(K.rooms.map((r) => r.name)));
  K = G.dolaczJakoPomieszczenia(K, pokoj('Kuchnia QA (2)'));
  ok('N199: dołączenie „Kuchnia QA (2)”, gdy zajęte (2) i (3) — „Kuchnia QA (4)”', K.rooms[3].name === 'Kuchnia QA (4)', K.rooms[3].name);
  // N200: formatka z otworem ma staly klucz; wyjatek pod kluczem dziala po przesunieciu otworu
  const ob = (fromBack) => ({ on: true, side: 'left', w: 80, d: 80, fromSide: 30, fromBack, fullHeight: true, otwory: true, mask: false });
  const cabO = (fromBack, extra = {}) => ({ name: 'O', W: 600, H: 720, D: 560, grainMatters: true, obstacles: [ob(fromBack)], ...extra });
  const dw = (g) => g.panels.find((p) => /^Dno \/ wieniec — /.test(p.name));
  const g1 = geo(cabO(120)), d1 = dw(g1);
  const klucz = d1 && d1.klucz;
  const wyj = { sloje: { [klucz]: 'szer' }, edgeOverrides: { [klucz]: { a2: true } } };
  const d2 = dw(geo(cabO(140, wyj))), d1b = dw(geo(cabO(120, wyj)));
  ok('N200: dno / wieniec z otworem ma stały klucz bez położenia otworu', klucz === 'Dno / wieniec — z otworem' && d2 && d2.klucz === klucz && d2.name !== d1.name, JSON.stringify({ klucz, n1: d1 && d1.name, n2: d2 && d2.name }));
  ok('N200: po przesunięciu otworu (120 → 140 od tyłu) słoje „w poprzek” i oklejanie tyłu zostają',
    d1b.sloje === 'szer' && d1b.edges.a2 === true && d2.sloje === 'szer' && d2.edges.a2 === true && d2.a === d1.a && d2.b === d1.b, JSON.stringify({ s: d2.sloje, e: d2.edges }));
  // stary zapis po pelnej nazwie — dziala, dopoki otwor stoi w miejscu
  const stary = dw(geo(cabO(120, { sloje: { [d1.name]: 'szer' } })));
  ok('N200: stary wyjątek po pełnej nazwie nadal działa', stary.sloje === 'szer');
  // dwie polki z otworami w roznych miejscach — rozne klucze
  const g3 = geo({ name: 'O', W: 600, H: 720, D: 560, obstacles: [ob(120)], levels: [{ h: null, cols: [{ kind: 'shelves', w: null, shelfTargets: [200, 400] }] }] });
  const zOtw = g3.panels.filter((p) => p.klucz);
  ok('N200: każda formatka z otworem ma swój klucz (bez powtórzeń)', zOtw.length >= 1 && new Set(zOtw.map((p) => p.klucz)).size === zOtw.length, JSON.stringify(zOtw.map((p) => [p.name, p.klucz])));
  // N200 (drugi objaw): dwie dodatkowe formatki „Półka luzem” — kazda ma swoj klucz, wyjatek jednej nie zmienia drugiej
  const dod = (extra = {}) => ({ name: 'D', W: 600, H: 720, D: 560, grainMatters: true,
    extraParts: [{ name: 'Półka luzem', a: 710, b: 75, qty: 1 }, { name: 'Półka luzem', a: 805, b: 80, qty: 2 }], ...extra });
  const mc = G.migrateCab(dod(), M0);
  ok('N200b: stare dodatkowe formatki bez identyfikatora — po wczytaniu d1, d2', mc.extraParts.map((e) => e.id).join() === 'd1,d2', JSON.stringify(mc.extraParts));
  const luz = (g) => g.panels.filter((p) => p.name === 'Półka luzem').sort((x, y) => x.a - y.a);
  const [l710, l805] = luz(geo(dod()));
  ok('N200b: klucze „#dodatkowa:d1” i „#dodatkowa:d2”', l710.klucz === '#dodatkowa:d1' && l805.klucz === '#dodatkowa:d2', JSON.stringify([l710.klucz, l805.klucz]));
  const [w710, w805] = luz(geo(dod({ sloje: { '#dodatkowa:d1': 'szer' }, edgeOverrides: { '#dodatkowa:d1': { a1: true } } })));
  ok('N200b: „w poprzek” i przód 710 tylko w wierszu 710 — 805 bez zmian', w710.sloje === 'szer' && w710.edges.a1 && w805.sloje !== 'szer' && !w805.edges.a1,
    JSON.stringify([[w710.sloje, w710.edges], [w805.sloje, w805.edges]]));
  // stary zapis po nazwie (oba): zmiana w jednej — druga dostaje stary wyjatek pod swoim kluczem, nazwa zdjeta
  const m1 = { 'Półka luzem': 'szer' };
  G.rozdzielWyjatekNazwy(m1, l710, luz(geo(dod())));
  ok('N200b: stary wyjątek po nazwie przy zmianie jednej — druga zachowuje „w poprzek” pod swoim kluczem',
    m1['#dodatkowa:d2'] === 'szer' && m1['Półka luzem'] === undefined, JSON.stringify(m1));
  // formatka bez klucza o tej nazwie — wpis po nazwie zostaje dla niej
  const m2 = { 'Półka luzem': 'szer' };
  G.rozdzielWyjatekNazwy(m2, l710, [...luz(geo(dod())), { name: 'Półka luzem', a: 500, b: 300 }]);
  ok('N200b: wpis po nazwie zostaje, gdy używa go formatka bez klucza', m2['Półka luzem'] === 'szer' && m2['#dodatkowa:d2'] === 'szer', JSON.stringify(m2));
  // dwie takie same dodatkowe formatki w jednym wierszu tabeli — wiersz ma oba klucze
  const gr = G.groupPanels(geo({ ...dod(), extraParts: [{ name: 'X', a: 500, b: 300, qty: 1 }, { name: 'X', a: 500, b: 300, qty: 1 }] }).panels).find((p) => p.name === 'X');
  ok('N200b: dwie identyczne dodatkowe formatki — jeden wiersz (2 szt.) z oboma kluczami', gr.qty === 2 && JSON.stringify(G.kluczeWiersza(gr)) === '["#dodatkowa:d1","#dodatkowa:d2"]', JSON.stringify(gr));
  ok('N205: „widoczne wzdłuż” po „fronty w poprzek” — fronty znów wzdłuż (slojeFronty zdjęte)', G.slojeRegula({ slojeFronty: 'szer' }, 'widoczne').slojeFronty === null
    && G.slojeFormatki({ name: 'Drzwi nakładane', matKey: 'front' }, { grainMatters: true, slojeNiew: true, slojeFronty: null }) === 'dl');
  // N206: drzwi na osobnej plycie z arkuszem 600 × 500 — blad arkusza; po lakierowaniu frontow — bez niego, bok nadal sprawdzany
  const Mf = { ...M0, front: { ...M0.front, name: 'Mała QA', plyta: 'pwm', arkusz: { w: 600, h: 500 } }, board: { ...M0.board, arkusz: { w: 600, h: 500 } } };
  const c206 = { name: 'L', W: 600, H: 720, D: 560, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] };
  const e206 = (cab) => G.computeGeo(G.migrateCab(JSON.parse(JSON.stringify(cab)), Mf), Mf).msgs.filter((m) => m.level === 'error' && /nie mieści się na arkuszu/.test(m.text)).map((m) => m.text);
  const bez = e206(c206), z = e206({ ...c206, lakier: { fronty: true } });
  ok('N206: drzwi bez lakieru — błąd arkusza; lakierowane — bez błędu drzwi, bok dalej z błędem', bez.some((t) => /^Drzwi/.test(t)) && !z.some((t) => /^Drzwi/.test(t)) && z.some((t) => /^Bok/.test(t)),
    JSON.stringify({ bez, z }));
  // N207: listwa dystansowa 800 × 60 na arkuszu 825 × 800 (po okrawaniu 786,2) — w pliku 2 odcinki po 400; na zwyklym arkuszu cala
  const lw = { name: 'Listwa dystansowa', a: 800, b: 60, qty: 1, dzielona: true, edges: {}, szafki: 'W1', matName: 'Mała QA' };
  const od = G.kornerOdcinki([{ ...lw, uzytek: { w: 786.2, h: 761.2 } }]);
  ok('N207: listwa 800 mm na arkuszu 786 mm — w pliku 2 odcinki po 400 × 60', od.length === 1 && od[0].a === 400 && od[0].b === 60 && od[0].qty === 2
    && od[0].name === 'Listwa dystansowa z 2 odcinków', JSON.stringify(od));
  ok('N207: na zwykłym arkuszu — jedna listwa 800 × 60', JSON.stringify(G.kornerOdcinki([lw]).map((w) => [w.a, w.b, w.qty])) === '[[800,60,1]]');
  const od3 = G.kornerOdcinki([{ ...lw, a: 1001, qty: 2, uzytek: { w: 461.2, h: 400 } }]);
  ok('N207: 1001 mm na arkuszu 461 mm — 3 odcinki (333, 333, 335) × 2 warstwy', JSON.stringify(od3.map((w) => [w.a, w.qty])) === '[[333,4],[335,2]]', JSON.stringify(od3.map((w) => [w.a, w.qty])));
  // KO65-01: milimetry i precyzja do dwóch miejsc muszą przestrzegać rzeczywistego limitu.
  for (const [L, max, n] of [[1001, 334.2, 3], [1000, 333.35, 3], [1000, 333.335, 4], [1001, 335, 3]]) {
    const parts = G.kornerOdcinki([{ ...lw, a: L, qty: 2, uzytek: { w: max, h: 300 } }]);
    ok(`KO65-01: ${L} / ${max} — suma długości, limit i liczba odcinków`, parts.every((p) => p.a <= max && p.a >= 60)
      && parts.reduce((v, p) => v + p.qty, 0) === 2 * n
      && Math.abs(parts.reduce((v, p) => v + p.a * p.qty, 0) - 2 * L) < 1e-6,
      JSON.stringify(parts.map((p) => [p.a, p.qty])));
  }
  ok('N207: uwaga w panelu Kornera', G.kornerUwagi(od).odcinki.length === 1);
  // N209: szafka z frontami wpuszczanymi, jedyna kolumna — szuflady „na korpusie”; obok drzwi nakladane — „fronty w linii” bez uskoku
  {
    const run = { id: 'c1', name: 'Ściana', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: { on: true, height: 100, mode: 'under', setback: 0 }, worktop: false, corner: null };
    const szuf = (dm) => ({ name: 'Sz', W: 600, H: 720, D: 560, back: 'none', frontMode: 'inset', levels: [{ h: null, cols: [{ kind: 'drawers', w: null, drawerMode: dm,
      drawers: [{ h: 'auto' }, { h: 'auto' }, { h: 'auto' }] }] }] });
    const P9 = (w, dm) => G.loadProject({ name: 'W', active: 0, prices: {}, runs: [{ ...run, ...(w ? { wyrownanie: w } : {}) }],
      items: [{ cab: { name: 'Dr', W: 600, H: 720, D: 560, back: 'none', levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] }, runId: 'c1' },
        { cab: szuf(dm), runId: 'c1' }] });
    ok('N209: „fronty w linii” — szuflady „na korpusie” w szafce z frontami wpuszczanymi bez wysunięcia (0), „wewnątrz” — wysunięte o 20',
      G.offsetSzafki(P9('front', 'overlay'), 1) === 0 && G.offsetSzafki(P9('front', 'inset'), 1) === 20 && G.offsetSzafki(P9('front', 'inherit'), 1) === 20,
      JSON.stringify([G.offsetSzafki(P9('front', 'overlay'), 1), G.offsetSzafki(P9('front', 'inset'), 1), G.offsetSzafki(P9('front', 'inherit'), 1)]));
  }
  // N211: dwie szafki 600 na wlasnej plycie z arkuszem 1100 × 800 (po okrawaniu 1061,2) — wspolne dno i wieniec dziela sie na styku
  {
    const pl11 = { id: 'pw11', nazwa: 'Mała 1100 QA', kolor: '#cccccc', grubosc: 18, arkusz: { w: 1100, h: 800 }, cena: 10 };
    const m11 = { board: { name: 'Mała 1100 QA', color: '#cccccc', thickness: 18, decor: 'Mała 1100 QA', plyta: 'pw11', arkusz: { w: 1100, h: 800 } } };
    const sz = (n) => ({ cab: { name: n, W: 600, H: 720, D: 560, plinth: { on: false }, legs: { on: true, height: 100 }, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] }, runId: 'c1', mat: m11 });
    const wg = (P) => { const h = G.wysokoscWienca(P.items, P.runs[0]); P.items = P.items.map((x) => ({ ...x, cab: G.wedlugCiagu(x.cab, x.mat, P.runs[0], h) })); return P; };
    const P11 = (pl) => wg(G.loadProject({ name: 'D', active: 0, prices: {}, plyty: pl ? [pl11] : [], items: pl ? [sz('A'), sz('B')] : [sz('A'), sz('B')].map((x) => ({ ...x, mat: undefined })),
      runs: [{ id: 'c1', name: 'Ściana', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: { on: false }, worktop: false, wspolneDno: true, wspolnyWieniec: true, corner: null }] }));
    const rb = G.runBottom(P11(true), P11(true).runs[0]), rt = G.runTop(P11(true), P11(true).runs[0]);
    ok('N211: arkusz 1100 × 800 — dno ciągu 2 × 600 (cięte na styku), wieniec ciągu 2 × 600', rb && !rb.brak && JSON.stringify(rb.lens) === '[600,600]' && rt && JSON.stringify(rt.lens) === '[600,600]',
      JSON.stringify({ rb: rb && (rb.lens || rb.powod), rt: rt && rt.lens }));
    const rb0 = G.runBottom(P11(false), P11(false).runs[0]), rt0 = G.runTop(P11(false), P11(false).runs[0]);
    ok('N211: kontrola — zwykła płyta: jedna formatka 1200 (dno i wieniec)', JSON.stringify(rb0.lens) === '[1200]' && JSON.stringify(rt0.lens) === '[1200]', JSON.stringify([rb0.lens, rt0.lens]));
    // szafka 1200 miedzy stykami na arkuszu 1100 — dno zostaje przy szafkach z powodem
    const P12 = wg(G.loadProject({ ...JSON.parse(JSON.stringify(P11(true))), items: [{ ...sz('A'), cab: { ...sz('A').cab, W: 1200 } }, sz('B')] }));
    const rb2 = G.runBottom(P12, P12.runs[0]);
    ok('N211: odcinek 1200 między stykami na arkuszu 1061 — dno zostaje przy szafkach, powód z wymiarem arkusza', rb2 && rb2.brak && /1061\.2 × 761\.2/.test(rb2.powod), JSON.stringify(rb2));
  }
  // N213: scalanie — dodatkowe formatki obu szafek zostaja (z wyjatkami slojow / oklejania pod nowymi kluczami)
  {
    const run = { id: 'c1', name: 'Ściana', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: { on: false }, worktop: false, corner: null };
    const sz = (n, ex, o = {}) => ({ cab: { name: n, W: 600, H: 720, D: 560, plinth: { on: false }, legs: { on: true, height: 100 }, extraParts: ex,
      levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }], ...o }, runId: 'c1' });
    const P13 = G.loadProject({ name: 'S', runs: [run], items: [sz('A', [{ name: 'QA zapas A', a: 710, b: 75, qty: 1 }]),
      sz('B', [{ name: 'QA zapas B', a: 805, b: 80, qty: 2, edges: { a1: true } }], { sloje: { '#dodatkowa:d1': 'szer' } })] });
    const S = G.scalSzafki(P13, [0, 1]);
    const c = S.items[0].cab, ex = c.extraParts;
    ok('N213: po scaleniu obie dodatkowe formatki (A 710 × 75 × 1, B 805 × 80 × 2), różne identyfikatory', S.items.length === 1 && ex.length === 2
      && ex[0].name === 'QA zapas A' && ex[1].name === 'QA zapas B' && ex[1].qty === 2 && ex[1].edges.a1 === true && ex[0].id !== ex[1].id, JSON.stringify(ex));
    ok('N213: „w poprzek” formatki B przeszło pod jej nowy klucz', c.sloje[`#dodatkowa:${ex[1].id}`] === 'szer' && c.sloje[`#dodatkowa:${ex[0].id}`] === undefined, JSON.stringify(c.sloje));
    const pn = geo(c).panels.filter((p) => /^QA zapas/.test(p.name)).map((p) => [p.name, p.a, p.b, p.qty]);
    ok('N213: formatki scalonej szafki: obie pozycje', JSON.stringify(pn) === '[["QA zapas A",710,75,1],["QA zapas B",805,80,2]]', JSON.stringify(pn));
  }
  // N219: powtorzona nazwa szafki w dwoch pokojach — etykiety z pomieszczeniem; w jednym pokoju — z numerem; opis ilosci zrodel
  {
    const P19 = G.loadProject({ name: 'E', rooms: [{ id: 'p1', name: 'Kuchnia' }, { id: 'p2', name: 'Biuro' }],
      items: [{ cab: { name: 'Dolna A', W: 580, H: 720, D: 560 }, roomId: 'p1' }, { cab: { name: 'Dolna A', W: 580, H: 720, D: 560 }, roomId: 'p2' },
        { cab: { name: 'Dolna A', W: 580, H: 720, D: 560 }, roomId: 'p2' }, { cab: { name: 'Inna', W: 580, H: 720, D: 560 }, roomId: 'p1' }] });
    ok('N219: etykiety — „Dolna A (Kuchnia)”, „Dolna A (Biuro) #1”, „… #2”, „Inna”', JSON.stringify(G.etykietySzafek(P19)) === '["Dolna A (Kuchnia)","Dolna A (Biuro) #1","Dolna A (Biuro) #2","Inna"]',
      JSON.stringify(G.etykietySzafek(P19)));
    ok('N219: opis źródeł z ilościami — 1+3 i 2+2 różne', G.opisZrodel(new Map([['Dolna A', 1], ['Dolna B', 3]]), 4) === 'Dolna A × 1, Dolna B × 3'
      && G.opisZrodel(new Map([['Dolna A', 2], ['Dolna B', 2]]), 4) === 'Dolna A × 2, Dolna B × 2' && G.opisZrodel(new Map([['Dolna A', 4]]), 4) === 'Dolna A');
  }
  // N216: kopia szafki w L do wolnego rogu — oryginal bez zmian (formatki), kopia z ramieniem przy drugim rogu
  {
    const PL = { on: true, height: 100, mode: 'under', setback: 0 };
    const RUN = (id, name, o = {}) => ({ id, name, wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: PL, worktop: true, corner: null, ...o });
    const sz = (n, o = {}) => ({ name: n, W: 600, H: 720, D: 560, plinth: PL, legs: { on: true, height: 100 }, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }], ...o });
    const Lc = sz('L', { W: 1050, corner: { on: true, arm: 500, doors: 'wsporniki' } });
    const P16 = G.loadProject({ name: 'R', active: 1, prices: {},
      runs: [RUN('c1', 'Ściana 1'), RUN('c2', 'Ściana 2', { corner: { of: 'c1', at: 'end', owner: 'self', clear: 0 } }), RUN('c3', 'Ściana 3', { corner: { of: 'c2', at: 'end', owner: 'self', clear: 0 } })],
      items: [{ cab: sz('A1'), runId: 'c1' }, { cab: Lc, runId: 'c2' }, { cab: sz('B2'), runId: 'c2' }, { cab: sz('C3'), runId: 'c3' }] });
    const rogi = G.wolneRogiL(P16, 1);
    ok('N216: wolny róg — „Ściana 3” / „Ściana 2” (początek Ściany 3)', rogi.length === 1 && rogi[0].runId === 'c3' && rogi[0].przyStarcie === true, JSON.stringify(rogi));
    const formL = (P, i) => { const part = G.projectParts(P).find((q) => q.idx === i); return part ? part.panels.map((p) => `${p.name} ${p.a}×${p.b}×${p.qty}`).sort().join('|') : ''; };
    const przed = formL(P16, 1);
    const K = G.kopiaLDoRogu(P16, 1, rogi[0]);
    const iK = K.items.findIndex((x) => /\(kopia\)/.test(x.cab.name));
    ok('N216: kopia na początku Ściany 3 (przed C3), z narożnikiem i ramieniem 500', iK === 3 && K.items[iK].runId === 'c3' && K.items[4].cab.name === 'C3'
      && K.items[iK].cab.corner.on && K.items[iK].cab.corner.arm === 500, JSON.stringify(K.items.map((x) => [x.cab.name, x.runId])));
    ok('N216: oryginał — te same formatki przed i po kopii (front, ramię)', formL(K, 1) === przed, `${przed}\n${formL(K, 1)}`);
    ok('N216: kopia — formatki jak oryginału (to samo ramię przy swoim rogu)', formL(K, iK) === przed, formL(K, iK));
    ok('N216: po kopii wolnych rogów brak', G.wolneRogiL(K, 1).length === 0);
    const ram = (P, n) => { const q = G.projectParts(P).find((x) => x.name === `Narożnik — ${n}`); return q ? q.panels.map((p) => `${p.name} ${p.a}×${p.b}×${p.qty}`).sort().join('|') : ''; };
    ok('N216: ramię oryginału bez zmian, kopia ma takie samo ramię', ram(P16, 'L') !== '' && ram(K, 'L') === ram(P16, 'L') && ram(K, 'L (kopia)') === ram(P16, 'L'),
      `${ram(P16, 'L')} || ${ram(K, 'L')} || ${ram(K, 'L (kopia)')}`);
  }
  // N229–N230 (2026-12-06): formatka < 30 mm poza plikiem Kornera; kreska w nazwie nie ucina uwagi
  {
    const g29 = geo({ name: 'D', W: 600, H: 720, D: 560, extraParts: [{ name: 'Listwa | szafa', a: 710, b: 45, qty: 1 }, { name: 'Listwa wąska', a: 710, b: 25, qty: 1 }] });
    const lw = (n) => g29.panels.find((p) => p.name === n);
    ok('N229: 25 mm — poza plikiem (zaWaskaDoPliku), 45 mm — zostaje (60 w zamówieniu)', G.zaWaskaDoPliku(lw('Listwa wąska')) && !G.zaWaskaDoPliku(lw('Listwa | szafa')) && lw('Listwa | szafa').b === 60,
      JSON.stringify([lw('Listwa wąska').dociac, lw('Listwa | szafa')]));
    const m = g29.msgs.find((x) => /Listwa \| szafa/.test(x.text));
    const [t, akc] = G.podzielUwage(m ? m.text : '');
    ok('N230: uwaga „Listwa | szafa” — pełny tekst z 710 × 45 i 710 × 60, przycisk „docinam” osobno', /„Listwa \| szafa” ma 710 × 45 mm/.test(t) && /710 × 60 mm/.test(t)
      && akc.some((a) => a.startsWith('dociacpanel:')), JSON.stringify([t, akc]));
    ok('N230: akcje bez zmian (np. „…|noTop:3”, „…|plecykawalki”)', JSON.stringify(G.podzielUwage('Tekst.|noTop:3|plecykawalki')) === '["Tekst.",["noTop:3","plecykawalki"]]');
  }
  // N225: przegroda cofnieta o 120 — kolki polki na niej nie przed jej krawedzia
  {
    const g25 = geo({ name: 'P', W: 580, H: 720, D: 560, przegrodyCof: 120, levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [null, null] }, { kind: 'open', w: null, shelfTargets: [] }] }] });
    const pr = (g25.drillPlan || []).filter((e) => /^Przegroda/.test(e.panel)).flatMap((e) => e.rows.filter((r) => /kołek/.test(r.kind)).map((r) => r.note));
    const liczby = pr.flatMap((t) => [...(t.match(/⌀5, ([^m]*) mm od przedniej/) || ['', ''])[1].matchAll(/-?\d+(?:\.\d)?/g)].map((x) => Number(x[0])));
    ok('N225: kołki na przegrodzie cofniętej o 120 — bez ujemnych, przedni 50 od jej krawędzi, z dopiskiem', pr.length > 0 && liczby.every((v) => v >= 0) && liczby.includes(50)
      && pr.some((t) => /przesunięty na przegrodę cofniętą o 120 mm/.test(t)), JSON.stringify(pr.length ? pr : (g25.drillPlan || []).map((e) => [e.panel, e.rows.map((r) => r.kind + ': ' + r.note)])));
  }
  // N226: jedne drzwi, dwie polki tuz nad dnem (swiatla 60 i 65) — zawias nie zostaje na polce z „30 mm luzu”
  {
    const g26 = geo({ name: 'Z', W: 580, H: 720, D: 560, legs: { on: true, height: 100 }, plinth: { on: false },
      levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [60, 65, null] }] }] });
    const d = (g26.doors || []).find((x) => x.type !== 'drawer') || {};
    const polki = (g26.levels || []).flatMap((lv) => (lv.cols || []).flatMap((c) => (c.shelves || []).map((sh) => ({ y0: sh.y, y1: sh.y + (sh.t || 18) }))));
    const naPolce = (d.hingePts || []).filter((y) => polki.some((p) => y + 27.5 + 30 > p.y0 + 0.5 && y - 27.5 - 30 < p.y1 - 0.5));
    const blad = g26.msgs.some((m) => m.level === 'error' && /nachodzi na/.test(m.text));
    const falszywy = g26.msgs.some((m) => /zawias przesunięty/.test(m.text)) && naPolce.length > 0;
    ok('N226: każdy zawias z 30 mm luzu od półek, albo błąd „nachodzi na” — bez fałszywego „przesunięty … 30 mm luzu”', !falszywy && (naPolce.length === 0 || blad),
      JSON.stringify({ pts: d.hingePts, polki, naPolce, blad, msgs: g26.msgs.filter((m) => /zawias/.test(m.text)).map((m) => m.text.slice(0, 120)) }));
  }
  // N227: dwa wzmocnienia z tymi samymi ustawieniami — blad z przyciskiem usuniecia drugiego
  {
    const rail = { orient: 'front', pos: 'top', fromBack: false, h: 100 };
    const g27 = geo({ name: 'W', W: 600, H: 720, D: 560, noTop: true, levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [], rails: [rail, { ...rail }] }] }] });
    const m = g27.msgs.find((x) => /stoi w tym samym miejscu/.test(x.text));
    const g27b = geo({ name: 'W', W: 600, H: 720, D: 560, noTop: true, levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [], rails: [rail, { ...rail, fromBack: true }] }] }] });
    ok('N227: dwa wzmocnienia w tym samym miejscu — błąd „wzmocnienie 2 stoi w tym samym miejscu co wzmocnienie 1” z akcją wzmusun:0:0:1',
      !!m && m.level === 'error' && /wzmocnienie 2 stoi w tym samym miejscu co wzmocnienie 1/.test(m.text) && /\|wzmusun:0:0:1$/.test(m.text), JSON.stringify(m || g27.msgs.map((x) => x.text.slice(0, 100))));
    ok('N227: przód + tył — bez tego błędu', !g27b.msgs.some((x) => /stoi w tym samym miejscu/.test(x.text)));
  }
  // N222: sciana nizsza niz szafki z blatem — szczyt z blatem (720 + 100 nozki + blat)
  {
    const run = { id: 'c1', name: 'A', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: { on: false }, worktop: true, corner: null };
    const P = G.loadProject({ name: 'P', runs: [run], items: [{ cab: { name: 'S', W: 600, H: 720, D: 560, plinth: { on: false }, legs: { on: true, height: 100 },
      levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] }, runId: 'c1' }] });
    const th = (G.runTop(P, P.runs[0]) || {}).th;
    const sz = G.szczytSciany(P, P.runs[0]);
    ok('N222: szczyt ściany = 720 + 100 + grubość blatu, „z blatem”', th > 0 && sz.szczyt === 820 + th && sz.zBlatem, JSON.stringify({ th, sz }));
    const P2 = { ...P, runs: [{ ...P.runs[0], worktop: false }] };
    ok('N222: bez blatu — 820, bez „z blatem”', JSON.stringify(G.szczytSciany(P2, P2.runs[0])) === '{"szczyt":820,"zBlatem":false}', JSON.stringify(G.szczytSciany(P2, P2.runs[0])));
  }
  // N228 (decyzja uzytkownika 2026-12-06: „dwa bliżej krawędzi”): polka 100 mm — kolki / trojkaty na cwiartkach (25 i 75), informacja;
  // polka plytsza niz 50 mm — blad z przyciskami
  {
    const g28 = (moc, cof) => geo({ name: 'T', W: 580, H: 720, D: 560, shelfMount: moc, shelfExtraSetback: cof, levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [null, null] }] }] });
    const pozycje = (g, re) => (g.drillPlan || []).filter((e) => /^Bok lewy/.test(e.panel)).flatMap((e) => e.rows.filter((r) => re.test(r.kind)).map((r) => r.note));
    for (const [moc, co, re] of [['trojkaty', 'trójkąty', /trójkąt/], ['pins', 'kołki', /kołek/]]) {
      const g100 = g28(moc, 460);
      const n100 = pozycje(g100, re)[0] || '';
      ok(`N228: ${co}, półka 100 mm — 485 i 535 mm od przedniej krawędzi boku (25 i 75 na półce), informacja, bez błędu`, /485 i 535 mm od przedniej/.test(n100)
        && g100.msgs.some((m) => m.level === 'info' && new RegExp(`dwa ${co} z każdej strony bliżej krawędzi: 25 mm od przedniej i 25 mm od tylnej`).test(m.text))
        && !g100.msgs.some((m) => m.level === 'error' && /z każdej strony|nie mieszczą się na półce/.test(m.text)), n100 + ' // ' + g100.msgs.filter((m) => /strony|półce/.test(m.text)).map((m) => m.level + ' ' + m.text.slice(0, 120)).join(' | '));
      const g40 = g28(moc, 520);
      const m40 = g40.msgs.find((m) => m.level === 'error' && new RegExp(`dwa ${co} z każdej strony`).test(m.text));
      ok(`N228: ${co}, półka 40 mm — błąd „nawet bliżej krawędzi … się nie mieszczą” z przyciskami`, !!m40 && /nawet bliżej krawędzi/.test(m40.text) && /\|polkicof:\d+\|polkimont:0:0:confirmat$/.test(m40.text), m40 ? m40.text.slice(-200) : JSON.stringify(g40.msgs.map((m) => m.text.slice(0, 80))));
      ok(`N228: ${co}, półka 260 mm (cofnięcie 300) — jak dotąd (50 mm od krawędzi), bez uwag`, !g28(moc, 300).msgs.some((x) => /z każdej strony/.test(x.text)) && /350 i 510 mm od przedniej/.test(pozycje(g28(moc, 300), re)[0] || ''));
    }
  }
  // N246–N253 (audyt GPT po N240): geometria i montaz
  {
    const drzwi1 = (o = {}) => ({ kind: 'doors', doors: 1, w: null, shelfTargets: [86, null], ...o });
    const zaw = (cof) => geo({ name: 'Z', W: 580, H: 720, D: 560, shelfExtraSetback: cof, levels: [{ h: null, cols: [drzwi1()] }] });
    const przes = (g) => g.msgs.some((m) => /zawias przesunięty|nachodzi na/.test(m.text));
    ok('N246: półka cofnięta o 150 — zawias nie omija jej (bez „przesunięty”), bez cofnięcia — omija', !przes(zaw(150)) && przes(zaw(0)), JSON.stringify(zaw(150).msgs.map((m) => m.text.slice(0, 80))));
    const g47 = geo({ name: 'N', W: 580, H: 60, D: 560, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] });
    const d47 = (g47.doors || []).find((d) => d.type !== 'drawer') || {};
    ok('N247: front 54 mm — błąd „nie ma go gdzie przykręcić”, 0 zawiasów, bez zawiasów w okuciach', g47.msgs.some((m) => m.level === 'error' && /nie ma go gdzie przykręcić/.test(m.text)) && d47.hinges === 0
      && !(g47.hardware || []).some((h) => /awias/.test(h.name)), JSON.stringify({ h: d47.h, hinges: d47.hinges, hw: (g47.hardware || []).map((h) => h.name).filter((n) => /awias/.test(n)) }));
    const g48 = geo({ name: 'C', W: 580, H: 720, D: 560, shelfExtraSetback: -40, levels: [{ h: null, cols: [drzwi1({ shelfTargets: [null, null] })] }] });
    const p48 = (g48.panels || []).filter((p) => /^Półka/.test(p.name));
    ok('N248: cofnięcie −40 — błąd z „polkicof:0”, półka nie głębsza niż przy 0', g48.msgs.some((m) => m.level === 'error' && /\|polkicof:0$/.test(m.text))
      && p48.every((p) => Math.max(p.a, p.b) <= 580), JSON.stringify(p48.map((p) => [p.a, p.b])));
    const klapa = (W) => geo({ name: 'K', W, H: 420, D: 560, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, klapa: 'gora', w: null, shelfTargets: [] }] }] });
    const k180 = (klapa(180).doors || []).find((d) => d.type === 'klapa') || {};
    const k90 = klapa(90);
    const xs = (k180.klapaZawiasy || []).map((x) => Math.round(x - k180.x));
    ok('N249: klapa 180 — osie zawiasów ≥ 55 mm od siebie i na płycie, bez błędu', xs.length === 2 && xs[1] - xs[0] >= 55 && xs.every((x) => x > 0 && x < (k180.w || 0))
      && !klapa(180).msgs.some((m) => /za wąska na/.test(m.text)), JSON.stringify(xs));
    ok('N249: klapa 90 (front 54) — błąd „za wąska na 2 zawiasy”', k90.msgs.some((m) => m.level === 'error' && /za wąska na 2 zawiasy/.test(m.text)), JSON.stringify(k90.msgs.map((m) => m.text.slice(0, 90))));
    const g50 = geo({ name: 'P', W: 1100, H: 420, D: 560, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, klapa: 'gora', w: null, shelfTargets: [], noDiv: true, podnosnikIle: 1, podnosnikStrona: 'right' }, { kind: 'open', w: null, shelfTargets: [] }] }] });
    ok('N250: podnośnik po stronie bez przegrody — uwaga z przyciskiem i wiercenie na lewym boku', g50.msgs.some((m) => /nie ma przegrody \(przelot\)/.test(m.text))
      || g50.msgs.some((m) => /podnośnik/.test(m.text) && /przelot/.test(m.text)), JSON.stringify(g50.msgs.filter((m) => /podnośnik|przelot/.test(m.text)).map((m) => m.text.slice(0, 140))));
    const g51 = geo({ name: 'R', W: 580, H: 720, D: 560, levels: [{ h: null, cols: [{ kind: 'doors', doors: 0, w: null, shelfTargets: [40, null], drazki: [0] }] }] });
    const rozety = (g51.drillPlan || []).flatMap((e) => e.rows.filter((r) => /rura/.test(r.kind)));
    ok('N251: światło 40 z rurą — błąd „nie da się tu zamontować”, bez rozet w planie i bez rury w okuciach', g51.msgs.some((m) => m.level === 'error' && /Rury nie da się tu zamontować/.test(m.text))
      && rozety.length === 0 && !(g51.hardware || []).some((h) => /rura|Rura|Rozeta/.test(h.name)), JSON.stringify({ rozety: rozety.length, hw: (g51.hardware || []).map((h) => h.name).filter((n) => /ur|ozet/.test(n)) }));
    const g52 = geo({ name: 'S', W: 2150, H: 2000, D: 560, joints: { topL: 'none', topR: 'none' }, levels: [{ h: null, cols: [{ kind: 'doors', doors: 0, w: null, shelfTargets: [null], drazki: [0], drazekPodpora: true, rails: [{ orient: 'front', pos: 'top', fromBack: true, h: 100 }] }] }] });
    const wp = (g52.drillPlan || []).filter((e) => e.rows.some((r) => /WP-10/.test(r.kind)));
    ok('N252: bez wieńca, wzmocnienie tylko z tyłu — błąd o podporze, bez wiercenia i bez WP-10 w okuciach', g52.msgs.some((m) => m.level === 'error' && /nie ma płyty nad sobą/.test(m.text))
      && wp.length === 0 && !(g52.hardware || []).some((h) => /WP-10/.test(h.name)), JSON.stringify({ wp: wp.map((e) => e.panel), hw: (g52.hardware || []).map((h) => h.name).filter((n) => /WP/.test(n)) }));
    const g53 = geo({ name: 'Q', W: 580, H: 720, D: 560, przegrodyCof: 600, levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }, { kind: 'open', w: null, shelfTargets: [] }] }] });
    ok('N253: cofnięcie przegród 600 — błąd z przyciskiem, przegroda poza formatkami', g53.msgs.some((m) => m.level === 'error' && /\|przegrodycof:\d+$/.test(m.text))
      && !(g53.panels || []).some((p) => /Przegroda/.test(p.name) && !(p.a > 0 && p.b > 0)), JSON.stringify((g53.panels || []).filter((p) => /Przegroda/.test(p.name)).map((p) => [p.a, p.b])));
  }
  // N254–N260 (audyt GPT po N240): formatki i rozkroj
  {
    const m54 = G.migrateCab({ name: 'D', W: 600, H: 720, D: 560, extraParts: [{ id: 'd1', name: 'W', a: 710, b: 75, qty: 1.5 }] }, M0);
    ok('N254: stara ilość 1,5 wczytana jako 2 (jak w zamówieniu)', m54.extraParts[0].qty === 2, String(m54.extraParts[0].qty));
    const lak = { ...M0 };
    const cab55 = (nazwa) => G.migrateCab({ name: 'L', W: 600, H: 720, D: 560, lakier: { fronty: true, kolor: 'RAL 9003', hex: '#f4f4f4' },
      extraParts: [{ id: 'd1', name: nazwa, a: 710, b: 75, qty: 1, matKey: 'board' }] }, lak);
    const gr = (nazwa) => { const g = G.computeGeo(cab55(nazwa), lak); const p = G.zLakierem(cab55(nazwa), lak, g.panels).find((q) => q.klucz === '#dodatkowa:d1'); return p ? G.jestLakier(p) : null; };
    ok('N255: „Wkładka zapasowa” i „Front zapasowy” z płyty korpusu — obie bez lakieru', gr('Wkładka zapasowa') === false && gr('Front zapasowy') === false, JSON.stringify([gr('Wkładka zapasowa'), gr('Front zapasowy')]));
    const s57 = { total: 1200, n: 2, lens: [400, 800], cuts: [], wlasne: [400], auto: false, max: 4100, noFit: false, tooLong: 0 };
    const t57 = (G.splitMsgs('Blat', 'blatu', s57, 'x')[0] || {}).text || '';
    ok('N257: ręczne cięcie blatu — „w miejscu własnego cięcia”, złącze bez okleiny, bez „na styku korpusów”', /własnego cięcia \(400 mm od lewej\)/.test(t57) && /złączem do blatów, bez okleiny/.test(t57) && !/na styku korpusów/.test(t57), t57);
    const hdf = { name: 'HDF', thickness: 3, color: '#d8c3a0' };
    const ak = G.arkuszWlasnej({ korner: {} }, hdf);
    ok('N258: HDF Dąb Sonoma — arkusz z katalogu 2850 × 2070 (zakup), użytek po okrawaniu', ak.sheet && ak.sheet.zakup.w === 2850 && ak.sheet.zakup.h === 2070, JSON.stringify(ak));
    ok('N258: inny kod Kornera wpisany przy tej płycie — rozmiar ogólny', !G.arkuszWlasnej({ korner: { [G.tozsamoscPlyty(hdf)]: { kod: 'INNY123' } } }, hdf).sheet);
    const g58 = geo({ name: 'H', W: 580, H: 2800, D: 400, levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }] }, { ...M0, back: { ...M0.back, color: '#d8c3a0', thickness: 3 } });
    ok('N258: plecy 578 × 2798 z HDF Sonoma — bez błędu „nie mieści się na arkuszu”', !g58.msgs.some((m) => /Plecy.*nie mieści się na arkuszu/.test(m.text)), JSON.stringify(g58.msgs.filter((m) => /arkusz/.test(m.text)).map((m) => m.text.slice(0, 100))));
    const ark = { w: 4100, h: 600 }, sh = (ps) => ({ parts: ps.map((w) => ({ w, h: 600 })) });
    const u59 = G.uwagiRozkroju({ blat: true, arkusz: ark, sheetW: 4100, sheetH: 600, sheets: [sh([2800]), sh([2800]), sh([2700])] });
    ok('N259: 2800 + 2800 + 2700 — bez obietnicy „nie trzeba kupować kolejnego blatu”', !u59.some((t) => /kolejnego blatu/.test(t)), JSON.stringify(u59));
    const u59b = G.uwagiRozkroju({ blat: true, arkusz: ark, sheetW: 4100, sheetH: 600, sheets: [sh([2000, 2000]), sh([150])] });
    ok('N259: 2000 + 2000 + 150 — podpowiedź ze skróceniem, które naprawdę wchodzi', u59b.some((t) => /kolejnego blatu/.test(t)), JSON.stringify(u59b));
    const u90 = G.uwagiRozkroju({ arkusz: ark, sheetW: 4100, sheetH: 600, sheets: [sh([2000, 2000]), sh([150])] });
    ok('N290: zwykła płyta 4100 (grupa bez `blat`) — bez rady o „kolejnym blacie”', !u90.some((t) => /blat/i.test(t)), JSON.stringify(u90));
    const pl60 = { id: 'pw1', nazwa: 'Mała', grubosc: 18, kolor: '#998877', arkusz: { w: 600, h: 500 } };
    const mat60 = { ...M0, board: { ...M0.board, name: 'Mała', color: '#998877', decor: 'Mała', plyta: 'pw1', arkusz: { w: 600, h: 500 } } };
    const P60 = { plyty: [pl60], resztki: [{ id: 'r1', matLabel: 'Mała', matId: G.tozsamoscPlyty(mat60.board), w: 1700, h: 1600, qty: 1 }] };
    const g60 = G.computeGeo(G.migrateCab({ name: 'K', W: 580, H: 720, D: 560, levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }] }, mat60), G.matZKawalkami(P60, mat60));
    ok('N260: boki 720 × 560 na kawałku 1700 × 1600 — informacja zamiast błędu', !g60.msgs.some((m) => m.level === 'error' && /Bok.*nie mieści się na arkuszu/.test(m.text))
      && g60.msgs.some((m) => m.level === 'info' && /własnym kawałku 1700 × 1600/.test(m.text)), JSON.stringify(g60.msgs.filter((m) => /arkusz/.test(m.text)).map((m) => m.level + ' ' + m.text.slice(0, 90))));
  }
  console.log('\n== N371 / N372: ruch dolu calego ciagu gornego — jedno rzeczywiste przesuniecie (grupa „geometria zabudowy gornej”) ==');
  {
    const RUNG = (id, o = {}) => ({ id, name: id, roomId: 'p1', wallW: null, gap: 0, mountY: 0, H: 720, D: 560, plinth: { on: false }, worktop: true, corner: null, ...o });
    const szG = (name, H) => ({ cab: G.migrateCab({ name, W: 600, H, D: 320, levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, w: null, shelfTargets: [null] }] }] }, M0), mat: M0 });
    const PG = (Hs, o = {}) => G.loadProject({ name: 'P', active: 0, rooms: [{ id: 'p1', name: 'K' }],
      runs: [RUNG('D'), RUNG('Gr', { tier: 'gorny', wall: 'D', clearance: 120, H: 720, ...o })],
      items: [{ ...szG('D1', 720), runId: 'D' }, ...Hs.map((h, i) => ({ ...szG('G' + i, h), runId: 'Gr' }))] });
    const gora = (p) => { const r = p.runs.find((x) => x.id === 'Gr'); return G.tierMountY(p, r) + Math.max(...p.items.filter((x) => x.runId === 'Gr').map((x) => x.cab.H)); };
    const sufit = PG([300], { clearance: 0 });
    const szczyt = gora(sufit);
    sufit.runs[0].ceiling = sufit.runs[1].ceiling = szczyt + 10;
    const B = RUNG('B', { ceiling: 2600 });
    sufit.runs.push(B);
    const ustaw = G.ustawSufitSciany || ((runs, id, v) => runs.map((r) => r.id === id ? { ...r, ceiling: v } : r));
    const qSuf = { ...sufit, runs: ustaw(sufit.runs, 'Gr', szczyt - 170) };
    ok('N332: zmiana od góry od razu zgłasza 170 mm kolizji z sufitem',
      G.sufitSciany(qSuf, qSuf.runs[0]) === szczyt - 170
        && G.tierMsgs(qSuf, qSuf.runs[1]).some((m) => /nie mieszczą się o 170 mm/.test(m.text)));
    ok('N332 kontrola: druga ściana zostaje, czyszczenie od dołu usuwa wysokość obu poziomów',
      qSuf.runs[2] === B && G.sufitSciany({ runs: ustaw(qSuf.runs, 'D', null) }, qSuf.runs[0]) === null);
    const bez = G.gornyBlendaDoSufitu(sufit, 'Gr');
    ok('N333: prześwit 0, do sufitu 10 mm — automatyczna blenda nie zmienia projektu', bez === sufit);
    const wysoki = { ...sufit, runs: ustaw(sufit.runs, 'D', szczyt + 100) };
    const z = G.gornyBlendaDoSufitu(wysoki, 'Gr');
    ok('N333 kontrola: dostępne 100 mm — blenda kończy się pod sufitem, bez zmiany wysokości szafki',
      z !== wysoki && z.runs[1].clearance === 0 && z.items[1].cab.H === 300
        && gora(z) + G.blendaH(z.items[1].cab) === szczyt + 100);
    // N371: przeswit 120, „gora zostaje”, dol o 170 nizej — da sie tylko 120; gora stoi, H 840
    let p = PG([720]); const r1 = G.ruchDoluCiagu(p, 'Gr', -170, false), q1 = G.zastosujRuchDoluCiagu(p, 'Gr', r1.dy, false);
    ok('N371: „góra zostaje”, dół −170 przy prześwicie 120 — ruch −120 z powodem', r1.dy === -120 && /prześwit 0/.test(r1.powod || ''), JSON.stringify(r1));
    ok('N371: po ruchu góra bez zmian, H 840, prześwit 0', gora(q1) === gora(p) && q1.items[1].cab.H === 840 && q1.runs[1].clearance === 0,
      JSON.stringify([gora(p), gora(q1), q1.items[1].cab.H, q1.runs[1].clearance]));
    const r1b = G.ruchDoluCiagu(p, 'Gr', -170, true), q1b = G.zastosujRuchDoluCiagu(p, 'Gr', r1b.dy, true);
    ok('N371: „wysokość zostaje”, ruch −120 (z powodem), H 720', r1b.dy === -120 && !!r1b.powod && q1b.items[1].cab.H === 720 && gora(q1b) === gora(p) - 120, JSON.stringify(r1b));
    // N372: szafki 720 i 300, dol o 130 wyzej przy „gora zostaje” — da sie 50 (300 → 250), powod z nazwa
    p = PG([720, 300]); const r2 = G.ruchDoluCiagu(p, 'Gr', 130, false), q2 = G.zastosujRuchDoluCiagu(p, 'Gr', r2.dy, false);
    ok('N372: dół +130 przy szafce 300 — ruch +50 z nazwą szafki', r2.dy === 50 && /„G1” ma 300/.test(r2.powod || ''), JSON.stringify(r2));
    ok('N372: po ruchu 670 / 250, góra bez zmian', JSON.stringify(q2.items.filter((x) => x.runId === 'Gr').map((x) => x.cab.H)) === '[670,250]' && gora(q2) === gora(p));
    // szafka juz 250 — „gora zostaje” w gore niemozliwe (0, opcja wylaczona); w dol w granicach — bez powodu
    p = PG([720, 250]); const r3 = G.ruchDoluCiagu(p, 'Gr', 40, false);
    ok('szafka 250: dół w górę przy „góra zostaje” — 0 (opcja wyłączona) z powodem', r3.dy === 0 && !!r3.powod, JSON.stringify(r3));
    const r4 = G.ruchDoluCiagu(PG([720]), 'Gr', -60, false);
    ok('ruch w granicach (−60 przy prześwicie 120) — cały, bez powodu', r4.dy === -60 && r4.powod === null, JSON.stringify(r4));
    // ciag bez dolnego: poziom montazu nie ponizej podlogi
    const pB = G.loadProject({ name: 'P', active: 0, rooms: [{ id: 'p1', name: 'K' }], runs: [RUNG('Gr', { tier: 'gorny', mountY: 100, H: 720 })], items: [{ ...szG('G0', 720), runId: 'Gr' }] });
    const r5 = G.ruchDoluCiagu(pB, 'Gr', -150, true);
    ok('ciąg górny bez dolnego: dół najniżej na podłodze (−100 z −150)', r5.dy === -100 && /podłodze/.test(r5.powod || ''), JSON.stringify(r5));
  }
  console.log('\n== Audyt GPT N274–N331 (partie 1–3) — zasady na funkcjach ==');
  {
    const M0 = G.defaultMaterials;
    // N275: plik bez wymiarow szafek — blad, nie domyslna „Szafka 1”
    ok('N275: pozycja `{}` w items — błąd „żadna pozycja nie ma opisu szafki”', /żadna pozycja nie ma opisu szafki/.test(G.bladPlikuProjektu({ items: [{}] }) || ''));
    ok('N275: szafka bez głębokości — błąd', !!G.bladPlikuProjektu({ cab: { W: 600, H: 720 } }));
    ok('N275: poprawny projekt — bez błędu', G.bladPlikuProjektu({ items: [{ cab: { W: 600, H: 720, D: 560 } }] }) === null);
    // N274: active NaN z pliku — pierwsza szafka, nie pusty ekran
    const pN = G.loadProject({ name: 'P', active: 'x', items: [{ cab: { name: 'A', W: 600, H: 720, D: 560 } }, { cab: { name: 'B', W: 600, H: 720, D: 560 } }] });
    ok('N274: active „x” → 0', pN && pN.active === 0, pN && String(pN.active));
    const pZ = G.loadProject({ name: 'P', active: 0, items: [{}, { cab: { name: 'B', W: 600, H: 720, D: 560 } }] });
    ok('N275: loadProject pomija pozycję bez szafki (zostaje „B”)', pZ && pZ.items.length === 1 && pZ.items[0].cab.name === 'B', pZ && JSON.stringify(pZ.items.map((x) => x.cab.name)));
    // N284 / N285: klapa do gory — plytka podnosnika na boku i liczba zawiasow
    const klapa = (W, D, rails) => G.computeGeo(G.migrateCab({ name: 'K', W, H: 420, D, legs: { on: false }, plinth: { on: false },
      ...(rails ? { joints: { topL: 'none', topR: 'none' } } : {}),
      levels: [{ h: null, cols: [{ kind: 'doors', doors: 1, klapa: 'gora', w: null, shelfTargets: [null], ...(rails ? { rails } : {}) }] }] }, M0), M0);
    const k20 = klapa(580, 20);
    ok('N284: bok 20 mm — błąd „płytka podnośnika … potrzeba co najmniej 40 mm”', k20.msgs.some((m) => m.level === 'error' && /płytka podnośnika .* potrzeba co najmniej 40 mm/.test(m.text)));
    ok('N284: bok 560 — bez tego błędu', !klapa(580, 560).msgs.some((m) => /płytka podnośnika/.test(m.text) && m.level === 'error'));
    const k960 = klapa(960, 560);
    ok('N285: klapa 960 mm — 3 zawiasy (powyżej 900)', JSON.stringify(k960.doors.map((d) => (d.klapaZawiasy || []).length)) === '[3]', JSON.stringify(k960.doors.map((d) => d.klapaZawiasy)));
    // N283: plaskie wzmocnienie tylko z tylu nie trzyma zawiasow klapy; z przodu — trzyma
    const kTyl = klapa(580, 560, [{ orient: 'shelf', pos: 'top', fromBack: true, depth: 100 }]);
    const kPrz = klapa(580, 560, [{ orient: 'shelf', pos: 'top', fromBack: false, depth: 100 }]);
    ok('N283: płaskie wzmocnienie z tyłu — błąd „klapa nie ma w czym zawiesić zawiasów”', kTyl.msgs.some((m) => m.level === 'error' && /nie ma w czym zawiesić zawiasów/.test(m.text)));
    ok('N283: płaskie wzmocnienie z przodu — bez tego błędu', !kPrz.msgs.some((m) => /nie ma w czym zawiesić zawiasów/.test(m.text)));
    // N321: dwa wlasne kawalki — rozklad z najmniejszym zakupem (0 arkuszy, 2 kawalki)
    const rowsK = [{ name: 'X', a: 900, b: 500, qty: 1, matLabel: 'M', matId: 'm1', rotatable: true, sheet: { w: 2350, h: 1200 } }, { name: 'Y', a: 720, b: 620, qty: 1, matLabel: 'M', matId: 'm1', rotatable: true, sheet: { w: 2350, h: 1200 } }];
    const resK = [{ id: 'k1', matLabel: 'M', matId: 'm1', w: 1000, h: 800, qty: 1 }, { id: 'k2', matLabel: 'M', matId: 'm1', w: 900, h: 500, qty: 1 }];
    const plK = G.buildCutPlan(rowsK, resK);
    ok('N321: formatki 900×500 i 720×620 na kawałkach 1000×800 i 900×500 — 0 arkuszy do kupienia, 2 kawałki', plK.length === 1 && plK[0].kupic === 0 && plK[0].zWlasnych === 2, JSON.stringify(plK.map((g) => ({ kupic: g.kupic, zWlasnych: g.zWlasnych }))));
    // N326: otwor poza formatka (takze na obroconej)
    ok('N326: otwór v −30 — poza formatką', G.otwPoza({ w: 2400, h: 600 }, { u: 420, v: -30, du: 560, dv: 490 }) === true);
    ok('N326: otwór w środku — nie poza', G.otwPoza({ w: 2400, h: 600 }, { u: 420, v: 50, du: 560, dv: 490 }) === false);
    ok('N326: obrócona 600 × 2400 (a = 2400) — otwór u 1900 + 480 mieści się', G.otwPoza({ w: 600, h: 2400, rot: true }, { u: 1900, v: 50, du: 480, dv: 480 }) === false);
    // N295: rozne modele okucia nie lacza sie w jeden wiersz
    const ok2 = G.scalOkucia([{ name: 'Podnośnik', model: 'A', qty: 1 }, { name: 'Podnośnik', model: 'B', qty: 1 }]);
    ok('N295: ten sam produkt, dwa modele — dwa wiersze', ok2.length === 2, JSON.stringify(ok2));
  }
  console.log('\n== N368 — listwy poziome NOVO S z prętów 3000 z rzazem 3 mm (decyzja użytkownika 2026-12-07) ==');
  {
    // szafa 3127 × 2200 × 600 (przypadek GPT): 3 skrzydła, listwa ok. 1000 mm — 6 listew, po 2 z pręta → 3 pręty
    const sz = G.migrateCab({ name: 'Szafa', W: 3127, H: 2200, D: 600, legs: { on: false }, plinth: { on: true, height: 100 },
      przesuwne: { on: true, n: 3 }, levels: [{ h: null, cols: [{ kind: 'open', w: null, shelfTargets: [] }] }] }, M0);
    const g = G.computeGeo(sz, M0);
    const ok3 = G.okuciaSzafki(g).find((h) => /^Kątownik 18 mm \(listwa pozioma\)/.test(h.name));
    const dl = ok3 && Number((/: (\d+) × (\d+)/.exec(ok3.spec) || [])[2]);
    ok('kątownik: n·DLP + (n−1)·3 ≤ 3000 — przy DLP ≈ 1000 dwa odcinki z pręta', !!ok3 && ok3.qty === Math.ceil(6 / Math.floor(3003 / (dl + 3))) && (dl < 998.5 || Math.floor(3003 / (dl + 3)) === 2),
      ok3 ? `${ok3.spec} → ${ok3.qty} szt.` : '(brak kątownika)');
  }

  console.log('\n== N329 — ciąg górny nosi nazwę swojej ściany (decyzja użytkownika 2026-12-07) ==');
  {
    const pN = G.loadProject({ name: 'P', active: 0, runs: [{ id: 'A', name: 'Ściana 1' }, { id: 'G', name: 'Górne osobno', tier: 'gorny', wall: 'A' }, { id: 'S', name: 'Osobny górny', tier: 'gorny' }],
      items: [{ cab: { name: 'D', W: 600, H: 720, D: 560 }, runId: 'A' }, { cab: { name: 'G1', W: 600, H: 720, D: 320 }, runId: 'G' }] });
    const nm = Object.fromEntries(pN.runs.map((r) => [r.id, r.name]));
    ok('wczytanie: górny „Górne osobno” przy ścianie „Ściana 1” → „Ściana 1”', nm.G === 'Ściana 1' && nm.A === 'Ściana 1', JSON.stringify(nm));
    ok('kontrola: górny bez ściany (samodzielny) zachowuje własną nazwę', nm.S === 'Osobny górny', JSON.stringify(nm));
  }

  console.log('\n== N336 / N363 — wzmocnienie przy licu: zawias i szuflada (projekty GPT, ODPOWIEDZI_GPT.md 2026-12-06) ==');
  {
    const M0 = G.defaultMaterials;
    const szDrzwi = (rail) => G.computeGeo(G.migrateCab({ name: 'K', W: 580, H: 720, D: 560,
      levels: [{ h: null, cols: [{ kind: 'doors', w: null, doors: 1, shelfTargets: [null], rails: [rail] }] }] }, M0), M0);
    const zaw = (g) => JSON.stringify(g.drillPlan.filter((x) => x.panel === 'Bok lewy').flatMap((x) => x.rows.filter((r) => r.kind === 'zawias').map((r) => r.ys)));
    const odTylu = szDrzwi({ orient: 'front', pos: 'bottom', h: 120, fromBack: true, atDepth: 520 });
    const odLica = szDrzwi({ orient: 'front', pos: 'bottom', h: 120, atDepth: 22 });
    ok('N336: „520 od tyłu” i „22 od lica” (to samo miejsce) — ten sam zawias 196 / 617', zaw(odTylu) === '[[196,617]]' && zaw(odLica) === zaw(odTylu), zaw(odTylu) + ' vs ' + zaw(odLica));
    ok('N336: oba — ta sama uwaga „zawias przesunięty z 100 na 193”', [odTylu, odLica].every((g) => g.msgs.some((m) => /zawias przesunięty z 100 na 193 mm/.test(m.text))));
    const tyl = szDrzwi({ orient: 'front', pos: 'bottom', h: 120, fromBack: true, atDepth: 0 });
    ok('N336 kontrola: wzmocnienie naprawdę przy plecach — zawias zostaje 100 mm (oś 103)', zaw(tyl) === '[[103,617]]', zaw(tyl));
    const szSzufl = (rail) => G.computeGeo(G.migrateCab({ name: 'K', W: 580, H: 420, D: 560,
      levels: [{ h: null, cols: [{ kind: 'drawers', w: null, doors: 1, shelfTargets: [null], drawers: [{ system: 'dxs', h: 100, nl: 500 }], rails: [rail] }] }] }, M0), M0);
    const txt = (g) => g.msgs.filter((m) => /szuflada 1/.test(m.text)).map((m) => m.level + ' ' + m.text).join(' // ');
    for (const at of [0, 1]) {
      const g = szSzufl({ orient: 'front', pos: 'bottom', h: 120, atDepth: at });
      ok(`N363: DXS, wzmocnienie ${at} mm od lica na wysokości skrzynki — błąd „nie mieści się żadna prowadnica”, bez „przy plecach” i bez podpowiedzi dłuższej NL`,
        g.msgs.some((m) => m.level === 'error' && new RegExp(`nie mieści się żadna prowadnica — wzmocnienie na wysokości skrzynki stoi ${at} mm od lica`).test(m.text))
        && !/przy plecach|zmieści się głębsza/.test(txt(g)), txt(g));
    }
    const gT = szSzufl({ orient: 'front', pos: 'bottom', h: 120, fromBack: true, atDepth: 0 });
    ok('N363 kontrola: wzmocnienie przy plecach (z0 524) — NL 500 wchodzi, bez błędu o wzmocnieniu', !gT.msgs.some((m) => m.level === 'error' && /wzmocnieni/.test(m.text) && /szuflada 1/.test(m.text)), txt(gT));
    const gS = szSzufl({ orient: 'front', pos: 'bottom', h: 120, atDepth: 270 });
    ok('N363: wzmocnienie 270 mm od lica (przednia połowa) — „wjeżdża … w przedniej części korpusu” z przyciskiem NL 250', gS.msgs.some((m) => m.level === 'error' && /NL 500 wjeżdża tyłem skrzynki we wzmocnienie w przedniej części korpusu — do niego jest 270 mm od lica\.\|fixnl:0:0:0:250$/.test(m.text)), txt(gS));
    const gP = szSzufl({ orient: 'front', pos: 'bottom', h: 120, atDepth: 400 });
    ok('N363: wzmocnienie 400 mm od lica (tylna połowa) — „przy plecach”, przycisk NL 350', gP.msgs.some((m) => m.level === 'error' && /we wzmocnienie przy plecach — do niego jest 400 mm od lica\.\|fixnl:0:0:0:350$/.test(m.text)), txt(gP));
  }
  const dup = G.migrateCab({ ...dod(), extraParts: [{ id: 'd1', name: 'A', a: 1, b: 1 }, { id: 'd1', name: 'B', a: 1, b: 1 }] }, M0);
  ok('N200b: powtórzony identyfikator (np. po scaleniu) — drugi dostaje nowy', dup.extraParts.map((e) => e.id).join() === 'd1,d2', JSON.stringify(dup.extraParts));
}

{
  const P = [[120,202],[178,202],[143,555],[155,555],[656,121],[656,636]].map(([a,b], i) => ({ name: `N337-${i}`, a, b, qty: 1, rotatable: false }));
  const r = G.packSheets(P, { sheetW: 961.2, sheetH: 761.2 });
  ok('N337: sześć nieobracanych formatek mieści się na jednym arkuszu', r.sheets.length === 1 && r.rejected.length === 0);
  const fitting = r.sheets[0]?.parts || [];
  const dzielone = (a,b) => a.x+a.w+3 <= b.x+1e-6 || b.x+b.w+3 <= a.x+1e-6 || a.y+a.h+3 <= b.y+1e-6 || b.y+b.h+3 <= a.y+1e-6;
  ok('N337: sprawdzenie geometrii — sześć indeksów, odstęp 3 mm, bez obrotu i poza obrysem nic',
    fitting.length === 6 && new Set(fitting.map(x => x.src)).size === 6 && fitting.every((x,i) => !x.rot && x.grain && x.w === P[x.src].a && x.h === P[x.src].b
      && x.x >= 0 && x.y >= 0 && x.x+x.w <= 961.2 && x.y+x.h <= 761.2 && fitting.slice(i+1).every(y => dzielone(x,y))));
  const q = G.packSheets(P, { sheetW: 900, sheetH: 700 });
  ok('N337 kontrola: rzeczywiście za mały arkusz nadal potrzebuje dwóch', q.sheets.length === 2);
}
