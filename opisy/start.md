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
- **Numery szafek** (ulepszenie 19, 2026-12-16): przy wczytaniu `naprawProjekt` → `numerySzafek` nadaje stały numer
  `it.nr` szafkom bez numeru; `nrSzafekMax` idzie w zapisie, pliku i „Wyślij do Claude” (`kornerZapis`), a `loadProject`
  przepuszcza oba pola. Zasady — `opisy/formatki.md`, „Numery formatek i naklejki”.

**Dołączanie i usuwanie pomieszczeń (B27).** Po dołączeniu pliku program otwiera pierwsze z dołączonych pomieszczeń, w którym są szafki. Kolejność pokoi ma pierwszeństwo przed kolejnością szafek w pliku. Po usunięciu aktywnego pomieszczenia wraz z wyposażeniem otwiera pierwsze pozostałe pomieszczenie z szafką. Gdy w całym projekcie zabrakło szafek, program nadal tworzy jedną szafkę startową. Przy przeniesieniu wyposażenia otwiera wskazany pokój docelowy.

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

Mediana z 9 prób, dwie serie:

| Procesor, widok | Przed: rysunek i tabele razem | Po: rysunek | Po: tabele |
|---|---|---|---|
| szybki (1×), techniczny | 0,24–0,27 s | 0,15–0,19 s | 0,20–0,26 s |
| 4× wolniejszy, techniczny | 0,96–1,10 s | 0,73–0,77 s | 1,02–1,05 s |
| 6× wolniejszy (jak telefon), techniczny | 1,52–1,62 s | 1,05–1,46 s | 1,40–1,76 s |
| 6× wolniejszy, makieta szczegółowa | 1,73 s | 1,08 s | 1,40 s |

Pierwsze wejście (przeglądarka jeszcze nic nie zapamiętała, plik spakowany jak na Pages — 0,5 MB, łącze 20 Mb/s i 40 ms),
po zmianie: szybki procesor 0,56 / 0,62 s (rysunek / tabele), 4× wolniejszy 1,49 / 1,87 s, 6× wolniejszy 2,33 / ok. 3 s.
Pages każe przeglądarce pytać o nowszą wersję po 10 min (`cache-control: max-age=600`); niezmieniony plik nie jest pobierany drugi raz.

- Rysunek pokazuje się o ok. 25–35% wcześniej.
- Tabele są gotowe mniej więcej wtedy, kiedy dawniej cała strona.

Pierwszy pomiar przed zmianą (ok. 0,6 s zysku na wolnym komputerze) był za optymistyczny. Zakładał, że większość
czasu to rysowanie kart zamówienia, a jest nią liczenie geometrii.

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
