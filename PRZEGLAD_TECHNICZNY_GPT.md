# MebloProjekt — przegląd techniczny i propozycje dla Claude’a

**Zakres:** wersja web, źródło `695f13a3487572f2d15a72b14a2f92c217926974`. Wnioski poniżej to przegląd kodu, nie lista nowych usterek ani pomiarów. Błędy z reprodukcją i ich status zostają w `AUDYT_GPT.md`, pomysły na funkcje w `POMYSLY.md`.

**Wniosek:** nie przepisywać aplikacji. Kod ma wspólny rdzeń geometrii i już ogranicza koszt obliczeń przez pamiętanie wyników, opóźnia rozkrój/autozapis i montuje PDF dopiero na żądanie. Najwięcej do zyskania jest w spójności formatki od bryły aż do eksportu i w odzyskiwaniu projektu po błędzie, nie w cięciu milisekund na ślepo.

## 1. Pierwsze: zabezpieczyć dane i wydania

- **Jeden walidator importu/autozapisu.** `loadProject` normalizuje część danych i usuwa nieprawidłowe relacje (warto zachować migracje, `szafki.jsx:3120–3176`), ale np. skorumpowany `active` może dać `NaN`, a komponent bezpośrednio odczytuje aktywny element (28727–28732). Odrzucać niepoprawne projekty przed zmianą stanu, resetować ofertę importu po błędzie/nowym wyborze (29441–29464) i nie nadpisywać ostatnio poprawnego zapisu po błędzie odczytu (29544–29578). Dodać status „Zapis w toku / Zapisano / Błąd”, ostatnią poprawną kopię i wersję zapisu (ochrona przed starszą kartą). Zachować istniejący adapter Artifact/localStorage (18921–18937). **Test:** udany zapis i odczyt, stary poprawny plik, błędny plik po poprawnym, F5 natychmiast po edycji i dwie karty. Nie obiecywać zapisu nawet po odcięciu zasilania.
- **Testy jako warunek publikacji.** Pages obecnie kopiuje gotowy plik (deploy-web-preview.yml:30–34), promocja sprawdza jedynie kompilację Vite i dołącza wygenerowany HTML (promote-claude-changes.yml:25–54). Zablokować wydanie po porażce krótkich testów na dokładnie publikowanym pliku oraz wyrównać wersje Node i zależności (commit lockfile, `npm ci`). Istniejące testy zachować; dodać wspólny launcher, który odpala serwer i daje niezerowy kod wyjścia przy niepowodzeniu (testy/runner.mjs:1–12,28–32,73–74 jako przykład obecnych założeń lokalnych). Na start: jeden projekt na wszystkie tryby, zapis/odczyt/undo, rysunki, produkcyjny CSV i montażowy PDF. Na kolejnych zmianach dopisywać regresje dla odtworzonych przypadków.

## 2. Następnie: jeden model formatki, osobne przeznaczenie eksportów

- Zachować `computeGeo` (3635–3643), `projectLayout` (18993–19016), `runTop` (19386–19401), `projectParts` (20404–20438). Nie mnożyć kopii obliczeń. Wspólna warstwa powinna zwracać **formatkę i jej pochodzenie**, w tym stabilne ID płyty/elementu/szafki/pomieszczenia, materiał/SKU, wymiary gotowe i cięcia, ilość, kierunek słojów, cztery krawędzie, obróbkę z układem odniesienia, możliwość produkcji i powód odrzucenia. Plan cięcia już rozróżnia własne resztki i arkusze kupne (22663–22733), więc zachować tę różnicę w modelu. Nie grupować po nazwie z UI. Dobry test na początek: ten sam dekor o różnych ID i kierunkach, ta sama formatka z dwóch szafek, ten sam prostokąt z dwoma różnie położonymi otworami.
- **Ekran, PDF i CSV mają mieć wspólną prawdę, nie identyczne kolumny.** Dziś ekran `projectCutList` (31694–31730), zestawienie PDF (23426–23451) i grupowanie planu PDF (23336–23365) składają dane osobnymi regułami; mapowanie CSV powoduje utratę ilości poszczególnych szafek przy agregacji (31793–31795). Znormalizować dane raz, a później zastosować jawne reguły grupowania i pomijania dla kanału. CSV Korner: formatki, kody i oklejanie zgodnie z kontraktem dostawcy, **bez wierceń wykonywanych u siebie**; PDF do montażu zachowuje potrzebne wymiary otworów, ich punkty odniesienia i podział na szafki. Obie projekcje testować na jednym projekcie.
- Analogicznie **jeden model wyceny**: oddzielić materiały i pracę, brak ceny i cenę 0, ceny netto/brutto; liczyć/składać w groszach z jawną zasadą zaokrąglania. Stała usługa formatowania Korner pochodzi z potwierdzonego cennika, a nie z pola do dowolnego wpisania. Stawki okleiny i oklejania to osobne pozycje. Nie zgadywać jednostek ani kwot dostawcy.

## 3. Potem: rozdzielić edycję, obliczenia i wyświetlanie

- `setProject` zmienia historię wewnątrz aktualizatora React (28772–28784); nawet przełączenie szafki korzysta z historii (28898). To zwiększa ryzyko nieoczekiwanego cofania, szczególnie że Vite uruchamia aplikację w StrictMode (src/main.jsx:1–8), a wariant standalone nie. Przejść etapami na czystą funkcję poleceń/reducer: jedna zmiana użytkownika = jedna operacja cofania, zaznaczenie i stan formularza poza historią projektu, kreatory i odwołania po stałych ID zamiast indeksów. Ctrl+Z w polu tekstowym nie powinno być jednocześnie cofnięciem projektu (globalny handler: 29313–29324). **Test:** przełączenie szafki → edycja → cofnięcie, przeniesienie grupy jako jedna operacja, potwierdzenie kreatora po usunięciu wskazanej szafki, anulowanie wpisywania.
- Wydzielać stopniowo czyste funkcje (np. walidacja/migracje, normalizacja formatek, projekcje eksportowe), nie ciąć pliku mechanicznie. Podczas pierwszej ekstrakcji dostosować generator: `preview.html:7–10,35–49` dziś usuwa import React i eksport tekstowym przekształceniem, a `scripts/generate-standalone.mjs:5–15,49–56` używa Babel/React dev/Tailwind CDN przy starcie. Stronę publiczną warto generować produkcyjnie i zachować jeden samodzielny plik, jeżeli jest potrzebny do pobrania. Porównać efekty w trybach Pages, lokalnym i Artifact przed zmianą formatu.
- **Szybkość poprawiać pod wyniki pomiarów.** `projectLayout` i `runTop` już korzystają z WeakMap; opóźnienie rozkroju nie zdejmuje jednak samego liczenia z wątku przeglądarki (31820–31839). Najpierw porównać zimny start, zmianę wymiaru, przełączenie bez zmian, przeciąganie i rozkrój/PDF w projektach o realistycznej wielkości. Optymalizacja per pomieszczenie albo Web Worker dopiero, gdy profil pokaże konkretny koszt; po zmianie porównać wyniki, aby nie przyspieszać kosztem poprawności.

## 4. Pomiary tej wersji, nie prognoza dla komputera użytkownika

Próby: lokalny Chromium i Node w środowisku testowym, ze sztucznymi projektami. Nie mierzyłem komputera użytkownika, łącza, realnego zamówienia, Safari ani telefonu. Czas silnika to wyłącznie `buildCutPlan` (5 rozgrzewek i 25 wywołań, bez PDF/React, bez celowej zwłoki). W wierszach wejściowych były boki, dna, półki, drzwi i plecy, trzy dekory i HDF. Syntetyczne projekty nie reprezentują każdej kuchni.

| Szafki | Sztuki formatek | Mediana obliczeń | P95 |
|---:|---:|---:|---:|
| 1 | 9 | 0,4 ms | 4,6 ms |
| 15 | 135 | 10,1 ms | 29,3 ms |
| 60 | 540 | 103,4 ms | 233,7 ms |
| 120 | 1080 | 216,0 ms | 395,9 ms |

Pomiary pokazują, dlaczego codzienna praca może być płynna, a przy dużym projekcie pojedyncze przeliczenie zajmuje wątek obsługujący interfejs. Ponadto kod włącza 1000 ms celowego oczekiwania do 40 szafek, 5000 ms powyżej 40. Oczekiwanie to nie zacięcie; nie przyspieszać go na ślepo. Gdy stan rozkroju nie odpowiada ostatniej zmianie, wycena i wydruk powinny jawnie rozróżniać „przeliczam” od aktualnego wyniku.

**Próba przeglądarkowa A/B:** ten sam JSX i lokalne kopie React/Tailwind, nowy kontekst Chromium na uruchomienie. Porównałem obecne kompilowanie JSX w przeglądarce z kontrolnym plikiem prekompilowanym przed otwarciem. „UI” oznacza pojawienie się pierwszej karty Korpus w DOM, nie pełny czas gotowości ani INP. Inne próby działały równolegle w tym środowisku; zakresy poniżej są orientacyjne i nie należy ich traktować jako gwarancji dla łącza albo laptopa. Żadna z ukończonych prób poniżej nie miała błędu strony; wcześniejsze obciążone próby zakończone błędem narzędzia pominięto, a nie zaliczono jako awarię aplikacji.

| Szafki | UI obecnie | Sam Babel | UI po prekompilacji | Rozkrój gotowy po pojedynczej edycji |
|---:|---:|---:|---:|---:|
| 1 | 6,13–8,43 s (2 próby) | 5,31–7,17 s | 0,23–0,34 s (2 próby) | 1,09–1,13 s |
| 60 | 7,49–7,77 s (2 próby) | ok. 6,90 s | 0,25–0,37 s (2 próby) | 5,17–5,28 s |

Wnioski są dwa: kompilacja w przeglądarce dominuje na zimnym starcie, a prekompilacja nie zmienia zadeklarowanego oczekiwania na aktualny rozkrój po edycji. Nie ma podstaw, żeby na podstawie tych danych zmieniać warstwę rysunku albo przepisywać aplikację.

**Decyzja o wydajności:** zacząć od kompilacji przed publikacją, bo usuwa przewidywalny koszt na starcie bez przebudowy interfejsu. Następnie zmierzyć osobno normalną edycję, przeciąganie i PDF na reprezentatywnych 1/15/60 szafkach. Web Worker tylko dla potwierdzonego kosztu długiego rozkroju; wykorzystywać numer wersji wejścia tak, żeby wcześniejszy wynik nie nadpisał nowszego. Nie dodawać memoizacji wszędzie ani nie zamieniać SVG bez profilu wskazującego problem.

## Kolejność wdrażania i kryterium odbioru

1. **Mały PR: walidacja i odzyskiwanie.** Zabezpieczyć import i synchronizację zapisu, poza polem nie zatwierdzać pustych wartości. Nie generować gotowego do zamówienia CSV z ujemną formatką, a w PDF wyróżnić niepoprawne instrukcje. Osobno „szkic/raport diagnostyczny” i „gotowe do zamówienia”. Pierwsze regresje: N274, N287, N354, N357 oraz krótki odświeżający test dwóch kart. Ograniczyć blokowanie do zakresu aktualnego eksportu, a nie do niepowiązanych pokojów.
2. **Mały PR: jedna ścieżka produkcyjna i bramka testowa.** Kompilacja JSX przy budowie, przypięte zależności, test tej samej wersji wyświetlanej publicznie i podglądu, które są potrzebne użytkownikowi. Nie próbować „naprawiać” dużej gałęzi bez regresji. Liczbę, zestaw i ryzyko zmiany opisać w PR.
3. **Seria małych PR: wspólny kontrakt formatek i okuć.** Najpierw testy zgodności m.in. N295, N324, N325, N335, N346. Następnie wygasić powielone agregacje. Punkty montażowe w układzie rzeczywistej płyty: identyfikator, bok, początek osi, orientacja, sprawdzenie pełnego obrysu otworu. Zachować wiercenia montażowe w PDF, nie w CSV Kornera. Na końcu wspólny model wyceny z N237 (stały cennik) i pozycjami materiał/usługa.
4. **Dalsze porządki tylko po pomiarach.** Najpierw atomowe polecenia i stabilne ID, potem podział dużego modułu zgodnie z kontraktem generowania podglądów. Wydzielać jedną granicę na PR; nie migrować prawie 36,3 tys. linii jednorazowo.

[Weryfikacja ostatniej setki](WERYFIKACJA_N271_N370_GPT.md) · [Audyt funkcjonalny](AUDYT_GPT.md).
