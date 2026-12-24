# Założenia makiety „Dodaj” i ich stan w aplikacji

Spis wszystkiego, co ustaliliśmy przy makiecie testowej (`makiety/dodaj.html`) i później przy makiecie w aplikacji. Każdy punkt
jest porównany z aplikacją (`szafki.jsx`, tryb Makieta). Prośba użytkownika 2026-11-15: „zrób sobie plik założeń, jakie tam były
i co poprawialiśmy, i porównaj z tym, co mamy”.

Źródła: komentarze z datą w `makiety/dodaj.html` (43 decyzje), „Wersja 2–24” w `AI_NOTES.md`, `makiety/BRAKI.md`, rozmowy
z użytkownikiem do 2026-11-15.

Stan: **jest** — działa w aplikacji (test w nawiasie); **dorobione 15.11** — brakowało, dodane w tej zmianie; **inaczej** —
działa, ale inaczej niż w makiecie (powód); **do decyzji** — czeka na odpowiedź użytkownika.

Zasada na przyszłość: przy każdym porównaniu z makietą sprawdzamy nie tylko napisy i przyciski, ale też **zachowanie przy
przeciąganiu i dwukliku** (przyciąganie, linie pomocnicze, okienka). Tego zabrakło w rundach 3–4.

## 1. Rysunek — przeciąganie, dotknięcie, dwuklik

| Założenie (makieta) | Stan w aplikacji |
|---|---|
| Sprzęt / klocek / wzór z palety przeciągany na rysunek; zielone ramki tam, gdzie może stanąć | jest (`makieta4`, `makieta5`) |
| Wzór z palety przy szafce wolnostojącej (zaznaczonej albo upuszczony na nią) — na koniec ciągu tego rodzaju w pokoju (szafa / kuchnia), nowa ściana tylko bez takiego ciągu | jest (24.11, `makieta19`, `opisy/makieta.md`) |
| Zakładka Drzwi: „Zawiasy (cała szafka)” — GTV / Blum CLIP top BLUMOTION (jak karta „Zawiasy” w technicznym) | jest (24.11, `opisy/drzwi.md`) |
| Widok z boku szafki wiszącej — podłoga i wymiar od podłogi | jest (24.11, `makieta19`) |
| „Dotknij, potem miejsce” (telefon); pasek „Wybrany” | jest (13.11, `makieta16`) |
| Postawiony sprzęt przesuwany przeciąganiem (w słupku, na blacie, wycięcia), też w widoku „Z góry” | jest (`makieta12`, `makieta16`) |
| „Przesuń” w karcie (przesuwanie dotknięciem) | jest (`agd-przesun`) |
| Wzór upuszczony przed / za szafką (połowa szafki — „+” przy styku) | jest (`wstawWzor`, `przed`) |
| Szafka przesuwana w ciągu przeciągnięciem korpusu, znacznik „przed / za” | jest (`makieta6`) |
| Uchwyt szerokości (prawa krawędź), co 10 mm | jest |
| Uchwyt wysokości (górna krawędź; w kuchni nie dolna — pod blat), co 10 mm | jest |
| **Wysokość łapie górę szafki obok** (użytkownik 15.11: „moment złapania do wysokości szafki obok”) — 40 mm, napis „równo z „…””, ciągła zielona linia | dorobione 15.11 (`makLapanieWys`, `makieta17`); w pliku makiety uchwyt wysokości szedł co 10 mm bez łapania — łapała półka (45 mm) i przegroda (±15) |
| **Uchwyt dołu szafki górnej** (użytkownik 15.11: „górę szafki da się przesuwać, a dołu nie”) — łapie „jak inne”; po puszczeniu pytanie: tylko ta / cały ciąg (dół) / cały ciąg przesuń (decyzja 15.11) | dorobione 15.11 (`makLapanieDol`, `makieta-pytanie-dol`, `makieta18`) |
| **Blenda — górna krawędź przeciągana, łapie sufit i górę szafek obok** (użytkownik 15.11: „ręcznie nie da się złapać, żeby blenda była do sufitu”) | dorobione 15.11 (`makLapanieBlendy`, cały ciąg z tą samą górą, `makieta18`) |
| **Wysokość łapie sufit** („do sufitu”, z blendą) | dorobione 15.11 (`makieta18`) |
| Uchwyt głębokości z góry | jest |
| Przegroda przeciągana, co 10 mm, kolumna ≥ 100 | jest (`makieta15`) |
| **Przegroda ±15 mm od środka — przyciąga na środek** (Wersja 21) | dorobione 15.11 („— na środku”) |
| Szuflady: chwyt całej szuflady (górna połowa — linia nad nią, dolna — pod nią), linie między szufladami | jest (`makieta11`) |
| „Szuflada + drzwi”: szuflada przeciągana pod / nad drzwi, linia podziału (100–400) | jest (`makieta13`) |
| Półki przeciągane co 10 mm, ≥ 60 od sąsiednich, 40 od dołu / góry | jest (`makieta9`) |
| **„Równo z półką obok”** — półka najechana na półkę innej szafki / kolumny staje na tej wysokości, linia pomocnicza (Wersja 18) | dorobione 15.11 (`makLapaniePolek`, 45 mm, tylko z wskaźnikiem nad tamtą szafką / kolumną — jak w makiecie; `makieta17`) |
| Drążek przeciągany między półkami | jest |
| Uchwyty tylko w zaznaczonej szafce i tylko w swojej zakładce (Wersja 16–17) | jest |
| Pojedyncze kliknięcie tylko zaznacza; dwuklik / prawy przycisk — „Co zmienić?” | jest (`makieta8`) |
| Dwuklik na półce — światło pod / nad nią (najwyższa: od góry), „Usuń tę półkę” | jest |
| **W okienku półki „Półki po równo”** | dorobione 15.11 (`mak-polki-rowno`) |
| Dwuklik na przegrodzie — światła kolumn, „Przegroda na środek” | jest (`makieta15`) |
| Dwuklik na szufladzie — wysokość frontu | jest |
| **W okienku szuflady „Ta szuflada jak po równo”** (zmienia tylko tę) | dorobione 15.11 (`mak-szuflada-rowno`) |
| Esc przerywa przeciąganie | jest (`makieta15`) |
| Zielone ramki w miejscu szafek (też w widoku „Z góry”) | poprawione 14.11 (legenda przesuwała rysunek, `makieta17`) |

## 2. Widoki i przełączniki

| Założenie | Stan |
|---|---|
| „Z góry” + „Z przodu” razem; Z boku, 3D, 45° | jest |
| „Dopasuj” — cały rysunek w oknie, także „Z góry” + „Z przodu” razem (z napisami wymiarów) | poprawione 05.12 — audyt GPT N196 (`audytgpt16`: 1440 × 950, 1280 × 720, 1024 × 700) |
| „Z boku” ciągu: nazwy szafek czytelne, bez nachodzenia (szafki tej samej wysokości, różnej głębokości) | poprawione 05.12 — audyt GPT N195 (`audytgpt16`, też technicznym) |
| Maskownica boku „do lica frontów” w rzucie z góry: napis „gł. 620 (600 + 20)”, uchwyt głębokości i ramka zaznaczenia przy przedniej krawędzi płyty (nie na linii korpusu) | poprawione 26.11 (zgłoszenie użytkownika; `lakier`) |
| Wyrównanie szafek o różnej głębokości w zakładce Ciąg: korpusy w linii / fronty w linii (bez uskoku przy wpuszczanych) / plecy przy ścianie | 01.12 — decyzja użytkownika (`wyrownanie`) |
| Maskownica boku domyślnie do lica korpusu („gł. 600”), „do lica frontów” do wyboru w karcie (zakładka Szafka i Wzmocnienia) | 01.12 — decyzja użytkownika (`lakier`) |
| „Tylko zaznaczona szafka” przy szafce w L: Z boku / Z góry / 3D z kontekstem rogu (front 285, nie 896), 3D z ramieniem, maskownicami i kątownikiem | poprawione 26.11 (`geoZProjektu`, `brylyRamienia3D`; `funkcje`, `bryla3d`) |
| Przełączniki: Z góry, Ciąg górny, Ciąg dolny, Fronty, Blat, Wyposażenie, Kolory płyt, Wymiary | jest; 1.12: bez blatu roboczego „Blat” → „Wieniec” (włączony — wieniec zasłania wszystko, wyłączony — z góry widać przegrody między szufladami, skrzynki i prowadnice), „Wyposażenie” tylko przy wyposażeniu (`maWyposazenie`) |
| Plecy widać z przodu przez otwarte wnętrze (użytkownik 1.12: „z włączonymi kolorami płyt [kolor pleców], bez kolorów płyt jasne, tak żeby dało się rozróżnić, co jest plecami, a co bokiem czy półką”) | jest 1.12 (`plecyZPrzodu`, `data-el="plecy-z-przodu"`, `cab.plecyRys`): tylko z „Kolorami płyt” — kolor pleców o 10 % ciemniej (wariant A po zrzutach, „zlewa się plecówka z szafkami”; 35 % → 10 % po drugich zrzutach: „trochę jaśniejsze”), wymiary we wnętrzu z obwódką; bez nich plecy białe jak dawniej, a kolory płyt jak w technicznym (użytkownik 1.12: „plecy nie mogą być jak lustro … kolory z wyłączonymi kolorami płyt mają być tak, jak były wcześniej w technicznym, tylko włączanie miało dodatkowo kolorować plecy”; szarość `MAK_SZARE` z 11.11 wycofana) |
| **Start „Co projektujesz?”** (użytkownik 21.11: „bardzo dobry pomysł”) — przy „Nowy projekt”: rodzaj, ściana, sufit → ciąg i pierwsza szafka, makieta | dorobione 22.11 (`start-rodzaj`, `makieta19`) |
| **Przegrody pionowe cofnięte od frontu** (użytkownik 22.11: „brak możliwości manipulowania głębokościami przegród”) — pole i przyciski w zakładce Przegroda; biurko wiszące — o grubość frontu, fronty przed przegrodami z luzem | dorobione 22.11 (`przegrody-cof`, `makieta19`, `funkcje`) |
| **System szuflad w szczegółowej** (użytkownik 23.11: wybór „też w szczegółowej”) — zakładka Szuflady, wiersz „prowadnice”: V-BOX / V-BOX PUSH II / DXS-3D / DXP-3D PUSH dla wszystkich szuflad kolumny (jak lista przy szufladzie w technicznym); Blum dojdzie do tej samej listy | dorobione 23.11 (`mak-szuf-system`, `MAK_SYSTEMY_SZUF`, `ustawSystemIPush`, `makieta19`); **1.12 w krokach** (użytkownik: „rozgraniczyć … metalowe boki i z płyty … cichy domyk i push to open”; „TANDEMBOX zwykły czy 65 kg to późniejszy wybór”): „boki szuflad” metalowe / z płyty → „prowadnice” z grupy (V-BOX / TANDEMBOX, DXS-3D / TANDEM) → „nośność” lekkie 30 / ciężkie 65 kg (tylko TANDEMBOX) → „otwieranie” cichy domyk / push to open (z nazwą wersji push) — `mak-szuf-boki`, `mak-szuf-nosnosc`, `mak-szuf-otwieranie` |
| **Biurko wiszące przesuwane w górę / w dół na rysunku** (użytkownik 22.11: „wyrównać do półki szafki obok”) — dolna krawędź przesuwa całe biurko, łapie półki; 23.11: „nie przyciąga się do półek szafki obok i nie pokazuje tej linii jak w szafkach górnych” — łapie też półkę między poziomami (szafa z szufladami na dole), obie krawędzie każdej półki, złapane — długa linia jak przy szafkach górnych | dorobione 22.11, poprawione 23.11 (`data-u="pion"`, `makLapaniePion`, `makieta19`, `funkcje`) |
| **Panel nad rysunkiem zwijany jak paski w technicznym** (użytkownik 17.11: „zasłania rysunek”) — „▼”, jedna linia ze streszczeniem, zoom zostaje, pamięta przeglądarka | dorobione 17.11 (`mak-panel-zwin`, `makieta19`); 22.11 osobno „Pomieszczenie i zabudowa” i „Widoki” (`mak-widoki-zwin`) — „jak w technicznej” |
| Blat z góry zasłania szafki dolne, podział na kawałki | jest (13.11) |
| **Ciąg górny widoczny na blacie z góry** (użytkownik 15.11: „blat zasłania ciąg górny”) | poprawione 15.11 |
| Rzut szafek górnych na blacie, „↑ górne N / ↓ wolne N” | jest |
| Ściana z szerokością (pole, ±100), „wolne / brakuje N mm”, „Poszerz ścianę”, „Usuń …” | jest (`makieta15`) |
| Lista „Ciąg” = ściany (ciąg górny idzie ze swoją ścianą) | poprawione 14.11 |
| W zakładkach z wnętrzem (Półki, Przegroda, Wzmocnienie) drzwi otwarte, szuflady zamknięte | poprawione 14.11 |
| Legenda nad rysunkiem | jest |

## 3. Karta Szafka

| Założenie | Stan |
|---|---|
| Lakierowanie (MDF) w zakładce Szafka (prosta i szczegółowa): fronty / opaski / cokół / korpus / półki, skróty, kolor, grubość MDF | jest (26.11, `lakier`) |
| Wzory (1 drzwi 450, 2 drzwi 800, szuflady 600, zlewowa 800, słupek 600, szafa, komoda, biurko, biurko z kontenerem) | jest |
| Szerokość (chipy), front, wnętrze (półki, przegroda, drążek), wzmocnienia (para pod blat), „Co zrobi program”, „Przesuń w ciągu”, „Usuń” | jest (runda 3, `makieta15`) |
| Listy „Ciąg dolny / Ciąg górny” | jest |
| Szafka górna: dół od podłogi, front, półki, przegroda, „Bez szafki górnej” | jest |
| Cały ciąg górny: dół / góra od podłogi | jest |
| **Od blatu do dołu szafek górnych (prześwit) — pole** (użytkownik 15.11: „brak opcji wymiaru od blatu, stały 500”) | dorobione 15.11 (`mak-gorny-od-blatu`) |
| **Ciąg górny „do sufitu”** (użytkownik 15.11: „brak opcji przesunięcia szafki do samego sufitu”) | dorobione 15.11 (`mak-gorny-do-sufitu`) — na styk; na zawieszkach ostrzeżenie i „Blenda 100 mm do sufitu” (decyzja 15.11) |
| **Blenda nad szafką w karcie szafki górnej i słupka, „do sufitu”** (użytkownik 15.11: „gdzie jest opcja blendy nad górnymi?”) | dorobione 15.11 (było tylko w zakładce Ciąg i w szczegółowej) |
| Ciąg górny wzdłuż ściany: od lewej / od prawej, mm, „przy słupku” | dorobione 14.11 |
| **Ciąg górny to osobny ciąg** — jego wysokość idzie za jego szafkami (użytkownik 14.11) | poprawione 15.11 (bez „nie zgadza się z ciągiem” przy jednej szafce, bez „To słupek” przy górnej) |
| Wysokość słupka 1800 / 2000 / 2120 / 2200, „= równo z górnymi” | jest |
| Rodzaj zabudowy: kuchnia / szafa / wolnostojąca | jest (od 08.12 w karcie „Szafka”, nie w nagłówku — niżej) |

## 4. Szuflady i półki

| Założenie | Stan |
|---|---|
| Zwiększenie liczby szuflad zachowuje wariant prowadnic kolumny, nośność i otwieranie | poprawione 23.12, `makUstawSzuflady`, `audyt-nl-katalog-auto` |
| Szuflady 1–5, „usuń szuflady”, „Fronty po równo” | jest |
| **Wysokość każdej szuflady z osobna w karcie** (użytkownik 15.11: „szybka wysokość każdej z osobna”) | dorobione 15.11 (`mak-szufl-fronty`) |
| „Szuflada + drzwi”: u góry 170 / na dole 200, 1 / 2 drzwi, „Szuflada typowa” | jest |
| Szuflady w szafie na dole, typowo po 220 mm (Wersja 12, 21) | jest — po 220 też w słupku (decyzja 15.11: „220 wszędzie”, `MAK_SZUFL_SLUPEK`) |
| **Słupek ze sprzętem: pod sprzętem 2 szuflady, nad nim 1 drzwi i 1 półka**; pod sprzętem nie mieszczą się szuflady — od razu pytanie z przyciskami („1 większa szuflada” / przesunięcie sprzętu); szuflady już są, a wrzucamy sprzęt — staje wyżej, na nich (Darek 15.12) | jest (15.12, `makSlupekUkladAgd`, `pytanieSzuflad`; gdy nie mieści się nawet 1 szuflada (mniej niż 100 mm) — „nic się tam nie zmieści”: „Sprzęt na dno słupka” / „Sprzęt wyżej — 1 szuflada” (6 runda, zastępuje „Bez szuflad pod sprzętem” z drzwiami); to samo ostrzeżenie w Uwagach) |
| Lodówka nigdy w słupku — osobna „Zabudowa lodówki” (boki, góra, pionowe wzmocnienie z tyłu na dole, 1 lub 2 drzwi, bez cokołu, nad lodówką 30–100 mm, domyślnie 60); stare projekty — ostrzeżenie z przyciskiem (Darek 15.12); 4 runda: wnęka z karty lodówki (1781), drzwi 10 mm nad podłogą, wzmocnienie 100 mm; 6 runda: lodówka wolnostojąca w słupku — ostrzeżenie i zabudowa z drzwiami albo bez, domyślnie bez drzwi | jest (15.12, wzór `zabudowa-lodowki`, w palecie lodówka „Do zabudowy”; ostrzeżenie „Lodówka w słupku” z „Zamień na zabudowę lodówki”; wolnostojąca — zabudowa bez drzwi 736 × 1968, w karcie „Front lodówki” z drzwiami / bez zmienia wymiary, `zabLodRozmiar`) |
| Słupek z dwoma sprzętami: górny sprzęt od wysokości blatu, pod dolnym 1 szuflada (Darek 15.12: „c z 1 szuflada”; było: dolny na 700) | jest (15.12; 1 szuflada od 100 mm światła, `MAK_SZUFL_NISKA`) |
| Klocki 1–4 w istniejącym świetle (użytkownik 14.12; MK65-08) | jest (gałąź `claude/paczka-48-2026-12-16`): zielona ramka dokładnego światła; sąsiednie półki i drążek zostają. Za małe światło — pytanie „Niższa szuflada” / „Usuń półkę” (Darek 14.12: „b i c z pytaniem”); ≥ 60 mm nad szufladami — bez automatycznej półki: „Zwiększ szuflady” / „Dołóż półkę” → drzwi (1 / 2) albo klapa ↑ / ↓ (Darek 15.12); etykieta „upuść: …” nad rysunkiem, nie przesuwa go |
| Półki po równo, półki w kolumnach przy przegrodzie, „pod drążkiem ↕N”, „↕N od góry” | jest |
| Drążek 60 mm pod półką (makieta) | jest — oś rury 60 mm pod płytą (decyzja 15.11: „to robimy 60”, `DRAZEK_POD_PLYTA`; było 70) |

## 5. AGD

| Założenie | Stan |
|---|---|
| Jeden kafelek na rodzaj (lodówka, mikrofala, ekspres, zmywarka), rodzaj w karcie | jest (10.11) |
| Płyta / zlew: rozmiary, wymiary z karty modelu, położenie od początku blatu i od przodu, ociekacz L / P | jest |
| Kontrole wycięć: szersze niż wnętrze, < 30 od końca blatu, nachodzenie / < 50 między, za blisko przodu / tyłu | jest (30 mm — decyzja 13.11) |
| Kaseta / komora pod blatem a wzmocnienie leżące — pomarańczowo na rysunku | jest |
| Słupek: piekarnik / mikrofala / ekspres, „Na wysokość blatu”, „Pod blat”, „Góra do dołu szafek górnych”, „Zamień miejscami”, „Razem”, −/+50 | jest |
| **Mikrofala wysoko (dół > 1300) — ostrzeżenie „w aplikacji też”** (08.11) | było tylko w karcie AGD; dorobione 15.11 w Uwagach |
| **Piekarnik za wysoko** (użytkownik 15.11) | dorobione 15.11 w Uwagach, próg 1100 (dół) — potwierdzony 15.11 |
| Okap: rodzaje, 50 / 60 / 90, dół okapu (pole, ±50, „650 nad płytą”), min. 650 / 750, szerszy niż szafka | jest |
| Lodówka: do zabudowy (wnęki 88–194, ślizgowo / na stałe / bez frontu, 1 / 2 fronty), podblatowa w ciągu, podblatowa w szafce (mała na dnie), wolnostojąca (luzy L / P / nad / tył, „na równo”) | jest (14.11) |
| Zmywarka do zabudowy 60 / 45, wolnostojąca pod blatem / z pokrywą | jest |
| Zmywarka: uchwyt i otwieranie klapą w dół | dorobione 14.11 |
| Mikrofala / ekspres wolnostojące na blacie: rozmiary, „wystaje przed blat” | jest |

## 6. Decyzje późniejsze (rozmowy 10–15.11)

| Decyzja | Stan |
|---|---|
| Para pod blat: płaskie z przodu, stojące z tyłu | jest |
| „Wystaje” lodówki — od przodu blatu | jest |
| Blat: zalecenie odsunięcia szafek od ściany; od końca blatu 30 mm; różne głębokości w rogu — informacja | jest |
| Głębokość dolnych kuchennych 550; nowy ciąg kuchenny 17 mm od ściany; szuflady NL 500 | jest (14.11) |
| Skrzydło a wysunięta szuflada obok — informacja, nie błąd | jest (14.11) |
| Złącze Sevroll Blendo do cokołu i blendy nad szafkami | jest (15.11): cokół — opcja, domyślnie klipsy, pod dnem; blenda nad szafką — domyślnie Blendo, opcja nóżki i klipsy jak cokół; co ok. 600 mm (zrzuty z filmu w `instrukcje/sevroll-blendo/`). Blenda przy ścianie — nowy element (15.11, `makieta18`): sama do ściany, w licu drzwi, pas w głąb wzdłuż boku szafki (bez Blendo — decyzja użytkownika) |
| Sufit ściany: pole „wys.” nad rysunkiem działa też dla ciągu górnego (uwaga o suficie liczy blendę) | poprawione 15.11 (`sufitSciany`) |
| Wzór „Szafa do zabudowy” w palecie „Szafa w zabudowie”: 2000 mm, drzwi przesuwne, cokół, bez blendy, do sufitu z luzem 5 mm (przy znanym suficie); karta Drzwi: „na zawiasach / przesuwne”, skrzydła (same / 2 / 3 / 4), szczotka odbojowa | jest (16.11, `makieta19`, `opisy/przesuwne.md`); szuflady na dół kolumny za drzwiami przesuwnymi — zabudowa pod szuflady (boki + wieniec), front wewnętrzny z podfrezem cofnięty o 80, prowadnica 18 nad dnem; bok V-BOX jaki się zmieści, opcja niski 127; wzór „Szafa do zabudowy z szufladami”; podwójne boki (zewnętrzny do podłogi, wewnętrzny cofnięty o 80), osobno z lewej / z prawej, we wzorach włączone, cokół w obrysie, bez nóżek; 17.11: wzór z szufladami — szuflady po obu stronach, bez drążka (wzór bez szuflad — z drążkiem); „odsuń skrzydło” w karcie Drzwi (2, 3, 4 skrzydła — rysunek, z góry, 3D), bez frontów front szuflady przygaszony jak wszędzie, pod nim prowadnice (decyzja 17.11) |
| Kafelek „Zamówienie” także w makiecie prostej (karty Formatki z eksportem do Korner Go, Rozkrój, Produkty, Wycena) | jest (03.12; użytkownik: „w makiecie prostej nie mamy kafelka zamówienie”) |
| „cały ciąg” przy płycie w szczegółowej — ta sama płyta co w zaznaczonej szafce (kolor z dekorem; własna płyta z arkuszem i kodem Kornera) w pozostałych szafkach ciągu, zaznaczona bez zmian | poprawione 05.12 (audyt GPT N210, `plytaNaCiag`, `audytgpt18`); wcześniej szedł sam kolor wszystkim, także źródłu |
| Szafka w L w ciągu: zamiast „Kopiuj obok” — „Kopiuj do wolnego rogu…” (okienko z narożnikami bez szafki w L; kopia na końcu ciągu przy rogu, oryginał bez zmian); bez wolnego rogu — informacja | 05.12 (audyt GPT N216 i decyzja użytkownika „kopia między następnymi ścianami”; `mak-kopiuj-rog`, `kopia-l`, `mak-kopiuj-l`) |
| Wybór pustego pomieszczenia (lista „Pomieszczenie”) — okienko „„…” jest puste”: + Dodaj szafkę / Usuń to pomieszczenie / Zostań tutaj; samo przejście nic nie dodaje | 05.12 (audyt GPT N217, `pusty-pokoj`, `audytgpt18`) |
| Nagłówek nad rysunkiem (nazwa ciągu, „− / +” i pole ściany, wysokość, rodzaj zabudowy) — ciąg wybrany w menu „Ciąg”; przy „Ciąg zaznaczonej szafki” — ciąg tej szafki; paleta „Dodaj” zostaje przy zaznaczonej | jest (06.12, audyt GPT N221) |
| „Ściana niższa niż szafki” i „wyrównaj do szafek” liczą z blatem roboczym („z blatem (858 mm)”) | jest (06.12, audyt GPT N222) |
| Widok „Z góry”: szafki wolnostojące z zakresu pod rzutem ciągów, w tej samej skali, z nazwą na rzucie; bez ciągów — wszystkie wolnostojące; z boku / 3D / 45° — napis, że ich tam nie ma | jest (06.12, audyt GPT N223; rysunek pokazowy do akceptacji) |
| Widok „Z przodu”: szafki wolnostojące pod ciągami w skali ciągów (wcześniej na całą szerokość okna, kilka razy większe) | jest (06.12, przy N223; rysunek pokazowy do akceptacji) |
| Wymiary z góry i z boku idą za listą „Wymiary” (przy „żadne” — bez wymiarów we wszystkich rzutach) | jest (06.12, audyt GPT N241) |
| „Ciąg górny” i „Ciąg dolny” wyłączone — rysunek pusty z napisem (z góry, z boku, 3D), bez zastępczego rzutu zaznaczonej szafki | jest (06.12, audyt GPT N242) |
| „Wyposażenie” wyłączone — sprzęt znika też z 3D pojedynczej szafki | jest (06.12, audyt GPT N243) |
| Szafka wolnostojąca z blatem z płyty — rysunek (z przodu i z góry) obejmuje nawisy blatu | jest (06.12, audyt GPT N244) |
| Przeciąganie przerwane przez przeglądarkę (dotyk przejęty na przewijanie) — jak Esc: podgląd znika, nic się nie zapisuje | jest (06.12, audyt GPT N245) |
| Rzut z góry wolnostojącej: przełącznik „Blat” chowa / pokazuje wnętrze tak samo jak przy ciągach | jest (06.12, audyt GPT N271) |
| Menu ciągu „Ciąg zaznaczonej szafki” bez zaznaczenia przechodzi na „Wszystkie ciągi” (bez pustego rysunku) | jest (06.12, audyt GPT N272) |
| Lista rozwijana makiety z klawiatury: strzałki, Home / End, Esc, Tab | jest (06.12, audyt GPT N273) |
| 3D wymuszone (np. szafka w L) — napis zamiast cichej zmiany widoku; klik w szafkę na rzucie z boku ją zaznacza | jest (06.12, audyt GPT N291, N292) |
| Pasek narzędzi: „Fronty” tylko w widoku z przodu, „Z góry” tylko w widoku z przodu | jest (06.12, audyt GPT N293, N294) |
| „Tylko zaznaczona szafka” + „Z góry”: rzut szafki z góry **nad** jej rysunkiem, jak przy ciągach (rysunek szafki trochę mniejszy) | jest (07.12, decyzja użytkownika; `audytgpt21`) |
| „Wszystkie ciągi i szafki wolnostojące”: wolnostojące w tej samej skali co ciągi | jest (07.12, decyzja użytkownika po porównaniu przed / po; audyt GPT N223; `audytgpt19`) |
| Ciąg górny: dialog „dół ciągu” — liczby w przyciskach to rzeczywisty ruch, opcja bez ruchu wyłączona z powodem; „do sufitu” z tej samej funkcji (`ruchDoluCiagu`) | jest (06.12, audyt GPT N371, N372, N312; `funkcje`, `makieta18`) |
| Pole „Góra ciągu” odrzuca za niską wartość czerwoną ramką i podaje „najwyższa szafka sięga N mm” | jest (06.12, audyt GPT N313, N314) |
| Powiązany ciąg górny: „Poziom montażu” pokazuje wysokość od podłogi i zapisuje prześwit | jest (06.12, audyt GPT N320) |
| „Wszystkie opcje”: Esc zamyka, Tab zostaje w panelu (nic pod spodem nie da się kliknąć klawiaturą) | jest (06.12, audyt GPT N328; `audytgpt21`) |
| „Ciąg zaznaczonej szafki” przy szafce wolnostojącej — same szafki wolnostojące (bez przypadkowych, pomniejszonych ciągów pokoju) | jest (07.12, pełny przebieg; `makieta12`) |

### Prototyp planu pomieszczenia (GPT + Claude, 07.12; testy tylko w artefakcie)
Niezależny od kolejności projektowania mebli: rzut 2D ścian z dowolnymi kątami, pomiar otworów od obu stron i przypinanie
istniejących ciągów. Szczegóły: [Plan pomieszczenia GPT](../PLAN_POMIESZCZENIA_GPT.md), zasady: [opisy/plan.md](../opisy/plan.md).

| Założenie | Stan w aplikacji |
|---|---|
| Plan testujemy w bieżącym artefakcie na claude.ai; od 08.12 przycisk także na GitHub Pages (po scaleniu) | jest (08.12, `plan-szafki`) |
| Rogi z programu: przypinasz jeden ciąg, ciąg w rogu i szafki górne stają same; puste odsunięcie dosuwa róg do narożnika planu | jest (07.12, `plan-szafki`) |
| Szafki zamiast klocka: każda szafka ze swoją wysokością, cokół / nóżki, blat, szafki górne, ramię szafki w L | jest (07.12, `plan-szafki`) |
| Kontrole per szafka: okno nad blatem, szafka górna na oknie, wentylacja zasłonięta, woda za szafką / w szafce | jest (07.12, `plan-szafki`) |
| Każda ściana ma swój sufit; na jednej ścianie może być obniżony fragment (dwie wysokości) | jest (07.12, element „Obniżenie sufitu”, `plan-szafki`) |
| Te same wymiary, zmienialne w dwóch miejscach (decyzja 07.12: plan to nakładka na program): sufit ściany na planie = sufit ciągu w programie — plan bierze go przy otwarciu, „Zapisz plan” zapisuje zmianę w programie | jest (07.12, `plan-szafki`) |
| Długość ściany i odsunięcie ciągu — te same w planie i w programie (decyzja 07.12 „połącz oba”); szafki górne przesuwają się z dolnymi; lista „Po zapisaniu planu w programie zmieni się” | jest (07.12, `plan-szafki`, `plan-pomieszczenia`) |
| Lewa / prawa ściany jak z pokoju (twarzą do ściany), także przy obrysie rysowanym w drugą stronę | jest (07.12, `plan-szafki`) |
| Pas obniżonego sufitu w U (ściana główna + nawroty), na rzucie, ścianach i w 3D; niższy sufit wygrywa w części wspólnej; pas poza obrysem blokuje zapis | jest (07.12, GPT, `plan-sufit-u`, `plan-sufit-skosy`) |
| Punkty elektryczne G / W / P jako odniesienie (bez projektu instalacji i bez PDF); czerwona kolizja fizyczna osobno od „sprawdź dostęp” | jest (07–08.12, GPT, `plan-instalacje`, `plan-gniazdko-lodowka`) |
| Edycja każdego elementu bez kasowania; „Zapisz plan” nieaktywne przy otwartej edycji (nic się nie gubi) | jest (07.12, GPT) |
| Gniazdka za szafką warstwami: plecy (→ „Dodaj otwór w plecach”), korpus, sprzęt na jego wysokości (głębokość z instrukcji albo z wnęki); otwór w karcie „Wycięcia” | jest (08.12, `plan-gniazdka-slupek`) |
| Jeden sufit bazowy pomieszczenia: puste ściany go przejmują (bez obniżeń sąsiednich), ściana z własnym sufitem go zachowuje; kilka niezależnych obniżeń na jednej ścianie, kontrola — najniższe nad szafką | jest (08.12, GPT, `plan-sufit-u`, `plan-szafki`, `makieta7`) |
| Sufit na rysunkach: pozioma kreska z gęstymi ukośnymi kreskami, w elewacji planu schodki obniżeń | jest (08.12, GPT, `makieta7`) |
| Na pustym planie zielone „Wczytaj wymiary z projektu”: znane ściany razem, połączone tylko przez zapisany róg; bez zgadywania obrysu i brakującej wysokości | jest (08.12, GPT, `plan-wczytaj-wymiary`, `plan-wymiary-starszego-projektu`) |
| Najpierw obrys (cały rzut), potem szczegóły ściany po kliknięciu; podgląd następnego odcinka z długością; magnes 90° do poprzedniej ściany, prowadnica do startu; przeciąganie narożników; bez automatycznej ściany zamykającej | jest (08.12, GPT, `plan-rysowanie-etapami`) |
| „Zapisz plan” u góry po prawej; obrót rzutu o 90° (tylko widok); kolory płyt / frontów; blat półprzezroczysty nad dolnymi, górne z przerywanym obrysem i legendą | jest (08.12, GPT, `plan-szafki`) |
| Makieta szczegółowa: strzałki poprzednia / następna ściana przy „Ciąg” i poprzednia / następna szafka przy „Szafka” (zakres rysunku, bez zmiany pokoju) | jest (08.12, GPT, `makieta-nawigacja-scian`, `makieta-nawigacja-szafek`) |
| Rodzaj zabudowy (Kuchnia / Szafa / Wolnostojąca) w karcie „Szafka” jako ustawienie całego ciągu — nie w nagłówku rysunku | jest (08.12, GPT, `makieta7`) |
| Pas ściany za meblami w rzucie z góry cieńszy o 20% (100 → 80), lico i wymiary bez zmian | jest (08.12, GPT) |
| „Otwór w dowolnym miejscu” także w Makiecie szczegółowej („Wycięcia i kolizje”), jedna lista z Technicznym i z planem | jest (08.12, GPT, `plan-gniazdka-slupek`) |
| Interfejs graficzny jak w makiecie: kafelki, przeciąganie na rzucie i w widoku ściany, mniej pól do wpisania | częściowo (08.12: rysowanie i przeciąganie narożników na rzucie; przeciąganie w widoku ściany — do zrobienia, GPT) |
| Szafki wolnostojące na planie | do zrobienia |
| Zakres cokołu w zakładce „Cokół i nóżki”: „Cały ciąg” (domyślnie) / „Tylko ta szafka” (cokół lokalny, np. tylko przed zmywarką), „Przywróć ustawienia ciągu” | jest (13.12, PR GPT #56 z domyślnym „Cały ciąg” — decyzja użytkownika; `makieta-cokol-lokalny`, `plan-cokol-lokalny`) |
| Plan: skrzydło drzwi w otworze (zawiasy z lewej / prawej patrząc z pokoju, do pokoju / na zewnątrz, szerokość), łuk na rzucie, kolizja skrzydła z kątem i przejście przed drzwiami | jest (13.12, decyzja użytkownika „Dane drzwi w planie”; `plan-drzwi-skrzydlo`) |
| Plan i rysunek połączone w obie strony: odsunięcia ciągów, długość ściany (zmiana na rysunku po zapisie planu przechodzi do planu), sufit; stary zapis — pytanie „co powstało pierwsze” | jest (13.12, AP-13 — decyzja użytkownika; `plan-polaczenie-rysunek`) |
| Plan: drzwi standardowe „60”–„100” (skrzydło nominał + 44 mm, do zmiany), podpowiedź typowego otworu w murze; opaska domyślnie 60 mm (zmiana przy otworze, 0 — bez) z kontrolą: szafka na opasce — czerwone „odsuń / podnieś o N mm” | jest (13.12, decyzja użytkownika „Narazie 1 ale też 3”, „60 mm”; `plan-drzwi-opaska`); liczby drzwi do potwierdzenia przez GPT |
| Plan: pokój prostokątny — przy zmianie długości ściany (wpisanej w planie albo z rysunku) pytanie, czy ściana naprzeciwko ma ten sam wymiar („Tak” — kąty proste zostają, „Nie” — sam koniec ściany) | jest (13.12, decyzja użytkownika; `plan-polaczenie-rysunek`) |
| Makieta szczegółowa, kolumna z drzwiami: przycisk „Szuflady za drzwiami” (szuflady wewnętrzne za drzwiami na zawiasach, drzwi i półki zostają; inny typ niż front „wewnątrz”) — pełna edycja w Technicznym | jest (`szuflady-za-drzwiami`, `szuflady-wewn-*`; nazwa od 2026-12-20, `DECYZJE.md`) |
| Makieta szczegółowa, karta Szuflady: przy szufladach za drzwiami liczba 1–4, system i „usuń szuflady” dotyczą szuflad za drzwiami (drzwi zostają); wiersz „fronty szuflad”: jak szafka / nakładane / wewnątrz korpusu | jest (`makieta-szuflady-za-drzwiami`, 2026-12-21) |

## Ustalenia przy szafce

| Założenie (20.12.2026) | Stan w aplikacji |
|---|---|
| Zwinięta sekcja w panelu szafki (Szczegółowa i Techniczny), kafelek zbiorczy tylko w Makiecie szczegółowej; plus obejmuje szafki bez wpisów, ołówek edytuje wpis | Jeden wspólny dziennik po stałym numerze szafki; prywatny do świadomego przekazania do montażu. `opisy/ustalenia-szafek.md`, test `ustalenia-szafek`. |
