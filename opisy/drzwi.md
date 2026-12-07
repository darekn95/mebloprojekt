# Drzwi i zawiasy

Kolumna „Półki i drzwi” w „Strukturze wnętrza”. W kolumnie może być 0, 1, 2 albo
więcej drzwi (skrzydeł); przy jednych można zamiast skrzydła dać klapę (`opisy/klapy.md`).

## Co program liczy sam

- **Szerokość drzwi**: pasmo kolumny dzielone równo; szerokość wpisana ręcznie zostaje, reszta dzieli się na pozostałe skrzydła.
- **Luzy** (karta „Luzy drzwi”, cała szafka):
  - od krawędzi korpusu 2 mm;
  - między drzwiami 2 mm (musi być parzysty, bo dzieli się na dwa fronty);
  - u góry i u dołu 3 mm;
  - dookoła frontu wpuszczanego 2 mm;
  - nałożenie na przegrodę 7 mm z każdej strony.
- **Producent zawiasów** (szafka, 2026-11-24): GTV (domyślnie) albo **Blum CLIP top BLUMOTION 110°** z cichym domykiem (`cab.zawiasyBlum`; karta „Zawiasy” w technicznym, wiersz „Zawiasy (cała szafka)” w zakładce Drzwi makiety). Blum: tabela z katalogu Blum s. 69 (`ZAWIASY_BLUM`) — 2 do 6 kg / 750 mm, 3 do 12 / 1500, 4 do 17 / 2100, **5 do 22 kg** / 2500 (GTV 20 kg) — więc 2 zawiasy Blum nie zastąpią 3 GTV; w zamówieniu „Zawias Blum CLIP top BLUMOTION 110°” (nakładany 71B3550, bliźniaczy 71B3650, wpuszczany 71B3750, 14 zł) i „Prowadnik krzyżakowy Blum CLIP 0 mm” 173L6100 (37/32, 1 zł) do każdego zawiasu. Front ramienia szafki w L — też Blum (z prowadnikami). Skrzydła łamane szafki narożnej zostają na zawiasie 165°.
- **Liczba zawiasów** (tabela GTV, `ZAWIASY_GTV`): z wagi frontu — 2 do 6 kg, 3 do 12, 4 do 17, 5 do 20 kg.
  - **Front wyższy niż 2500 mm** (koniec tabeli GTV) — **6 zawiasów** (`ZAWIASY_PONAD_TABELA`, użytkownik 2026-11-24: szafa na zawiasach w wysokim pokoju); ostrzeżenie „poza tabelą zawiasów GTV” zostaje jako przypomnienie, przy wpisanych 5 — „za mało … Front wyższy niż 2500 mm — 6 zawiasów”.
  - Wysokość nie dokłada zawiasów, gdy waga mieści się w mniejszej liczbie (użytkownik 2026-10-24: „nie ma sensu dawać 3 zawiasów, jak z wagi 2 wystarczą”). Wysokość (do 2500 mm) zostaje granicą tabeli — wyżej „liczba orientacyjna”.
  - Tabela obowiązuje dla frontu do 600 mm szerokości. Szafka narożna ze skrzydłami łamanymi ma ostrzejszą tabelę (do 450 mm, do 15 kg).
  - Waga: płyta frontu 680 kg/m³ plus lustro (szkło 2500 kg/m³).
- **Rozstaw zawiasów**: środek 100 mm od górnej i dolnej krawędzi frontu, reszta równo.
  - Gdy przy 100 mm zawiasy wypadłyby bliżej niż ich wysokość (55 mm) — przy dwóch zawiasach front niższy niż ok. 255 mm — rozkładają się na całą wysokość frontu (środek 27,5 mm od krawędzi).
  - Zawias, który trafia na półkę albo wzmocnienie przy licu (do 100 mm od przodu korpusu — liczone z położenia wzmocnienia, a nie z tego, czy wpisano je „od lica”, czy „od tyłu”; audyt GPT N336), jest przesuwany nad nią lub pod nią z luzem 30 mm — w najbliższe miejsce
    z luzem 30 mm od **wszystkich** przeszkód na froncie (wcześniej omijał jedną, a lądował na sąsiedniej — audyt GPT N226). Takiego miejsca
    nie ma — błąd „zawias X mm od dołu frontu nachodzi na … przesuń półkę albo zmień podział frontu” (`hingePositions` → `kolizje`).
  - Przy ostrzeżeniu „zawias przesunięty” jest przycisk **„Półki poza zawiasami”** (2026-11-24, np. szafa 2761 mm z 4 półkami — 6 przesuniętych zawiasów): półki w strefach zawiasów idą nad albo pod zawias (bliżej), światła min. 120 mm, a zawiasy wracają na zwykłe miejsca (`polkiPozaZawiasami` — to samo co przy wzorach z palety, `wzorBezUwag`; przycisk tylko, gdy próba coś zmienia — `przyciskPolekZawiasy`). Tylko przy kolizji **z półką** — przy zawiasie przesuniętym przez wzmocnienie (np. stojące czołowe w szafce w L: 614 → 600) przesuwanie półek nic nie da, przycisku nie ma; szafka w L liczona z kontekstem rogu (2026-11-26).
  - Przesunięte zawiasy idą do notatki montażowej w PDF.
  - Półka cofnięta za zabudowę zawiasu (80 mm od lica korpusu, przy wpuszczanych + grubość frontu) nie jest przeszkodą — zawias jej nie
    dotyka i zostaje na 100 mm (audyt GPT N246: cofnięcie 150 przesuwało zawias ze 100 na 44 mm).
- **Front niższy niż zawias** (55 mm): błąd „nie ma go gdzie przykręcić”, zawiasy nie idą do zamówienia (audyt GPT N247: front 54 mm
  miał 2 zawiasy na liście i żadnego wiercenia).
- **Strona zawiasów** przy jednych drzwiach, po kolei:
  1. ustawiona przy kolumnie („zawias”);
  2. ustawiona dla całej szafki;
  3. po stronie przeciwnej do elementu stałego (fix);
  4. w szafce w L — z dala od ramienia;
  5. w pozostałych przypadkach lewa.
  - Przy dwojgu i więcej drzwi: lewa połowa skrzydeł na lewym boku, prawa na prawym.
- **Zawias siedzi** na boku, przegrodzie albo wsporniku pionowym przy elemencie stałym.
- **Typ zawiasu w zamówieniu**:
  - nakładany albo wpuszczany — wg ustawienia frontów szafki;
  - półnakładany (bliźniaczy) — dwa fronty na jednej płycie: przegroda między kolumnami albo półka pod klapą;
  - szafka narożna ze skrzydłami łamanymi: 165° na boku i łamany 90° (po 15 zł).

## Co ustawiasz ręcznie

- **W kolumnie**: liczba drzwi, liczba półek, szerokość każdego skrzydła.
- **Przy skrzydle**: liczba zawiasów, uchwyt (wystawanie, na boku / na górze), lustro.
- **Drzwi bez uchwytu — otwieranie** (2026-10-25, decyzje użytkownika): po odznaczeniu „uchwyt” wybór przy skrzydle (`col.otwieranie[i]`, mm w `col.otwieranieMm[i]`, domyślnie `OTWIERANIE_MM` = 20):
  - **front dłuższy od dołu** — front schodzi o N mm poniżej pasma (górne szafki, chwyta się od spodu); formatka dłuższa, zawiasy liczone od nowej wysokości. Pod spodem nie może być innego frontu (błąd); front **wpuszczany** stoi w świetle korpusu, więc wydłużony wchodzi w płytę pod nim — dno, półkę przelotową albo półkę graniczną poziomu kolumny (błąd „wchodzi N mm w …”, audyt GPT N82; wydłużenie od dołu tylko przy nakładanym — przy wpuszczanym opcji nie ma na liście, użytkownik 2026-10-27; wpis sprzed zmiany frontu zostaje widoczny wyszarzony, z błędem i przyciskami); w szafce stojącej — na nóżkach, cokole albo w dolnym ciągu na poziomie 0 bez nóżek (`naPodlodze`, audyt GPT N83) — front kończy się min. 10 mm nad podłogą (błąd, a gdy schodzi niżej — „schodzi N mm pod podłogę”); szafka wisząca nie ma tej kontroli; przyciski „Podfrez od góry zamiast wydłużenia” / „Tip-on zamiast wydłużenia”;
  - **podfrez od góry** — front kończy się N mm pod płytą nad nim (wieniec, półka graniczna, wzmocnienie przy licu), jak podfrez szuflad: front nakładany, który na nią zachodzi, jest krótszy o N + nałożenie (np. 20 + 15 mm pod wieńcem; zgłoszenie użytkownika 2026-10-25 — od góry frontu zostawało palcom 5 mm), wpuszczany — o N;
  - **tip-on** — odbojnik GTV SALTO NOVA długi nakładany z magnesem, szary (AM-SVN-DL-MG-30; min. 2,5 mm szczeliny), 1 na drzwi, przy wolnej krawędzi — u góry szafki stojącej, u dołu wiszącej; w zamówieniu „Odbojnik tip-on GTV SALTO NOVA” (7 zł/szt. — cena użytkownika 2026-10-25). Na rysunkach (2026-10-25, zgłoszenie „tip-on się nie rysuje”): otwarty — okucie na korpusie jak zawias z podpisem „tip-on” (pod „Pokaż okucia”), z boku — na boku przy wolnej krawędzi, 3D — bryła za frontem; tak samo w ciągu. Wymiar rysunku orientacyjny: od czoła 15 × 16 mm, 89 mm w głąb (karta „SALTO długi z adapterem”, katalog GTV 2023, s. 112 — NOVA nie ma w katalogach w `instrukcje/`). **Gdzie** (użytkownik 2026-10-26): na poziomej płycie za frontem, tam, gdzie się naciska — szafka wisząca na dnie (najniższa płyta za drzwiami), stojąca na płycie najbliżej 1 m od podłogi (dolna wychodzi pod wieńcem albo wzmocnieniem pod blat, wysoka — na półce ok. 1 m); drzwi pojedyncze przy samym boku, para ok. 20 mm od styku drzwi; klapa przy wolnej krawędzi (do góry — na dole, w dół — u góry), przy boku od drugiej strony niż siłownik (użytkownik 2026-10-26; przy dwóch siłownikach — przy lewym, też decyzja użytkownika). Na widoku zamkniętym tip-on się nie rysuje (użytkownik 2026-10-26), tylko na otwartym, z boku i w 3D. Tip-on nie ma wierceń w planie. Zawiasy bez zmian — tip-on działa z cichym domykiem (użytkownik).
  Front wyższy od góry — nie (decyzja użytkownika: tylko dłuższy od dołu, podfrez, tip-on). Tak samo w poziomach kolumny. **Klapy** (2026-10-25): do góry — dłuższa od dołu albo tip-on (przy górnej krawędzi zawiasy), w dół — podfrez od góry albo tip-on; waga i dobór podnośnika z nowej wysokości.
- **Strona zawiasów**: przy kolumnie z jednymi drzwiami albo dla całej szafki.
- **Luzy i kąt otwarcia** (domyślnie 90°) w karcie „Luzy drzwi”; luz między drzwiami może też mieć sama kolumna.
- **Element stały (fix)** zamiast części frontu:
  - z lewej, z prawej albo u góry, o szerokości w mm;
  - na korpusie albo wpuszczany;
  - opcjonalnie z wspornikiem pionowym (głębokość w mm), na którym wiszą zawiasy albo prowadnica.
    - Wspornik stoi za fixem wpuszczanym (od grubości frontu w głąb); wzmocnienie leżące u góry albo u dołu, które wchodzi w jego głębokość, skraca go — wspornik stoi na nim / pod nim (formatka krótsza, audyt GPT N76).
- **Blenda**: kolumna-wypełnienie bez drzwi, na korpusie albo wpuszczana.

## Kontrole i przyciski

- **Liczba zawiasów**:
  - wpis w jednym skrzydle przechodzi na wszystkie skrzydła kolumny („Ustaw N zawiasy” też całą kolumnę) — użytkownik 2026-10-24;
  - wpisana inaczej niż tabela GTV — ostrzeżenie „za dużo / za mało zawiasów wg tabeli GTV” z powodem (`powodZawiasow`, zawsze z wagi: „Waga ok. 6,9 kg wymaga 3 (2 zawiasy do 6 kg)” albo „Waga ok. 5,2 kg — wystarczą 2 (do 6 kg)”), z „Ustaw N zawiasy” i „Zostaw M zawiasy”; po „Zostaw” — informacja „zostawione celowo” (`rawCol.hingesOk`), zmiana liczby przywraca ostrzeżenie (użytkownik 2026-10-24);
  - drzwi tej samej wysokości w szafce (inne kolumny albo poziomy kolumny) z różną liczbą — ostrzeżenie z „Wszędzie N zawiasy” dla każdej występującej liczby (użytkownik 2026-10-24; poziomy kolumny mają własne zawiasy — przycisk zmienia je w nich, audyt GPT N105), ale tylko gdy któraś liczba jest wpisana ręcznie; różne liczby wzięte z wagi (np. 2 przy lekkich skrzydłach, 3 przy cięższym obok) — bez uwagi (użytkownik 2026-10-26: „jeżeli waga wystarcza, nie dawaj podpowiedzi, że lepsze będą 3”);
  - front poza tabelą (szerszy, wyższy, cięższy) — ostrzeżenie „liczba orientacyjna”.
- **Zawiasy nie mieszczą się** między półkami (po ominięciu wypadają w jednym miejscu) — błąd.
- **Zawias na przeszkodzie** (rura, wycięcie bliżej lica niż 80 mm zabudowy zawiasu; przy wpuszczanych + grubość frontu) — błąd; przy jednych drzwiach z „Przełóż zawiasy na drugą stronę”.
- **Zawiasy od strony przelotu** (brak płyty, np. przejście do ramienia szafki w L) — błąd z „Przełóż zawiasy”.
- **Zawias na elemencie stałym bez wspornika** — błąd z „Dobuduj wspornik pionowy” / „bez drzwi”.
- **Dwoje wąskich drzwi** (każde poniżej 250 mm, a jedne miałyby najwyżej 600) — ostrzeżenie z „Jedne drzwi N mm — zawiasy z lewej / z prawej”.
- **Szerokości drzwi**:
  - przy równym podziale różnią się o 1–2 mm — ostrzeżenie z przyciskami zmiany luzu („formatki identyczne”); gdy różnica bierze się z wpisanej szerokości (np. 198 obok dwóch auto 197) — treść to mówi, a przyciski tylko takie, po których formatki są naprawdę identyczne: luz, przy którym auto wyjdą równo z wpisaną (gdy jest), i „Wszystkie drzwi równo[, luz N mm]” (wpisane na auto, z najbliższym luzem dzielącym pasmo bez reszty). Tak samo fronty szuflad („Wszystkie fronty równo”; audyt GPT N169, `wyrownanieFrontow`);
  - zero lub mniej — błąd.
- **Wysokość drzwi zero lub mniej** — błąd.
- **Szczelina między frontami** w poziomie: 0 lub mniej (fronty się stykają) — błąd, 1 mm — ostrzeżenie, w jednej kolumnie więcej niż „Ostrzegaj powyżej” (5 mm) — błąd „o N mm za dużo”. Luz z karty „Luzy drzwi” powyżej 5 mm — ostrzeżenie.
- **Otwieranie** (błąd): skrzydło zakreśla ćwiartkę koła wokół zawiasów, sprawdzane w całej zabudowie. Przeszkodą jest korpus, ramię szafki w L, front i uchwyt sąsiada, front szuflady (zamkniętej — skrzydła i szuflady nie otwiera się naraz; gdy przeszkadza tylko wysunięta szuflada, jest informacja „nie otworzysz ich naraz … to nie błąd”, użytkownik 2026-11-14), blat, maskownica kątownika, wstawka w rogu, sufit. Fronty szafki w L „Skręcone 90°” to jeden zespół: front ramienia obraca się razem z frontem korpusu wokół jego zawiasów (audyt GPT N135).
  - Wynik: „nie otworzy się wcale / do końca … — otworzy się tylko do ok. N°”.
  - Gdy pomaga, przyciski: „Przełóż zawiasy na lewą / prawą” (tylko gdy kąt rośnie o co najmniej 20° albo kolizja znika) i wstawka w rogu.
  - Drzwi przy fixie (ślepy narożnik; 2026-11-12: „opcje wypisane, a gdzie przyciski?”): „Szerszy fix N mm — drzwi M mm”
    (fix szerszy o tyle, ile skrzydło wchodzi w przeszkodę, sprawdzone na próbę, `slepyfix`), „Luz w rogu N mm — bez kolizji”
    (najmniejszy z kilku prób, `rogluz`); rady „przełóż zawiasy” nie ma, gdy po drugiej stronie jest fix (potrzebny wspornik).

## Plan wierceń

- **Zawiasy**: oś zawiasu na boku, przegrodzie albo wsporniku — puszka ⌀35 we froncie, prowadnik na płycie; wysokości od dołu płyty.

## Skąd liczby

- **Tabela zawiasów**: katalog GTV 2023 (`instrukcje/Katalog-produktow-2023…`); liczba wg wysokości i wagi to decyzja użytkownika 2026-10-16 („za dużo / za mało wg tabeli, z przyciskiem”).
- **Ciężar płyty**: 680 kg/m³ od użytkownika (górna granica 660–680).
- **Szerokości**: 250 mm (wąski front) i 600 mm (szerokie skrzydło) to progi robocze ustalone z użytkownikiem.

## Gdzie w kodzie i testy

- **Obliczenia**: `computeGeo`, kolumna z drzwiami (`d.type === "door"`, `hingeSide`, `hingePts`), `zawiasyGtv` / `autoHinges`, `hingePositions`; stałe `HINGE_*`, `ZAWIASY_GTV`, `WASKI_FRONT`, `SZEROKI_FRONT`; okucia na końcu `computeGeo` (`hardware`).
- **Kontrola otwierania**: `swingBodies` / `openingMsgs` (`swingHit`, `swingKat`).
- **Luz między drzwiami poniżej 2 mm** — ostrzeżenie z „Luz między drzwiami 2 mm” (audyt GPT N177).
- **Przyciski**: `zawiasy:`, `hingeflip:`, `hingeflipcab:`, `onedoor:`, `fixgap:`, `rowno:`, `luzdrzwi:`, `fixsup:`, `fixnodoor:`.
- **Testy**: `zawiasy`, `zawias`, `hinge`, `hinge2`, `otwier`, `wasdrzwi`, `gaps`, `fixmode`, `wspornik`, `audytwierc`, `palce` (otwieranie bez uchwytu, tip-on), `audytgpt7` (wydłużenie od dołu: wpuszczany, podłoga).
