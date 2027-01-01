# Lista kontrolna przed oddaniem zmian (Claude i GPT)

Ustalone z użytkownikiem 2026-12-14: „żeby od razu wykonywał takie testy … jakie testy trzeba robić za każdym razem i co sprawdzać …
żeby też wychwytywał te błędy, które Ty znalazłeś, i żeby od razu je poprawiał”. Dotyczy **każdej** zmiany, kogokolwiek: GPT przed
oddaniem gałęzi do przeglądu, Claude przed zapisem na gałąź i przed scaleniem. Coś nie przechodzi — poprawiasz i puszczasz jeszcze raz,
aż będzie zielone. Nie oddajesz czerwonego. Nie da się naprawić — piszesz w `WYMIANA_GPT_CLAUDE.md` (i `BLEDY.md`), co i dlaczego.

## 1. Zanim zaczniesz

- Gałąź od **świeżego `main`** (`git fetch` i dopiero wtedy nowa gałąź).
- Przeczytaj: `AGENTS.md`, `DECYZJE.md` (decyzje użytkownika), opis obszaru w `opisy/`, wiersze obszaru w `SLOWNIK.md`, `BLEDY.md`.
- Zmieniasz **zasadę, domyślną wartość albo liczbę** (wymiar, próg ostrzeżenia, liczbę okuć) — najpierw decyzja użytkownika
  i wpis w `DECYZJE.md`. Liczba z katalogu — źródło w `instrukcje/` albo link w opisie. Liczbę dobraną samemu (np. próg ostrzeżenia)
  nazwij tak w opisie („próg dobrał GPT / Claude”) i zapytaj użytkownika.

## 2. Po każdej zmianie kodu — zawsze

1. **Oba buildy:** `node testy/build-artifact.mjs` (ma wypisać „Znakow poza ASCII … 0”) i `node scripts/generate-standalone.mjs`.
   `standalone.html` buduj **tym skryptem z repozytorium**, nie innym narzędziem — inaczej różni się od builda Claude'a w całym pliku.
   Serwery testowe (po starcie sesji ich nie ma — wtedy każda suita kończy się bez `OK`): `cd testy && python3 -m http.server 5205`
   i `python3 -m http.server 5199` w tle; sprawdź `curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:5205/mebloprojekt-app.html` → 200.
2. **Wszystkie suity obszaru, na obu buildach** — nie tylko Twoja nowa:
   - znajdź je po tym, co zmieniłeś: `cd testy && grep -l "<data-el / napis / nazwa funkcji>" *.mjs`;
   - plan pomieszczenia: każda suita, która otwiera plan — `grep -lE "Plan pomieszczenia|plan-pomieszczenia-otworz" *.mjs` (ok. 42);
   - uruchom: `sh jedna.sh <suita> <log> 240` (artefakt) i `STD=1 sh jedna.sh <suita> <log> 240` (standalone).
     Własny serwer na innym porcie: `PLAN_URL=http://127.0.0.1:<port>/mebloprojekt-app.html`.
3. **Audyty obszaru** (oprócz suit):
   - wiercenia, okucia, półki, szuflady, zawiasy: `node audytwierc.mjs`, `node wierc.mjs`, `node wiercstd.mjs`, `node formatki.mjs`;
   - projekt użytkownika (wysłany do Claude'a): `PROJEKT=<plik> node testy/audytprojektu.mjs`;
   - zmiana pola w danych (`cab.*`, `run.*`, `plan.*`): `grep -n "<pole>" szafki.jsx` — każde miejsce, które je czyta
     (makieta, rysunek, plan, 3D, formatki, PDF, zamówienie), musi dalej działać; dopisz test tam, gdzie skutek jest w innym obszarze.

## 3. Nowa albo zmieniona suita

- Wiersz `  OK   …` przy **każdym** sprawdzeniu. `testy/pelny.sh` liczy suitę bez żadnego `OK` jako złą.
- Adres: `process.env.PLAN_URL || (process.env.STD ? 'http://127.0.0.1:5199/standalone-local.html' : 'http://127.0.0.1:5205/mebloprojekt-app.html')`.
  Bez portów z własnego środowiska (5301, 5234 …).
- Czekaj na warunek, nie na czas: `waitForFunction`. Po zmianie widoku czekaj, aż rysunek przestanie się zmieniać
  (przykład: `stoi()` w `makieta-dopasuj-jedna.mjs`). Po zapisie planu czekaj na zapis w `localStorage`, nie na `waitForTimeout`.
- Nagłówek suity: co sprawdza, w punktach, ze słowami użytkownika i datą. Nie skracaj nagłówka cudzej suity.
- **Nie osłabiaj istniejących testów, żeby przeszły** (wyłączona funkcja, usunięte sprawdzenie, luźniejsze wyrażenie). Test czerwony
  po zmianie — najpierw sprawdź, czy to nie błąd. Zachowanie zmieniło się z decyzji użytkownika — popraw oczekiwanie, dopisz
  sprawdzenie nowego zachowania i napisz o tym w opisie zmiany.

## 4. Przed oddaniem do przeglądu / scalenia

- **Najpierw test startowy** (2026-12-15, decyzje Darka): `cd testy && node start.mjs` i `STD=1 node start.mjs` — ok. 20 s na
  build. Czerwony — pełnego przebiegu nie puszczasz, najpierw poprawka. Oczekiwanych wyników (`testy/dane/start.oczekiwane.json`)
  nie zmieniasz „do zielonego”: każda zmiana z wpisem w `DECYZJE.md` albo `BLEDY.md` w tej samej zmianie.
- **Pełny przebieg obu buildów i losowe edycje:** `bash testy/pelny.sh <katalog>`, `STD=1 bash testy/pelny.sh <katalog2>`,
  `cd testy && node losowe.mjs`. Ok. 25 min na build. Wynik (liczba suit, OK, czerwone i dlaczego) wpisz w `WYMIANA_GPT_CLAUDE.md`.
  `pelny.sh` powtarza czerwone wolno: „FALSZYWY ALARM” — popraw czekanie w teście, „PRAWDZIWY BLAD” — popraw kod.
- Dokumentacja **w tej samej zmianie**: `opisy/<obszar>.md`, `SLOWNIK.md` (pola, `data-el`, suity), `BLEDY.md` (każdy naprawiony błąd
  z commitem), `DECYZJE.md` (każda decyzja użytkownika), `makiety/ZALOZENIA.md` (makieta), `AI_NOTES.md` (robocze).
- Dane od użytkownika albo z internetu (tabele, wymiary) — **zapisane w repozytorium** (opis obszaru albo osobny plik), ze źródłem
  przy każdej liczbie. Tabela tylko w rozmowie przepada.
- Napisy w aplikacji — po polsku, poprawna odmiana („przed zmywarką”, nie „przed zmywarkę”).
- Do `main` nic bez wyraźnej prośby użytkownika.

## 5. Błędy, które już się zdarzyły — sprawdź, czy ich nie powtarzasz

| Kiedy | Co się stało | Jak by to wyszło od razu |
|---|---|---|
| 2027-01-01 | A01. Zmiana etykiety przenosiła ceny, kolejność importu zmieniała zapas, kopie dziedziczyły wpisy, a zapis pomijał odhaczone uwagi projektu. | `audyt-a01-regresje` na obu wersjach i `node audyt/proby-a01.mjs`. |
| 2026-12-30 | A30. Po powrocie szafki do pokoju, odłączeniu od ciągu lub dołączeniu pliku wracało nieaktualne położenie na planie. | `audyt-a30-plan-przenosiny` w obu wersjach. Sprawdź również Cofnij, Ponów, odświeżenie i prawidłowe przypisania w wariancie (`node audyt/proby-a30.mjs`). |
| 2026-12-27 | B27. Pusty pokój dostawał szafkę po imporcie lub usunięciu innego pokoju. Wracał numer usuniętej szafki, powielała się nazwa wariantu. | `audyt-b27-pomieszczenia` na obu wersjach oraz `node audyt/proby-b27.mjs`. Sprawdź liczbę szafek, Cofnij i Ponów, numer formatki po odświeżeniu i wybór do wyceny. |
| 2026-12-27 | A27. Cena przechodziła na inny wariant, w polu nie było widać starej stawki, kasowanie jej nie usuwało. Kolejne importy powielały zapas. | `audyt-a27-ceny`, `audyt-a27-kawalki` na obu wersjach oraz `node audyt/proby-c24.mjs`. Zmień ostatnie drzwi, skasuj cenę, zmień nazwę płyty, odśwież. Dołącz dwukrotnie projekt z wcześniej połączonych plików. |
| 2026-12-24 | C24. Powtórny import mnożył zapasy, a inny materiał przejmował cenę lub kod. | `audyt-c24-import-plyt` na obu wersjach. Sprawdź dołączenie dwa razy, usunięcie, CSV i wycenę po odświeżeniu. Dodatkowo `node audyt/proby-c24.mjs`. |
| 2026-12-23 | Nowa szuflada traciła wariant prowadnic. Auto i wspólna NL wybierały długości z innego katalogu. | `audyt-dodaj-szuflade-system`, `audyt-nl-katalog-auto`, `audyt-nl-wspolna-lista`. Porównać także zamówienie i wiercenia. |
| 2026-12-23 | Wybór tego samego modelu kasował cenę i wymiary profilu. | `audyt-zakres-zachowaj-profil` z odczytem wyceny projektu. |
| 2026-12-23 | Dwa formularze własnego kawałka dla jednego dekoru z różnymi formatami. | `audyt-rozkroj-formularz-arkusz`. |
| 2026-12-15 | Kontrola Planu porównywała szafkę w L z jej własnym „ramieniem” (fałszywe „nachodzi na”) — żadna suita Planu nie miała szafki w L, każda sprawdzała swój mały przypadek | test startowy: wszystkie rodzaje szafek naraz w jednym projekcie z Planem (pkt 4) |
| 2026-12-15 | Słupek z palety + sprzęt: pozostały poziom zostaje z półkami z całej wysokości (światła 40 mm, zawiasy na półkach) — suity słupków sprawdzały sprzęt, nie Uwagi całej szafki po wstawieniu | test startowy (dokładna lista Uwag każdej szafki); `BLEDY.md` „Do naprawy” |
| 2026-12-09 (PR GPT z 9.12) | 15 suit czerwonych na `main` (napisy, przyciski, nowe pytania) — zmiany bez pełnego przebiegu | pkt 4: pełny przebieg |
| 2026-12-09 | 7 suit z portem ze środowiska GPT (5301, 5234) — w pełnym przebiegu nie trafiały w build | pkt 3: adres z `PLAN_URL` / `STD` |
| 2026-12-09 (#60) | Pętla wierceń grupowała kolumny po cofnięciu półek — kolumna bez półek gubiła prowadnice, inne dublowały szuflady | pkt 2.3: `audytwierc`, `wierc` |
| 2026-12-09 (#60, #56 cz. 2) | Zmiana zasady (półki −3 mm, cokół „Tylko ta szafka” domyślnie) bez decyzji użytkownika | pkt 1: decyzja i `DECYZJE.md` |
| 2026-12-09 (#56 cz. 2) | Makieta znała `plinth.local`, plan nie — w planie „za cokołem” z cudzego cokołu | pkt 2.3: `grep` pola we wszystkich obszarach |
| 2026-12-09 (#56 cz. 2) | „przed zmywarkę” zamiast „przed zmywarką” | pkt 4: odmiana |
| 2026-12-09 (#56 cz. 1) | Suita bez wiersza `OK` — `pelny.sh` liczy ją jako złą | pkt 3 |
| 2026-12-13 | `makieta-dopasuj-jedna`: pomiar przed narysowaniem nowego widoku — fałszywe alarmy pod obciążeniem | pkt 3: `stoi()` |
| 2026-12-14 (drzwi) | Formularz czyści szerokość przy zmianie na otwór drzwiowy — `plan-pomieszczenia` czerwona; suita obszaru nie puszczona | pkt 2.2: wszystkie suity planu |
| 2026-12-14 (drzwi) | W `plan-drzwi-skrzydlo` / `-sasiednia` wyłączone opaski, choć przechodziły bez tego — testy sprawdzały mniej | pkt 3: nie osłabiać |
| 2026-12-14 (drzwi) | Tabele drzwi (przylgowe / bezprzylgowe) tylko w rozmowie, bez źródeł w repozytorium | pkt 4: dane zapisane, ze źródłem |
| 2026-12-14 (drzwi) | Próg ostrzeżenia 40 mm dobrany bez pytania; `standalone.html` z innego narzędzia; nagłówek suity skrócony do 1 linii | pkt 1, 2.1, 3 |
| 2026-12-15 (48 napraw GPT, Claude) | `standalone.html` znów z innym zestawem paczek (pomocnik `Object.assign`, inna suma niż build z repozytorium) — drugi raz | pkt 2.1: skrypt z repozytorium; w `WYMIANA` podaj `npm ls` paczek i SHA-256 `standalone.html` |
| 2026-12-15 (48 napraw GPT, Claude) | 36 z 48 napraw bez wpisu w `BLEDY.md`; nowe kontrole Planu bez opisu w `opisy/plan.md` §3; 3 nowe `data-el` bez wiersza w `SLOWNIK.md` | pkt 4: dokumentacja w tej samej zmianie |
| 2026-12-15 (48 napraw GPT, Claude) | Zasady dobrane samemu (minimum 220 mm na szufladę w każdej szafce, dodatkowa półka przy ≥ 60 mm, rozstaw zastępczy wkrętów) wpisane do `DECYZJE.md` jako „znaczy” decyzji, której cytat ich nie zawiera | pkt 1: nazwij „dobrał GPT / Claude” i zapytaj; w `DECYZJE.md` tylko słowa użytkownika |
| 2026-12-15 (48 napraw GPT, Claude) | Opis i `BLEDY.md` mówią „ostrzeżenie”, kod daje błąd (trójkąty na cofniętej przegrodzie) | pkt 4: opis zgodny z kodem; test sprawdza rodzaj uwagi |
| 2026-12-15 (48 napraw GPT, Claude) | Raporty robocze w katalogu głównym i nieaktualny patch (3359 linii) w commicie | `AGENTS.md`: robocze do `AI_NOTES.md` / `WYMIANA_GPT_CLAUDE.md` / `audyt/` |
| 2026-12-15 (Claude) | Claude powiedział z pamięci i z nieaktualnego `testy/README.md`, że Pages ładuje React / Tailwind z CDN — od 9aed3a4 nie ładuje | sprawdzaj w plikach (`sha256sum`, `grep`), nie w opisie; nieaktualny opis popraw od razu |
| 2026-12-15 (Claude) | Projekt „Kuchnia test 1” bez planu — 23 poprawek Planu nie dało się sprawdzić na prawdziwym projekcie | pkt 2.3: przy zmianach Planu poproś o świeży projekt z planem („Wyślij do Claude”) |
| 2026-12-15 (Claude) | Serwery testowe puszczone w tle z domyślnym limitem (30 min) zgasły w środku pełnego przebiegu — ok. 100 suit „ERR_CONNECTION_REFUSED”, przebieg do powtórki | pkt 2.1: serwery w tle z limitem dłuższym niż przebieg; przed odczytem wyniku `grep -l ERR_CONNECTION_REFUSED <katalog>/*.log` — ma być pusto |
| 2026-12-15 (Claude) | Nowy wzór „Zabudowa lodówki” sprawdzony w funkcjach i suicie na ciągu bez głębokości — dopiero test startowy pokazał, że w kuchennym ciągu głębokość ze wzoru (600 zamiast 550 / 567 jak słupek) poszerza blat ciągu do 647 i zwęża front narożnika L na sąsiedniej ścianie; do tego uwaga „wysokość nie zgadza się z ciągiem” | nowa szafka do ciągu: sprawdź ją w ciągu z głębokością, blatem i cokołem (Uwagi szafki i ciągu, blat, cokół, narożnik obok) — najszybciej test startowy (`start`) po przebudowie `start-buduj.mjs` |
| 2026-12-15 (Claude, 6 runda) | `makieta13` czytał stan słupka zaraz po kliknięciu „−50” (`poz()` bez oczekiwanego wyniku) — zapis jest odroczony, test widział stary stan (szuflada 114) i przechodził, choć aplikacja zmniejszała ją do 100; wyszło dopiero przy nowym przycisku | pkt 3: po akcji czekaj na oczekiwany stan (`poz([...])`, `czekajPoz`, `czekaj`), nie czytaj zapisu od razu |
| 2026-12-15 (Claude, 6 runda) | Przycisk „Bez szuflad pod sprzętem” wstawiał pod sprzęt drzwi ok. 64–80 mm — Darek: „drzwi się nie zmieszczą i półki też tam przecież nie będzie” | pkt 1: rozwiązanie na wymiar poniżej minimum (szuflada 100 mm) — zapytaj, zanim wstawisz inny element |
| 2026-12-16 (paczka 48, Claude) | Dłuższa etykieta „upuść: w światło 2 (300 mm) w …” zawijała pasek Makiety w trakcie przeciągania — rysunek zmieniał skalę i klocek lądował na półce; potem kontrola rozmiaru rysunku czerwieniała pod obciążeniem, bo autozapis po wczytaniu skracał napis w nagłówku („wczytano i zaktualizowano…” → „zapisano…”, 71 → 43 px) w środku przeciągania | pkt 3: przeciąganie po `ustalone()` i po autozapisie; rozmiar rysunku przed i po `dragover` |
| 2026-12-16 (paczka 48, Claude) | Zmiana MK65-08 (pytanie zamiast zmiany) bez przejrzenia innych suit, które upuszczają klocek szuflad w światło — `audyt-makieta-klocki` (GPT) dalej oczekiwał zmiany od razu i czekał stałe 1000 ms; przechodził przypadkiem, bo po autozapisie nagłówek przesuwał rysunek i upuszczenie trafiało obok | pkt 2.3: `grep` po `mak-klocek` / `dragstart` we wszystkich suitach obszaru; czekanie na warunek |
| 2026-12-16 (ulepszenie 14, Claude) | Lista notatek w PDF jako `<ol>` bez numerów — styl strony (Tailwind) zeruje `list-style`; test sprawdzał tylko tekst | zrzut strony PDF przy nowym bloku; test sprawdza `listStyleType` |
| 2026-12-17 (ulepszenie 19, Claude) | Numer formatki na rysunku PDF bez powiększenia z druku (`transform: none`, 1,1 mm w słupku 2400) i na środku frontu / boku — wchodził na wymiar frontu („596×237”), „otw. 351”, „684”, nóżki | pełny przebieg: `pdfczytelnosc`, `audyt-pdf-cztery-rzuty-a4`; numer rośnie z `--k` jak opisy, miejsce wybiera przed drukiem `rozmiescNumeryFormatek` z polami napisów liczonymi jak w druku |
| 2026-12-16 (ulepszenie 19, Claude) | Numer formatki na rysunku dopasowywany z tolerancją 1,5 mm — fronty szuflad 236 i 237 mm pasowały do obu wierszy i żaden nie dostał numeru | zrzut PDF szafki z szufladami; dopasowanie co do milimetra, test z dwoma rozmiarami frontów |
| 2026-12-20 (Claude) | 3 × `BLAD` z audytu „Kuchni test 1” odłożone 5 dni jako „znane, sprzed zmian” — jeden był prawdziwym błędem (otwór we wzmocnieniu 7 mm za otworem w blacie: stała `WORKTOP_OVERHANG` zamiast prawdziwego przodu blatu z ciągu, w trzech miejscach), dwa — fałszywym alarmem audytu | Każdy `BLAD` z audytu projektu zbadać od razu (współrzędne brył i otworów w 3D), nie tylko zapisać; przy stałej zamiast wartości z ciągu — `grep` po stałej i poprawić wszystkie miejsca, które liczą to samo |
| 2026-12-20 (Claude, płyta nad wzmocnieniem) | Uwaga z błędu stała się ostrzeżeniem — test „nie ma przycisku „Wycięcie we wzmocnieniu”” zrobił się czerwony, bo `getByRole('button', { name })` bez `exact` łapał „✓ Oznacz jako przeczytane” ostrzeżenia (`aria-label` z całym tekstem uwagi, a w nim „wycięcie we wzmocnieniu zostałby pasek”) | Przyciski przy uwagach sprawdzaj z `exact: true` albo po tekście przycisku; przy zmianie poziomu uwagi (błąd ↔ ostrzeżenie) przejrzyj testy, które liczą przyciski w jej wierszu |

Nowy błąd znaleziony w przeglądzie — dopisz wiersz (kto znalazł, jak by to wyszło od razu).

## 6. Spis: obszar → zasady → testy

Ustalone z Darkiem 2026-12-15 („Tak, dopisz (Polecane)”, `DECYZJE.md`). Zmieniasz coś w obszarze — przeczytaj opis i decyzje z wiersza
i puść jego suity **na obu buildach** (pkt 2.2), do tego test startowy (`start`) i to, co znajdzie `grep` zmienionej funkcji / `data-el`.
Spis jest punktem wyjścia, nie całą listą: suita, która sprawdza zmienione miejsce, a nie ma jej w wierszu — też ją puszczasz i dopisujesz.
Nowa suita albo nowa decyzja w obszarze — dopisz ją w wierszu **w tej samej zmianie**. Decyzje: szukaj w `DECYZJE.md` po tytule wpisu
(w nawiasie data). Co pilnuje każda suita — `SLOWNIK.md` §7.

| Obszar | Opis | Decyzje (`DECYZJE.md`) | Suity (oba buildy) | Audyty |
|---|---|---|---|---|
| Plan pomieszczenia | `opisy/plan.md` | „Plan: …” (drzwi standardowe, opaska, przejście, dane drzwi, wariant bez opasek, tabela drzwi GPT — 12-13 / 14); „Plan ↔ rysunek w obie strony (AP-13)”, „otwór a jego punkt (AP-12)”, „gniazdko pod szafką”, „pokój prostokątny” (12-13); „Plan ↔ program: sufit, długość ściany” (12-07); „Ulepszenia z propozycji GPT” (12-16; 1 i 8 — pomiar i blokady, 12-17) | wszystkie `plan-*` (`grep -lE "Plan pomieszczenia\|plan-pomieszczenia-otworz" *.mjs`, ok. 42), `pomieszczenia`, `audytgpt39-przenies-pokoj`, `audytgpt44-sufit-blenda`, `audyt-dr65-*` (22 suity, paczka 48), `audyt-a30-plan-przenosiny`, `audyt-plan-kotwica-po-usunieciu-ciagu`, `audyt-uwaga-do-szafki` (z uwagi do szafki, 12-16), `audyt-notatki-rysunek` (notatki na ścianie, 12-16), `audyt-plan-pomiar-blokada` (pomiar i blokady, 1 i 8, 12-17) | świeży projekt z planem od Darka (pkt 2.3) |
| Miarka 2D/3D | `opisy/miarka.md` | punkt, narożnik, rzeczywiste wymiary, odsunięcia bez zapisu, jednostki tylko do wyświetlania | `miarka` w obu buildach | zmień geometrię odniesienia w Planie, obróć i powiększ kamerę 3D |
| Makieta („Dodaj”, szczegółowa) | `opisy/makieta.md`, `makiety/ZALOZENIA.md` | „Makieta, szuflady w świetle (MK65-08)” — 2 wpisy; słupek ze sprzętem (3 i 4 runda, 12-15); cokół lokalny (12-09) | wszystkie `makieta*` (ok. 43), `slupek-agd-szuflady`, `kreator`, `tpl`, `audytgpt36-paleta-kornera`, `audyt-makieta-*` (13 suit, paczka 48) | — |
| Sprzęty AGD (słupek, zabudowa, lodówka, zmywarka) | `opisy/sprzety.md` | „Słupek: najwyżej 2 sprzęty” + „ostrzeżenie przy 3 i więcej”; „Słupek z piekarnikiem i mikrofalą”; „Słupek z dwoma sprzętami: domyślnie górny od blatu”; „Lodówka: nigdy w słupku” + „Zabudowa lodówki” (12-15); 6 runda: „Pod sprzętem w słupku mniej niż 100 mm”, „Lodówka wolnostojąca w słupku”, „Niska szuflada pod piekarnikiem”; „Cokół lokalny przy zmywarce / lodówce” (12-09) | `sprzety`, `makieta-agd-*`, `makieta-menu-agd-slupek`, `makieta-ekspres-rysunek`, `makieta-usun-wzmocnienie-agd`, `makieta-szuflada-zmywarka-3d`, `slupek-agd-szuflady`, `zabudowa-lodowki`, `makieta8`, `start`, `losowe-zabudowa-agd`, `rys-bok-agd`, `plan-gniazdko-lodowka`, `audytgpt40-cofnij-sprzet`, `funkcje`, `audyt-makieta-cel-agd`, `audyt-makieta-okap-wylaczenie`, `audyt-makieta-okap-poza-kadrem`, `audyt-pdf-licznik-szafki-agd`, `audyt-wyciecie-wzmocnienie-nawis` (wycięcie we wzmocnieniu przy blacie ≠ 10 mm przed drzwi, 12-20) | `audytzabudowa`, `audytprojektu` (projekt użytkownika) |
| Korpus, przegrody, wieńce, plecy | `opisy/korpus.md` | „Wiercenia, para przegród na styku (WI65-04)” — 2 wpisy (12-15) | `przegroda`, `bezwienca`, `wspolnywieniec`, `plecyprzod`, `rogplecy`, `ramplec`, `nobot`, `zgorywnetrze`, `bryla3d`, `audytgpt37-szczelina-przegrody`, `audytgpt50-wieniec-powrot`, `audyt-wiercen-wkrety-dwie-plyty` (WI65-04) | `audyt`, `audyt2d` |
| Poziomy i półki | `opisy/poziomy.md` | „Półki — cofnięcie 3 mm za frontem (#60)” (12-09) | `polki`, `polkistd`, `polkigr`, `polki-domyslne-cofniecie`, `fit`, `fitstd`, `fitall`, `fitallstd`, `podzial`, `podzialkolumny`, `pietra`, `pins2`, `pins3`, `audytgpt29-swiatlo-polki`, `audytgpt45-polki-drazki` | `audytwierc` |
| Szuflady | `opisy/szuflady.md` | MK65-08 (2 wpisy); szuflady pod sprzętem w słupku (12-15) | `szuflady`, `bokszuf`, `dxs`, `macierzszuflad` (4 części), `makieta-szuflady-paleta`, `makieta-plyta-nizsza-szuflada`, `audytgpt35-podfrez-szuflady`, `audytgpt41-nl-zero`, `audytgpt48-prowadnica-przegroda`, `audyt-makieta-szuflady-w-swietle` (MK65-08), `audyt-makieta-szuflady-*`, `audyt-pr60-prowadnice`; za drzwiami na zawiasach: `szuflady-za-drzwiami`, `szuflady-wewn-*` (11), `szuflady-mieszane-systemy`, `makieta-szuflady-za-drzwiami` | `audytszuflad`, `audytmacierz` |
| Drzwi, zawiasy, uchwyty, luzy | `opisy/drzwi.md` | `BLEDY.md` „Ustalone — nie ruszać” | `zawias`, `zawiasy`, `zawpow`, `uchwyt`, `luzy`, `wasdrzwi`, `otwier`, `makieta-kierunki-frontow`, `makieta-uchwyty-poziome`, `makieta-fronty-ponownie` | `audytwierc` |
| Klapy | `opisy/klapy.md` | — | `klapy`, `audytgpt51-klapa-polka-lokalnie` | `audytwierc` |
| Drzwi przesuwne | `opisy/przesuwne.md` | `BLEDY.md` „Ustalone — nie ruszać” (GTV NOVO S) | `audytgpt20`, `audytgpt26-tory`, `audytgpt32-grubosc-novo`, `makieta19`, `funkcje` | — |
| Ciągi, blaty, narożniki, górne | `opisy/ciagi.md`, blat — `opisy/korpus.md` | „Plan ↔ program” (12-07) | `ciag`, `ciag2`–`ciag10`, `ciagarm`, `ciagbok`, `blat*`, `narozn`, `audyt-uwaga-do-szafki` (kolizja → „→ szafka”, ◀ / ▶ w Uwagach, 12-16), `narozn2`, `narozn3`, `narjedne`, `narkat`, `korner`, `rysrog`, `odsuniecie`, `wyrownanie`, `audytgpt22-wymiary-ciagu`, `audytgpt30-krawedzie-kornera`, `audytgpt31-opisy-kornera`, `audytgpt52-nazwa-korner` | `audyt` |
| Cokół i nóżki | `opisy/cokol.md` | „Cokół lokalny przy zmywarce / lodówce (#56 cz. 2)” (12-09) | `cokol`, `cokolstd`, `nozki`, `nozkistd`, `makieta-cokol-lokalny`, `plan-cokol-lokalny`, `plan-gniazdko-cokol`, `rys-bok-cokol` | — |
| Wiercenia i okucia | `opisy/wiercenia.md` | WI65-04 (12-15) | `wierc`, `wiercstd`, `okucia3`, `hw2`, `pins2`, `pins3`, `wspornik`, `rura`, `audytgpt42-kolki-krawedz`, `audyt-wiercen-*` (4 suity, WI65-01–04) | `audytwierc`, `wierc`, `wiercstd`, `formatki` (pkt 2.3) |
| Formatki, rozkrój, słoje | `opisy/formatki.md`, `opisy/rozkroj.md` | „Ulepszenia z propozycji GPT” (12-16, 19 — numery i naklejki) | `audyt-a01-regresje`, `formatki`, `cutplan`, `arkusz`, `grain`, `sloje`, `podpisyrozkroju`, `rozkroj-odrzucona-formatka`, `plytywlasne`, `plyty-zakres` (dekor płyt w zakresie szafka / ciąg / pomieszczenie / projekt, 12-22), `zakres-wolnostojace` (wolnostojące w „Całe pomieszczenie”, 12-22), `zakres-szuflady-otwieranie` (12-22), `kolory2`, `audytgpt27-szkic-kawalka`, `audytgpt34-podpisy-rozkroju`, `audytgpt46-wypelnienie-sloje`, `audytgpt49-jeden-arkusz`, `audyt-rozkroj-hdf-zakres`, `audyt-rozkroj-arkusz-z-zapisu`, `audyt-korner-*` (3 suity, KO65), `audyt-etykiety-formatek` (numery formatek, naklejki, 12-16), `formatki-alfabetycznie` (kolejność wierszy, 12-21) | `formatki` |
| Zamówienie, wycena, PDF | `opisy/zamowienie.md` | „Ulepszenia z propozycji GPT” (12-16; 18 — zamówienia i zmiany), „Zamówienia (18): zmieniona formatka — przytnij starą”, „Plan (1): pomiar przed zamówieniem — tylko informuj” (12-17) | `audyt-a01-regresje`, `audyt-a27-ceny`, `pdf`, `pdf-bez-edytora`, `pdfczytelnosc`, `ceny`, `ceny2`, `ceny2std`, `audytwycena`, `audyt-pdf-wycena-zakres`, `wycena-*`, `zakres-wyceny`, `dupquote`, `lakier`, `karty`, `audytgpt24-nazwy-csv`, `audytgpt25-cennik-importu`, `audytgpt33-opis-obrzeza`, `audyt-pdf-*` (3 suity, PDF65), `audyt-wycena-cena-nieprawidlowa`, `audyt-notatki-rysunek` (notatki na rysunku w PDF, 12-16), `audyt-etykiety-formatek` (kolumna „Nr”, numery na rysunku, druk naklejek, 12-16), `audyt-zamowienia-zmiany` (zamówienia i zmiany od zamówienia, 12-17), `audyt-plan-pomiar-blokada` (uwaga o pomiarze w Zamówieniach i Korner, 12-17) | `audytwycena` |
| Start, zapis, wczytywanie | `opisy/start.md` | „Test startowy: mały fikcyjny projekt” (12-15); „Ulepszenia z propozycji GPT” (12-16, 19 — stały numer szafki w zapisie) | `audyt-a01-regresje`, `audyt-b27-pomieszczenia`, `audyt-a27-kawalki`, `audyt-c24-import-plyt`, `start`, `szkielet`, `savetest`, `reload`, `migr`, `zapis-uszkodzony`, `wyslij`, `stdfull`, `stdnew`, `audytgpt47-start-historia`, `audytgpt54-import-ciag-id`, `audyt-etykiety-formatek` (numer szafki w zapisie, 12-16), `audyt-zamowienia-zmiany` (zamówienia w zapisie, zły wpis pominięty, 12-17) | `audytprojektu` (projekt Darka) |
| Biurko | `opisy/ciagi.md` | — | `biurko`, `biurkostd` | — |
| Testy i proces | `KONTROLA.md`, `testy/plan-testu-startowego.md` | „Testy: pełny przebieg w dwóch sesjach naraz”, „Lista kontrolna — `KONTROLA.md`”, ten spis (12-14 / 15) | przed oddaniem: `start`, potem `pelny.sh` na obu buildach i `losowe` (pkt 4) | — |

## Regresja po audycie main (2026-12-21)

Na artefakcie i standalone: `audyt-main-miarka-depth` (głębokość pod kursorem),
`audyt-main-podklad-kadr` (szkic 6200 mm), `audyt-main-uchwyt-sztanga`
(zgodność odcinka z długością handlową) oraz `audyt-main-szuflady-nie-mieszcza`
(zachowanie dotychczasowego układu przy braku miejsca). [Raport](audyt/main-2026-12-21/README.md).

## Regresja po audycie main (2026-12-22)
Na obu buildach: `audyt-sztangi-mieszane` (rzaz i wycena zakupu),
`audyt-zakres-odcinek-drzwi-ui` (podzielone kolumny), `audyt-zakres-nl`
(NL katalogowe przy zmianie systemu). Funkcje: `audyt-sztangi-mieszane-funkcja`,
`audyt-zakres-odcinek-drzwi`. [Raport](audyt/audyt-main-2026-12-22.md).
Odbiór Claude (2026-12-23): `audyt-listwa-zawieszek-duzo` i `audyt-zakres-odcinek-drzwi-juz` (funkcje),
`audyt-szuflada-system-nl` (obie wersje: zmiana systemu jednej szuflady przy wspólnej NL kolumny).
