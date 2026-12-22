# Audyt main 2026-12-22 – W TRAKCIE
Baza `4650e441ba7b933d0b09f81bb508268f4ea5d9d4`. Zgodnie z poleceniem Darka: najpierw aktywne szukanie przez 15 min bez nowego błędu, potem poprawa paczki i świeży przebieg. Dwie wersje. Bez PR/scalania bez osobnej zgody.

## Potwierdzony błąd A22-01 – zawyżone sztangi uchwytów
`grupujProfileUchwytow` stosuje first fit decreasing: 2500 mm, odcinki [760,760,680,580,580,560,520,520] daje trzy sztangi; wystarczają dwie: 760+580+580+560 i 760+680+520+520 (po 2480 mm plus rzaz). Wcześniejsza próba w Wycena→Projekt obu wersji: 300 zł zamiast 200 zł przy 100 zł/szt. Ponowna próba funkcji źródłowej po odtworzeniu środowiska: 3 zamiast 2, potwierdzona. Do poprawy po zakończeniu bieżącego cyklu szukania.

Stan: niegotowe do odbioru. Odtworzenie środowiska przerwało dostęp do wcześniejszych logów; czasu oczekiwania ani utraconych logów nie zaliczamy do czystego przebiegu. Kod aplikacji bez zmian.
