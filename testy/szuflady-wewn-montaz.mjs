/* Montaż szuflad za drzwiami: za niska listwa wypuszcza oś prowadnicy ponad
   formatkę, a listwa za bocznym zawiasem może zahaczyć o wzmocnienie omijane
   przez samą skrzynkę. Sprawdzamy planszę PDF oraz „Uwagi” na obu buildach. */
import assert from "node:assert/strict";
import pw from "./pw.mjs";
const url = process.env.PLAN_URL || (process.env.STD ? "http://127.0.0.1:5199/standalone-local.html" : "http://127.0.0.1:5205/mebloprojekt-app.html");
const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });
try {
  for (const [label, system, listwa, side, atDepth, wanted] of [
    ["DXS 35 mm", "dxs", 35, "", 0, /oś mocowania prowadnicy wypada 37 mm/],
    ["TANDEM na krawędzi 37 mm", "tandem", 37, "", 0, /oś mocowania prowadnicy wypada 37 mm/],
    ["TANDEM TIP-ON na krawędzi 38 mm", "tandem-push", 38, "", 0, /oś mocowania prowadnicy wypada 38 mm/],
    ["TANDEM 60 mm", "tandem", 60, "", 0, null],
    ["V-BOX 35 mm", "vbox", 35, "", 0, null],
    ["pionowe wzmocnienie po stronie listwy", "vbox", 60, "left", 0, /koliduje ze wzmocnieniem pionowym nr 1/],
    ["pionowe wzmocnienie po przeciwnej stronie", "vbox", 60, "right", 0, null],
    ["pionowe wzmocnienie za listwą", "vbox", 60, "left", 0, null],
  ]) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 1100 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.addInitScript(({ system, listwa, side, atDepth, przed }) => {
      if (localStorage.getItem("szafki:projekt")) return;
      localStorage.setItem("mp-tryb", "techniczny");
      const rails = side ? [{ orient: "vertical", side, h: 1264, depth: przed ? 18 : 100, fromBack: true, atDepth }] : [];
      localStorage.setItem("szafki:projekt", JSON.stringify({ name: "Próba montażu", runs: [], active: 0, items: [{ cab: {
        name: "Szafka montażowa", version: 6, W: 600, H: 1300, D: 550,
        levels: [{ cols: [{ kind: "doors", doors: 1, hinge: "left", shelfTargets: [500], rails,
          szuflWewn: { n: 1, pole: 0, listwa, front: 170, cof: 3, system } }] }],
      } }] }));
    }, { system, listwa, side, atDepth, przed: label.endsWith("za listwą") });
    await page.goto(url);
    await page.getByRole("checkbox", { name: "Dodaj szuflady wewnętrzne, zachowaj drzwi i półki" }).waitFor();
    assert.equal(await page.getByText(/oś mocowania prowadnicy wypada|koliduje ze wzmocnieniem pionowym/).count() > 0, !!wanted, label);
    if (wanted) {
      assert(await page.getByText(wanted).count(), label);
      assert.equal(await page.getByText(/pełny wysuw za drzwiami od ok/).count(), 0, label);
    }
    await page.evaluate(() => {
      window.__wykryteWiercenia = null;
      window.print = () => {
        const tabela = [...document.querySelectorAll(".print-only table")].find(x => /Otwory pod/.test(x.querySelector("thead")?.textContent || ""));
        window.__wykryteWiercenia = tabela ? [...tabela.querySelectorAll("tbody tr")].map(r => r.innerText) : [];
      };
    });
    await page.getByRole("button", { name: "Zestawienie PDF", exact: true }).first().click();
    await page.waitForFunction(() => window.__wykryteWiercenia !== null);
    const rows = await page.evaluate(() => window.__wykryteWiercenia);
    assert(rows.length, "plan wierceń istnieje");
    const koliduje = rows.some(r => /Dystans prowadnicy — lewy/.test(r) && /prowadnica/.test(r));
    assert.equal(koliduje, !wanted, `${label}: wiersz mocowania do listwy`);
    assert.deepEqual(errors, [], label);
    await ctx.close();
    console.log(`  OK   ${label}: uwagi, plan wierceń`);
  }
} finally { await browser.close(); }
