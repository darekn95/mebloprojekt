# Szuflady

Kolumna w „Strukturze wnętrza” → **Szuflady**. Każda szuflada ma swój system
(pierwsze pole wiersza):
- **V-BOX** — Sevroll V-BOX 3D Slim, boki metalowe, dno i tył z płyty;
- **DXS-3D** — Sevroll DXS-3D Synchro, skrzynka cała z płyty na prowadnicach pod dnem, cichy domyk.

Liczby katalogowe obu systemów są dla płyty 18 mm.

Szuflady mogą też stać w **jednym poziomie kolumny** (kolumna podzielona na
półkach — „granica frontów”; w karcie „poziom N kolumny K” → **Szuflady**,
2026-10-24). Liczą się tak samo, tylko w paśmie tego poziomu: najniższa
prowadnica siada na półce granicznej pod nim (albo na dnie), skrzynka, podniesiony
tył i podfrez kończą się pod półką nad nim, a front nakładany zachodzi na półkę
graniczną jak na przegrodę. Uwagi mówią „Poziom P, poziom N kolumny K,
szuflada S”. Szczegóły podziału — `opisy/poziomy.md`.

## Wspólne dla obu systemów

### Co program liczy sam
- **Liczba nowych szuflad** po kliknięciu „Szuflady”: 3, a gdy się nie mieszczą — 2 albo 1, czyli najwięcej, przy których szafka ma najmniej błędów.
- **System nowej szuflady** (też „+ szuflada”): jak w tej kolumnie, potem jak w szafce, ciągu, pomieszczeniu; gdy nigdzie nie ma szuflad — V-BOX. W obu trybach przechodzi pełny wariant prowadnic, w tym producent, nośność i otwieranie. Przy remisie zostaje pierwszy z najczęściej używanych wariantów. Ręczna długość pojedynczej szuflady nie przechodzi na nową.
- **Ustawienia klapy kolumny** znikają przy zmianie z drzwi na szuflady.
- **Fronty**: pasmo kolumny dzielone równo. Front wpisany ręcznie zostaje, reszta pasma dzieli się na pozostałe.
- **Nałożenie frontu na dno / wieniec**: front nakładany dolnej szuflady zachodzi 15 mm na dno, a górnej — 15 mm na wieniec (karta „Luzy drzwi”; pod blatem bez wieńca nie wychodzi ponad korpus). Fronty: „jak szafka”, „na korpusie” albo „wewnątrz”.
- **Prowadnice w pionie**:
  - najniższa szuflada siada na dnie (albo przegrodzie) poziomu;
  - każda wyższa ma prowadnicę 5 mm nad dołem swojego frontu („Front poniżej prowadnicy”).
- **Szerokość**: szuflada wypełnia kolumnę, bo prowadnice przykręca się do boku szafki albo przegrody. Po usunięciu przegrody kolumna z wpisaną szerokością wraca na auto.
- **NL (długość prowadnicy)**: najdłuższa z listy systemu, która się zmieści.
  - Do pleców potrzeba NL + 3 mm, przy froncie wpuszczanym także + grubość frontu.
  - Wzmocnienie przy plecach na wysokości skrzynki skraca NL (4 mm luzu przed nim).
  - Tak samo element kolizyjny (z zabudową — razem z jej płytą) w szerokości samej skrzynki (przy fixie ze wspornikiem skrzynka jest węższa niż kolumna) i w jej wysokości: ta sama granica dla „NL sięga elementu” i „zmieści się głębsza NL” (audyt GPT N184 — przyciski odsyłały do siebie, a element stał za fixem obok skrzynki).
- **Wysokość boku „auto”**: najwyższa, która mieści się pod tym, co wyżej, z luzem 5 mm (`SZUFLADA_ZAPAS`). Nad szufladą może być następny front, góra światła, wzmocnienie pod blatem na całej drodze skrzynki albo **fix u góry** — stoi w otworze przed skrzynką, więc skrzynka kończy się pod jego dołem (2026-10-26; wcześniej bok szedł pod wieniec, za fix, i wjeżdżał w niego przy wysuwie).

### Co ustawiasz ręcznie
- **System**: V-BOX albo DXS-3D. Przy zmianie bok i tył wracają na auto, reling i podniesiony tył znikają, a NL spoza listy nowego systemu wraca na auto.
- **Bok**: V-BOX z listy, DXS-3D w mm.
- **Front**: wysokość frontu każdej szuflady.
- **Uchwyt**: włączany osobno na każdym froncie.
- **Wcięcie na palce (podfrez) zamiast uchwytu** — w kolumnie, przy frontach wpuszczanych i nakładanych (nakładane od 2026-10-24, decyzja użytkownika): każdy front niższy od góry o podaną głębokość (domyślnie 18 mm), prowadnice i podział pasma bez zmian, uchwyty kolumny znikają (pojedynczy można włączyć z powrotem); wyłączenie oddaje uchwyty. W szczelinie nad frontem widać skrzynkę. **Górny front nakładany** zachodzi na płytę nad sobą (wieniec, przegroda, wzmocnienie przy licu), więc jego wcięcie liczy się od spodu tej płyty: front kończy się podaną głębokość pod nią, a nie pod swoją dawną górą (2026-10-24 — przy 18 mm zostawały palcom 3 mm). Przy wpuszczanych i niższych frontach wystarcza głębokość od góry frontu. Niższy górny front może dostać niższy bok skrzynki (np. 189 mm → 127 zamiast 178). Na rysunkach front bez uchwytu (z podfrezem czy bez) nie ma żadnej kreski — dawny symbol szuflady wyglądał jak uchwyt (podfrez 2026-10-24, każda szuflada 2026-11-23, zrzut biurka wiszącego); uchwyt rysuje się tylko, gdy jest.
- **Tył**: V-BOX — podniesiony, DXS-3D — wysokość w mm.
- **NL** dla całej kolumny albo dla jednej szuflady. Lista kolumny pokazuje długości wspólne dla wszystkich prowadnic. Pojedyncza szuflada ma swoją listę, a ręczna długość ma pierwszeństwo. W trybie auto długość wynika z miejsca i katalogu danej szuflady (także klasy N). Przykładowo w komodzie o głębokości 700 mm bez przeszkód V-BOX może mieć 600 mm, a TANDEMBOX 65 kg obok niej 650 mm. Wczytane wartości spoza listy pozostają widoczne do poprawy.
- **Luz między frontami**: wspólny z drzwiami, domyślnie 2 mm.
- **„dopasuj fronty”**: dzieli pasmo proporcjonalnie do wysokości boków — tych dobranych w geometrii (`hClass`), także przy boku „auto” (audyt GPT N97: wpis „auto” dawał NaN we wszystkich frontach); minimalny front V-BOX z tabeli, DXS bez minimum; wynik zapisuje się tylko, gdy wszystkie fronty są liczbami. Pasmo i luz — tej kolumny / poziomu kolumny (montaż „Wewnątrz” / „Na korpusie”, własny luz), a nie poziomu szafki (audyt GPT N108).

### Kontrole i przyciski
- **Luz między frontami**:
  - 0 lub mniej — błąd z „Zwiększ luz do 2 mm”;
  - 1 mm — ostrzeżenie z tym samym przyciskiem;
  - więcej niż „Ostrzegaj powyżej” (5 mm) — błąd z przyciskiem;
  - przy równym podziale fronty różniące się o 1–2 mm — ostrzeżenie z przyciskami zmiany luzu.
- **Fronty nie wypełniają pasma** (wpisane ręcznie) — błąd z „Podziel fronty równo” (wpisane wysokości wracają na auto).
- **Szuflada się nie mieści** (żadna wysokość skrzynki nie wchodzi) — błąd z przyciskami „Zmniejsz do N szuflad” (zostają dolne, fronty dzielą się od nowa) i „Zmień na DXS-3D”. Każdy przycisk pokazuje się tylko wtedy, gdy usuwa błąd.
- **Za mało luzu nad bokiem** (< 5 mm) — błąd z przyciskiem niższego boku, jeśli taki się zmieści.
- **NL**:
  - za długa (nie ma tyle głębokości albo wjeżdża we wzmocnienie) — błąd z przyciskiem krótszej. Wzmocnienie na wysokości skrzynki liczy się
    także na samym licu (od 0 mm), gdy schodzi pod spód skrzynki; gdy przed nim nie mieści się żadna NL — błąd „nie mieści się żadna prowadnica”
    bez podpowiedzi dłuższej; komunikat mówi „przy plecach” albo „w przedniej części korpusu” z odległości (audyt GPT N363). Wzmocnienie na licu
    nad spodem skrzynki (pod blatem) zostaje „sufitem” — obniża bok;
  - krótsza, niż się zmieści — ostrzeżenie „zmieści się głębsza NL”;
  - korpus za płytki na najkrótszą NL — błąd.
- **Element stały (fix) w kolumnie szuflad**: bez wspornika — błąd z „Usuń element stały” / „Dobuduj wspornik pionowy”. Ze wspornikiem szuflada jest węższa, a prowadnica idzie na wspornik. Przy szufladach w poziomie kolumny przyciski zmieniają fix kolumny — to on stoi przy szufladach (audyt GPT N103).
- **Kolumna węższa niż 200 mm** — ostrzeżenie.
- **Różne systemy**:
  - w szafce — ostrzeżenie z „Wszystkie szuflady szafki na …” / „Zostaw różne systemy”;
  - szafka inna niż ciąg / pomieszczenie — ostrzeżenie z „Zostaw tak”.
- **Wysuw** (błąd, kontrola ruchu w zabudowie): wysunięta szuflada nie może trafić w blat, korpus sąsiada (ślepy róg) ani inny front → „nie wysunie się do końca … wysunie się tylko N z M mm”.
- **Poziomy** po zmianach struktury nie wypełniają wnętrza — błąd z „Górny poziom na auto” / „Podziel poziomy równo”.

## V-BOX

- **Boki**: 80, 95, 127, 178, 210, 238 mm.
  - Auto bierze najwyższy bok, który front uniesie i który się zmieści.
  - Minimalny front zależy od boku i od tego, czy front jest nakładany czy wpuszczany: bok 80 → 95 / 93 mm, …, bok 238 → 253 / 251 mm.
- **Pion od dołu prowadnicy**:
  - góra boku = minimalny front nakładany (bok 80 → 95 mm);
  - bok zaczyna się 13–15 mm nad dołem prowadnicy;
  - spód dna = spód tyłu.
- **NL**: 250, 270, 300, 350, 400, 450, 500, 550, 600. Wysuw = NL.
- **Skrzynka z płyty półek**:
  - dno: (światło kolumny − 75) × (NL − 24), bez okleiny;
  - tył: (światło − 87) × wysokość z tabeli (bok 80 → 71, 95 → 86, 127 → 118, 178 → 169, 210 → 200, 238 → 230), oklejona góra.
- **Podniesiony tył**:
  - sięga do frontu, ale nie wyżej niż jego góra;
  - nad nim musi być 20 mm wolnego (`BACK_CLEAR`); gdy nie ma — błąd z „Wyłącz podniesiony tył”.
- **Kontrole tylko V-BOX**:
  - front za niski na bok — błąd z „Zmień bok szuflady na …”;
  - ręcznie wybrany bok niższy, niż front uniesie — ostrzeżenie z przyciskiem wyższego;
  - front ponad 140 mm wyżej niż bok — ostrzeżenie z „Dodaj reling” / „Zostaw bez relingu” (reling w zamówieniu: komplet, 30 zł);
  - szuflada szersza niż 600 mm — kątownik Sevroll 40343 i 4 wkręty 3,5 × 13 na szufladę same w zamówieniu (folder V-BOX s. 7: dno przykręcone do frontu; decyzja użytkownika 2026-10-31, N178), uwaga to informacja;
  - płyta inna niż 18 mm — ostrzeżenie, bo liczby z katalogu są dla 18.
- **Zamówienie**: „Prowadnica Sevroll V-BOX 3D Slim … mm”, cena z cennika wg wysokości boku i NL.
- **Plan wierceń**: kreska prowadnicy na boku, przegrodzie albo wsporniku.

## DXS-3D

- **Skrzynka z płyty półek — pełna, z przodem** (zdjęcia szuflady od użytkownika, 2026-10-26):
  - boki na zewnątrz, długość NL − 10, oklejona górna krawędź;
  - tył i **przód skrzynki** między bokami, na konfirmaty przez boki od zewnątrz; przód jak tył: góra równo z bokami, dół równo ze spodem dna (bok − 10, także gdy tył jest ręcznie niższy), oklejona górna krawędź;
  - dno między bokami oraz między przodem a tyłem (NL − 10 − 2 × grubość płyty), na konfirmaty przez boki i 2 konfirmaty z przodu skrzynki w czoło dna (50 mm od końców, zakrywa je front);
  - front szuflady przykręcany od środka przez przód skrzynki — 4 wkręty 4 × 30 (w rogach).
- **Szerokość dna i tyłu** = światło kolumny − 2 × (6,5 + grubość płyty); przy płycie 18 mm to światło − 49. Od boku szafki do boku skrzynki jest 6,5 mm.
- **Pion od spodu prowadnicy**:
  - dół boku na +17 mm;
  - spód dna i tyłu na +27 mm, więc boki schodzą 10 mm poniżej dna;
  - najniższa prowadnica stoi 2 mm nad dnem szafki (instrukcja Sevroll „2 (min.)”; 2026-11-24 rano było 0, tego samego dnia decyzja użytkownika: wracamy na 2 mm **z notatką montażową** „przykręcaj do kreski, nie kładź prowadnicy na dnie”); przy froncie wpuszczanym nie niżej niż dół frontu;
  - front zawsze sięga spodu prowadnicy (27 mm poniżej spodu dna) i ją zasłania.
- **Bok**: auto jak wyżej (najwyższy z luzem 5 mm) albo ręcznie w mm. Puste pole pokazuje „auto N”. Przy froncie obniżonym podfrezem (także górnym pod płytą) bok auto kończy się równo z górą frontu — nie wystaje w szczelinie nad nim (2026-10-25); ręcznie wpisany wyższy — ostrzeżenie z „Zmień bok szuflady na N mm”.
- **Tył**: auto = bok − 10, góra równo z bokami. Ręcznie można niżej; wyżej daje ostrzeżenie z przyciskiem powrotu, a ponad to, co jest nad szufladą (wieniec, półka, szuflada wyżej, z luzem 5 mm) — błąd „skrzynki nie da się złożyć ani wsunąć” z przyciskiem (audyt GPT N128).
- **Wkręty frontu**: zwykle 4 × 30. Gdy przód skrzynki + front − 3 mm nie mieści 30 mm (np. 16 + 12 mm), program sam bierze krótszy (25 / 20 / 16 mm) — w zamówieniu i planie wierceń — z ostrzeżeniem i przyciskiem „Dopisz do notatki montażowej” (decyzja użytkownika 2026-10-28, N117). Poniżej 16 mm — błąd.
- **Wspornik fixa przy szufladach**: musi mieć długość najdłuższej prowadnicy — liczy się NL wybrane w szufladach, nie domyślne kolumny (N144).
- **Najniższa możliwa skrzynka**: bok 40 / tył 30 mm. Gdy auto nie mieści nawet takiej — błąd „nie ma miejsca na skrzynkę DXS-3D” z przyciskami „Zmniejsz do N szuflad” / „Zmień na DXS-3D”.
- **Wąskie formatki skrzynki** (reguła wszystkich formatek):
  - poniżej 30 mm — błąd;
  - 30–60 mm — ostrzeżenie z „Tak, docinam ręcznie”, a przy boku / tyle także „Zwiększ do 60 mm”, gdy bok 60 mm się mieści.
- **NL**: 250–600 co 50, bez 270. Wysuw (B z tabeli) jest krótszy od NL, np. NL 500 → 470 mm — ten sam wysuw w 3D i w kontroli kolizji (N127).
- **Przeszkoda / wycięcie przed szufladą**: przycisk proponuje tylko długości z katalogu systemu tej szuflady (DXS bez NL 270 — N110); przeszkoda pod skrzynką albo nad nią (poza zakresem boku i dna) nie skraca szuflady (N111).
- **Inne kontrole**: płyta inna niż 16 / 18 / 19 mm — ostrzeżenie; kolumna za wąska na skrzynkę — błąd.
- **Zamówienie**:
  - „Prowadnica Sevroll DXS-3D Synchro”, komplet na szufladę (NL i indeks w opisie), 50 zł bez względu na NL;
  - konfirmaty skrzynek doliczone do konfirmatów („dno, tył i przód przez boki, przód w dno”);
  - „Wkręt 4 × 30 do frontu szuflady” — 4 na front DXS-3D (bez ceny domyślnej).
- **Plan wierceń**:
  - kreska spodu prowadnicy na boku szafki; prowadnicę przykłada się do kreski i przykręca 3 wkrętami bez nawiercania;
  - przód prowadnicy 4 mm za krawędzią szafki (przy froncie wpuszczanym + grubość frontu);
  - boki skrzynki: konfirmaty dna (licząc od przedniej krawędzi boku — dno zaczyna się za przodem), tyłu i przodu (oś przodu 9 mm od przedniej krawędzi);
  - przód skrzynki: 2 konfirmaty w czoło dna, 9 mm nad dołem, 50 mm od końców; notatka „front od środka” (4 wkręty 4 × 30);
  - tył: otwór zaczepu ⌀6 × 10 mm, 11 mm nad dołem;
  - dno: sprzęgła (20415), 75 mm od boku.

## Skąd liczby

- **V-BOX**: `instrukcje/Folder-Szuflada-V-BOX-18mm-online.pdf`, str. 6. Pion skrzynki to decyzja użytkownika 2026-10-05.
- **DXS-3D**: katalog Sevroll 2026, s. 110–113 (`instrukcje/Katalog-Akcesoria_PL_2026…`). Odczyty i odpowiedzi użytkownika są w `BLEDY.md`, „Ustalone: Szuflady DXS-3D Synchro”, oraz w `AI_NOTES.md` (2026-10-21).
- **Decyzje użytkownika** (w `BLEDY.md`):
  - luz 5 mm nad bokiem;
  - reling przy froncie > 140 mm nad bokiem;
  - reguła 60 / 30 mm;
  - cena DXS 50 zł;
  - V-BOX domyślny;
  - przyciski „Zmniejsz” / „Zmień na DXS-3D” (2026-10-22).

## Gdzie w kodzie i testy

- **Obliczenia**: `computeGeo`, kolumna szuflad (gałąź V-BOX, `szufladaDxs`); stałe `VBOX`, `DXS`, `SZUFLADA_ZAPAS`, `BACK_CLEAR`, `MIN_DOCIECIE`.
- **Interfejs**: `setColKind`, `addDrawer`, `setDrawerSystem`; przyciski w `NoteLine` (`fixh`, `fixnl`, `fixback`, `szufmniej`, `szufdxs`, `szufsys`, `reling…`, `zwieksz60`) i `przyciskiSzuflad` w `App`.
- **Wybór systemu w krokach** (użytkownik 2026-12-01: „rozgraniczyć prowadnice na te z metalowymi bokami i z płyty i te, które są na cichy
  domyk, i te push to open”; „TANDEMBOX zwykły czy 65 kg to późniejszy wybór … a nie od razu jako kolejny typ”). Makieta szczegółowa,
  zakładka Szuflady, dla całej kolumny: **boki szuflad** metalowe / z płyty (`mak-szuf-boki`; zmiana grupy — pierwsza prowadnica grupy,
  otwieranie zostaje) → **prowadnice** z grupy: V-BOX / TANDEMBOX albo DXS-3D / TANDEM (`mak-szuf-system`) → **nośność** tylko przy
  TANDEMBOX: lekkie (do 30 kg, 578) / ciężkie (do 65 kg, 576) (`mak-szuf-nosnosc`) → **otwieranie** cichy domyk / push to open
  z nazwą wersji push (V-BOX PUSH II, TIP-ON BLUMOTION, DXP-3D PUSH, TIP-ON; `mak-szuf-otwieranie`). W technicznym lista przy szufladzie
  w grupach „Boki metalowe / Skrzynka z płyty — cichy domyk / push to open”, przy TANDEMBOX osobne pole „nośność”
  (`szuflada-nosnosc`). Stałe `SZUF_BOKI`, `SZUF_PROWADNICE`, `SZUF_NOSNOSC`, `SZUF_PUSH`; `grupaSystemu`, `rodzinaSystemu`,
  `podstawaSystemu`; zapis jak dotąd przez `ustawSystemIPush` (wartości z `MAK_SYSTEMY_SZUF`). Przejście z TANDEMBOX na inny system
  zdejmuje `nosnosc` i zestaw TIP-ON (`tiponJ`) — wcześniej zostawały przy DXS-3D.
- **Push to open** (użytkownik 2026-11-23; katalog Sevroll 2026 w `instrukcje/`): przy szufladzie (technicznie) albo dla całej kolumny
  w makiecie szczegółowej (zakładka Szuflady, „otwieranie” — „push to open”, `mak-szuf-otwieranie`) wybór „V-BOX PUSH II” albo „DXP-3D PUSH”
  (`drawer.push`, `ustawPushSzuflady` — zdejmuje uchwyt, przy DXP NL > 550 wraca na auto; powrót do cichego domyku oddaje uchwyt).
  Skrzynka i wiercenia jak w wersji z cichym domykiem; DXP-3D tylko NL 250–550 (`nlSystemu(sys, push)`). Zamówienie: prowadnice PUSH II /
  DXP-3D PUSH, przy V-BOX PUSH II z frontem szerszym niż 500 mm drążek synchronizujący (LS = LW − 106 z 1100 mm, 11 zł) i 2 kpl. mocowań
  na drążek (10 zł) — użytkownik 2026-11-23: „przy 550 był problem, także powyżej 500”. Uwaga: front co najmniej
  4 mm od korpusu (DXP 3–5 mm) — w programie tylko w uwadze, rysunek bez szczeliny. Osobnego odbojnika tip-on przy szufladach nie ma:
  z cichym domykiem nie działa („miękki domyk **lub** system PUSH”).
- **Blum TANDEMBOX antaro** (użytkownik 2026-11-23; `instrukcje/blum/`, odczyt w `instrukcje/SPIS.md`): system „TANDEMBOX” (nośność 30 / 65 kg —
  osobne pole po wyborze TANDEMBOX, 2026-12-01) przy szufladzie (technicznie) i dla kolumny w makiecie szczegółowej. Liczy się jak V-BOX (`boxSystemu` — te same obliczenia, tabela `TBX`):
  - wysokości N / M / K / C / D — klasa = najmniejszy front (góra boku, przy C i D góra tyłu — decyzja użytkownika): 79,5 / 95,5 / 127,5 / 176 / 208;
    góra skrzynki nad dołem szyny 79,5 / 95,5 / 127,5 / 189 / 221 (przestrzeń Blum 82,5 … 224 minus 3), luz nad nią 3 mm (Blum);
  - spód dna i tyłu 9 mm nad dołem szyny (użytkownik); tył z płyty 69 / 84 / 116 / 167 / 199 mm, dno LW − 75 × NL − 24, tył LW − 87;
  - **dno i tył z płyty półek (18)** z wymiarami Blum dla 16 mm — **ostrzeżenie, którego nie da się odhaczyć** (`staly`), i notatka montażowa:
    frezować krawędzie do 16 mm (decyzja użytkownika);
  - nośność 30 kg (prowadnica 578, NL 270–600; N tylko 400–550 — błąd z przyciskiem) albo 65 kg (576, NL 450–650, bez N) — `drawer.nosnosc`;
  - plan wierceń: dolna krawędź prowadnicy, wkręty w osi 33 mm, otwory z tabeli Blum (`TBX.otwory`, 19 — opcjonalny);
  - zamówienie: „Szuflada Blum TANDEMBOX antaro” — komplet (prowadnice, boki, mocowania frontu i tyłu), 205 zł; bez relingu bocznego V-BOX,
    bez kątownika pod dno; push — TIP-ON BLUMOTION (niżej).
  - **TIP-ON BLUMOTION** (push, 2026-11-24; katalog Blum 2027/2028 s. 407–409): systemy „TANDEMBOX TIP-ON” / „TANDEMBOX 65 kg TIP-ON” — bez uchwytu, te same prowadnice; prowadnica najniższej szuflady **3 mm nad dnem** / przegrodą („min 36” do osi wkrętów zamiast 33 — decyzja użytkownika); w zamówieniu „Zestaw Blum TIP-ON BLUMOTION do TANDEMBOX” wg NL i wagi szuflady — **„udźwig”** przy szufladzie (`drawer.tiponJ`): NL 270–300 S0 do 10 kg / S1 10–20 kg, NL 350–600 L1 do 20 kg / L3 15–30 kg, 65 kg — L5; domyślnie S1 / L1 („do 20 kg”); synchronizacja na szufladę: wnętrze od 287 mm — reling T60.1125W dociąć LW − 240, 238–286 — T60.300D (LW − 214), węższe — błąd z „Zmień na TANDEMBOX”; najniższa szuflada w korpusie od 750 mm — uchwyt relingu T60B000H i kątownik pod dno Z96.2011 (po 1); informacja „front 2,5 mm od korpusu (FS)” i notatka montażowa. Ceny — do ustalenia z użytkownikiem (Allegro).
- **Blum TANDEM 17–19 mm (560F)** (użytkownik 2026-11-23; katalog Blum 2026 s. 454–461 w `instrukcje/blum/`): wybór „TANDEM (17–19 mm)”
  przy szufladzie i „TANDEM” w makiecie szczegółowej. Ta sama budowa co DXS-3D, więc w programie to DXS-3D z flagą `drawer.blum`
  (`dxsParam`, tabela `TANDEM`): prowadnica najniższej szuflady **na dnie szafki** (Blum nie pokazuje odstępu; DXS-3D — 2 mm, z notatką montażową),
  **spód dna 27,5** mm nad dołem szyny, **boki 12** mm poniżej dna (rysunek 12–15), luz nad skrzynką **min. 7** mm, wkręty prowadnicy
  w osi 37 mm nad dołem szyny, pierwszy 37 mm od przedniej krawędzi; NL 250, 270, 300 … 600; skrzynka i front jak DXS-3D (pełna skrzynka
  z płyty 18, front od środka 4 × 30); zamówienie „Prowadnica Blum TANDEM 560F” — komplet 100 zł.
  - **TANDEM z TIP-ON** (push, 2026-11-24; katalog Blum s. 536–537): wybór „TANDEM TIP-ON (17–19 mm)” — `drawer.blum` + `drawer.push`, bez uchwytu; prowadnica 560F{NL}T (110 zł) zamiast 560F BLUMOTION; spód dna 28,5 nad dołem szyny (zwykły 27,5), boki 16,5, wkręt w osi 38; przy froncie wpuszczanym korpus NL + X + 7 (zwykły + 3); synchronizacja — profil T57.1140S docięty na LW − 39 (do LW 1179, 17 zł); informacja „front co najmniej 3,5 mm od korpusu”.
- **Rysunki i 3D** (uchwyt tylko przy `d.handle`, bez uchwytu front bez żadnego znaku — `palce`): `szufladaOdCzola`, `szufladaZGory`, `szerWnetrzaSzuflady`; bryła 3D `skrzynkaBryly`, wysuw `wysuwSzuflady`.
  - Z przodu (otwarte) skrzynka DXS ma boki, tył i dno; przy uchwycie frezowanym skrzynkę widać też przy zamkniętych frontach (pod frezem).
  - Z przodu (otwarte) front szuflady zostaje przygaszony; przy szufladzie wewnętrznej za drzwiami przesuwnymi pod nim widać prowadnice także bez „wyposażenia” (`SkrzynkaZaPrzesuwnymi`, 2026-11-17). Prowadnice V-BOX z przodu od `dr.bx0` / `dr.bx1` (bok zabudowy, wspornik fixu).
  - Kolumny szuflad o innym podziale mają osobne kolumny wymiarów (`grupySzuflad`); kolumny o tym samym podziale — wspólną.
  - Z boku i z góry każdy front rysuje się wg swojego montażu (`d.inset`) — front szuflad na korpusie w szafce wpuszczanej stoi przed korpusem; obrys skrzynki z góry od `dr.bx0` (np. za wspornikiem fixu).
- **Testy**: `macierzszuflad` (317 układów, każdy przycisk naprawy sprawdzany), `audyt2d` (rysunki = rzut brył 3D; pełna lista szuflad z `SZUF2D=1`), `szuflady`, `dxs`, `audytszuflad` (klikane jak użytkownik), `tylkol`, `bokszuf`, `audytwierc` (plan wierceń V-BOX), `ruchy`, `audytmacierz`.

## Szuflady za drzwiami przesuwnymi (2026-11-16)

W szafie z drzwiami przesuwnymi szuflady stoją w zabudowie (dwa boki 18 mm przy ściankach kolumny i wieniec = półka nad szufladami), cofniętej o 80 mm za tory. Front jest wewnętrzny, z podfrezem. Dolna prowadnica 18 mm nad dnem, front 13 mm. Bok V-BOX „auto” jak wszędzie (najwyższy, jaki się zmieści); opcja szafy przesuwnej — niski 127. Szczegóły: `opisy/przesuwne.md`.

## Szuflady za drzwiami na zawiasach (2026-12-20)

Inny typ niż szuflada z frontem wewnątrz (wpuszczanym): to szuflady **za** zwykłymi drzwiami na zawiasach, w wybranym świetle
między półkami (Techniczny → „Szuflady za drzwiami”, Makieta szczegółowa → przycisk „Szuflady za drzwiami”; dane `col.szuflWewn`).
Do 4 szuflad, drzwi i półki zostają. Front wewnętrzny bez uchwytu, cofnięty od wewnętrznej strony drzwi (`cofSzufladWewn`; przy
drzwiach wpuszczanych + grubość frontu). Prowadnice z szafki, potem ciągu i pomieszczenia (`systemKontekstu`).

- **Dystans prowadnicy** (Darek 2026-12-20, `DECYZJE.md`): od strony zawiasu (przy dwojgu drzwiach — z obu stron) zawsze **dwie płyty
  18 mm sklejone** w 36 × 60 mm (wysokość do zmiany, najmniej 60), długość jak prowadnica — jedna płyta nie zostawia miejsca na regulację
  zawiasu. Skrzynka i front węższe o 36 mm na każdy dystans (564 → 528 / 492). Formatka „Dystans prowadnicy — lewy/prawy, poziom, kolumna,
  szuflada” (2 szt., bez okleiny, z płyty korpusu albo półek 18 mm; inna grubość — błąd).
- **Mocowanie**: od środka przez obie warstwy w bok, zawsze **3 wkręty 4 × 50** (`DYST_WKRETY`) na dystans — 50 mm od przodu, w połowie,
  50 mm od tyłu (`dystansWkretyX`), 12 mm pod górną krawędzią (`dystansWkretY`, nad wkrętami prowadnic — oś do 37 mm), przed założeniem
  prowadnicy. Dystanse po obu stronach jednej przegrody na tej samej wysokości — wkręty drugiego przesunięte o 30 mm. Plan wierceń:
  na boku wiersz „dystans prowadnicy” (dolna krawędź, odległość przodu od krawędzi, bez wiercenia), na dystansie wkręty i prowadnica
  (otwory od przedniej krawędzi dystansu). Zamówienie: „Wkręt 4 × 50”; kolejność montażu: skleić, przykręcić, potem prowadnica.
- **Kontrole**: zawias omija pasma dystansów (jak półkę); dystans za niski na oś wkrętów prowadnicy, nachodzące dystanse, wzmocnienie,
  wycięcie narożnika, element kolizyjny — błąd i bez wierceń prowadnicy. Wysuw: obrót skrzydła i uchwytu 90–110° w modelu (bez ramienia
  zawiasu) — „od ok. N°” to podpowiedź, nie dowód dopasowania zawiasu.
- **Testy**: `szuflady-za-drzwiami`, `szuflady-wewn-*` (w tym `szuflady-wewn-mocowanie-dystansu`, `szuflady-wewn-macierz`), `szuflady-mieszane-systemy`.

W Makiecie przy zmianie liczby lub dodawaniu szuflad za drzwiami półki są usuwane tylko jeśli po zmianie mieści się komplet frontów z luzami. Gdy komplet się nie mieści, zostaje dotychczasowy układ i pojawia się komunikat.
