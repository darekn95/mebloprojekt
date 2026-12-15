# Plan: szybki test startowy na małym fikcyjnym projekcie

**Stan: plan, nic nie zbudowane** (2026-12-15). Propozycja Darka, ocena Claude'a, decyzje Darka — `DECYZJE.md` 2026-12-15
(„Test startowy: mały fikcyjny projekt”). Ten plik opisuje, co zbudować. Kiedy test powstanie, opis przenosimy do nagłówka suity
i `testy/README.md`, a krok „test startowy” wpisujemy do `KONTROLA.md`.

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

Skład (ok. 10–12 szafek):

| Pomieszczenie | Co jest | Co sprawdza |
|---|---|---|
| A — z zapisanym Planem | Plan zamknięty, 4 ściany; drzwi z opaską, okno, **obniżenie sufitu** nad częścią ściany | Plan ↔ rysunek, kontrole Planu, uwaga o obniżeniu („zostaje tylko na planie … o różnicy mówią uwagi”, `opisy/plan.md`) |
| A, ściana 1 | ciąg dolny **na nóżkach z cokołem**, **zmywarka do zabudowy**, ciąg górny nad nim | cokół, nóżki, zmywarka, górne szafki |
| A, róg ściany 1 i 2 | **jeden narożnik L** w ciągu dolnym (ustawienia domyślne narożnika) | narożnik: kto wjeżdża w róg, luz, blat w rogu |
| A, ściana 2 | **słupek 1: piekarnik + mikrofala**, **słupek 2: ekspres**, **lodówka do zabudowy z frontem na prowadnicy** (mocowanie „ślizgowo”, domyślne — `opisy/sprzety.md` „Lodówka”) | sprzęty w słupkach, zawiasy i prowadnica lodówki, wysokość słupków przy suficie |
| B — z Planem albo bez | ciąg z szafką **bez nóżek i bez cokołu** | wariant bez nóżek i cokołu |
| C — bez Planu | jedna szafka | pomieszczenie bez planu, jak w prawdziwych zapisach |

## Oczekiwane wyniki — `testy/dane/start.oczekiwane.json`

Zapisane **osobno** od suity. **Każda zmiana tego pliku ma uzasadnienie we wpisie w `DECYZJE.md` albo `BLEDY.md` w tej samej
zmianie** (decyzja Darka 2026-12-15). Bez wpisu nie poprawiamy oczekiwań „do zielonego” (`KONTROLA.md` pkt 3: nie osłabiać testów).
W opisie zmiany: która liczba, z jakiej na jaką i dlaczego.

Co jest zapisane:
- liczba pomieszczeń, ciągów i szafek;
- Uwagi: 0 błędów (×) i dokładna lista ostrzeżeń. Jedno ostrzeżenie **celowe**: obniżenie sufitu na części ściany. Dowodzi, że
  kontrola działa, a nie że zawsze jest zielono;
- lista kontroli Planu (czerwone, żółte, informacje);
- dla każdego ciągu na ścianie planu: długość ściany, przesunięcie, wysokość sufitu, liczba szafek na widoku ściany;
- PDF: liczba stron, karta każdej szafki, najmniejsze pismo ≥ 2,6 mm (`DRUK_PISMO_MM`);
- wiercenia: liczby otworów każdego rodzaju (kołki, konfirmaty, prowadnice, zawiasy) na szafkę;
- formatki i CSV: liczba wierszy, suma m², metry obrzeża, suma kontrolna posortowanego CSV; formatki ↔ bryła — 0 rozbieżności;
- wynik po edycji (niżej): co ma się zmienić, a co nie.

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

Do tego `PROJEKT=testy/dane/start.json node testy/audytprojektu.mjs`: nachodzenie brył, formatki ↔ bryła, wysuw szuflad. Tych
kontroli nie piszemy drugi raz.

## Pomiar czasu

- Suita wypisuje czas każdego kroku: `CZAS import … ms` i tak dalej.
- Pomiar: 3 przebiegi każdej wersji osobno, na wolnej maszynie. Liczy się mediana kroków i całość od startu do końca. Potem obie
  wersje naraz w dwóch sesjach (`DECYZJE.md` 2026-12-15, „pełny przebieg w dwóch sesjach”).
- Szacunek, do sprawdzenia pomiarem: ok. 30–40 s na wersję bez audytu, ok. 70–80 s z `audytprojektu`.

## Czego nie pokrywa (zostaje w pełnym przebiegu)

- Kombinacji wymiarów, wnętrz, wartości granicznych i wąskich świateł: `losowe`, `audytszuflad`, `audytmacierz`, `macierzszuflad`.
- Gestów Makiety (przeciąganie, przyciąganie, dotyk, menu): suity `makieta*`.
- Starych zapisów i migracji: AP-13, `plan-wymiary-starszego-projektu`.
- Nietypowej geometrii Planu (skosy, pokoje nieprostokątne, instalacje, warianty skrzydeł drzwi): suity `plan-*`.
- Kornera i jego wariantów, wyceny i cennika, innych narożników niż jeden L z domyślnymi ustawieniami.
- Wydajności przy dużym projekcie, wyglądu na telefonie, dziwactw prawdziwych danych (stąd audyt każdego wysłanego projektu).

## Testy losowe — zostają

`losowe` (203 s, 66 OK) i `losowe-zabudowa-agd` (31 s, 99 OK) zostają w pełnym przebiegu, ze stałymi ziarnami. Wynik musi
dać się powtórzyć. W teście startowym nie ma nic losowego.

## Kolejność budowy (gdy Darek da zielone światło)

1. Zbudować projekt w aplikacji (standalone), zapisać do `testy/dane/start.json`.
2. Zapisać oczekiwane wyniki z pierwszego przebiegu do `start.oczekiwane.json`, po ręcznym przejrzeniu każdej liczby. Wątpliwe
   liczby — pytanie do Darka, nie wpis na wyczucie.
3. Napisać `start.mjs` z nagłówkiem: punkty, słowa Darka, data (`KONTROLA.md` pkt 3).
4. Na obu wersjach zrobić 3 przebiegi do pomiaru czasu, potem pełny przebieg.
5. Dokumentacja: `testy/README.md`, `SLOWNIK.md` (suita), `KONTROLA.md` (krok „test startowy”), ten plik przenieść albo skrócić
   do odnośnika.

Otwarte, bez decyzji, na razie nie robimy:
- przebieg scenariusza tylko do odczytu na opublikowanym GitHub Pages po wdrożeniu;
- jedno dodatkowe, nowe ziarno `losowe` na każdy pełny przebieg, zapisane w logu.
