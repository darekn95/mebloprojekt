/* Mocowanie dystansu prowadnicy szuflady za drzwiami na zawiasach (Darek 2026-12-20, DECYZJE.md):
   dwie formatki 18 mm sklejone (36 × 60 mm, długość prowadnicy), przykręcone od środka do boku
   zawsze 3 wkrętami 4 × 50, przed prowadnicą. Sprawdzamy w funkcjach obliczeń (node, bez przeglądarki):
   formatkę, zamówienie, plan wierceń boku i dystansu, kolejność montażu, przegrodę z dystansami
   po obu stronach (wkręty się mijają), a w przeglądarce — pole wysokości dystansu od 60 mm.
   Uruchom: node testy/szuflady-wewn-mocowanie-dystansu.mjs i STD=1 … (część przeglądarkowa). */
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { fileURLToPath } from "url";
import pw from "./pw.mjs";
const DIR = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const Babel = require(path.join(DIR, "vendorpkg/node_modules/@babel/standalone"));
let bledy = 0;
const ok = (l, c, e = "") => { if (!c) bledy++; console.log((c ? "  OK   " : "  BLAD ") + l + (c || !e ? "" : " — " + e)); };

let src = fs.readFileSync(path.join(DIR, "..", "szafki.jsx"), "utf8");
src = src.replace(/^import React[^\n]*\n/, 'const React = { createElement: () => null, Fragment: "f" };\n'
  + "const useState=()=>[null,()=>{}],useEffect=()=>{},useMemo=(f)=>f(),useCallback=(f)=>f,useRef=()=>({current:null});\n");
src = src.replace(/export default function App/, "function App");
src += "\nmodule.exports = { computeGeo, migrateCab, defaultMaterials };\n";
const out = Babel.transform(src, { presets: [["react", { runtime: "classic" }]], filename: "szafki.jsx", compact: true }).code;
const m = { exports: {} };
new Function("module", "exports", "window", "localStorage", out)(m, m.exports, {}, { getItem: () => null, setItem: () => {} });
const G = m.exports, M = G.defaultMaterials;
const geo = (cab) => G.computeGeo(G.migrateCab(JSON.parse(JSON.stringify(cab)), M), M);
const kol = (hinge, o = {}) => ({ kind: "doors", hinge, doors: o.doors || 1, shelfTargets: [null, null], drawers: [], rails: [],
  szuflWewn: { n: 1, pole: 0, listwa: 60, front: 170, cof: 3, system: "vbox" } });
const szafka = (cols, W = 600) => ({ name: "T", version: 6, W, H: 900, D: 550, frontMode: "overlay", levels: [{ h: null, cols }] });

{
  const g = geo(szafka([kol("left")]));
  const f = g.panels.filter((p) => /^Dystans prowadnicy — lewy/.test(p.name));
  ok("formatka: 2 szt. 60 × 500", f.length === 1 && f[0].qty === 2 && f[0].a === 60 && f[0].b === 500, JSON.stringify(f));
  ok("formatka: skleić i przykręcić 3 wkrętami 4 × 50", f[0] && /skleić w 36 × 60 mm/.test(f[0].note) && /3 wkrętami 4 × 50/.test(f[0].note), f[0]?.note);
  const wk = g.hardware.filter((h) => h.name === "Wkręt 4 × 50");
  ok("zamówienie: Wkręt 4 × 50 — 3 szt. na dystans", wk.length === 1 && wk[0].qty === 3, JSON.stringify(wk));
  const bok = g.drillPlan.find((p) => p.panel === "Bok lewy")?.rows.find((r) => r.kind === "dystans prowadnicy");
  ok("wiercenia boku: miejsce dystansu (18 mm od dołu, 21 mm od przodu)", bok && bok.ys[0] === 18 && /przód 21 mm/.test(bok.note), JSON.stringify(bok));
  ok("drugi bok bez dystansu", !g.drillPlan.find((p) => p.panel === "Bok prawy")?.rows.some((r) => r.kind === "dystans prowadnicy"));
  const dy = g.drillPlan.find((p) => /^Dystans prowadnicy — lewy/.test(p.panel))?.rows.find((r) => /wkręty 4 × 50/.test(r.kind));
  ok("wiercenia dystansu: 3 wkręty 50, 250, 450 mm, 48 mm od dołu (nad wkrętami prowadnicy)", dy && dy.ys[0] === 48 && /50, 250, 450 mm/.test(dy.note), JSON.stringify(dy));
  ok("kolejność montażu: dystans przed prowadnicą", g.montazKolejnosc.some((t) => /dystans prowadnicy — skleić .* dopiero potem prowadnica/.test(t)));
}
{
  const g = geo(szafka([kol("auto", { doors: 2 })]));
  ok("dwoje drzwi: 2 dystanse, 6 wkrętów", g.hardware.find((h) => h.name === "Wkręt 4 × 50")?.qty === 6);
}
{
  const g = geo(szafka([kol("right"), kol("left")], 1000));
  const r = (n) => g.drillPlan.find((p) => p.panel.startsWith(n))?.rows.find((x) => /wkręty 4 × 50/.test(x.kind))?.note || "";
  const a = r("Dystans prowadnicy — prawy, poziom 1, kolumna 1"), b = r("Dystans prowadnicy — lewy, poziom 1, kolumna 2");
  ok("przegroda z dystansami z obu stron: wkręty się mijają (50/250/450 i 80/280/420)", /50, 250, 450 mm/.test(a) && /80, 280, 420 mm.*przesunięte/.test(b), a + " | " + b);
}
{
  const g = geo(szafka([kol("left")]));
  ok("bez szuflad za drzwiami — bez wkrętów 4 × 50", !geo(szafka([{ kind: "doors", hinge: "left", doors: 1, shelfTargets: [null, null] }])).hardware.some((h) => h.name === "Wkręt 4 × 50") && !!g);
}

const url = process.env.PLAN_URL || (process.env.STD ? "http://127.0.0.1:5199/standalone-local.html" : "http://127.0.0.1:5205/mebloprojekt-app.html");
const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });
try {
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 1000 } })).newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(() => {
    if (localStorage.getItem("szafki:projekt")) return;
    localStorage.setItem("mp-tryb", "techniczny");
    localStorage.setItem("szafki:projekt", JSON.stringify({ name: "Dystans", active: 0, rooms: [{ id: "r1", name: "Test" }], runs: [], items: [{ roomId: "r1",
      cab: { name: "Szafka", version: 6, W: 600, H: 900, D: 550, levels: [{ h: null, cols: [{ kind: "doors", hinge: "left", doors: 1, shelfTargets: [null, null],
        szuflWewn: { n: 1, pole: 0, listwa: 60, front: 170, cof: 3, system: "vbox" } }] }] } }] }));
  });
  await page.goto(url);
  const pole = page.getByRole("spinbutton", { name: "Wysokość dystansu (mm)" });
  await pole.waitFor();
  ok("pole wysokości dystansu: najmniej 60 mm", (await pole.getAttribute("min")) === "60");
  await pole.focus(); await pole.press("ControlOrMeta+a"); await pole.pressSequentially("40"); await pole.press("Enter");
  await page.waitForTimeout(300);
  const zapis = await page.evaluate(() => JSON.parse(localStorage.getItem("szafki:projekt")).items[0].cab.levels[0].cols[0].szuflWewn.listwa);
  ok("wpis 40 mm zapisany jako 60 mm", zapis === 60, String(zapis));
  ok("checkbox nazywa się „Dodaj szuflady za drzwiami…”", await page.getByRole("checkbox", { name: "Dodaj szuflady za drzwiami, zachowaj drzwi i półki" }).isChecked());
  ok("bez błędów JS", errors.length === 0, errors.join("; "));
} finally { await browser.close(); }
if (bledy) process.exitCode = 1;
