# Start strony — co rysuje się najpierw

Decyzja użytkownika 2026-12-08: „najpierw szkielet, potem rysunki”, bo „niektórzy będą pracować na wolnym
komputerze, tablecie, a nawet telefonie”. Strona ma się pokazać jak najszybciej z tym, przy czym się pracuje
(pasek, karty ustawień, rysunek, uwagi). Długie tabele pod rysunkiem dochodzą chwilę później.

## 1. Co program robi sam

- **Zapisany projekt od razu (Pages, standalone).** Zapis leży w `localStorage` i jest czytany przy pierwszym
  rysowaniu (`projectStore.getTeraz`).
  - Wcześniej najpierw rysował się pusty nowy projekt, a po chwili wczytany. Na wolnym sprzęcie przez ułamek
    sekundy było widać obcą szafkę, a strona liczyła się dwa razy.
  - Efekt wczytania widzi ten sam tekst (`startSurowy`) i nie podmienia projektu. Komunikat „wczytano zapisany
    projekt” zostaje.
- **Artefakt na claude.ai** (`window.storage`, odpowiada z opóźnieniem): bez zmian. Najpierw nowy projekt,
  potem wczytany, a karty zamówienia nie rysują się przed wczytaniem.
- **Szkielet.** Pierwsze rysowanie po wczytaniu projektu nie obejmuje:
  - kart zamówienia (Formatki, Rozkrój, Produkty, Wycena) w prawej kolumnie — w ich miejscu jest napis
    „Liczę formatki, rozkrój i wycenę…”. To ok. 70% elementów strony i leżą pod rysunkiem;
  - w makiecie: ukrytej kolumny kart technicznych (`<main>`, z niej korzysta „Wszystkie opcje”).
- **Reszta dochodzi po pierwszej klatce:**
  - przeglądarka najpierw rysuje szkielet (`requestAnimationFrame`), zaraz potem zegar 0 ms dokłada resztę;
  - zegar zapasowy `SZKIELET_ZAPAS_MS` = 400 ms działa, gdy karta jest w tle i nie dostaje klatek.
- **Uwagi** (błędy, ostrzeżenia) są w szkielecie: liczą się z tych samych danych co rysunek.

## 2. Co ustawiasz ręcznie

Nic.

## 3. Kontrole

- Bez kontroli w Uwagach.
- Testy czekają, aż zniknie `data-szkielet` (`testy/pw.mjs`, `URUCHOMIONA` i `zajeta`). Test, który czyta
  karty zamówienia zaraz po `goto`, dostaje już pełną stronę.

## 4. Skąd liczby

Pomiar 2026-12-08, projekt użytkownika (20 szafek), strona z pamięci przeglądarki, Chromium ze spowolnionym
procesorem. „Rysunek” liczy się dopiero wtedy, gdy na ekranie jest wczytany projekt, a nie pusty startowy.
Skrypty: `$SP/szkielet-pomiar.mjs` i `$SP/zadania.mjs` w scratchpadzie (poza repozytorium).

| Procesor | Przed: rysunek i tabele | Po: rysunek | Po: tabele |
|---|---|---|---|
| szybki (1×) | (pomiar) | (pomiar) | (pomiar) |
| 4× wolniejszy | (pomiar) | (pomiar) | (pomiar) |
| 6× wolniejszy (jak telefon) | (pomiar) | (pomiar) | (pomiar) |

Większość pozostałego czasu to:
- wczytanie i uruchomienie kodu (ok. 1,5 MB w pliku);
- przeliczenie geometrii wszystkich szafek (`computeGeo`, `projectLayout`, cokół, ciągi).

Te części są potrzebne do rysunku i uwag.

## 5. Gdzie w kodzie i testy

- `App`:
  - `startSurowy` i `useState(() => …)` projektu;
  - efekt wczytania (`juz`);
  - `szkielet` + efekt z klatką;
  - `data-szkielet` na głównym bloku;
  - zastępnik `data-el="karty-zamowienia-czeka"`;
  - `{!(makieta && szkielet && !pelneWMak) && …}` w `<main>`.
- Suita `szkielet`. Zapis i wczytanie: `zapis-uszkodzony`, `audytgpt16` (druga karta, F5).
