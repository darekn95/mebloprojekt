/* szafki.jsx -> standalone.html (GitHub Pages publikuje go jako index.html).
   Kod JSX jest kompilowany tutaj, przy budowaniu, a nie w przegladarce przy kazdym otwarciu (uzytkownik 2026-12-07, przeglad
   techniczny GPT): strona nie sciaga Babela (2,4 MB) i nie tlumaczy 36 tys. linii.
   Od 2026-12-08 (uzytkownik: „żeby ładowała się szybciej”) strona nie pobiera niczego z zewnatrz:
   - style Tailwind 3.4.17 (ta sama wersja co dawny cdn.tailwindcss.com) budowane tutaj z klas w szafki.jsx, wklejone jako <style> —
     wczesniej Play CDN skladal je w przegladarce przy kazdym otwarciu i dokladal po kazdej zmianie widoku (okno planu przez chwile
     bez stylow -> strona przewijala sie o kilka tysiecy px w dol);
   - React / ReactDOM 18.3.1 (produkcyjne UMD) z scripts/vendor, wklejone;
   - kod aplikacji zminifikowany (esbuild, bez zmiany skladni — target esnext).
   Pomiar (20 Mb/s, 40 ms): pierwsze wejscie 1,5 s -> 1,0 s, kolejne 0,31 -> 0,19 s; wolny procesor 2,9 -> 1,9 s.
   Paczki (tailwindcss, esbuild, @babel/standalone): node_modules repo (`npm install`, devDependencies) albo testy/vendorpkg.
   Gdy jest `testy/vendorpkg` (srodowisko testowe), powstaje tez `testy/standalone-local.html` — ta sama strona (port 5199, suity z STD=1). */
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";

const ROOT = new URL("../", import.meta.url).pathname.replace(/\/$/, "");
const VENDOR = `${ROOT}/testy/vendorpkg/node_modules`;

// paczka z node_modules repo albo z paczek testowych
const paczka = (nazwa) => {
  for (const z of [`${ROOT}/package.json`, `${VENDOR}/`]) {
    try { return createRequire(z)(nazwa); } catch (e) { /* nastepne miejsce */ }
  }
  console.error(`Brak paczki ${nazwa} — uruchom \`npm install\` w katalogu repo (albo zainstaluj ja w testy/vendorpkg).`);
  process.exit(1);
};
const Babel = paczka("@babel/standalone");
const tailwindcss = paczka("tailwindcss"), postcss = paczka("postcss"), esbuild = paczka("esbuild");
if (!/^3\./.test(paczka("tailwindcss/package.json").version)) {
  console.error("Potrzebny Tailwind 3 (klasy jak w dawnym cdn.tailwindcss.com) — zainstaluj tailwindcss@3.4.17.");
  process.exit(1);
}
const REACT = await readFile(`${ROOT}/scripts/vendor/react.production.min.js`, "utf8");
const REACT_DOM = await readFile(`${ROOT}/scripts/vendor/react-dom.production.min.js`, "utf8");

const source = await readFile(`${ROOT}/szafki.jsx`, "utf8");
const previewSource = source
  .replace(/import React, \{([^}]+)\} from ["']react["'];/, "const {$1} = React;")
  .replace(/export default function App\s*\(/, "function App(")
  + `\n\nReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));`;
// plik > 500 KB — Babel pisze o tym notatke; kod jest poprawny, tylko bez formatowania
const ostrz = console.warn, log = console.log, err = console.error;
console.warn = console.log = console.error = (...a) => { if (!/deoptimised the styling/.test(String(a[0]))) ostrz(...a); };
let compiled;
try {
  compiled = Babel.transform(previewSource, {
    presets: [["react", { runtime: "classic" }]],
    comments: false,
    filename: "szafki.jsx",
  }).code;
} finally { console.warn = ostrz; console.log = log; console.error = err; }
// minifikacja razem z opakowaniem w funkcje — wtedy esbuild skraca tez nazwy najwyzszego poziomu (inaczej wygladaja na globalne)
compiled = (await esbuild.transform(`(function (React, ReactDOM) {\n${compiled}\n})(window.React, window.ReactDOM);`,
  { minify: true, target: "esnext", legalComments: "none" })).code;
// kod w <script>: „</script” i „<!--” nie moga przerwac znacznika
compiled = compiled.replaceAll("</script", "<\\/script");
if (compiled.includes("<!--")) { console.error("Skompilowany kod zawiera „<!--” — popraw w szafki.jsx (np. rozdziel napis)."); process.exit(1); }

// style: tylko klasy uzyte w szafki.jsx (Tailwind skanuje zrodlo), z resetem przegladarki jak w Play CDN
const css = (await esbuild.transform((await postcss([tailwindcss({ content: [{ raw: source, extension: "jsx" }], theme: { extend: {} }, plugins: [] })])
  .process("@tailwind base;\n@tailwind components;\n@tailwind utilities;", { from: undefined })).css, { loader: "css", minify: true })).code;
if (/<\/style/i.test(css) || [REACT, REACT_DOM].some((k) => /<\/script/i.test(k))) { console.error("Biblioteka zawiera </style> albo </script>."); process.exit(1); }

const html = () => `<!doctype html>
<html lang="pl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>MebloProjekt — podgląd standalone</title>
    <style>${css}</style>
    <script>${REACT}</script>
    <script>${REACT_DOM}</script>
  </head>
  <body>
    <div id="root">
      <div style="padding:24px;font-family:system-ui,sans-serif;color:#444">
        Ładowanie podglądu MebloProjekt…
      </div>
    </div>
    <script>
      function showStandaloneError(error) {
        var root = document.getElementById("root");
        var esc = function (v) { return String(v).replace(/[&<>]/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[ch]; }); };
        root.innerHTML = '<main style="padding:24px;font-family:system-ui,sans-serif;max-width:900px;margin:auto">'
          + '<h1 style="font-size:24px;font-weight:700;color:#991b1b">Nie udało się uruchomić podglądu</h1>'
          + '<p>Ten plik działa też po pobraniu na komputer i otwarciu w przeglądarce, bez internetu (biblioteki są w pliku).</p>'
          + '<pre style="margin-top:16px;background:#fee2e2;color:#7f1d1d;padding:12px;border-radius:8px;white-space:pre-wrap">'
          + esc(error && (error.stack || error.message || error)) + '</pre></main>';
      }
    </script>
    <script>
      try {
${compiled}
      } catch (error) {
        showStandaloneError(error);
      }
    </script>
  </body>
</html>
`;

const strona = html();
await writeFile(`${ROOT}/standalone.html`, strona);
console.log(`standalone.html (${Math.round(strona.length / 1024)} KB, style ${Math.round(css.length / 1024)} KB)`);
if (existsSync(VENDOR)) {
  await writeFile(`${ROOT}/testy/standalone-local.html`, strona);
  console.log("testy/standalone-local.html");
}
