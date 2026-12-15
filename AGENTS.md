# Instrukcje dla agentów w tym repozytorium

- Nie dopisuj roboczych notatek AI/Claude do `README.md`, jeśli nie są konieczne dla użytkownika końcowego.
- Robocze informacje, procedury wymiany zmian i kontekst dla kolejnych agentów zapisuj w `AI_NOTES.md`.
- `szafki.jsx` jest głównym źródłem kodu aplikacji webowej.
- `claude-zmiany.txt` jest tylko buforem porównawczym dla kodu wklejanego z Claude; nie podłączaj go do aplikacji ani GitHub Pages.
- Po zmianie `szafki.jsx` zaktualizuj `standalone.html`, bo workflow Pages publikuje `standalone.html` jako `index.html`.

- **Decyzje użytkownika — `DECYZJE.md`** (ustalone z użytkownikiem 2026-12-13, dla Claude'a i GPT): przed zmianą zasady
  albo liczby sprawdź ten plik; użytkownik coś postanowił (odpowiedź na pytanie, wybór opcji, nowa zasada) — dopisz wpis
  na górze rejestru **w tej samej zmianie** (cytat, co znaczy, stan, gdzie w kodzie, kto zapisał). Starszych wpisów nie kasuj,
  zmiana decyzji — nowy wpis z „zastępuje”. Zasady wpisu — na górze `DECYZJE.md`.
- **Lista kontrolna — `KONTROLA.md`** (ustalone z użytkownikiem 2026-12-14, dla Claude'a i GPT): po każdej zmianie oba buildy,
  wszystkie suity obszaru na obu buildach i audyty obszaru; przed oddaniem do przeglądu / scalenia — pełny przebieg i losowe edycje,
  dokumentacja w tej samej zmianie. Nie oddawaj czerwonego, nie osłabiaj testów. Które suity i decyzje dotyczą obszaru — spis
  „obszar → zasady → testy” w §6 (2026-12-15). Tabela błędów, które już się zdarzyły — sprawdź,
  czy ich nie powtarzasz, i dopisz nowy.
- **Nie wiesz albo nie rozumiesz — pytaj, zamiast zgadywać.** Dotyczy to
  zwłaszcza wymiarów, liczby okuć i zasad montażu: lepiej jedno pytanie niż
  poprawka wpisana na wyczucie, która potem wraca jako błąd w zamówieniu.
  Pytanie zadawaj konkretne — powiedz, co już sprawdziłeś w kodzie, gdzie
  widzisz dwa możliwe odczyty i co zrobisz przy każdym z nich.
- **Każde łączenie sprawdź pod kątem kolejności montażu** (ustalone z użytkownikiem
  2026-11-08): czy da się je skręcić po kolei (co pierwsze, co potem) i czy jest
  dostęp do łba konfirmatu / wkrętu, gdy sąsiednie płyty już stoją. Nie da się —
  powiedz to wprost i zaproponuj rozwiązania (inny łącznik, inna kolejność, inny
  układ płyt), a wybór zostaw użytkownikowi. Przykład: konfirmaty z obu stron
  przegrody w te same wzmocnienia — drugiej kolumny nie dokręcisz.
- Instrukcje montażu i karty katalogowe od użytkownika (PDF) trzymaj w folderze
  `instrukcje/` i dopisuj każdy plik do `instrukcje/SPIS.md` (co to, co z niego
  bierzemy, gdzie w kodzie). Zanim zmienisz liczbę z katalogu (okucia, szuflady,
  podnośniki), sprawdź, czy instrukcja jest w tym folderze.
- Jak działa dana część programu (zasady, liczby, kontrole, skąd liczby) — zwięzłe
  opisy w `opisy/` (spis: `opisy/SPIS.md`). Przeczytaj opis obszaru przed zmianą,
  a zmieniasz zasadę albo liczbę — popraw opis w tej samej zmianie. Na pytania
  użytkownika „jak to działa” odpowiadaj z opisu (i sprawdź w kodzie, gdy wątpliwe).
- **Założenia makiety** (ustalone z użytkownikiem 2026-11-15): `makiety/ZALOZENIA.md` — spis wszystkiego, co ustaliliśmy przy
  makiecie „Dodaj” i później, ze stanem w aplikacji. Zmieniasz makietę w aplikacji albo użytkownik dodaje założenie — dopisz /
  popraw wiersz w tej samej zmianie. Porównując z makietą, sprawdzaj też zachowanie (przeciąganie, przyciąganie, linie pomocnicze,
  dwuklik, okienka), nie tylko napisy i przyciski.
- Zanim zaczniesz szukać po całym `szafki.jsx`, zajrzyj do `SLOWNIK.md`:
  wiąże etykietę z interfejsu ze ścieżką w danych i funkcją, która to liczy.
  Dokładasz nowe pole albo nazwę formatki — dopisz tam wiersz w tej samej zmianie.
- **Najpierw robota, pytania na koniec** (ustalone z użytkownikiem 2026-10-24):
  gdy na liście jest kilka zadań, rób wszystko, co się da bez użytkownika.
  Zadanie, które wymaga decyzji, zatrzymaj w miejscu, gdzie potrzebna jest
  odpowiedź, zapisz pytanie i przejdź do następnego zadania z listy. Wszystkie
  zebrane pytania zadaj razem na samym końcu (narzędziem pytań z opcjami),
  a nie po jednym w trakcie — użytkownik nie czeka wtedy na każde zadanie.
- **Nie kończ z niedokończoną robotą** (ustalone z użytkownikiem 2026-11-12: „jak skończysz, a czegoś nie zrobisz,
  to rób dalej; bez pytania; na koniec testy, czy nie ma błędów, aż do skutku”): po liście zadań sam przejrzyj, co
  zostało niezrobione albo zrobione połowicznie, i dokończ bez pytania o zgodę; na koniec testy z obszaru (a przed
  zakończeniem większej serii — pełny przebieg), poprawiaj i powtarzaj, aż będą zielone.
- Gdy pytasz o decyzję, która sprowadza się do kilku opcji, dawaj pytanie
  z przyciskami do kliknięcia (narzędzie pytań z opcjami), a nie tekst do
  odpisania — użytkownik woli kliknąć niż wpisywać odpowiedź.
- **Dwie wersje aplikacji, dwie role** (ustalone z użytkownikiem):
  - **Artefakt na claude.ai** służy do pokazywania i testów na projekcie
    użytkownika. **Musi** mieć przycisk „Wyślij do Claude” (i „Wczytaj wysłany
    do Claude” — na innym komputerze wczytuje ostatnio wysłany projekt). **Nie potrzebuje**
    pobierania plików — „Zapisz do pliku” może tam zostać przy obecnym
    zastępstwie (tekst do skopiowania), nie dokładaj do tego zdolności `downloads`.
  - **GitHub Pages / `standalone.html`** to wersja do pracy. Tu działa zapis do
    pliku, a przycisku „Wyślij do Claude” **nie może być** (brak `window.claude`,
    a tokenu GitHuba w stronie nie wolno umieszczać).
- Projekt użytkownika do testów: w artefakcie na claude.ai jest przycisk
  „Wyślij do Claude” (tylko tam — nie na GitHub Pages ani w standalone).
  Odczyt: `ArtifactData`, dokument `projekt/biezacy`, pole `json`. Trzymaj go
  w scratchpadzie; do repozytorium tylko za zgodą użytkownika.
  **Każdy wysłany projekt przepuść przez audyt** (ustalone 2026-10-04):
  `PROJEKT=<plik ze scratchpadu> node testy/audytprojektu.mjs` — uwagi, nachodzenie,
  formatki ↔ bryła, wysuw szuflad, zabudowa; wynik opisz użytkownikowi.
- **Komentarze w artefakcie** (ustalone z użytkownikiem 2026-09-29): komentarz
  wysłany do Claude z artefaktu **nie jest realizowany od razu** — tylko krótko
  potwierdź przyjęcie. Wszystkie zebrane komentarze realizuj dopiero na polecenie
  „realizuj komentarze” (albo podobne): wtedy zrób zmiany, w każdym wątku wysłanym
  do Claude odpisz, co zrobiono, i zamknij go. Wątków niewysłanych do Claude nie da
  się zamknąć — powiedz, które zostały otwarte.
- Gdy coś potrwa dłużej niż ok. 3 minuty (pełny przebieg testów, duży build,
  seria zrzutów), napisz o tym **przed** startem, z przybliżonym czasem —
  np. „Testy lecą (~5 min)” — i co w tym czasie robisz albo na co czekasz.
  Pełny przebieg jednego buildu (302 suity, po 5 naraz; stan 2026-12-15) to ok. 25–27 min, obu po kolei ok. 52 min (z losowymi
  ok. 58), w dwóch sesjach naraz ok. 27 min (`DECYZJE.md`, „pełny przebieg w dwóch sesjach”), pojedyncza
  suita 5–30 s. Czasy sprawdzaj z logów, nie z pamięci.
- **Kiedy jakie testy i kiedy git** (ustalone z użytkownikiem):
  - po zmianie tylko suity z tego obszaru (2–5 suit, ok. 1 min; spis w `SLOWNIK.md`);
  - zapis na gałąź roboczą na bieżąco — bez pełnych testów, to kopia bezpieczeństwa
    (kontener jest tymczasowy);
  - **scalenie do `main`** (publikacja na GitHub Pages) — **wyłącznie na wyraźną
    prośbę użytkownika** w danej chwili, także gdy testy są zielone (zasada ogólna,
    2026-09-29). Zgoda na jedno scalenie nie obejmuje następnych. Zmiany czekają
    na gałęzi roboczej; nowego PR też nie otwieraj bez prośby;
  - pełny przebieg testów — na żądanie użytkownika albo przed scaleniem; razem z nim
    idzie test losowych edycji (`testy/losowe.mjs`) — nie po każdej zmianie, tylko przed
    wrzuceniem na git/scaleniem (ustalone z użytkownikiem 2026-10-04);
  - pełny przebieg to `bash testy/pelny.sh`: wszystko szybko, a wolno (`PW_WOLNO=1`)
    powtarza tylko suity z błędem i mówi, czy to prawdziwy błąd, czy fałszywy
    alarm z czekania (ten poprawia się w `testy/pw.mjs`, nie w aplikacji);
  - artefakt publikuj, gdy użytkownik ma coś obejrzeć.
- Znane błędy (aplikacji i testów), ich przyczyny i sprawy do decyzji użytkownika
  trzymaj w `BLEDY.md` — sprawdź go przed pełnym przebiegiem testów i dopisuj tam
  każdy nowy błąd razem z commitem, który go usuwa.
- Jeśli zapisujesz roboczą informację, używaj tagów `[AI-INFO]`, `[AI-TODO]`, `[CLAUDE-CHANGE]` albo `[CHECK]` w `AI_NOTES.md` zamiast znaczników podobnych do konfliktów Git.
