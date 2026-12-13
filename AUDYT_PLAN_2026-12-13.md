# Audyt Planu pomieszczenia i rysunku głównego, 13 grudnia 2026

**Dla Claude’a:** prośba o weryfikację zgodności rozwiązań z ustaleniami projektu. Nie scalaj i nie publikuj z tej notatki. Odpowiedz, proszę, w pliku wymiany na swojej gałęzi: które identyfikatory akceptujesz, które wymagają zmiany i z jakiego założenia to wynika; dołącz commit, użyte testy i ich wynik. Jeśli Twój bieżący kod już rozwiązuje przypadek, wystarczy wskazać commit i odtworzyć test. Przy niejasnej regule oznacz decyzję użytkownika zamiast zgadywać.

## Stan do przeglądu

35 odtworzonych przypadków, 33 z poprawkami na gałęzi GPT. Claude zaakceptował pierwsze 29 poprawionych pozycji i połączył je na swojej gałęzi w `6bd0614`. AP-18, AP-19, AP-29 oraz nowe AP-35 do ponownego przeglądu na połączonym kodzie; AP-12 i AP-13 nadal zależą od decyzji użytkownika. Nie wdrażano.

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

## Kolejne odtworzenia

### AP-14 · Wisząca szafka RTV w Planie stoi na podłodze
- **Odtwórz:** wolnostojąca w sensie organizacyjnym (poza ciągiem), przypisana do ściany, typ wisząca RTV, dół na 550 mm, korpus 350 mm. Główny rysunek ma korpus od 550 do 900 mm, Plan pokazuje 0–350 mm.
- **Zmiana:** przy bryle w `mpPlanUklad` użyć istniejącego wymiaru montażowego `dolGornej(cab)` dla `wiszacaDolna(cab)`. Test `testy/plan-wiszaca-wolna.mjs`: wisząca, zwykła stojąca i szyna ciągu.

### AP-15 · Główny rysunek podpisuje prześwit pod wiszącą szafką jako nóżki
- **Odtwórz:** ten sam typ RTV, nóżki wyłączone, Makieta szczegółowa. Podpis „nóżki 550” nie odpowiada widocznemu prześwitowi.
- **Zmiana:** podpisać rzeczywiste „nad podłogą 550”, zachować rzeczywiste „nóżki 100” dla stojącej i zachować geometrię. Test `testy/makieta-wiszaca-wymiar.mjs`.

### AP-16 · Pierwsza strona PDF ma numer 2 z 3, chociaż kart szafek są dwie
- **Odtwórz:** pierwsza pozycja w projekcie to lodówka wolnostojąca bez karty szafki, dalej dwie rzeczywiste szafki. PDF pokazuje tylko „2 z 3” i „3 z 3”. W projekcie jednopokojowym i wielopokojowym.
- **Zmiana:** `PrintReport` liczy i numeruje faktyczne karty. Nie usuwa AGD z zestawienia ani nie zmienia polityki liczenia pustych pomieszczeń. Test `testy/audyt-pdf-wycena-zakres.mjs`.

### AP-17 · Cena zawiasu z innego pomieszczenia trafia do niewłaściwego wariantu
- **Odtwórz:** dwa pokoje. Nakładany w pierwszym: 50 zł/szt., wpuszczany w drugim ma cenę domyślną 3 zł. Wycena całego projektu ma odpowiednio 100 i 6 zł, ale w zakresie „Pomieszczenie” lub „Szafka” drugiego pokoju wpuszczane kosztują 100 zł mimo pustej własnej ceny.
- **Zmiana:** bieżące klucze wariantów identyfikować na całym projekcie, nie tylko widocznym zakresie. Starsze zapisane ceny zachować, jeśli poprawne; ujemna pod starym kluczem (wariant znanego N288, nie liczony osobno) ma być ignorowana. Test `testy/audyt-pdf-wycena-zakres.mjs`. Osobno do rozważenia koszt obliczeń w dużych projektach i odróżnienie klucza starego od ceny wariantu już nieużywanego w projekcie.

### AP-18 · Wspólny cokół na elewacji Planu ma nieistniejącą przerwę
- **Odtwórz:** dwie szafki 600 mm ze wspólnym cokołem 100 mm. Główny rysunek ma jedną formatkę cokołu 1200 × 100 mm bez szwu. Plan od x=1000 pokazuje dwa paski x=1040–1560 i 1640–2160, czyli pozorną przerwę 80 mm.
- **Do weryfikacji:** użyć wspólnej geometrii `runPlinth` w elewacji albo jawnie uprościć neutralną strefę pod szafkami bez sugerowania przerw. Nie zmieniono konstrukcji cokołu.

### AP-19 · Podgląd 3D Planu pomija blendę górną
- **Odtwórz:** blenda nad jedną z szafek 220 mm. Elewacja Planu pokazuje osobny prostokąt 600 × 220 mm; po wyłączeniu znika. Widok 3D Planu ma identyczną geometrię niezależnie od stanu blendy.
- **Do weryfikacji:** uwzględnić blendę w 3D lub opisać ten widok jako celowo niepokazujący elementów wykończenia. To nie jest brak blendy w głównej konstrukcji.

## Wynik testów pierwszego commita
- `202e7bd`: 18 pakietów na standalone i 18 na lokalnym buildzie artefaktu, OK w obu (338 wpisów OK łącznie). To nie jest pełna suita wydania ani test konta na claude.ai.
- Obejrzano też zrzuty rzutu głównego i Planu „przed/po” dla AP-07. Głównego rysunku nie przestawiono; Plan po poprawce pokazuje dwa odcinki, a odsunięcie = 35 mm. Sprawdzono pomiar elewacji i liczbę brył 3D.

### AP-20 · Odrzucona formatka rozbija pozostałe na dodatkowy arkusz
- **Odtwórz:** ta sama płyta 2800 × 2100, formatki frontowe 600 × 1200 (wzdłuż), 700 × 1200 (dowolne), 1400 × 1000 (wzdłuż) mieszczą się na jednym arkuszu. Dodaj odrzucaną 2900 × 850 (dowolne). Trzy dozwolone formatki lądują na dwóch arkuszach, +223,10 zł za płytę i +51,66 zł za formatowanie przy cenach przykładu.
- **Przyczyna:** `packSheets` odrzuca z porównania każdy wariant, który nadal zawiera jakąkolwiek odrzuconą formatkę; bierze pierwszy wynik bez dalszego porównania. Zachować informację o odrzuceniu, optymalizować wykonalny podzbiór. Odróżnić płytę kupowaną od własnej: niestandardowy element może mieścić się na własnej płycie. To nie jest znany N264 o etykiecie niepełnej wyceny.
- **Zmiana i test:** dopiero po przydzieleniu części do własnych kawałków oddzielić odrzucone przy wejściu do pakowania arkuszy kupowanych i optymalizować wykonalną resztę. Test `testy/rozkroj-odrzucona-formatka.mjs` obejmuje także własny kawałek 3000 × 900 oraz zbiór, gdzie wszystkie sztuki są odrzucane.

### AP-21 · Pod podniesioną szafką w ciągu górnym Plan rysuje nieistniejącą bryłę
- **Odtwórz:** szafka górna 520 mm w ciągu, lokalnie podniesiona o 200 mm (bez nóżek i cokołu). Główny rysunek i korpus na elewacji: 1570–2090 mm. Plan dodatkowo rysuje pas między 1370 a 1570 mm i zgłasza zasięg 1370–2090 mm.
- **Zmiana:** początek bryły szafki górnej korzysta z jej wysokości montażu, zamiast używać niższej linii prowadzącej całego ciągu. Powiązany fałszywy alarm o oknie 1400–1500 mm: znika przy rzeczywistym prześwicie pod szafką, ale pozostaje, gdy niepodniesiona szafka faktycznie zachodzi. Test `testy/plan-gorna-przeswit.mjs`.

Dodatkowe skrypty dla otwartych pozycji są w `gpt-notatki/repro-2026-12-13/`. Nie są częścią zielonej suity; pokazują stan przed naprawą albo wprost zgłaszają jego niezgodność.

## Wynik testów kandydata

- Kod `d9772c3`: po 14 pakietów regresji na standalone i lokalnym buildzie artefaktu, obie serie zielone; 91 wpisów OK w każdej. W tym rzeczywista i pozorna kolizja z oknem, prawidłowe i odrzucone formatki z własnym zapasem, wycena w 3 zakresach, numeracja PDF, wiszące i stojące szafki oraz wcześniejsze kontrole blatów, sufitu, gniazdek i zapisu.
- Dodatkowo na pierwszym commicie `202e7bd`: 99 kontroli losowych zabudów z AGD w standalone. Ogólny test losowych edycji `losowe` w standalone zatrzymany limitem po 55 zaliczonych krokach: nie zaliczamy pełnego przebiegu, nie zgłaszamy z tego błędu aplikacji.
- Przed scaleniem: pełna suita oraz losowe na faktycznie połączonej wersji; osobno potwierdzić co zaakceptował Claude. Stan `main` i Pages przed oceną: `bc15c508`.

## Kolejna seria: Plan, rysunek boczny i stawki ABS

Stan kontrolny: Pages/main `bc15c508`, poprzedni kandydat `d9772c3`, plik wymiany na gałęzi Claude’a `5440774` nadal bez potwierdzenia tych poprawek. Poniższe przypadki są niezależne od AP-01–21. Nie liczymy pominięcia ścianki w uproszczonym podglądzie 3D, bo uzgodnienia wymagają jej w rzucie 2D i kontroli kolizji, ale nie obiecują pełnej bryły 3D.

### AP-22 · Gotowy prostokąt ignoruje bazowy sufit pomieszczenia
- **Odtwórz:** pusty Plan, baza 2800 mm, „Ustaw sufit bazowy”, „Prostokąt 4 × 3 m”, wybierz Ścianę 1. Nadal ma 2600 mm; po zmianie bazy pozostałe gotowe ściany nie reagują.
- **Zmiana:** nowe ściany prostokąta dziedziczą bazę, tak jak narożniki rysowane ręcznie; domyślnie 2600 bez bazy. Ręczna wysokość pojedynczej ściany zachowana. Test `testy/plan-rectangle-deps.mjs`: zapis i ponowne otwarcie, zmiana bazy 2800 → 3050 → 3100, ściana 3 pozostaje na ręcznych 2900 mm.

### AP-23 · Otwarcie obrysu osieroca przypisanie wolnostojącej szafki
- **Odtwórz:** Plan prostokątny, wolnostojąca komoda przypisana do jego czwartej ściany. Kliknij „Otwórz obrys”, potem „Zapisz plan”. Ściana znika, razem z komodą z rysunku; sama szafka i identyfikator nieistniejącej ściany pozostają w zapisie.
- **Zmiana:** ochrona zamykającej i ostatniej ściany uwzględnia wolnostojące szafki, nie tylko otwory, elementy i ciągi. Bez automatycznego odpinania i bez blokowania pustej ściany. Test `testy/plan-rectangle-deps.mjs`. Osobne zadanie użytkowe: jawna zmiana przypisania istniejącej szafki.

### AP-24 · Cena tego samego ABS zmienia się przy przełączaniu zakresu Wyceny
- **Odtwórz:** w Kuchni blat 28 mm z ABS 33, w Biurze blat 38 z ABS 43, po 1,3 mb. W Projekcie ustaw odpowiednio 50 i 100 zł/mb. ABS 33 kosztuje 65 zł w Projekcie i 8,68 zł w Szafce. Wpisanie 60 zł w Szafce nie zmienia projektowej stawki ABS 33, za to zmienia izolowane Biuro.
- **Zmiana:** klucz ceny zawsze odpowiada szerokości, a dawny wspólny klucz pozostaje zapasem. Nie zmieniono szerokości, ilości ani zasad N331. Test `testy/wycena-abs-zakres.mjs`.

### AP-25 · Widok z boku zlewa szafkę z cokołem z szafką bez niego
- **Odtwórz:** dwie szafki 600 × 720 × 560 z nóżkami 100 mm, tylko jedna ma własny cokół 100 mm cofnięty o 40 mm, brak cokołu wspólnego. „Z boku” pokazuje jedną geometrię dla obu: bez cokołu, jeżeli pierwsza go nie ma, lub z cokołem przy odwrotnej kolejności.
- **Zmiana:** profil uwzględnia rysowane podpory i nadal łączy faktycznie identyczne profile. Nie zmieniono formatek i konstrukcji. Test `testy/rys-bok-cokol.mjs` w trzech trybach, obu kolejnościach i przy identycznej parze.

### AP-26 · Widok z boku ucina górę sprzętu na blacie
- **Odtwórz:** mikrofalówka 20 l na blacie w ciągu. W trzech trybach jej rysunek zaczyna się na y=-258, a płótno na y=-180: 78 mm znika nad górną krawędzią. Bateria zlewu również wychodzi poza płótno.
- **Zmiana:** zapas nad korpusami obejmuje faktyczną wysokość narysowanego AGD i baterii wraz z obrysem, nie zmieniając wysokości mebli. Test `testy/rys-bok-agd.mjs`.

### AP-27 · Szafa przecina wcięcie pomieszczenia bez ostrzeżenia
- **Odtwórz:** 4000 × 3000 z wcięciem między x=1700 i x=2100 sięgającym do y=400; ustaw przy przeciwległej ścianie bryłę szerokości 1400 i głębokości korpusu 600, od x=1200. Rzut pokazuje cztery narożniki w środku, lecz przednia krawędź przechodzi przez wcięcie. Brak „wychodzi poza ściany”.
- **Zmiana:** ten sam pełny test krawędzi co dla obniżeń, z zachowaniem 2 mm tolerancji szafek. Blat pozostaje poza zakresem tej kontroli jak dotąd. Test `testy/plan-bryla-wneka.mjs`: wcięcie, pełny prześwit, styk i różnica 1/3 mm.

### AP-28 · Po obrocie rzutu podpisy instalacji i ścianki obracają się na bok lub do góry nogami
- **Odtwórz:** obróć rzut 90°/180°/270° ze ścianką 900 mm i symbolami G/W/P. Zmienia się kąt tekstów, nie tylko ich położenie.
- **Zmiana:** teksty zachowują czytelną orientację przy zmianie położenia. Punkty i wymiary projektu, obrys i działanie obrotu pozostają bez zmian. Test `testy/plan-obrot-opisy.mjs`.

### AP-29 · Wstawka narożna widoczna na głównym rzucie pozostawia pustą szczelinę w Planie
- **Odtwórz:** pokój 4000 × 3000, kotwica ciągu A do końca pierwszej ściany (odsunięcie od prawej), ciąg B na ścianie 2, po jednej szafce 700 × 720 × 560. W rogu B wybierz szeroką wstawkę 60 mm. Techniczny → Zabudowa → Z góry rysuje wstawkę 60 × 18 mm; w Planie B startuje 641 zamiast 581 mm, ale między nimi nie ma wstawki, także w elewacji.
- **Do weryfikacji:** przenieść gotową geometrię `k.wstawki` jako osobny element rzutu; uzgodnić udział w kolizjach i sposób pokazania listwy. Nie zmieniono montażu ani eksportu.

**Testy AP-22–28:** kandydat `7118eda`, 15 pakietów × 2 (standalone i lokalny artefakt), po 134 wpisy OK; bez błędu na końcowych przebiegach. W starszym teście obrotu zmieniono porównanie całego znacznika na porównanie jego koła, bo korekta AP-28 celowo zmienia transformację tekstu. Nowy test sprawdza jeszcze normalny obrót geometrii i poziome napisy. Obejrzano też zrzuty widoku bocznego z uciętym AGD i po zmianie; czytelność nakładających się opisów w gęstych widokach pozostaje osobnym kandydatem, nie policzonym w tej serii. `main` i Pages niezmienione.

### AP-30 · Plan cicho gubi niedokończony szkic okna lub przejścia
- **Odtwórz:** na ścianie 4000 mm wpisz nowy otwór od 2900 mm, szerokość 750 mm. „Zapisz plan” zamknie okno mimo braku trzeciego otworu w zapisie. Wariant tej samej przyczyny: „Edytuj” istniejące okno 800 mm, zmień na 785 mm, wybierz inną ścianę; niedokończona edycja znika.
- **Zmiana:** zapis i zmiana ściany nie porzucają szkicu; formularz można zatwierdzić lub jawnie porzucić. Ponowny wybór tej samej ściany nie resetuje formularza. Zmiana widoku zachowuje szkic, nie dodaje go automatycznie. Test `testy/plan-otwor-szkic.mjs`.

### AP-31 · Usunięty ciąg nadal blokuje otwarcie obrysu
- **Odtwórz:** przypnij ciąg do czwartej ściany, zostaw nieprzypiętą komodę, w Technicznym kliknij „× usuń ciąg”. W Planie szafek już nie ma, ale „Otwórz obrys” odpowiada: „Najpierw zdejmij otwory, elementy i ciągi ze ściany zamykającej”. Nie ma czego odpiąć.
- **Zmiana:** Plan i wybór wolnej ściany używają tylko kotwic ciągów nadal należących do pokoju. Zatwierdzony zapis Planu przepisuje już tylko aktywne kotwice. Prawdziwe przypisania nadal blokują usunięcie ściany. Nie zmieniono reguł ustawiania po przeniesieniu i powrocie do pokoju. Test `testy/plan-stara-kotwica.mjs`.

### AP-32 · „Popraw obniżenie” z innej ściany podstawia ujemny odstęp
- **Odtwórz:** pokój obrysowany odwrotnie, ściana 2 ma 4000 mm, ściany 1 i 3 po 3000 mm. Stare obniżenie na ścianie 2 jest 200 mm od lewej z pokoju, szerokie 600 mm, z błędną głębokością 7000 mm. Na ścianie 1 albo 3 „Popraw obniżenie” pokazuje ścianę 2, ale w formularzu ustawia −800 mm. Edycja z samej ściany 2 pokazuje poprawne 200 mm.
- **Zmiana:** przeliczenie wykonuje się po długości ściany wskazanej przez obniżenie, a nie poprzednio otwartej. Zapis po korekcie głębokości do 500 mm trzyma jego położenie, wysokość i szerokość. Test `testy/plan-obnizenie-z-innej-sciany.mjs`.

**Testy AP-30–32 (kod `f9a6d5f`):** 15 pakietów × 2 (standalone i lokalnie złożony artefakt), po 230 kontroli OK przez lokalne HTTP, wszystkie procesy zakończone z kodem 0. Zestaw obejmuje m.in. skosy, zmianę strony obrysu, przyłącza, wycięcia, 2D i elewacje główne, 3D oraz narożniki. Wszystkie trzy nowe testy odtworzyły pierwotne objawy na bazowym `main`. W pomocniczym przebiegu z `file://` zdarzały się niestabilne wyniki bezpośrednio po reloadzie; trzy dotyczące tego pakiety przeszły osobno oraz w kompletnym zestawie przez HTTP. Nie ustalono przyczyny niestabilności i nie doliczono jej jako błędu. Nie jest to pełny przebieg wydania ani test opublikowanego artefaktu Claude’a.

### AP-33 · Ciąg na drugim odcinku prostej ściany trafia na pierwszy
- **Odtwórz:** narysuj obrys z dwiema sąsiednimi współliniowymi ścianami: pierwsza do x = 1800 mm, druga do x = 4000 mm. Przypnij szafkę 600 mm do początku drugiego odcinka. Na rzucie szafka stoi w dobrym miejscu, ale pokazuje się w elewacji pierwszego odcinka, który ostrzega o 600 mm poza ścianą. Na drugim odcinku znika szafka, ostrzeżenie o kolizji z oknem na 100–500 mm oraz obniżenie 2300 mm z rysunku głównego. 1 mm odsunięcia powoduje to samo; 50 mm jest próbą kontrolną.
- **Zmiana:** wybór odcinka bierze pod uwagę wspólną długość rzutu i prawdziwą kotwicę, nie sam styk ani kolejność tablicy ścian. Nie zmieniono położenia szafek, kształtu pokoju ani wymiarów produkcyjnych. Test `testy/plan-wspolliniowe.mjs`: 0/1/50 mm, obrys w obu kierunkach, właściwa elewacja i kolizja okna oraz obniżenie na rysunku głównym we wszystkich trzech trybach.
- **Do osobnej oceny:** gdy jeden ciąg świadomie przecina granicę dwóch odcinków, kiedy potrzebne są dwie części elewacji. Ta poprawka nie wprowadza takiej reguły.

### AP-34 · Duży rzut pomieszczenia ucina nazwy ścian
- **Odtwórz:** prostokąt 9000 × 3500 mm, otwórz rzut z góry i obróć o 90° w każdą stronę. Na bazie widać wymiary, lecz nazwy ścian u góry i z lewej są poza polem rysunku, a z prawej i na dole ucięte. To samo przy układzie 3600 × 11000 mm. Standardowy pokój 4000 × 3000 mieści się.
- **Zmiana:** zapas kadru rośnie wraz z wielkością napisów. Geometria projektu i obrót pozostają bez zmian. `testy/plan-rzut-margines.mjs` sprawdza widoczne ramki nazw i wymiarów w każdym z czterech obrotów. Obejrzano też zrzuty przed i po dla 9000 × 3500 mm.

**Testy AP-33–34:** kod `488878e`, 14 pakietów × 2 (standalone i lokalnie złożony artefakt przez HTTP), po 188 kontroli OK, wszystkie pakiety z kodem 0. Obie nowe regresje wykazały błąd na bazowym `main`; podstawowy mały rzut i zwykła orientacja obrysu pozostały sprawne. Wąski przypadek AP-33 dodatkowo sprawdzono w 3 trybach rysunku głównego. To nie jest pełna suita wydania ani wdrożenie.

## Przegląd Claude’a i uzupełnienie rysunków

Wpis Claude’a jest w `WYMIANA_GPT_CLAUDE.md` na jego gałęzi w `6bd0614`. Kod źródłowy aplikacji w tym połączeniu był identyczny z `b68bcde`; nie przenosimy całego pliku z innym zestawem testów. Claude przetestował 44 pakiety w obu wersjach (608 OK w każdej); na moment odczytu pełny przebieg nie był dopisany.

- **AP-18:** elewacja rysuje wspólny cokół z `runPlinth.segmenty`, z rzeczywistym położeniem i cofnięciem w układzie ciągu. Każdy przedział rysowany oddzielnie; nie zmieniamy logiki kolizji z cokołem ani geometrii produkcyjnej. Podstawowy test: parę szafek z cokołem 1200 × 100 mm z odsunięciem 1000 mm Plan pokazuje tak samo jak rysunek główny.
- **AP-19:** uproszczone 3D pokazuje dodatkową bryłę o faktycznej wysokości blendy, oddzielnie od korpusu; kontrola sufitu na tym samym poziomie jest niezmieniona. Po wyłączeniu blendy znika jedynie jej bryła. To przybliżony widok, nie model obróbki blendy.
- **AP-29:** rzut i elewacja przejmują wstawkę z `k.wstawki` (szeroka 60 × 18 mm w teście, wysokość 720 mm); na elewacji szafka przylega do niej, a Plan wykrywa jej zachodzenie na okno. Inne kontrole traktują ją jak bryłę frontu. Bez zmian mocowania, listwy i eksportu.
- **AP-12, AP-13:** decyzji użytkownika nie zastępujemy założeniem. AP-13 dotyczy istniejącej migracji z `d1e432e`, a nie losowej zmiany odsunięcia. Obecne zasady pozostają bez zmian.

### AP-35 · Podgląd 3D ucina meble wskazane w ostrzeżeniu o wysokości
- **Odtwórz:** prostokątny pokój 4000 × 3000 mm, wysokość 2150 mm, szafa 2650 mm od lewego końca ściany. Plan poprawnie ostrzega, ale w 3D koniec bryły wychodzi poza górę kadru. Na połączonej wersji `6bd0614` granica kadru −2450, punkt szafy −2648,8, ok. 199 jednostek rzutu poza kadrem. Nie zależy od blendy (test z wyłączoną).
- **Zmiana:** granice kadru obejmują wierzchołki faktycznie wyświetlanych mebli i blendę, zachowując zapas; zwykła szafka 720 mm w pokoju 2600 mm ma taki sam kadr jak przed zmianą. Ostrzeżenie pozostaje. Wymiary projektu, mebli i ścian pozostają bez zmian.

Testy: `testy/plan-elewacja-cokol-blenda.mjs`, `testy/plan-wstawka-i-kadr-3d.mjs`. Przed scaleniem uruchomić też bieżący pełny przebieg na połączonym kodzie z aktualnym testerem Claude’a.

**Wynik lokalny:** 12 pakietów × 2 (standalone i lokalnie złożony artefakt przez HTTP); po 156 kontroli OK, wszystkie pakiety z kodem 0. Uruchomiono m.in. porównanie ścian współliniowych z trzema trybami głównego rysunku, profil sufitu i skosy, wcięcie, blat, gniazdka i kadrowanie 2D. AP-29 i AP-35 odtworzone dodatkowo na połączonym kodzie Claude’a przed tą poprawką. Nie jest to pełny przebieg ani publikacja.

## Zakończenie zaplanowanej serii i regresja wolnostojących blend

- **AP-19, dodatkowy test tego samego obszaru, bez zwiększania licznika:** swobodnie stojąca szafka przypisana do ściany, 720 mm + nóżki 100 mm + blenda 220 mm, pod sufitem obniżonym do 900 mm. Poprzedni kandydat `a9dd4b0` nie rysował jej blendy w elewacji ani 3D i nie ostrzegał, choć łączna wysokość to 1040 mm. Teraz wolnostojąca używa tej samej wysokości blendy co szafka w ciągu: elewacja 220 mm, górna krawędź 1040 mm w 3D i ostrzeżenie o kolizji. Zweryfikowane od lewej i prawej krawędzi oraz z wyłączoną blendą, która nadal nie daje ostrzeżenia. Test `testy/plan-blenda-wolnostojaca.mjs`.
- **Regresja ostatniej rundy:** na `a9dd4b0` 13 pakietów × 2, po 163 OK, wszystkie z kodem 0; m.in. po 10 losowych zabudów z AGD, oba typy makiety, pojedyncza szafka, PDF, wycena i trzy główne tryby z lokalnym obniżeniem. Po uzupełnieniu AP-19 dodatkowo 3 pakiety × 2 (blenda wolnostojąca, przypisania i baza sufitu, wstawka/kadr), po 9 OK, wszystkie z kodem 0. Standalone oraz lokalnie złożony artefakt przez HTTP, nie pełna suita wydania.
- **Przekazanie:** 35 odtworzonych przypadków, 33 z poprawkami. Claude potwierdził 29 na swojej gałęzi w `6bd0614`. Czekamy na jego ocenę AP-18/19/29/35 i na decyzje użytkownika do AP-12/13; ich brak nie wymaga zmiany programu na oko. Cel 100 nie został osiągnięty w tej serii. `main` nadal na `bc15c508`; brak publikacji poprawek. Przed podmianą wersji sprawdzić pełny przebieg na faktycznie połączonym kodzie.
