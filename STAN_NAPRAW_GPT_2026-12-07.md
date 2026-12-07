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
