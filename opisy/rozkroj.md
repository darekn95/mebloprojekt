# Rozkrój i PDF

Karta „Rozkrój” (układ formatek na arkuszach) i przycisk „Zestawienie PDF”
(wydruk przez okno drukowania przeglądarki).

## Co program liczy sam

### Rozkrój

- **Grupy**: osobno dla każdego materiału (tożsamość płyty: nazwa, kolor, dekor, grubość — albo id płyty własnej) i formatu arkusza. Formatki całego projektu łączą się tylko przy tej samej tożsamości (audyt GPT N170: dekory Oak i Ash o tym samym kolorze były w jednym wierszu i jednej grupie). Ten sam dekor z blatu 600 i 1200 to dwie grupy. Blaty (i HDF) w kilku kolorach pod jedną nazwą dostają kolor w etykiecie i osobne arkusze (audyt GPT N140). Tak samo dwie płyty w kolorach spoza wzornika pod jedną nazwą: zamiast dwóch „kolor własny” etykieta ma kod koloru („Płyta kolor #cc2222”); liczą się tylko płyty, których szafka używa (front i półki z własnej płyty tylko przy odznaczonym „z tej samej płyty co korpus”).
- **Standardowy arkusz płyty**: 2800 × 2100 mm, po okrawaniu zostaje 2761,2 × 2061,2 mm. Karta pokazuje przy każdej grupie jej arkusz nominalny i rzeczywiste pole rozkroju, niezależnie od standardu; jeżeli są równe, pokazuje „pełny wymiar”. Rzaz piły 3 mm.
- **Układ**: formatki układane tak, żeby dało się je wyciąć prostymi cięciami piły panelowej.
  - Formatka obraca się, gdy jej słoje są „dowolnie”; „wzdłuż” — leży długością wzdłuż dłuższego boku arkusza (słoje arkusza), „w poprzek” — szerokością (wymiary zamienione, bez obracania). Stan słojów każdej formatki: kolumna „Słoje” w tabeli formatek szafki (`opisy/formatki.md`), domyślnie z „Kierunek usłojenia ma znaczenie”.
  - Plecy z HDF obracają się zawsze.
- **Blat roboczy**: własny arkusz 4100 × 600 albo 4100 × 1200 mm, nigdy nie obracany (fabryczny profil z przodu). Rzaz 3 mm liczy się tak samo jak na płycie: kawałki 2300 + 1799 = 4099 mm z rzazem to 4102 — nie wejdą w jeden arkusz 4100 (ostrzeżenie „brakuje 2 mm”).
- **Podpis formatki na arkuszu** (ekran i PDF — ten sam rysunek): każda formatka ma podpis, który nie wychodzi poza nią. Duża — wymiar i nazwa poziomo, jak dawniej. Mniejsza albo wąska (dawniej bez podpisu: wstawka 720 × 60, front szuflady 170 × 460; cokół 100 z nazwą wystającą poza formatkę) — napis wzdłuż dłuższego boku, w wąskiej pionowej obrócony, mniejszy; wymiar zawsze, nazwa, gdy się zmieści (decyzja użytkownika 2026-10-29, audyt GPT PDF-1).
- **Przeliczanie** samo: 1 s po ostatniej zmianie formatek, przy ponad 40 szafkach 5 s. Karta jest cały czas (użytkownik 2026-09-30): po zmianie w tym samym zakresie zostaje poprzedni wynik z dopiskiem „przelicza się…” (karta się nie zwija, formularz własnych kawałków nie znika). Po przełączeniu zakresu (Projekt / Pomieszczenie / Szafka) plan poprzedniego zakresu się nie pokazuje — sam status „Przeliczam rozkrój dla bieżącego zakresu” (audyt GPT N376, prototyp GPT przejęty z tą zmianą). Wycena liczy wyłącznie z aktualnego planu. Dla zakresu „Szafka” plan jest liczony od razu, gdy wybrano go w karcie.
- **Liczba arkuszy** idzie do wyceny („arkusze płyty”, „formatowanie”). Przed gotowym planem kwota ma podpis „Suma częściowa — bez płyty i formatowania”. To inny stan niż „Razem (niepełne)” po odrzuceniu formatki lub przy braku ceny.

### Zestawienie PDF

- **Strona szafki**:
  - 4 widoki w siatce 2 × 2: zamknięty (wymiary, szczeliny, kolory), otwarty (wymiary i okucia), z góry, z tyłu;
  - widok zamknięty (2026-10-25, decyzje użytkownika): wymiar frontu tylko napisem w jego środku (W×H) — linie wysokości i szerokości frontów tylko przy froncie za małym na napis (także na ekranie); wymiary całości (szerokość, korpus, z nóżkami) zostają; szczeliny w PDF tylko nietypowe — poniżej 2 mm albo ponad „Ostrzegaj powyżej” (np. 38 nad podfrezem), zwykłe bez opisu; na ekranie „Pokaż szczeliny” pokazuje wszystkie;
  - szeroka szafka (np. 1600 mm) ma w siatce 2 × 2 wymiary ok. 2,8 mm zamiast 3,2 — decyzja użytkownika 2026-10-25 (wtedy 2,0 zamiast 2,3): może zostać;
  - lista formatek i okuć szafki;
  - notatka montażowa (np. zawiasy przesunięte przez półkę);
  - plan wierceń (`opisy/wiercenia.md`).
- **Strony projektu**: formatki całego projektu (z szafką, płytą i oklejaniem PCV 2 mm, suma) i „Produkty całego projektu”. Wycena zostaje w aplikacji, w karcie „Wycena”.
  Wiersze łączą się tylko przy tej samej płycie w całości (nazwa, kolor, **dekor**, grubość, własna płyta — `tozsamoscPlyty`), jak na
  ekranie i w CSV: dwa dekory o tej samej nazwie i kolorze to dwa wiersze (audyt GPT N203); tak samo kierunek słojów — wzdłuż i w poprzek
  to dwa wiersze, z kolumną „Słoje” (N218). Kolumna „Szafka” mówi, ile sztuk z której szafki („Dolna A × 1, Dolna B × 3”), a ta sama
  nazwa w kilku szafkach ma dopisek pomieszczenia („Dolna A (Kuchnia)”) albo numer w jednym pomieszczeniu („#2”) — N219.
- **Rozkrój**: strona tabeli i dokładnie jedna strona na każdy arkusz z rysunkiem układu. Formatki większe niż arkusz po okrawaniu
  (np. bok 800 × 560 z arkusza 600 × 500) nie są na rysunkach ani w liczbie arkuszy — przy płycie „— plan niepełny”, a pod tabelą
  czerwona ramka „Plan rozkroju niepełny” z ich wymiarami, sztukami i arkuszem (audyt GPT N204).
- **Kolumna „Arkuszy do kupienia”** w tabeli rozkroju: kupione arkusze, a osobno „+ N z własnych kawałków” (N278: było „Arkuszy 1” przy 0 do kupienia).
- **Sam sprzęt w ciągu** (np. tylko zmywarka): nie ma kartki szafki, więc tabela formatek idzie mimo jednej pozycji — „Front zmywarki” jest w PDF, nie tylko w rozkroju (N325).
- **Ctrl+P / „Drukuj” z menu przeglądarki** drukuje to samo zestawienie co przycisk: `beforeprint` wstawia raport, `afterprint` go zdejmuje (N327).
- **Wycięcie blatu za głębokie** (płyta, zlew poza tyłem blatu) zostaje tam, gdzie wpisano — na rysunku arkusza wystaje poza formatkę na czerwono
  (`otwPoza`, `data-poza`), a uwaga podaje przekroczenie; dotąd było po cichu przesuwane do tylnej krawędzi (N326).
- **Druk A4**: wiersz tabeli nie dzieli się między strony; tabela wierceń ma w nagłówku nazwę szafki (powtarza się na następnej
  stronie) i płytę w każdym wierszu — kontynuacja nie zostaje bez kontekstu (audyt GPT N214).
- **Napisy w druku** są powiększane, a układ wymiarów liczony z powiększonych napisów:
  - widok ma ok. 90 mm; **liczby na liniach wymiarowych ok. 3,2 mm (ok. 9 pt, jak tabele), minimum 3 mm** — większe niż opisy (użytkownik 2026-10-30: „sama czcionka wymiarów jest za mała”, rysunki zostają; wcześniej 2,6 mm jak opisy); wąska szafka, której opisom wystarcza ekran (np. 300 z góry) — ok. 2,7 mm;
  - **„cokół 100”, „nóżki 100” i wymiar formatki w froncie („428×236”) też w skali wymiarów** (użytkownik 2026-10-30: „nóżki, cokół i rozmiary formatek też powinny być większe”): wymiar frontu tak duży, jak się mieści w froncie — w drzwiach z uchwytem między krawędzią od zawiasu a uchwytem, w wąskich wysokich drzwiach pionowo; wymiary sięgające podłogi (z cokołem, z blatem) odsuwają się, żeby ich linia nie przecinała „cokół 100”; światło półki w kolumnie — tyle, ile miejsca do przegrody (w wąskiej kolumnie mniejsze, nie wchodzi na sąsiednią);
  - opisy (okucia, legendy) ok. 2,6 mm, drobne co najmniej 1,8 mm; długie opisy w kolumnach („przegroda 318/336”, „szyna 206”, „bok L 720”) i „od dna” w szufladzie jak opisy — duże rozpychały złożony widok otwarty i rysunek malał;
  - **napisy nie wchodzą na uchwyt szuflady** (użytkownik 2026-10-30, „175 od dna”): „od dna” pod uchwytem, nad dnem szuflady; wymiar frontu szuflady pod uchwytem, a w niskim froncie obok uchwytu; gdy nigdzie się nie mieści — na uchwycie z białą obwódką;
  - napisy nie nachodzą na siebie i nie wychodzą poza pole widoku.
  - Na ekranie układ bez zmian.

## Co ustawiasz ręcznie

- **Materiały i arkusz blatu** (karta „Płyty”), usłojenie.
- **Zakres zamówienia**: cały projekt albo to pomieszczenie.
- **Wydruk**: okno drukowania przeglądarki („Zapisz jako PDF”).

## Kontrole i przyciski

- **Formatka większa niż arkusz po okrawaniu** — błąd z jej nazwą i wymiarem; blat dłuższy niż arkusz — błąd z podziałem (`opisy/ciagi.md`).
- **Zużycie blatu** (audyt GPT N259): podpowiedź o skróceniu pokazuje się tylko wtedy, gdy skrócony wariant naprawdę wchodzi na arkusz
  mniej (pasy wzdłuż arkusza, rzaz; 2800 + 2800 + 2700 na 4100 — bez podpowiedzi, bo żadna para się nie mieści); podaje kawałek
  i najmniejsze skrócenie, które to daje.
- **Zużycie blatu**: gdy do zmieszczenia na jednym arkuszu mniej brakuje najwyżej 200 mm — ostrzeżenie „brakuje N mm … nie trzeba kupować kolejnego blatu”, z przykładem skrócenia najdłuższego kawałka.
- **Uwagi z rozkroju a pomieszczenia** (użytkownik 2026-10-24): przy kilku pomieszczeniach i zakresie „Cały projekt” uwaga o płycie (grupie rozkroju) jest w Uwagach tylko tam, gdzie ta płyta jest; w innych pomieszczeniach — niżej, „Do sprawdzenia w innych pomieszczeniach”, z nazwą pomieszczenia do kliknięcia (`rozkrojUwagi`, `data-el="uwagi-inne-pomieszczenia"`).
- **Odpad arkusza**: arkusz płyty wykorzystany poniżej 15% przy kilku arkuszach — ostrzeżenie „duży odpad, po niewielkiej zmianie wszystko może się zmieścić na N − 1”.
- **Ostrzeżenia rozkroju** są też w Uwagach („Rozkrój — <płyta>: …”) — **osobnym blokiem „Cały projekt — rozkrój płyt”** (`data-el="uwagi-rozkroj"`, 2026-11-24: „powtarza się przy każdej szafce — wystarczy raz, w projekcie”), nie wśród ostrzeżeń zaznaczonej szafki. W liczniku ostrzeżeń u góry liczą się raz; ✓ odhacza je dla całego projektu (`project.przeczytane`, po tekście). Ostrzeżenia i podpowiedzi szafki odhacza ✓ tylko w tej szafce
(`item.przeczytane`) — zapis w projekcie, nie w przeglądarce, więc to samo zdanie w innej szafce albo w innym projekcie zostaje
nieprzeczytane (audyt GPT N212, 2026-12-05); odhaczenie nie wchodzi do historii Cofnij. Autozapis, plik i „Wyślij do Claude” zachowują także przeczytane ostrzeżenia całego projektu (A01-06). Audyt projektu (`testy/audytprojektu.mjs`) wypisuje je raz na pomieszczenie.

## Skąd liczby

- **Arkusz 2800 × 2100 i okrawanie do 2761,2 × 2061,2**: rozkrojownia użytkownika.
- **Rzaz 3 mm**: grubość piły.
- **Blat 4100 × 600 / 1200**: arkusze z faktur użytkownika (2026-09-29).
- **Progi 200 mm i 15%**: komentarze użytkownika 2026-10-17.
- **Czytelność PDF**: decyzja użytkownika 2026-10-21 (audyt GPT PDF-1: „4 widoki zostają, napisy nie nachodzą”); podpisy formatek na arkuszu — „podpis w formatce” (2026-10-29).

## Gdzie w kodzie i testy

- **Rozkrój**: `buildCutPlan`, `autoPlan`, rysunek arkusza `SheetPlan` z podpisem `podpisFormatki` (`PODPIS_MIN`, `szerPodpisu`), `uwagiRozkroju`, `arkuszBlatu`, `wierszBlatu`; stałe `SHEET_W/H`, `USABLE_W/H`, `KERF`, `PROG_ODPADU`, `BLAT_BRAKUJE`, `ROZKROJ_ZWLOKA*`.
- **PDF**: `ReportSheet` (strona szafki, klasy `rp-page`, `rp-widok`), strony rozkroju `rp-arkusz`, `PRINT_CSS`; skala napisów `drukKUkladu`, `kolumnaDruk`, `ulozLegendy`.
- **Testy**: `zakres-wyceny` (N374–N377), `cutplan`, `arkusz`, `arkuszstd`, `fit`, `fitall`, `fitstd`, `fitallstd`, `audytwycena`, `pdf`, `pdfczytelnosc`, `podpisyrozkroju`, `grain`.

## Własne płyty (2026-10-24)

W karcie „Płyty” przy kolorach płyty jest kwadrat „+”: płyta spoza wzornika (np. Egger na zamówienie) z własną nazwą, grubością, wymiarem arkusza (domyślnie 2800 × 2070), ceną za arkusz i kolorem na rysunkach. Lista jest w projekcie (`project.plyty`), pod wzornikiem w osobnym rzędzie „Własne płyty” (ramka przerywana, znak „W”). Szafka wskazuje płytę (`mat[k].plyta`) — rozkrój układa jej formatki na jej arkuszu (okrawanym jak zwykły, po 19,4 mm z każdej strony), wycena bierze jej cenę. Zmiana płyty (✎) przechodzi do wszystkich szafek z nią; kolor z wzornika, własny kolor, nazwa albo grubość wpisane ręcznie odpinają szafkę od płyty; usunięcie płyty z listy zostawia szafkom jej nazwę i kolor.

**Powtórne dołączenie pliku (C24).** Po automatycznym nadaniu nazwy, np. „Dąb (3)”, program zapisuje w `zPliku` pierwotną nazwę i identyfikator płyty. Przy następnym imporcie porównuje pierwotne dane po obu stronach, również gdy dołączasz połączony projekt do oryginału. Kolejna automatyczna zmiana nazwy zachowuje pierwsze źródło (A01-02). Nadal sprawdza kolor, grubość, format i zgodność kodów. Każdą dotychczasową płytę można przypisać tylko raz w jednym imporcie. Kolejne szafki powstają normalnie, a kawałek już obecny w zapasie pozostaje w jednej sztuce. Ręczna zmiana nazwy usuwa powiązanie ze źródłem. Program nie scala wstecz istniejących pozycji na podstawie samego dopisku „(2)”.

## Własne kawałki płyty (2026-10-24)

Formatka, która nie mieści się na arkuszu płyty, ale mieści się na własnym kawałku tej płyty (`project.resztki`), ma w uwagach
informację „mieści się na własnym kawałku N × M — rozkrój kładzie ją tam”, a nie błąd z podziałem (`matZKawalkami`, audyt GPT N260).

Przy każdej płycie w rozkroju jest „+ mam własny kawałek tej płyty” (długość, szerokość, sztuki; `project.resztki`). Rozkrój najpierw kładzie formatki na własne kawałki (większe najpierw, bez okrawania — wpisujesz wymiar użyteczny), resztę na arkusze do kupienia. W „Płyty do zamówienia” i w wycenie liczą się tylko kupowane arkusze („+ N z własnych kawałków”), formatowanie liczy także własne kawałki. Rysunek własnego kawałka ma podpis „własny kawałek … — nie kupujesz”; ostrzeżenie o dużym odpadzie dotyczy tylko kupowanych arkuszy.

Szczegóły (audyt GPT 2026-10-28):
- kolejność kładzenia na kawałki (N321, 2026-12-06): rozkrój próbuje kilku kolejności formatek (od największej, od najmniejszej, a przy
  ≤ 5 formatkach wszystkich) i bierze tę z najmniejszą powierzchnią na kupione arkusze, przy remisie — mniej zużytych kawałków. Przykład:
  900 × 500 i 720 × 620 na kawałkach 1000 × 800 i 900 × 500 — 0 arkuszy, oba kawałki (dotąd 1 arkusz).
- kawałek ma co najmniej 10 mm na bok (`RESZTKA_MIN`); błędny wpis — „Nie dodano: …” w formularzu (N300, N301); usunięcie płyty własnej przepina
  jej kawałki (N302).
- kawałek zapisuje się tak, jak wpisano: długość (wzdłuż słojów kawałka) × szerokość — bez obracania przy zapisie (audyt GPT N236);
  formularz „+ mam własny kawałek” otwiera się w tej grupie płyty, przy której kliknięto (klucz grupy z identyfikatorów płyt, N233).
- kawałek jest przypięty do płyty stałą tożsamością (`resztki[].matId` = `tozsamoscPlyty`: własna płyta — jej id, inna — nazwa, kolor, dekor, grubość), a nie etykietą — etykieta dostaje grubość („… 18”), gdy w projekcie pojawi się ta sama nazwa w innej grubości, i kawałek przestawał pasować (N94); stare zapisy bez `matId` dostają go przy wczytaniu z materiału o tej etykiecie;
- z listy zdejmuje się dokładnie ta formatka, która leży na kawałku (numer pozycji `src` z pakowania) — wcześniej po nazwie i wymiarze w obu ułożeniach, więc przy zakazie obrotu schodziła czasem druga orientacja (N92);
- podsumowanie grupy (wykorzystanie, cięcia, zrzut) liczy cały plan — kupione arkusze i własne kawałki (N93); „Płyty do zamówienia” i wycena — dalej tylko kupione.
- każdy kawałek ma swój identyfikator — „Usuń ten kawałek” usuwa tylko jego; przy dołączaniu pliku inny kawałek pod zajętym identyfikatorem dostaje nowy, ten sam nie dochodzi drugi raz, a stary zapis z powtórzonym identyfikatorem dostaje nowy przy wczytaniu (audyt GPT N198, 2026-12-05).
- gdy dołączane projekty już wcześniej łączyły pliki, numer kawałka mógł zmienić się kilka razy, np. `rk1 → rk1-2 → rk1-2-2`. Przy kolejnym imporcie program sprawdza pierwotny numer, materiał, etykietę, oba wymiary i liczbę sztuk. Każdy istniejący wpis może zastąpić tylko jeden wpis z pliku. Program nie usuwa wcześniej zapisanych nadmiarowych sztuk (A27).
- każda sztuka kawałka idzie do jednej grupy rozkroju: ten sam kawałek blatu nie trafia już i do grupy z arkusza 600, i do grupy z arkusza 1200 (obie pokazywały zakup 0; `buildCutPlan` → wspólna `pula`, `q.zostalo`; audyt GPT N150). Resztę wziętego kawałka liczymy jako zrzut tej grupy.

Własne płyty: nazwa jest etykietą w rozkroju i cenniku, więc dwie o tej samej nazwie szły na jeden arkusz i miały wspólną cenę (N95). Formularz nie pozwala zapisać drugiej o tej samej nazwie („już jest — nadaj inną nazwę”), pusta nazwa dostaje kolejny numer („Płyta własna 2”), a stary zapis z powtórzoną nazwą dostaje przy wczytaniu dopisek „(2)”; grupy rozkroju dla własnych płyt rozdziela też ich id. Arkusz własnej płyty jest w materiale szafki (`mat[k].arkusz`), więc kontrola „formatka nie mieści się na arkuszu” liczy z niego (okrawanego jak wzornik), a nie z 2800 × 2100 (N99).

## Wycięcia na rysunku arkusza (2026-11-04)

Formatka z wycięciem albo otworem (`otwory` w wierszu rozkroju, z formatki) ma je na rysunku arkusza jako przerywane pole w kolorze tła — w swoim położeniu, obrócone razem z formatką (`SheetPlan`). Rozkrój układa formatkę po obrysie (prostokąt), wycięcia nie zmieniają ułożenia.

## Formatka dzielona — listwa dystansowa (2026-10-31)

Listwa dystansowa z płyty (szafka wisząca z dala od ściany, `opisy/ciagi.md`) nie musi być z jednego kawałka (użytkownik: „może być z kilku (x/60/18) tak żeby pasowało do odpadów (zrzutów) i jak najmniejsza liczba kawałków”). Rozkrój układa najpierw pozostałe formatki, potem każdą sztukę listwy w wolne pola arkuszy i wolne własne kawałki, także wąskie ścinki, byle szersze niż pasek. Całą listwę wkłada w najmniejsze pole, które ją mieści, a gdy takiego nie ma — w najdłuższe pole, a resztę dalej. Żaden kawałek nie jest krótszy niż 60 mm. Na rysunku arkusza kawałki mają podpis „Listwa dystansowa — kawałek 1/2”. Gdy listwa nie mieści się w zrzutach, plan liczy się od nowa z nią jako zwykłą, całą formatką (`wstawDzielone` w `buildCutPlan`).

Arkusz katalogowy (np. HDF 2850 × 2070 mm) musi zostać zachowany także po zsumowaniu formatek kilku szafek. Rozkrój i Wycena projektu stosują tę samą decyzję o arkuszu co karta pojedynczej szafki i zestawienie PDF. Wpisanie innego kodu Kornera nadal wyłącza przypisanie formatu z katalogu.

W starszym zapisie wymiary arkusza mogą być zachowane tylko w materiale szafki. Gdy nie ma odpowiedniego wpisu na liście płyt projektu, Rozkrój i PDF używają poprawnie zapisanych wymiarów materiału, z normalnym okrawaniem. Nowszy wpis na liście projektu ma pierwszeństwo. Zbiorcze formatki nie łączą w jedną grupę materiałów z różnymi formatami arkusza.

### Własny kawałek a format arkusza

Gdy jeden dekor ma kilka formatów arkusza, formularz otwiera się wyłącznie w klikniętej grupie. Kawałki w magazynie pozostają wspólne dla tej samej płyty. Jedną sztukę można wykorzystać tylko raz (`audyt-rozkroj-formularz-arkusz`, N150).
