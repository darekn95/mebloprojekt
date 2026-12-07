/* szafki.jsx -> standalone.html (GitHub Pages publikuje go jako index.html).
   Kod JSX jest kompilowany tutaj, przy budowaniu, a nie w przegladarce przy kazdym otwarciu (uzytkownik 2026-12-07, przeglad
   techniczny GPT): strona nie sciaga Babela (2,4 MB) i nie tlumaczy 36 tys. linii — start ok. 0,5 s zamiast kilku sekund.
   React w wersji produkcyjnej, Tailwind jak dotad z CDN. To samo robi artefakt (testy/build-artifact.mjs).
   Gdy jest `testy/vendorpkg` (srodowisko testowe), powstaje tez `testy/standalone-local.html` — ta sama strona z bibliotekami
   z dysku (port 5199, suity z STD=1). */
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";

const ROOT = new URL("../", import.meta.url).pathname.replace(/\/$/, "");
const VENDOR = `${ROOT}/testy/vendorpkg/node_modules`;

// @babel/standalone: z node_modules repo (`npm install`, devDependencies) albo z paczek testowych
const babelZ = [`${ROOT}/package.json`, `${VENDOR}/`];
let Babel = null;
for (const z of babelZ) {
  try { Babel = createRequire(z)("@babel/standalone"); break; } catch (e) { /* nastepne miejsce */ }
}
if (!Babel) {
  console.error("Brak @babel/standalone — uruchom `npm install` w katalogu repo (albo zainstaluj paczki w testy/vendorpkg).");
  process.exit(1);
}

const REACT = "18.3.1";
const CDN = {
  tailwind: "https://cdn.tailwindcss.com",
  react: `https://unpkg.com/react@${REACT}/umd/react.production.min.js`,
  reactDom: `https://unpkg.com/react-dom@${REACT}/umd/react-dom.production.min.js`,
};
const LOKALNIE = {
  tailwind: "cdn/tailwind.js",
  react: "vendorpkg/node_modules/react/umd/react.production.min.js",
  reactDom: "vendorpkg/node_modules/react-dom/umd/react-dom.production.min.js",
};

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
// kod w <script>: „</script” i „<!--” nie moga przerwac znacznika
compiled = compiled.replaceAll("</script", "<\\/script");
if (compiled.includes("<!--")) { console.error("Skompilowany kod zawiera „<!--” — popraw w szafki.jsx (np. rozdziel napis)."); process.exit(1); }

const html = (src) => `<!doctype html>
<html lang="pl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>MebloProjekt — podgląd standalone</title>
    <script src="${src.tailwind}"></script>
    <script crossorigin src="${src.react}"></script>
    <script crossorigin src="${src.reactDom}"></script>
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
          + '<p>Ten plik działa po pobraniu na komputer i otwarciu w przeglądarce. Wymaga dostępu do CDN dla React i Tailwind.</p>'
          + '<pre style="margin-top:16px;background:#fee2e2;color:#7f1d1d;padding:12px;border-radius:8px;white-space:pre-wrap">'
          + esc(error && (error.stack || error.message || error)) + '</pre></main>';
      }
    </script>
    <script>
      try {
        (function (React, ReactDOM) {
${compiled}
        })(window.React, window.ReactDOM);
      } catch (error) {
        showStandaloneError(error);
      }
    </script>
  </body>
</html>
`;

await writeFile(`${ROOT}/standalone.html`, html(CDN));
console.log("standalone.html");
if (existsSync(`${ROOT}/testy/vendorpkg/node_modules/react/umd/react.production.min.js`)) {
  await writeFile(`${ROOT}/testy/standalone-local.html`, html(LOKALNIE));
  console.log("testy/standalone-local.html");
}
