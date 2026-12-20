/* Ustalenia przy szafce — Darek 2026-12-20: „Szczegółowa i Techniczny”, wariant „Tak, kopiuj”.
   - kafelek i panel: puste pozycje, identyczne nazwy, wspólne edycje,
     zachowana data utworzenia i nowa data zmiany,
   - stabilny numer po zmianie nazwy, kolejności, wczytaniu pliku i odświeżeniu,
   - prywatne wpisy bez wpływu na rysunek i zamówienie; tylko jawnie skopiowany tekst do PDF,
   - niezależne edycja i usunięcie wpisu po „Utwórz wariant”. */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
const pw = await import(process.env.PLAYWRIGHT || "/opt/node22/lib/node_modules/playwright/index.js");
const { chromium } = pw.chromium ? pw : pw.default;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium", args: ["--no-sandbox"] });
const ok = (msg) => console.log("  OK   " + msg);
try {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1100 } });
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const c = (nr, runId, roomId = "p1") => ({
    nr, runId, roomId, cab: { name: "Szafka A", W: 600, H: 720, D: 560, note: nr === 202 ? "Istniejąca instrukcja" : "",
      levels: [{ h: null, cols: [{ kind: "doors", doors: 1, shelfTargets: [null] }] }] },
  });
  const fixture = { wersja: 2, name: "Próba ustaleń", active: 1, nrSzafekMax: 350,
    items: [c(101, "c1"), c(202, "c2"), { ...c(203, "c2"), cab: { ...c(203, "c2").cab, name: "Sąsiad" } }, c(350, null, "p2")],
    rooms: [{ id: "p1", name: "Kuchnia" }, { id: "p2", name: "Pralnia" }],
    runs: [{ id: "c1", name: "Ściana 1", roomId: "p1" }, { id: "c2", name: "Ściana 2", roomId: "p1" }] };
  await page.addInitScript((data) => {
    if (!localStorage.getItem("szafki:projekt")) {
      localStorage.setItem("szafki:projekt", JSON.stringify(data));
      localStorage.setItem("mp-tryb", "szczegolowa");
    }
    window.__mpBezZwijania = true;
  }, fixture);
  const url = process.env.PLAN_URL || (process.env.STD ? "http://127.0.0.1:5199/standalone-local.html" : "http://127.0.0.1:5205/mebloprojekt-app.html");
  await page.goto(url);
  const el = (n, scope = page) => scope.locator(`[data-el="${n}"]`);
  const mode = async (n) => { await page.locator(`button[data-tryb="${n}"]`).click(); };
  const nav = async (n) => {
    const btn = page.locator(`button[data-zakl="${n}"]`);
    if (await btn.getAttribute("aria-pressed") !== "true" || !await el("mak-karta-panel").isVisible()) await btn.click();
  };
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem("szafki:projekt")));
  const waitSaved = (fn, arg) => page.waitForFunction(fn, arg, { timeout: 12000 });
  const wpisy = (nr) => saved().then(p => p.items.find(it => it.nr === nr)?.cab.ustalenia || []);
  const saveText = async (scope, value) => {
    await el("ustalenia-tekst", scope).fill(value);
    await el("ustalenia-zapisz", scope).click();
  };
  const openPanel = async () => {
    const panel = el("ustalenia-panel");
    await panel.waitFor();
    if (await panel.getAttribute("open") === null) await panel.locator("summary").click();
    return panel;
  };
  const addViaTile = async (nr, value) => {
    await nav("ustalenia");
    const box = el("ustalenia-zbiorcze");
    await el("ustalenia-wybierz-dodaj", box).click();
    await el("ustalenia-wybor-szafki", box).selectOption(String(nr));
    await saveText(box, value);
  };
  const textBefore = "Prywatny komentarz dla ściany 2";
  const updated = "USTALENIEKUCHNI202";
  const privateSecond = "PRYWATNASCIANA101";
  const quote = async () => {
    const scope = page.locator("section").filter({ has: page.getByRole("heading", { name: "Wycena", exact: true }) }).last();
    if (!await el("zakres-wycena", scope).isVisible()) await scope.getByRole("heading", { name: "Wycena", exact: true }).click();
    await el("zakres-wycena", scope).getByRole("button", { name: "Projekt", exact: true }).click();
    await scope.getByText("Przeliczam rozkrój", { exact: false }).waitFor({ state: "hidden", timeout: 15000 });
    return el("wycena-razem", scope).innerText();
  };
  const printSnapshot = async (pdf = false) => {
    await page.emulateMedia({media:"print"});
    await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
    await page.locator(".rp-page").first().waitFor();
    const tex = await page.locator(".rp-page").allTextContents();
    const tabele = await page.locator(".rp-page .rp-tbl").allTextContents();
    const pdfTekst = pdf ? execFileSync("pdftotext", ["-", "-"], { input: await page.pdf({ preferCSSPageSize: true }), encoding: "utf8" }) : "";
    await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
    await page.emulateMedia({media:"screen"});
    return { tex: tex.join("\n"), tabele, pdfTekst };
  };

  await mode("prosta");
  assert.equal(await page.locator('button[data-zakl="ustalenia"]').count(), 0);
  assert.equal(await el("ustalenia-panel").count(), 0);
  await mode("techniczny");
  const cenaPrzed = await quote();
  const wydrukPrzed = await printSnapshot();
  await mode("szczegolowa");
  await nav("ustalenia");
  const wpisZbiorczy = el("ustalenia-zbiorcze");
  await el("ustalenia-wybierz-dodaj", wpisZbiorczy).click();
  const lista = el("ustalenia-wybor-szafki", wpisZbiorczy);
  assert.equal(await lista.locator("option").count(), 5);
  assert.match(await lista.locator('option[value="101"]').textContent(), /S101.+Ściana 1/);
  assert.match(await lista.locator('option[value="202"]').textContent(), /S202.+Ściana 2/);
  assert.equal(await lista.locator('optgroup[label="Pralnia"] option').count(), 1);
  await lista.selectOption("202");
  await saveText(wpisZbiorczy, textBefore);
  await waitSaved(() => JSON.parse(localStorage.getItem("szafki:projekt")).items.find(it => it.nr === 202)?.cab.ustalenia?.length === 1);
  await nav("szafka");
  const panel = await openPanel();
  await panel.getByText(textBefore, { exact: true }).waitFor();
  assert.equal((await wpisy(101)).length, 0);
  ok("Kafelek obejmuje wszystkie szafki, a pustą właściwą pozycję rozpoznaje po S, ciągu i pomieszczeniu.");

  await nav("ustalenia");
  await el("ustalenia-otworz-szafke", wpisZbiorczy).click();
  const data = (await wpisy(202))[0].data;
  await el("ustalenia-edytuj", wpisZbiorczy).click();
  await saveText(wpisZbiorczy, "Zmiana w kafelku");
  await nav("szafka");
  const panel2 = await openPanel();
  await panel2.getByText("Zmiana w kafelku").waitFor();
  await el("ustalenia-edytuj", panel2).click();
  await saveText(panel2, updated);
  await waitSaved((needle) => JSON.parse(localStorage.getItem("szafki:projekt")).items.find(it => it.nr === 202).cab.ustalenia[0].tekst === needle, updated);
  const wpis = (await wpisy(202))[0];
  assert.equal(wpis.data, data);
  assert.ok(wpis.zmieniono >= data);
  await addViaTile(101, privateSecond);
  await mode("techniczny");
  const tech = await openPanel();
  await tech.getByText(updated, { exact: true }).waitFor();
  ok("Te same wpisy i edycja w kafelku, Makiecie szczegółowej i Technicznym; zachowane obie daty.");

  assert.equal(await quote(), cenaPrzed);
  const prywatnyWydruk = await printSnapshot(true);
  assert.ok(!prywatnyWydruk.pdfTekst.includes(updated) && !prywatnyWydruk.pdfTekst.includes(privateSecond));
  assert.equal(prywatnyWydruk.tex, wydrukPrzed.tex);
  assert.deepEqual(prywatnyWydruk.tabele, wydrukPrzed.tabele);
  await el("ustalenia-montaz", tech).click();
  await el("ustalenia-montaz", tech).click();
  await waitSaved(needle => JSON.parse(localStorage.getItem("szafki:projekt")).items.find(it => it.nr === 202).cab.note.includes(needle), updated);
  const montazowy = await printSnapshot(true);
  assert.ok(montazowy.pdfTekst.includes(updated) && !montazowy.pdfTekst.includes(privateSecond));
  assert.ok(montazowy.tex.includes(updated) && montazowy.tex.includes("Istniejąca instrukcja"));
  assert.equal((await saved()).items.find(it => it.nr === 202).cab.note.split(updated).length - 1, 1);
  assert.ok(!montazowy.tex.includes(privateSecond));
  assert.deepEqual(montazowy.tabele, wydrukPrzed.tabele);
  ok("Prywatny wpis nie zmienia wyceny ani wydruku; świadomy zapis trafia raz do zestawienia PDF.");

  await page.getByTitle("Kliknij, aby zmienić nazwę szafki").click();
  const nowaNazwa = page.getByRole("textbox", { name: "Nazwa szafki", exact: true });
  await nowaNazwa.fill("Szafka po zmianie nazwy");
  await nowaNazwa.press("Enter");
  await page.getByTitle("Przesuń w prawo w ciągu").click();
  await waitSaved(() => JSON.parse(localStorage.getItem("szafki:projekt")).items[2].nr === 202);
  await page.reload();
  await (await openPanel()).getByText(updated).waitFor();
  assert.equal((await saved()).items[2].cab.name, "Szafka po zmianie nazwy");

  const downloadP = page.waitForEvent("download");
  await page.getByRole("button", { name: "Zapisz do pliku", exact: true }).click();
  const file = await readFile(await (await downloadP).path());
  const importPage = await browser.newPage();
  try {
    await importPage.goto(url);
    await importPage.locator('[data-el="wczytaj-plik"] input[type="file"]').setInputFiles({ name: "ustalenia.json", mimeType: "application/json", buffer: file });
    await el("import-zastap", importPage).click();
    const poImporcie = el("ustalenia-panel", importPage);
    await poImporcie.locator("summary").click();
    await poImporcie.getByText(updated).waitFor();
    assert.equal(await el("ustalenia-data", poImporcie).getAttribute("datetime"), data);
  } finally { await importPage.close(); }
  ok("Zmiana nazwy, przesunięcie, przeładowanie i import rzeczywistego pliku nie gubią wpisów ani dat.");

  await el("utworz-wariant").click();
  await waitSaved(() => JSON.parse(localStorage.getItem("szafki:projekt")).rooms.length === 3);
  const wariant = (await saved()).rooms.find(r => r.name.endsWith("Wariant 2"));
  const kopia = (await saved()).items.find(it => it.roomId === wariant.id && it.cab.name === "Szafka po zmianie nazwy");
  assert.notEqual(kopia.nr, 202);
  assert.deepEqual(kopia.cab.ustalenia, await wpisy(202));
  await mode("szczegolowa");
  await nav("ustalenia");
  await wpisZbiorczy.locator(`[data-el="ustalenia-otworz-szafke"][data-nr="${kopia.nr}"]`).click();
  await el("ustalenia-edytuj", wpisZbiorczy).click();
  await saveText(wpisZbiorczy, "Tylko w wariancie 2");
  await wpisZbiorczy.getByText("Tylko w wariancie 2").waitFor();
  await el("ustalenia-usun", wpisZbiorczy).click();
  await el("ustalenia-potwierdz-usun", wpisZbiorczy).click();
  await waitSaved(nr => JSON.parse(localStorage.getItem("szafki:projekt")).items.find(it => it.nr === nr).cab.ustalenia?.length === 0, kopia.nr);
  assert.equal((await wpisy(202))[0].tekst, updated);
  assert.equal((await wpisy(101))[0].tekst, privateSecond);
  assert.deepEqual(errors, []);
  ok("Wariant zachowuje daty i kopiuje wpisy na nowe numery; edycja i usunięcie nie zmieniają oryginału.");
} finally {
  await browser.close();
}
