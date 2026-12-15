# Testy

Suity Playwright, którymi sprawdzamy aplikację. Każda drukuje linie `  OK` i
`  BLAD`, więc widać od razu, co przeszło, a co nie.

## Jak uruchomić

Testy gadają z aplikacją przez przeglądarkę, więc najpierw trzeba ją zbudować
i podać na porcie.

```bash
cd testy
node build-artifact.mjs                 # buduje mebloprojekt-app.html ze szafki.jsx
setsid python3 -m http.server 5205 >/dev/null 2>&1 < /dev/null & disown
bash sweep.sh narozn narozn2 narozn3    # dowolna lista suit, bez rozszerzenia
```

Build potrzebuje paczek w `vendorpkg/` (katalog jest w `.gitignore`, więc
w świeżym środowisku trzeba go założyć):

```bash
mkdir -p vendorpkg && cd vendorpkg && npm init -y
npm i @babel/standalone react@18 react-dom@18 @tailwindcss/browser
```

`sweep.sh` drukuje jedną linię na suitę: `narozn2   50 OK, 0 BLAD`, a przy
błędach dopisuje pod spodem, które asercje padły.

Pojedynczą suitę odpala się wprost: `node narozn2.mjs`.

## Test startowy (przed pełnym przebiegiem)

`node start.mjs` i `STD=1 node start.mjs` — ok. 20 s na wersję. Mały, stały, fikcyjny projekt `dane/start.json`
(3 pomieszczenia, narożnik L, zmywarka, słupki ze sprzętem, Plan z drzwiami, obniżeniem sufitu i oknem): import, Uwagi,
Plan, PDF, CSV, edycja, zapis i ponowne wczytanie. Oczekiwane wyniki są w `dane/start.oczekiwane.json`; zmienia się je
tylko z wpisem w `DECYZJE.md` albo `BLEDY.md` w tej samej zmianie (decyzja Darka 2026-12-15). Czerwony test startowy —
pełnego przebiegu nie puszczamy. Nowy plik projektu: `STD=1 node start-buduj.mjs /sciezka.json` (przez interfejs, ok. 1 min).
Opis, pokrycie i pomiar czasu: `plan-testu-startowego.md`.

## Wersja standalone

`standalone.html` to build dla GitHub Pages i trzeba go sprawdzać osobno, bo
powstaje inną drogą niż artefakt testowy.

```bash
node scripts/generate-standalone.mjs    # z katalogu głównego repo
```

Generator kompiluje JSX już przy budowaniu (w przeglądarce nie ma Babela) i zapisuje też
`standalone-local.html`. Podaje się ją na porcie 5199 i uruchamia suity z `STD=1`.

Od 2026-12-08 (commit `9aed3a4`, „Strona Pages bez CDN”) strona nie ładuje nic z sieci: style Tailwind
są budowane przy budowaniu, React i ReactDOM są w pliku (`scripts/vendor/`). `standalone-local.html`
jest **bajt w bajt taki sam** jak `standalone.html` — testy `STD=1` sprawdzają dokładnie plik, który
idzie na Pages (sprawdzenie: `sha256sum standalone.html testy/standalone-local.html`). Wcześniej
różnica wynosiła osiem linii (tagi `<script>` z CDN); ten opis jest nieaktualny.

Paczki budowania: przypięte w `package.json` (`@babel/standalone` 8.1.1, `esbuild` 0.24.2,
`tailwindcss` 3.4.17) albo z `vendorpkg`. Ten sam `szafki.jsx` ma dać ten sam `standalone.html`;
inna suma zwykle znaczy inne wersje paczek w środowisku — podaj je (`npm ls`) przy oddaniu zmian.

## Suity narożnika

- `narozn` — narożniki ciągów: L, U, G, ślepy narożnik, rozwinięcie elewacji
- `narozn2` — szafka narożna w L: ramię, warianty drzwi, jedne drzwi zamiast
  kolumny przejścia, półki i cokół ramienia
- `narozn3` — blat w narożniku: na styk, na łyżwę, który blat przechodzi
- `otwier` — kolizje otwierania skrzydeł w układzie całej zabudowy
- `ciagarm` — ramię widoczne w widoku samego ciągu, zawiasy tylko w otwartym
- `zawpow` — błąd, gdy zawiasy wypadają od strony przelotu
- `zawias` — strona zawiasów jako ustawienie całej szafki
- `minform` — formatki poniżej 60 mm

## Uwaga o ścieżkach

Suity zapisują zrzuty ekranu obok siebie (`./shot-*.png`), więc uruchamiaj je
z katalogu `testy`. `sweep.sh` sam do niego wchodzi.
