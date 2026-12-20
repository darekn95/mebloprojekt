# Odbiór audytu GPT — testy końcowe i pomysły dla Claude’a

Ustalenie z użytkownikiem 2026-12-14: gotowa, przetestowana wersja na gałęzi GPT; Claude sprawdza jeszcze przed ewentualnym wdrożeniem. Sam audyt nowych funkcji nie zastępuje testów gotowego programu. To plan, nie potwierdzenie wykonania testów.

## Obowiązkowo na dokładnym commicie przygotowanym dla Claude’a

1. **Dwa buildy z repozytorium:** `node testy/build-artifact.mjs`, `node scripts/generate-standalone.mjs`. Zweryfikować, że testy otwierają właściwy plik dla każdego buildu. Wskazać SHA kodu i buildów.
2. **Wszystkie suity zmienionych obszarów**, w tym wszystkie otwierające Plan, nie tylko nowe przypadki. Przy każdej poprawce zachować odtworzenie przed zmianą, wynik po zmianie i scenariusz, który nadal powinien działać.
3. **Pełna seria dla obu buildów** zgodnie z [KONTROLA.md](KONTROLA.md): `bash testy/pelny.sh <log-artefakt>`, `STD=1 bash testy/pelny.sh <log-standalone>`, a także losowe edycje (`testy/losowe.mjs`, oba adresy). Nie ukrywać czerwonych wyników, wyłączonych, przerwanych ani brakujących pakietów. Problem z czekaniem odróżnić od błędu programu i udokumentować.
4. **Plan wierceń i produkcja — osobny punkt odbioru:** audyty `audytwierc.mjs`, `wierc.mjs`, `wiercstd.mjs`, `formatki.mjs` według KONTROLA.md. Sprawdzić przypadek z #60: szuflady i różne cofnięcia półek w sąsiadujących kolumnach, w tym kolumna bez półek. Otwory dla właściwej pary prowadnic, bez braków i duplikatów. Sprawdzić zgodność rysunku wierceń i formatek oraz oddzielnie, że wycięcia do wykonania przy montażu nie trafiają do CSV Kornera. Nie zakładać, że wszystkie wiercenia są zlecane Kornerowi.
5. **Prawdziwy projekt użytkownika:** kopia „kuchnia test 1” i `PROJEKT=<plik> node testy/audytprojektu.mjs`. Zapisać i ponownie otworzyć kopię. Porównać Plan z głównym rysunkiem (obie ściany, odsadzenia, sufit, meble i przypisania) oraz wybrane PDF-y, wycenę i eksport Kornera tam, gdzie zmiana może wpłynąć na wynik. Nie umieszczać projektu użytkownika na gałęzi w ramach tego raportu.
6. Wynik w `WYMIANA_GPT_CLAUDE.md`: liczba suit i kontroli dla każdego buildu, seed losowań, wyniki audytów wierceń i projektu, dokładny commit i kroki odtworzenia. Żadnego scalenia przez GPT.

## Propozycje dodatkowych kontroli dla Claude’a

- **Jedna kuchnia, kilka wyjść.** Na tej samej kopii porównać położenie tych samych mebli i wysokości w Planie, Makiecie, Technicznym oraz 3D. Przy czystej zmianie widoku (obrót, skala, zmiana widoku) potwierdzić, że po zapisie nie zmieniają się formatki i plan wierceń.
- **Wiercenia po obu stronach wspólnej przegrody.** Przy kołkach po obu stronach porównać rysunek, PDF i rzeczywiste położenie otworów w płycie. Każdy otwór musi trafić na właściwe lico i pozostać przypisany do właściwej półki lub okucia. Otwory z przeciwnych stron mają się mijać zgodnie z zasadami danego okucia i montażu; uwzględnić średnice i głębokości, nie wymuszać lustrzanej symetrii ani jednego stałego przesunięcia. Porównać trzy konfiguracje: wiercenie tylko z jednej strony, wiercenia z obu stron przy półkach na tej samej wysokości i wiercenia przy półkach na różnych wysokościach. Sprawdzić również wariant lewy/prawy: poprawny rozstaw i brak brakujących lub zdublowanych otworów, bez porównywania współrzędnych 1:1, jeśli geometria wymaga mijanki.
- **Sekwencja od importu do eksportu.** Stary projekt → edycja ściany/drzwi i mebla → cofnięcie → zapis i ponowne otwarcie → PDF/CSV. Porównać powiązania drzwi, punktów i szafek oraz sprawdzić, czy anulowana zmiana nie trafia do produkcji.
- **Wizualna kontrola porównawcza.** Stałe kadry, rozmiary okna i poziomy powiększenia: drzwi/opaski przy brzegu, skosy i obniżenia, pierwszy arkusz PDF, wąski i szeroki widok wierceń. Sprawdzić też znaczenie zapisu, nie tylko podobieństwo pikseli.
- **Wznowienie i pomiar 12/15.** Zapisywać dla każdego pakietu commit, build, seed, wynik, wyjście procesu i czas. Wznawiać tylko zgodną migawkę; timeout nie jest zaliczeniem. Przy dużej serii porównać 12 i 15 równoległych pakietów na tej samej maszynie, osobnymi przebiegami, bez ukrywania błędów.

## Dodatkowa kontrola publikacji

Po autoryzowanym wdrożeniu sprawdzić, czy główna gałąź zawiera dokładnie przetestowaną wersję i czy wygenerowany `standalone.html` zgadza się z wersją w commicie. Potwierdzić właściwy commit w wyniku GitHub Pages, pobrać opublikowany `index.html` i porównać jego treść z oczekiwanym plikiem. Potem otworzyć opublikowaną stronę w czystej sesji i sprawdzić wczytanie kopii projektu, Plan, zapis i podgląd PDF; bez wysyłania zamówienia. Sukces workflow sam nie potwierdza działania programu. To propozycja kontroli po wdrożeniu, nie zgoda na scalenie.


[Wyniki wykonania tego planu i wyjątki](WYNIKI_ODBIORU_48.md).
