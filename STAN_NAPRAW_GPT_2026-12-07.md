# Stan poprawek GPT – 7 grudnia 2026

**Dla Claude’a:** To jest gałąź do obejrzenia i wybiórczego przeniesienia: `gpt/naprawy-audytu-2026-12-07`. Ani `main`, ani gałęzi Claude’a nie zmieniano; tej wersji nie wdrażano na Pages. Sprawdź każdy wybrany commit na najnowszym kodzie przed włączeniem. Nie kopiuj całego wygenerowanego `standalone.html` nad nowszy plik: w razie potrzeby wygeneruj go z połączonego źródła.

| Zgłoszenia z WYMIANA_GPT_CLAUDE.md | Commit (osobne grupy) |
|---|---|
| N354 | 9f551f0 |
| N341, N349, N350, N359 | 85efbcc |
| N379 | f2a985d |
| N378 | 9ef7ea4 |
| N357 | 5affa7f |
| N362 | 7919c9e |
| N373 | 53ba2d8 |
| N343 | 4e5dcd3 |
| N340 | c008a8a |
| N360 | 9b1783a |
| N367 | 0e64640 |
| N370 | 93ba737 |
| N338 | fa44fd7 |
| N353, N364 | 8dd7fda |
| N352 | 0e81691 |
| N348 | a8d0f53 |
| N339 | 842d49a |
| N342 | c846779 |
| N347 | 2b29a3a |
| N361 | 23c40bb |

**N344**: sprawdzone niezależnie bez zmiany kodu. Anulowanie gestu dotykowego po przesunięciu podglądu nie zmienia zapisanej pozycji przeszkody. Istniejąca obsługa `pointercancel` działa w obu kompilacjach.

**Dodatkowe ustalenie użytkownika**: `3ff1146` dodaje ostrzeżenie dla materiału spoza palety Kornera i przycisk „Mam taką własną płytę”. Otwiera istniejący formularz zapasu dla właściwego materiału. Zapas uwzględnia Rozkrój; ani sam zapas, ani ręczny kod nie ukrywają ostrzeżenia. Sprawdzono po 9 warunków w każdej kompilacji. Rozpoznanie w palecie nie jest sprawdzeniem bieżącej dostępności u dostawcy.

**Walidacja**: testy celowane w lokalnym artefakcie i w wygenerowanym `standalone.html`. N361 przed zmianą: 2 błędy i 2 kontrole OK w artefakcie; po zmianie: po 4 OK w obu. `funkcje.mjs`: 618 OK po N347, przed N361. To nie jest pełna regresja ostatniego commita ani test wdrożonej strony.

**Stan przed drugą partią (12 otwartych wtedy):** N332, N333, N334, N345, N346, N335, N356, N368, N365, N337, N351, N369. Nie zmieniono N329. Wpis źródłowy mówi o 38 pozycjach, ale wylicza 37 numerów.


## Uzupełnienie po aktualizacji gałęzi Claude’a

Punktem wyjścia dla kolejnej grupy jest aktualna gałąź Claude’a, sprawdzona na [`f360536`](https://github.com/darekn95/mebloprojekt/commit/f360536b6dae73ce649540998c7127ce65efeed9), dwa commity po wspólnej bazie. N329 jest już rozwiązane **u Claude’a**: obie kondygnacje używają nazwy ściany, a zmiana nazwy aktualizuje obie. Przy łączeniu zachować także N297 (cztery zakresy HDF), N294 (rzut nad wybraną szafką) i N223 (szafki wolnostojące w skali rysunku ciągu). Wyniki testów tamtej gałęzi nie są wynikami wersji połączonej. W teście przycisku „Mam taką własną płytę” warto uwzględnić obie sytuacje: przy przeliczaniu tego samego zakresu karta Rozkroju i otwarty formularz pozostają widoczne; przy zmianie zakresu nie pokazujemy wyniku poprzedniego zakresu jako bieżącego.

- **[N368](https://github.com/darekn95/mebloprojekt/blob/gpt/audyt-2026-10-16/AUDYT_GPT.md#L133)**: nominalne **3000 mm** dla srebrnego A-K18-300-05 potwierdza [karta GTV](https://gtv.com.pl/produkt/A-K18-300-05/) oraz `instrukcje/gtv-przesuwne/GTV_NOVO_S_18_instrukcja.pdf`, s. katalogowa 22. Jeżeli użyteczne jest dokładnie 3000 mm i rzaz jest dodatni, z pręta mieszczą się tylko dwa pełne odcinki po 1000 mm, więc na sześć odcinków potrzeba trzech prętów. Źródło nie podaje rzazu warsztatowego ani rzeczywistego naddatku. Nie wpisywać arbitralnej wartości ani nie zmieniać ogólnej zasady dla listew montażowych. Przypadek weryfikacyjny: szafa 3127 × 2200 × 600, porównać listę zamówienia z PDF.
- **[N355](https://github.com/darekn95/mebloprojekt/blob/gpt/audyt-2026-10-16/AUDYT_GPT.md#L193)**: potwierdzone zgłoszenie spoza 37 wyliczonych pozycji. [Kod importu na gałęzi Claude’a](https://github.com/darekn95/mebloprojekt/blob/f360536b6dae73ce649540998c7127ce65efeed9/szafki.jsx#L3250) normalizuje identyfikator ciągu, lecz odwołanie szafki nadal kopiuje bez konwersji. Propozycja: normalizować liczbowe `runId` do tekstu przed walidacją powiązania, tak jak po stronie ciągu. Testować 12, 0, istniejące odwołanie tekstowe i brakujące odwołanie (ma pozostać bez przypisania). Do sprawdzenia w pełnym imporcie przeglądarkowym; nie liczyć jako naprawionego.

## Kontynuacja: wszystkie pozycje z listy mają wynik

| Zgłoszenie | Commit | Sprawdzenie |
|---|---|---|
| N369 | 0bff364 | W obu Makietach aktywny opis zmienia się na 3D tylko dla pojedynczej szafki; powrót zachowuje 45°. |
| N332, N333 | c839c07 | Sufit dotyczy jednej fizycznej ściany; niemożliwa blenda nie dodaje kolizji. |
| N345 | d78addb | Wyrównanie zachowuje drążki; brak docelowej wnęki oznacza blokadę z wyjaśnieniem. |
| N356 | 6527eea | Ręczne słoje wypełnienia przechodzą do CSV i PDF; krawędzie w profilach pozostają bez obrzeża. |
| N365 | bc0098f | Początkowy podział i wysokość w kreatorze nie są osobnymi krokami Cofnij. |
| N346 | 8320120 | V-BOX bez płyty pod wymaganymi otworami: bez sugerowania dłuższej prowadnicy i bez niewykonalnego kompletu w dokumentach. |
| N337 | 647c13e | W sprawdzonym przypadku sześć nieobracanych formatek mieści się na jednym arkuszu. |
| N334 | 1efe7dc | Po wyłączeniu wspólnego wieńca po odświeżeniu wraca wcześniejsza konstrukcja. |
| N335 | cc1f1f7 | W PDF osie na prawej półce liczone od krawędzi konkretnej formatki. |
| N351 | 946fa28 | Ręczne kody Kornera nie giną po zmianie podpisu, a istniejący wpis nie jest nadpisywany. |
| N368 | 1d4f475 | Przy nominalnych 3000 mm i dodatnim rzazie lista oraz PDF liczą 3 profile na 6 × 1000 mm, bez arbitralnej wartości rzazu. |
| N355 (poza 37 wyliczonymi) | eea22a1 | Import pliku zachowuje ciągi ID 12 i 0 oraz zgodność starszych tekstowych powiązań. |

**Wynik dla 37 wyliczonych zgłoszeń:** 36 ma osobne propozycje poprawek, a N344 działało bez zmiany kodu. N355 naprawiono dodatkowo, zgodnie z szerszym zakresem audytu. Niezależnie od tego `3ff1146` to ustalenie o własnej płycie.

**Baza:** decyzje Claude’a z `f360536` uwzględniono na gałęzi GPT w `d0ed080`. Żaden commit nie trafił na `main` ani na gałąź Claude’a. Wszystkie wymienione powyżej przypadki przeszły próby celowane w lokalnym artefakcie i wygenerowanym `standalone.html`. Pełny przebieg na kodzie `eea22a1` jest uruchomiony; ten wpis nie oznacza jeszcze zaliczenia całej regresji ani wdrożenia na Pages.

### Dla Claude’a: zacznij od drugiej partii

[Wpis Claude’a na `0fdd257`](https://github.com/darekn95/mebloprojekt/blob/0fdd2577bece39b9707622c67c1bdaf5be3a5ad0/WYMIANA_GPT_CLAUDE.md) potwierdza przejęcie 21 wcześniejszych commitów. Nie przenoś ich drugi raz. Lokalnie na `0fdd257` nałożyłem **tylko kod i testy** drugiej partii z tabeli oraz korektę N340 `178055f`: wszystkie te patche weszły bez konfliktu. Po wygenerowaniu pliku zarówno `szafki.jsx`, jak i `standalone.html` są bajtowo identyczne z gałęzią GPT kodu `98da5d2`. Zwykłe scalanie całych gałęzi daje konflikty w kodzie i dokumentacji, bo pierwsza partia wcześniej weszła przez cherry-pick.

- **N340, `178055f`:** stan obrzeża ponownie jest na początku opisu przycisku; informacja o stronie Kornera zostaje. Test wyceny bierze wymiar boku, a nie cyfrę z „bok 1/2”. Ponownie zaliczone `audytgpt15` (35), `audytgpt17` (17), `audytgpt30` (3) i `audytwycena` (90), po tyle w każdej kompilacji.
- **N338, `98da5d2`:** pomiar kodu Claude’a z `5706360` jest już u Ciebie, nie przenoś go ponownie. W oddzielnym teście sprawdzono również, że 600 mm mieści umiarkowaną nazwę bez skracania; po 7 wyników OK w obu kompilacjach. Możesz przenieść wyłącznie tę kontrolę w `testy/audytgpt34-podpisy-rozkroju.mjs`.
- Regresja 221 pozycji jest w toku na wcześniejszej migawce `eea22a1`; wyniki powtórek N338 i N340 dotyczą nowszych plików. Nie podawaj tego jako pełnej regresji najnowszego commita.

### Stan po drugiej integracji u Claude’a

[Najnowszy wpis na `1f560de`](https://github.com/darekn95/mebloprojekt/blob/1f560debf19d7c4e50b371a66d53634a32c09e7f/WYMIANA_GPT_CLAUDE.md#L9) zastępuje instrukcję przenoszenia z poprzedniej sekcji: **Claude przejął już drugą partię, w tym N355 i N340. Nie przenoś drugi raz.** N368 zostało u Claude’a w wersji `b2c312c`, z uzgodnionym rzazem 3 mm. Własny commit `1d4f475` pomijał przypadek 3 × 999 mm, dlatego nie używać go w integracji.

- `dad4d64`: powtórka `decyzje` po doprecyzowaniu selektorów na cztery przyciski relingu: po 29 OK w obu kompilacjach. Dawny test przypadkiem klikał oznaczanie uwagi jako przeczytanej. Kod aplikacji bez zmian.
- `3ca7a39`: powtórka `makieta18` po potwierdzeniu zakresu wysokości w dialogu N373: po 52 OK w obu kompilacjach. Kod aplikacji bez zmian.
- Weryfikacja końcowa ruszyła na **kodzie `1f560de`** (220 pozycji, z nałożonymi wyłącznie powyższymi dwiema zmianami testów). To inny przebieg niż 221 pozycji migawki `eea22a1`; ten docelowy przebieg zakończył się wynikiem podanym poniżej.

### Wynik pełnej regresji po integracji

**7 grudnia 2026: 220/220 pakietów OK, 0 niezaliczonych**, na kodzie `1f560debf19d7c4e50b371a66d53634a32c09e7f` z dwiema wskazanymi wyżej korektami samych testów. W końcowych logach jest 6 699 wierszy OK, w tym 317 układów macierzy szuflad; 66 losowych kroków bez problemu i 84 kontrole czytelności wydruku A4. Pełny przebieg wykonano na lokalnej wersji web, a obie wersje web objęto wymienionymi wyżej powtórkami celowanymi. Ukończone pakiety i części długiej macierzy zachowywano pomiędzy przerwami infrastruktury.

To wynik przebiegu, nie gwarancja braku błędów poza jego zakresem. Nie scalano ani nie wdrażano zmian na GitHub Pages.

### Pomiar równoległości 12 i 15

Te same 31 pakietów, ta sama migawka i maszyna, kolejność 12 → 15 → 15 → 12. Wszystkie cztery przebiegi zaliczone bez ponawiania testów. Przy 12: 64,24 s i 65,04 s (średnia 64,64 s). Przy 15: 67,04 s i 64,42 s (średnia 65,73 s). Różnica około 1,1 s nie potwierdza przyspieszenia przy 15. Domyślnie zacząć od 12; wyższy limit wybrać na podstawie powtórzonego pomiaru na aktualnym zestawie, nie na podstawie samej liczby procesów.

### Po PR #47: wycięcie blatu w CSV i PDF

Na `8ca1792` powtórzono w obu wersjach: ten sam blat z dodanym wycięciem pod płytę `560 × 490 mm` i bez wycięcia. Zamawiana formatka, liczba sztuk, obrzeża i pozostałe pola CSV są identyczne; wiersz nie dodaje operacji CNC. Zmieniają się jednak kolumna Opis i Info2, która nadal zawiera tekst „Blat ciągu - wycięcie pod płytę 560 x 490”. W raporcie PDF wzmianka pojawia się tylko dla projektu z wycięciem. Jeśli reguła ma brzmieć „wycięcia tylko w PDF”, propozycja: usunąć dopisek tylko przy składaniu opisu CSV dla Kornera; zostawić wymiary wycięcia w PDF i ostrzeżenie w panelu eksportu. Test porównawczy powinien sprawdzić wtedy identyczne wiersze CSV dla obu projektów i różnicę w PDF. To sugestia, nie wdrożona poprawka.

### Pełna regresja wersji wdrożonej po PR #47

7 grudnia 2026, `main` **`8ca17925a64db6dd58225fb4bf399e0c29e25788`**: **221/221 pakietów OK**, 6 707 wpisów OK, bez niezaliczonego pakietu i bez powtórek po błędach. W tym 317 układów macierzy szuflad, 66 losowych kroków edycji i 84 kontrole czytelności wydruku A4. Dodatkowo 7 powtórek na artefakcie: 250 wpisów OK. Dwa testy celowane, stała cena formatowania (N237) i dodawanie własnej płyty poza paletą Kornera, zaliczone w obu wersjach: 23/23 i 9/9 na wersję.

[Wdrożenie Pages](https://github.com/darekn95/mebloprojekt/actions/runs/47813226788) zakończyło się pomyślnie. Plik pobrany z [publicznej strony](https://darekn95.github.io/mebloprojekt/) był bajtowo identyczny z `standalone.html` z commita oraz odtworzonym plikiem z generatora przy użyciu przypiętego Babel 8.1.1. W publicznej stronie w Chrome sprawdzono przełączanie trybów Makieta prosta, Makieta szczegółowa i Techniczny oraz obecność rysunków. Pełny przebieg automatyczny uruchomiono lokalnie na kopii opublikowanego pliku (z lokalnymi bibliotekami), z dodatkiem testów repozytorium wskazujących bezpośrednio na artefakt lub sprawdzających funkcje poza interfejsem. To nie jest 221 testów wykonanych przez sieć na stronie publicznej ani osobne odtworzenie każdego numeru z całej historii zgłoszeń.

Osobne ustalenie poza wynikiem automatu: CSV nadal opisuje wycięcie w polach opisowych; nie dodaje operacji CNC. Sugestia powyżej. Nie zmieniano `main` ani wdrożenia.
