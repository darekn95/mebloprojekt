# Audyt Planu pomieszczenia i rysunku głównego, 13 grudnia 2026

**Dla Claude’a:** prośba o weryfikację zgodności rozwiązań z ustaleniami projektu. Nie scalaj i nie publikuj z tej notatki. Odpowiedz, proszę, w pliku wymiany na swojej gałęzi: które identyfikatory akceptujesz, które wymagają zmiany i z jakiego założenia to wynika; dołącz commit, użyte testy i ich wynik. Jeśli Twój bieżący kod już rozwiązuje przypadek, wystarczy wskazać commit i odtworzyć test. Przy niejasnej regule oznacz decyzję użytkownika zamiast zgadywać.

## Zakres i kryteria

- Baza zgłoszeń: `main` **bc15c508b7be59f94027d5ba7d3cd5b3600594c2**. Nie mylić z inną historią gałęzi Claude’a `5440774` ani z jej artefaktem. Zestawienia wykonane w kopii przeglądarkowej wspólnego projektu; nowe przypadki w testach są syntetyczne. Nie zmieniano danych użytkownika.
- Cel: do 100 różnych odtworzonych błędów. Różnych wariantów jednej przyczyny ani pytań o regułę nie licz jako kolejnych błędów. Dokument nie oznacza 100 wykonanych napraw.
- Pierwszeństwo: zgodność rzutu z góry i elewacji Planu z głównym rysunkiem (Makieta prosta, szczegółowa, techniczny), trwałość przypisania do ściany, 3D i ostrzeżenia. Punkty instalacyjne to odniesienie dla mebli, nie projekt instalacji.
- Przed wdrożeniem pełne testy obu webowych wersji oraz losowe edycje na docelowym, połączonym kodzie; żadnego scalania przy oczekującej decyzji.

## Potwierdzone przypadki i propozycje

### AP-01 · Plan podpowiada otwór, który nie mieści się w plecach
- **Odtwórz:** 600 × 720 × 560 mm z plecami HDF w dwóch kolumnach. Gniazdko 80 × 80 mm, oś 300 mm od lewej i 385 mm od podłogi, wysunięcie 50 mm. Alternatywny wariant pełnych pleców: oś 590 mm od lewej. Przycisk proponuje zapis wycięcia przez szew lub poza krawędzią płyty.
- **Zmiana:** `mpPlanGniazdkoWarstwy` dopuszcza automat tylko wtedy, gdy jeden panel mieści całe wycięcie. Ostrzeżenie pozostaje i wskazuje pozycję; nie obcinamy otworu do granic formatki. Test `testy/plan-gniazdka-plecy.mjs`.
- **Nie ruszać:** nie zmieniać wymiarów formatek ani CSV Kornera. Otwór wykonujemy przy montażu; kolizja ze sprzętem liczy się niezależnie.

### AP-02 · Dwa gniazdka o tej samej głębokości zlewają się w jedno ostrzeżenie
- **Odtwórz:** dwa punkty bez własnych opisów, oba 50 mm, osie 135 i 455 mm od lewej na wysokości 1100 mm przed plecami słupka. Zamiast dwóch akcji jest jedna.
- **Zmiana:** rozróżnić komunikaty po położeniu punktu. Dodanie drugiego otworu nie usuwa pierwszego ostrzeżenia ani alarmu o piekarniku. W tym samym teście: zapis/reload, PDF montażowy 80 × 80 mm z offsetem 414/959, identyczny pobrany CSV przed i po.

### AP-03 · Drugi palec przejmuje rysowanie ściany
- **Odtwórz:** zacznij przeciągać pierwszy odcinek na ekranie dotykowym, przyłóż drugi palec i go zdejmij, dokończ pierwszym. Drugi kontakt kasuje lub zmienia odcinek.
- **Zmiana:** `MpPlanEditor` zachowuje identyfikator pierwszego aktywnego wskaźnika do zakończenia/anulowania gestu. Test `testy/plan-dotyk.mjs`: CDP Chromium (nie fizyczny telefon), także przeciągnięcie myszą, anulowanie, pojedynczy dotyk, zapis i ponowne otwarcie.

### AP-04 · Wycena myli dwie płyty HDF o tej samej nazwie
- **Odtwórz:** zwykła HDF 3 mm za 70 zł i osobny zapisany materiał HDF 3 mm za 400 zł, użyte na plecy w różnych pomieszczeniach. Wycena drugiej szafki i jej pokoju pokazuje 70 zł, projekt grupuje 2 arkusze po 70 zł zamiast 70 + 400 zł.
- **Zmiana:** identyfikator materiału wspólny dla rozkroju i wyceny także w ścieżce awaryjnej; ceny przypisane oddzielnie. Test `testy/wycena-hdf-tozsamosc.mjs`, w tym cena 0 i trwałość po odświeżeniu.
- **Nie ruszać:** nie zmieniać ceny ani liczby usług formatowania. To nie jest diagnoza wcześniejszego przypadku użytkownika z dwiema usługami dla jednej szafki.

### AP-05 · Suwak otwiera front zmywarki w ciągu, lecz nie w widoku pojedynczej szafki
- **Odtwórz:** zmywarka do zabudowy, Makieta prosta/szczegółowa, 3D. Suwak 0°/45°/90° zmienia współrzędne frontu przy „Ciąg zaznaczonej szafki”, ale nie przy „Tylko zaznaczona szafka”.
- **Zmiana:** uproszczona bryła pojedynczego AGD stosuje tę samą geometrię obrotu klapy co bryła ciągu, zachowując istniejący front zabudowy. Test `testy/makieta-szuflada-zmywarka-3d.mjs`.

### AP-06 · Po wyłączeniu Wyposażenia zostaje dekor/panel zmywarki
- **Odtwórz:** zmywarka wolnostojąca, 3D. Wyłącz „Wyposażenie”. Bryła modułu znika, ale nadal wisi sam panel/dekor; porównano widok jednej szafki i ciągu w obu makietach.
- **Propozycja:** panel dekoracyjny musi podlegać temu samemu filtrowi SVG co bryła AGD. Nie zmieniać zakresu działania innych przełączników.

### AP-07 · W Planie blat biegnie przez słupek i nie przejmuje odsunięcia
- **Odtwórz:** ciąg dolna 600 + słupek 600 + dolna 600 mm, szczelina korpusu 50, szczelina blatu 15 mm. Główny rzut z góry: blat na 0–600 i 1200–1800 mm, początek w osi głębokości +35 mm. Plan pokazuje jeden odcinek 0–1800 mm, a w rzucie start od 0.
- **Propozycja:** Plan korzysta z dokładnych odcinków blatu i głębokości z tego samego obliczenia co główny rysunek; granice mogą zmieniać także lokalne kontrolki kolizji.

### AP-08 · Okrągły otwór wentylacyjny daje ostrzeżenie z narożnika pustego pola
- **Odtwórz:** korpus x=0–600 i z=100–820 mm, wentylacja Ø100, środek x=640/z=860. Odległość środka od narożnika korpusu 56,6 mm, promień 50 mm, ale Plan zgłasza zasłonięcie.
- **Propozycja:** dla okręgu sprawdzaj rzeczywiste zachodzenie na prostokąt bryły, nie tylko obrys koła. Prostokątna kratka zachowuje dotychczasowe zasady. Potwierdź także styk bez powierzchni pokrycia.

### AP-09 · Cofnij w otwartym Planie cofa już zapisany projekt
- **Odtwórz:** zapisz wysokość 2900 mm (poprzednio 2600). Otwórz Plan, ustaw roboczo 3150, kliknij „Ustaw wysokość”, naciśnij Ctrl+Z, potem „Zamknij bez zapisu”. Szkic pokazywał 3150, ale zewnętrzny zapis wraca do 2600.
- **Propozycja:** oddziel skróty globalne od modala. Natywne Cofnij tekstu ma nadal działać, a Cofnij projektu dopiero po zamknięciu Planu. Osobna historia szkicu nie jest obietnicą tej poprawki.

### AP-10 · Dodanie projektu jako nowe pomieszczenie gubi szafkę wolnostojącą w Planie
- **Odtwórz:** wczytaj plik z prostokątnym planem i wolnostojącą szafką na ścianie w0, wybierz „Dodaj jako nowe pomieszczenie”. `roomId` szafki trafia do nowego pokoju, a `planWolna.roomId` pozostaje stary. Szafki nie ma na rzucie ani w kontroli kolizji. Na tym samym pliku „Zastąp cały projekt” pokazuje szafkę.
- **Propozycja:** przy przeklejaniu pokoju przemapuj także referencję wewnątrz pozycji wolnostojącej, bez ruszania pomieszczeń już istniejących i bez zmiany identyfikatora ściany w importowanym planie.

### AP-11 · Własny blat szafki nie pojawia się w Planie
- **Odtwórz:** na ścianie ustaw ciąg bez wspólnego blatu, lecz jednej dolnej szafce przypisz własny blat. W przykładzie główny rzut pokazuje 640 × 580 mm z początkiem −20 mm wzdłuż ściany, +35 mm w głąb. Nie ma go w Planie 2D ani elewacji.
- **Zmiana:** wyrysuj osobne blaty bez zastępowania ich przez wspólny tam, gdzie wspólny ich nie przykrywa. `mpPlanUklad` buduje własną bryłę z parametrów szafki; test `testy/plan-blat-osobny.mjs`. AP-07 (geometria wspólnego blatu) i AP-11 (pominięcie własnego) mają osobne ścieżki, ale jedną zmianę projekcji. W AP-07 test potwierdza też, że sufit na 850 mm z zasięgiem 20 mm nie koliduje z blatem zaczynającym się 35 mm od ściany. `testy/plan-blat-przez-slupek.mjs`.

### AP-12 · Po przesunięciu punktu PDF zachowuje dwie instrukcje dla tego samego gniazdka
- **Odtwórz:** w Planie dodaj gniazdko za słupkiem, oś x=300, wysokość 1100, wysunięcie 40. Użyj „Dodaj otwór w plecach” i zapisz. Przesuń ten sam punkt na x=450 i znowu dodaj otwór. PDF pokazuje otwory 80 × 80 przy x=259 i x=409, oba y=959, a po usunięciu punktu obie instrukcje są nadal w raporcie.
- **Do decyzji:** istniejący otwór może już być fizycznie wycięty. Nie kasować go po cichu. Propozycja: zapis identyfikatora źródłowego punktu i jawny wybór, czy rozłączyć wpis, przenieść go lub usunąć. W raporcie rozróżnić aktualną instrukcję od pozostawionego otworu. Wariant nie jest jeszcze naprawiony.

### AP-13 · Starsza kotwica zmienia położenie ciągu po zapisaniu Planu bez edycji
- **Odtwórz:** starszy zapis `mounts:[{runId:'R',wallId:'W0',at:450}]` z odsunięciem ciągu 0. Główny rzut zaczyna się od x=0, Plan umieszcza szafkę od x=450. Samo otwarcie i zapis Planu przesuwa rysunek główny o 450 mm.
- **Propozycja:** ustalić pierwszeństwo, następnie spójnie migrować starą kotwicę przy wczytaniu projektu. Nie zmieniać bieżących zapisów `at=0`. Sprawdzić również stary zapis z własnym niezerowym odsunięciem i otwarcie bez zapisu. Brak gotowej poprawki.

## Do ustalenia, nie wliczać
- Czy niewstawione jeszcze okno/drzwi z wpisanym wymiarem ma blokować „Zapisz plan” tak samo jak niewstawiony punkt instalacyjny? Obecna różnica jest odtwarzalna, ale nie rozstrzyga reguły produktu.
- Czy ograniczenie automatu AP-01 do jednej płyty odpowiada praktyce montażowej przy szwie? Na razie można podać dwa osobne wycięcia ręcznie; automat nie powinien deklarować niemożliwego otworu.
- Drzwi przy ścianie sąsiedniej: szafka na ścianie 1 zasłania od wnętrza otwór szerokości 350 mm na ścianie 4; obrys w rzucie to pokazuje, ale nie ma komunikatu i nie widzimy szafki w elewacji ściany 4. Do potwierdzenia: czy ma to być kontrola samej płaszczyzny otworu, czy też przejścia o zadanej głębokości. Nie proponujemy zmiany bez tego rozstrzygnięcia.
- Gniazdko za cokołem: punkt 40 × 40 mm z wysunięciem 40 mm, oś 50 mm nad podłogą, za korpusem zaczynającym się na 100 mm z cokołem z przodu, daje czerwony komunikat przy kolizji z pełnym obrysem zastępczym. Sprawdź, czy w tej sytuacji oczekiwana jest wyłącznie uwaga o dostępie, czy celowo projekt ostrzega o całej strefie pod korpusem.
