# Korpus, wzmocnienia, plecy, blat

Karta „Korpus” i pola korpusu w karcie „Ciąg meblowy”. Wnętrze (poziomy,
kolumny) — `opisy/poziomy.md`; ciąg i narożnik — `opisy/ciagi.md`.

## Co program liczy sam

- **Wymiary**: szerokość, wysokość i głębokość korpusu.
  - Głębokość może zawierać plecy i front („Podana głębokość zawiera plecy / front”) — wtedy korpus jest o nie płytszy. Front odejmuje się, gdy któryś naprawdę wystaje przed korpus (`frontyWystaja`): drzwi i klapy przy frontach nakładanych szafki, szuflady według montażu kolumny / poziomu kolumny („Na korpusie” / „Wewnątrz”), blenda i fix nakładane (audyt GPT N98: liczył się tylko montaż szafki); pole widać też przy szafce wpuszczanej z szufladami na korpusie.
  - Wysokość to korpus. Cokół „pod dnem, w obrysie” mieści się w niej (boki do podłogi, dno nad cokołem). Cokół „pod korpusem” i nóżki dokładają się pod spodem — szczegóły w `opisy/cokol.md`.
- **Złącza korpusu** (każde osobno: wieniec z lewej / z prawej, dno z lewej / z prawej):
  - „między bokami” — płyta między bokami;
  - „na boku” — płyta na czołach boków;
  - brak (szafka pod blatem bez wieńca, szafka bez dna).
- **Szafka pod blatem roboczym** (w ciągu z blatem): wieniec znika, a każda kolumna najwyższego poziomu dostaje parę wzmocnień (znacznik `paraPodBlat` — para idzie razem do nowego najwyższego poziomu i razem znika przy powrocie wieńca; w szafce narożnej także stojąca z przodu, audyt GPT N109).
  - Z przodu: płaskie, 70 mm głębokości, przy licu (domyślnie 70 — użytkownik 2026-11-12; wcześniej 100, zapisane zostają).
  - Z tyłu: stojące, 70 mm wysokości, przy plecach.
  - W szafce narożnej przednie jest pionowe i cofnięte o grubość frontu, a tylne odsunięte o grubość płyty — dochodzi do kątownika.
  - Para zawsze siedzi w najwyższym poziomie, także po zmianach struktury.
- **Wzmocnienie stojące przy plecach** na wysokości szuflady skraca jej NL; to przy licu — wysokość boku skrzynki.
- **Mocowanie wzmocnień** (użytkownik 2026-11-06): poziome, czołowe i tylne — **konfirmaty** przez bok
  albo przegrodę w czoło wzmocnienia, **po 2 na koniec** (wzmocnienie 100 mm: 25 i 75 mm od krawędzi,
  60 mm: 15 i 45; szersze niż 132 mm — jak inne styki, 50 mm od krawędzi, co ok. 200 mm), w planie
  wierceń „konfirmat — wzmocnienie poziome / czołowe / tylne”. Pionowe przy boku (lico do lica) —
  wkręty 4 × 30, 4 na wzmocnienie. Koniec bez boku i przegrody (kątownik w rogu, ścianka wycięcia,
  przelot) — wkręty. W karcie wzmocnienia „Mocowanie: Konfirmaty / Wkręty 4 × 30 / Trójkąty” (wkręty — po 2 na
  koniec, bez planu wierceń). **Trójkąty meblowe** (użytkownik 2026-11-10: „wszędzie opcja na trójkąty” — dla
  wzmocnień prostopadłych do płyty, w technicznym i w makiecie szczegółowej): po 2 na koniec przy boku albo
  przegrodzie, jak przy przegrodzie z wzmocnieniami z obu stron (100 mm: 20 i 60 mm, szersze — 50 mm od krawędzi);
  poziome — pod wzmocnieniem (górne) albo na nim (dolne), czołowe — za nim, tylne — przed nim, zawsze od wnętrza,
  więc dostęp do wkrętów jest przy każdej kolejności montażu. Plan wierceń „trójkąt meblowy — wzmocnienie …”,
  zamówienie „Trójkąt meblarski — wzmocnienia na trójkątach”. Koniec bez boku i przegrody — wkręty, jak przy
  konfirmatach. Wybrane trójkąty przy przegrodzie z drugim wzmocnieniem — bez ostrzeżenia o kolejności.
- **Przegroda z wzmocnieniem tej samej wysokości po obu stronach** (użytkownik 2026-11-08): konfirmatów
  (i wkrętów) przez przegrodę z obu stron nie da się skręcić po kolei — łby drugiej kolumny zasłania
  wzmocnienie pierwszej. Domyślnie **trójkąty meblowe, po 2 na koniec** przy przegrodzie, lewa kolumna
  na 1/5 i 3/5 szerokości wzmocnienia, prawa na 2/5 i 4/5 (100 mm: 20 i 60 / 40 i 80 — wkręty się
  mijają; szersze niż 132 mm — 50 mm od krawędzi, prawa o 10 mm do środka). Ostrzeżenie z przyciskami:
  - „Prawa na 1 konfirmacie” — prawe wzmocnienie na jednym łączniku w środku czoła, lewe na dwóch;
    kolejność montażu (w karcie „Notatka montażowa” i na stronie szafki w PDF): przykręć prawe jednym
    konfirmatem, obróć je na nim (leżące do pionu), zamontuj lewe (łby od strony prawej kolumny), obróć
    prawe z powrotem i przykręć jego prawy koniec;
  - Cofnięcie przegród tak duże, że przegroda ma mniej niż 60 mm (`MIN_PART`) — błąd z przyciskiem „Cofnięcie przegród N mm”
    (`przegrodycof:`, największe, przy którym przegroda ma 60 mm); formatka o wymiarze zero lub ujemnym nie idzie do zamówienia, CSV
    ani rozkroju (audyt GPT N253).
  - **Cofnięcie przegród pionowych od frontu** (`cab.przegrodyCof`, użytkownik 2026-11-22: „brak możliwości manipulowania głębokościami
    przegród pionowych”) — wszystkie przegrody pionowe szafki krótsze o tyle z przodu (formatka, wiercenia od przedniej krawędzi
    przegrody, rysunki); za drzwiami przesuwnymi większe z tego i strefy drzwi (`przegrodyCofOf`). Pole w zakładce Przegroda makiety
    (`przegrody-cof`, „równo z frontem korpusu” / „o grubość frontu”) i w karcie Korpus. Od grubości frontu, przy szufladach
    z frontami wpuszczanymi, fronty idą przed przegrodą do jej środka — między nimi luz „między drzwiami” (`g.between`), a kolumny
    auto dobierają się tak, żeby fronty były równe (`distribute(…, ext)`);
  - „Przegroda niższa” (tylko górne wzmocnienia najwyższego poziomu) — przegroda o grubość płyty niżej,
    nad nią jedno leżące wzmocnienie przez obie kolumny z przodu i z tyłu (tylne stojące kładzie się na
    płask, „Przegroda do góry” przywraca). Formatka „Wzmocnienie poziome nad przegrodą” (długość obu
    kolumn + przegroda), na styku nad przegrodą bez łączników. Przegroda przykręcona do wzmocnień od
    góry — w karcie wzmocnienia „Przegroda N pod spodem”: konfirmaty 7 × 50 przez wzmocnienie w czoło
    przegrody (1 na wzmocnienie 100 mm, w osi przegrody), wkręty 4 × 30 (2) albo trójkąty (po 1 z każdej
    strony, 2/5 i 3/5 głębokości). Górne wzmocnienie, które kończy się na niższej przegrodzie (np. stojące)
    — błąd;
  - „Dwie przegrody, wspólne dno” / „… osobne dna” — dwie przegrody na styku (jak dwa boki), każda
    kolumna na swoich konfirmatach; prawa kolumna z wpisaną szerokością traci grubość płyty;
  - „Tak zostaje (trójkąty)” — informacja zamiast ostrzeżenia.
- **Kolejność montażu** (AGENTS.md, 2026-11-08): każde łączenie sprawdzamy, czy da się je skręcić po kolei
  i czy jest dostęp do łba łącznika; gdy nie — mówimy to i proponujemy rozwiązania (jak wyżej).
- **Tylne wzmocnienie przy wycięciu i rurze** (decyzja użytkownika 2026-10-22):
  - wycięcie tylnego narożnika — wzmocnienie jest krótsze i kończy się na ściance wycięcia;
  - element kolizyjny (rura) — wzmocnienie stoi przed nim i dalej idzie od boku do boku.
- **Plecy**:
  - **HDF** nabijany z tyłu — zszywki / gwoździki; kolor HDF domyślnie jak korpus (2026-11-22) i idzie za korpusem przy zmianie jego
    koloru (`hdfZaKorpusem` w `naprawProjekt`); w makiecie szczegółowej wiersz „Plecy HDF” (paleta, „jak korpus”, „cały ciąg”);
    w makiecie z „Kolorami płyt” plecy widać z przodu przez otwarte wnętrze w ich kolorze o 10 % ciemniej (2026-12-01, `plecyZPrzodu`,
    wariant A); bez nich i w trybie technicznym jasne tło jak dawniej;
  - **HDF we frezie** — wręg od tyłu w bokach, wieńcu i dnie, domyślnie 16 × 3 mm, zlicowany z tyłem; frez równy albo szerszy niż płyta — błąd („równy grubości płyty” / „szerszy niż płyta”) z „Frez 16 mm (domyślny)” (audyt GPT N190);
  - grubość płyty 0 — błąd z „Grubość korpusu / frontów / półek 18 mm”, „Grubość pleców 3 mm” (fronty i półki z płyty korpusu — tylko korpus; audyt GPT N185);
  - **płyta** w środku między bokami albo na zewnątrz — wkręty 3,5 × 30;
  - **brak**.
  - Kolumna może mieć własne plecy („jak szafka / HDF / płyta / brak”).
  - **Szafa szersza niż płyta** (dno / wieniec ponad 2761 mm, #42; decyzja użytkownika 2026-11-22: „najlepiej podwójna przegroda
    na styku” — jedna przegroda z konfirmatami z obu stron się nie da: drugi kawałek zasłania łby): błąd „Dno / wieniec … nie mieści
    się na arkuszu” ma przycisk „Dno i wieniec z kawałków — dwie przegrody na styku” (`dnowienstyk`): na styku kolumn najbliżej
    środka dwie przegrody (`przegrodaPodw`), osobne dna (`przegrodaOsobneDna`) i wieńce (`przegrodaOsobneWience`) — każda przegroda
    skręcona ze swoim kawałkiem konfirmatami, jak bok szafy. Cokół w obrysie za długi na arkusz idzie wtedy też z kawałków stykających
    się pod parą przegród (`cokolKaw`, w 3D też). Bez przegrody — rada „dodaj przegrodę”;
  - **Plecy HDF za duże na arkusz** (np. szafa 2400 × 2500, użytkownik 2026-11-21: „dzielić na przegrodach lub równych półkach, żeby
    łączeń nie było widać”) — błąd formatki ma przycisk „Plecy z kawałków — łączenia na przegrodach i półkach” (`plecykawalki`): każda
    kolumna dostaje plecy HDF jawnie, więc plecy idą kawałkami na kolumnę i poziom, a kawałki stykają się w połowie przegrody i półki
    przez całą szerokość (tam je przybijasz). Szafka bez przegród i poziomów — bez przycisku, rada „dodaj przegrodę albo poziom”.
  - **Cofnięcie pleców** (płyta wewnątrz, opcja do specjalnego zastosowania, domyślnie 0 — równo z bokami): płyta cofnięta o N mm od tyłu boków, półki, przegrody i szuflady o tyle płytsze; za plecami w każdej szafce listwa montażowa (`opisy/zamowienie.md`). Za duże (z płytą ≥ głębokość korpusu) — błąd (użytkownik 2026-10-24).
  - Plecy w środku albo we frezie skracają głębokość półek, przegród i szuflad.
  - Plecy ustawione w kolumnach są zawsze przybijane za korpusem: szafka stoi od ściany o najgrubsze z nich (płyta 18 w jednej kolumnie → 578 mm przy korpusie 560), wszystkie „brak” — przy samej ścianie; zszywki do HDF i wkręty do płyty liczone z obwodu każdej płyty (audyt GPT N73, N81).
- **Konfirmaty na styku płyt**: jeden w połowie, gdy styk jest krótszy niż 132 mm; dłuższy — co ok. 200 mm, min. 2, po 50 mm od krawędzi.
- **Wieniec lub blat z płyty** (`top.mode`): z wysunięciami w lewo / prawo / do przodu / do tyłu; „podana szerokość to” — korpus albo całość z wysunięciami.
- **Blat roboczy** (ciąg z blatem albo własny blat szafki):
  - 38 mm grubości, z arkusza 4100 × 600 albo 4100 × 1200 mm;
  - ciąg dzieli blat na kawałki o długości arkusza, z miejscem na słupki;
  - styki kawałków i róg łączy „Złącze do blatów śrubowe”;
  - w rozkroju się nie obraca, bo przód ma fabryczny profil;
  - ceny arkuszy z faktur użytkownika: 563,99 zł (600) i 1128,22 zł (1200).
- **Blenda nad szafką**: pas nad korpusem o podanej wysokości. Mocowanie (użytkownik 2026-11-15): domyślnie złącza Sevroll Blendo — połówka
  na wierzchu szafki przy licu i na tylnej stronie blendy, co ok. 600 mm (`blendoIle`); opcja „nóżki i klipsy (jak cokół)”
  (`topFiller.mocowanie = "klipsy"`) — nóżki regulowane na wieńcu w przednim rzędzie (tyle co przedni rząd pod szafką tej szerokości),
  wysokość jak blenda, regulacja do sufitu, blenda wpinana klipsami. Obie da się założyć, gdy szafka już wisi.

- **Dwie przegrody na styku** (scalanie „dwie przegrody”, użytkownik 2026-10-29): dwie płyty obok siebie między wieńcem a dnem, każda z własnymi konfirmatami, kołkami i zawiasami (w planie wierceń „Przegroda N — lewa” / „— prawa”). Skręcone ze sobą 4 wkrętami 4 × 30 (przy płycie 16 mm — 4 × 25, żeby nie wyszedł z drugiej): po dwa przy dole i przy górze poziomu, z przodu i z tyłu. Każdy wkręt:
  1. nad kołkiem półki, w jej grubości (łeb zasłania półka), gdy półka jest do 300 mm od dołu / od góry poziomu, 70 mm od krawędzi — wkręcany od strony tej półki;
  2. inaczej (tylko przedni) 20 mm pod dolnym / nad górnym zawiasem na tej parze, w osi zawiasu — w połowie części przykręcanej do boku (80 mm, więc 40 mm od przedniej krawędzi);
  3. inaczej 100 mm od dołu / od góry poziomu, 50 mm od krawędzi.
  Wkręty, które wypadają w tym samym miejscu płyty, są jednym wkrętem (decyzja użytkownika 2026-12-15, WI65-04: „tak jak było
  na rysunkach, gdzie były wkręty ×2 — po prostu po 1”; bez rozstawu zastępczego): niska z półką (np. 300 × 560) — 2 wkręty
  na wysokości półki, z przodu i z tyłu (dolny i górny trafiają w tę samą półkę); płytka (np. 720 × 100) — 2 wkręty, u dołu
  i u góry, w jednej osi głębokości; niska i płytka naraz (240 × 140 z półką) — 1 wkręt. Osie bliżej siebie niż 20 mm
  (`PARA_BLISKO`; decyzja użytkownika 2026-12-16: „Połącz bliskie w 1”) — też jeden wkręt, w środku między nimi: przegroda 720 × 110 —
  2 wkręty 55 mm od przedniej krawędzi (przedni i tylny wypadały 10 mm od siebie), 300 × 150 z półką — 1. W planie wierceń dopisek „jeden wkręt
  zamiast 2 / 4” (przy bliskich: „ich osie wypadają N mm od siebie, wkręt w środku między nimi”), w zamówieniu prawdziwa liczba („dwie przegrody na styku 1×2”, przy kilku parach „1×4 + 1×2”). Kolejność
  montażu: wkręt w grubości półki — wkręcić przed włożeniem półki (łeb zasłania półka). Położenie porównywane na płycie
  (od przodu: `z`, od tyłu: głębokość przegrody − `z`), z dokładnością do 1 mm; osie bliskie, ale nie wspólne (np. przegroda
  110 mm: 50 od przodu i 50 od tyłu, 10 mm od siebie) zostają dwoma wkrętami — pytanie do użytkownika (`DECYZJE.md`).
- **Osobne dna / osobne wieńce** przy dwóch przegrodach na styku (użytkownik 2026-11-08: „jak dwie szafki
  skręcone razem”; przycisk „Dwie przegrody, osobne dna” przy przegrodzie pod blatem i wybór w scalaniu):
  dno (wieniec) w kawałkach „Dno lewe / prawe” („Wieniec lewy / prawy”, przy trzech i więcej — „Dno 1, 2…”).
  Płyta między bokami — kawałki kończą się na przegrodach, para idzie przez szczelinę do spodu dna /
  wierzchu wieńca jak boki, konfirmat przez każdą przegrodę w czoło kawałka (łeb między przegrodami —
  wkręcić przed skręceniem przegród). Płyta na bokach — kawałki stykają się pod / nad parą, każda
  przegroda stoi na swoim (konfirmat od spodu, położenie od lewego końca kawałka). Szafka w L — bez
  podziału. Kolejność montażu przy parze (łby konfirmatów między przegrodami) — w notatce montażowej.

## Co ustawiasz ręcznie

- **Karta „Korpus”**: wymiary, złącza, wieniec / blat z czego i wysunięcia, fronty nakładane / wpuszczane, plecy (rodzaj, montaż, frez, pozycja, materiał).
- **Wzmocnienia** („+ wzmocnienie” w kolumnie):
  - rodzaj: pionowe w licu („trawers”), leżące jak półka albo stojące jak bok;
  - położenie: góra / dół, przy boku;
  - wysokość lub głębokość, odsunięcie od lica albo od tyłu;
  - „skraca drzwi”.
- **Wycięcie tylnego narożnika** (lewego i prawego osobno): szerokość, głębokość, na całą wysokość albo w jednym poziomie, maskownica.
- **Element kolizyjny** (rura, słup): wymiary i położenie, zabudowa z maskownicą. Granicą zabudowy jest tylko przegroda na wysokości elementu (nie z innego poziomu — audyt GPT N112); płyta między poziomami nad elementem to „półka nad” dla zabudowy „do półki” (N113); element przechodzący przez płytę między poziomami albo przez przegrodę (też półkę) — ostrzeżenie z wymiarem otworu (N114) i przyciskami (użytkownik 2026-10-30: „przyciski do dostępnych i sensownych opcji”): „Wycinam otwory w płytach (na formatkach)” (`obstacles[].otwory`: płyty, przez które element przechodzi, dostają wycięcie w nazwie formatki — część wspólna z płytą, z położeniem: „Półka przelotowa — wycięcie 182 × 150 w lewym tylnym rogu”, „… z tyłu, 300 mm od lewej”, „otwór 100 × 80, 200 mm od lewej, 50 mm od tyłu”, kilka — „ + ”; „Przegroda pionowa — wycięcie 100 × 684 z tyłu”; ostrzeżenie staje się informacją z tym samym wymiarem; płyty z wycięciami w różnych miejscach to osobne wiersze — audyt GPT N171–N173; kolizja sprawdzana we wszystkich osiach — N174) oraz przy płycie między poziomami „Płyta nad / pod element (poziom N: X mm, poziom N+1: Y mm)”, gdy element nie idzie przez całą wysokość, a oba poziomy zostają co najmniej 60 mm — oba dostają wysokość na stałe (suma ta sama), dalsze płyty zostają na miejscu (audyt GPT N176). Element bez zabudowy — ostrzeżenie z „Zabuduj element (odgrodź od wnętrza)” (N186); wycięcie narożne bez zabudowy — „Zabuduj wycięcie”. Ścianki zabudowy (też wycięcia) są z płyty półek — jej grubość liczy styki, czoło („przed bokami” = element + 2 × płyta zabudowy), rzuty i 3D (`maskWalls`, audyt GPT N71). Element na całą wysokość przechodzi też przez dno i wieniec (blat): bez otworów — ostrzeżenie „przechodzi przez dno i wieniec — potrzebne w nich: wycięcie …” z „Wycinam otwory w płytach”, z otworami — wycięcie w nazwie formatki („Dno / wieniec — …”, osobno „Dno — …” i „Blat — …”, gdy wymiar inny) i informacja (użytkownik 2026-11-04).
- **Płyty**: grubości i dekory korpusu, frontów, półek, pleców, lustra; arkusz blatu 600 / 1200; „fronty / półki z tej samej płyty co korpus”; usłojenie.

- **Otwory w płycie** (karta „Wycięcia” → „Otwór w dowolnym miejscu”, 2026-12-08). Otwór ma element, wymiary i położenie od lewej i dolnej
  krawędzi; tak samo działa otwór dodany z planu pomieszczenia przy gniazdku za plecami. Wycina się przy montażu: formatka zostaje pełna,
  otwór idzie do notatki montażowej i do PDF. Ten sam panel jest w Makiecie szczegółowej („Wycięcia i kolizje”), lista jest jedna.
  Szczegóły: `opisy/plan.md`, sekcja 7.
- **Notatki na rysunku** (ulepszenie 14, Darek 2026-12-16). Karta „Notatka montażowa” → „+ Dodaj notatkę na rysunku” → klik na
  rysunku szafki z przodu (tryb techniczny). Na rysunku staje żółte kółko z numerem (numer = miejsce na liście). Przy notatce: tekst
  (zapis po wyjściu z pola albo Enter, Esc cofa), „dotyczy formatki” (lista formatek tej szafki albo „—”), „przenieś znacznik” (następny
  klik przenosi), „usuń”. Formatka z notatką ma w karcie formatek znaczek z numerem. Dane: `cab.notatki = [{ id, x, y, tekst, formatka }]`
  — x od lewego boku, y od spodu korpusu (mm), cofanie jak każda zmiana szafki. Zwykła notatka montażowa (`cab.note`) zostaje bez zmian.
  W PDF: znaczniki na obu widokach z przodu, lista „Notatki montażowe” nad formatkami, „(notatka N)” przy formatce, zbiorcza lista na
  stronie projektu. Do pliku Kornera notatki nie idą (Darek 2026-12-17: „Nic — tylko PDF”, `DECYZJE.md`). Notatki na ścianie pomieszczenia — `opisy/plan.md` §2.

## Kontrole i przyciski

- **Wymiary**:
  - szerokość albo wysokość mniejsza niż dwie grubości płyty — błąd;
  - głębokość korpusu zero lub mniej — błąd;
  - wysunięcia blatu zjadają całą szerokość — błąd.
- **Frez pleców**:
  - szerszy niż płyta — błąd;
  - luz większy niż frez — błąd;
  - poza głębokością korpusu — błąd;
  - płytszy niż HDF — ostrzeżenie „plecy wystają za tył”.
- **Kolor HDF inny niż korpus** (użytkownik 2026-11-22) — ostrzeżenie z przyciskami „HDF jak korpus” (szafki dostają kolor
  swojego korpusu) i „Zostaw HDF” (`mat.back.kolorOk`, `hdfInnyKolor`). Zakres do wyboru (audyt GPT N297, decyzja użytkownika 2026-12-07):
  **ta szafka · ten ciąg · to pomieszczenie · cały projekt** — przyciski w jednej linii po napisie „HDF jak korpus:” / „Zostaw HDF:”
  (akcje `hdfkorpus:1|:ciag|:pokoj|` bez sufiksu = projekt). „Ten ciąg” tylko przy szafce w ciągu, „to pomieszczenie” tylko przy kilku
  pomieszczeniach (przy jednym to samo co cały projekt).
- **Szafka płytka**:
  - na styku mieści się jeden konfirmat (poniżej 132 mm) — ostrzeżenie z „Popraw głębokość”;
  - dwa rzędy nóżek nachodzą na siebie — ostrzeżenie.
- **Kolumna otwarta od góry** (bez wieńca i wzmocnienia) — ostrzeżenie z „Dodaj parę wzmocnień pod blat”. Para jest ta sama co przy „Dołóż parę wzmocnień” (w szafce narożnej dwie stojące 60 mm cofnięte o grubość frontu, audyt GPT N167), a płaskie z przodu ma najwyżej tyle, ile jest miejsca przed tylnym stojącym (głębokość korpusu do pleców − płyta; w szafce 80 mm — 62 mm, N166). Tak samo przycisk pary w Strukturze (`geo.paraArg`).
- **Wzmocnienie poza korpusem** (ręcznie wpisana wysokość większa niż poziom, głębokość z odsunięciem większa niż korpus do pleców) — błąd z największą wysokością / głębokością / odsunięciem (audyt GPT N72) i przyciskami: „Wzmocnienie N: X mm” (wysokość), „Wzmocnienie N: głębokość X mm” (płaskie; przy stojącym z tyłu na tej samej wysokości — do niego), „Wzmocnienie N: X mm od krawędzi” — tylko te, które naprawdę usuwają błąd (N166).
- **Pionowe wzmocnienie przecina półkę** (stoi przy boku od wieńca w dół i dochodzi do półki w tej samej głębokości) — błąd z „Wzmocnienie N: X mm” (najwyższe, które kończy się nad półką; od 60 mm) albo radą „przesuń półkę” (audyt GPT N100). Wzmocnienia — także pionowe — są z płyty korpusu i tak też wyglądają na rysunkach (N101; wcześniej pionowe miało kolor półek).
- **Szafka pod blatem ciągu z wieńcem** albo bez wieńca i bez wzmocnień — ostrzeżenie z „Dołóż parę wzmocnień” (wieniec znika, dochodzi para).
- **Ciąg bez blatu roboczego, a szafka bez wieńca z parą wzmocnień pod blat** (np. po wyłączeniu blatu) — ostrzeżenie z „Wieniec zamiast wzmocnień”. Wieniec włączony w „Złączach korpusu” (z „brak” na „między” / „na boku”) sam zdejmuje parę wzmocnień pod blat (`zWiencem`; użytkownik 2026-10-24).
- **Płyta inna niż 18 mm** — ostrzeżenie (liczby katalogowe szuflad są dla 18).
- **Wycięcie narożnika na całą wysokość nad nóżką** (przechodzi przez dno) — nóżka przesuwa się sama 10 mm za wycięcie (wzdłuż boku albo w głąb, gdzie bliżej), na wszystkich rysunkach i w 3D, z informacją; gdy obok nie ma miejsca — ostrzeżenie (decyzja użytkownika 2026-10-28, N122).
- **Zawieszka przy wycięciu narożnika albo elemencie w rogu** (przy boku i z tyłu): zawieszka wisi w górnym tylnym rogu boku, bo tam płyta dochodzi do ściany. Wycięcie (w jednym poziomie albo na całą wysokość — wtedy bok jest krótszy i stoi przed ścianą) zabiera ten róg, więc zawieszka idzie na **ściankę boczną zabudowy wycięcia**, która dochodzi do ściany — w planie wierceń i w zamówieniu („jedna na ściance zabudowy przy narożniku”), z informacją „złącz ściankę mocno z wieńcem: niesie ciężar szafki” (użytkownik 2026-10-30: „nie może wisieć w powietrzu”, retest GPT N149). Bez zabudowy — błąd z „Zabuduj wycięcie / element (zawieszka na zabudowie)” (włącza zabudowę; przy elemencie — do samej góry); ścianka za krótka na zawieszkę (wycięcie płytsze niż ok. 30 mm) — błąd z „Wycięcie N mm w głąb”. Zawieszka idzie na najszerszą wnękę od boku — wycięcie w środku większego elementu nie ma ścianki dochodzącej do ściany poza nim (N162). Wycięcie albo element w całości w środku innego — błąd „leży w całości w elemencie …” z „Bez zabudowy wycięcia / elementu” (ścianki mniejszej stałyby w większej, formatki w kolizji), a mniejsza bez zabudowy nie dostaje ostrzeżenia o odsłoniętym otworze (N162). Bez wieńca nad ścianką — ostrzeżenie z „Dodaj wieniec” (nie ma jej z czym złączyć; wybrane mocowanie nie idzie do planu ani zamówienia, N161); przy blacie z płyty na szafce — trójkąty „pod blatem”. Ścianka niesie ciężar szafki — informacja z propozycjami (użytkownik 2026-10-30): „2 konfirmaty przez wieniec” (w planie wierceń wieńca, w 1/3 i 2/3 długości ścianki od tyłu, w zamówieniu w konfirmatach złączy) albo „2 trójkąty pod wieńcem” (na ściance, w zamówieniu); wybór w `cutout.zawMocowanie` / `obstacles[].zawMocowanie`, informacja pokazuje wybrane i przycisk drugiego.
- **Przelot bez przegrody** (`noDiv`): po stronie przelotu nie ma wierceń; półki albo rura kończące się w przelocie — błąd z „Przywróć przegrodę” albo „Jedna kolumna na całą szerokość” (obie kolumny w jedną: drzwi obu zostają z ustawieniami, półki i rura z tej, która je ma, szerokość taka jak obu razem — `kolumnaZPrzelotu`; użytkownik 2026-10-30, retest GPT N147). Gdy obie mają różne wnętrza — zamiast niego „Jedna kolumna — wnętrze lewej (…)” / „… prawej (…)” z opisem półek i rury, a w treści „zostanie wnętrze jednej z nich” (audyt GPT N157: półki prawej znikały bez słowa).
- **Rura na wieszaki a wzmocnienie** w jej drodze — błąd z „Wzmocnienie N: X mm” albo „Usuń rurę” (N143).
- **Półka w wycięciu narożnym** (w jego wysokości): wycięty tylny róg w nazwie formatki — wycięcie z zabudową (jej ścianki z płyty półek), „Półka — wycięcie 100 × 118 w lewym tylnym rogu”; tak samo półka przelotowa; informacja zamiast „przytnij ją na miejscu” (audyt GPT N180). Dno i wieniec (albo blat szafki) przy wycięciu na całą wysokość — wycięcie bez ścianek zabudowy (stoją na dnie, pod wieńcem) w nazwie formatki, np. „Dno / wieniec — wycięcie 82 × 100 w lewym tylnym rogu” (szerokość od wewnętrznej strony boku), z informacją (użytkownik 2026-11-04, `otworyDnaWienca`).
- **Wycięcia lewe i prawe nachodzące na siebie** (albo ich ścianki zabudowy) — błąd z „Wycięcie lewe / prawe: N mm” (szerokość szafki − drugie − ścianki; audyt GPT N183).
- **Tip-on**: przykręcany tylko do płyty, która jest (bez dna / wieńca dół i góra światła to nie płyta) — bez płyty błąd z „Uchwyt zamiast tip-on” i „Dołóż półkę (tip-on na niej)” (zwykła kolumna drzwi bez rury; retest GPT N145, wariant bez płyty); półka musi sięgać pod odbojnik — jej przód najwyżej ok. 30 mm (⅓ odbojnika) za jego czołem; półki cofnięte dalej się nie liczą, a błąd mówi o cofnięciu i ma „Dodatkowe cofnięcie półek 0 mm” (audyt GPT N188); odbojnik w elemencie kolizyjnym (z zabudową) — błąd z „Uchwyt zamiast tip-on” i, przy jednych drzwiach, „Przełóż zawiasy na …”, gdy na drugiej krawędzi jest miejsce (N189); odbojnik 89 mm w głąb dłuższy niż do pleców — błąd z „Uchwyt zamiast tip-on” i „Głębokość szafki N mm” (o tyle głębsza, ile brakuje odbojnikowi; użytkownik 2026-10-30, retest GPT N145).
- **Blat roboczy**: kontrola wysokości blatów w rogu i w pomieszczeniu („odstaje o N mm”) z przyciskami wyrównania, zużycie arkusza (brakuje do 200 mm), odpad — opisane w `opisy/ciagi.md` i `opisy/rozkroj.md`.

## Skąd liczby

- **Blat**: arkusze 4100 × 600 / 1200 i ceny PB0090 Śnieżna biel z faktur użytkownika (2026-09-29); brak obracania blatu w rozkroju (2026-10-17).
- **Wzmocnienia pod blat**: para 70 mm (od 2026-11-12; wcześniej 100) i jej położenie — ustalone z użytkownikiem (narożnik: cofnięcie o front, odsunięcie o płytę). Nowe wzmocnienie z karty / klocka też 70 mm (`WZM_DOM`); konfirmaty na końcu wzmocnienia 70: 18 i 53 mm od krawędzi (¼ i ¾).
- **Frez**: wręg 16 × 3 zlicowany z tyłem (zmiana starych ustawień przy wczytaniu).
- **Konfirmaty**: 50 mm od krawędzi, odstęp ok. 200 mm, min. 32 mm między dwoma. Wzmocnienia —
  po 2 na koniec także na 100 i 60 mm (¼ i ¾ szerokości), decyzja użytkownika 2026-11-06.

## Gdzie w kodzie i testy

- **Obliczenia**: `computeGeo` — początek (wymiary, `joints`, `top`, plecy, `backIntrusion`, frez), `c.rails` (wzmocnienia), formatki na końcu (`P(...)`); `bezWienca`, `railPair`, `utrzymajPodBlat`, `konfirmatyNaStyk`.
- **Blat roboczy**: `runTop`, `kawalkiBlatu`, `worktopSpans`, `runTopPanels`, `runTopZlacza`, `worktopMsgs`; stałe `WORKTOP_LEN`, `WORKTOP_DEPTHS`, `WORKTOP_PRICES`.
- **Testy**: `podblatem`, `bezwienca`, `blat`, `blatrob`, `blatciag`, `blatmix`, `blatrog`, `blatwys`, `wreg`, `freztest`, `setback`, `topfixtest`, `nobot`, `audytmacierz`, `audytgpt13` (przyciski N145 / N147 / N149 klikane w aplikacji), `funkcje`.
