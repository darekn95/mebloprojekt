# Plan: szybki test startowy na małym fikcyjnym projekcie

**Stan: zbudowany 2026-12-15** (`testy/start.mjs`, `testy/dane/start.json`, `testy/dane/start.oczekiwane.json`,
`testy/start-buduj.mjs`). Propozycja Darka, ocena Claude'a, decyzje Darka — `DECYZJE.md` 2026-12-15 („Test startowy: mały
fikcyjny projekt”). Krok „test startowy” jest w `KONTROLA.md` pkt 4, suita w `SLOWNIK.md` §7, uruchamianie w `testy/README.md`.
Niżej: co powstało, czym różni się od planu, pomiar czasu i porównanie ze starym sposobem.

## Po co

Jeden stały, **całkowicie fikcyjny** projekt i krótki scenariusz na obu wersjach (artefakt i standalone). Ma w 1–2 min powiedzieć,
czy import, Plan, edycja, zapis, PDF, wiercenia i formatki działają razem na projekcie podobnym do prawdziwego. Puszczany przed pełnym
przebiegiem: czerwony test startowy oznacza, że pełnego przebiegu (ok. 26 min na wersję) nie puszczamy.

Nie zastępuje:
- pełnego przebiegu przed scaleniem (`KONTROLA.md` pkt 4);
- audytu każdego projektu wysłanego przez „Wyślij do Claude” (`audytprojektu.mjs`, decyzja 2026-10-04). Ten projekt Darka zostaje
  tylko w scratchpadzie, a fikcyjny plik nie może niczego z niego kopiować: ani nazw, ani wymiarów.

## Co już jest (kawałki scenariusza, każdy na własnym małym projekcie)

Czasy z pełnego przebiegu 2026-12-15 (artefakt, 5 suit naraz).

| Krok | Suita | Czas |
|---|---|---|
| import z pliku | `audytgpt54-import-ciag-id`, `plan-cofnij-import` | 3 s, 15 s |
| zapis, przeładowanie | `savetest`, `stdfull`, `stdnew` | 5–12 s |
| Plan ↔ rysunek | `plan-polaczenie-rysunek` | 18 s |
| PDF, nazwa pliku | `pdf`, `pname` | 6 s, 10 s |
| CSV | `audytgpt24-nazwy-csv` | 4 s |
| wiercenia, formatki | `wierc`, `wiercstd`, `audytwierc`, `formatki` | 7–100 s |
| „Wyślij do Claude” tylko w artefakcie | `wyslij` | krótki |
| kontrole całego projektu | `audytprojektu` | ok. 75 s / 20 szafek, poza pełnym przebiegiem |

Z tych suit bierzemy sposób działania (import przez `setInputFiles`, zapis do pliku, PDF), żeby nie pisać tego od nowa.

## Plik projektu — `testy/dane/start.json`

- Fikcyjne nazwy (np. „Mieszkanie testowe”, „Kuchnia A”), bez danych osobowych — może być w publicznym repozytorium.
- Zbudowany **w aplikacji** z wzorów i zapisany przez „Zapisz do pliku” (standalone), nie pisany ręcznie. Wtedy ma bieżącą wersję
  zapisu i prawidłowy kształt danych. Migracje starych zapisów sprawdzają osobne suity.
- Wymiary: domyślne z wzorów aplikacji. Nie dobieramy własnych liczb do okuć ani sprzętu.

Skład (zbudowany 2026-12-15; 12 pozycji, 11 szafek ze sprzętem w ciągu):

| Pomieszczenie | Co jest | Co sprawdza |
|---|---|---|
| A „Kuchnia A” — Plan zapisany | prostokąt 4000 × 3600, sufit 2600; ściana 3: **drzwi** przylgowe „80” (otwór 880 × 2070 od 1600, skrzydło 845, zawiasy lewe, do pokoju, obrys 950) i **lokalne obniżenie sufitu** (od 2700, szer. 1000, sufit 2300 od podłogi, 600 w głąb); ściana 4: okno 1000 × 1200 od 1500, 900 nad podłogą | Plan, kontrole Planu, drzwi i obniżenie po zapisie i ponownym wczytaniu (dodane na prośbę Darka) |
| A, ściana 1 (ciąg „Ściana 1”) | Dolna 800, **zmywarka do zabudowy**, Szuflady 600, **Narożnik L** (900 + ramię 650 na ścianie 2); nóżki i **cokół** ciągu; blat; nad nimi **ciąg górny**: Górna 1, Górna 2 | cokół, nóżki, zmywarka, narożnik L, górne szafki |
| A, ściana 2 (ciąg „Ściana 2”, za rogiem) | Dolna 450, **słupek: piekarnik + mikrofala**, **słupek: ekspres**, **zabudowa lodówki** (lodówka „Do zabudowy” z palety — osobna zabudowa, nie słupek; mocowanie frontu domyślne — „ślizgowo”, `opisy/sprzety.md`; do 2026-12-15 — „słupek: lodówka do zabudowy”) | sprzęty w słupkach, zabudowa lodówki, blat przy słupkach |
| B „Łazienka B” | „Dolna bez nóżek” — **bez nóżek i bez cokołu** | wariant bez nóżek i cokołu, pomieszczenie bez Planu z ciągiem |
| C „Pokój C” | Komoda (wolnostojąca) | pomieszczenie bez Planu i bez ciągu |

Słupki stoją za „Dolną 450”, nie na początku ciągu: ciąg zaczęty od słupka dostaje wysokość 2000 i każdy następny wzór
z palety brał tę wysokość, a ciąg z samych słupków stawiał blat na wysokości słupków (kolizje ze sprzętem). Wszystkie wymiary
domyślne z palety Makiety, sprzęty domyślne z palety AGD; nic nie dobrane ręcznie poza Planem (drzwi, obniżenie, okno).

## Oczekiwane wyniki — `testy/dane/start.oczekiwane.json`

Zapisane **osobno** od suity. **Każda zmiana tego pliku ma uzasadnienie we wpisie w `DECYZJE.md` albo `BLEDY.md` w tej samej
zmianie** (decyzja Darka 2026-12-15). Bez wpisu nie poprawiamy oczekiwań „do zielonego” (`KONTROLA.md` pkt 3: nie osłabiać testów).
W opisie zmiany: która liczba, z jakiej na jaką i dlaczego.

Co jest zapisane (pierwszy zapis 2026-12-15 z przebiegu na obu buildach — identycznego — przejrzany ręcznie):
- liczba pomieszczeń, ciągów i pozycji (3 / 4 / 12);
- Uwagi: **dokładna lista błędów i ostrzeżeń każdej szafki**. Plan zakładał 0 błędów — wyszło inaczej: słupki ze sprzętem
  z palety mają błędy zawiasów i świateł (`BLEDY.md` „Do naprawy”, 2026-12-15; pole `znane` w pliku oczekiwań). Zostają
  w oczekiwanych jako znane; po naprawie aplikacji zmieniają się razem z wpisem w BLEDY. Ostrzeżenia: Narożnik L (zawias
  przesunięty przez wzmocnienie), Słupek ekspres (4 zawiasy przesunięte przez półki), Słupek piekarnik + mikrofala (7 świateł
  40–41 mm). Obniżenie sufitu stoi nad drzwiami, nie nad szafkami — nie daje uwagi (zamiast „celowego ostrzeżenia” z planu
  test ma prawdziwe ostrzeżenia powyżej);
- kontrole Planu: **pusta lista** (po poprawce fałszywego „Narożnik L nachodzi na Narożnik L — ramię”, `BLEDY.md` 2026-12-15);
- Plan: ściany 4000 / 3600 / 4000 / 3600; ciągi na ścianach: długość ściany w Planie (`sync`) = `wallW` ciągu (4000, 3600);
  drzwi, obniżenie i okno — ściana, położenie, wymiary, skrzydło, obrys;
- PDF: wiercenia, formatki i okucia **każdej** szafki (wiersz po wierszu), zestawienia pomieszczeń (liczba formatek, okucia),
  rozkrój (płyty, arkusze);
- CSV Kornera (karta całego projektu): liczba wierszy i suma kontrolna posortowanych wierszy;
- edycja: formatki „Dolnej 800” po +100 mm (dno, półka, wzmocnienia, HDF +100; dwoje drzwi po +50; boki bez zmian), ciąg
  2900 → 3000.

**Zmiany oczekiwanych** (lista w polu `zmiany` pliku oczekiwań):
- 2026-12-15 — „Słupek piekarnik + mikrofala” i „Słupek ekspres” zbudowane z palety na nowo po decyzji Darka (pod sprzętem
  2 szuflady, nad nim 1 drzwi i 1 półka); w `start.json` podmienione **tylko te dwie szafki** (identyfikatory Planu bez zmian).
  Ich Uwagi: 4 błędy + 7 ostrzeżeń → brak, 4 ostrzeżenia → brak; formatki, okucia, wiercenia tych słupków, zestawienia
  pomieszczeń, rozkrój (płyta Dąb sonoma 8 → 7 arkuszy), CSV (67 → 69 wierszy, nowa suma). Znane zostają: „Słupek lodówka”
  (lodówka ma iść do osobnej zabudowy) i ostrzeżenie Narożnika L. Uzasadnienie: `DECYZJE.md` 2026-12-15, `BLEDY.md` „Naprawione”.
  Test: 72 sprawdzenia (2 mniej — dwa słupki bez Uwag nie mają już osobnej listy).
- 2026-12-15 — „Słupek lodówka” zastąpiony „Zabudową lodówki” z palety, „Słupek piekarnik + mikrofala” zbudowany na nowo (mikrofala
  od blatu, piekarnik pod nią, pod nim 1 niska szuflada — decyzja Darka „c z 1 szuflada”); w `start.json` podmienione tylko te dwie
  pozycje (`start-buduj.mjs`: `agd('lodowkaM','zabudowa')`). Uwagi „Słupek lodówka” (8 błędów) → zabudowa bez uwag; formatki, okucia,
  wiercenia tych dwóch szafek, zestawienie pomieszczenia A (formatki 66 → 68), CSV (69 → 71 wierszy, nowa suma); plan, rozkrój,
  edycja i reszta szafek bez zmian. Znane zostaje tylko ostrzeżenie Narożnika L. Uzasadnienie: `DECYZJE.md` 2026-12-15 (4 runda,
  „Słupek z dwoma sprzętami”), `BLEDY.md` „Naprawione”. Test: 71 sprawdzeń.

Nie ma (plan zakładał): najmniejszego pisma w PDF ≥ 2,6 mm (`DRUK_PISMO_MM` skaluje opisy rysunków SVG — do zmierzenia trzeba
by liczyć skalę każdego rysunku; brak też w starych suitach, por. przegląd GPT PDF65-02).

## Scenariusz — suita `testy/start.mjs` (obie wersje: zwykle i `STD=1`)

1. **Import** pliku przez „Wczytaj z pliku”. Bez błędów strony i konsoli, liczby i Uwagi zgodne z oczekiwanymi.
2. **Plan ↔ rysunek główny i widoki.** Dla każdego ciągu na ścianie Planu zgadzają się wymiary z rysunkiem i widokiem ściany.
   Lista kontroli Planu jest dokładnie taka jak oczekiwana.
3. **Jedna typowa edycja.** Szafka w ciągu przy ścianie Planu: szerokość +100 mm. Oczekiwane skutki:
   - ciąg i Plan idą za szafką;
   - odpowiednie formatki rosną dokładnie o 100 mm;
   - wiercenia zmieniają się tylko w tej szafce;
   - Uwagi bez nowych błędów.
4. **Zapis i ponowne otwarcie.**
   - Przeładowanie strony: projekt identyczny, poza znacznikami czasu.
   - Zapis do pliku i ponowne wczytanie: projekt identyczny. W standalone przez pobranie pliku, w artefakcie przez tekst
     do skopiowania (AGENTS.md: bez zdolności `downloads`).
5. **PDF**: powstaje bez błędu, wynik zgodny z oczekiwanym.
6. **Wiercenia, formatki, CSV**: zgodne z oczekiwanymi.
7. **Wersje**: na obu te same liczby. „Wyślij do Claude” jest tylko w artefakcie: w buildzie testowym nie ma go wcale, jak w `wyslij.mjs`.

Tak zrobione (74 punkty OK na każdym buildzie). Różnice względem planu: Uwagi czytane dla każdej szafki po przeładowaniu
strony z aktywną szafką (jak w `audytprojektu`); PDF przechwycony przez podmianę `window.print` — jeden raport całego projektu
daje wiercenia, formatki i okucia wszystkich szafek naraz; zapis do pliku w obu buildach przez pobranie (build testowy artefaktu
pobiera plik jak strona; „tekst do skopiowania” działa tylko w prawdziwym artefakcie na claude.ai — tego test nie sprawdza).
Test negatywny 2026-12-15: zmienione oczekiwania (drzwi +1 mm, obniżenie +1 mm, jeden błąd mniej, jeden wiersz wierceń) —
10 punktów BLAD, każdy we właściwym miejscu.

Do tego `PROJEKT=testy/dane/start.json node testy/audytprojektu.mjs`: nachodzenie brył, formatki ↔ bryła, wysuw szuflad. Tych
kontroli nie piszemy drugi raz.

## Pomiar czasu i porównanie ze starym sposobem

Prośba Darka (2026-12-15): ten sam commit i środowisko, próby nie naraz, po trzy przebiegi każdej metody, mediana, różnica
w sekundach i procentach, z przygotowaniem i powtórkami, różnice w pokryciu; krótkiego testu nie porównywać z pełnym audytem
jak z równoważnym.

**Warunki.** 2026-12-15, kod z commitu `f7be27a` (później tylko dokumentacja), ta sama maszyna (4 rdzenie, 16 GB), oba buildy
z tego samego `szafki.jsx`. Wszystko po kolei: jeden proces naraz, bez innych testów w tle. 3 rundy, w każdej obie wersje;
kolejność metod zmieniana co rundę (start → stare → audyt, stare → audyt → start, audyt → start → stare). Czerwona suita miała
dostać powtórkę wolną (`PW_WOLNO=1`), wliczoną w czas — nie była potrzebna: 0 powtórek, 0 `BLAD` poza znanymi błędami audytu.
Surowe dane i skrypt pomiaru — w scratchpadzie sesji (nie w repozytorium).

**Przygotowanie** (wspólne dla obu metod, raz na przebieg): build artefaktu 3,6 s, build standalone 5,0 s, start serwera 0,1 s
— razem **8,6 s**.

**Stary sposób** = istniejące suity tych samych rodzajów kontroli (tabela „Co już jest”), każda na swoim małym projekcie, po 11 na
wersję: artefakt — `audytgpt54-import-ciag-id`, `plan-cofnij-import`, `savetest`, `plan-polaczenie-rysunek`, `pdf`, `pname`,
`audytgpt24-nazwy-csv`, `wierc`, `audytwierc`, `formatki`, `wyslij`; standalone — zamiast `pdf`, `pname`, `wierc` (są tylko dla
artefaktu): `stdfull`, `stdnew`, `wiercstd`.

| Wersja | Test startowy (3 przebiegi) | Stary sposób (3 przebiegi) | Różnica | Z przygotowaniem (+8,6 s) |
|---|---|---|---|---|
| artefakt | **20,8 s** (21,3 / 20,8 / 20,6), 74 OK | **216,0 s** (216,0 / 211,7 / 216,4), 382 OK | −195,2 s (−90 %) | 29,4 s wobec 224,6 s: −195,2 s (−87 %) |
| standalone | **20,3 s** (20,3 / 20,2 / 20,6), 74 OK | **217,9 s** (217,8 / 217,9 / 219,4), 411 OK | −197,6 s (−91 %) | 28,9 s wobec 226,5 s: −197,6 s (−87 %) |
| obie wersje | 41,1 s | 433,9 s | −392,8 s (−91 %) | 49,7 s wobec 442,5 s: −392,8 s (−89 %) |

Rozrzut małych: test startowy ±0,5 s, stare suity ±2,5 s. Mediany pojedynczych suit (artefakt / standalone): `formatki` 94 / 92 s,
`audytwierc` 52 / 50 s, `plan-polaczenie-rysunek` 15 / 15 s, `plan-cofnij-import` 13 / 13 s, `stdnew` 12 s, `stdfull` 11 s,
`wyslij` 9 / 9 s, `pname` 9 s, `wierc` / `wiercstd` 7 / 7 s, `pdf` 6 s, `savetest` 5 / 5 s, `audytgpt24-nazwy-csv` 2 / 2 s,
`audytgpt54-import-ciag-id` 2 / 2 s.

**Węziej porównywalne** — stare bez dwóch audytów poprawności (`audytwierc`, `formatki` sprawdzają wiercenia i formatki
z bryłą na 12–20 konfiguracjach; test startowy tego nie robi): artefakt 9 suit **68,8 s** (107 OK) → test startowy krótszy
o 48,0 s (−70 %); standalone 9 suit **76,8 s** (136 OK) → o 56,5 s (−74 %). Same dwa audyty: 146,3 / 141,9 s, 275 OK.

**Audyt projektu** (`PROJEKT=testy/dane/start.json node testy/audytprojektu.mjs`) — osobno, **nie równoważny** ani testowi
startowemu, ani starym suitom: artefakt **44,4 s** (46,0 / 44,4 / 44,2), standalone **43,0 s** (43,2 / 42,0 / 43,0); 40 OK
i 6 znanych `BLAD` (słupki ze sprzętem, `BLEDY.md` „Do naprawy” 2026-12-15) w każdym przebiegu. Test startowy + audyt:
65,2 / 63,3 s (z przygotowaniem 73,8 / 71,9 s).

**Kroki testu startowego** (średnia z 6 przebiegów, `CZAS` w logu): otwarcie 0,8 s, import 1,4 s, Uwagi 12 pozycji 10,4 s
(połowa czasu: przeładowanie strony przy każdej szafce), Plan 1,4 s, PDF 0,25 s, CSV 0,3 s, edycja 2,4 s, zapis i ponowne
wczytanie 3,4 s. Szacunek z planu (30–40 s bez audytu, 70–80 s z audytem) — wyszło 20–21 s i 63–65 s.

W pełnym przebiegu (`pelny.sh`) stare suity idą po 5 naraz wśród 347 — tam ich czas jest inny; tu każda szła sama, jak test
startowy.

**Różnice w pokryciu** — metody nie są równoważne:

| Kontrola | Test startowy (jeden projekt, wszystko razem) | Stary sposób (osobne suity, małe projekty) |
|---|---|---|
| Import z pliku | cały projekt 3 pomieszczeń, pole po polu jak w pliku | `audytgpt54-import-ciag-id` — powiązania ciągów zapisane liczbą / tekstem / bez ciągu; `plan-cofnij-import` — Ctrl+Z po imporcie przy otwartym Planie. Przypadków brzegowych test startowy nie ma |
| Zapis, przeładowanie, plik | cały projekt bez zmian po przeładowaniu, w pliku i po ponownym wczytaniu; drzwi i obniżenie w każdym z tych miejsc | `savetest` — jedna szerokość po przeładowaniu; `stdfull` / `stdnew` — standalone: karty, przyciski, montaż półek (55 punktów wyglądu i działania, których test startowy nie ma) |
| Plan ↔ rysunek | ściany = `wallW` ciągów, kontrole Planu na prawdziwym układzie (narożnik L, słupki, górne, drzwi, obniżenie) | `plan-polaczenie-rysunek` — stare kotwice AP-13, pytania, `sync` w obie strony (31 punktów) |
| PDF | wiercenia, formatki i okucia 11 szafek wiersz po wierszu, zestawienia, rozkrój | `pdf`, `pname` — przyciski, nazwy pliku, projektu i szafki (34 punkty); tylko artefakt |
| CSV | liczba wierszy i suma kontrolna całego projektu | `audytgpt24-nazwy-csv` — nazwy plików przy długim tytule i podobnych pokojach |
| Wiercenia, formatki | **niezmienność** — to samo co zapisane w oczekiwanych | `wierc` / `wiercstd` — zawiasy, kołki, prowadnice po zmianach struktury; `audytwierc`, `formatki` — **poprawność** (wiercenia ↔ rysunek ↔ bryła, każda płyta ma formatkę) |
| Uwagi | dokładna lista każdej szafki | brak w tych suitach |
| Edycja | +100 mm: co rośnie, a co nie (inne szafki bez zmian) | w `savetest` jedna zmiana szerokości, bez porównania formatek |
| „Wyślij do Claude” | brak w buildzie testowym | `wyslij` — także zapis z atrapą magazynu |

Wniosek: test startowy to **szybka straż przed pełnym przebiegiem** — w ok. 50 s (obie wersje z przygotowaniem) mówi, czy coś
się zmieniło na projekcie podobnym do prawdziwego, wszystkie obszary razem. Nie zastępuje starych suit (zasady i przypadki brzegowe)
ani audytów (poprawność geometrii). Daje to, czego stary sposób nie ma: Uwagi każdej szafki i kontrole Planu na pełnym układzie —
dlatego znalazł 2 błędy, których nie złapało 347 suit (`BLEDY.md` 2026-12-15).

## Czego nie pokrywa (zostaje w pełnym przebiegu)

- Kombinacji wymiarów, wnętrz, wartości granicznych i wąskich świateł: `losowe`, `audytszuflad`, `audytmacierz`, `macierzszuflad`.
- Gestów Makiety (przeciąganie, przyciąganie, dotyk, menu): suity `makieta*`.
- Starych zapisów i migracji: AP-13, `plan-wymiary-starszego-projektu`.
- Nietypowej geometrii Planu (skosy, pokoje nieprostokątne, instalacje, warianty skrzydeł drzwi): suity `plan-*`.
- Kornera i jego wariantów, wyceny i cennika, innych narożników niż jeden L z domyślnymi ustawieniami.
- Wydajności przy dużym projekcie, wyglądu na telefonie, dziwactw prawdziwych danych (stąd audyt każdego wysłanego projektu).
- Najmniejszego pisma w PDF i wyglądu stron PDF (tylko treść tabel).
- „Zapisz do pliku” jako tekst do skopiowania w artefakcie na claude.ai (build testowy pobiera plik).

## Testy losowe — zostają

`losowe` (203 s, 66 OK) i `losowe-zabudowa-agd` (31 s, 99 OK) zostają w pełnym przebiegu, ze stałymi ziarnami. Wynik musi
dać się powtórzyć. W teście startowym nie ma nic losowego.

## Budowa (zrobione 2026-12-15)

1. Projekt zbudowany w aplikacji (standalone) skryptem `testy/start-buduj.mjs`, zapisany „Zapisz do pliku”, potem jeden obieg
   wczytaj → zapisz (aplikacja dopisuje przy wczytaniu pola domyślne `offset`, `wallGap`; po obiegu plik jest stały). Ponowna
   budowa daje ten sam projekt — różnią się tylko losowe `id` punktów i otworów Planu.
2. Oczekiwane wyniki z pierwszego przebiegu, przejrzane ręcznie (wyżej).
3. `start.mjs` z nagłówkiem (punkty, słowa Darka, data).
4. Pomiar: wyżej. Pełny przebieg — przy następnym oddaniu do przeglądu (`KONTROLA.md` pkt 4).
5. Dokumentacja: `testy/README.md`, `SLOWNIK.md`, `KONTROLA.md`, `AI_NOTES.md`, `BLEDY.md`, `opisy/plan.md`.

Otwarte, bez decyzji, na razie nie robimy:
- przebieg scenariusza tylko do odczytu na opublikowanym GitHub Pages po wdrożeniu;
- jedno dodatkowe, nowe ziarno `losowe` na każdy pełny przebieg, zapisane w logu.
