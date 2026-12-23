# Zastosowanie zmiany ustawienia w szafce, ciągu lub pomieszczeniu

**Zaakceptowane do późniejszego wdrożenia przez Darka, 20.12.2026. Implementacja robocza razem z modelami uchwytów.**

**Ustalenia z 20.12.2026 (wybory Darka):**
- „Razem z typami uchwytów” — zakres zmian wdrażamy jedną paczką dopiero razem z nowymi typami uchwytów ([Pomysły](../POMYSLY.md), „Więcej rodzajów uchwytów”). Dziś uchwyt to tylko nazwa (`cab.handleName`) i wystawanie (`handleOut`); dekor frontu ma już zakres przez płyty, słoje — przez Formatki.
- „Tylko otwarty wariant” — **Całe pomieszczenie** przy wariantach kuchni zmienia wyłącznie otwarty wariant; pozostałe warianty bez zmian.

Darek: gdy zmienia uchwyt w jednej szafce, chce zdecydować, czy tę samą zmianę zrobić tylko tam, w całym ciągu albo we wszystkich ciągach danego pomieszczenia. Nie klonujemy szafki ani całej jej konfiguracji.

## Jedna paczka: zachowanie wspólne

1. Obok zmienianego ustawienia, po zatwierdzeniu wartości, pokaż wybór zakresu: **Tylko ta szafka** (domyślnie), **Cały ciąg**, **Całe pomieszczenie**. Proponowany interfejs to mały wybór przy polu lub nienachalna akcja po zmianie; bez modalnego pytania przy każdym kliknięciu i bez zapamiętywania szerokiego zakresu na następną edycję.
2. Przenosi się tylko zmianę w edytowanym polu: np. nowy typ uchwytu, nie jego położenie, długość ani całe wnętrze. Wymiary uchwytu zależne od konkretnego frontu przelicza się dla odbiorcy; nie kopiuje się długości listwy od frontu o innej szerokości.
3. **Cały ciąg** = szafki o identyfikatorze tego ciągu; niedostępne dla szafki bez ciągu. **Całe pomieszczenie** = zgodne szafki we wszystkich jego ciągach i wolnostojące (ustalone 2026-12-22). Granica pomieszczenia po ID, nie po nazwie ani numerze ściany.
4. Sama zmiana typu nie włącza uchwytów na frontach ustawionych jako „bez uchwytu” ani na elementach nieobsługujących typu. Jeżeli typ jest niezgodny z danym frontem, pozostaw jego dotychczasowe ustawienia i pokaż, ile pominięto i dlaczego. Nie przeliczaj ani nie zmieniaj liczby szuflad/półek, frontów lub sprzętów.
5. Zastosowanie zbiorcze zapisuje jedną operację do cofnięcia. Po wyniku podać liczbę zmienionych i pominiętych; brak dodatkowego potwierdzenia po świadomym wybraniu zakresu.
6. Wdrożyć uzgodnione pola razem, w jednej paczce z testami. Nie zastępować istniejących zakresów cokołu i płyt ani nie naruszać ich lokalnych wyjątków. Gałki i listwy są odrębnymi typami; w testach zakresu wolno użyć obecnych ustawień uchwytu, jeżeli biblioteka typów jeszcze nie jest gotowa.

## Pola do wspólnego wdrożenia

- Dekor/kolor frontu, wykończenie frontu lub korpusu oraz styl frontu dla zgodnego typu, tylko tam, gdzie aplikacja przechowuje daną cechę niezależnie od grubości i konstrukcji. Nie dublować istniejącego stosowania płyt w pomieszczeniu ani nie mieszać samego koloru ze zmianą formatek.
- Uchwyt krawędziowy docinany: przenosi się wybrany typ (i tylko ten parametr, który był zmieniany). Długość cięcia przelicza każdy front. Nie kopiować pomiaru jednego frontu do pozostałych.
- Nie rozszerzać na kierunek zawiasów, rodzaj zawiasów, prowadnice i wymiarowanie; zależą od konkretnej geometrii. Cokół ma już zakres ciągu.
  Wyjątek (Darek 2026-12-22): **producent zawiasów** GTV / Blum ma zakres szafka / ciąg / pomieszczenie / projekt (`przeniesZawiasy`,
  wiersz `zakres-zawiasow` w karcie „Zawiasy” i w makiecie przy „Zawiasy (cała szafka)”). Przenosi się sam producent, liczba zawiasów
  liczy się w każdej szafce; szafki z drzwiami przesuwnymi są pominięte z powodem.

### Kierunek słojów drzwi

- Stan istniejący: w Formatkach są ustawienia „Fronty wzdłuż / w poprzek” i zakres szafka / ciąg / pomieszczenie / projekt. Obsługują wspólnie m.in. drzwi, fronty szuflad, klapy i wypełnienia. Ostrzeżenia o różnych kierunkach już są w szafce i w ciągu (slojeCiaguMsgs, testy/sloje.mjs). Sama opcja wyglądu rysunku nie zmienia rozkroju.
- Proponowane uzupełnienie do tej samej paczki: zakres **Tylko drzwi** (nie korpus, półki, klapy ani fronty szuflad), dla rzeczywiście kierunkowych dekorów. Wykorzystać istniejące wartości kierunku i wspólną ścieżkę rozkroju/PDF/Korner, nie osobny stan graficzny.
- Do ustalenia: czy ostrzegać dodatkowo o mieszanym kierunku drzwi tego samego dekoru między ciągami w jednym pomieszczeniu. Jeśli tak, żółta uwaga z nazwami ciągów; nie ostrzegać przy niekierunkowym dekorze i nie zmieniać ustawień automatycznie.

## Zakres implementacji
Przy domyślnym modelu uchwytu akcje dotyczą zgodnych szafek wskazanego ciągu lub otwartego wariantu pomieszczenia.
Domyślnie tylko szafka. Wyjątki pojedynczych frontów i przełączniki bez uchwytu pozostają bez zmian.
Wybór konkretnego modelu nie kopiuje parametrów pojedynczego frontu; edycja jednego parametru działa dla tego samego modelu.
Zbiorcza zmiana modelu szafki sprawdza dopasowanie tylko na frontach dziedziczących ten model, nie na frontach z osobnym ustawieniem. Cofnięcie zmiany źródłowej usuwa niezastosowaną akcję zbiorczą.
„Całe pomieszczenie” obejmuje wszystkie szafki otwartego wariantu, także wolnostojące — przy uchwytach, lakierze i dekorach płyt
(decyzja Darka 2026-12-22; wcześniej wolnostojące były wyłączone przy uchwytach i lakierze). Wspólna funkcja `zakresElementow`.
Uchwyty i kolor lakieru mają też **Cały projekt** (2026-12-22) — jak dekory płyt: wszystkie pomieszczenia, z każdej grupy wariantów jeden (otwarty,
w innych grupach wariant do wyceny; `pokojeZakresuProjektu`), w wyniku „inne warianty: N”.
W nowym zakresie kolor lakieru kopiuje się tylko między szafkami z tym samym przeznaczeniem lakierowania.

### System szuflad, otwieranie drzwi i klap, kierunek usłojenia (2026-12-22)
Po zmianie w szafce pojawia się „Zastosuj (…): Tylko ta szafka / Cały ciąg / Całe pomieszczenie / Cały projekt” (komponent
`ZakresZbiorczy`, `data-el="zakres-zbiorczy"` z `data-typ` = `szuflady` / `otwieranie` / `uslojenie`; wynik `zakres-zbiorczy-wynik`).
- **System szuflad** (makieta: boki / prowadnice / nośność / otwieranie kolumny; techniczny: lista przy szufladzie) — wszystkie szuflady
  odbiorcy na ten wybór (`ustawSystemIPush`: NL spoza listy wraca na auto, także wspólna NL kolumny lub jej odcinka; PUSH zdejmuje uchwyt). Szafka bez szuflad — pominięta.
- **Otwieranie drzwi i klap** (makieta „uchwyt / tip-on” przy kolumnie; techniczny: „Drzwi i klapy w całej szafce”) — wszystkie kolumny
  z drzwiami i klapami, także odcinki podzielonej kolumny z dziedziczonym uchwytem (`makUstawTipon` / `przeniesOtwieranie`); szuflady, blendy i otwarte odcinki bez zmian; drzwi przesuwne i szafki bez drzwi — pominięte.
- **Kierunek usłojenia ma znaczenie** (techniczny, karta Płyty) — sam przełącznik `grainMatters`; pełne reguły słojów z zakresem są
  w Formatkach („Słoje: szafka / ciąg / pomieszczenie / projekt”).
Zakres obejmuje też resztę zmienianej szafki (np. pozostałe kolumny). Jedno „Cofnij”; inna zmiana tej szafki albo „Cofnij” chowa wybór.
Suita: `testy/zakres-szuflady-otwieranie.mjs`.

### Dekory płyt (2026-12-22)
Jedna ścieżka `przeniesPlyte(project, idx, k, zakres)` dla trybu technicznego (karta Płyty: „Zmienić ten kolor także w innych
szafkach?” po zmianie koloru, dekoru albo własnej płyty) i makiety szczegółowej (przy wzorniku „cały ciąg”, w kafelku „Płyty i kolory”
„jak w tej szafce — w całym pomieszczeniu”).
- Przenosi się tylko płyta `k` (korpus / fronty / półki / plecy): kolor z nazwą dekoru, a własna płyta z listy projektu w całości
  (nazwa, grubość, arkusz). Wymiary, wnętrze, cokół, uchwyty i inne płyty zostają.
- Zakresy: **Cały ciąg** (szafki tego ciągu), **Całe pomieszczenie** (wszystkie szafki otwartego wariantu, także wolnostojące), w technicznym też **Cały projekt** (wszystkie pomieszczenia; z każdej grupy wariantów jeden: otwarty,
  a w innych grupach wariant do wyceny). Przy przyciskach — ile szafek naprawdę się zmieni; przycisk bez zmian się nie pokazuje.
- Fronty / półki: gdy w źródle są z osobnej płyty, szafka z frontami z korpusu dostaje je też osobno („fronty oddzielone od płyty
  korpusu: N”), inaczej zmiany nie byłoby widać. Plecy tylko na plecy HDF; inne pominięte („plecy nie z HDF”). Wolne miejsce w ciągu
  nie liczy się. Lakierowana grupa dostaje płytę, ale wynik mówi, że tam dalej widać lakier.
- Wynik: „Zmieniono: N, pominięto: M” z powodami i „już w tym dekorze”. Jedna akcja = jedno „Cofnij”. Po cofnięciu albo innej zmianie
  płyty źródłowej pytanie znika, żeby nie rozniosło cofniętej wartości.
- Suity: `testy/plyty-zakres.mjs`, `testy/zakres-wolnostojace.mjs` (wolnostojące w pomieszczeniu i „Cały projekt”: uchwyty, lakier, zawiasy, płyty).
Zmiana rodzaju okładziny, grubości, konstrukcji ani typu zawiasu nie należy do tej funkcji.
W Formatkach przyciski „Tylko drzwi” obejmują drzwi meblowe i fronty lodówek w szafkach z kierunkową płytą
(włączone „Kierunek usłojenia ma znaczenie”). Nie dodano ostrzeżeń między ciągami.

## Próby odbioru
- Kuchnia w dwóch wariantach: zakres „Całe pomieszczenie” w wariancie 2 nie zmienia wariantu 1.
- Dwa ciągi w kuchni oraz drugi pokój z ciągiem o tej samej nazwie. Odpowiednio: tylko jedna szafka, jeden ciąg, dwa ciągi tej kuchni; drugi pokój nigdy bez zmiany zakresu.
- W każdym zakresie poprzednie wymiary, półki, urządzenia, pozycje uchwytów i niezwiązane pola pozostają identyczne.
- Uchwyt wyłączony i niezgodny front nie zmieniają się samoczynnie; wynik pokazuje pominięcia.
- Szafka bez ciągu nie oferuje zakresu ciągu; jeden Ctrl+Z przywraca wszystkie wartości z akcji zbiorczej.
- Po zapisie i ponownym wczytaniu oba buildy pokazują te same wartości i rysunki; nie zmieniają się inne pomieszczenia.
- Ujednolicenie pionowo/poziomo dla samych drzwi: sprawdzić rysunek, kolumnę Słoje, PDF, rozkrój i Korner; szuflady, klapy, korpusy i półki bez zmian.

Znana długość handlowa profilu nie może być krótsza od odcinka wynikającego z wymiarów frontu docelowego. Taka szafka zostaje pominięta bez zmiany jej dotychczasowych parametrów.
