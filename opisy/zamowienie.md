# Zamówienie i wycena

Karty „Okucia” / „Produkty” (szafka i projekt) oraz „Wycena”. Zakres
zamówienia: „Cały projekt” albo „To pomieszczenie”.

## Co program liczy sam

- **Okucia szafki** wynikają z jej geometrii. Każda pozycja ma nazwę, przeznaczenie, opis i liczbę sztuk:
  - **zawiasy** (nakładane / wpuszczane / półnakładane, 165° i łamane w narożniku);
  - **prowadnice**: V-BOX wg wysokości boku i NL, DXS-3D komplet na szufladę;
  - **reling**, **uchwyty** (po jednym na front z uchwytem), **podnośniki / amortyzatory klap** (z siłą);
  - **konfirmaty 7 × 50 i zaślepki** (też skrzynek DXS), **kołki podporowe ⌀5**, **trójkąty**;
  - **wkręty 4 × 30 do frontu szuflady** — 4 na front DXS-3D, front przykręcany od środka przez przód skrzynki (2026-10-26);
  - **nóżki** (wariant: kształt, wysokość, kolor), **złączki do cokołu**;
  - **zawieszki, listwa montażowa** (za metr), **haki**; przy szafce wiszącej z dala od ściany — pod listwę: dystans równy grubości płyty albo dwóm to formatka „Listwa dystansowa” z płyty (nie produkt), inny — **kantówka dystansowa** (mb, przekrój co 5 mm × 60, do najbliższych 5 mm; 5 zł/m — cena użytkownika 2026-11-03); pod haki — klocki dystansowe, 1 zł (N148, decyzja użytkownika 2026-10-31);
    - listwa: w sklepie odcinki 1 m i 2 m, tnie się na wymiar (rzazu nie liczymy). Jedna listwa przez ciąg — od pierwszej do ostatniej szafki, która na niej wisi (skrajna bez zawieszek jej nie dostaje, środkowa nie przerywa; obie z ostrzeżeniem); dłuższa niż 2 m — pełne odcinki 2 m i reszta. Osobna szafka — W, ramię szafki w L — swój odcinek przy drugiej ścianie. Plecy z płyty cofnięte (opcja) — listwa w szafce za plecami: szerokość pleców − 2 × 5 mm (`LISTWA_OD_PLECOW`), a listwa ciągu kończy się przy tej szafce (decyzje użytkownika 2026-10-24);
    - **lustro**: grubość (4 / 6 mm) w opisie i wariancie — różne grubości to osobne wiersze (audyt GPT N80);
    - **mocowania pleców w kolumnach** z obwodu każdej płyty (HDF — zszywki, płyta — wkręty), bez płyt — bez mocowań (audyt GPT N81);
    - zakup listwy (`listwaZakup`): najmniej metrów, docinki idą na krótsze kawałki (3 × 660 z jednego 2 m zamiast 3 × 1 m), przy remisie najmniej cięć. Listwa może być krótsza najwyżej o 10 mm (`LISTWA_SKROT`), ale tylko wtedy, gdy dzięki temu kupuje się mniej (3 × 670 = 2010 → jeden odcinek 2 m, jedna 660; za plecami cofniętymi bez skracania). Wiersz podaje „kupić N × 2 m + N × 1 m”, potrzebną długość, odpad i plan cięcia; ilość w mb = kupione metry (audyt GPT N77, decyzja użytkownika 2026-10-22);
  - **wkręty / zszywki do pleców**, **lustro** (za m²), **złącza do blatów**;
  - **rura na wieszaki ⌀25** — każda docięta na światło kolumny − 2 mm; zakup w odcinkach 0,5 / 1 / 1,5 / 2 / 2,5 / 3 m jak listwa (`ruraWiersz`: najmniej metrów, docinki na krótsze rury, najchętniej odcinki do 2 m — 2,5 i 3 m tylko dla rury dłuższej niż 2 m; wiersz „kupić … / potrzeba / odpad / cięcie” — tak samo w zamówieniu pomieszczenia i projektu, z nazwami szafek przy docinkach; audyt GPT N90: tam plan znikał, zostawał opis „drążek na wieszaki w szafie”), 15 zł/m; **rozety** 2 na rurę, 1 zł (ceny użytkownika 2026-10-24); **podpora rury GTV WP-10** — 1 na rurę dłuższą niż 2 m, gdy kliknięto „Podpora rury na środku” (N181/N182), 4 zł (cena użytkownika 2026-10-31).
  - **kątownik Sevroll 40343** — 1 na szufladę V-BOX szerszą niż 600 mm, z 4 wkrętami 3,5 × 13 (N178), 4 zł (cena użytkownika 2026-10-31).
- **Zestawienie projektu**: jeden wiersz na produkt i wariant (nakładany i wpuszczany zawias to dwa wiersze, nóżka 100 kwadratowa i 150 okrągła też). Ilości się sumują. Oznaczenie modelu (tip-on AM-SVN-DL-MG-30, zawieszka ZK-ZAW-R0-10 — pole `model`) zostaje w opisie zbiorczego wiersza przed listą zastosowań; nie wchodzi w klucz ceny (N155).
- **Wycena** (ceny brutto, każdą można nadpisać, 0 zeruje pozycję; pole ceny przyjmuje przecinek i kropkę — „3,10” = 3,10 zł,
  błędny wpis ma czerwoną ramkę i nie zmienia ceny, `PoleCeny`, N237):
  - obrzeże 22 × 2 mm — do płyt do 20 mm (`OBRZEZE_22_MAX`); krawędzie płyty grubszej (np. własna 25 mm) — obrzeże „od blatów”: wiersz
    „Obrzeże ABS 43 × 2 mm — płyta 25 mm” (albo „— blat i płyta 25 mm” razem z końcami blatu) i „Oklejanie prostoliniowe PCV > 23 mm”.
    Szerokość taśmy z blatów **projektu**, nie zaznaczonej szafki (N331): blat T → taśma T + 5 (28 → 33, 38 → 43); płyta grubsza idzie na taśmę
    najgrubszego blatu (bez blatu — 43). Kilka szerokości — osobne wiersze (`obrzezeBlat:<szer.>`, cena wpisana dawniej zostaje zapasem)
    od tych metrów; zwykłe oklejanie liczy tylko krawędzie 22 mm (decyzja użytkownika 2026-12-06: „obrzeża są 2 rozmiary: 22 i od
    blatów”; N261);
  - własna płyta: cena pusta — z listy (240 / 223,10), wpisane 0 — jawne 0 zł (`cenaJawna`, N262); formularz płyty nie przyjmuje
    grubości spoza 1–60 mm ani arkusza spoza 200–6000 mm — błąd przy polu zamiast cichego zamiennika (N263);
  - formatka pominięta w rozkroju (większa niż arkusz) — nad „Razem” czerwona ramka „Wycena niepełna” z jej nazwą i wymiarem,
    „Razem (niepełne)” (N264);
  - cena okucia zapisuje się pod kluczem wariantu (`kluczOkucia`) — nie przechodzi na inny wariant tego samego produktu (N234);
  - usunięcie własnej płyty usuwa jej ręczną cenę przypisaną do ID i wpis Kornera. Przy dołączeniu do starszego projektu program omija ID zajęte przez takie pozostałości. Ceny innych materiałów oraz usług pozostają bez zmian (C24);
  - program przypisuje ręczną cenę do materiału. Dopisanie grubości lub koloru w wycenie po dołączeniu pokoju nie zmienia stawki. Blaty z arkuszy 600 i 1200 mm zachowują osobne ceny (A01-01).
  - własna płyta zachowuje cenę pod identyfikatorem (`plytaw:<id>`, N235). Przy odczycie starszego pliku program przenosi rozpoznaną cenę spod nazwy i usuwa stary wpis. Cena 0 zł i celowo wyczyszczone pole mają pierwszeństwo. Po usunięciu płyty nowa o tej samej nazwie nie dziedziczy tej stawki (A01-03).
  - **arkusze płyty** — liczba z rozkroju, cena wg materiału: biała 223,10 zł, w kolorze 240 zł (2800 × 2100 × 18), HDF 70 zł;
  - **formatowanie płyty** — stała stawka z cennika Korner Go (`KORNER_FORMATOWANIE`: KORUSLFOR0011, 42,00 zł netto / 51,66 zł brutto
    za arkusz), bez pola do zmiany — w wycenie stawka i kwota (decyzja użytkownika 2026-12-06, audyt GPT N237);
  - **obrzeże 22 × 2 mm** — 3,38 zł/mb; do każdego oklejanego boku 9 cm zapasu;
  - **oklejanie prostoliniowe** — 8,86 zł za każdy rozpoczęty metr (od okleiny z zapasem, w górę);
  - **blat roboczy**:
    - arkusz 563,99 zł (600) / 1128,22 zł (1200);
    - obrzeże ABS (grubość blatu + 5) × 2 mm na końce — 6,68 zł/mb;
    - oklejanie PCV > 23 mm — 11,81 zł za rozpoczęty metr;
  - **okucia** — cena z cennika domyślnego × liczba:
    - prowadnica V-BOX: 74–126 zł wg boku i NL;
    - DXS-3D: 50 zł za komplet;
    - zawias 3 zł; uchwyt 10 zł; reling 30 zł; podnośnik / amortyzator 10 zł;
    - zawias 165° i łamany po 15 zł; złącze do blatów 9 zł.
- **Wycena niepełna** (N264, N330): czerwona ramka „Wycena niepełna” i podpis „Razem (niepełne)”, gdy rozkrój pominął formatkę albo pozycja nie ma żadnej
  ceny (brak domyślnej i nic nie wpisano; `wycena-bez-cen`) — to nie to samo co jawne 0. W trakcie rozkroju — „Suma częściowa — bez płyty i formatowania” (N375).
  Ujemna cena z pliku nie odejmuje (N288); suma liczona w groszach (N289). Wiersze lakierni mają osobny `rowId` na kolor przy wspólnej stawce `lakier` (N374).
- **Konfirmaty**: na styk 1 (krótszy niż 132 mm) albo co ok. 200 mm, min. 2. Zaślepki — tyle samo, w blistrach po 25; także konfirmaty ramienia szafki w L (N168). Wzmocnienia poziome, czołowe i tylne — po 2 na koniec („wzmocnienia N” w opisie wiersza; przy wycięciu tyle, ile się zmieści).
- **Wkręty 4 × 30** (wzmocnienia pionowe i te z wyborem „Wkręty 4 × 30”, kątownik, zawieszki, dwie przegrody na styku): w szafce jeden wiersz z rozpisaniem; w liście projektu każde zastosowanie osobno z ilością (`czesci` w `scalOkucia`, audyt GPT N163 — przy samych zawieszkach opis mówił o wzmocnieniach).
- **Dystans szafki wiszącej** (kantówka, klocki pod haki): grubość / przekrój jako wariant — różne grubości to osobne wiersze listy projektu i ceny (N160). Listwa z płyty jest w formatkach.
- **Cena okucia** zapisuje się pod kluczem „nazwa | wariant”, bez ilości — zmiana liczby sztuk jej nie gubi.

- **MDF lakierowany** (2026-11-26): pozycja „MDF lakierowany N mm — kolor — lakiernia” za m² formatki (drzwi 2000 × 500 = 1 m²),
  cena domyślna **400 zł/m²** razem z płytą MDF (`LAKIER_CENA`, klucz ceny `lakier` — jedna cena dla wszystkich kolorów); te formatki nie
  wchodzą do arkuszy, formatowania ani okleiny. Opis — `formatki.md`, „Lakierowanie”.

## Co ustawiasz ręcznie

- **Ceny**: każdą w karcie „Wycena”, zapisaną w projekcie.
- **Zakres zamówienia**: projekt albo pomieszczenie.
- **Nazwa uchwytu** (karta produktów).
- **Materiały i arkusz blatu** — wpływają na wycenę przez rozkrój.

## Kontrole i przyciski

- **Okucie bez ceny w cenniku** liczy się jako 0. Każda nowa nazwa okucia musi trafić do `DEFAULT_HW_PRICES` (zasada w `SLOWNIK.md`, sekcja 5). Wyjątek: wkręt bez własnego wpisu („Wkręt 3,5 × 13”, wkręt do frontu szuflady DXS, „Wkręt 4 × N” przez dwie przegrody) kosztuje tyle co Wkręt 4 × 30 (decyzja użytkownika 2026-10-31). Klocek dystansowy pod hak — 1 zł.
- **Audyt `audytwycena`** sprawdza, że arkusze w wycenie = rozkrój, obrzeże = suma krawędzi, okucia = lista, wartość = ilość × cena, a „Razem” = suma.
- **Zestawienie projektu** = suma szafek + cokół i blat ciągów; PDF = ekran (audyt `audyt`).

## Skąd liczby

- **Ceny płyt, usług i blatu**: faktury użytkownika (2026-09-29), brutto.
- **Prowadnice V-BOX**: cennik — środek widełek; bok 80 brak w cenniku, przyjęty jak 95.
- **Ceny ustalone z użytkownikiem**: DXS-3D 50 zł (2026-10-21), reling 30 zł (2026-10-14), podnośnik / amortyzator 10 zł (2026-09-28), złącze do blatów 9 zł (2026-10-16).
- **Zapas okleiny 9 cm na bok**: użytkownik 2026-09-29.

## Gdzie w kodzie i testy

- **Okucia szafki**: `computeGeo`, koniec (`hardware.push`); narożnik — `cornerArmParts`; ciąg — `projectParts`, `runTopZlacza`.
- **Zestawienie**: `scalOkucia`, `projectHardware`; wycena — `useMemo` z `rows` w `App` (`DEFAULT_PRICES`, `DEFAULT_HW_PRICES`, `SLIDE_PRICES`, `WORKTOP_PRICES`, `OBRZEZE_ZAPAS`, `priceOf`).
- **Testy**: `ceny`, `ceny2`, `ceny2std`, `audytwycena`, `hw`, `hw2`, `projhw`, `okucia3`, `audyt`.
- **Notatki na rysunku w PDF** (ulepszenie 14, 2026-12-16): strona szafki — znaczniki na widokach z przodu (`FrontView` prop `notatki`,
  `NotatkiZnaczniki`), lista nad „Formatki do zamówienia” (`NotatkiLista`), „(notatka N)” przy formatce (`nrNotatekFormatki`); strona
  projektu — notatki szafek (`pdf-notatki-projektu`) i ścian z planu (`pdf-notatki-scian`). Opis: `opisy/korpus.md`, `opisy/plan.md` §2.
  Suita `audyt-notatki-rysunek`.
- **Numery formatek i naklejki** (ulepszenie 19, 2026-12-16): w PDF szafki kolumna „Nr” (`pdf-formatka-id`), linia `pdf-szafka-numer`
  i numery na rysunkach z przodu (`NumeryFormatekRysunek`); osobny druk naklejek z okna „Naklejki”. Opis: `opisy/formatki.md`
  („Numery formatek i naklejki”). Suita `audyt-etykiety-formatek`.

## Karty zamówienia (2026-10-24)

Opis pod kartami Formatki i Produkty mówi o tym samym zakresie co tabela: przy „Pomieszczenie” — szafki tego pomieszczenia (z liczbą)
i że inne pomieszczenia nie są ujęte, przy „Projekt” — suma całości naraz (audyt GPT N215).
Formatki, Rozkrój na płycie, Produkty do zamówienia i Wycena — po jednej karcie, pod tytułem przyciski **Szafka / Pomieszczenie / Projekt** (Pomieszczenie tylko przy kilku pomieszczeniach; przy jednej szafce w projekcie bez przycisków). Przyciski są w każdej karcie, ale działają wspólnie — zmiana w jednej zmienia zakres we wszystkich (2026-10-25, decyzja użytkownika); Pomieszczenie / Projekt to zarazem zakres „Zamówienie” na pasku pomieszczeń. Na starcie: Formatki — szafka, Rozkrój, Produkty i Wycena — pomieszczenie (przy jednym pomieszczeniu to cały projekt); wybór przeglądarka pamięta. Rozkrój i wycena „Szafka” liczą arkusze, obrzeże i okucia samej szafki (bez elementów ciągu: cokołu, blatu, listwy).

W wycenie z wczytanego projektu cena musi być skończoną, nieujemną liczbą. Niepoprawny zapis nie oznacza, że pozycję świadomie wyzerowano: stosowana jest właściwa cena zapasowa lub domyślna, a przy ich braku widnieje „Bez ceny”. Poprawne wpisane 0 nadal oznacza celowy brak kosztu.

**Ceny ze starszych projektów (A27).** Po zmianie ostatnich drzwi w projekcie cena poprzedniego wariantu pozostaje przypisana do niego. Powrót do niego przywraca wpisaną kwotę. Jednoznaczna stawka ze starego opisu okucia jest widoczna w polu. Wyczyszczenie stawki okucia, konkretnej szerokości ABS albo płyty zapisuje `null` i przywraca cenę domyślną, także po zmianie nazwy płyty. Pozostałe szerokości ABS nadal mogą korzystać z dawnej wspólnej stawki.

## Zamówienia i zmiany od zamówienia (ulepszenie 18, 2026-12-17)

Darek 2026-12-16: „18 do zrobienia fajny pomysł” (propozycja GPT „Różnice między wersjami PDF i listy części”, `DECYZJE.md`).

- **Zapis zamówienia** — przycisk „Zamówienia” u góry (obok „Naklejki”), okno „Zamówienia i zmiany”, „Zapisz jako zamówione”.
  Program zapamiętuje w projekcie (`project.zamowienia`) formatki (z blatami, MDF lakierowanym) i okucia **całego projektu**
  z datą: „Zamówienie 1 — 17.12.2026”. Zamówienia idą w zapisie, pliku i „Wyślij do Claude” (`kornerZapis`), wczytanie
  przepuszcza tylko poprawne wpisy (`zamowieniaZPliku`). Numer — kolejny po najwyższym.
- **Co się zmieniło** — porównanie wybranego zamówienia (domyślnie ostatniego) z obecnym projektem:
  - **nowe** — dociąć / dokupić; **zmienione** — było → jest (wymiar, okleina); **niepotrzebne** — zamówione, a już ich nie ma;
    **okucia** — różnica sztuk („Zawias −2 szt.”, „Kołek podporowy ⌀5 +4 szt.”); liczba formatek bez zmian;
  - formatki porównujemy w obrębie szafki po **stałym numerze** (`it.nr`, ulepszenie 19) — usunięcie albo przesunięcie innej szafki
    nie miesza; płyty ciągu (cokół, blat, dno) — po ciągu i rodzaju; ramię narożnika i wstawka — po szafce w rogu;
  - w szafce: ta sama nazwa, płyta i grubość; ten sam wymiar, okleina i słoje — bez zmian; reszta w parach od największej —
    zmieniona, nadmiar — nowa albo niepotrzebna;
  - **zmieniona formatka — przytnij starą** (Darek 2026-12-17, `DECYZJE.md`). Kolumna „Co zrobić” (`data-tryb` wiersza):
    - „przytnij starą” — nowa mieści się w starej (obrót tylko bez słojów); przycięte krawędzie okleić wg „Jest”;
    - „dokleić okleinę na starej: …” — wymiar i słoje te same, okleiny tylko przybywa;
    - **„nowa sztuka”** — stara za mała, formatka lakierowana (nie przycinamy), trzeba zdjąć okleinę albo zmienił się kierunek słojów.
    Do zamówienia idą tylko nowe i „nowa sztuka”; podsumowanie: „zmienione: 19 szt. (przyciąć ze starej: 13, nowa sztuka: 6)”.
- **Do zamówienia**: „Drukuj zmiany (PDF)” — przy otwartym oknie druk (przycisk i Ctrl+P) daje same zmiany (`DrukZmian`);
  plik / schowek dla Kornera z nowych i zmienionych „nowa sztuka” — przycinane i oklejane ze starych nie idą (`kornerZmian`,
  `KornerPanel` w oknie, plik `formatki-korner-<projekt>-zmiany-<nr>.csv`; bez MDF lakierowanego — lakiernia).
- **Usuwanie** zamówienia — „Usuń”, potem „Tak”.
- Kod: `wierszeZamowienia`, `okuciaZamowienia`, `migawkaZamowienia`, `roznicaZamowien`, `kornerZmian`, `OknoZamowien`, `TabelaZmian`,
  `DrukZmian`; `projectParts` niesie `naroznikDla` / `wstawkaDla`. Suita `audyt-zamowienia-zmiany`.

- **Uwaga o pomiarze** (ulepszenia 1 i 8, 2026-12-17): nad „Zapisz jako zamówione” (`zamowienie-pomiar-uwaga`) i nad „Eksport do
  Korner Go” całego projektu (`korner-pomiar-uwaga`) — pomieszczenia, w których plan ma wymiary do zmierzenia albo przekątną, która
  się nie zamyka (`UwagaPomiaru`, `opisy/plan.md` §9). Tylko informacja — zapis zamówienia działa.
