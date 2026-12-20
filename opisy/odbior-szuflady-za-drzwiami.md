# Odbiór: szuflady wewnętrzne za drzwiami na zawiasach

Kandydat do niezależnego odbioru. Bez scalenia i publikacji. Punkt 5 i 7 to [osobne ustalenia projektu](zaakceptowane-ulepszenia-2026-12-20.md), nie część tej zmiany.

## Co się zmieniło

- Techniczny → Struktura wnętrza → Szuflady za drzwiami: do 4 szuflad w wybranym istniejącym świetle, bez kasowania zewnętrznych drzwi ani półek. Makieta szczegółowa → Szuflady ma szybki przełącznik; pełna edycja w Technicznym.
- Prowadnica od strony zawiasu zawsze dostaje dystans z dwóch formatek 18 mm (36 mm łącznie). Przy dwojgu drzwiach liczymy strony zawiasów oddzielnie. Wysokość startowa listwy 60 mm, długość jak prowadnicy. Wysokość jest edytowalna. Zmienia się rzeczywista szerokość skrzynki i jej frontu, nie szerokość zewnętrznych drzwi.
- Wiercenia po stronie dystansu przypisane są do listwy. Zawias omija przewidywane pasmo listew; przy braku miejsca pojawia się osobny błąd montażu. Oddzielnie liczone jest, czy wnętrze przechodzi za otwartym skrzydłem i jego uchwytem oraz czy sąsiednia bryła ogranicza dostęp w ciągu. To geometria programu, nie certyfikat dopasowania dowolnego zawiasu. Nie zmieniano kąta drzwi pokojowych w Planie ani szuflad za drzwiami przesuwnymi.
- Kontrolki są jawnie ograniczone do zwykłych drzwi na zawiasach; nie obsługują automatycznego nakładania szuflady za klapą, za AGD, za fixem ani kolumny z rozdzielonymi frontami. Przy braku materiału 18 mm z korpusu lub półek funkcja zgłasza problem zamiast zamawiać inną grubość pod nazwą „18 mm”.

## Korekty po audycie z 20.12

- Cofnięcie liczymy od wewnętrznej powierzchni zewnętrznych drzwi. Dla wpuszczanych doliczamy grubość frontu szafki, a dla nakładanych nie. Te same pozycje obowiązują bryłę, długość prowadnicy, listwy i kontrolę wysuwu; rzut boczny nie skleja frontów o różnej głębokości.
- Wszystkie cztery pola liczbowe w tej opcji można normalnie przepisać. Zakres stosuje się po zatwierdzeniu Enterem albo opuszczeniu pola; Escape anuluje wpis.
- Nowa szuflada wewnętrzna bierze prowadnice z szafki, potem ciągu i pomieszczenia. Wybrany wariant jest zapisany, można go zmienić w Technicznym; akcja ujednolicenia rodziny prowadnic obejmuje też szuflady za drzwiami. Stare zapisy bez wariantu nadal odtwarzają V-BOX.
- W regresji: fizyczny odstęp frontów nakładanych i wpuszczanych w bryle i rzucie, klawiatura i zapis dystansu, odziedziczenie DXS-3D, ujednolicenie i odtworzenie po przeładowaniu, lewy/prawy i dwa zawiasy na przeciwnych stronach.
- Przy stałym elemencie bocznym nie ma niedziałającego przełącznika dodawania; jeśli taka opcja przetrwała w starszym zapisie, można ją wyłączyć.
- Wykryty osobno wyścig suity palety: odczyt stanu kończy się przed zamknięciem strony. Bez zmiany scenariusza ani oczekiwań.

## Wyniki i co sprawdzić w odbiorze

- Wykonano skrypty budowania z repo: `node testy/build-artifact.mjs` i `node scripts/generate-standalone.mjs`. Artefakt: 0 znaków spoza ASCII. Standalone SHA-256: `d0f76eeb000c332992056316739703a2e6936815d07c46aab053c2149ccbfff5`. Pakiety: Babel 8.1.1, esbuild 0.24.2, Tailwind 3.4.17 / Browser 4.3.5, React 18.3.1.
- Nowy test `testy/szuflady-za-drzwiami.mjs`: na obu buildach po 3 zaliczone scenariusze (lewy, prawy, dwa zawiasy na przeciwnych stronach). Faktycznie sprawdzone w Chromium: liczba i wysokość formatek, pozostawienie półki i drzwi, edycja/zapis/ponowne wczytanie, geometria dystansu w 3D, usunięcie opcji, brak błędów JS. Dodatkowe próby funkcji geometrii: szerokość użytkowa 564 → 528 mm albo 492 mm przy dwóch dystansach, odrzucenie zbyt niskiego światła, brak zmian bez włączenia opcji.
- Niezależny odbiór: uruchom test w obu formach (także `STD=1`), a następnie pełny przebieg obu buildów. Ręcznie sprawdź ekran i PDF wierceń, fizyczne odstępy w widoku boku, CSV Korner Go oraz dwa poziomy i skrajnie małe światło. Szczególnie ważne: po edycji zawiasów, ciężkich frontów lub okuć porównaj rzeczywistą przestrzeń dla wybranego modelu prowadnicy i zawiasu z podpowiedzią o kącie. Nie wykonywano pełnego przebiegu ani fizycznej próby montażu.
