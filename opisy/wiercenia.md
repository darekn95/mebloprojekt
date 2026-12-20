# Plan wierceń

Kartka „Wiercenia” w PDF szafki i lista w aplikacji. Dla każdej płyty (nazwa jak
w formatkach, przy kilku poziomach z „Poziom N — …”) jest lista otworów i kresek:
rodzaj, wysokość od dołu płyty i opis (odległość od krawędzi, średnica, wkręt).

## Co program liczy sam

Wszystko wynika z geometrii szafki — te same wysokości co na rysunkach i w 3D.

- **Konfirmaty** (łączenia korpusu, półki przelotowe, półki i przegrody na konfirmatach, wsporniki, wstawka, skrzynki DXS):
  - otwór ⌀7 w płycie, w czole łączonej płyty ⌀5 × 50;
  - po 50 mm od krawędzi, co ok. 200 mm, a styk krótszy niż 132 mm — jeden w połowie.
- **Kołki półek** ⌀5:
  - po dwa na stronę półki, domyślnie 50 mm od przedniej i tylnej krawędzi, jak trójkąty („Otwór od przodu / od tyłu”; do 2026-10-24 było 37 — stare 37 / 37 przy wczytaniu zmienia się na 50 / 50, inne wpisane liczby zostają);
  - wysokość = spód półki, liczona od dolnej krawędzi boku albo od dna („Wysokość otworów liczona od”);
  - półka z wycięciem na element w tylnym rogu (otwory w płytach, wycięcie narożne): tylny kołek z tej strony stoi przed wycięciem, 30 mm od niego (`KOLEK_PRZED_WYCIECIEM`); nie mieści się przed przednim — błąd z „Półki kolumny N na trójkątach”; trójkąty / konfirmaty z tylnym złączem w wycięciu — ostrzeżenie z „… na kołkach” (audyt GPT N175);
  - dwie odrębne przegrody: rozstaw kołków i trójkątów na każdej płycie jest niezależny od drugiej; regułę mijania stosuje się między licami jednej płyty (WI65-01).
  - na przegrodzie, gdy po obu stronach półki są na tej samej wysokości, otwory jednej strony (od kolumny z prawej) przesuwa się tak, żeby mijały się co najmniej o 10 mm — między sobą i z otworami po drugiej stronie (`KOLEK_PRZESUN`) — i były co najmniej 20 mm od krawędzi półki (`KOLEK_OD_KRAWEDZI`):
    - zwykle o 10 mm: na półce głębszej niż 300 mm do środka (50 → 60), na wąskiej (do 300 mm, `POLKA_WASKA`) na zewnątrz (50 → 40) — tylko w planie wierceń;
    - gdy ten kierunek nie wychodzi — drugi, potem oba w tył / w przód, potem o 20 mm; takie przesunięcie ma informację w Uwagach z „Półki kolumny N na trójkątach”;
    - nic nie pasuje — błąd „przesuń półkę o 10 mm albo zmień mocowanie” z przyciskami „Półki kolumny N na trójkątach / na konfirmatach” (konfirmatów nie, gdy sąsiad jest na konfirmatach — N45);
    - po drugiej stronie konfirmaty półki sąsiedniej kolumny (⌀7 przez przegrodę w osi półki): kołki i trójkąty omijają je tak samo — ścianka między otworami min. 5 mm (`OTW_SCIANKA`; kołek obok kołka 10 mm między środkami, obok konfirmatu 11); przesuwa się strona z kołkami, także prawa (użytkownik 2026-10-24: „przesuwamy albo trójkąty albo konfirmaty”, przy konfirmatach sprawdzić, czy nie nachodzą).
  - Trójkąty pod półką tak samo (50 mm od krawędzi półki, przesunięcie jak wyżej).
  - na przegrodzie cofniętej od frontu (cofnięcie przegród, np. 120 mm): przedni kołek stoi 50 mm od przedniej krawędzi przegrody, z dopiskiem
    „przedni przesunięty na przegrodę cofniętą o X mm”. Przy zwykłej parze rozstaw po dosunięciu jest punktem wyjścia kontroli mijania, nie jej późniejszą korektą (WI65-02); za mało miejsca — jeden kołek albo „bez kołków” (`kolkiNaCofnietej`, audyt GPT N225).
- **Trójkąty meblowe**: półki na trójkątach, wspornik pionowy bez płyty nad sobą (co 300 mm, min. 2), cokół bez nóżek. Przy cofniętej przegrodzie liczymy miejsca względem rzeczywistej krawędzi płyty; brak miejsca na parę oznacza **błąd** w Uwagach („trójkąty półki … nie mieszczą się na cofniętej przegrodzie”, z odnośnikiem do mocowania półek) i brak niewykonalnych wierceń tej strony (WI65-03) — błąd, bo półki tej strony nie da się zamocować.
- **Zawiasy drzwi**: oś zawiasu na boku, przegrodzie albo wsporniku — puszka ⌀35 we froncie, prowadnik na płycie. Wysokości po ominięciu półek i wzmocnień (`opisy/drzwi.md`).
- **Zawiasy i podnośniki klap**: `opisy/klapy.md` (każda klapa osobną płytą — w kolumnie z poziomami „Klapa — poziom M kolumny N”).
- **Prowadnice szuflad** (`opisy/szuflady.md`):
  - V-BOX: kreska na boku, przegrodzie albo wsporniku;
  - DXS-3D: kreska spodu prowadnicy i odsunięcie od czoła, przykręcane bez nawiercania;
  - skrzynka DXS: konfirmaty w bokach, zaczep ⌀6 × 10 w tyle, sprzęgła frontu w dnie.
- **Rura na wieszaki**: rozeta na boku / przegrodzie po obu stronach kolumny — wysokość osi rury, oś w połowie głębokości wnętrza, 2 wkręty 3,5 × 16 („rura na wieszaki”). Podparta rura (> 2 m, „Podpora rury na środku”) — na płycie nad nią „podpora rury WP-10 (od spodu)”: na środku szerokości kolumny, oś jak rura.
- **Zawieszki** (szafki wiszące): bez wiercenia — przykręcane wkrętami 4 × 30 od wnętrza, górna krawędź pod wieńcem, 1 cm od pleców (ZK-ZAW-R0-10). Przy wycięciu narożnika albo elemencie w rogu — na ściance bocznej zabudowy, która dochodzi do ściany (`opisy/korpus.md`, N149); ścianka z wieńcem: „konfirmat — ścianka zabudowy” w wieńcu (2 szt.) albo „trójkąt meblowy — wieniec” na ściance — wg wyboru w uwagach.
- **Frez pod HDF**: w bokach, wieńcu i dnie, gdy plecy są we frezie.
- **Szafka w L**: dokładka „Bok ramienia” — konfirmaty dna / wieńca ramienia, półki ramienia z mocowaniem swojej kolumny (kołki / trójkąty / konfirmaty, każda półka osobno — audyt GPT N131), zawiasy frontu ramienia; kątownik przy ramieniu ma kołki zamiast boku.
- **Dno i wieniec z jednym końcem między bokami**: oś boku liczona od początku płyty, nie od lewego boku szafki (audyt GPT N115: konfirmat wypadał 9 mm poza płytą).
- **Wspornik fixa skrócony wzmocnieniem**: zawiasy od dołu wspornika, bez mocowania do płyty, do której nie dochodzi; zawias poza wspornikiem — błąd (N116).
- **Frez pod HDF**: tylko przy plecach całej szafki — plecy ustawione w kolumnach są przybijane, bez frezu (N121).

## Co ustawiasz ręcznie

- **Kołki**: „Otwór od przodu / od tyłu” i „Wysokość otworów liczona od” (karta „Montaż półek i zawieszenie”).
- **Mocowanie**: półek (kołki / konfirmaty / trójkąty, szafka albo kolumna) i dołu przegrody (trójkąty).
- **Reszta** wynika z konstrukcji (zawiasy, prowadnice, klapy, zawieszki).

## Kontrole i przyciski

- **Kołki nie mieszczą się na półce** (przód + tył ≥ głębokość najpłytszej) — błąd z „Ustaw 50 / 50 mm” (na płytkiej półce mniej — tyle, ile się zmieści). To samo na półce ramienia szafki w L (N136).
- **Płytka półka** (duże cofnięcie, np. 460 mm przy korpusie 560 — półka 100 mm): dwa kołki albo dwa trójkąty z jednej strony (50 mm od
  przedniej i tylnej krawędzi) wypadałyby w jednym miejscu albo zamieniały się kolejnością. Idą bliżej krawędzi — na ćwiartki głębokości
  półki, min. 20 mm od krawędzi i min. 10 mm między sobą (`odKrawedziPolki`; decyzja użytkownika 2026-12-06 „dwa bliżej krawędzi”,
  audyt GPT N228): półka 100 → 25 i 25 mm, w planie wierceń i w otworach sąsiada; informacja z nowymi odległościami. Półka płytsza niż
  50 mm (nawet 20 + 20 się nie mieści) — błąd z przyciskami: cofnięcie, przy którym otwory mijają się o 10 mm (`polkicof`), i „konfirmaty”
  (na krótkim styku jeden pośrodku; nie, gdy sąsiad ma konfirmaty).
- **Dwa wzmocnienia w tym samym miejscu** (te same ustawienia położenia) — błąd z przyciskiem „Usuń wzmocnienie N” (`wzmusun:`); „+ wzmocnienie”
  stawia nowe w pierwszym wolnym miejscu: góra z przodu, góra z tyłu, dół z przodu, dół z tyłu (audyt GPT N227).
- **Kołki / trójkąty po obu stronach przegrody** trafiłyby w siebie (albo w konfirmaty z drugiej strony): przesunięte inaczej niż zwykle — informacja z przyciskami „Półki kolumny N na trójkątach / na konfirmatach”; nie da się rozsunąć — błąd z tymi przyciskami (audyt GPT N75, decyzje użytkownika 2026-10-22 i 2026-10-24).
- **Konfirmaty z obu stron jednej płyty w tej samej osi** — błąd z wyborem mocowania drugiej strony (`opisy/poziomy.md`).
- **Zawiasy w jednym miejscu** albo na przeszkodzie — błąd (`opisy/drzwi.md`).
- **Zawiasy przesunięte** przez półkę lub wzmocnienie — notatka montażowa w PDF.

## Skąd liczby

- **Konfirmaty, kołki i trójkąty**: zasady robocze ustalone z użytkownikiem (2026-09-29: łączenia korpusu w planie wierceń, mocowanie półek; 2026-10-22: kołki na zewnątrz, gdy do środka się nie da, z podpowiedzią o trójkątach; 2026-10-24: kołki 50 mm od krawędzi jak trójkąty, mijają się o 10 mm, wąska półka — na zewnątrz do 40 mm).
- **Zawieszka**: karta ZK-ZAW-R0-10 (`instrukcje/`).
- **Podnośniki GTV i prowadnice DXS-3D**: instrukcje w `instrukcje/` (patrz opisy klap i szuflad).

## Gdzie w kodzie i testy

- **Obliczenia**: `computeGeo` — `drillMap`, `drillAdd(poziom, płyta, podstawa, rodzaj, y, opis)`, `panelsOfCol`; wynik `geo.drillPlan`.
- **Narożnik**: `wierceniaDodatkowe(arm, wstawki)`. Stałe: `KONF_OD_KRAWEDZI`, `KONF_DWA_OD`, `KOLEK_PRZESUN`, `ZAWIESZKA_WKRETY`.
- **PDF**: kartka „Wiercenia” w `ReportSheet`.
- **Testy**: `audytwierc` (plan vs rysunek i bryła na 12 konfiguracjach), `wierc`, `wiercstd`, `dxs` (plan DXS), `pins2`, `pins3`, `klapy`.

Dwie przegrody po scaleniu: wkręty, które wypadają w tym samym miejscu płyty (liczone od półek, zawiasów lub krawędzi), są jednym wkrętem — niska z półką 2, płytka 2, niska i płytka naraz 1 (WI65-04, decyzja użytkownika 2026-12-15; bez rozstawu zastępczego); osie bliżej niż 20 mm — też jeden, w środku między nimi (2026-12-16). Szczegóły — `opisy/korpus.md`, „Dwie przegrody na styku”. Pozostałe pozycje bez zmian.
