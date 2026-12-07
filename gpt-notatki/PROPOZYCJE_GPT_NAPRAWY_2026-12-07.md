# Propozycje GPT do przejrzenia przez Claude’a
Baza pierwszej grupy: `fdacdbdbacedfaa4ecdf7c566eabd4c795b77367`. Każdy commit z kodem, wersją standalone i testem można przejąć osobno. Bez zmian na `main` i gałęzi Claude’a.

## N354 — pusta edycja wspólnego wymiaru
- Przyczyna: pole `Num` przekazuje pusty tekst, a karta „Ciąg meblowy” zamieniała go na 1 mm i wywoływała `setRunShared` dla wszystkich szafek ciągu.
- Zmiana: tylko pola wspólnej wysokości i głębokości pomijają pusty wpis; w polu wraca dotychczasowy wymiar. Ważna liczba jak dawniej działa od razu, a szafka poza ciągiem nie zmienia się. Nie zmieniono ograniczeń liczbowych, wyjątków w ciągu ani funkcji innych pól, geometrii wierceń, CSV i PDF.
- Test `testy/audytgpt22-wymiary-ciagu.mjs`: na bazie 2 OK, 2 BLAD. W tym samym projekcie trzy szafki ciągu stawały się 1 mm; niezależna zachowywała wymiar. Przypadek kontrolny: poprawny wymiar 800 × 525 zmienia tylko trzy szafki ciągu.
- Po zmianie: 4 OK, 0 BLAD w każdej z dwóch wersji web (Chromium).
