# Prototyp GPT: Wycena i Rozkrój (N374–N377)

Baza: `3a1d766135ec866e72da4eca81302af7c5c312c8` z gałęzi Claude’a.
To propozycja do przejrzenia lub przejęcia; nie zmienia `main`, gałęzi Claude’a ani GitHub Pages.

| Numer | Co zmieniono |
|---|---|
| N374 | `wycenaZ`: tożsamość wiersza lakierni (`rowId`) jest niezależna od wspólnego klucza ceny `lakier`. Cennik i zapis projektu bez migracji. |
| N375 | Podpis sumy i komunikat odnoszą się do tego samego aktywnego planu co wycena. Bez planu suma jest jawnie częściowa; gotowy rozkrój szafki nie pokazuje czekania na projekt. Ostrzeżenia o odrzuconych formatkach i brakujących cenach zachowane. |
| N376 | Karta Rozkrój pozostaje dostępna w trakcie liczenia, ale nie pokazuje listy zakupów, układu ani uwag z nieaktualnego planu. Klucz uwzględnia zakres, dane wejściowe i własne kawałki. |
| N377 | Zakupowy wymiar arkusza i rzeczywiste pole rozkroju pochodzą z grupy planu, a nie z globalnych wymiarów standardowego arkusza. |

Nie zmieniono geometrii, pakowania formatek, stawek, reguł Kornera, danych CSV ani PDF.
N198 jest już zapisane na gałęzi Claude’a (wpis w `BLEDY.md`, `82ab144`); nie jest częścią prototypu.
Pozostałe zgłoszenia audytu wymagają osobnych zmian lub weryfikacji.

## Jak skorzystać

- Na własnej gałęzi roboczej obejrzyj albo przejmij commit **„Wycena i Rozkrój: aktualny zakres i osobne wiersze lakierni (N374–N377)”** przez `git cherry-pick <SHA-commita>`. Kolejny commit na gałęzi włącza ten sam test do `pelny.sh` (warto przejąć oba). Nie scalaj do `main` bez osobnej decyzji.
- Zmiany produktowe są w `szafki.jsx`; `node scripts/generate-standalone.mjs` odtwarza `standalone.html`.
- Test przeglądarkowy: `bash testy/pelny.sh /tmp/zakres-wyceny zakres-wyceny` z serwerem builda na porcie 5205. Dla standalone uruchom to samo z `STD=1` i serwerem na porcie 5199. Bez podawania nazw test jest automatycznie wykrywany przez `pelny.sh`. Opcjonalne `URL` i `CHROMIUM` wskazują własny adres i binarkę. Projekt jest syntetyczny; przeglądarka nie wysyła zamówień.
- Regresja obliczeń: `node testy/funkcje.mjs`. Zakres testów przeglądarkowych tej zmiany ogranicza się do omawianej grupy, nie całego audytu.

## Wynik weryfikacji

- Na bazie `3a1d766` test pokazał wszystkie cztery problemy. Po poprawce: 10/10 sprawdzeń w buildzie wstępnie kompilowanym i 10/10 w standalone (Chromium, zależności lokalne).
- `testy/funkcje.mjs`: 618 zaliczonych sprawdzeń, 0 błędów; w tym testy aktualizacji Claude’a N336 i N363.
- Integracja z `pelny.sh`: automatyczne wykrycie testu i 10/10 sprawdzeń na każdym z dwóch buildów. Nie oznacza to ponownego przebiegu wszystkich suit.
