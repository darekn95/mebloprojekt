# Dziesięć nowych napraw MebloProjektu (20.12.2026)

Punkt wyjścia: `6820a1126fdcb06d301c88e0e21bd6efa9fb543df`. Nie wliczono pięciu wcześniejszych usterek szuflad ani pakietu 48. Dane w testach są syntetyczne. Bez zmian na `main`, bez publikacji.

| # | Co dało się odtworzyć przed zmianą | Co zmieniono | Regresja |
|---|---|---|---|
| 1 | Zwykła szafka z DXS-3D i TANDEMBOX nie pokazywała mieszanych prowadnic. | Uwagi liczą wszystkie rodziny w rzeczywistej geometrii i dają akcję ujednolicenia. | `szuflady-mieszane-systemy` |
| 2 | Pomiar między pierwszym i ostatnim punktem otwartego obrysu po domknięciu zaliczał ścianę 1–4 jako przekątną. | Ściany nie liczą się jako przekątne; w prostokącie pojawia się brak pomiaru 1–3. | `plan-spojnosc-pomiarow-i-notatek` |
| 3 | Przy zmianie położenia już zmierzonego okna potwierdzenie pokazywało identyczne wymiary po obu stronach strzałki. | Potwierdzenie pokazuje odległość od lewej krawędzi i wysokość nad podłogą, przed i po. | `plan-spojnosc-pomiarow-i-notatek` |
| 4 | Otwarcie obrysu pozwalało usunąć ścianę zamykającą razem z przypisaną notatką. | Zależność od notatki blokuje usunięcie ściany i podaje przyczynę. | `plan-spojnosc-pomiarow-i-notatek` |
| 5 | Przy zbyt niskim dystansie plan wierceń umieszczał oś mocowania w krawędzi lub poza listwą. | Uwagi wyliczają i odrzucają niedostępne mocowanie według istniejących danych prowadnicy. | `szuflady-wewn-montaz` |
| 6 | Skrzynka omijała pionowe wzmocnienie przy boku, ale listwa dystansowa wchodziła w wzmocnienie. | Kontrola uwzględnia rzeczywisty obrys listwy w trzech osiach. Niewykonalne mocowanie nie idzie do PDF. | `szuflady-wewn-montaz` |
| 7 | Zwężenie frontu razem ze zmianą kierunku słojów dawało „przytnij starą” i zostawiało front poza nowym CSV. | Front o innym kierunku słojów trafia do listy nowych formatek. | `audyt-eksport-sloje-plyta-otwory` |
| 8 | Po zamianie usuniętej własnej płyty na inną o tym samym podpisie zamówienie nadal mówiło „bez zmian”. | Nowe zapisy rozróżniają tożsamość materiału; stare zachowują porównanie dostępnego podpisu. | `audyt-eksport-sloje-plyta-otwory` |
| 9 | PDF rozkroju łączył dwa blaty z wycięciami tego samego rozmiaru, ale w innych miejscach. | Grupowanie bierze pod uwagę pozycję i rozmiar wycięcia, nie tylko rozmiar formatki. | `audyt-eksport-sloje-plyta-otwory` |
| 10 | Wolny pierwszy autozapis mógł zakończyć się po drugim i nadpisać nowszą edycję. | Zapisy projektu wykonują się kolejno; ponowne wczytanie przywraca nowszą edycję. | `zapis-opozniony` |

## Weryfikacja

- Artefakt z `node testy/build-artifact.mjs`: 0 znaków spoza ASCII. Standalone z `node scripts/generate-standalone.mjs`; SHA-256 `c64b2c243daca89b5cee5fa7b6d1063cc9dc878a87d158c707feae627e54dfbb`.
- Na obu wersjach: 18 kontroli w pięciu nowych suitach, po 71 w teście startowym, 49 w kontroli pomiaru Planu, 22 w dotychczasowym teście zamówień, 209 w audycie wierceń, 12 w kontroli planu wierceń i siedem w dotychczasowym teście szuflad za drzwiami. Bez błędów w tych przebiegach.

Wyniki odnoszą się do testów aplikacji, nie do fizycznej próby montażu. Przed ewentualnym scaleniem wykonać pełny przebieg wydaniowy.

## Poza tą paczką

Nie dołączono dwóch dalszych przypadków odtworzonych w Chromium: edycji przy trwającym pierwszym odczycie z wolnego magazynu (wczytanie zastępuje wpis) oraz Ctrl+Z w edytowanym wymiarze dystansu (skrót uruchamia historię projektu zamiast cofnąć wpis). Nie wliczają się do dziesięciu napraw powyżej.
