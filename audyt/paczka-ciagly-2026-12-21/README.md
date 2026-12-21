# Audyt ciągły pakietu nowych funkcji — 21.12.2026

**Gałąź:** `gpt/paczka-nowych-funkcji-2026-12-20`. Wersja przed poprawkami: `c5fdf8b`. Nie scalano ani nie wdrażano.

## Przebieg

1. Najpierw testowano tylko artefakt **bez zmieniania kodu**. Odtworzone usterki zapisano, a okno dziesięciu minut aktywnych prób liczono od nowa po kolejnym potwierdzeniu. Dopiero po czystym oknie nałożono jedną paczkę poprawek.
2. Przebudowano oba wydania i od zera wykonano próby w Chromium. Do okna nie wliczano przerw między suitami ani znanych czerwonych prób odtwarzających wcześniej zarejestrowany błąd. Powtórki liczono jako wykonania, nie jako nowe scenariusze.

| Etap | Aktywny czas bez nowego błędu | Wykonania suit | Różne zaliczone suity | Zaliczone kontrole wraz z powtórkami |
|---|---:|---:|---:|---:|
| Przed poprawkami: artefakt | 10 min 19 s | 63 | 20 | 704 |
| Po poprawkach: artefakt | 10 min 35 s | 57 | 32 | 592 |
| Po poprawkach: standalone | 10 min 16 s | 58 | 32 | 616 |

## Pięć naprawionych usterek

| Objaw przed poprawką | Wynik po poprawce | Regresja |
|---|---|---|
| Po cofnięciu zmiany modelu uchwytu pozostawał przycisk rozsyłający cofnięty model do innych szafek. | Stan przycisku jest powiązany z bieżącą szafką i aktualną wartością modelu. Po cofnięciu akcja znika. | `uchwyty-zakres-cofniecie` |
| Gałka ustawiona tylko na jednym wąskim froncie blokowała zmianę modelu dziedziczonego przez drugi, szerszy front. | Lokalnych uchwytów akcja nie zmienia i nie ocenia ich dopasowania. Zbyt wąski front dziedziczący nadal blokuje zmianę w swojej szafce. | `uchwyty-zakres-wyjatek` |
| Podczas obracania widoku z wnętrza punkt Miarki wychodził poza obraz z kamery, nad kontrolki. | Poza kadrem znacznik znika, a wynik pozostaje. Po powrocie kamery znacznik wraca na swoje miejsce. | `miarka-perspektywa-kadr` |
| Przycisk Miarki był widoczny w uproszczonym „Podglądzie 3D” Planu, ale kliknięcie powierzchni nie działało. | Posadzka, ściana, obniżenie lub bryła mebla przekazują rzeczywiste współrzędne 3D. Nie pokazujemy wymiarów nieodwzorowanych formatek. | `miarka-plan-3d` |
| Po podmianie wariantu po prawej w porównaniu 3D stare nazwy punktów nadal widniały w panelu. | Miarka usuwa z panelu punkty odłączonego obrazu; pomiar lewej, niezmienionej sceny zostaje. | `miarka-zmiana-wariantu` |

Dodatkowo sprawdzono 1400 mm między punktami odległymi o 600/400/1200 mm w perspektywie, z kontrolą po obrocie kamery, oraz pobranie projektu z dwiema fotografiami podkładu, import do pustego profilu i wysyłkę bez zdjęć do lokalnej atrapy Claude. Nie wysyłano danych użytkownika.

## Granice wyniku

To dwie ukończone serie testów paczki, nie powtórka całej wcześniejszej macierzy aplikacji ani potwierdzenie wdrożenia. Starszy test DXS rozbieżny w tekście „18” / „18 mm”, niezależny od tej paczki, pozostaje w [rejestrze](../../BLEDY.md). Przed scaleniem wykonać odbiór Claude’a na aktualnej bazie, zachować poprawkę położenia wycięcia pod płytę z [PR #67](https://github.com/darekn95/mebloprojekt/pull/67) i powtórzyć regresje.
