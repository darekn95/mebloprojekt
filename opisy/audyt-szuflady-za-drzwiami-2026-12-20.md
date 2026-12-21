# Dodatkowy audyt szuflad za drzwiami, 20.12.2026

Badany kod: `22e586644e84ff0e44cd73fe5c2adf5758226fe3`, artefakt i standalone. Dane syntetyczne. Ten raport nie zmienia kodu i nie jest zgodą na wdrożenie.

## Potwierdzone błędy do poprawy

1. **Front wpuszczany i szuflada zajmują tę samą przestrzeń po zamknięciu.** Szafka 600 × 1400 × 550 mm, płyta 18 mm, półka, pojedyncze lewe drzwi wpuszczane, jedna wewnętrzna szuflada, domyślne cofnięcie 3 mm. W obliczeniu geometrii po stronie 3D (`szafki.jsx` 6047 i 18682) drzwi zajmują zakres 0–18 mm od lica, a front szuflady 3–21 mm. Obie bryły zachodzą na siebie o 15 mm. Brak ostrzeżenia o kolizji w stanie zamkniętym; komunikat mówi o pełnym wysuwie od około 90°. Kontrola z identyczną szafką i drzwiami nakładanymi nie wykazuje nachodzenia. Oczekiwane: cofnięcie od wewnętrznego lica rzeczywistego frontu; jeden punkt odniesienia dla rysunku, prowadnic, listew i sprawdzania kolizji.
2. **Pole wysokości listwy zmienia cyfry podczas pisania.** Techniczny → Szuflady za drzwiami → Wysokość dystansu. Zaznacz 60, wpisz po kolei klawiszami 7 i 5. Na obu buildach pole pokazuje kolejno 35 i 300, nie 75 mm. Próba wstawienia całej wartości w jednej operacji tego nie wychwytuje. Oczekiwane: pozwolić wpisać liczbę bez natychmiastowego docinania do zakresu; zastosować zakres po zatwierdzeniu lub utracie fokusu.
3. **Szuflada wewnętrzna zawsze dostaje V-BOX, nawet przy ustalonym DXS-3D.** W tej samej szafce zostaw jedną zwykłą szufladę DXS-3D i w drugim poziomie dodaj szufladę za drzwiami. Na obu buildach lista okuć pokazuje V-BOX i DXS-3D, a komunikat proponuje ujednolicenie. Kliknięcie „Wszystkie szuflady szafki na DXS-3D” nie przełącza szuflady wewnętrznej. Oczekiwane: dziedziczenie istniejącego systemu zgodnie z kontekstem i objęcie szuflad wewnętrznych zmianą systemu na szafce.

## Co zadziałało

- 56 sprawdzeń geometrii nowych szuflad: lewy/prawy zawias, dwoje drzwi, jedna do trzech szuflad, dolne i wyższe światło, zmiana wysokości listwy, przypadki negatywne. Osobna próba czterech szuflad: cztery zestawy po dwie formatki, poprawna liczba prowadnic i przypisane wiercenia.
- 288 porównań z bazą `025e88b` bez włączenia nowej funkcji: bez różnic w formatach, okuciach, geometrii frontów, planie wierceń i uwagach.
- Na obu buildach: start 71, formatki 66, audyt wierceń 209, dodatkowy test wierceń 12 zaliczonych sprawdzeń. W 3D wariantu nakładanego szuflada pozostała w środku przy 45° i 89°, wysunęła się przy 90°. Przy 100° i 110° jej wysuw się nie zwiększył.
- PDF i podgląd eksportu Korner Go na obu buildach: dwie szuflady, dwie pozycje po dwie formatki 60 × 500 mm, a w PDF również wiercenia przypisane do listew. Bez usterek JS w tych scenariuszach.
- Stary test palety ma niezależny wyścig: w `testy/makieta-szuflady-paleta.mjs:52` zwraca obietnicę z `levelsNow(p)` bez `await`, a blok `finally` zamyka kartę. W roboczej kopii testu po dodaniu `await` na obu buildach przeszło sześć sprawdzeń. Nie zmieniano tego testu w repo.

Przed scaleniem: naprawić trzy punkty i dodać ich regresje; po poprawce powtórzyć testy. Do tego czasu nie traktować zestawienia szuflad wewnętrznych jako gotowego zamówienia bez sprawdzenia konkretnego projektu.
