# Formatki i oklejanie

Formatka to prostokąt płyty do zamówienia w firmie, która tnie i okleja. Lista
formatek jest w kartach „Formatki do zamówienia” (szafka) i „Formatki całego
projektu” (wszystkie szafki plus cokół i blat ciągów).

## Co program liczy sam

- **Lista** powstaje z tej samej geometrii co rysunki i 3D, więc każda płyta z rysunku ma swoją formatkę. Pilnują tego audyty `formatki` i `audyt`.
- **Kolejność wierszy** (Darek 2026-12-21, `sortujFormatki`): najpierw grupy płyt jak dotąd — blat, fronty, korpus, lustro, HDF na końcu;
  w grupie alfabetycznie po nazwie (polskie litery, liczby po kolei: „Listwa 2” przed „Listwa 10”), przy tej samej nazwie od większej
  długości, potem szerokości. Tak samo w formatkach szafki, pomieszczenia, projektu, w PDF i na liście do Kornera. Numery formatek
  „S3-04” idą po tej kolejności. Test: `formatki-alfabetycznie`.
- **Nazwy formatek** są stałe i od nich zależy grupowanie, ceny i testy (spis w `SLOWNIK.md`, sekcja 5).
  - Korpus: Bok / Bok lewy / Bok prawy, Dno / wieniec, Blat, Półka, Półka przelotowa, Przegroda pionowa, Wspornik pionowy, Blenda, Cokół, Plecy …
  - Fronty: Drzwi nakładane / Drzwi wpuszczane, Klapa, Front szuflady, Element stały (fix).
  - Szuflady: Dno, Tył i Bok szuflady.
  - Narożnik: Kątownik, Maskownica, Bok ramienia i inne.
  - Te same wymiary i okleina łączą się w jeden wiersz z liczbą sztuk.
- **Wymiary**: długość × szerokość w mm, z grubością i materiałem z karty „Płyty”.
  - **Korpus** — płyta korpusu.
  - **Fronty** — płyta frontów albo „z tej samej płyty co korpus”.
  - **Półki, dno i tył szuflad, boki skrzynki DXS** — płyta półek albo korpusu.
  - **Plecy** — HDF albo płyta.
  - **Blat roboczy** — arkusz blatu.
- **Okleina** (krawędzie oklejane PVC):
  - **boki korpusu**: czoło zawsze; tył, gdy szafka nie ma pleców; góra i dół, gdy wieniec / dno stoi między bokami;
  - **dno / wieniec, półki, półka przelotowa, przegroda**: krawędź przednia;
  - **fronty** (drzwi, klapa, front szuflady, fix): wszystkie krawędzie;
  - **blat z płyty**: przód (blat roboczy ma fabryczny profil — oklejane końce), oba końce, tył gdy wystaje albo szafka stoi wolno;
  - **wzmocnienie**: jedna długa (przednia) krawędź;
  - **tył szuflady i bok skrzynki DXS**: krawędź górna; dno szuflady: bez okleiny;
  - **plecy HDF**: bez okleiny.
  - Metry okleiny liczy zamówienie — osobno okleina płyty i blatu.
- **Kolory płyt** (karta „Płyty”) są w każdej szafce osobno. Po zmianie koloru program pyta: „Zmienić ten kolor także w innych szafkach?” — cały ciąg, całe pomieszczenie, cały projekt albo tylko ta szafka. Kopiuje kolor i dekor tam, gdzie ta płyta jest używana (fronty i półki — tylko w szafkach z osobną płytą). Nowa szafka w ciągu bierze płyty ostatniej szafki ciągu, poza ciągiem — aktywnej (użytkownik 2026-10-24).
- **Wycięcia i otwory na rysunkach** (użytkownik 2026-11-04): płyta z wycięciem albo otworem (półka, półka przelotowa, przegroda, dno, wieniec, blat — opis w nazwie formatki) jest w 3D szafki i zabudowy rysowana kawałkami wokół otworu (`prostokatyBez`, `boxOtw`), w rzucie z góry otwór w wieńcu / półce to przerywane pole (`OtworyZGory`), a na rysunku rozkroju — przerywane pole na formatce, obrócone razem z nią (`otwory` formatki: `u`, `v` od lewej i tylnej krawędzi, `du × dv`). Dane: `otwory` przy półkach i przegrodach w `geo`, `geo.dnoOtwory`, `geo.wienOtwory` (x od lewej, `zb` od tyłu). Z przodu i z boku otwór w środku płyty nie jest widoczny. Audyt 3D widzi płytę w całości (jak formatkę) z listą otworów; część wspólna leżąca w otworze nie jest kolizją.
- **Kolory na rysunkach**: „Realne kolory” / „Rozróżnij fronty” przełącza wszystkie szafki projektu naraz. Fronty z płyty korpusu w „Rozróżnij fronty” mają odcień korpusu (jasna płyta ciemniej, ciemna jaśniej), a nie ukryty kolor płyty frontów. PDF zawsze w realnych kolorach. Struktura słojów — wzory każdej szafki także na rysunku ciągu; 3D słojów nie rysuje, tylko kolor płyty.
- **Usłojenie** (od 2026-12-03 przy każdej formatce — wariant A po zrzutach; użytkownik: „nie zawsze usłojenie ma znaczenie, czasem nie ma”,
  „brakuje opcji fronty wzdłuż albo w poprzek”): w tabeli formatek szafki kolumna „Słoje” — **wzdłuż** (wzdłuż długości), **w poprzek**
  (wzdłuż szerokości), **dowolnie** (rozkrój może obrócić). Domyślnie z „Kierunek usłojenia ma znaczenie” szafki (wszystkie wzdłuż albo
  wszystkie dowolnie; plecy dowolnie); klik przy formatce to wyjątek zapisany w szafce po nazwie (`cab.sloje`), klik w stan równy
  ustawieniu szafki zdejmuje wyjątek. Formatka z otworem albo wycięciem na element (np. „Dno / wieniec — otwór 80 × 80, … 120 mm od tyłu”)
  ma wyjątek — słoje i ręczne oklejanie — pod stałym kluczem bez położenia otworu („Dno / wieniec — z otworem”, druga taka „… (2)”), więc
  przesunięcie otworu nie gubi wyboru (audyt GPT N200, 2026-12-05). Dodatkowa formatka ma taki stały klucz po swoim identyfikatorze
  (`#dodatkowa:d1`), więc dwie „Półka luzem” mają osobne słoje i oklejanie; stary wyjątek zapisany po wspólnej nazwie przy zmianie jednej
  przechodzi na pozostałe pod ich klucze. Przyciski nad tabelą: „wszystkie wzdłuż”, „widoczne wzdłuż, niewidoczne dowolnie” (półki, dno,
  wieniec, dna / tyły / boki szuflad, wzmocnienia, listwy, kątowniki, wsporniki, plecy — dowolnie; fronty są widoczne, więc wzdłuż — zdejmuje
  też wcześniejsze „fronty w poprzek”, N205), „wszystkie dowolnie”, „fronty wzdłuż”,
  „fronty w poprzek” (drzwi, fronty szuflad, klapy, fixy, wypełnienia). Formatki z kawałków i blat roboczy — bez wyboru.
  - **Zakres przycisków** (2026-12-05, użytkownik: „opcja dla szafki, ciągu, pomieszczenia i projektu”): przełącznik szafka / ciąg /
    pomieszczenie / projekt obok przycisków; przyciski zapisują **reguły szafki** (`grainMatters`, `slojeNiew` — niewidoczne dowolnie,
    `slojeFronty` — fronty wzdłuż / w poprzek, działa też bez „Kierunek usłojenia”), więc obejmują także formatki dodane później;
    wyjątki przy formatkach (`cab.sloje`) mają pierwszeństwo (przyciski zdejmują wyjątki, „fronty …” — tylko frontów).
  - **Ostrzeżenia** (użytkownik 2026-12-05: „ostrzeżenie, jeśli boki są wzdłuż, a szuflady / fronty / drzwi / klapy w poprzek, i jak w szafce
    lub ciągu były obrócone względem siebie”): w szafce — fronty w różnych kierunkach (przyciski „Fronty wzdłuż / w poprzek”), boki i fronty
    w różnych kierunkach (przycisk „Fronty jak boki”); w ciągu — fronty szafek obrócone względem siebie (przyciski „Fronty w ciągu …”).
    Boki i fronty mają pierwszy wymiar = wysokość, więc ten sam stan = ten sam kierunek na widoku. Domyślnie fronty jak boki.
  - Ten sam stan działa w kontroli „nie mieści się na arkuszu”, w rozkroju (w poprzek — formatka leży z zamienionymi wymiarami, słoje
    arkusza wzdłuż jej szerokości), w PDF (kolumna „Słoje”) i w tekście dla Korner Go (Struktura 1, długość = wymiar wzdłuż słojów).
- **W ciągu z cokołem / blatem ciągu** własny cokół i blat szafki nie idą do zamówienia — zastępuje je wspólna formatka ciągu. Tak samo wspólny wieniec („Wieniec ciągu” zamiast blatów z płyty szafek) i wspólne dno („Dno ciągu” zamiast den; „Dno / wieniec” 2 szt. zostaje samym wieńcem — `bezPlytCiagu`).
- **Dodatkowe formatki** (karta „Dodatkowe formatki”): wpisane ręcznie, z własną nazwą (puste — „Dodatkowa formatka N”), materiałem i okleiną.

## Lakierowanie — MDF lakierowany (2026-11-26)

Przy **każdej szafce osobno** (technicznie: karta „Płyty”; makieta prosta i szczegółowa: zakładka Szafka) — blok „Lakierowanie (MDF)”:
grupy **Fronty** (drzwi, fronty szuflad, klapy, fixy, front ramienia), **Opaski** (blendy, pas blendy, maskownice boku i kątownika,
wstawka w rogu), **Cokół**, **Korpus** (boki, dno, wieniec, przegrody, plecy z płyty, własny blat z płyty), **Półki**; skróty
„Fronty i opaski”, „+ korpus”, „Wszystko”, „Bez lakieru”. Kolor lakieru (tekst do zamówienia, np. „RAL 9016 mat”) i kolor na rysunkach.
- Formatki zaznaczonych grup idą na płytę „MDF lakierowany N mm — kolor” (`zPlyty.lakier`), **bez okleiny** (krawędzie lakierowane),
  **poza rozkrojem** — zamawia się je w lakierni (cena za m² formatki razem z płytą). W „Formatkach do zamówienia” (szafka, projekt, PDF)
  osobna lista **„MDF lakierowany — do lakierni”** z m² każdej formatki i sumą; tabela płyt i jej suma ich nie zawierają.
- **Grubość** domyślnie jak płyta grupy (fronty — płyta frontów albo korpusu, korpus, półki); wybór grubości w bloku zmienia tę płytę,
  więc i geometrię. Fronty / półki „z tej samej płyty co korpus” odłączają się wtedy od korpusu z jego dotychczasową grubością.
- Niewidoczne — wzmocnienia, kątowniki w środku narożnika i przy ramieniu, listwy (dystansowa, wstawki), skrzynki szuflad z płyty —
  domyślnie z płyty (rozkrój); przy lakierowanym korpusie przełącznik „Niewidoczne: z płyty / też z MDF” (`lakier.ukryte`, decyzja
  użytkownika 2026-12-01 — wybór przy każdej szafce). Plecy HDF i blat roboczy nigdy.
- Wspólne płyty ciągu (cokół, wieniec, dno ciągu) z MDF tylko wtedy, gdy **wszystkie** szafki pod nimi mają tę grupę lakierowaną.
- W uwagach informacja „Lakierowane z MDF (kolor): grupy — N formatek, X m². Poza rozkrojem i okleiną…”.

## Eksport do Korner Go (2026-12-03)

- **Płyta spoza palety Kornera w programie** (ustalenie 2026-12-07): oznacz materiał przy eksporcie, także gdy ręcznie wpisano kod lub wyłączono płytę z eksportu. Komunikat dotyczy lokalnej palety, nie pełnego asortymentu dostawcy. „Mam taką własną płytę” otwiera istniejący formularz własnego stanu z przypiętym materiałem. Użytkownik podaje rzeczywisty wymiar użyteczny i liczbę sztuk, a Rozkrój najpierw używa dostępnego stanu. Ten przycisk nie zmienia ustawień eksportu ani nie składa zamówienia.

Przycisk **„Eksport do Korner Go”** w nagłówku karty „Formatki” (tryb techniczny; w makietach — kafelek „Zamówienie”) otwiera
panel nad listą. Tekst bierze tę samą listę, którą pokazuje karta (Szafka / Pomieszczenie / Projekt), bez MDF lakierowanego (lakiernia).
- **Import w Korner Go** (sprawdzony na pustym zamówieniu testowym przez sesję na komputerze użytkownika): Rozkrój → ikona
  **Import** (czwarta nad listą formatek) → przycisk **Schowek** → sprawdź tabelę → **Importuj** → **Przelicz**. Zaznaczone
  „wyczyść listę formatek w zamówieniu” zastępuje formatki — odznacz, gdy dopisujesz. Import **z pliku** przyjmuje tylko formaty
  PRO100, więc plik CSV z programu to kopia (z Notatnika: Ctrl+A, Ctrl+C, potem „Schowek”).
- **Przyciski**: „Kopiuj dla Korner Go” (schowek; gdy przeglądarka blokuje — tekst w polu, zaznaczony), „Pobierz plik CSV (kopia)”
  (w artefakcie zamiast pliku tekst), „Pokaż tekst”.
- **Format** (dokumentacja FastCut „PL_FC2_help_import_csv.pdf” + testy): **bez wiersza nagłówka**, średnik, CRLF, 28 kolumn jak
  eksport Kornera: Symbol arkusza (kod płyty) · Długość · Szerokość (gotowa formatka, mm, kropka, do 2 miejsc) · Ilość · Opis
  (nazwa formatki, **do 30 znaków** — Korner obcina; dłuższa: skrót, a w Info2 do 50 znaków) · obrzeże lewy · prawy · góra · dół
  (kod obrzeża, puste — bez) · Struktura · 2 kody kreskowe (puste) · Pogrubianie 0 · kolumna 14 pusta (Korner ją pomija) · Kolejność
  oklejania 0 · Cecha (pusta) · Info1 = szafki · Info2 = nazwa do 50 znaków (tylko przy długiej) · reszta pusta. Info1–5 do 50 znaków —
  w Kornerze niewidoczne, ale zapisane.
- **Listwa dystansowa** (może być z kawałków): mieści się w całości na arkuszu swojej płyty — w pliku jedna sztuka (Korner układa
  sam); dłuższa niż arkusz po okrawaniu — najmniejsza liczba równych odcinków (800 z arkusza 825 × 800 → „Listwa dystansowa z 2
  odcinków” 400 × 60 × 2) i uwaga w panelu (`korner-odcinki`); składa się ją przy montażu (audyt GPT N207).
- **Dodatkowa formatka**: sztuki tylko całe (wpis 1,5 → 2, także w starym zapisie; N254); do lakierni idzie wg wybranej płyty („z frontów”
  przy lakierowanych frontach), nie wg nazwy — „Front zapasowy” z płyty korpusu zostaje w Kornerze (N255).
- **Arkusz HDF z katalogu Kornera**: HDF z palety (biały, Dąb Sonoma, Dąb wotan — kody WDCHDFLAK…) ma arkusz 2850 × 2070 („2.85X2.07”),
  nie ogólne 2800 × 2100 — rozkrój, kontrola „nie mieści się” i zakup liczą z niego (`arkuszKatalogowy`, okrawanie jak zwykle); inny kod
  wpisany w panelu przy tej płycie — rozmiar ogólny (audyt GPT N258).
- **Formatka węższa niż 30 mm do docięcia** (`MIN_DOCIECIE`, błąd w uwagach) nie idzie do pliku Kornera — panel pokazuje ją w ramce
  „pominięte” (`korner-pominiete`) z wymiarem i szafką (`zaWaskaDoPliku`, audyt GPT N229).
- **Kod blatu w Kornerze** zapamiętany osobno dla każdego koloru i arkusza blatu (`kluczKornera`: blat → `<id>|arkusz:<ark>`) — dwa blaty
  różnych kolorów nie dzielą kodu; stary wpis po samym id zostaje jako zapasowy (N231).
- **Info1 (szafki)**: przy kilku szafkach z ilościami („Dolna A x 1, Dolna B x 3”), powtórzona nazwa z pomieszczeniem — podział sztuk
  nie ginie, a plik dla 1+3 różni się od 2+2 (audyt GPT N219).
- **Komunikat „skopiowano N wierszy”** dotyczy listy, którą skopiowano: po zmianie zakresu albo kodów — „Dane się zmieniły od
  skopiowania — skopiuj ponownie” (w schowku zostaje poprzednia lista; N220).
- **Krawędzie**: „lewy / prawy” biegną wzdłuż długości (nasze `a1` / `a2`), „góra / dół” — wzdłuż szerokości (`b1` / `b2`).
  Przykład: bok 720 × 560 — obrzeże na czole = „lewy”.
- **Struktura** 1 — słoje zawsze wzdłuż długości, formatka się nie obraca (szafka z „Kierunek usłojenia ma znaczenie”); 0 — Korner
  może obrócić (też plecy).
- **Tekst**: polskie litery zostają (UTF-8 działa przez schowek); średnik → przecinek, bez cudzysłowów i końców linii, „×” → „x”,
  myślnik → „-”. Kody — wielkie litery, bez spacji.
- **Kody z katalogu Kornera** (np. płyta `WDCWIOLAM0263` — „PŁ LAM PB0090 Śnieżna biel 2800 × 2100 18”, `SGRMDFSUR0009` — MDF surowa
  2800 × 2070 18, obrzeże `SIGOBRABS1260` — „ABS W-0090 Śnieżna biel 22/2”): w tabeli panelu, raz na płytę, zapis w projekcie
  (`project.korner`, klucz — tożsamość płyty jak w rozkroju). Bez kodu zostaje nazwa z programu, a przy krawędziach „obrzeże <płyta>”
  — Korner oznaczy te formatki czerwonym „!”, materiał wybiera się u niego (decyzja użytkownika 2026-12-03).
- **Kody domyślne** (`KORNER_DOMYSLNE`, płyta z palety, bez własnej płyty / dekoru / lakieru): Biały mat 18 — `WDCWIOLAM0263` z obrzeżem
  `SIGOBRABS1260` (użytkownik 2026-12-04: „domyślna biały mat”, „biała okleina 22mm” — OBR/SCHILSNER ABS W-0090 Śnieżna biel MA 22/2), HDF biały 3 — `WDCHDFLAK0001` (wybór 2026-12-03), Dąb sonoma 18 —
  `WDCWIOLAM0295` (LN; „domyślny sonoma”) z obrzeżem `SIGOBRABS1119` („domyślna okleina sonoma” — ABS P3181 Dąb sonoma L 22/2), Dąb wotan 18 — `WDCWIOLAM0044` („domyślny wotan”) z obrzeżem `POKOBRABS0019` (ABS Dąb natura 22/2 — wotana w 2 mm Korner nie ma; decyzja użytkownika przez sesję na jego komputerze), HDF Dąb wotan 3 —
  `WDCHDFLAK0048` („hdf wotan”), HDF Dąb sonoma 3 — `WDCHDFLAK0005` („hdf sonoma”); HDF w Kornerze ma arkusz 2850 × 2070. Biały HDF
  potwierdzony zrzutem 2026-12-04 („biały hdf”). Pole pokazuje kod domyślny z dopiskiem „domyślny dla tej płyty”;
  wpisany kod ma pierwszeństwo, wyczyszczone pole wraca do domyślnego. Nowy domyślny kod — wiersz w `KORNER_DOMYSLNE` + test `funkcje`.
- **Eksportuj**: płyty meblowe i HDF domyślnie tak, blat roboczy domyślnie nie (zwykle osobne zamówienie); każdą płytę da się
  zaznaczyć / odznaczyć (`plik`, zapis w projekcie).
- **Wycięcia i otwory** (po imporcie 2026-12-04): Korner tnie sam prostokąt — panel wypisuje formatki z wycięciem / otworem (nazwa albo
  `otwory`, `data-el="korner-obrobka"`). Wycięcia robi się ręcznie przy montażu; wymiar i położenie są w zestawieniu PDF — plik dla
  Kornera służy tylko do cięcia i oklejania prostokątów, bez instrukcji CNC (audyt GPT 2026-12-05).
- **Lista szafek** w Info dzielona po przecinkach na kawałki do 50 znaków: Info1, dalej Info3–5 (Info2 — pełna długa nazwa; `kornerInfoSzafek`).
  Nazwa szafki dłuższa niż 50 znaków — skrót z „...”; pierwsza szafka zawsze w Info1 (audyt GPT N192: przy jednej nazwie 60 znaków
  Info1 było puste, a urwany początek trafiał do Info3).
- **Puste pole kodu** = po usunięciu spacji nic nie zostaje (same spacje też): w tabeli, uwagach i pliku ta sama reguła — kod domyślny
  płyty, a bez niego „bez kodu” (audyt GPT N193: panel ostrzegał o braku kodu, a plik miał domyślny).
- **Wymiar**: Korner tnie dokładnie na podany wymiar i nie odejmuje obrzeża — podajemy wymiar gotowej formatki (automat szlifuje
  krawędź przed oklejaniem, wyżej; potwierdzone przez użytkownika 2026-12-03).

## Numery formatek i naklejki (ulepszenie 19, 2026-12-16)

Darek: „19 super” (propozycja GPT „Etykiety montażowe ze stałym ID formatki”, `DECYZJE.md` 2026-12-16).

- **Numer szafki** — stały, przy pozycji projektu (`it.nr`), nie w `cab` (kopia szafki, szablon i schowek go nie niosą).
  - Nadaje go `numerySzafek` w `naprawProjekt`, więc przy każdej zmianie projektu i przy wczytaniu.
  - Starszy projekt dostaje numery po kolei.
  - Nowa szafka, kopia i szafka z importu dostają kolejny wolny numer. Przy dołączaniu pomieszczeń program numeruje szafki według licznika bieżącego projektu. Jeśli usunięto S2, a najwyższy nadany numer to S3, kolejne dołączone szafki dostaną S4 i S5 nawet wtedy, gdy w pliku miały S2 i S90. Zastąpienie całego projektu zachowuje numery z pliku (B27).
  - Edycja, przesunięcie i usunięcie innej szafki numeru nie zmieniają.
  - Numer usuniętej szafki nie wraca: `nrSzafekMax` jest w zapisie, pliku i „Wyślij do Claude”.
  - Dwie pozycje z tym samym numerem (kopia): numer zostaje przy tej, która miała go wcześniej (ten sam `cab`), druga dostaje nowy.
- **Numer formatki** — „S<nr szafki>-<nr na liście>”, np. S3-04, w kolejności listy formatek szafki (`formatkiSzafki`, z ramieniem
  narożnika i wstawką w rogu). Zmiana tej szafki (np. nowa półka) może przesunąć numery jej formatek, a zmiana innej szafki — nie.
  Wspólne płyty ciągu (cokół, blat / wieniec, dno ciągu) mają numer „C<nr ciągu>-<nr>”.
- **Gdzie widać numer:**
  - kolumna „Nr” w formatkach szafki (`formatka-id`) i linia „Numer szafki S3” (`szafka-numer`);
  - PDF szafki: kolumna „Nr” (`pdf-formatka-id`), linia `pdf-szafka-numer` i numery na rysunku z przodu (`formatka-id-rysunek`):
    na widoku zamkniętym drzwi, fronty szuflad i klapy, na otwartym boki, dno, wieniec, półki i przegrody.
  - Element dostaje numer tylko wtedy, gdy pasuje do jednego wiersza listy: po nazwie (`kluczeFormatki`) i co do milimetra
    w wymiarze (fronty 236 i 237 mm to dwa wiersze). Inaczej zostaje bez numeru.
  - Numer na rysunku to zwykły napis rysunku: w druku rośnie jak opisy (ok. 2,6 mm), z białą obwódką. Każdy ma kilka miejsc
    do wyboru (na froncie pod / nad wymiarem i przy krawędziach, na boku i przegrodzie pionowo, na płycie poziomej albo tuż
    nad / pod nią). Przed drukiem `rozmiescNumeryFormatek` liczy pola wszystkich napisów rysunku tak, jak urosną w druku,
    i stawia numer w pierwszym wolnym miejscu — bez nachodzenia na wymiary, nóżki, uchwyty szuflad i notatki
    (`pdfczytelnosc`, `audyt-pdf-cztery-rzuty-a4`). Nie ma wolnego miejsca — numeru na rysunku nie ma (jest w tabeli
    i na naklejce).
  - W liście całego projektu numerów nie ma, bo wiersz zbiera formatki kilku szafek.
- **Naklejki** — przycisk „Naklejki” obok „Zestawienie PDF”, okno z podglądem (`etykiety-okno`).
  - Jedna naklejka na każdą sztukę: „Bok × 2” daje „szt. 1/2” i „2/2”.
  - Na naklejce: numer, nazwa, wymiar z grubością, szafka (przy kilku pomieszczeniach — z pomieszczeniem), płyta, słoje, okleina
    słownie i szkic z oklejonymi krawędziami. Na szkicu długość jest poziomo, przód na dole, tył u góry, boki po bokach,
    oklejona krawędź to gruba kreska. Jest też notatka przy formatce z ulepszenia 14.
  - Zakres: cały projekt / to pomieszczenie / ta szafka.
  - Kolejność: po szafkach (do składania) albo po płytach (jak schodzą z piły).
  - „Zacznij od naklejki nr N” omija pola na napoczętym arkuszu.
  - Arkusz A4 to 3 × 8 naklejek 70 × 37 mm (`ETYKIETA_W` / `_H`, `ETYKIETY_KOL` / `_WIER`); w oknie druku skala 100%, bez marginesów.
  - Przy otwartym oknie druk (przycisk i Ctrl+P) daje same naklejki (`DrukEtykiet`, `ETYKIETY_CSS`), po zamknięciu — zestawienie.
- **Korner** (Darek 2026-12-17: „Nic — tylko PDF”, `DECYZJE.md`): numery formatek do pliku Kornera nie idą, CSV bez zmian.
  Rozmiar naklejek / papier — domyślny (A4 3 × 8), do zmiany na prośbę.
- **Kod:** `numerySzafek`, `nrSzafki`, `idFormatki`, `zIdFormatek`, `NumeryFormatekRysunek`, `etykietyFormatek`, `EtykietaFormatki`,
  `SzkicNaklejki`, `ArkuszeEtykiet`, `OknoEtykiet`, `DrukEtykiet`; `projectParts` — znacznik `ciag` przy wspólnych płytach.
  Suita `audyt-etykiety-formatek`.

## Wąskie formatki (reguła 60 / 30 mm)

Firma nie tnie i nie okleja formatek węższych niż 60 mm (`MIN_PART`). Węższą niż
30 mm (`MIN_DOCIECIE`) trudno dociąć ręcznie.

| Wymiar | Uwaga | Przyciski | Do zamówienia |
|---|---|---|---|
| poniżej 30 mm | błąd „węższej niż 30 mm nie da się dociąć ręcznie … Popraw wymiar” | „Zwiększ do 60 mm” (boki / tył skrzynki DXS, gdy się mieści) | — |
| 30–60 mm | ostrzeżenie „w zamówieniu zostanie 60, a do N trzeba ją dociąć ręcznie po odbiorze” | „Tak, docinam ręcznie”, „Zwiększ do 60 mm” (jw.) | 60 mm |
| 30–60 mm, potwierdzone | informacja „do ręcznego docięcia (potwierdzone)” | — | 60 mm |

- Potwierdzenie jest zapisane przy tej formatce: nazwa i właściwy wymiar w szafce albo w ciągu (cokół ciągu).
- Wstawka w rogu ma te same progi.

## Kontrole i przyciski

- **Reguła 60 / 30 mm** — tabela wyżej.
- **Formatka nie mieści się w arkuszu** — w rozkroju (`opisy/rozkroj.md`).
- **Klik w nazwę formatki** podświetla ją na rysunku 3D.

## Skąd liczby

- **60 mm**: ograniczenie firmy tnącej i oklejającej (użytkownik); 30 mm i podział na błąd / ostrzeżenie / informację to decyzja użytkownika 2026-10-21.
- **Okleina wzmocnień i boków ramienia**: komentarz użytkownika 2026-10-17; blat roboczy — 2026-09-29.

## Gdzie w kodzie i testy

- **Obliczenia**: `computeGeo`, koniec — `P(...)` (formatki z `edges`, `noteOf`), `drawerParts` / `dpGroups`; `maleFormatkiMsgs`, `naZamowienie`, `kluczDociecia`, `bezWspolnychFormatek`, `formatkiSzafki`; ciąg — `runPlinthPanels`, `runTopPanels`; narożnik — `cornerArmParts`.
- **Przyciski**: `dociacpanel:`, `zwieksz60:`, `wstawkadociac`.
- **Eksport Korner Go**: `kornerCsv`, `kornerTekst`, `kornerAscii`, `kornerSkrot`, `kornerKod`, `kornerLiczba`, `kornerWPliku`, `kornerPlyty`, `kornerUwagi`, `KornerPanel`, stałe `KORNER_OPIS` (30), `KORNER_INFO` (50); App — `kornerSzafki`, `kornerProjektu`, `ustawKorner`; zapis `kornerZapis`, wczytanie `loadProject` (`korner`), dołączenie projektu — `dolaczJakoPomieszczenia`.
- **Kolidujące opisy CSV** (N360): jeśli różne pełne nazwy skracają się identycznie, Opis zachowuje końcówkę z numerem, a program pokazuje legendę. Nazwa na rysunku i w PDF nie zmienia się.
- **Nazwa kopii CSV** (`kornerPlik`, N379): projekt ma sam tytuł, a pomieszczenie i szafka dopisek z typem, numerem w projekcie i nazwą. Przy długim tytule program skraca tytuł, nie dopisek. Zawartość CSV jest od tego niezależna.
- **Testy**: `formatki-alfabetycznie` (kolejność wierszy), `korner` (tekst do schowka, kody, zapis, schowek i plik, zakresy, blat, długa nazwa), `funkcje` (pola pliku), `formatki` (3D ↔ formatki), `audyt`, `minform`, `wstawka`, `extra`, `custom`, `grain`, `mats`, `paneltest`.

### Licznik w zestawieniu PDF
Nagłówki rozróżniają szafki mające kartę od osobnych pozycji AGD bez korpusu. Wbudowany sprzęt w szafce nie jest osobną pozycją w tym liczniku. Rozdzielenie liczników nie zmienia formatek sprzętu, np. frontu zmywarki.

CSV Kornera dla listwy dystansowej: po podziale i zaokrągleniu żaden odcinek nie może przekraczać użytecznego wymiaru arkusza. Jeśli powstałaby zbyt długa reszta, jej długość jest rozdzielana na odcinki bez zmiany sumy dla każdej warstwy (KO65-01).

Automatyczny kod Kornera nie jest przypisywany przy jawnym rozmiarze arkusza różnym od katalogowego, nawet gdy kolor i grubość się zgadzają (KO65-02). Ręcznie podany kod jest eksportowany, ale nie potwierdza dostępności.

Gdy w projekcie występuje ten sam materiał w różnych rozmiarach arkusza, ustawienia kodu i eksportu są oddzielne. Jeżeli stary wspólny kod nie pozwala rozpoznać rozmiaru, program prosi o sprawdzenie symboli zamiast samemu przypisywać kod do obu (KO65-03).
