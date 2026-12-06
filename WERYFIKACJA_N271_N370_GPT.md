# Weryfikacja N271–N370

**Stan:** 6 grudnia 2026, [main 695f13a](https://github.com/darekn95/mebloprojekt/commit/695f13a3487572f2d15a72b14a2f92c217926974). Zakres to ostatnie 100 wpisów, nie pełne N191–N370.

**Wynik drugiej rundy:** 100/100 **opisanych zachowań** ponownie odtworzono w lokalnym Chromium na wariancie prekompilowanym; 86/100 także w samodzielnym HTML z kompilacją w przeglądarce. To nie jest twierdzenie o 100 odrębnych przyczynach ani o 100 błędach produkcyjnych. Dla 14 przypadków w tym przeglądzie jest jedna świeża reprodukcja; brak drugiego wyniku nie znaczy, że w standalone problem nie występuje. Pierwsze tymczasowe logi nie przetrwały, więc wynik opiera się na odtwarzaniu istniejących scenariuszy, nie na domniemaniu, że dawny test wystarcza. Przypadki pomiaru wymiarów, klawiatury, dostępności i gestów były testami Chromium oraz wybranych ustawień viewportu; nie testowano fizycznego czytnika, telefonów, cięcia, montażu, koszyka ani cen rzeczywistego zamówienia.

**Do naprawienia w pierwszej kolejności:** utrata lub nadpisanie modelu (N287, N303, N354); błędne instrukcje i niemożliwe pozycje produkcyjne (N324, N326, N346, N357, N367); odzyskanie poprawnego projektu po błędzie (N274). **Nie poprawiać błędnej tezy:** N335 nie jest wierceniem poza płytą, lokalnego wymiaru brakuje dla wygody montażu. N277 i N342 miały za szerokie opisy skutku, skorygowano w audycie. N272, N297, N329 i N365 wymagają rozróżnienia zamierzonego zachowania od mylącego interfejsu. N296/N321/N337 to konkretne przykłady nieoptymalnego zakupu w danym modelu, nie dowód braku optymalności w każdym projekcie. N355 to syntetyczna próba importu, nie udokumentowany błąd na własnym eksporcie aplikacji. N368 zależy od rzazu i rzeczywistej długości półproduktu. Grupować podobne przyczyny w jednym PR, ale zachować osobne scenariusze regresji.

Legenda: **A** – lokalny wariant prekompilowany, **S** – lokalny samodzielny HTML; **A+S** oznacza świeże odtworzenie sedna obserwacji w obu, nie identyczny przebieg wszystkich przygotowań.

| ID | Świeża powtórka | Wniosek lub granica dowodu |
|---|---|---|
| N271 | A+S | Rzut z góry freestanding: unchanged SVG before/after visible control; related controls N293/294 same concern, other view/control. |
| N272 | A+S | Selecting Żadna nadal renders Alfa; if intended as clear selection instead of hide, wording/view contract needs clarification. |
| N273 | A+S | Esc nadal leaves 5 choices; ArrowDown does not move focus. Add keyboard regression. |
| N274 | A+S | Malformed active index imported via explicit Replace causes blank body, JS 'cab' error; F5 restores prior project. No proven data loss. |
| N275 | A+S | Exact projekt testowy {name,items:[{}]} and explicit Replace fabricate Szafka 1 and autosave. Retitle to that class of malformed JSON instead of 'dowolny JSON'. |
| N276 | A+S | Independent project form reuses 3120/2540 from previous kitchen to freestanding; visible to user, ask whether sticky preferences intended. |
| N277 | A+S | Potwierdzone skopiowanie zapisanych ustawień 0/1/2/3 półek i zmiana dyspozycji drążka: 1591 mm → 783 + 783 mm; nadal jedna kupowana rura 2 m. Nie potwierdzono 12 formatek półek. Oryginał poprawiono. |
| N278 | A+S | 0 purchased, 1 owned, PDF summary Arkuszy=1 under nominal size; detail notes owned. Misleading summary, not proven extra charge/order. |
| N279 | A+S | Wide worktop warning 23 mm filed 'in other rooms' even while in affected kitchen; scope room puts it local. Missing affected room/link. |
| N280 | A+S | Same 710×75 part, rename removes Korner warning; known from previous testing history, exactly one entry in current audit for this string. Don't count as newly discovered again. |
| N281 | A+S | Manual piece named Bok highlights real model side and both table rows. Name collision; manual piece has no physical geometry to highlight. |
| N282 | A+S | PDF −50 mm, no corresponding warning. Closely related to N225 (same geometry rule/setback; different hardware rosette vs shelf pin; one geometry fix epic, two tests). |
| N283 | A+S | PDF binds front hinge to only rear reinforcement, no relevant warning. Verifies generated instruction, not a workshop installation. |
| N284 | A+S | PDF mount at 25 mm for 20 mm deep cabinet; boundary geometry accepted by program, narrow parts warning isn't mounting validation. |
| N285 | A+S | Warning remains after count '3' action; PDF three positions. |
| N286 | A+S | 390 × 844 w Technicznym; ostrzeżenie kończy się pod przyklejonym nagłówkiem. Potwierdzono pomiar w obu. Nie wyciągać z tej próby szerszych wniosków o wszystkich trybach. |
| N287 | A+S | Valid A preview remains after uploading invalid B and explicit Replace uses A. Distinct from N274/N275. |
| N288 | A+S | −70 accepted despite min=0; two hinges reduce quote by 140. Discounts should either be explicit or reject negatives. |
| N289 | A+S | Visible row sum 727.11 while displayed total 727.12; rounding policy, not proof invoice or money lost. |
| N290 | A+S | Ordinary 4100×1000 custom board called Blat by advice (without worktop). |
| N291 | A+S | Shelves deliberately force open (source szafki.jsx ~28004); bug is offered no-op close button, not necessarily shelves forced open. |
| N292 | A+S | Side diagram click doesn't select free-standing cabinet. Clarify intended parity with clickable front view. |
| N293 | A+S | Control changes state; side SVG doesn't change. Don't infer which representation side projection must use without viewer contract. |
| N294 | A+S | Auxiliary switch on but nadal single drawing; hide/disable control if intended layout. |
| N295 | A+S | Dwa SKU T60B3330/T60B3560 i długości 524/324 mm znikają w zbiorczym „2 kpl.”. 30 kg to ustawienie jednej szuflady w próbie, nie katalogowa nośność modułu L1. |
| N296 | A+S | 13 mb vs znany podział 12 mb; rzeczywisty przypadek nieoptymalności według aktualnego modelu (bez rzazu), nie obietnica zakupu/używalności u dostawcy. |
| N297 | A+S | Przycisk z lokalnej uwagi modyfikuje HDF innych pomieszczeń. To jawnie zamierzone w kodzie; zgłoszenie UX o ukrytym zasięgu, nie przypadkowa mutacja. N322 to ten sam przycisk, ale odrębna utrata kodu/dekoru nawet lokalnie. |
| N298 | A+S | Stare potwierdzenie rozbieżności pozostaje po zmianie dekoru korpusu; poprawić odwracający sens nagłówek na „Stare potwierdzenie różnicy HDF zostaje po zmianie koloru korpusu”. |
| N299 | A+S | Edycja tylko widocznej „Nazwy w zestawieniach” zmienia rozliczenie 511→240 zł i arkusz; różne wejście od N235 (etykieta w bibliotece), wspólna rodzina niestabilnej identyfikacji. |
| N300 | A+S | Pole przepuszcza 5 mm, zapis milczy i nie dodaje pozycji; niespójny limit HTML/API wewnętrznego. |
| N301 | A+S | Ujemna liczba sztuk zapisuje 1 szt.; osobna ścieżka w tym samym formularzu co N300. |
| N302 | A+S | Usunięcie własnego materiału ukrywa resztki; zachowane w surowym stanie, nie utrata danych. |
| N303 | A+S | Piekarnik przeciągnięty na kolumnę z mikrofalą zastępuje ją bez ostrzeżenia; odtworzone w obu Makietach w A. P1. |
| N304 | A+S | Górna zabudowa 1200 przy ścianie 1000, opis 360 wolnego miejsca pochodzi z dolnego poziomu. |
| N305 | A+S | Wyłączenie wymiaru wysokości ujawnia napis 640 × 720, odznaczenie obu zostawia napis; gałąź widoku frontowego. |
| N306 | A+S | Po dołączeniu dwóch materiałów o tej samej nazwie 2 ark. po 120=240 zł, po F5 osobne 120 i 400. Pokrewne N95 / te same etykiety, osobny scenariusz dołączenia. |
| N307 | A+S | Przełącznik zachowuje wieniec i 0 wzmocnień; instrukcja opisuje konfigurację docelową. Kod ma osobną uwagę dla szafki z wieńcem pod blatem i akcję usunięcia wieńca: nie nazywać przypadku całkowicie bez ostrzeżenia ani nie narzucać automatycznej zmiany. |
| N308 | A+S | 384 mm to górna krawędź zawieszki przy przegrodzie 366 mm, nie oś wiercenia. PDF instruuje mocowanie od środka, bez wiercenia. Zastrzeżenie dotyczy położenia mocowania. |
| N309 | A+S | PDF korpusu 35 mm podaje 37,5 mm głębokości zawieszki i 10 mm odsunięcia. Kontrprzykład według samej aplikacji; nie weryfikowano fizycznego osprzętu. |
| N310 | A+S | Opcja odejmuje 3 mm globalnego HDF także z płytą 18 mm i bez pleców. Stan początkowy ustawiony projekt testowy, dokumentacja wyjściowa prawdziwa. |
| N311 | A+S | W wersji prekompilowanej wpisano na żywo 1760 mm i potwierdzono ten zapis; PDF dał 1748 mm. W standalone powtórzono na wczytanym stanie. |
| N312 | A+S | Akcja „Do sufitu” 1408→858 i góra 1578 przy 1500; ostrzeżenie pozostaje. Zmiana mimo niemożności dopasowania, nie utworzenie wcześniej nieistniejącej kolizji. |
| N313 | A+S | Pole pokazuje 2128 zamiast 2303 przy rzeczywiście wyższej szafce; rozbieżność odczytu, nie błędna pozycja geometrii. |
| N314 | A+S | 10 pozostaje w polu, model zachowuje 720 i po odświeżeniu pole znów pokazuje 2128; brak informacji o odrzuceniu. |
| N315 | A+S | 667 × 320: nagłówek y=-34, Anuluj y=322, brak wewnętrznego przewijania. Emulowany viewport Chromium, nie fizyczny telefon. Wspólna poprawka dialogu z N270 (tam przepuszczanie fokusu / Esc), odrębne wyniki testów. |
| N316 | A+S | Klasa wybranego widoku zmienia się, DOM/Chromium AX nie ujawniają stanu wyboru. Nie przeprowadzano testu z fizycznym czytnikiem. |
| N317 | A+S | Przy 820 × 220 wysokość SVG 396→0 po wejściu w pełny ekran. |
| N318 | A+S | Drugi projekt dziedziczy 150% zamiast Dopasuj; kod deklaruje, że „nowy rysunek startuje od Dopasuj” (szafki.jsx:18774); przeoczone resetowanie przy nowym projekcie, nie błąd geometrii. |
| N319 | A+S | Rolka ustawia 110%, plus daje 150%, pomijając dostępne 125%; rzeczywista niespójność kroków. |
| N320 | A+S | „Poziom montażu” 1220→2540 zapisuje się, odczyt skuteczny w rysunku 1220 i geometria bez zmian; kontrolna zmiana „Prześwit nad blatem” zmienia rysunek. Odrębne od N313 (nieprawidłowy odczyt pola). |
| N321 | A+S | Konstruktywnie X 900×500 mieści się na 900×500, Y 720×620 na 1000×800. Zmienić tekst „mniejszy element” na konkretny wymiar, i „kupuje” na „planuje dodatkowy zakup”. Wydajność algorytmu, nie gwarancja globalnego optimum. |
| N322 | A+S | Testowy „Egger QC36” jest syntetycznym oznaczeniem, nie sprawdzonym dekorem handlowym. Kod WDCHDFLAK0001 znika na rzecz HDF; nie wolno po samym kolorze przepisywać na dowolny kod Sonoma. Rodzina z innymi HDF, lecz inne zachowanie. |
| N323 | A+S | Fałszywa kolizja 220 mm mimo odstępu 100 mm: przedziały 50–230 i 330–510 mm. Wymaga przecięcia w dwóch osiach. |
| N324 | A+S | Przez mapę (u,v)->(v,u) otwór (12,120) rysuje się w (120,12), choć obroty dawałyby (380,12) lub (120,522). Znikający znak osi = odbicie. Dotyczy arkusza PDF, nie CSV ani CNC. |
| N325 | A+S | W obu wymiarach front występuje w zamówieniu CSV i rysunku rozkroju, brakuje go w tabeli PDF. Zachować rozróżnienie CSV/PDF. |
| N326 | A+S | W sztucznym, celowo błędnym przypadku 220×460 / 200 od przodu komunikat poprawnie ostrzega o 60 mm, ale diagram sam podaje pozycję 140 mm. Nie twierdzić, że model albo prawdziwe zamówienie zmieniło się bez zgody. |
| N327 | A+S | Po sztucznym wyjątku drukowania rzeczywisty komunikat poleca Ctrl+P; podgląd print ma 0 stron raportu. Nie gwarantuje zachowania każdej przeglądarki ani fizycznej drukarki. |
| N328 | A+S | W A Tab za panelem i Enter na „Kopiuj obok” faktycznie zapisują trzecią szafkę; panel nadal otwarty. Blisko N270, ten sam wzorzec focus trap, inny panel i skutek. |
| N329 | A+S | Niejednoznaczność etykiet: nazwa ściany/dolnego ciągu w pasku, własna nazwa góry w wyborze. Rozstrzygnąć czy obie nazwy są zamierzone; bez twierdzenia o utracie danych. |
| N330 | A+S | W raporcie doprecyzować: tor górny GTV, dolny EVO. Brak ceny ≠ 0 zł. 9 aktywnych wierszy z pustym polem, podpowiedzią 0 i „—”; bez oznaczenia niepełnego RAZEM, bez oceny cen rynkowych. |
| N331 | A+S | Nie zmienia się zakres ani kwota w próbie; zbiorcza etykieta po wyborze szafki robi się 33/43 mm. Nie wnioskować o błędnym CSV lub rzeczywistej kwocie bez odrębnej próby. |
| N332 | A+S | Tekst nadal 1030 wolnego przy górnym 1400 i zabudowie 1570; kontrola z oboma wpisami 1400 powinna zgłosić konflikt. Powiązane z N222 jako wspólna ściana, nie ta sama formuła. |
| N333 | A+S | Automatyczna rekomendacja dodaje pełne 100 mm mimo zerowego prześwitu do obniżenia; 1070→1170 przy suficie 1080. |
| N334 | A+S | Włączenie i wyłączenie nie jest odwracalne dla wejścia bez wieńca: zmienia boki i CSV. Nie duplikat rozwiązania całego ciągu N239. |
| N335 | A+S | W PDF punkt odniesienia to lewy bok całej szafki. 664/1040 mm nie dowodzą wierceń poza półką. To kwestia czytelności instrukcji dla osobnej półki; obniżono do P3. |
| N336 | A+S | Oba warianty podają konfirmaty 31 mm od frontu; zależnie od strony wejścia PDF podaje 103/617 albo 196/617. UI od innej bazy podaje 100→193, więc zachować rozróżnienie. Nie testowano okucia fizycznie. |
| N337 | A+S | Prostokąty z rzazem 3 dają gilotynowy układ 960×760 bez zmiany usłojenia, w obszarze 961,2×761,2; demonstracja słabszego doboru kolejności, nie gwarancja globalnej optymalności. |
| N338 | A+S | Tekst ok. [−271,661] i [167,1010] przy formatkach [0,390], [393,783]; viewBox zaczyna się −40, więc pierwsza nazwa jest częściowo poza kadrem. Nie uogólniać na wszystkie etykiety. |
| N339 | A+S | Natywny zwinięty select z klawiszem strzałki i onChange od razu wykonują akcję. Nie gwarantuje każdego OS/otwartego selecta. |
| N340 | A+S | Każde z dwóch przycisków ma identyczną etykietę (A 560, S 550 w próbie) i tytuł; w obu próbach zmienia osobną kolumnę eksportu. Nie przedstawiać różnicy samych etykiet jako 10 mm błędu geometrii bez osobnego testu. |
| N341 | A+S | Nie ma aktywnego regionu/role=status w DOM. Nie testowano NVDA, VoiceOver ani komunikatów samej przeglądarki/systemu. |
| N342 | A+S | Sprawdzono na pustym i zajętym celu: jeden Ctrl+Z nie odtwarza całej operacji. Po ilu cofnięciach wraca zgodność, zależało od przebiegu; stałą liczbę usunięto z audytu. |
| N343 | A+S | Clamping chroni 60 mm prześwitu; problemem jest cicha zamiana wartości 900 na 606, nie nieprawidłowe wyliczenie limitu. |
| N344 | A+S | Dotyk emulowany CDP; oczekujemy usunięcia wizualnego podglądu i gestu nawet bez zmiany zapisanych współrzędnych. N245 zmieniał szerokość zapisaną, tu odrębny gest. |
| N345 | A+S | Wyrównanie samych półek zmienia także przypisanie/liczbę elementów; wskazać projekt testowy i zakres makiet, nie cały mechanizm drążków. |
| N346 | A+S | W obu wersjach: przy V-BOX NL400 i cofnięciu 480 mm punkty −443/−251 mm; kontrola 37/229 mm bez cofnięcia. To inny punkt odniesienia niż w próbie podnośnika klapy. |
| N347 | A+S | Niespójność raportu, nie brak ostrzeżenia: aplikacja już odrzuca dobór prowadnicy. |
| N348 | A | Błąd ścieżki naprawczej w Makiecie, Techniczny jest kontrolą. |
| N349 | A | Mierzalny brak nazw programowych, nie twierdzenie o konkretnym czytniku. |
| N350 | A | Brak właściwego powiązania etykiety z konkretnym materiałem; nie pełny test czytnikiem. |
| N351 | A | Błąd tożsamości materiału po zmianie nazwy; testowe kody nie są ofertą Kornera. Pokrewne N197, inna przyczyna niż import. |
| N352 | A | Mierzalne pogorszenie szczeliny przez akcję; nie dowód, że nie istnieje inna dobra sugestia. |
| N353 | A | Niespójność domyślnej nowej szuflady z ustawieniem kolumny. |
| N354 | A+S | Wyraźny błąd masowej edycji pustej wartości; ujemne formatki są skutkiem, mechanizm eksportu wspólny z N253, nie liczyć ponownie jako odrębny skutek. |
| N355 | A+S | Tylko syntetyczny import z nieudokumentowanym typem identyfikatora; nie dowodzi utraty ciągu w zwykłym eksporcie ani w poprawnym pliku. Zaliczyć do odporności / osobna kategoria. |
| N356 | A+S | Kontrolki nie zmieniają wyniku mimo zapisu nadpisań; nie twierdzić, że system koniecznie powinien przyjmować wszystkie takie wybory (wyłączenie z uzasadnieniem może być poprawką). |
| N357 | A+S | Program rozpoznaje limit; problem to niewykonalne wiersze po rozpoznaniu. Techniczny model testowo wczytany; nowy kreator może wybrać podział automatycznie. |
| N358 | A | Odtwarzalna geometria modalu w emulacji; nie twierdzić, że każdy telefon/zoom jest dotknięty. Pokrewny N315 (inny modal), wspólna poprawka layoutu. |
| N359 | A | Błąd opisów akcji; brak sprawdzenia konkretnym czytnikiem. |
| N360 | A | Truncation może być zgodny z limitem eksportu, ale mylący komunikat i kolizja nazw są realne. Nie zmienia ilości ani formatu. Pokrewne N192, inna kolumna. |
| N361 | A | Jeden błąd walidacji (nachodzenie/krawędzie), nie dwa. Pokrewny rodzinie N225. |
| N362 | A | Szkic pozostaje aktywny; zapis do drugiego projektu wymaga jawnego „Dodaj”, nie zachodzi automatycznie. |
| N363 | A+S | Odtworzona rozbieżność kontroli zależna od zera; fizyczne zakleszczenie nie testowane, wynika z obrysu modelu. |
| N364 | A+S | Zły fixer ukrywa błąd, nie poprawia wewnętrznej geometrii. |
| N365 | A | Stan programu jest mierzalny; czy autonomiczna akcja powinna być odwracalna, wymaga decyzji UX. Nie nazywać bezwarunkowo awarią. |
| N366 | A+S | Szablon pustej szafki rzeczywiście bez ściany; problem to niejawnie nieużywane pola, nie utrata geometrii istniejącego zapisu. Pokrewne N276; jedno porządkowanie kreatora. |
| N367 | A+S | Spójność wewnętrzna: test wykazuje 25 mm oraz kod profilu deklarowanego dla 18; bez fizycznego badania i bez obietnicy dostępności zamiennika. |
| N368 | A+S | Lista zakłada 3 odcinki na nominalny pręt; rzeczywisty potrzebny zakup warunkowy (nominał i dodatni rzaz). Sugerować walidację, nie potwierdzać ceny/dostawy. |
| N369 | A | Rzeczywista niespójność opisu i funkcji; intencja zachowania stałego kąta może wymagać uzgodnienia, etykieta powinna odzwierciedlać tryb. |
| N370 | A | Sprzeczność etykiet rzeczywista; materiał, stawka i faktyczne rozliczenie dostawcy nie zostały niezależnie potwierdzone. Nie przypisywać utraty pieniędzy. |

[Przegląd techniczny i plan zmian](PRZEGLAD_TECHNICZNY_GPT.md) · [Kroki w audycie funkcjonalnym](AUDYT_GPT.md).
