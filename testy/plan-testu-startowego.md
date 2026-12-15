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
| A, ściana 2 (ciąg „Ściana 2”, za rogiem) | Dolna 450, **słupek: piekarnik + mikrofala**, **słupek: ekspres**, **słupek: lodówka do zabudowy** (wzór lodówki „w słupku”, mocowanie domyślne — „ślizgowo”, `opisy/sprzety.md`) | sprzęty w słupkach, blat przy słupkach |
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

(pomiar w toku — 3 przebiegi każdej metody na obu buildach, po kolei; wyniki dopiszę tutaj)
@@POMIAR@@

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
4. Pomiar: niżej. Pełny przebieg — przy następnym oddaniu do przeglądu (`KONTROLA.md` pkt 4).
5. Dokumentacja: `testy/README.md`, `SLOWNIK.md`, `KONTROLA.md`, `AI_NOTES.md`, `BLEDY.md`, `opisy/plan.md`.

Otwarte, bez decyzji, na razie nie robimy:
- przebieg scenariusza tylko do odczytu na opublikowanym GitHub Pages po wdrożeniu;
- jedno dodatkowe, nowe ziarno `losowe` na każdy pełny przebieg, zapisane w logu.
