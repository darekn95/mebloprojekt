# Plan pomieszczenia (prototyp)

Ściany pokoju z otworami i elementami technicznymi, a na nich ciągi z programu. Plan służy do sprawdzenia, czy zabudowa pasuje
do pomieszczenia. Szafek nie zmienia. Wspólne wymiary (długość ściany, odsunięcie ciągu, sufit) zmienia razem z programem — po „Zapisz plan”.

Stan: prototyp, który budujemy razem z GPT (od 2026-12-07). GPT robi obsługę okna planu (kafelki, przeciąganie, pola),
Claude — połączenia z programem (ten opis). Przycisk „Plan pomieszczenia” jest **we wszystkich wersjach** (od 2026-12-08, decyzja
użytkownika „Też na Pages”; wcześniej tylko artefakt). Zapis planu (`rooms[].plan`) zostaje we wszystkich wersjach.

## 1. Co program liczy sam

- **Ciągi z programu, nie z planu.** Rozmieszczenie bierzemy z `runLayout`: rogi, odsunięcia, szafki w L, ciąg górny nad dolnym.
  Plan tylko przenosi je na ścianę.
- **Przypinasz jeden ciąg z łańcucha.** Łańcuch to ciągi połączone rogiem razem z ciągiem górnym nad dolnym.
  Reszta łańcucha staje sama, tak jak w programie. Przypięcie innego ciągu z tego samego łańcucha zastępuje poprzedni.
- **Te same wymiary w planie i w programie** (decyzja użytkownika 2026-12-07: „te same wymiary i po prostu zmienialne w dwóch
  miejscach”, „połącz oba”). Plan to nakładka na program:
  - **długość ściany** — `run.wallW` ciągów dolnych przy tej ścianie;
  - **odsunięcie ciągu** — `run.offset` i `run.offsetFrom` (od lewej albo od prawej), to samo pole co w programie;
  - **sufit** — `run.ceiling`, niżej.
  Ramka przypiętego ciągu zaczyna się zawsze w lewym narożniku ściany (`mount.at` = 0), a położenie wynika z odsunięcia.
  W oknie planu zmiany są robocze (`mpPlanProjektRoboczy`): rysunek i kontrole liczą już z nowymi wymiarami,
  a program dostaje je przy „Zapisz plan”. Lista „Po zapisaniu planu w programie zmieni się” mówi, co dokładnie się zmieni.
- **W obie strony** (AP-13, decyzja użytkownika 2026-12-13: zmiany w planie idą do rysunku „i w drugą stronę to też musi działać”):
  - odsunięcie ciągu jest jedno (pole programu) — rysunek zmienia plan od razu, plan zmienia rysunek przy „Zapisz plan”;
  - długość ściany: „Zapisz plan” zapamiętuje w planie, jaką długość ma po nim program (`plan.sync`: ciąg → `run.wallW`). Gdy przy
    otwarciu `run.wallW` ≠ `sync` — długość zmieniono na rysunku później, plan bierze ją sam (`mpPlanPoczatek`, `mpPlanDlugoscNa`: koniec
    ściany jak przy „Zastosuj … długość”) i mówi o tym w ramce „Z rysunku (zmienione po ostatnim zapisie planu)” (`plan-z-rysunku`);
  - **stary zapis** (bez `sync`) różny od rysunku albo ze starą kotwicą (`mount.at` ≠ 0) — pytanie „Co powstało pierwsze — rysunek
    czy plan?” (`plan-pytanie-pierwszy`), „Zapisz plan” zablokowany do odpowiedzi. „Rysunek” — plan bierze długość i położenie
    z rysunku (kotwica bez `at`), „Plan” — rysunek dostaje je z planu po zapisie (dawne zachowanie). Odpowiedź (`plan.pierwszy`)
    zapisuje się z planem; potem rozstrzyga już `sync`.
  - **pokój prostokątny** (decyzja użytkownika 2026-12-13: „przy zmianie wymiaru ściany powinno być zapytanie czy ściana na przeciwko
    ma taki sam wymiar”): zamknięty obrys z 4 narożnikami i kątami prostymi (`mpPlanProstokat`, ±0,5°). Długość z rysunku i długość
    wpisana w planie („Zastosuj nazwę lub długość”) czeka na pytanie „Pokój jest prostokątem — czy ściana naprzeciwko (Ściana N,
    teraz X mm) też ma L mm?” (`plan-pytanie-naprzeciw`), „Zapisz plan” zablokowany do odpowiedzi. „Tak” — koniec ściany i następny
    narożnik przesuwają się razem (`mpPlanDlugoscNa(…, rownolegle)`): ściana obok przesuwa się równolegle, kąty proste zostają,
    naprzeciwko ta sama długość. „Nie” — przesuwa się tylko koniec tej ściany (ściana obok robi się skośna). „Anuluj” (tylko przy
    długości wpisanej w planie) — bez zmiany. Kilka długości z rysunku — po kolei; ta, która po poprzedniej odpowiedzi już się
    zgadza, bez pytania; gdy pokój przestał być prostokątem — reszta bez pytania (sam koniec ściany). Obrys inny niż prostokąt — bez
    pytania, jak dotąd.
- **Szafki górne przesuwają się razem z dolnymi.** Gdy plan przesuwa ciąg dolny (np. dosunięcie do rogu przy dłuższej ścianie),
  ciąg górny tej ściany przesuwa się o tyle samo, bo jego odsunięcie w programie liczy się od końca ściany.
- **Puste odsunięcie ustawia ciąg samo.** Program próbuje: bez zmiany, od lewej 0, od prawej 0 (dosunięty do prawego rogu).
  Wybiera to, przy którym każdy ciąg stoi przy ścianie i róg z programu wypada w narożniku planu.
  Uwagi o oknach albo wodzie nie przesuwają ciągu.
- **Każda szafka osobno.** Szafka ma swoje położenie i wysokość, razem z cokołem albo nóżkami pod korpusem i blendą nad nim.
  Osobno liczą się ramię szafki w L, blat (`runTop`: od, długość, głębokość, wierzch) i szafki górne.
  Dawniej (wersja GPT) cały ciąg był jednym klockiem o wysokości najwyższej szafki.
- **Lewa i prawa strona ściany** — tak, jak widzi ją ktoś stojący w pokoju twarzą do niej, jak elewacja w programie.
  Przy obrysie rysowanym w drugą stronę lewa strona to koniec odcinka.
  Otwory i elementy są zapisane od początku odcinka, a `mpPlanLewo` przelicza w obie strony.
  `mount.at` = 0 (ramka od lewego narożnika). Stare zapisy z `at` ≠ 0 — pytanie „co powstało pierwsze” (wyżej, „W obie strony”).

## 2. Co ustawiasz ręcznie

- **Obrys:**
  - narożniki XY albo odcinki: długość, skręt (domyślnie 90°), przekątna;
  - gotowy prostokąt 4 × 3 m;
  - nazwa, długość i wysokość każdej ściany.
- **Otwory:**
  - okno: od lewej albo prawej, od parapetu albo sufitu;
  - otwór drzwiowy; przy nim **skrzydło drzwi** (decyzja użytkownika 2026-12-13): „bez drzwi / nie wiem”, zawiasy z lewej albo z prawej
    (patrząc z pokoju na ścianę), otwierane do pokoju albo na zewnątrz, szerokość skrzydła (puste = szerokość otworu, nie szersze) —
    `o.skrzydlo = { zawiasy, kierunek, w }`; na rzucie łuk skrzydła (`plan-2d-skrzydlo`), na liście otworów opis skrzydła.
  - **drzwi: typ i rozmiar** (decyzja 2026-12-14): przylgowe albo bezprzylgowe, rozmiar 60–100. Dla „60” szerokości
    skrzydło / otwór / cały obrys: 645/680/750 albo 635/695/755 mm; każde kolejne oznaczenie dodaje 100 mm. To podpowiedzi,
    nie wymiary montażowe. Wysokość podaje użytkownik. Zapis zachowuje `o.skrzydlo.typ`, `o.skrzydlo.rozmiar` i rzeczywiste wymiary.
    Ręczny pomiar nie znika po wyborze typu ani rozmiaru. „Przywróć szerokości startowe” świadomie zastępuje trzy szerokości.
    Odchylenie powyżej 40 mm wywołuje żółtą sugestię w tym samym polu. „Popraw wymiar” wraca do pola;
    „Zmień rozmiar na …” pojawia się, gdy wymiar pasuje do sąsiedniego rozmiaru, i zachowuje wpis ręczny.
    Skrzydło szersze od otworu pozostaje błędem geometrii, niezależnie od sugestii.
    Szerokości startowe (mm; `MP_PLAN_TYPY_DRZWI` → `mpPlanDrzwiStandard`, uzgodnione z użytkownikiem w rozmowie z GPT 2026-12-14,
    `DECYZJE.md`). Ostrzeżenie, gdy wpis różni się o więcej niż 40 mm (`mpPlanDrzwiOdchylenie`; próg potwierdzony przez użytkownika
    2026-12-14). Wybiera się tylko typ i rozmiar, bez marki; własny pomiar ma pierwszeństwo:

    **Przylgowe**

    | rozmiar | skrzydło | otwór w murze | obrys z opaskami |
    |---|---|---|---|
    | „60” | 645 | 680 | 750 |
    | „70” | 745 | 780 | 850 |
    | „80” | 845 | 880 | 950 |
    | „90” | 945 | 980 | 1050 |
    | „100” | 1045 | 1080 | 1150 |

    **Bezprzylgowe**

    | rozmiar | skrzydło | otwór w murze | obrys z opaskami |
    |---|---|---|---|
    | „60” | 635 | 695 | 755 |
    | „70” | 735 | 795 | 855 |
    | „80” | 835 | 895 | 955 |
    | „90” | 935 | 995 | 1055 |
    | „100” | 1035 | 1095 | 1155 |

    Tabela zostaje (użytkownik 2026-12-14: „Mamy tabelę od GPT i możliwość wpisania własnych wartości. Nie wybieramy firmy drzwi tylko
    sam typ”). Dla porównania (Claude, 2026-12-13): skrzydło przylgowe „80” = 844 mm (Castorama, Fortia, OPP), otwór w murze „80”
    900–920 mm (Leroy Merlin; Erkado 922 przy ościeżnicy stałej, 914 przy regulowanej) — przy 922 pojawia się ostrzeżenie
    „Sprawdź wymiar”, wpisany wymiar zostaje.
  - **opaska** (maskownica ościeżnicy, decyzja 2026-12-13: domyślnie 60 mm, zmiana przy otworze): „Opaska (mm), puste = 60”
    (`o.opaska`, 0–200; 0 — bez opaski, brak pola — domyślna `MP_PLAN_OPASKA`); na liście „opaska N mm (domyślna)”.
    Przełącznik „Opaski przy otworze” wyłącza pola i kolizje samych opasek (`o.opaska=0`), bez zmiany sprawdzania
    przejścia i skrzydła. Otwór w murze pozostaje na liście i jest podstawą kontroli zasłonięcia;
    bez osobnego pola „Światło przejścia”. Konflikt szerokości skrzydła z otworem lub obrysem widać przed dodaniem otworu.
    Jeśli wpisano pełny obrys (`o.obrysW`), boczny zasięg opaski na murze wynosi połowę różnicy obrys − otwór.
    To zakłada montaż wyśrodkowany. Nie zmieniono modelu wysokości górnej opaski ani wysunięcia przed ścianę.
    Bez obrysu, w tym w starszych zapisach, zachowanie bez zmian; opaska 0 wyłącza kontrolę opaski.
    Skrzydło leży na środku otworu: oś zawiasów odsunięta od krawędzi otworu o połowę różnicy otwór − skrzydło.
- **Elementy na ścianie:**
  - ścianka działowa;
  - podejście wody;
  - otwór kominowy albo wentylacyjny;
  - wystająca przeszkoda;
  - **obniżenie sufitu** (od, szerokość, wysokość sufitu w tym miejscu, zasięg od ściany w głąb pokoju).
    Na jednej ścianie mogą więc być dwie wysokości sufitu.
- **Ciągi:** ciąg, ściana, „Odsunięcie ciągu (mm)” i „Odsunięcie od” (lewej / prawej) — jak w programie. Puste = ustaw samo.
  Przy ścianie, której długość w programie jest inna, jest „Wpisz N mm” (długość z programu do pola długości ściany).
- **Sufit ściany to jeden wymiar w dwóch miejscach** (decyzja użytkownika 2026-12-07): wysokość ściany na planie i sufit ciągu
  w programie (`run.ceiling`, pole „wys.” makiety, karta ciągu).
  - Plan przy otwarciu i przy przypięciu ciągu bierze sufit z programu (`mpPlanSufitZProgramu`).
  - Po „Zapisz plan” wysokość ściany trafia do sufitu ciągów przy niej (`mpPlanSufityDoProgramu`, `ustawSufitSciany` — dolny i górny
    tej ściany), razem z planem, jako jeden krok Cofnij. Zapisuje się, gdy w programie sufit jest i jest inny, albo gdy wysokość
    wpisano w tym oknie.
  - Domyślne 2600 nowego planu nie nadpisuje „auto” w programie.
  - Od sufitu w programie zależą blendy „do sufitu”, szafki do sufitu i formatki. Zanim zapiszesz, pod planem jest uwaga, co się
    zmieni.
  - Obniżenie na części ściany zostaje tylko na planie, bo program ma jeden sufit na ścianę. O różnicy mówią uwagi.
- **Sufit bazowy pomieszczenia** (decyzja użytkownika 2026-12-08, GPT): pokój ma jedną wysokość bazową (`rooms[].ceilingBase`,
  pole „Sufit bazowy” w planie). Ściana bez własnego sufitu ją przejmuje (`sufitSciany` = własny sufit ściany, a gdy go nie ma —
  baza). Obniżeń z sąsiedniej ściany nie przejmuje. Pierwsze „wys.” wpisane w makiecie w pokoju bez bazy staje się bazą, a ten
  ciąg dostaje `ceilingInherited` (sufit z bazy, nie własny). Zmiana bazy w planie zmienia sufit tylko u ciągów z
  `ceilingInherited`. Ściana z własnym sufitem go zachowuje. Na jednej ścianie może być kilka niezależnych obniżeń.
  Kontrola bierze najniższe obniżenie faktycznie nad szafką. Formatek nie przycina.
- **Notatki na ścianie** (ulepszenie 14, Darek 2026-12-16): na widoku ściany „Notatki na ścianie” → „+ Notatka na ścianie” → klik na
  ścianie (kursor krzyżyk). Notatka ma numer (kolejność w całym planie), tekst, położenie „t mm od lewej, z mm nad podłogą” (patrząc
  z pokoju, przycięte do ściany), „Przenieś” i „Usuń”. Znacznik — żółte kółko na widoku ściany (`plan-notatka-znacznik`) i na rzucie
  przy ścianie (`plan-2d-notatka`). Zapis razem z planem („Zapisz plan”): `plan.notatki = [{ id, wallId, t, z, tekst }]`
  (`mpPlanNormalize` odrzuca notatkę bez ściany albo z wymiarem poza zakresem). PDF projektu: „Notatki na ścianach (plan
  pomieszczenia)” — „Kuchnia: 1) Ściana 1 — tekst (t mm od lewej, z mm nad podłogą)”. Suita `audyt-notatki-rysunek`.

## 3. Kontrole (ostrzeżenia pod planem, `mpPlanKontrole`)

- **Ciąg z łańcucha:**
  - nie stoi przy żadnej ścianie;
  - wychodzi poza ścianę o N mm.
- **Róg z programu:**
  - wypada N mm od najbliższego narożnika planu;
  - narożnik planu ma inny kąt niż 90°.
- **Otwory:** szafka, szafka górna albo blat zachodzi na okno albo otwór drzwiowy.
  Liczy się wysokość tej szafki i wierzch blatu (np. 100 + 720 + 38 = 858 przy parapecie 850), a nie najwyższej szafki ciągu.
  - **Mebel z sąsiedniej ściany** (decyzja 2026-12-13, drzwi przy narożniku): bryła (z frontem) wchodzi w pas otworu na linii
    jego ściany (do 3 mm w pokój) — „— z sąsiedniej ściany (Ściana N) — wchodzi w otwór drzwiowy … na N mm jego szerokości —
    zasłania go”. Szafka odsunięta od tej ściany nie zasłania otworu.
  - **Skrzydło drzwi** (do pokoju; `mpPlanSkrzydlo`, `mpPlanKatSkrzydla`): wycinek koła o promieniu skrzydła od osi zawiasów przy
    krawędzi otworu; bryła (szafka, blat, szafka górna poniżej góry otworu) w wycinku — czerwone „Kolizja fizyczna: … skrzydło drzwi
    (N mm, zawiasy z …, do pokoju) uderza w … przy otwarciu ok. K° — drzwi nie otworzą się do 90°” (K — pierwszy styk, jak w kontroli
    otwarcia frontów). Skrzydło na zewnątrz otwiera się poza pokojem — bez tej kontroli.
  - **Przejście** przed otworem drzwiowym: pas szerokości otworu, w głąb pokoju na szerokość skrzydła (bez danych skrzydła — na
    szerokość otworu); bryła w pasie — żółte „… stoi w przejściu przed otworem drzwiowym (…, pas N mm w głąb pokoju) — zajmuje N mm
    jego szerokości”, bez danych skrzydła z prośbą „Podaj skrzydło drzwi (zawiasy, kierunek)”. Bryła zgłoszona już przy tym otworze
    (zachodzi na otwór, z sąsiedniej ściany, skrzydło) — bez drugiego komunikatu.
  - **Opaska** wokół otworu drzwiowego (każdy otwór drzwiowy, także bez danych skrzydła): pas na licu ściany (20 mm w pokój) z boków
    otworu od podłogi do góry opaski i nad otworem. Bryła na pasie — czerwone „Kolizja fizyczna: … wchodzi na opaskę drzwi (60 mm,
    domyślna — zmień przy otworze) o N mm — odsuń szafkę o N mm od otworu albo przytnij opaskę.” (N — ile trzeba odsunąć, żeby
    szafka wyszła za opaskę). Szafka z dołem nad górą otworu (np. górna obok drzwi) — „— podnieś szafkę o N mm albo przytnij opaskę.”
    Bryła zgłoszona już przy tym otworze — bez drugiego komunikatu.
  - **Paczka 48 (GPT, przeniesione na gałąź `claude/paczka-48-2026-12-16`; testy `audyt-dr65-*`):**
    - „zachodzi na otwór drzwiowy” tylko bryła przy samej ścianie (do 3 mm — luz pleców); szafka odsunięta w głąb pokoju nie stoi
      w progu, tylko ewentualnie w przejściu (DR65-19);
    - skrzydło do pokoju sprawdza też ściankę działową i wystającą przeszkodę (obrys z kątem i wysokość) — czerwone „skrzydło drzwi …
      uderza w ściankę działową … przy otwarciu ok. K°” (DR65-10); ścianka / przeszkoda w pasie przejścia — żółte „… stoi w przejściu
      przed otworem drzwiowym”, także przy drzwiach na zewnątrz (DR65-20);
    - opaska: wchodzi na ściankę / przeszkodę — czerwone, gdy opaska jest (DR65-21); w `mpPlanIssues` ostrzeżenia (nie blokują zapisu):
      opaska wychodzi poza lico ściany (narożnik, sufit) — z odcinkiem i brakującym wymiarem (DR65-04), opaska drzwi zachodzi na okno
      na wspólnej wysokości (DR65-09), opaski dwóch otworów drzwiowych nachodzą na siebie o N mm (DR65-02);
    - obniżenie sufitu nad otworem drzwiowym niższe niż otwór — czerwone „obniżenie sufitu (H mm) wchodzi w otwór drzwiowy” z lokalnego
      profilu sufitu (`mpPlanRzutSufitu`), nie z wysokości ściany (DR65-22);
    - DR65-02, -04, -13 i -22 — zasady zaproponowane przez GPT, potwierdzone przez użytkownika 2026-12-16 (`DECYZJE.md`: wszystkie
      cztery zostają).
- **Blat** (DR65-11, -12, -15): własny blat szafki wolnostojącej jest osobną bryłą z nawisem (rzut, elewacja, 3D — te same wymiary);
  blat nachodzący na szafkę innego ciągu — czerwone „Kolizja fizyczna: blat … nachodzi na szafkę …” (blat z blatem i ten sam ciąg —
  bez kontroli; szafka w L z ramieniem — bez kontroli, jak niżej); blat wychodzi poza ściany pomieszczenia — „Blat „…” wychodzi poza
  ściany pomieszczenia”, niezależnie od korpusu.
- **Elementy techniczne:**
  - ścianka, woda albo przeszkoda, która wystaje ze ściany, wchodzi w szafkę;
  - otwór wentylacyjny zasłonięty szafką;
  - podejście wody za szafką — sprawdź dostęp; plan nie stwierdza, że dostęp przez plecy jest możliwy.
  - gniazdko / wyłącznik / puszka: czerwony komunikat przy fizycznym wejściu w obrys, zwykła uwaga przy zasłonięciu. Dla lodówki wolnostojącej czerwony komunikat sprawdza jej bryłę, a nie pełny obrys miejsca z luzami; w strefie urządzenia nadal trzeba sprawdzić dostęp i wymagany luz.
  - punkty elektryczne, wodne i wentylacyjne są wyłącznie odniesieniem do projektu mebli. Nie generujemy osobnego rysunku instalacji ani PDF-u.
- **Między ciągami:**
  - szafki z różnych ciągów nachodzą na siebie. Jedna szafka nie nachodzi na samą siebie: szafka w L ma korpus przy jednej
    ścianie i „ramię” przy drugiej (dwa ciągi, ta sama szafka) — tej pary nie sprawdzamy (2026-12-15, znalezione testem
    startowym; wcześniej fałszywe „Narożnik L nachodzi na Narożnik L — ramię”);
  - szafka wychodzi poza ściany pomieszczenia.
- **Sufit:**
  - szafka razem z blendą wyższa niż ściana;
  - szafka nie zmieści się pod obniżeniem;
  - obniżenie nad ciągiem, który w programie ma wyższy sufit (blenda i szafki „do sufitu” liczą się do sufitu z programu);
  - przed zapisem: „po zapisaniu planu sufit ciągu w programie zmieni się z X na Y” / „ciąg dostanie w programie sufit Y”.
- **Zapis zablokowany do odpowiedzi** (paczka 48): dwa ciągi tej samej ściany zmienione na rysunku na różne długości — pytanie
  „Wybierz wspólną wartość” z przyciskami „Użyj N mm” / „Zostaw N mm z planu” (`plan-sprzeczne-dlugosci`, DR65-13; wcześniej wygrywał
  pierwszy ciąg); niezatwierdzona wysokość, nazwa albo długość ściany, edycja elementu lub obniżenia — „Zatwierdź lub anuluj zmianę …
  przed zapisaniem planu” (DR65-07); wybrany rodzaj elementu (np. „Gniazdko”) otwiera szkic, który trzeba dodać albo odrzucić (DR65-05);
  „Anuluj” edycji punktu czyści formularz (DR65-06); skrzydło drzwi od 100 mm — węższy otwór bez skrzydła (DR65-01).
- **Z ostrzeżenia do szafki** (ulepszenie 3, Darek 2026-12-16): ostrzeżenie, które dotyczy szafki, blatu albo ciągu, ma „Pokaż” —
  wskazane bryły dostają czerwoną obwódkę na ścianie (`plan-elewacja-wskazana`) i na rzucie (`plan-2d-wskazana`); ostrzeżenie o dwóch
  (nachodzą na siebie, ciąg poza ścianą — wszystkie szafki ciągu) wskazuje wszystkie. Nad listą „◀ Poprzednia / Następna ▶” (w kółko,
  licznik „Uwaga N z M”), opis „Wskazane: „Dolna 1” (Ściana A) — Ściana 1” i „Ukryj wskazanie”. Na widoku ściany, gdy wskazana stoi
  przy innej — przechodzi na tamtą ścianę (jak kliknięcie ściany; z niezatwierdzoną edycją zostaje i mówi dlaczego), w 3D — na rzut.
  Przy wskazanym ostrzeżeniu „Edytuj szafkę „X”” zamyka plan i otwiera tę szafkę w programie; plan zmieniony w tym oknie — „Zapisz plan
  i edytuj „X”” (najpierw zapis; nieaktywne, gdy zapis zablokowany). Cel ostrzeżenia: `mpPlanKontrole` zapamiętuje bryły, przy których
  powstało (`wynik.cele`, pętle `zB` / `zC`) — treść ostrzeżeń bez zmian. Suita `audyt-uwaga-do-szafki`.
- **Błędy obrysu i otworów** (`mpPlanIssues`, GPT) blokują „Zapisz plan”:
  - ściany przecinają się;
  - otwory nachodzą na siebie;
  - otwór albo element wychodzi poza ścianę;
  - obniżenie wyżej niż sufit ściany.

## 4. Skąd liczby

- Decyzje użytkownika z 2026-12-07:
  - dowolna kolejność ścian i mebli;
  - nie zawsze cztery ściany;
  - rogi z programu;
  - szafki zamiast klocka;
  - sufit różny dla ścian i obniżony na części ściany.
- Szczegóły rozmowy z GPT: `PLAN_POMIESZCZENIA_GPT.md`. Kierunek z 24.11: `POMYSLY.md`, „Wizualizacja projektu”.
- Tolerancje rysunku:
  - 3 mm — ciąg na linii ściany;
  - 5 mm — róg w narożniku;
  - 0,5° — kąt narożnika;
  - 2 mm — styk szafek to nie nachodzenie.

## 5. Gdzie w kodzie i testy

- **Kod:**
  - `mpPlanUklad` — łańcuchy, kotwice, bryły szafek i blatów na planie;
  - `mpPlanKontrole` — kontrole;
  - `mpPlanNiepasuje` — ocena dopasowania łańcucha;
  - `mpPlanSufitZProgramu` / `mpPlanSufityDoProgramu` — sufit w obie strony;
  - `mpPlanProjektRoboczy` (długość ściany, odsunięcia, szafki górne za dolnymi), `mpPlanZmiany` (lista zmian i zapis),
    `mpPlanDopasujCiag` (puste odsunięcie);
  - `mpPlanOs` / `mpPlanLewo` — lewa i prawa strona z pokoju;
  - `MpPlanEditor` — okno, GPT;
  - `mpPlanNormalize` — odczyt.
- **Testy:**
  - `plan-szafki` — rogi, szafki, okno, woda, wentylacja, obrys w drugą stronę, sufit, przycisk we wszystkich wersjach;
  - `plan-gniazdka-slupek` — gniazdko za słupkiem: plecy i otwór, piekarnik / mikrofala (głębokość z instrukcji / z wnęki), bok, bez pleców;
  - `plan-gniazdko-cokol` — gniazdko pod szafką: za cokołem, w nóżkę, w cokół ciągu, same nóżki, cokół w obrysie (plecy, boki);
  - `plan-cokol-lokalny` — szafka z cokołem lokalnym w ciągu ze wspólnym cokołem: elewacja, „za cokołem” / „(bez cokołu)”;
  - `plan-otwor-punkt` — otwór a jego punkt: przenieś / zostaw / usuń, stan w zapisie, notatka montażowa, starszy otwór;
  - `plan-drzwi-sasiednia` — mebel z sąsiedniej ściany w otworze drzwiowym / oknie;
  - `plan-drzwi-skrzydlo` — skrzydło drzwi: kolizja (kąt ~28° / ~22°), na zewnątrz, bez danych, przejście, łuk na rzucie, zapis, edycja;
  - `plan-drzwi-opaska` — presety obu typów 60–100, edycja i ostrzeżenia, obrys i regresja opaski 60/0/80, zapis;
  - `plan-polaczenie-rysunek` — AP-13: stara kotwica i stara długość (pytanie, „Rysunek” / „Plan”), długość z rysunku po zapisie (`sync`),
    prostokąt — pytanie o ścianę naprzeciwko („Tak” / „Nie” / „Anuluj”);
  - `plan-pomieszczenia` — obrys, otwory, ścianki, zapis, GPT.
  - `audyt-uwaga-do-szafki` — z ostrzeżenia do szafki (ulepszenie 3); `audyt-notatki-rysunek` — notatki na ścianie (ulepszenie 14);
    `audyt-plan-pomiar-blokada` — pomiar i blokada ścian (ulepszenia 1 i 8, §9).
  - `plan-wczytaj-wymiary`, `plan-wymiary-starszego-projektu` — wymiary ścian z projektu (GPT);
  - `plan-rysowanie-etapami` — rysowanie obrysu (GPT);
  - `plan-sufit-u`, `plan-sufit-skosy`, `plan-instalacje`, `plan-gniazdko-lodowka` — pas sufitu i punkty elektryczne (GPT);
  - `makieta-nawigacja-scian`, `makieta-nawigacja-szafek` — strzałki w Makiecie szczegółowej (GPT).

## 6. Pas obniżonego sufitu

W zamkniętym obrysie wybierz ścianę główną, następnie „Ścianki i elementy techniczne” → „Dodaj pas sufitu”.
Pas obejmuje całą wybraną ścianę. Nawroty w lewo i w prawo mierzymy po sąsiednich ścianach od wspólnego
narożnika, patrząc na ścianę główną od środka pokoju. Zero oznacza brak nawrotu. Głębokość oznacza wymiar
od każdej ściany w głąb, a wysokość pod pasem to wymiar od podłogi (np. 2300 mm przy suficie 2600 mm).
„Edytuj pas” z dowolnej części pasa zmienia cały komplet, „Usuń cały pas” usuwa wszystkie jego części.
Starsze, osobne obniżenia można edytować przez „Edytuj obniżenie”. Po zmianie geometrii ścian, jeśli pas
nie pokrywa już całej ściany bazowej lub nie zaczyna się w narożniku, edytuj go i zatwierdź ponownie.

Pas widać na rzucie, elewacjach i w uproszczonym 3D. Fragment wystający poza zamknięty obrys uniemożliwia
zapis. Jeśli lokalne strefy mają różne wysokości i nachodzą na siebie, w części wspólnej obowiązuje niższy
sufit. Dla każdej szafki kontrola porównuje najwyższy punkt szafki (z blendą) z najniższym sufitem,
którego obszar wchodzi nad jej obrys. Pas nie zmienia wspólnej wysokości ciągu ani automatycznie nie skraca
szafek czy blend. Ręczna zmiana **wysokości ściany** nadal może wpłynąć na formatki „do sufitu” po zapisaniu.

Regresja `testy/plan-sufit-u.mjs`: pas na trzech ścianach, rzut/elewacje/3D, wysokość szafek pod i poza
pasem, zapis, edycja, różne wysokości, niepoprawna głębokość i wklęsły pokój, obrys w odwrotnym kierunku.
Kroki pierwotnego odtworzenia PLAN-U-01–04: `QA_PLAN_SUFIT_U_GPT.md`.

### Kolizja blatu, zapis edycji i skosy (PLAN-U-05–07)

Kontrola lokalnej wysokości obejmuje wierzch blatu i podaje różnicę w milimetrach.
Gdy edycja pasa, pojedynczego obniżenia lub otworu jest otwarta (także szkic nowego otworu
po wpisaniu danych), „Zapisz plan” jest nieaktywne i pokazuje instrukcję zatwierdzenia albo
porzucenia formularza. Wybranie innej ściany nie porzuca szkicu otworu.
„Popraw obniżenie” oblicza położenie względem ściany obniżenia także przy odwrotnym obrysie.
Szafka ustawiona osobno przy ścianie ma przypisanie do pokoju, ściany i strony. Przeniesienie jej do innego pokoju lub do ciągu usuwa to przypisanie. Cofnij przywraca poprzednie ustawienie. Zwykły powrót do pokoju albo odłączenie od ciągu pozostawia szafkę bez przypisanej ściany. Tworzenie wariantu i dołączanie pliku zachowują poprawne ustawienie w kopii. Program pomija odwołanie do innego pokoju w starym pliku, nawet gdy ten numer dostanie nowy pokój (A30).

Przy usunięciu ciągu Plan usuwa jego kotwicę i wpis synchronizacji długości, nie tylko je ukrywa. Następny ciąg o tym samym identyfikatorze nie dziedziczy ściany, a Cofnij przywraca ciąg z jego właściwą kotwicą. Osierocone wpisy usuwa też wczytanie starego projektu (DR65-23).
Pas dochodzący do wypukłego narożnika kończy się na sąsiedniej ścianie również przy skosie;
rzut, 3D i test kolizji korzystają z tego samego obrysu pasa. Nadal blokujemy pas za głęboki
oraz przecinający wnękę. Nie zmieniamy formatek ani reguł produkcji na podstawie lokalnego obniżenia.

Regresje: `testy/plan-sufit-skosy.mjs` (blat 858 mm pod 850 i 860 mm, zatwierdzenie i anulowanie,
pas 600 mm w trapezie i kontrola 5000 mm, import oraz trzy tryby aplikacji).

## 7. Gniazdko za szafką — warstwami (2026-12-08)

Decyzja użytkownika: „nie traktuj całego słupka jak litej bryły”. Punkt elektryczny (G / W / P) za szafką z korpusem sprawdzamy
po kolei od ściany (`mpPlanGniazdkoWarstwy`, dane z `mpPlanUklad` → `bryly[].warstwy`):

1. **Plecy** (`geo.plecyRect`: HDF przybijany, we frezie, płyta na zewnątrz / wewnątrz, plecy w kolumnach). Gdy wysunięcie gniazdka
   (z wtyczką) sięga dalej niż plecy, pojawia się czerwone „**Kolizja z plecami: potrzebny otwór**” z przyciskiem
   „**Dodaj otwór w plecach**”. Dopiero kliknięcie dodaje otwór. Ma on obrys gniazdka i trafia do `cab.otwory` szafki, czyli tej
   samej listy co karta „Wycięcia”. Jest roboczy do „Zapisz plan”, jak inne zmiany. Otwór, który mieści cały obrys gniazdka,
   usuwa kolizję z plecami. Za mały albo przesunięty — kolizja zostaje, z dopiskiem.
2. **Korpus przy tyle:** boki, dno i wieniec (grubość płyty) — „Kolizja fizyczna: … wchodzi w bok / dno albo wieniec”.
   Przy cokole w obrysie dno leży na wysokości cokołu (`warstwy.dnoY`).
2a. **Pod dnem — nóżki i cokół** (decyzja 2026-12-13 „uwaga o dostępie”, `mpPlanPodstawa` → `warstwy.podstawa`). Punkt cały
   pod dnem szafki dolnej to nie kolizja z „obrysem”:
   - sięga nóżki (`geo.legs.miejsca`: `x` od lewego boku, `odTylu` — tył nóżki od tyłu korpusu, kwadrat `legs.w`) —
     czerwone „Kolizja fizyczna: … wchodzi w nóżkę … — tył nóżki N mm od ściany”;
   - sięga płaszczyzny cokołu (cokół ciągu z `runPlinth.segmenty` — tylko odcinki przed tą szafką; własny przy cokole w obrysie
     i przy cokole lokalnym `plinth.local`, bryła wtedy bez `cokWspolny`; cofnięcie `setback` od lica) —
     czerwone „… wchodzi w cokół (ciągu)”;
   - przy cokole w obrysie boki stoją na podłodze — punkt na boku (głębiej niż tył korpusu) to kolizja z bokiem;
   - inaczej żółta uwaga: za cokołem „pod „Szafka”, za cokołem — dostęp po zdjęciu cokołu”, na samych nóżkach „pod szafką (bez
     cokołu) — sprawdź dostęp”.
   Plecy schodzące do podłogi (cokół w obrysie) sprawdzamy najpierw: bez otworu kolizja z plecami, punkt za nimi — „za szafką”.
   Punkt częściowo w korpusie — dalej warstwy korpusu (plecy, dno).
3. **Sprzęt w środku na wysokości gniazdka:** piekarnik, mikrofala, ekspres, lodówka. Tył urządzenia od ściany liczy się z jego
   głębokości. Brana jest głębokość z instrukcji (`dUrz`, pole „Urządzenie — głębokość (z instrukcji)” w karcie sprzętu).
   Gdy jej nie ma, brana jest głębokość wnęki `dMin`, z osobną uwagą „przyjęta z wnęki — wpisz z instrukcji modelu”.
   Lodówka wolnostojąca we wnęce liczy się z wymiarów i luzu z karty. Nie ma stałego odstępu.
   - Wejście w urządzenie daje czerwone „Kolizja fizyczna”.
   - Gdy gniazdko się mieści, jest osobna uwaga „mieści się … — sprawdź dostęp i wentylację wg instrukcji modelu”.
4. **Bez sprzętu na tej wysokości:** „wchodzi do wnętrza szafki na N mm — sprawdź półki, szuflady i dostęp”.
   Półek i szuflad za plecami jeszcze nie liczymy.

Sam styk (wysunięcie równe odległości) to nie kolizja. Otwór wycina się przy montażu: formatki i CSV Kornera zostają pełne, a
otwór idzie do notatki montażowej szafki (karta „Notatka montażowa”, zestawienie PDF: „Otwory do wycięcia przy montażu”).
Nie robimy rysunku instalacji.

**Otwór a jego punkt** (AP-12, decyzja 2026-12-13 „Pytać”):
- Otwór dodany z planu pamięta punkt (`cab.otwory[].punkt` = id elementu planu). Starszy otwór bez `punkt`, który obejmuje punkt
  (i żaden inny punkt tej ściany), rozpoznaje się przy pierwszej zmianie punktu i dostaje `punkt`.
- Punkt przesunięty poza otwór („Zaktualizuj element”) albo usunięty — w formularzu elementów pytanie „Co zrobić z otworem?”:
  „Przenieś otwór do punktu” (tylko przy przesunięciu; stary znika, nowy z obrysu punktu, gdy mieści się w jednej płycie),
  „Zostaw otwór (już wycięty)”, „Usuń otwór”. Bez odpowiedzi otwór zostaje.
- Zostawiony otwór: żółta uwaga w planie „… — punkt przesunięty / usunięty w planie. Otwór zostaje (mógł być już wycięty)”, przy
  „Zapisz plan” stan trafia do `cab.otwory[].punktStan` (`przesuniety` / `usuniety`), a notatka montażowa i PDF dopisują
  „Punkt przesunięty / usunięty w planie — sprawdź, czy otwór jest jeszcze potrzebny.” (też karta „Wycięcia”). Punkt wrócił
  do otworu — stan znika przy następnym zapisie planu.
- Kod: `mpPlanOtworStan`, `mpPlanMiesciPunkt`, w `MpPlanEditor`: `otworyPunktu`, `pytajOtw`, `odpOtw`.

**Otwór w dowolnym miejscu** (karta „Wycięcia” w trybie Technicznym, dawniej „Wycięcie w narożniku (tylne)”):
- „Tylny narożnik” działa bez zmian.
- Nowy jest „Otwór w dowolnym miejscu”: element (formatka szafki po nazwie i numerze), szerokość i wysokość, odległość od lewej
  i od dolnej krawędzi elementu.
- Otwór poza płytą to błąd. Brak elementu (np. po zmianie pleców) to ostrzeżenie.
- Kod: `otworyKorpusu`, `computeGeo` → `otworyMontaz` / `otworyPlecow`.
- Ten sam panel (`OtworyPlytPanel`) jest też w Makiecie szczegółowej, w zakładce „Wycięcia i kolizje” (GPT 2026-12-08). Lista
  otworów jest jedna: ręczne z obu trybów i dodane z planu.

## 8. Wymiary z projektu i rysowanie obrysu (GPT, 2026-12-08)

- **„Wczytaj wymiary z projektu”** (zielony, na pustym planie). Bierze tylko to, co projekt naprawdę ma:
  - długość ściany (`run.wallW`) i sufit (własny albo z bazy) ciągów dolnych z szafkami (`mpPlanWymiaryCiagow`);
  - kolejność tylko z jawnych rogów `run.corner` (`mpPlanLancuchyWymiarow`).
  Niepołączonych ścian nie układa obok siebie, nie dorysowuje ściany zamykającej i nie zgaduje brakującej wysokości (pyta
  o wspólną). Narożnik pamięta swój ciąg (`points[].sourceRunId`) — powiązanie ze ścianą, nie po nazwie.
- **Rysowanie etapami.**
  - Najpierw rzut całego pomieszczenia. Szczegóły ściany (otwory, elementy, ciągi) pokazują się po kliknięciu ściany.
  - W trakcie ruchu myszą widać następny odcinek i jego długość.
  - Magnes 90° liczy się do poprzedniej ściany. Prowadnica pokazuje wyrównanie do startu.
  - Ściana zamykająca nie dorysowuje się sama: dodajesz bok, „Domknij prostokątem” albo potwierdzasz skos.
  - Narożniki da się przeciągać także po domknięciu, ale ruch, który psuje geometrię, się nie zapisuje.
  - Dokładne X/Y — w „Dokładne współrzędne X/Y”.
- **Rzut:**
  - obrót o 90° w lewo / prawo zmienia tylko widok (współrzędne, nazwy ścian i kontrole bez zmian);
  - kolory szafek z płyty korpusu, na ścianie od przodu — z frontów;
  - blat półprzezroczysty nad szafkami dolnymi, szafki górne nad nim z przerywanym obrysem (legenda).

### Walidacja wymiarów obniżenia

Odstęp 0 mm od lewej albo prawej krawędzi jest prawidłowy. Szerokość musi mieścić się na pozostałym odcinku ściany, wysokość od podłogi ma być dodatnia i niższa od sufitu bazowego. Zbyt duża głębokość nie zmienia rysunku ani zapisanych wartości: komunikat podaje maksymalną głębokość dla tego obrysu. Jeśli starszy zapis zawiera odcinek poza obrysem, przy komunikacie wybierz **Popraw obniżenie** (lub **Popraw pas sufitu**), by otworzyć jego wymiary.

## 9. Pomiar na budowie i blokada ścian (ulepszenia 1 i 8, 2026-12-17)

Darek 2026-12-16: „1 też fajny pomysł”, „8 super”. Panel „Pomiar na budowie” w prawej kolumnie rzutu z góry (`plan-pomiar`):
skrót „Do zmierzenia: N · zablokowane ściany: M”, przycisk „📏 Tryb pomiaru” (włączony sam, gdy plan ma już pomiar albo blokady),
„🔓 Odblokuj wszystko”.

- **Stan wymiaru** (`plan.pomiar`, klucze `L:<ściana>` — długość, `H:<ściana>` — wysokość, `O:<otwór>` — otwór „at|w|h|z”):
  - **zmierzony** (zielony) — „✓ zmierzony” zapamiętuje wymiar z planu w chwili kliknięcia (`mm`);
  - **szacunkowy** (szary) — „≈ szacunkowy”;
  - **brak pomiaru** (czerwony) — nikt nie powiedział, skąd wymiar (domyślnie każdy wymiar starego planu);
  - **zmieniony po pomiarze** (pomarańczowy) — zmierzony, ale na planie jest już inny (przeciągnięta odblokowana ściana, długość
    z rysunku, sufit z programu). Przyciski: „✓ zmierzony — obecny wymiar” albo „Przywróć zmierzone N mm”.
  - W trybie pomiaru ściany na rzucie mają kolor stanu długości (`plan-pomiar-sciana`, `data-stan`).
- **„Do zmierzenia”** (`plan-do-zmierzenia`, `mpPlanDoZmierzenia`) — w kolejności pomiaru: długości ścian, przekątne, wysokości, okna
  i drzwi. Wymiar szacunkowy, bez pomiaru i zmieniony po pomiarze — na liście.
- **Przekątne** (`plan.przekatne = [{ id, a, b, mm }]`, a i b — narożniki, które nie sąsiadują):
  - zamknięty obrys z n ≥ 4 narożnikami potrzebuje n − 3 przekątnych (prostokąt: 4 ściany + 1 przekątna); brakujące program
    podpowiada od narożnika 1 („od narożnika 1 do 3”, przycisk „wpisz”);
  - różnica do `MP_PLAN_PRZEKATNA_TOL` = 5 mm — „zgadza się”; więcej — „nie zamyka się o N mm (na planie dłuższa / krótsza).
    Sprawdź długości ścian i kąty.” (czerwona, na liście „Do zmierzenia” i w ostrzeżeniu przed zamówieniem);
  - na rzucie w trybie pomiaru: przerywana linia zielona / czerwona (`plan-2d-przekatna`). Plan sam się nie poprawia.
- **Blokada** (`plan.blokady` — id ścian, 🔒 przy długości na rzucie, `plan-blokada` w panelu):
  - zmierzona długość albo wysokość blokuje ścianę sama (Darek 2026-12-17: „Sama po „zmierzony””, `DECYZJE.md`); cofnięcie pomiaru (żaden wymiar
    ściany nie jest już zmierzony) — odblokowuje; zablokować / odblokować można też ręcznie;
  - narożnika zablokowanej ściany nie da się przeciągnąć: „Ściana 1 jest zablokowana — odblokuj, żeby zmienić.”;
  - zmiana wpisana (X/Y narożnika, „Zastosuj nazwę lub długość”, „Ustaw wysokość”, sufit bazowy, odpowiedź o ścianie naprzeciwko,
    wybór długości z rysunku, otwór oznaczony jako zmierzony — edycja i „Usuń”) pyta „Zmieniasz zmierzony wymiar — na pewno?”
    (ściana zablokowana bez pomiaru: „Zmieniasz zablokowaną ścianę — na pewno?”) z listą „Ściana 1: długość 4000 mm → 4100 mm”
    (`plan-blokada-pytanie`, `mpPlanZmianyZablokowanych`). „Tak, zmień” — zmiana wchodzi, zmierzony wymiar dostaje nową wartość
    (`mpPlanPrzyjmijPomiar`), ściana zostaje zablokowana; „Nie, zostaw” — plan bez zmian. Dopóki pytanie czeka, „Zapisz plan”
    jest nieaktywny. Powrót do zmierzonej wartości nie pyta;
  - zablokowanej ściany nie da się usunąć („Usuń ostatni narożnik”, „Otwórz obrys”).
- **Przed zamówieniem** (`UwagaPomiaru`): okno „Zamówienia” (`zamowienie-pomiar-uwaga`) i „Eksport do Korner Go” całego projektu
  (`korner-pomiar-uwaga`) pokazują dla każdego pomieszczenia z planem: „Kuchnia: do zmierzenia 7 (ściany: 3, przekątne: 1,
  wysokości: 3); przekątna 2–4 nie zamyka się o 80 mm.” — tylko informacja, zapis zamówienia i plik Kornera działają (Darek 2026-12-17:
  „Tylko informuj”, `DECYZJE.md`).
- Zapis: `mpPlanNormalize` przepuszcza tylko wpisy do istniejących ścian, otworów i narożników.

## Zmiany do przeglądu (audyt 2026-12-13)

- Rzut Planu oraz kontrola kolizji używają rzeczywistych odcinków wspólnego blatu (`worktopSpans`), odsunięcia jego tylnej krawędzi i osobnych blatów szafek. Przerw między odcinkami nie zapełnia się zastępczą bryłą.
- Przy okrągłym otworze wentylacyjnym liczy się zachodzenie koła, a nie prostokątnego obrysu.
- Automat „Dodaj otwór w plecach” wymaga, by cały otwór mieścił się w jednym panelu. Jeśli się nie mieści, ostrzeżenie pozostaje, bez automatycznego wycięcia. To wciąż wskazówka montażowa, nie obróbka w CSV.
