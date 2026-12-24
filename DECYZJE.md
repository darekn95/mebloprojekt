# Decyzje użytkownika — wspólny rejestr (Claude i GPT)

Jedno miejsce na to, co **użytkownik postanowił** — dla Claude'a, GPT i każdego kolejnego agenta. Ustalone 2026-12-13
(użytkownik: „Może jakiś nowy plik z moimi decyzjami? Tak żeby GPT też wiedział co zostało ustalone przeze mnie i … jak będę pracował
z GPT to wtedy on też będzie dopisywał tam co ja zadecydowałem”).

## Zasady (dla każdego agenta)

1. **Przed zmianą zasady, liczby albo zachowania** sprawdź ten plik (i spis starszych decyzji na dole). Zmiana sprzeczna z decyzją —
   tylko po pytaniu użytkownika.
2. **Użytkownik coś postanowił** (odpowiedź na pytanie, „tak / nie”, wybór opcji, nowa zasada) — dopisz wpis **w tej samej zmianie**,
   w której to robisz. Nowe wpisy na górze rejestru, pod dzisiejszą datą.
3. Wpis:
   - **tytuł** (obszar: krótko co),
   - **słowa użytkownika** — cytat (może być skrócony „…”, ale bez zmiany sensu),
   - **znaczy** — jak to rozumiemy w programie (liczby, domyślne, co wolno zmienić),
   - **stan** — zrobione / do zrobienia / czeka na … ; **gdzie** — funkcja, plik opisu, suita testu,
   - **zapisał** — Claude albo GPT (i gałąź, jeśli nie `claude/nastepne-kroki-lista-xmpjrf`).
4. Decyzja zmienia wcześniejszą — **nowy wpis** z „zastępuje: <data, tytuł>”, a przy starym dopisz „ZASTĄPIONE <data>”. Nie kasuj
   starych wpisów.
5. Tu tylko decyzje. Otwarte pytania i błędy — `BLEDY.md` („Do decyzji użytkownika”), jak to działa — `opisy/`, makieta —
   `makiety/ZALOZENIA.md`, robocze notatki — `AI_NOTES.md`, rozmowa Claude ↔ GPT — `WYMIANA_GPT_CLAUDE.md`.
6. GPT pisze na swojej gałęzi (`gpt/…`), Claude na swojej; Claude przenosi wpisy GPT przy przeglądzie, a konflikt w tym pliku
   rozwiązuje, zostawiając **oba** wpisy. Do `main` trafia jak cała reszta — tylko na wyraźną prośbę użytkownika.

## Rejestr (najnowsze na górze)

### 2026-12-23 · Testy równoległe na większej próbce

- **Słowa użytkownika** — „To w wolnej chwili zrób testy która opcja byłaby najszybszą na jakimś przykładowym teście który już był ale takim większym”.
- **Znaczy** — porównać zwykłe uruchomienie pakietów, wątki i procesy na tych samych scenariuszach i obu wersjach. Pomiar na jednej maszynie. Decyzja o dwóch sesjach Claude z 15 grudnia pozostaje w mocy.
- **Stan** — przygotowano porównanie 40 paczek w 10 seriach. Skrypt `testy/pomiar-pakietow.py`. Wyniki po zakończeniu w `audyt/audyt-main-2026-12-23.md`.
- **Zapisał** GPT na `gpt/audyt-main-2026-12-23`.

### 2026-12-22 · Zakres zmian: system szuflad, otwieranie drzwi, kierunek usłojenia
- **Słowa użytkownika:** na listę „system szuflad; otwieranie uchwyt albo TIP-ON; »Kierunek usłojenia ma znaczenie«” — „Tak.”; „jak zrobisz, sprawdź, czy nie ma błędów i scalaj do main”.
- **Znaczy:** po zmianie w szafce wybór „Zastosuj (…): Tylko ta szafka / Cały ciąg / Całe pomieszczenie / Cały projekt” (`ZakresZbiorczy`, `useZmianaZbiorcza`). System szuflad — wszystkie szuflady odbiorcy (też w poziomach kolumn i za drzwiami) na wybrany system z wersją PUSH / nośnością (`przeniesSystemSzuflad` → `ustawSystemIPush`); szafka bez szuflad pominięta. Otwieranie — wszystkie kolumny z drzwiami i klapami na uchwyt albo tip-on (`przeniesOtwieranie`; szuflady bez zmian — ich otwieranie to system szuflad; drzwi przesuwne i szafki bez drzwi pominięte); w technicznym przyciski „Drzwi i klapy w całej szafce: uchwyt / tip-on”. Kierunek usłojenia — sam przełącznik `grainMatters` (`przeniesUslojenie`); reguły słojów w Formatkach z zakresem zostają. Zakres obejmuje też resztę zmienianej szafki. Pomieszczenie z wolnostojącymi, projekt — po jednym wariancie z grupy. Jedno „Cofnij”; po innej zmianie szafki albo „Cofnij” wybór znika.
- **Stan i gdzie:** zrobione; `szafki.jsx`; [opis](opisy/zakres-zmian-ustawien.md); suita `testy/zakres-szuflady-otwieranie.mjs`.
- **Zapisał:** Claude, `claude/project-thread-ih2srs`.

### 2026-12-22 · Zakres zmian: „Całe pomieszczenie” także z wolnostojącymi
- **Słowa użytkownika:** „jeżeli jest całe pomieszczenie, to ma dotyczyć całego pomieszczenia dla wszystkich tych elementów”; „trzeba sprawdzić, czy coś jeszcze się nie wyłamuje z tej zasady … albo dotyczy to jednej szafki, albo ciągu, albo całego pomieszczenia”.
- **Znaczy:** zakres „Całe pomieszczenie” obejmuje wszystkie szafki otwartego wariantu, także wolnostojące — przy uchwytach i lakierze tak jak przy płytach (zastępuje: 2026-12-20, „Zakres zmian ustawień” — wolnostojące wyłączone do czasu decyzji). Przegląd pozostałych zbiorczych zmian (plecy HDF jak korpus, słoje frontów, system szuflad, etykiety, zamówienie): już liczą pomieszczenie razem z wolnostojącymi.
- **Stan i gdzie:** zrobione; `zakresElementow` w `szafki.jsx`; [opis](opisy/zakres-zmian-ustawien.md); suita `testy/zakres-wolnostojace.mjs`.
- **Dalej:** wybór „Lakier i producent zawiasów” (karta „Dodać »Cały projekt« także przy kolorze lakieru?”): kolor lakieru dostaje „Cały projekt”, a producent zawiasów (GTV / Blum, `cab.zawiasyBlum`) zakres szafka / ciąg / pomieszczenie / projekt (`przeniesZawiasy`, `ZakresZawiasow`; drzwi przesuwne pominięte; liczba zawiasów liczy się w każdej szafce) — zastępuje w tym punkcie „nie rozszerzać na zawiasy” z opisu 2026-12-20; kierunek zawiasów i rodzaj zawiasu nadal bez zakresu.
- „Cały projekt” także przy uchwytach — Darek: „Tak, na pewno”. Jak przy płytach: wszystkie pomieszczenia, z grupy wariantów otwarty albo (w innych grupach) do wyceny; `pokojeZakresuProjektu`, wynik podaje „inne warianty”.
- **Zapisał:** Claude, `claude/project-thread-ih2srs`.

### 2026-12-22 · Zakres zmian: dekory płyt dla kilku szafek naraz
- **Słowa użytkownika:** na uwagę, że zakres działa dla uchwytów i lakieru, a dekory płyt zmienia się po staremu: „Tak, od razu zajmij się tym … Wytestować bardzo dokładnie”; „jak … przygotujesz tą wersję, to od razu wgraj ją na main i daj znać”.
- **Znaczy:** dekor płyty (korpus, fronty, półki, plecy HDF) idzie jedną wspólną ścieżką (`przeniesPlyte`) w trybie technicznym i w makiecie szczegółowej: tylko ta szafka (domyślnie) / cały ciąg / całe pomieszczenie — przy wariantach tylko otwarty wariant / w technicznym także cały projekt (z każdej grupy wariantów jeden: otwarty albo do wyceny). Wynik „Zmieniono: N, pominięto: M” z powodami, jedno „Cofnij”. Własna płyta przechodzi z arkuszem. Osobne fronty / półki źródła oddzielają je też u odbiorcy; plecy przechodzą tylko na plecy HDF. Pomieszczenie obejmuje też wolnostojące (jak dotąd przy płytach; inaczej niż przy uchwytach). Pytanie znika po cofnięciu zmiany źródła.
- **Stan i gdzie:** zrobione; `przeniesPlyte`, `opisWynikuPlyty` w `szafki.jsx`; [opis](opisy/zakres-zmian-ustawien.md); suita `testy/plyty-zakres.mjs`.
- **Zapisał:** Claude, `claude/project-thread-ih2srs`.

### 2026-12-21 · Duplikowanie szafki bez Ustaleń
- **Słowa użytkownika:** wybór na karcie „Czy przy duplikowaniu szafki kopiować jej Ustalenia?” → „Nie kopiuj Ustaleń”.
- **Znaczy:** „Duplikuj szafkę” (⧉) daje kopię z pustymi Ustaleniami; wpisy zostają przy oryginale. „Utwórz wariant” nadal kopiuje
  wpisy (decyzja 2026-12-20 „Tak, kopiuj”). Scalanie szafek zbiera Ustalenia wszystkich scalanych.
- **Stan i gdzie:** zrobione na `claude/project-thread-7fi2cm` (PR 76); `duplicateZwykla`, [opis](opisy/ustalenia-szafek.md),
  suita `audyt-bledy-scalanie-rzaz`.
- **Zapisał:** Claude, `claude/project-thread-7fi2cm`.

### 2026-12-21 · Formatki: kolejność alfabetyczna
- **Słowa użytkownika:** „W formatkach mamy lekki bałagan. Trzeba by było to sortować alfabetycznie”, „Elementy.”
- **Znaczy:** grupy płyt zostają (blat na górze, HDF na dole), w grupie wiersze po nazwie alfabetycznie (polskie litery, liczby
  w nazwie po kolei), przy tej samej nazwie od większej długości. Numery formatek S<nr>-<nr> idą po nowej kolejności.
- **Stan i gdzie:** zrobione, w `main` przez PR 72 (scalenie na prośbę Darka 2026-12-21: „scalamy do main”); `sortujFormatki` (używa `groupPanels`
  i `projectCutList`), [opis](opisy/formatki.md), suita `formatki-alfabetycznie`. Jeśli Darek wybierze jedną listę bez grup
  płyt — nowy wpis. Po scaleniu pełny przebieg: `start` (oczekiwane `pdf.formatki` i `edycja.formatkiPo` — te same
  wiersze w nowej kolejności) i `narozn3` (blat A po nazwie ściany, nie po miejscu na liście) dostosowane do kolejności.
- **Zapisał:** Claude, `claude/project-thread-gieoq6`.

### 2026-12-21

- **Makieta szczegółowa: szuflady za drzwiami i montaż frontów szuflad.** Słowa użytkownika (zgłoszenie z artefaktu, salon): „zaznaczyłem
  opcje w szufladach, że mają być trzy szuflady i szuflady za drzwiami. Metalowe V-box, cichy domyk. I jeżeli mamy zaznaczone fronty, to
  wyświetlają się szuflady z uchwytami, a nie widać, żeby miały drzwi”; „w makiecie szczegółowej nie mamy do wyboru, czy te szuflady są
  nakładane, czy są z frontami wewnątrz korpusu”. Znaczy: przy włączonych „Szufladach za drzwiami” wiersz liczby nazywa się „szuflady za
  drzwiami” (1–4), a boki / prowadnice / otwieranie i „usuń szuflady” dotyczą szuflad za drzwiami — drzwi zostają. Bez nich „N” daje jak
  dotąd szuflady z frontem (i kasuje szuflady za drzwiami razem z drzwiami). Nowy wiersz „fronty szuflad”: jak szafka / nakładane /
  wewnątrz korpusu (`drawerMode`, jak „fronty” w Technicznym). Stan: zrobione 2026-12-21 (`szafki.jsx`: `wewnK` w karcie Szuflady makiety,
  `mak-szuf-montaz`, `makUstawSzuflady`; suita `makieta-szuflady-za-drzwiami`). Zapisał: Claude, `claude/szuflady-za-drzwiami-widok`.
- **Szuflady za drzwiami zdejmują półki na swojej drodze.** Słowa użytkownika: „tam nie powinno być półek. Bo jeżeli wrzucamy sobie
  szuflady, pytanie, co było wcześniej. Jeżeli były półki, a wrzucamy szuflady, no to kwestia, że półki się powinny chyba usunąć, jeżeli
  robimy z tego przycisku trzy szuflady”. Znaczy: przy włączeniu szuflad za drzwiami i zmianie ich liczby (karta Szuflady, klocek z palety)
  znikają półki nad wybranym światłem, dopóki nie zmieszczą się fronty z luzami; półki wyżej zostają. Klocek „N szuflad” na kolumnie
  z szufladami za drzwiami zmienia ich liczbę (drzwi zostają) — także w słupku. Tryb Techniczny bez zmian (półki ręcznie). Stan: zrobione
  2026-12-21 (`makMiejsceSzufladWewn`, `wstawKlocek`; suita `makieta-szuflady-za-drzwiami`). Zapisał: Claude, `claude/szuflady-za-drzwiami-widok`.

### 2026-12-20 · Więcej rodzajów uchwytów: trzy rodzaje, bez otworów i frezów
- **Słowa użytkownika:** „uchwyty na frontach dodawało się raczej dobrze, tak jak było do tej pory”; o otworach: „nie pokazywać, jest to do pominięcia”; o frezie: „możemy go pominąć”; zapis opisu: „Tak”.
- **Znaczy:** przykłady z Allegro — reling (C 96, L 150, H 32), krawędziowy nakładany Γ (półka 40, ścianka 19, L = C + 20; także do docięcia), krótki krawędziowy 64/80, gałka fi 30. Położenie jak obecnie w aplikacji, długość z modelu. Bez otworów pod uchwyty w wierceniach, PDF i CSV; bez uchwytów frezowanych. Obecny uchwyt zostaje jako „Uchwyt dowolny”.
- **Stan i gdzie:** do wdrożenia razem z zakresem zmian ustawień; [opis](opisy/uchwyty.md).
- **Zapisał:** Claude, `claude/project-thread-kcxhve`.

### 2026-12-20 · Pełne pomieszczenie 3D: rozglądanie się i wysokość oka
- **Słowa użytkownika:** wybory „Stoję i rozglądam się” i „1600 mm, można zmienić”.
- **Znaczy:** punkt i kierunek wybiera się na rzucie; w 3D tylko obrót głowy, bez chodzenia. Oko domyślnie 1600 mm, pole do zmiany. „Porównaj w 3D” wariantów używa tej samej kamery.
- **Stan i gdzie:** na później, bez kodu; [opis](opisy/pomieszczenie-3d.md).
- **Zapisał:** Claude, `claude/project-thread-kcxhve`.

### 2026-12-20 · Ustalenia przy szafce: tryby i warianty
- **Słowa użytkownika:** wybory „Szczegółowa i Techniczny” i „Tak, kopiuj”.
- **Znaczy:** sekcja „Ustalenia” w panelu szafki tylko w Makiecie szczegółowej i trybie Technicznym; „Utwórz wariant” kopiuje wpisy razem z szafkami, potem warianty są niezależne.
- **Stan i gdzie:** do wdrożenia później; [opis](opisy/ustalenia-szafek.md).
- **Zapisał:** Claude, `claude/project-thread-kcxhve`.

### 2026-12-20 · Zakres zmian ustawień: razem z typami uchwytów, tylko otwarty wariant
- **Słowa użytkownika:** wybory „Razem z typami uchwytów” i „Tylko otwarty wariant”.
- **Znaczy:** wybór szafka / ciąg / pomieszczenie wchodzi jedną paczką razem z nowymi typami uchwytów (gałka, listwa); do tego czasu bez wdrożenia. „Całe pomieszczenie” przy wariantach zmienia tylko otwarty wariant.
- **Stan i gdzie:** czeka na typy uchwytów; [opis](opisy/zakres-zmian-ustawien.md).
- **Zapisał:** Claude, `claude/project-thread-kcxhve`.

### 2026-12-20 · Miarka: nazwa i przycisk pomiaru w Planie
- **Słowa użytkownika:** wybór „Zmień też Tryb pomiaru”.
- **Znaczy:** nowe narzędzie — „📏 Miarka”; przycisk „📏 Tryb pomiaru” w Planie dostaje napis „✓ Pomiar na budowie”, działanie bez zmian.
- **Stan i gdzie:** do odbioru na gałęzi roboczej; [opis](opisy/miarka.md), `useMiarka` i `MpPlanEditor`.
- **Zapisał:** Claude, `claude/project-thread-kcxhve`.

### 2026-12-20 · Własne punkty pomiarowe — połączone z Miarką
- **Słowa użytkownika:** „do samego wyświetlania sobie live w programie bez zapisów”; wybór „Tak, jedno narzędzie”.
- **Znaczy:** nie ma osobnych zapisywanych punktów. Miarka dostaje przypięcie do elementów (narożniki, ranty okien i wnęk, parapet, gniazdka) i odsunięcie w mm od elementu lub poprzedniego punktu; wszystko tylko na żywo, nic nie trafia do projektu, PDF ani listy „Do zmierzenia”.
- **Stan i gdzie:** do odbioru w Miarkę na gałęzi roboczej; [opis](opisy/miarka.md). Zastępuje: „Punkt 7. Własne punkty pomiarowe” w `opisy/zaakceptowane-ulepszenia-2026-12-20.md`.
- **Zapisał:** Claude, `claude/project-thread-kcxhve`.

### 2026-12-20 · Próba wniesienia i postawienia szafki — zakres
- **Słowa użytkownika:** „samo wniesienie przez drzwi i możliwość wstawienia szafki do pokoju na konkretną ścianę — czy da się w ogóle postawić taką szafkę na swoim miejscu”; wybory: „Światło ościeżnicy”, „10 mm”.
- **Znaczy:** wnoszony korpus bez frontów, cokołu i blatu; przejście = światło ościeżnicy z rozmiaru drzwi (wpis przy drzwiach ma pierwszeństwo); postawienie = przekątna boku pod najniższym sufitem nad miejscem szafki (przez tył, potem na bok); zapas 10 mm; wynik — żółta uwaga, bez blokady zamówienia. Bez korytarzy i klatek.
- **Stan i gdzie:** zrobione na gałęzi roboczej; `mpPlanProbyWniesienia`, `testy/plan-wniesienie-szafki.mjs`; [opis](opisy/wniesienie-szafki.md).
- **Zapisał:** Claude, `claude/project-thread-kcxhve`.

### 2026-12-20 · Plan ze zdjęcia: sam podkład, bez automatu AI
- **Słowa użytkownika:** „wysyłanie na zewnątrz odpada”, „aplikacja będzie publiczna […] nie chcę dawać tam moich danych ani zbierać u siebie danych od innych i nie chcę by to było połączone z moim kontem”, „jak na razie podkład ze zdjęcia bez automatu z AI tak zapisujemy”.
- **Znaczy:** zdjęcie szkicu jest tłem rzutu 2D (skala z dwóch punktów, przesunięcie, obrót, przezroczystość), obrys odrysowuje się ręcznie; długości z podkładu mają stan „szacunkowy”. Zdjęcie zostaje na urządzeniu, bez żądań sieciowych, bez konta autora. Automatyczny odczyt (AI w Chrome, model w aplikacji, własny klucz użytkownika) — ewentualnie później, osobną decyzją.
- **Stan i gdzie:** przygotowane na osobnej gałęzi do odbioru; `MpPlanEditor`, [opis](opisy/plan-ze-zdjecia.md), próby `testy/plan-podklad.mjs`. Zastępuje: 2026-12-20, „Plan ze zdjęcia szkicu: automatyczna propozycja obrysu do zatwierdzenia”.
- **Zapisał:** Claude, `claude/project-thread-kcxhve`.

### 2026-12-20 · Automatyczna rezerwa miejsca przy AGD i drzwiach — skreślona
- **Słowa użytkownika:** „to jest do skreślenia, bo to za dużo będzie chaosu wprowadzało”.
- **Znaczy:** nie dodajemy dodatkowej rezerwy ani ręcznego pola luzu. Obecne ostrzeżenia o kolizjach bez zmian.
- **Stan i gdzie:** skreślone w [Pomysłach](POMYSLY.md); GPT, `gpt/warianty-pomieszczenia`.

### 2026-12-20 · Warianty pomieszczenia i skład wyceny projektu
- **Słowa użytkownika:** „[Drugi wariant] na twojej gałęzi jest to do zrobienia na już”, „bez scalenia do maina”, „rozrys i wycenę dla danego wariantu”, „kuchnia będzie w wariancie pierwszym czy wariancie drugim, a nie dwa warianty na raz”.
- **Znaczy:** „Utwórz wariant” kopiuje plan i wyposażenie, nie zmienia oryginału. Rysunek i zakres „Pomieszczenie” dotyczą otwartego wariantu. W zakresie „Projekt” wybiera się dokładnie po jednym wariancie każdej grupy; pozostałe pomieszczenia wliczają się normalnie. Zmiana rysunku nie zmienia wyboru do wyceny.
- **Stan i gdzie:** na osobnej gałęzi od szuflad; bez scalenia i wdrożenia. Porównanie dwóch układów w 3D jest zaakceptowane na później. Szczegóły: [Warianty pomieszczenia](opisy/warianty-pomieszczenia.md).
- **Zapisał:** GPT, `gpt/warianty-pomieszczenia`.


### 2026-12-20

- **Szuflady za drzwiami na zawiasach: dystans prowadnicy i jego mocowanie.** Słowa użytkownika (rozmowa przy odbiorze
  `gpt/szuflady-wewnetrzne-zawiasy`): „musi być podwójna płyta, czyli nie może być jedna, bo wtedy nie ma regulacji zawiasem… Ona musi
  być po prostu sklejona… to będzie 36 mm na 60 mm na długość prowadnicy”; „to są szuflady wewnętrzne w momencie, w którym mamy drzwi
  przed szufladami… to nie jest szuflada wewnętrzna, tylko szuflada z frontem wewnątrz. To są dwa różne typy”; „Może być dystans
  prowadnicy, to też była dobra nazwa”; przykręcanie od wewnątrz, „zostałbym jednak przy tym wkręcie 4 na 50”; „może być zawsze 3”.
  Znaczy: tylko szuflady za drzwiami na zawiasach (nie szuflada z frontem wewnątrz / wpuszczanym), od strony zawiasu — formatka
  „Dystans prowadnicy”: zawsze dwie płyty 18 mm sklejone, 36 × 60 mm (wysokość do zmiany, najmniej 60), długość jak prowadnica; liczby
  warstw nie zmieniamy. Przykręcany od środka (przez obie warstwy w bok) zawsze 3 wkrętami 4 × 50 na dystans, przed założeniem prowadnicy,
  nad jej wkrętami; łeb równo z licem (przy boku 18 mm zostaje 4 mm do zewnętrznej strony — Darek świadomie przy 4 × 50). Dystanse po obu
  stronach jednej przegrody na tej samej wysokości — wkręty drugiego przesunięte o 30 mm (dobrał Claude, żeby się nie spotkały). Nazwa
  w interfejsie: „Szuflady za drzwiami” (zaproponował Claude, żeby nie mylić z frontem „wewnątrz”). Stan: zrobione 2026-12-20
  (`szafki.jsx`: `DYST_WKRETY`, `dystansWkretyX`, `dystansWkretY`, formatka i wiercenia w `computeGeoLiczy`; `opisy/szuflady.md`;
  suita `szuflady-wewn-mocowanie-dystansu`). Zapisał: Claude, `claude/project-thread-3rsw6r`.
- **Miarka: wymiary elementu i odległość między punktami.** Słowa użytkownika: „nie nazywałbym tego miarką odstępu, tylko samą miarką”. Znaczy: wspólne narzędzie w 2D i 3D; wybrana formatka pokazuje wymiary, a pomiar odległości przyciąga do wskazanych punktów i pokazuje oba zaczepy. Uzupełnienie użytkownika: w 3D mierzyć również przekątne między punktami o różnej wysokości i głębokości, nie projekcję na ekran. Jednostka wyświetlania do wyboru: mm lub cm, w obu trybach. Stan: opis na później, bez zmian w aplikacji. Gdzie: `POMYSLY.md` i `opisy/miarka.md`. Zapisał: GPT, `gpt/szuflady-wewnetrzne-zawiasy`.
- **Rysunek: bez zapisywanych zestawów warstw.** Słowa użytkownika: „na dzisiaj skreślamy ten pomysł” i „jednym guzikiem możemy sobie na szybko pomiary wszystkie wyłączyć”. Znaczy: nie dodawać osobnych zapisanych widoków „Pomiar / Kolizje / Meble”. Zachować obecne przełączniki, w tym „Pokaż/Ukryj wymiary”. Stan: odłożone, wykreślone z listy wdrożeń na dziś. Gdzie: `POMYSLY.md`. Zapisał: GPT, `gpt/szuflady-wewnetrzne-zawiasy`.
- **Plan ze zdjęcia szkicu: automatyczna propozycja obrysu do zatwierdzenia.** ZASTĄPIONE 2026-12-20 (sam podkład, bez automatu AI). Słowa użytkownika: „plan ze zdjęcia” i „jak najbardziej jest to pomysł do zapisania”. Znaczy: rozpoznawać ściany, wnęki, występy, skosy i zapisane wymiary, proponować 90° na narożnikach wyglądających na proste, a przy braku danych prosić o potrzebny pomiar bez zgadywania. Stan: propozycja do późniejszego wdrożenia, bez zmian w programie. Gdzie: `POMYSLY.md` i `opisy/plan-ze-zdjecia.md`. Zapisał: GPT, `gpt/szuflady-wewnetrzne-zawiasy`.
- **Pełne pomieszczenie 3D: wybór punktu na rzucie, bez zapisanych kadrów.** Słowa użytkownika: „zapisywanie kadrów […] do skreślenia” i „wyświetlać całe pomieszczenie w 3D […] na rzucie 2D zaznaczenia miejsca, z którego patrzymy”. Znaczy: rozbudować uproszczony podgląd o ogląd z miejsca i kierunku wybranego na rzucie; domyślnie kamera na środku, położenie i kierunek można zmienić na rzucie. Nie dodawać zapisu nazwanych kadrów. Stan: zaakceptowany kierunek, bez wdrożenia. Gdzie: POMYSLY.md. Zapisał: GPT, gpt/szuflady-wewnetrzne-zawiasy.
- **Ustalenia przy szafce: panel i kafelek w Makiecie szczegółowej.** Słowa użytkownika: „można to nazwać ustalenia” i „dodał [bym] osobny kafelek na makiecie […] szczegółowej”. Znaczy: wspólny notatnik, wpisy grupowane według szafek, dodawanie z wyborem szafki i edycja; bez kafelka w Prostej i bez automatycznej zmiany modelu. Stan: zaakceptowane do późniejszego wdrożenia. Gdzie: opisy/ustalenia-szafek.md. Zapisał: GPT, gpt/szuflady-wewnetrzne-zawiasy.
- **Przenoszenie pojedynczych ustawień: szafka / ciąg / pomieszczenie.** Słowa użytkownika: „będzie zapisane, też to kopiowanie ustawień do listy do wdrożenia”. Znaczy: wybór zakresu przy zmianie ustawienia, domyślnie tylko ta szafka; nie klonować całej szafki. Uzgodnione pola przygotować jako jedną paczkę z testami („wszystko do zrobienia naraz”). Sprawdzić istniejące słoje i zakres samych drzwi. Stan: zaakceptowane do późniejszego wdrożenia, bez kodu. Gdzie: `opisy/zakres-zmian-ustawien.md`. Zapisał: GPT, `gpt/szuflady-wewnetrzne-zawiasy`.
- **AGD: bez osobnej kontroli dostępu serwisowego.** Słowa użytkownika: „też bez sensu, też do skreślenia”. Znaczy: usunąć pomysł weryfikacji dostępu serwisowego, bez wyłączania obecnych kontroli kolizji, montażu i wymaganych luzów. Stan: odrzucony. Gdzie: `POMYSLY.md`. Zapisał: GPT, `gpt/szuflady-wewnetrzne-zawiasy`.
- **PDF: bez szablonu wycięcia 1:1.** Słowa użytkownika: „Wydruk szablonu wycięcia w skali 1 do 1 to wywalamy”. Znaczy: usunąć pomysł z listy planowanych ulepszeń, bez zmieniania istniejących rysunków, PDF ani CSV. Stan: odrzucony. Gdzie: `POMYSLY.md`. Zapisał: GPT, `gpt/szuflady-wewnetrzne-zawiasy`.
- **Uchwyty krawędziowe: nazwa i warianty na później.** Słowa użytkownika: „są i gotowe i właśnie listwa do docięcia”. Znaczy: uchwyt krawędziowy nakładany, wariant gotowy lub profil do docięcia. Po 30 mm od krawędzi frontu to przykład realizacji, nie obowiązkowa wartość. Stan: uzgodniony kierunek, bez wdrożenia. Gdzie: `POMYSLY.md`. Zapisał: GPT, `gpt/szuflady-wewnetrzne-zawiasy`.
- **Sprzęty: płyta nad przednim wzmocnieniem — trzy wyjścia razem: „Usuń”, samo znika przy wstawianiu, „Przesuń płytę do tyłu”.**
  Uzupełnia dwa wpisy niżej (ten sam dzień). Darek nie wiedział, skąd w Szafce 2 („Kuchnia test 1”) ostrzeżenie „pasek 23 mm, za
  wąski”; Claude wyjaśnił (wcześniej kliknięte „Wycięcie we wzmocnieniu”, przed otworem zostało 23 mm deski) i dał do wyboru: usunąć
  wzmocnienie w aplikacji, program sam pomija wzmocnienie pod nową płytą, albo przesunąć płytę do tyłu. Darek: **„to też jest dobry
  kierunek i jedno nie powinno jakby wykluczać drugiego … te trzy opcje tak naprawdę powinny być do wyboru”**, na pytanie o zakres —
  **„wszystkie trzy”**. Znaczy: (1) „Usuń całe przednie wzmocnienie” zostaje pierwsze; (2) płyta wstawiana nad szafkę („+ płyta
  grzewcza”, makieta „Dodaj → Płyta indukcyjna”, płyta przeniesiona na inną szafkę) — górne przednie wzmocnienia pod nią znikają same,
  w Uwagach informacja z „Przywróć wzmocnienie”; szafek już w projekcie nie zmienia; płyta potem usunięta — ostrzeżenie „przywróć je”;
  (3) przy „pasek za wąski” pod płytą przycisk „Przesuń płytę do tyłu o N mm” (pasek z przodu 30 mm). Stan: zrobione 2026-12-20 na
  gałęzi `claude/project-thread-5vmdrh` (od `claude/ulepszenia-2026-12-16`) — **nie w `main`** (`szafki.jsx`: `przedniePodPlyta`,
  `usunPrzedniePodPlyta`, `col.wzmPodPlyta`, akcje `wzmprzywroc`, `plytatyl`; `opisy/sprzety.md`). Testy: `sprzety` (nowa sekcja
  i przycisk przesunięcia), `funkcje` (tekst uwagi), nowa suita `audyt-plyta-makieta-wzmocnienie`. Zapisał: Claude.
- **Sprzęty: płyta — ostrzeżenie przy każdym przednim wzmocnieniu pod nią, także bez kolizji.** Uzupełnia wpis niżej (ten sam
  dzień). Pytanie Claude'a: płyta nad przednim wzmocnieniem, w którym jest już wycięcie z paskiem co najmniej 30 mm (nic nie
  koliduje) — dziś bez uwagi; pokazywać też żółte ostrzeżenie z „Usuń całe przednie wzmocnienie”? Darek: **„Tak, zawsze pod
  płytą”**. Znaczy: każde górne przednie wzmocnienie (leżące, leżące z wycięciem, stojące) w szerokości wycięcia pod płytę daje
  ostrzeżenie „pod płytą jest przednie wzmocnienie (…). Pod płytą przedniego wzmocnienia zwykle się nie daje (i tak w dużej części
  idzie do wycięcia) — usuń je.” z jednym przyciskiem „Usuń całe przednie wzmocnienie” (można odhaczyć ✓). Bez powtórki: gdy dla
  tego wzmocnienia jest już uwaga o nachodzeniu albo uwaga szafki z „Usuń” (pasek za wąski, rozpada się, nie ma gdzie przykręcić).
  Kaseta w makiecie nie jest wtedy pomarańczowa (nic nie przeszkadza). Zlew — bez tej uwagi. Stan: zrobione 2026-12-20, na gałęzi
  `claude/ulepszenia-2026-12-16` po scaleniu #67 — **nie w `main`** (scalenie tylko na osobną prośbę) (`szafki.jsx` `worktopMsgs` —
  blok „każde górne przednie wzmocnienie pod nią”, `zgloszone`; `opisy/sprzety.md`). Testy: `funkcje` (nowe: wycięcie z paskiem
  43, stojące 60, bez powtórki przy pasku 13, zlew bez uwagi), `sprzety` (nowe: po „Wycięcie we wzmocnieniu” i po „Wycięcie 57 mm”
  zostaje ostrzeżenie z jednym przyciskiem). Zapisał: Claude.
- **Sprzęty: płyta grzewcza nad przednim wzmocnieniem — żółte ostrzeżenie, najpierw „Usuń całe przednie wzmocnienie”.** Pytanie
  Claude'a (po poprawce przodu blatu — blat 600 przy D560 wystaje 17 mm, płyta 50 mm od przodu blatu wypada 13 mm za licem i wchodzi
  w przednie wzmocnienie): co robić z płytą nad przednim wzmocnieniem? Darek: **„w miejscu gdzie jest wstawiana płyta indukcyjna po
  prostu trzeba nie dawać wzmocnienia z przodu bo sie zazwyczaj nie mieści i i tak jest w sporej części do wycięcia. także
  automatycznie powinno sie pokazać ostrzeżenie z przyciskiem usuń przednie wzmocnienie”**; dopytany o kolor i kolejność: **„Żółte,
  Usuń pierwsze (Polecane)”**. Znaczy: korpus płyty wchodzi w przednie wzmocnienie (leżące albo stojące) — **ostrzeżenie** (żółte,
  nie błąd) z radą „Pod płytą przedniego wzmocnienia zwykle się nie daje (i tak w dużej części idzie do wycięcia) — usuń je.
  Inaczej: …”; pierwszy przycisk **„Usuń całe przednie wzmocnienie”**, dalej jak dotąd „Wzmocnienie stojące”, „Wycięcie we
  wzmocnieniu” / „Wycięcie N mm od przodu blatu”. Tak samo ostrzeżenie „przy wycięciu zostaje pasek N mm, za wąski” pod płytą —
  rada „usuń je” i „Usuń” pierwsze. Kaseta płyty z przodu (makieta) dalej na pomarańczowo — wzmocnienie dalej w nią wchodzi. **Zlew**
  i **wzmocnienia tylne** — bez zmian (błąd, „Usuń” na końcu); błędy „rozpada się na dwa kawałki” / „nie ma gdzie go przykręcić” —
  bez zmian. Domyślne 50 mm od przodu blatu — bez zmian (przy domyślnej parze wzmocnień ostrzeżenie pojawia się samo). Stan: zrobione
  2026-12-20 (`szafki.jsx` `worktopMsgs` — `podPlyta`, `zglos`, `koliz`; uwagi szafki „z wycięciem … pasek” — `podPlyta`; makieta —
  `zle` także dla `koliz`; `opisy/sprzety.md`). Testy zmienione wg tej decyzji: `funkcje` (płyta 50 / 480 / 80 — `warn`, kolejność
  `usun|stoj|…`, pasek 13 — `wzmblatusun` przed `wzmstoj`; nowy: zlew dalej `error`), `sprzety` (przyciski
  „Usuń / Wzmocnienie stojące / Wycięcie we wzmocnieniu”, „Usuń / Wzmocnienie stojące” przy pasku, „Usuń / Wycięcie 57 mm…” przy
  stojącym), `audyt-wyciecie-wzmocnienie-nawis` (C — ostrzeżenie z radą), `makieta-usun-wzmocnienie-agd` (`exact` — przycisk
  „✓ Oznacz jako przeczytane” ostrzeżenia ma w nazwie cały tekst). Zapisał: Claude (gałąź `claude/ulepszenia-2026-12-16`).
- **Scalenie: testy, potem scal.** Pytanie Claude'a: paczka 48 + ulepszenia (3, 14, 19, 18, 1, 8) + poprawki Kuchni test 1 czekają
  na gałęzi — scalić do `main`? Darek: **„Testy, potem scal (Polecane)”**. Znaczy: pełny przebieg obu wersji (z losowymi edycjami);
  zielone — PR i scalenie do `main` (publikacja na GitHub Pages). Zgoda dotyczy tego jednego scalenia. Stan: zrobione 2026-12-20 —
  pełny przebieg na `c17056f` zielony (artefakt i standalone po 356 suit, 8277 OK, 0 czerwonych), PR #67 scalony. Zapisał: Claude.

### 2026-12-17

- **Zamówienia (18): zmieniona formatka — przytnij starą.** Zastępuje: 2026-12-16, „Ulepszenia z propozycji GPT…” w części
  „zmieniona = nowa sztuka”. Pytanie Claude'a: formatka zmieniła wymiar między zamówieniami — zamawiać nową sztukę czy przyciąć
  starą? Darek: **„Przytnij starą”** (gdy starą da się przyciąć, nie zamawiamy nowej — tylko instrukcja przycięcia; nowa sztuka
  tylko, gdy stara za mała). Znaczy: kolumna „Co zrobić” w „Co się zmieniło” — „przytnij starą” (nowa mieści się w starej, obrót
  tylko bez słojów; przycięte krawędzie okleić wg „Jest”), „dokleić okleinę na starej” (wymiar ten sam, okleiny tylko przybywa),
  „nowa sztuka” (stara za mała, MDF lakierowany — nie przycinamy, okleinę trzeba zdjąć albo słoje zmieniły kierunek). Do druku
  zmian i do pliku Kornera idą tylko nowe i „nowa sztuka”; podsumowanie z podziałem. Stan: zrobione 2026-12-17 (`szafki.jsx`
  `roznicaZamowien` → `podpowiedz` `{tryb, rada}`, `kornerZmian`, `TabelaZmian` `data-tryb`, `DrukZmian`; `opisy/zamowienie.md`).
  Test zmieniony wg tej decyzji: `audyt-zamowienia-zmiany` — D1 dostaje głębokość 600 (bok „nowa sztuka — stara za mała”),
  zmienione D2 sprawdzane na „przytnij starą”, Korner = nowe + „nowa sztuka” (mniej niż nowe + wszystkie zmienione). Zapisał: Claude.
- **Korner: numery formatek i notatki montażowe — tylko w PDF.** Pytanie Claude'a: dopisywać do pliku Kornera numer formatki
  („S3-04”, ulepszenie 19) i notatkę montażową (ulepszenie 14)? Darek: **„Nic — tylko PDF (Polecane)”**. Znaczy: plik Kornera bez
  zmian (bez kolumny numeru i notatek); numery i notatki są w PDF, na liście formatek i na naklejkach. Stan: tak jest w kodzie
  (`KornerPanel` bez zmian); `opisy/formatki.md`, `opisy/zamowienie.md`. Zapisał: Claude.
- **Plan (1): pomiar przed zamówieniem — tylko informuj.** Pytanie Claude'a: czy niezmierzone wymiary pomieszczenia mają blokować
  zamówienie / plik Kornera? Darek: **„Tylko informuj (Polecane)”**. Znaczy: „Zamówienia” i panel Korner pokazują uwagę „Nie
  wszystkie wymiary pomieszczenia są zmierzone — sprawdź je przed cięciem płyt.” (z pokojami), ale niczego nie blokują. Stan: tak jest
  w kodzie (`UwagaPomiaru`, `zamowienie-pomiar-uwaga`, `korner-pomiar-uwaga`); `opisy/plan.md` §9; suita `audyt-plan-pomiar-blokada`.
  Zapisał: Claude.
- **Plan (8): blokada ściany — sama po „zmierzony”.** Pytanie Claude'a: zmierzona ściana ma się blokować sama czy tylko ręcznie (🔒)?
  Darek: **„Sama po „zmierzony” (Polecane)”**. Znaczy: oznaczenie długości ściany jako zmierzonej blokuje ją (🔒); zdjęcie ostatniego
  „zmierzony” odblokowuje; ręczne 🔒 / „Odblokuj wszystko” zostają. Stan: tak jest w kodzie (`ustawPomiar`, `przelaczBlokade`);
  `opisy/plan.md` §9; suita `audyt-plan-pomiar-blokada`. Zapisał: Claude.

### 2026-12-16

- **Ulepszenia z propozycji GPT: 18, 3, 19, 14, 1, 8 — do zrobienia; 17 — nie.** Claude opisał Darkowi siedem z 20 propozycji GPT
  (`PROPOZYCJE_ULEPSZEN_GPT.md`). Darek: „18 do zrobienia fajny pomysł, 3 też fajne, 19 super, 17 raczej niepotrzebne, 14 fajny pomysł,
  1 też fajny pomysł, 8 super, rób wszytskie naraz albo po kolei ale tak czy inaczej do skutku.” Znaczy: robimy — **3** z ostrzeżenia
  do szafki (Plan i Uwagi, poprzednia / następna), **14** notatka montażowa wskazująca element na rysunku, **19** etykiety montażowe ze
  stałym ID formatki, **18** różnice zamówień między rewizjami, **1** tryb pomiaru w Planie, **8** blokada pomierzonych ścian;
  **17** (wymiary kontrolne po złożeniu w PDF) — nie. Sprawy szczegółowe (np. zmieniona formatka: nowa czy przycięta stara; etykiety:
  rozmiar arkusza, ID w pliku Kornera; notatki w Kornerze czy tylko PDF; minimum pomiaru przed zamówieniem; blokada automatyczna czy
  ręczna) — rozsądne domyślne, pytania do Darka na końcu serii. Stan: **3 zrobione 2026-12-16** (`mpPlanKontrole` → `cele`, okno Planu
  „Pokaż” / „◀ ▶” / „Edytuj szafkę”, `openingMsgs` → `cele`, Uwagi „→ szafka” i „◀ ▶”; `opisy/plan.md` §3, `opisy/ciagi.md`; suita
  `audyt-uwaga-do-szafki`); **14 zrobione 2026-12-16** (notatki z numerem na widoku szafki z przodu `cab.notatki`, z formatką,
  w PDF na widokach, liście i przy formatce; notatki na ścianie w Planie `plan.notatki`, w PDF projektu; do Kornera nie idą — potwierdzone
  2026-12-17 „Nic — tylko PDF”; `opisy/korpus.md`, `opisy/plan.md` §2, `opisy/zamowienie.md`; suita `audyt-notatki-rysunek`); **19 zrobione
  2026-12-16** (stały numer szafki `it.nr` + `nrSzafekMax`, numery formatek „S3-04” w kolumnie „Nr”, w PDF i na rysunku w PDF,
  okno „Naklejki” — A4 3 × 8 naklejek 70 × 37 mm, po sztuce, szkic oklejenia, notatka z 14, wspólne płyty ciągu „C1-…”; numer na rysunku
  w PDF w wolnym miejscu, bez nachodzenia na wymiary — `rozmiescNumeryFormatek`, 2026-12-17;
  do Kornera numery nie idą — potwierdzone 2026-12-17 „Nic — tylko PDF”, rozmiar naklejek domyślny; `opisy/formatki.md`; suita `audyt-etykiety-formatek`;
  `testy/dane/start.json` z numerami i oczekiwane z kolumną „Nr” — wpis w `start.oczekiwane.json`); **18 zrobione 2026-12-17**
  (okno „Zamówienia”: „Zapisz jako zamówione” — formatki z blatami i okucia całego projektu z datą w `project.zamowienia`;
  „Co się zmieniło”: nowe / zmienione (było → jest) / niepotrzebne / okucia ±, po stałym numerze szafki; zmieniona = nowa sztuka
  z podpowiedzią „da się przyciąć ze starej” — ZASTĄPIONE 2026-12-17 („Przytnij starą”: zmieniona przycinana ze starej, nowa
  sztuka tylko gdy stara za mała); druk zmian i plik Kornera z „nowe + zmienione” (od 2026-12-17: nowe + „nowa sztuka”);
  `opisy/zamowienie.md`; suita `audyt-zamowienia-zmiany`); **1 i 8 zrobione 2026-12-17** (Plan: panel „Pomiar na budowie”,
  stan wymiaru zmierzony / szacunkowy / brak / zmieniony po pomiarze, kolory na rzucie, „Do zmierzenia” w kolejności ściany → przekątne
  → wysokości → otwory, przekątna „nie zamyka się o N mm” (tolerancja 5 mm); 🔒 — narożnika nie przeciągniesz, wpisana zmiana pyta
  „Zmieniasz zmierzony wymiar — na pewno?”, „Odblokuj wszystko”; uwaga przed zamówieniem w „Zamówienia” i w Korner — tylko informuje;
  zmierzona ściana blokuje się sama — potwierdzone 2026-12-17: „Tylko informuj”, „Sama po „zmierzony””;
  `opisy/plan.md` §9; suita `audyt-plan-pomiar-blokada`). 17 — nie robimy. Zapisał: Claude.
- **Plan: cztery reguły GPT z paczki 48 zostają (DR65-02, -04, -13, -22).** Pytanie Claude'a: GPT dodał je bez decyzji, które zostawić
  (niezaznaczone do usunięcia). Darek zaznaczył **wszystkie**: „DR65-02 opaski nachodzą, DR65-04 opaska poza ścianą, DR65-13 różne
  długości, DR65-22 niski sufit nad drzwiami”. Znaczy: opaski dwóch otworów nachodzą na siebie — żółte ostrzeżenie; opaska wychodzi
  poza lico ściany (narożnik, sufit) — żółte z brakującymi mm; dwa ciągi przy tej samej ścianie z różnymi długościami — pytanie
  o wspólną długość, „Zapisz plan” czeka; obniżenie sufitu wchodzi w otwór drzwi — czerwona kolizja. Stan: zrobione (kod GPT
  `e4e8c8a`, przeniesiony bez zmian na `claude/paczka-48-2026-12-16`); gdzie: `mpPlanIssues`, `mpPlanKontrole`, `opisy/plan.md` §3,
  suity `audyt-dr65-drzwi`, `audyt-dr65-opaska-sciana`, `audyt-dr65-dlugosci-dwa-ciagi`, `audyt-dr65-otwor-niski-sufit`. Zapisał: Claude.
- **Wiercenia, para przegród na styku (WI65-04): bliskie wkręty — jeden.** Doprecyzowuje „WI65-04: gdzie 2 wkręty” (2026-12-15).
  Pytanie Claude'a: przy przegrodzie płytkiej 110 mm przedni i tylny wkręt wypadają 10 mm od siebie (nie w tym samym miejscu) —
  połączyć? Darek: **„Połącz bliskie w 1 (Polecane)”**. Znaczy: osie bliżej siebie niż 20 mm (`PARA_BLISKO`) — jeden wkręt w środku
  między nimi (720 × 110: 2 wkręty, 55 mm od przedniej krawędzi; 300 × 150 z półką: 1 wkręt); dalej od siebie — osobno. Stan:
  zrobione 2026-12-16 (`szafki.jsx`, pętla par przegród w planie wierceń; `opisy/korpus.md`; `funkcje.mjs`). Zapisał: Claude.

### 2026-12-15

- **Pod sprzętem w słupku mniej niż 100 mm — ostrzeżenie i dwie propozycje (6 runda).** Zastępuje: przycisk Claude'a „Bez szuflad pod
  sprzętem” (pod sprzętem drzwi). Pytanie Claude'a: przy przesuwaniu sprzętu w dół pod nim zostaje np. 64 mm — „Bez szuflad” wstawia tam
  drzwi ok. 80 mm; Darek: „Jeśli przesunięte do dołu to drzwi się nie zmieszczą i półki też tam przecież nie będzie”, potem z przyciskami:
  „Jeśli tak zostanie to ostrzeżenie że się nic nie zmieści i propozycja sprzęt na dno lub sprzęt wyżej tak żeby się zmieściła
  1 szuflada”. Znaczy: (1) przy przesuwaniu w dół pytanie „pod sprzętem nic się nie zmieści” z przyciskami **„Sprzęt na dno słupka”**
  (wypełnienie pod sprzętem znika, stos stoi na dnie) i **„Sprzęt wyżej — 1 szuflada”** (pod sprzętem 1 szuflada 100 mm); drzwi pod
  sprzętem już nie wstawiamy; (2) słupek, w którym pod sprzętem zostało mniej niż 100 mm (stary projekt, tryb techniczny) — ostrzeżenie
  w Uwagach z tymi samymi dwoma przyciskami. Odczyt Claude'a przy wdrożeniu: przy 2 szufladach pod sprzętem (sprzęt stoi na nich)
  w pytaniu jest też „Zostaw 2 szuflady” (stan bez zmian); gdy pod cienkim wypełnieniem jest jeszcze coś, „na dno” nazywa się
  „Sprzęt niżej (bez wypełnienia)” i usuwa tylko to wypełnienie; przy wstawieniu sprzętu, gdy pod nim od razu zostaje mniej niż
  100 mm — te same propozycje (i „Przesuń sprzęt wyżej (2 szuflady)”) zamiast „Zostaw drzwi”. Stan: **zrobione 2026-12-15** (`pytanieSzuflad`,
  `makSlupekBezWypelnienia`, `makSlupekJednaSzuflada`, `podSprzetemMalo` w `computeGeoLiczy`, poprawki `sprzetdno` / `sprzet1sz`;
  suity `makieta13`, `slupek-agd-szuflady`, `funkcje`). Zapisał: Claude.
- **Lodówka wolnostojąca w słupku — ostrzeżenie i zabudowa lodówki, domyślnie bez drzwi (6 runda).** Pytanie Claude'a: lodówka
  wolnostojąca (bez frontu meblowego) we wnęce słupka — też ostrzeżenie? Darek: „Ostrzeżenie że nie powinna być w słupku tylko
  w zabudowie do lodówki i wtedy są opcje że z drzwiami lub bez drzwi ale domyślnie bez drzwi”. Znaczy: ostrzeżenie „Lodówka w słupku”
  także dla lodówki bez frontu, z przyciskiem „Zamień na zabudowę lodówki”; zabudowa po zamianie **bez drzwi** (front „bez frontu
  (wolnostojąca)”), wnęka pod lodówkę wolnostojącą z jej luzami (szer. lodówka + 2 × luz z boku, wys. lodówka + luz nad nią); w karcie
  lodówki dalej do wyboru front ślizgowo / na stałe / bez frontu. Zabudowa z palety (lodówka „Do zabudowy”) — dalej z frontem, bo to
  lodówka do zabudowy. Przy lodówce 600 × 1850 i płycie 18: zabudowa 736 × 1968; w karcie zabudowy „Front lodówki” ślizgowo / na stałe
  — zabudowa wraca do wnęki lodówki do zabudowy (600 × 1799), „bez frontu” — znowu 736 × 1968; rodzaj „do zabudowy” w karcie
  wolnostojącej lodówki ze słupka — też bez drzwi. Stan: **zrobione 2026-12-15** (`lodowkaWSlupku`, `zabLodUstaw`, `zabLodRozmiar`;
  suity `zabudowa-lodowki`, `funkcje`). Zapisał: Claude.
- **Niska szuflada pod piekarnikiem — potwierdzone (6 runda).** Pytanie Claude'a: 1 niska szuflada pod piekarnikiem (114 mm światła,
  front 136, V-BOX 80); 1 szuflada pod sprzętem od 100 mm, 2 — od 440 — zostawić? Darek: „Tak, zostaw (Polecane)”. Znaczy: odczyt
  Claude'a z wpisu „Słupek z dwoma sprzętami” niżej potwierdzony (`MAK_SZUFL_NISKA` 100). Stan: **zrobione**. Zapisał: Claude.
- **WI65-04: przegroda niska i płytka naraz (240 × 140) — 1 wkręt (6 runda).** Doprecyzowuje wpis „WI65-04: gdzie 2 wkręty” niżej.
  Pytanie Claude'a: 1 wkręt (z zasady „×2 → po 1”) czy 2? Darek: „1 wkręt”. Znaczy: w przegrodzie jednocześnie niskiej i płytkiej
  (na `main` 4 wkręty w jednym punkcie) — 1 wkręt. Stan: **zrobione 2026-12-16 — Claude** na `claude/paczka-48-2026-12-16`
  (WI65-04, suita `audyt-wiercen-wkrety-dwie-plyty`, `funkcje`). Zapisał: Claude.
- **Spis „obszar → zasady → testy” w `KONTROLA.md`.** Pytanie Claude'a (spis z przeglądu GPT): dopisać do `KONTROLA.md` dla każdego
  obszaru, które decyzje z tego pliku go dotyczą i które suity uruchomić? Darek: „Tak, dopisz (Polecane)”. Znaczy: `KONTROLA.md` §6 —
  tabela obszar → opis → decyzje → suity i audyty. Po zmianie w obszarze agent puszcza suity z jego wiersza na obu buildach; nowa
  suita albo nowa decyzja — dopisuje ją w wierszu obszaru w tej samej zmianie. Stan: **zrobione 2026-12-15**. Zapisał: Claude.
- **Wiercenia, para przegród na styku (WI65-04): gdzie 2 wkręty.** Doprecyzowuje wpis niżej („2 wkręty zamiast 4”). Pytanie
  Claude'a z przyciskami: po przekątnej / niska — na jednej wysokości, płytka — w połowie głębokości / rysunek od GPT. Darek: „Tak jak
  było wtedy na rysunkach gdzie były wkręty X2  Tomasz po prostu po 1” („Tomasz” — najpewniej dyktowanie „to masz”). Znaczy: miejsca
  wkrętów jak w obecnej wersji (`main`, rysunek `wkrety-przegrod.png`, kolumny „DZIŚ”), ale tam, gdzie rysunek pokazywał „×2” (dwa
  wkręty w jednym otworze), jest **jeden** wkręt. Niska z półką (300 × 560) — 2 wkręty na wysokości półki, z przodu i z tyłu (50 mm
  od krawędzi). Płytka (720 × 100) — 2 wkręty, 100 mm od dołu i od góry, w jednej osi głębokości. Bez rozstawu zastępczego GPT.
  Przegroda niska i płytka naraz (240 × 140; na `main` 4 wkręty w jednym punkcie) — tego przypadku nie było na rysunku; z tej zasady
  wychodzi 1 wkręt, a Darek pisał o 2 — **pytanie do Darka** (odpowiedź 6 runda: 1 wkręt, wpis wyżej). Kolejność montażu (do sprawdzenia przy wdrożeniu): wkręt na wysokości
  półki wkręca się przed jej włożeniem. Stan: **zrobione 2026-12-16 — Claude** na `claude/paczka-48-2026-12-16` (WI65-04,
  `opisy/korpus.md` „Dwie przegrody na styku”, suita `audyt-wiercen-wkrety-dwie-plyty`): wkręty o tej samej osi na płycie — jeden,
  dopisek „jeden wkręt zamiast N” i „wkręcić przed włożeniem półki”. Poprawka odczytu: przy niskiej z półką wkręty stoją
  70 mm od krawędzi (`PARA_PRZY_POLCE`, jak na `main` — „tak jak było”), a nie 50 mm, jak omyłkowo zapisał wyżej Claude.
  Zapisał: Claude.
- **Zabudowa lodówki: wnęka z karty lodówki, dół drzwi 10 mm, wzmocnienie 100 mm (4 runda pytań).** Zastępuje: 2026-12-15 „Lodówka:
  nigdy w słupku…” w zakresie „nad lodówką pusto 30–100 mm”. Pytania Claude'a z przyciskami (schemat A/B `zabudowa-lodowki.png`):
  1. wysokość wnętrza zabudowy: A — lodówka + 60 mm (30–100), B — wnęka z karty lodówki? Darek: „B: wnęka z karty lodówki”. Znaczy:
     wnętrze zabudowy = wnęka z karty lodówki (dziś 1772–1790 mm przy lodówce 1772 — `SPRZETY.lodowka`, kontrola `lodowkaWneki`),
     lodówka przykręcona do boków, fronty pasują do jej drzwi. Wentylacja — kratka albo szczelina według instrukcji modelu, bez 60 mm
     pustego miejsca w środku.
  2. ile nad podłogą kończy się dół drzwi (zabudowa bez cokołu)? Darek: „10 mm (Polecane)”.
  3. wysokość pionowego wzmocnienia z tyłu na dole? Darek: „100 mm (Polecane)” (zostawia miejsce na agregat i przepływ powietrza).
  Stan: **zrobione 2026-12-15** — wzór „Zabudowa lodówki” (`zabudowa-lodowki`, `zabLodUstaw`, `ZAB_LOD`): 600 × 1799 (wnęka 1781 —
  środek 1772–1790 — + wieniec), bez dna, pleców, cokołu i nóżek, wzmocnienie 564 × 100 z tyłu na dole, front 10 mm nad podłogą
  (luz u dołu 10 mm bez ostrzeżenia tylko w zabudowie); w ciągu stoi na podłodze (cokół ciągu z przerwą, bez uwag o wysokości ciągu),
  głębokość ciągu jak słupek (na końcu przy ścianie + szpara); w palecie lodówka „Do zabudowy” stawia zabudowę, lodówka z frontem
  w słupku — ostrzeżenie z „Zamień na zabudowę lodówki”. `opisy/sprzety.md`, suita `zabudowa-lodowki`. Zapisał: Claude.
- **Słupek z dwoma sprzętami: domyślnie górny sprzęt od blatu, pod dolnym 1 szuflada.** Zastępuje: 2026-12-15 (3 runda, pkt 2)
  „domyślna wysokość dwóch sprzętów bez zmian (dolny na 700)”. Pytanie Claude'a z przyciskami: jak dziś (piekarnik na 700, mikrofala
  ok. 1310, pod nimi 2 szuflady) / dolny od blatu (mikrofala ok. 1470, ostrzeżenie „Mikrofala wysoko”) / C — mikrofala od blatu,
  piekarnik pod nią ok. 250 mm od podłogi, na 2 szuflady miejsca nie ma, pod piekarnikiem drzwi. Darek: „c z 1 szuflada”. Znaczy:
  przy dwóch sprzętach górny (mikrofala) zaczyna się na wysokości blatu, dolny (piekarnik) tuż pod nim; pod piekarnikiem **1 szuflada**
  zamiast drzwi. W słupku z testu startowego (nóżki 100, dno 18) zostaje pod piekarnikiem ok. 114 mm światła — szuflada niska
  (V-BOX z bokiem 80 mm). Odczyt Claude'a do potwierdzenia przez Darka: w tym miejscu nie obowiązuje 220 mm na szufladę
  z makiety (2026-11-15). Dokładne liczby Claude pokaże po wdrożeniu. Stan: **zrobione 2026-12-15** — słupek 2000 na nóżkach 100
  w ciągu z blatem 858: pod piekarnikiem 114 mm światła, 1 szuflada z frontem 136 (V-BOX 80 mm, NL 550; bez błędu też w DXS-3D,
  TANDEM i TANDEMBOX), piekarnik 250–840, mikrofala od 858, nad stosem drzwi 855 i 1 półka (przesunięta poza zawiasy). 1 szuflada pod
  sprzętem od 100 mm światła (`MAK_SZUFL_NISKA`), 2 — od 2 × 220. Bez blatu w ciągu — jak było (dolny na 700). `opisy/makieta.md`,
  suity `slupek-agd-szuflady`, `makieta13`. Zapisał: Claude.
- **Słupek ze sprzętem i zabudowa lodówki — doprecyzowanie (3 runda pytań).** Pytania Claude'a z przyciskami:
  1. zasada „2 szuflady pod sprzętem, 1 półka z 1 drzwiami nad” — w każdym słupku ze sprzętem? Darek: „Każdy słupek ze sprzętem
     (Polecane)”. Znaczy: także sam piekarnik, ekspres, ekspres z mikrofalą.
  2. gdy pod sprzętem nie mieszczą się 2 szuflady (po ≥ 220 mm)? Darek: „jeśli przeciągamy klocki i się nie mieści to od razu
     pytanie czy 1 szuflada większa czy przesunięcie sprzętu domyslnie górny sprzęt zaczyna się na wysokości blatu oczywiście
     z możliwością zmiany. jeśli były już szuflady a wrzucamy sprzęt to kwestia przesunięcia po prostu wyżej. ale raczej szuflady
     powinny się zmieścić przy standardowych wymiarach”. Znaczy: przy przeciąganiu w Makiecie, gdy 2 szuflady się nie mieszczą —
     od razu pytanie z przyciskami: 1 większa szuflada albo przesunięcie sprzętu (wyżej); sprzęt wrzucony nad istniejące szuflady —
     po prostu staje wyżej, bez pytania; wysokość sprzętu zawsze do zmiany. „Górny sprzęt zaczyna się na wysokości blatu” —
     przy jednym sprzęcie tak jest dziś (dół na wysokości blatu); przy dwóch dziś dolny stoi na 700 (mikrofala nad nim do 1300,
     ostrzeżenie „Mikrofala wysoko”) — który odczyt, **pytanie do Darka**.
  3. co pod drzwiami zabudowy lodówki, przy podłodze? Darek: „Bez cokołu, drzwi nisko”. Znaczy: w zabudowie lodówki nie ma cokołu;
     drzwi schodzą prawie do podłogi.
  4. projekty z lodówką w słupku? Darek: „Ostrzeżenie + przycisk (Polecane)”. Znaczy: Uwagi — ostrzeżenie „lodówka w słupku”
     z przyciskiem „zamień na zabudowę lodówki”; paleta przestaje wstawiać lodówkę do słupka.

  Stan: pkt 1, 2 — **zrobione 2026-12-15** (`makSlupekUkladAgd`, `makSlupekWneka` — szuflady nie maleją poniżej 220 na szufladę,
  pytanie `pytanieSzuflad` w palecie Makiety; opis `opisy/makieta.md` „Układ słupka ze sprzętem”; suita `slupek-agd-szuflady`,
  test startowy). Dodane od Claude'a (bez decyzji Darka, do potwierdzenia): gdy nie mieści się nawet 1 szuflada — przycisk „Bez szuflad
  pod sprzętem” (drzwi pod sprzętem, jak dawniej); domyślna wysokość dwóch sprzętów bez zmian (dolny na 700) — pytanie do Darka
  (→ rozstrzygnięte 2026-12-15, 4 runda, wpis wyżej: górny sprzęt od blatu, pod dolnym 1 szuflada).
  Pkt 3, 4 — **do zrobienia — Claude** (zabudowa lodówki — nowy szablon; szczegóły — 4 runda, wpis wyżej). Zapisał: Claude.
- **Wiercenia, para przegród na styku (WI65-04): przy niskiej i płytkiej przegrodzie 2 wkręty zamiast 4.** Claude pokazał przykłady
  (rysunek `wkrety-przegrod.png`): na `main` szafka 300 × 560 z półką — 2 wkręty zamiast 4 (dwa wypadają w tym samym miejscu),
  głębokość 100 — przedni i tylny w jednym otworze, 240 × 140 — wszystkie 4 w jednym punkcie; poprawka GPT (`d23157f`) — 4 osobne
  wkręty z „rozstawem zastępczym” przy rogach. Darek: „przy niskiej i przy płytkiej lepiej dać 2 wkręty zamiast 4”. Znaczy: gdy osie
  4 wkrętów się pokrywają (przegroda niska albo płytka), para dostaje **2 osobne wkręty**, nie 4 ściśnięte przy rogach i nie dwa
  w jednym otworze. Rozstaw zastępczy GPT (4 wkręty) — **nie**. Gdzie dokładnie 2 wkręty (niska: na jednej wysokości z przodu
  i z tyłu; płytka: w połowie głębokości u dołu i u góry; niska i płytka naraz) — pytanie do Darka (→ odpowiedź 2026-12-15, wpis
  wyżej: jak na rysunku, po 1 wkręcie tam, gdzie było „×2”). Stan: **zrobione 2026-12-16 — Claude** na
  `claude/paczka-48-2026-12-16` (wpis wyżej). Zapisał: Claude.
- **Słupek: ostrzeżenie przy 3 i więcej sprzętach.** Uzupełnia wpis niżej („najwyżej 2 sprzęty”). Pytanie Claude'a: dodać
  ostrzeżenie w Uwagach, gdy w jednym słupku są 3+ sprzęty? Darek: „Tak, ostrzeżenie (Polecane)”. Znaczy: Uwagi szafki — ostrzeżenie
  (nie błąd), słupek z 3 i więcej sprzętami jest niewygodny w użyciu; zamówienia nie blokuje. Stan: **zrobione 2026-12-15**
  (`computeGeoLiczy`, blok za „Sprzety w zabudowie”; `opisy/sprzety.md` „Kontrole”; test `funkcje`). Zapisał: Claude.
- **Lodówka: nigdy w słupku — tylko w zabudowie lodówki.** (ZASTĄPIONE 2026-12-15 w zakresie „nad lodówką pusto 30–100 mm” —
  wnęka z karty lodówki, wpis wyżej.) Przy rysunku słupków z testu startowego Darek: „lodówka nie powinna być
  nigdy w słupku tylko ewentualnie w zabudowie gdzie ma tylko boki i górę i wzmocnienie z tyłu na dole w pionie żeby utrzymać
  szerokość rozstawu płyt i 1 lub 2 drzwi, może powinien powstać nowy szablon zabudowa lodówki? przestrzeń nad lodówką nie może być
  nisko zabudowana bo lodówka musi mieć wentylacje czyli te 6cm to jest dobry wymiar pusty nad lodówką może być powiedzmy 3-10cm.”
  Znaczy: lodówka do zabudowy stoi w osobnej **zabudowie**: 2 boki + góra + pionowe wzmocnienie z tyłu na dole (trzyma rozstaw
  boków), bez półek i poziomów pod / nad lodówką w środku, 1 albo 2 drzwi (front na lodówce — mocowanie jak w `opisy/sprzety.md`).
  Nad lodówką pusto **30–100 mm** (60 mm — dobry, domyślny) na wentylację — nie zabudowywać nisko. Propozycja: nowy szablon
  „Zabudowa lodówki” w palecie Makiety. Dziś lodówka do zabudowy wchodzi do słupka (`MAK_LOD_RODZ` „do zabudowy (słupek)”,
  `MAK_LOD_ZAB`) — to do zmiany. Szczegóły (dno / cokół, wieniec górny, co ze słupkiem z lodówką w starych projektach) — pytanie
  do Darka. Stan: **zrobione 2026-12-15** (szczegóły w wpisie „Zabudowa lodówki … 4 runda” wyżej; test startowy: „Słupek lodówka”
  → „Zabudowa lodówki”, wpis w `BLEDY.md` „Naprawione”). Zapisał: Claude.
- **Słupek z piekarnikiem i mikrofalą: pod sprzętami 2 szuflady, nad nimi 1 półka i 1 drzwi.** Przy rysunku słupków z testu
  startowego (wzór „Słupek” + sprzęty z palety: zostaje 6 półek na resztę wysokości, światła po 40 mm) Darek: „pod mikrofala
  i piekarnikiem raczej 2 szuflady a nad 1 półka z 1 drzwiami.” Znaczy: słupek z piekarnikiem i mikrofalą (sprzęty w środku
  wysokości) — poziom pod sprzętami: 2 szuflady; poziom nad sprzętami: 1 półka i 1 drzwi; nie 6 półek z wzoru. Czy tak samo przy
  słupku z innym sprzętem (ekspres, sam piekarnik) i co, gdy pod sprzętem za mało miejsca na 2 szuflady — pytanie do Darka.
  Stan: **zrobione 2026-12-15** (`makSlupekUkladAgd`; „dopasuj półki” pomija wnękę sprzętu — `fitShelvesAll`; `BLEDY.md`
  „Naprawione”). Zapisał: Claude.
- **Makieta, szuflady w świetle (MK65-08, poprawka GPT): szuflada 220 mm nie mieści się w świetle dolnej szafki.** Pytanie
  Claude'a: dolna 720 z 2 półkami (światła ok. 216 mm) — „1 szuflada” daje „Za mało miejsca”; opcje: 220 wszędzie / w dolnej
  170 / 200 mm jak w „Szuflada + drzwi” / proponować usunięcie półki. Darek: „b i c z pytaniem”. Znaczy: program nie odmawia,
  tylko pyta (przyciski): niższa szuflada 170 / 200 mm (jak w „Szuflada + drzwi”) albo usunięcie półki, żeby weszła szuflada 220.
  Stan: **zrobione 2026-12-16 — Claude** na `claude/paczka-48-2026-12-16` (zamiast GPT): przyciski „Niższa szuflada — na całe
  światło” i „Usuń półkę nad / pod światłem — szuflada 220” (`makSzufladyWSwietle`, `pytanieSwiatla`; testy
  `audyt-makieta-szuflady-w-swietle`, `makieta-szuflady-paleta`). Zapisał: Claude.
- **Makieta, szuflady w świetle (MK65-08): nad modułem szuflad zostaje ≥ 60 mm.** Pytanie Claude'a: program sam dokłada półkę
  (światło 300 → szuflada 220 + przegródka 62). Darek: „raczej ostrzeżenie o zwiększeniu szuflad lub dołożeniu półki na przyciskach
  i jak dołożenie półki to pytanie czy drzwi czy klapa i jak drzwi to czy 1 czy 2”. Znaczy: **bez** automatycznej półki; ostrzeżenie
  z dwoma przyciskami — „zwiększ szuflady” (szuflady na całe światło) albo „dołóż półkę”; przy „dołóż półkę” pytanie o front nad nią:
  drzwi czy klapa, a przy drzwiach — 1 czy 2 skrzydła. Stan: **zrobione 2026-12-16 — Claude** na `claude/paczka-48-2026-12-16`:
  „Zwiększ szuflady — na całe światło” / „Dołóż półkę nad szufladami” → „Drzwi” (→ „1 skrzydło” / „2 skrzydła”), „Klapa ↑”,
  „Klapa ↓” (kierunek klapy jako dwa przyciski — bez osobnego pytania). Zapisał: Claude.
- **Słupek: najwyżej 2 sprzęty w jednym słupku (uwaga Darka).** Przy pytaniu o słupki ze sprzętem w teście startowym Darek: „w jednym
  słupku wstawiłeś 4 sprzęty agd? to troche sporo raczej nie powinno być więcej niż 2 bo to będzie niewygodne.” Znaczy: w jednym
  słupku najwyżej 2 sprzęty (wygoda). Test startowy jest zgodny — ma 3 słupki: piekarnik + mikrofala (2), sam ekspres, sama lodówka
  (pytanie Claude'a było źle sformułowane; wyjaśnione Darkowi 2026-12-15). Stan: **uwaga** — aplikacja nie ostrzega przy 3+
  sprzętach w słupku; czy dodać ostrzeżenie — pytanie do Darka. Zapisał: Claude. → Rozstrzygnięte 2026-12-15: ostrzeżenie (wpis wyżej).
- **Test startowy: mały fikcyjny projekt.** Propozycja Darka: „jeden mały, stały i całkowicie fikcyjny plik projektu jako szybki
  test startowy” (pomieszczenia, ściany, ciągi, Plan z drzwiami i obniżeniem sufitu, szafki z nóżkami i bez, z cokołem i bez, dwa
  słupki — piekarnik i mikrofala, ekspres — zmywarka do zabudowy, lodówka). Do pytań Claude'a Darek potwierdził: „1) lodówka do
  zabudowy z frontem na prowadnicy, 2) jeden narożnik L, 3) oczekiwane wyniki zapisujemy osobno, a każdą ich zmianę uzasadniamy
  wpisem w DECYZJE.md lub BLEDY.md w tej samej zmianie”. Znaczy: lodówka z mocowaniem frontu „ślizgowo” (domyślne,
  `opisy/sprzety.md`); jeden narożnik L w ciągu dolnym z ustawieniami domyślnymi; oczekiwane liczby w osobnym pliku
  (`testy/dane/start.oczekiwane.json`). Zmiana oczekiwanej liczby bez wpisu tutaj albo w `BLEDY.md` jest niedozwolona. Projekt
  fikcyjny, bez nazw i wymiarów z prawdziwego projektu Darka. Audyt każdego wysłanego projektu (2026-10-04) zostaje. Stan: **zbudowany
  2026-12-15** (zielone światło Darka) — `testy/start.mjs`, `testy/dane/`, opis i pomiar w `testy/plan-testu-startowego.md`.
  Zapisał: Claude.
- **Testy: pełny przebieg w dwóch sesjach naraz.** Próba (zgoda na jedną dodatkową sesję) potwierdziła, że konto pozwala na dwie
  sesje Claude Code w chmurze jednocześnie (druga: 4 rdzenie, 16 GB, bez przekroczenia planu). Darek: „przy następnym pełnym teście
  uruchom artefakt i standalone równolegle, po jednej wersji na sesję. Zachowaj ten sam commit w obu sesjach, pełny zakres i pięć
  pakietów naraz na sesję. Porównaj z przebiegiem sekwencyjnym … Jeśli zysk będzie wyraźny, oceń podział na trzy sesje … Trzeciej nie
  uruchamiaj bez osobnej zgody … bez dodatkowych opłat”. Znaczy: następny pełny przebieg — ta sesja robi artefakt, jedna dodatkowa
  sesja standalone (`STD=1`), ten sam SHA, `pelny.sh` bez zmian (`PW_RAZEM` 5, losowe w środku); porównanie z ostatnim przebiegiem
  sekwencyjnym (czas od startu do końca z powtórkami, wyniki, zużycie limitu, jeśli da się odczytać). Trzecia sesja — tylko ocena,
  uruchomienie po osobnej zgodzie. Stan: **zrobione 2026-12-15** — na `898519c` artefakt tu 1586 s, standalone w drugiej sesji
  1355 s (po 301 suit, 7700 OK, 0 czerwonych; druga sesja w planie, bez przekroczenia), czyli ok. 26,5 min do końca; po kolei na
  jednej maszynie (`464897d`, 302 suity) 1601 + 1512 s = ok. 52 min (z losowymi ok. 58 min) — dwie sesje o ok. 25 min (ok. 49 %)
  szybciej. Trzecia sesja (artefakt na dwie połowy): najwolniejsza zostaje sesja standalone (ok. 1355 s), więc zysk tylko ok. 4 min
  (ok. 15 %) przy dodatkowym przygotowaniu sesji — Claude nie poleca; nie uruchomiona. Procedura w `AI_NOTES.md` („Pełny przebieg
  w dwóch sesjach”). Zapisał: Claude.

### 2026-12-14

- **Makieta szczegółowa — klocek szuflad we wskazanym świetle.** Użytkownik: „mamy na przykład trzy półki i na przykład od dna do pierwszej półki chcemy sobie wrzucić szuflady” oraz „to jest rzecz do zrobienia, do poprawy … i to trzeba wytestować”.
  **Znaczy:** zwykle miejsce na dole, ale decyduje wskazanie; klocki 1–4 pokazują wolne światło, nie zastępują całej kolumny. Zachować pozostałe półki, podziały i wyposażenie. Jeśli wybrane miejsce jest zajęte albo za małe, podać powód bez zmiany innych miejsc. Akcja karty bez wskazania konkretnego światła zachowuje dotychczasowe znaczenie.
  **Stan:** w kandydacie roboczym, celowane próby obu buildów zielone, pełny odbiór i przegląd Claude’a przed wdrożeniem. **Gdzie:** `makSzufladyWSwietle`, `audyt-makieta-szuflady-w-swietle`, `makiety/ZALOZENIA.md`. **Zapisał:** GPT (audyt grudniowy, osobna gałąź).
  **Uwaga Claude'a (przegląd paczki 48, 2026-12-16):** słowa użytkownika to tylko dwa cytaty wyżej; reszta „Znaczy” to odczyt GPT. Zdanie „jeśli … za małe, podać powód bez zmiany” i automatyczna półka nad modułem są **zastąpione** decyzjami MK65-08 niżej (2026-12-14 „b i c z pytaniem”, 2026-12-15 „raczej ostrzeżenie … na przyciskach”). Stan: **zrobione 2026-12-16 — Claude** na `claude/paczka-48-2026-12-16` (`makSzufladyWSwietle`, `pytanieSwiatla`).

- **Plan: tabela drzwi GPT zostaje, próg 40 mm.** Na pytanie o otwór „80” (880 / 895 w tabeli, 900–920 w sklepach i u Erkado):
  „Mamy tabelę od GPT i możliwość wpisania własnych wartości. Nie wybieramy firmy drzwi tylko sam typ jak coś jest możliwość poprawy”;
  próg ostrzeżenia — „40 mm (Polecane)”. Znaczy: liczby `MP_PLAN_TYPY_DRZWI` bez zmian, wybór tylko typu i rozmiaru (bez marki),
  własny pomiar ma pierwszeństwo; ostrzeżenie przy różnicy ponad 40 mm (`mpPlanDrzwiOdchylenie`) — potwierdzone. Stan: zrobione
  (`opisy/plan.md`). Zapisał: Claude.
- **Lista kontrolna testów i audytów — `KONTROLA.md`.** „Może warto gdzieś zamieścić informację, jakie testy trzeba robić za każdym
  razem i co sprawdzać, że jak on będzie też szukał błędów i robił poprawki, żeby od razu później też puszczał sobie jakieś testy
  kontrolne czy audyty … i żeby też od razu je poprawiał”. Znaczy: przed oddaniem zmian każdy agent przechodzi `KONTROLA.md`
  (buildy, suity obszaru na obu buildach, audyty, pełny przebieg przed oddaniem, dokumentacja), poprawia do zielonego; błędy z przeglądów
  dopisuje do tabeli w `KONTROLA.md`. Reguła w `AGENTS.md`. Stan: zrobione. Zapisał: Claude.
- **Plan: wariant bez opasek i otwór w murze.** „Otwór musi być zaznaczony” i „nie trzeba tego dokładać”, jeśli kontrolujemy większy otwór w murze.
  Nie tworzyć osobnego pola „Światło przejścia”. Zachować wymiar otworu na liście i kontrolę zasłonięcia niezależnie od kierunku skrzydła.
  Przełącznik opasek wyłącza wyłącznie ich obrys i kolizje; nie wyłącza kontroli otworu ani ruchu skrzydła. Przy konflikcie wielkości
  skrzydła, otworu lub obrysu pokazać ostrzeżenie w formularzu. Stan: przejrzane przez Claude'a 2026-12-14, na gałęzi
  `claude/nastepne-kroki-lista-xmpjrf` (do `main` na prośbę użytkownika). Zapisał: GPT (`gpt/drzwi-wymiary-2026-12-14`).

- **Plan: drzwi, oddzielne wymiary startowe dla przylgowych i bezprzylgowych.** „Nie można mieszać drzwi przylgowych z bezprzylgowymi”; „Tak, wprowadzamy to do programu”.
  Rozmiary 60/70/80/90/100 i typ, bez listy marek. Dla „60”, skrzydło/otwór/obrys z opaskami: przylgowe 645/680/750 mm, bezprzylgowe 635/695/755 mm; dalej +100 mm na rozmiar. Ręczne wymiary mają pierwszeństwo.
  „Powinno być ostrzeżenie”, „Popraw wymiar” lub zmień rozmiar: dla skrzydła 850 mm przy „70” podpowiedz „80”, ale nie zmieniaj wpisanych 850 mm. Wysokości bez nowego presetu.
  Zastępuje: 2026-12-13, Plan: drzwi standardowe (reguła szerokości). Stan: przejrzane przez Claude'a 2026-12-14 (tabele w `opisy/plan.md`; tabela i próg 40 mm potwierdzone przez użytkownika), na gałęzi
  `claude/nastepne-kroki-lista-xmpjrf`. Gdzie: `mpPlanDrzwiStandard`, `mpPlanDrzwiOdchylenie`, `testy/plan-drzwi-opaska.mjs`, `opisy/plan.md`. Zapisał: GPT (`gpt/drzwi-wymiary-2026-12-14`).

### 2026-12-13

- **Rejestr decyzji — ten plik.** „Może jakiś nowy plik z moimi decyzjami? … żeby GPT też wiedział … on też będzie dopisywał”.
  Znaczy: zasady wyżej; reguła w `AGENTS.md`. Stan: zrobione. Zapisał: Claude.
- **Plan: pokój prostokątny — pytanie o ścianę naprzeciwko.** „Jeśli kwadrat czy prostokąt to przy zmianie wymiaru ściany powinno
  być zapytanie czy ściana na przeciwko ma taki sam wymiar”. Znaczy: zamknięty obrys z 4 narożnikami i kątami prostymi; długość
  wpisana w planie i długość z rysunku czekają na pytanie; „Tak” — ściana obok przesuwa się równolegle, kąty proste zostają,
  naprzeciwko ta sama długość; „Nie” — tylko koniec tej ściany; zapis planu zablokowany do odpowiedzi. Stan: zrobione
  (`mpPlanProstokat`, `mpPlanDlugoscNa(…, rownolegle)`, `opisy/plan.md`, `plan-polaczenie-rysunek`). Zapisał: Claude.
- **Plan: drzwi standardowe.** (ZASTĄPIONE 2026-12-14 w zakresie szerokości.) „trzeba patrzeć na standardy drzwi … raczej będą do 60 70 80 90 100 i wtedy kwestia ile ma ościeżnica
  i … opaskę i samo skrzydło … chyba to jest standard plus 25mm ale to musisz poszukać”; na pytanie o szerokość skrzydła: „Narazie 1
  ale też 3”. Znaczy: teraz skrzydło = nominał × 10 + 44 mm („80” → 844, wg sklepów i producentów), do ręcznej zmiany; podpowiedź
  typowego otworu w murze (nominał + 100–120 × 2060–2080); GPT ma wyszukać i podać dane drzwi (prośba w `WYMIANA_GPT_CLAUDE.md`).
  Stan: zrobione (`MP_PLAN_DRZWI`, `plan-drzwi-opaska`); **czeka na GPT** — potwierdzenie liczb, skąd „+25”. Zapisał: Claude.
- **Plan: opaska drzwi.** Odpowiedź „60 mm (Polecane)”. Znaczy: opaska domyślnie 60 mm przy każdym otworze drzwiowym, zmiana przy
  otworze (0 — bez opaski, do 200); szafka na opasce — czerwone „odsuń o N mm” (z boku) albo „podnieś o N mm” (dół szafki nad
  otworem). Stan: zrobione (`MP_PLAN_OPASKA`, `mpPlanKontrole`, `plan-drzwi-opaska`). Zapisał: Claude.
- **Plan: przejście przed drzwiami.** Odpowiedź „Szerokość skrzydła (Polecane)”. Znaczy: pas przejścia w głąb pokoju = szerokość
  skrzydła, bez danych skrzydła — szerokość otworu; szafka w pasie — żółta uwaga. Stan: zrobione (`plan-drzwi-skrzydlo`). Zapisał: Claude.
- **Plan: dane drzwi w otworze.** „1 i 2 pełna kontrola tak jak z kontrolą otwarcia”, potem „Dane drzwi w planie”. Znaczy: przy
  otworze drzwiowym zawiasy z lewej / z prawej (patrząc z pokoju), do pokoju / na zewnątrz, szerokość skrzydła; kolizja skrzydła
  (czerwone, kąt pierwszego styku), mebel z sąsiedniej ściany w otworze, przejście. Stan: zrobione (`mpPlanSkrzydlo`,
  `plan-drzwi-skrzydlo`, `plan-drzwi-sasiednia`). Zapisał: Claude.
- **Plan ↔ rysunek w obie strony (AP-13).** „Jeśli powstał najpierw rysunek później plan to plan wczytuje z rysunku a jak najpierw
  plan to rysunek powinien czytać z planu”; „Opcja 1 ale … wymiary i przesunięcia mebli czy ścian itd powinny jedne wpływać na drugie
  … w drugą stronę to też musi działać to musi być ze sobą połączone”. Znaczy: odsunięcia ciągów jedne (program); długość ściany
  zmieniona na rysunku po zapisie planu przechodzi do planu sama (`plan.sync`); stary zapis różny od rysunku — pytanie „Co powstało
  pierwsze — rysunek czy plan?” (`plan.pierwszy`). Stan: zrobione (`mpPlanPoczatek`, `plan-polaczenie-rysunek`). Zapisał: Claude.
- **Plan: otwór a jego punkt (AP-12).** „Pytać”. Znaczy: przesunięty / usunięty punkt (gniazdko itp.) z otworem w plecach — pytanie
  przenieś / zostaw (już wycięty) / usuń; w PDF dopisek „punkt przesunięty / usunięty”. Stan: zrobione (`plan-otwor-punkt`). Zapisał: Claude.
- **Plan: gniazdko pod szafką.** „Uwaga o dostępie”. Znaczy: za cokołem — żółte „dostęp po zdjęciu cokołu”; czerwone tylko przy
  nóżce / cokole w punkcie. Stan: zrobione (`mpPlanPodstawa`, `plan-gniazdko-cokol`). Zapisał: Claude.
- **Cokół lokalny przy zmywarce / lodówce (#56 cz. 2 od GPT).** „Domyślnie cały ciąg (Polecane)”. Znaczy: zakres cokołu domyślnie
  „Cały ciąg”; „Tylko ta szafka” — wybór; szafka z cokołem lokalnym otwiera się na „Tylko ta szafka”; plan zna `plinth.local`.
  Stan: zrobione (`opisy/cokol.md`, `makieta-cokol-lokalny`, `plan-cokol-lokalny`). Zapisał: Claude.
- **Półki — cofnięcie 3 mm za frontem (#60 od GPT).** „Przyjąć (z poprawką)”. Znaczy: nowa szafka ma półki auto cofnięte 3 mm;
  poprawka pętli wierceń (bez półek — bez zmian). Stan: zrobione (`opisy/poziomy.md`, `polki-domyslne-cofniecie`, `wierc`). Zapisał: Claude.

### 2026-12-08 (zapisane przez GPT)

- Plan pomieszczenia i Makieta — przełączanie ścian, rodzaj zabudowy w karcie „Szafka”, wymiary ścian z projektu, jeden sufit bazowy
  i obniżenia, rysowanie obrysu etapami, magnes 90°, obrót rzutu, kolory: **pełna lista w `DECYZJE_UZYTKOWNIKA_PLAN_GPT.md`**
  (plik GPT; nowe wpisy już tutaj). Stan: zrobione (scalone do `main` 9.12).

### 2026-12-07

- **Plan ↔ program: sufit, długość ściany, odsunięcie.** „docelowo to powinno być połączone … te same wymiary i po prostu zmienialne
  w dwóch miejscach”; „Tak, połącz oba”. Znaczy: wysokość ściany planu = `run.ceiling`, długość = `run.wallW`, odsunięcie ciągu =
  `run.offset` / `offsetFrom`; obniżenie sufitu nad częścią ciągu zostaje na planie; górne przesuwają się z dolnymi. Stan: zrobione
  (`opisy/plan.md`). Zapisał: Claude.

## Starsze decyzje (przed 2026-12-07) — gdzie są

Nie przepisane tutaj; obowiązują. Szukaj po temacie:

- **`BLEDY.md` → „Ustalone — nie ruszać”** (2026-09-28 – 2026-11-16): drzwi przesuwne GTV NOVO S i szafa do zabudowy; wzmocnienia
  i przegrody (konfirmaty, trójkąty, „Prawa na 1 konfirmacie”, przegroda niższa); osobne dna / wieńce przy scalaniu; nóżki;
  pod wycięciem w blacie; sprzęty w zabudowie (piekarnik, mikrofala, lodówka, zmywarka, płyta, zlew); scalanie „jedna / dwie
  przegrody”; szuflady przy ramieniu szafki w L; wkręt frontu DXS; nóżka pod wycięciem narożnika; szafka w L z kilkoma frontami;
  „scal” poziomów o różnym wnętrzu; tip-on; szuflady DXS-3D Synchro; zawiasy drzwi i klap (tabela GTV); złącza do blatów; nóżki
  MLA-50; blat roboczy w rozkroju; zawieszki w ciągu; konfirmaty z przeciwnych stron płyty; fix w kolumnie szuflad; półki szafki
  w L; ciąg górny nad rozwiązywanym dolnym; kąt otwarcia; płytka szafka; ostrzeżenie a podpowiedź; dno i tył szuflady; zawias
  przesunięty przez półkę; luz nad skrzynką V-BOX; formatki węższe niż 60 mm; wstawka w rogu; rysunek „Ciąg” w rogu; skrzynka
  V-BOX w pionie; wysokość H; wspornik pod blatem; głębokość nowej szafki; wycięcie w narożniku; płyty elementów; pomieszczenia;
  rozkrój automatyczny; obrzeże; górna szafka w L; szafka w L po stronie ramienia; półka przy wsporniku fixu; plecy we frezie;
  kołki z obu stron przegrody; konfirmaty i trójkąty w planie wierceń; blat roboczy — oklejanie; tył szuflady V-BOX; słupek 600;
  szafka w L 560; kontrola kolizji; fix w ślepym rogu; ślepy róg; wstawka szeroka / płaska; „Zrób jedne drzwi”; plecy za korpusem;
  półki w szafce w L; skrzynka szuflady; klapy; podnośnik i amortyzator; zawias półnakładany i dalsze.
- **`BLEDY.md` → „Do decyzji użytkownika”**: bloki „Rozstrzygnięte 2026-12-06” (N223, N228, N261), „2026-11-23”, „z pełnej analizy
  2026-11-21”, „Zamknięte 2026-10-29” oraz dwa otwarte tematy (sprzęty — zrobione, szafka narożna skośna — dużo później).
- **`makiety/ZALOZENIA.md`** — wszystko o makiecie „Dodaj” i Makiecie szczegółowej (ze stanem w aplikacji).
- **`DECYZJE_UZYTKOWNIKA_PLAN_GPT.md`** — plan pomieszczenia, rozmowa z GPT 2026-12-08.
- **`AGENTS.md`** — zasady pracy (pytać zamiast zgadywać, kolejność montażu, testy, git, scalanie do `main` tylko na prośbę,
  dwie wersje aplikacji, komentarze w artefakcie, najpierw robota — pytania na koniec).
- **`opisy/`** — zasady i liczby każdego obszaru, z datami ustaleń przy liczbach.
- **`POMYSLY.md`** — pomysły na później (nie decyzje).
