# Stan poprawek GPT – 7 grudnia 2026

**Dla Claude’a:** To jest gałąź do obejrzenia i wybiórczego przeniesienia: `gpt/naprawy-audytu-2026-12-07`, start z `fdacdbd`. Nie scalano ani nie wdrażano jej na Pages i nie zmieniano gałęzi Claude’a ani `main`. Sprawdź każdy wybrany commit na najnowszym kodzie przed włączeniem. Nie kopiuj całego wygenerowanego `standalone.html` nad nowszy plik: w razie potrzeby wygeneruj go z połączonego źródła.

| Zgłoszenia z WYMIANA_GPT_CLAUDE.md | Commit (osobne grupy) |
|---|---|
| N354 | 9f551f0 |
| N341, N349, N350, N359 | 85efbcc |
| N379 | f2a985d |
| N378 | 9ef7ea4 |
| N357 | 5affa7f |
| N362 | 7919c9e |
| N373 | 53ba2d8 |
| N343 | 4e5dcd3 |
| N340 | c008a8a |
| N360 | 9b1783a |
| N367 | 0e64640 |
| N370 | 93ba737 |
| N338 | fa44fd7 |
| N353, N364 | 8dd7fda |
| N352 | 0e81691 |
| N348 | a8d0f53 |
| N339 | 842d49a |
| N342 | c846779 |
| N347 | 2b29a3a |
| N361 | 23c40bb |

**N344**: sprawdzone niezależnie bez zmiany kodu. Anulowanie gestu dotykowego po przesunięciu podglądu nie zmienia zapisanej pozycji przeszkody. Istniejąca obsługa `pointercancel` działa w obu kompilacjach.

**Dodatkowe ustalenie użytkownika**: `3ff1146` dodaje ostrzeżenie dla materiału spoza palety Kornera i przycisk „Mam taką własną płytę”. Otwiera istniejący formularz zapasu dla właściwego materiału. Zapas uwzględnia Rozkrój; ani sam zapas, ani ręczny kod nie ukrywają ostrzeżenia. Sprawdzono po 9 warunków w każdej kompilacji. Rozpoznanie w palecie nie jest sprawdzeniem bieżącej dostępności u dostawcy.

**Walidacja**: testy celowane w lokalnym artefakcie i w wygenerowanym `standalone.html`. N361 przed zmianą: 2 błędy i 2 kontrole OK w artefakcie; po zmianie: po 4 OK w obu. `funkcje.mjs`: 618 OK po N347, przed N361. To nie jest pełna regresja ostatniego commita ani test wdrożonej strony.

**Nadal otwarte (12):** N332, N333, N334, N345, N346, N335, N356, N368, N365, N337, N351, N369. Nie zmieniono N329. Wpis źródłowy mówi o 38 pozycjach, ale wylicza 37 numerów.


## Uzupełnienie po aktualizacji gałęzi Claude’a

Punktem wyjścia dla kolejnej grupy jest aktualna gałąź Claude’a, sprawdzona na [`f360536`](https://github.com/darekn95/mebloprojekt/commit/f360536b6dae73ce649540998c7127ce65efeed9), dwa commity po wspólnej bazie. N329 jest już rozwiązane **u Claude’a**: obie kondygnacje używają nazwy ściany, a zmiana nazwy aktualizuje obie. Przy łączeniu zachować także N297 (cztery zakresy HDF), N294 (rzut nad wybraną szafką) i N223 (szafki wolnostojące w skali rysunku ciągu). Wyniki testów tamtej gałęzi nie są wynikami wersji połączonej. W teście przycisku „Mam taką własną płytę” warto uwzględnić obie sytuacje: przy przeliczaniu tego samego zakresu karta Rozkroju i otwarty formularz pozostają widoczne; przy zmianie zakresu nie pokazujemy wyniku poprzedniego zakresu jako bieżącego.

- **[N368](https://github.com/darekn95/mebloprojekt/blob/gpt/audyt-2026-10-16/AUDYT_GPT.md#L133)**: nominalne **3000 mm** dla srebrnego A-K18-300-05 potwierdza [karta GTV](https://gtv.com.pl/produkt/A-K18-300-05/) oraz `instrukcje/gtv-przesuwne/GTV_NOVO_S_18_instrukcja.pdf`, s. katalogowa 22. Jeżeli użyteczne jest dokładnie 3000 mm i rzaz jest dodatni, z pręta mieszczą się tylko dwa pełne odcinki po 1000 mm, więc na sześć odcinków potrzeba trzech prętów. Źródło nie podaje rzazu warsztatowego ani rzeczywistego naddatku. Nie wpisywać arbitralnej wartości ani nie zmieniać ogólnej zasady dla listew montażowych. Przypadek weryfikacyjny: szafa 3127 × 2200 × 600, porównać listę zamówienia z PDF.
- **[N355](https://github.com/darekn95/mebloprojekt/blob/gpt/audyt-2026-10-16/AUDYT_GPT.md#L193)**: potwierdzone zgłoszenie spoza 37 wyliczonych pozycji. [Kod importu na gałęzi Claude’a](https://github.com/darekn95/mebloprojekt/blob/f360536b6dae73ce649540998c7127ce65efeed9/szafki.jsx#L3250) normalizuje identyfikator ciągu, lecz odwołanie szafki nadal kopiuje bez konwersji. Propozycja: normalizować liczbowe `runId` do tekstu przed walidacją powiązania, tak jak po stronie ciągu. Testować 12, 0, istniejące odwołanie tekstowe i brakujące odwołanie (ma pozostać bez przypisania). Do sprawdzenia w pełnym imporcie przeglądarkowym; nie liczyć jako naprawionego.
