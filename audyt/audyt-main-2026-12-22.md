# Audyt main 2026-12-22 – W TRAKCIE
Baza `4650e441ba7b933d0b09f81bb508268f4ea5d9d4`. Zgodnie z poleceniem Darka: najpierw aktywne szukanie przez 15 min bez nowego błędu, potem poprawa paczki i świeży przebieg. Dwie wersje. Bez PR/scalania bez osobnej zgody.

## Potwierdzony błąd A22-01 – zawyżone sztangi uchwytów
`grupujProfileUchwytow` stosuje first fit decreasing: 2500 mm, odcinki [760,760,680,580,580,560,520,520] daje trzy sztangi; wystarczają dwie: 760+580+580+560 i 760+680+520+520 (po 2480 mm plus rzaz). Wcześniejsza próba w Wycena→Projekt obu wersji: 300 zł zamiast 200 zł przy 100 zł/szt. Ponowna próba funkcji źródłowej po odtworzeniu środowiska: 3 zamiast 2, potwierdzona. Do poprawy po zakończeniu bieżącego cyklu szukania.

Stan: niegotowe do odbioru. Odtworzenie środowiska przerwało dostęp do wcześniejszych logów; czasu oczekiwania ani utraconych logów nie zaliczamy do czystego przebiegu. Kod aplikacji bez zmian.

## Potwierdzony błąd A22-02 – TIP-ON pomija drzwi poziomu kolumny
Obie wersje, techniczny: źródło ze zwykłymi drzwiami, cel w tym samym ciągu z kolumną `doors:0`, `shelfTargets:[null,null], podzial:[0], segmenty:[{doors:1,hinge:'left'},{doors:0}]`. Zmień źródło na TIP-ON, zastosuj cały ciąg. Wynik 'Zmieniono: 0, pominięto: 1 · bez drzwi: 1', drzwi nadal z uchwytem. `computeGeo` potwierdza istniejące drzwi `d0-0s0-0`, `przeniesOtwieranie` pomija segment bez własnego `handles`. Należy iterować rzeczywiste aktywne odcinki, uwzględniając dziedziczone pola, zachować szuflady/blendy/AGD/otwarte odcinki. Potwierdzone 18:54:36 PL. Od tego momentu licz 15 min aktywnych prób.

## Potwierdzony błąd A22-03 – niezgodna długość prowadnicy po zmianie systemu w zakresie
Obie wersje techniczne, dwie szafki w ciągu, po dwie V-BOX; druga ma wspólną NL=270, bez ręcznego NL w szufladach. Zmień pierwszą na DXS-3D, zastosuj cały ciąg. Wynik 'Zmieniono: 2, pominięto: 0', cel nadal `nl:270`, choć oba drawers `system:'dxs'`; NL 270 nie występuje w DXS. `computeGeo` przejmuje rawCol.nl i zgłasza nieistniejącą prowadnicę. `naSystemSzuflad` już zeruje niezgodną NL, nowe `przeniesSystemSzuflad` nie. Zachować prawidłowe NL, a niezgodne przełączyć na auto według docelowego systemu/wersji, także w segmentach. Potwierdzone 19:00 PL; reset licznika.

## Przebieg do 19:10 PL
29 par suit (artefakt + standalone) zakończonych zielono, 773559 ms rzeczywistego czasu prób. Po ostatnim potwierdzonym A22-03 od zakończenia start 19:00:58 do zakończenia otwier 19:05:57: 299146 ms bez nowej usterki. `losowe` przerwane limitem 240 s (33/38 OK, timeout kliknięcia 3D/otwarte); nie zaliczamy do czystego czasu, ponowić ograniczone ziarno w wolniejszym trybie. Pozostałe 600854 ms aktywnego szukania po A22-03 przed poprawkami. Używać kolejnych starszych suit; nie liczyć bezczynności.

## Próg pierwszego cyklu spełniony 19:20:26 PL
Po A22-03: 299146 ms (discovery) + 621405 ms (older) = **920551 ms (15 min 20 s)** aktywnych zakończonych zielonych prób na obu buildach. 53 pary zielonych suit łącznie (29+24); losowe przerwane, nie liczone. Przechodzimy do napraw A22-01, A22-02, A22-03 i świeżego przebiegu minimum 15 minut. Main nietknięty.

## Naprawy po cyklu 1 – 19:25 PL
Commit `28b80b0853a1843b1babfbde10711079bd294eb2`: wszystkie trzy poprawki i pięć nowych suit. Zbudowane oba buildy, standalone SHA256 `fb1341503bbba4dc5133eb9421572aca6244f924d3043070d221cda09fe4c6d6`. Reprodukcje wszystkie zielone: obie wersje Wycena 2 szt./200 PLN, TIP-ON w podzielonej kolumnie, prawidłowe NL po zmianie systemu. Testy celowane i świeży przebieg nadal w toku, potem pełna regresja. W razie utraty środowiska klonuj gałąź `gpt/audyt-main-2026-12-22` (nie main), przygotuj Chromium i oba buildy, kontynuuj od drugiego cyklu. Nie powtarzaj pierwszego cyklu, już udokumentowany. Main bez zmian.

## Drugi cykl po naprawach zakończony 19:41:12 PL
Na tych samych buildach: 12 par suit celowanych, 229382 ms; osobny świeży przebieg **909790 ms (15 min 9 s)** bez nowej usterki, 31 par prób w tym dodatkowe losowe edycje (seed 83, 6 kroków, oba buildy). Wszystkie zielone. Pełny przebieg rozpoczęty 19:41 PL, 411 suit z podzielonymi macierzą szuflad i ziarnami losowymi 11/23/37 w każdej wersji; 4 równoległe na wersję, timeouty triage osobno. Po utracie środowiska nie wracaj już do cyklu 15 min, tylko kontynuuj pełną regresję na bieżącym commicie (o ile nie ma kolejnego potwierdzonego błędu). Main nietknięty.
