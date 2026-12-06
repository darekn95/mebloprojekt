> **Start dla Claude’a (6.12, 20:30):** [Podsumowanie i kolejność poprawek](PRZEKAZANIE_CLAUDE_2026-12-06.md) — nowe N371–N379 i uzupełnienie N198.
> **Sprawdzenie drugą rundą:** [Weryfikacja N271–N370](WERYFIKACJA_N271_N370_GPT.md) podaje zakres powtórek i zastrzeżenia. [Przegląd techniczny](PRZEGLAD_TECHNICZNY_GPT.md) zawiera propozycje kodowe i wyniki pomiarów. Numeracji nie zmieniono.
> **Naprawy wspólnych przyczyn:** [propozycje i testy dla Claude’a](NAPRAWY_GRUPOWE_GPT.md).

## Dalsze testy funkcjonalne — od N371

**Wersja odtwarzania:** web `695f13a3487572f2d15a72b14a2f92c217926974`. Próba syntetyczna, obie lokalne wersje webowe.

### N379 [P3] — OTWARTE: Długi tytuł projektu daje identyczne nazwy różnych plików CSV Kornera

**Odtworzenie i wynik:** Nadaj projektowi długi tytuł, np. „Projekt kuchni i biura duża realizacja Osiedle Słoneczny Zakątek dokumentacja produkcyjna QA”. Zapisz CSV ze scope „Pomieszczenie” dla Kuchni i dla Biura, a następnie z „Projekt”. Zawartość jest poprawnie różna: 6 szt. formatek Kuchni, 6 Biura i 12 razem. Wszystkie trzy pobrania proponują jednak identyczną nazwę `formatki-korner-Projekt-kuchni-i-biura-duza-realizacja-Osiedle-Sloneczny-Zak.csv`. Przy krótkiej nazwie „Projekt QA” pliki mają odpowiednio „Kuchnia”, „Biuro” lub sam tytuł projektu. Pobrano i sprawdzono 12 plików (3 zakresy × 2 tytuły × 2 buildy), nic nie zamawiano. Ryzyko pomylenia plików na dysku, nie nieprawidłowy zakres treści CSV.

**Sugestia dla Claude’a:** Przekazywać do `kornerPlik` zakres jako osobną część i rezerwować miejsce na przyrostek; obcinać tytuł projektu, nie oznaczenie zakresu. Rozróżnić projekt, pomieszczenie i szafkę; dla długich lub znormalizowanych do tej samej postaci nazw zostawić krótki identyfikator. Nie zmieniać kolumn CSV.

---

### N378 [P3] — OTWARTE: Dołączenie pokoju zmienia wycenę względem wczytanego pliku bez zapowiedzi

**Odtworzenie i wynik:** W projekcie źródłowym z jedną szafką w Wycena wpisz 77 zł/szt. dla zawiasu nakładanego (2 szt., 154 zł) i użyj „Zapisz do pliku”. W JSON cena jest zachowana. W osobnym projekcie bez własnej stawki wczytaj ten plik i wybierz „Dodaj jako nowe pomieszczenie”. Podgląd nie mówi o cenach, a po dołączeniu w zakresie tej szafki stawka wraca do domyślnych 3 zł za sztukę (6 zł). W tej samej próbie całe „Razem” tej szafki różni się o 148 zł (748,73 → 600,73). Kontrola „Zastąp cały projekt” zachowuje 77 zł. Odtworzone w obu buildach. Kod celowo zachowuje cennik docelowy przy dołączaniu: zgłoszenie dotyczy braku informacji, nie zmiany przyjętej reguły.

**Sugestia dla Claude’a:** W podglądzie powiedzieć, że dołączenie zachowa cennik projektu docelowego, a niestandardowe ceny z pliku nie przejdą; pokazać liczbę różnic. Jeśli kiedykolwiek dodać przejęcie cen, tylko jako jawną opcję, bez zmiany wyceny istniejących pokoi po cichu.

---

### N376 [P2] — OTWARTE: Rozkrój wyświetla „Płyty do zamówienia” z poprzedniego zakresu pod nowym zakresem

**Odtworzenie i wynik:** Techniczny → Rozkrój na płycie, projekt 41 szafek w dwóch pomieszczeniach, z odrębnymi własnymi płytami. W teście 3 szafki Kuchni (2400 × 1200) i 38 Biura (3000 × 1800). Poczekaj na plan Projektu, przełącz na „Pomieszczenie” dla Kuchni. Od razu podpis zakresu mówi „Kuchnia — 3 szafki”, pojawia się „przelicza się…”, ale sekcja „Płyty do zamówienia” nadal pokazuje m.in. 15 arkuszy Biura i 4 HDF. Po przeliczeniu Biuro znika, HDF spada do 1. Przełączenie wstecz chwilowo pokazuje listę samej Kuchni pod podpisem całego projektu. Odtworzone w obu buildach; w tej próbie to nie błąd CSV ani rzeczywiste zamówienie.

**Sugestia dla Claude’a:** Wiązać wynik planu z zakresem i wersją wejścia. Nie pokazywać poprzednich ilości pod nowym nagłówkiem „Płyty do zamówienia”. Ukryć podsumowanie i akcje zależne od planu do gotowości albo jawnie etykietować poprzedni zakres, z rozróżnieniem bieżącego i poprzedniego.

---

### N377 [P3] — OTWARTE: Rozkrój podaje standardowy rozmiar i pole po okrawaniu jako opis własnych płyt

**Odtworzenie i wynik:** Własna płyta 2400 × 1200 w Kuchni i 3000 × 1800 w Biurze. Po ukończeniu planu rozkroju podsumowanie pokazuje oba prawidłowe rozmiary zakupu. Główny opis karty nadal zaczyna się „Arkusz 2800 × 2100 mm, okrawany przed rozkrojem do 2761.2 × 2061.2 mm”; to samo w zakresie „Szafka” dla płyty 2400 × 1200. Odtworzono w obu buildach. To sprzeczny opis, nie stwierdzenie błędu wymiarów faktycznie użytych przez silnik (w odróżnieniu od N258).

**Sugestia dla Claude’a:** Jeśli warto zostawić przykład standardu, nazwać go przykładem. Rozmiar kupny, pole użytkowe i typ stocku (arkusz lub własny kawałek) wyświetlać osobno przy każdej grupie z jej danych, nie z globalnych stałych.

---

### N374 [P2] — OTWARTE: Przełączanie zakresu Wyceny dubluje widoczne pozycje lakierni

**Odtworzenie i wynik:** W projekcie z dwoma pomieszczeniami ustaw na dwóch szafkach w tej samej kuchni lakierowanie frontów w RAL 9003 i RAL 9005; aktywna szafka ma RAL 9003. W Technicznym otwórz Wycenę: Projekt (poczekaj na rozkrój) → Pomieszczenie (poczekaj na rozkrój) → Projekt → Szafka. Przy zakresie Szafka w próbie widocznych jest sześć identycznych wierszy RAL 9003 po 164,40 zł zamiast jednego. Nadal są widoczne po ustaniu przeliczania, a „Razem” zostaje 676,95 zł. F5 przy tym samym zakresie wraca do jednego wiersza bez zmiany kwoty. Powtórzone w obu buildach web na projekcie 4 i 41 szafek. To błąd wyświetlania/spójności, nie potwierdzone naliczenie wielokrotnej opłaty.

**Sugestia dla Claude’a:** W `wycenaZ` wspólny klucz stawki `lakier` ma prawo zostać, ale nie może być równocześnie kluczem Reacta dla każdego wiersza. Dać osobny stabilny `rowId` każdego koloru i grubości; sprawdzić także inne współdzielone stawki. Testować liczbę wierszy po wielokrotnej zmianie zakresu bez F5, nie tylko statyczny widok.

---

### N375 [P3] — OTWARTE: „Razem” pokazuje sumę częściową w trakcie rozkroju, a komunikat myli zakres szafki z projektem

**Odtworzenie i wynik:** Techniczny → Wycena. W projekcie testowym 41 szafek, z czego 3 w Kuchni, zmień zakres z „Projekt” na „Pomieszczenie”. Przed gotowym rozkrojem są komunikat „Przeliczam rozkrój” i normalny podpis „Razem” przy 653,45 zł, bez płyt i formatowania. Po przeliczeniu kwota rośnie do 1358,43 zł. Przełącz z powrotem na Projekt, a zaraz na „Szafka”: wycena tej szafki od razu ma formatowanie 103,32 zł, ale wciąż mówi, że formatowanie dopiero się pojawi. W obu buildach. Odrębne od N264: tu plan jeszcze się liczy; w N264 plan jest gotowy, lecz odrzucił formatkę.

**Sugestia dla Claude’a:** Status gotowości i sumę wyprowadzać z tego samego wyniku i zakresu; plan szafki jest obliczany od razu. Dopóki brakuje pozycji rozkroju, podpisać sumę „Częściowa — bez płyty i formatowania” albo wstrzymać „Razem” do aktualnego planu.

---

### N372 [P2] — OTWARTE: Dialog obiecuje skrócenie całego górnego ciągu, po kliknięciu bez wyjaśnienia nic się nie zmienia

**Odtworzenie i wynik:** Powiąż górny ciąg z dolnym; prześwit 120 mm, górne szafki H720 i H300. W rzucie frontowym makiety przesuń dolną krawędź szafki H720 w górę tak, by dialog podał 130 mm. Wybierz „Cały ciąg górny — dół o 130 mm wyżej, góra zostaje”. Dialog znika, oba H i prześwit pozostają bez zmian, brak komunikatu o odmowie. W kodzie operacja jest odrzucana, bo druga szafka miałaby H170, poniżej limitu 250 mm użytego w tej operacji. To nie jest błąd samego ograniczenia; dialog nie powinien oferować niewykonalnej zmiany jako gotowej do zastosowania.

**Sugestia dla Claude’a:** Obliczać wykonalność dla wszystkich objętych szafek przed pokazaniem opcji, podać ograniczającą szafkę i dopuszczalny ruch. Przy potwierdzeniu zwrócić czytelny wynik, nie zamykać dialogu w ciszy. Wspólna funkcja z N371.

---

### N373 [P2] — OTWARTE: Jedno „Cofnij” po zmianie wysokości całego górnego ciągu zostawia jedną szafkę wyższą

**Odtworzenie i wynik:** Dwie górne szafki H720 na wspólnym ciągu, prześwit 120. Przeciągnij górę jednej na H850. W dialogu „Wysokość w ciągu” wybierz „Cały ciąg”. Stan: H850/H850, H ciągu 850. Jeden Ctrl+Z zapisuje H850/H720 i H ciągu 720. Dopiero drugi Ctrl+Z przywraca H720/H720. Odrębna ścieżka od N342 (przenoszenie sprzętu), ten sam typ niespójnego cofania.

**Sugestia dla Claude’a:** `zmienWys` zapisuje wybraną szafkę przed dialogiem, potem `wysDla` zapisuje resztę. Traktować ruch jako podgląd do wyboru zakresu, obliczyć ostateczny wariant i zapisać go raz. Jedno cofnięcie i jedno ponowienie powinny odtworzyć pełne stany, bez pośredniego rozjechania frontów.

---

### N371 [P2] — OTWARTE: Obniżenie dołu górnego ciągu przesuwa także górę, choć dialog mówi „góra zostaje”

**Odtworzenie i wynik:** Powiąż górny ciąg z dolnym. Ustaw prześwit 120 mm i H720 górnej szafki. Na makiecie (prostej lub szczegółowej) w przednim rzucie przeciągnij dolną krawędź tak, aby dialog podał „dół o 170 mm niżej”. Wybierz „Cały ciąg górny … góra zostaje”. Zapisany prześwit to 0 mm (ruch dołu o 120), ale H rośnie do 890 (+170), więc góra przesuwa się z 840 do 890 mm ponad blatem (+50). Odtworzono w obu makietach w obu kompilacjach lokalnych. Kontrola drugiej opcji w tym samym dialogu: „Cały ciąg w dół o 170 mm — wysokość szafek zostaje” zachowuje H720, ale przesuwa dół i górę tylko o 120 mm; dialog nie podaje ograniczenia. To dodatkowy wariant N371, nie osobny numer.

**Sugestia dla Claude’a:** W `dolCiagu` obliczyć rzeczywisty ruch po ograniczeniu prześwitu i użyć tego samego wyniku do zmiany H i treści dialogu, albo odrzucić niemożliwy ruch przed zapisem. [Grupa: geometria górnego ciągu](NAPRAWY_GRUPOWE_GPT.md#1-geometria-zabudowy-górnej-jeden-wynik-dla-gestu-pola-rysunku-i-ostrzeżenia).

---

## Kolejne 100 błędów, partia 6 — 362–370

**Wersja odtwarzania:** main `695f13a3487572f2d15a72b14a2f92c217926974`. Lokalna, syntetyczna próba; nie składano zamówień ani nie testowano montażu fizycznie.

### N362 [P2] — OTWARTE: Szkic własnego kawałka z poprzedniego projektu da się zapisać do następnego

**Odtworzenie i wynik:** W projekcie „Źródłowy” z Sonoma otwórz formularz resztki i zostaw niewpisaną do magazynu pozycję 1000 × 800. Wczytaj całkiem inny plik z Sonoma i wybierz „Zastąp cały projekt”. Nowy projekt nie ma resztek, ale dawny formularz nadal wyświetla 1000 × 800; „Dodaj” zapisuje ją już w projekcie docelowym.

**Sugestia dla Claude’a:** Czyścić robocze formularze po zastąpieniu projektu lub jawnie zapytać o przeniesienie szkicu.

---

### N363 [P1] — OTWARTE: Szuflada DXS pomija blokadę dokładnie na licu korpusu

**Odtworzenie i wynik:** Szafka 580 × 420 × 560 z jedną DXS-3D NL500 i bokiem 100. Ustaw dolne pionowe wzmocnienie na 120 mm przez szerokość i położenie „od lica” 0. Bryła między y=18–138 i z=0–18 przecina skrzynkę i tor od przodu, lecz aplikacja zamawia NL500, sugeruje NL550 i nie ostrzega. Po zmianie 0 na 1 mm ostrzeżenie wraca, mimo że kolizja nie znika.

**Sugestia dla Claude’a:** Nie pomijać nośnika dla dokładnego zera; sprawdzać fizyczne przecięcia skrzynki i prowadnicy w całej drodze.

---

### N364 [P2] — OTWARTE: Zmiana na DXS usuwa ostrzeżenie mimo dalszego braku frontu szuflady

**Odtworzenie i wynik:** Korpus 580 × 200 × 560 z jedną V-BOX NL500; ustaw podfrez na palce 200 mm, przez co front 194 mm znika. Aplikacja ostrzega, ale wskazuje „Zmień na DXS-3D”. Po akcji ostrzeżenie znika, PDF nadal nie zawiera frontu i drukuje prowadnice NL500.

**Sugestia dla Claude’a:** Weryfikować dodatnią wysokość frontu bez względu na okucie i proponować korektę podfrezu, nie zmianę prowadnicy.

---

### N365 [P3] — OTWARTE: Pierwsze „Cofnij” nowego projektu usuwa część automatycznie utworzonej geometrii

**Odtworzenie i wynik:** „Nowy projekt” → „Szafa w zabudowie”, 4650 × 2550. Szablon startuje z dwiema szafkami 2325 przed jakąkolwiek edycją. „Cofnij” już jest aktywne i scala je do jednej 4650, nie przywracając poprzedniego projektu.

**Sugestia dla Claude’a:** Zapisywać geometrię wygenerowaną przy tworzeniu jako jeden stan bazowy, zamiast umieszczać pośredni stan w historii edycji.

---

### N366 [P3] — OTWARTE: Kreator pustej szafki przyjmuje wymiary ściany, ale ich nie zapisuje

**Odtworzenie i wynik:** W „Nowy projekt” wpisz szerokość ściany 3300 i sufit 2400, po czym wybierz „Pusta szafka”. Projekt pozostaje bez ciągu i ignoruje oba wpisy; w następnym otwarciu kreatora wpisy są nadal widoczne. Inny przypadek niż przenoszenie wpisanych wymiarów przez dwa szablony korzystające ze ścian.

**Sugestia dla Claude’a:** Ukryć te pola dla szablonu bez ściany lub jawnie zaproponować utworzenie pomieszczenia z podanymi wymiarami.

---

### N367 [P1] — OTWARTE: Wypełnienie przesuwne 25 mm ma profil przeznaczony dla 18 mm

**Odtworzenie i wynik:** Szafa NOVO S 1800 × 2200 z dwojgiem drzwi, własna płyta frontu 25 mm. CSV i PDF zamawiają dwa wypełnienia 2121 × 861 mm z tej płyty, a lista akcesoriów zachowuje m.in. A-R18NOVS-270, kątownik 18 mm i A-PG-18. Brak uwagi o niezgodności grubości wypełnienia z profilem.

**Sugestia dla Claude’a:** Walidować faktyczną grubość dla konkretnego profilu, a przy braku dopasowania wstrzymać zamówienie lub zaproponować zgodny materiał.

---

### N368 [P2] — OTWARTE: Lista profili aluminiowych zakłada sześć odcinków 1000 mm z dwóch nominalnych prętów po 3000 mm

**Odtworzenie i wynik:** Szafa W3127 H2200 D600, trzy skrzydła NOVO S, bez pleców, płyta korpusu 3500 × 2100. Światło 3091 × 2164, skrzydło 1052 × 2124. W zamówieniu i PDF A-K18-300: sześć odcinków 1000 mm z dwóch prętów nominalnych 3000. Przy dodatnim rzazie z dokładnie 3000 mm mieszczą się tylko dwa pełne odcinki; potrzeba trzech prętów, chyba że faktyczny pręt jest dłuższy.

**Sugestia dla Claude’a:** Uwzględnić rzaz dla profili i udokumentowany wymiar dostarczanego półproduktu, a przy braku wystarczającej długości zwiększyć ilość.

---

### N369 [P3] — OTWARTE: Widok „45°” staje się obracanym 3D bez zmiany nazwy

**Odtworzenie i wynik:** W obu Makietach z dwoma ciągami ustaw „Widok: 45°”, wtedy jest to nieruchomy rzut. Zmień zakres na „Tylko zaznaczona szafka”. Przełącznik nadal pokazuje „Widok: 45°”, ale od tej chwili przeciągnięcie obraca model, a podpowiedź wskazuje sterowanie 3D zamiast zaznaczania szafki.

**Sugestia dla Claude’a:** Zachować wybrany nieruchomy rzut albo zmienić widoczną wartość na aktywne 3D.

---

### N370 [P3] — OTWARTE: Wiersz wyceny podaje jednocześnie obrzeże 2 mm i materiał „do 1 mm”

**Odtworzenie i wynik:** Zwykły projekt z dwiema szafkami 580 × 720 × 560 i standardowym obrzeżem białym/Sonoma. W Technicznym → Wycena wybierz „Projekt” albo „Pomieszczenie”. Nagłówek wiersza „Obrzeże 22 × 2 mm” ma w bezpośrednio przypisanym opisie „materiał do 1 mm”; oba opisy odnoszą się do tej samej ilości i tej samej ceny, a pod spodem usługa oklejania jest osobno. Obie wersje webowe popadają w tę samą sprzeczność.

**Sugestia dla Claude’a:** Budować nazwę i opis z tych samych wymiarów obrzeża, bez niezależnie wpisanego progu grubości. Nie zakładać na tej podstawie, że stawka Kornera jest niewłaściwa.

---

## Kolejne 100 błędów, partia 5 — 351–361

**Wersja odtwarzania:** main `695f13a3487572f2d15a72b14a2f92c217926974`. Lokalna, syntetyczna próba; nie składano zamówień ani nie testowano montażu fizycznie.

### N351 [P2] — OTWARTE: Własne kody Kornera giną po zmianie nazwy wyświetlanej materiału

**Odtworzenie i wynik:** Zwykła Sonoma 18 mm. W Korner ustaw testowe kody QATESTPLATE/QATESTEDGE i sprawdź obecność w CSV. Zmień tylko „Nazwa w zestawieniach” z „Płyta” na „Korpus roboczy”. Kolor i grubość nie zmieniają się, ale CSV przechodzi na WDCWIOLAM0295/SIGOBRABS1119. Nadpisanie zostało pod starą nazwą.

**Sugestia dla Claude’a:** Utrzymywać nadpisane kody dla tożsamości materiału niezależnie od etykiety, albo wyświetlić skutki przed użyciem innej pozycji.

---

### N352 [P3] — OTWARTE: Przycisk korekty szczeliny nad przegrodą pogarsza problem

**Odtworzenie i wynik:** Korpus 1100 × 720 × 560 z dwiema kolumnami i drzwiami nakładanymi. Nałożenie na przegrodę 4 mm przy płycie 18 mm: uwaga o szczelinie 10 mm, góra zakresu 5 mm. Jedna z proponowanych akcji „Zmniejsz nałożenie do 3 mm” zwiększa szczelinę do 12 mm i ostrzeżenie pozostaje.

**Sugestia dla Claude’a:** Oceniać proponowane wartości na rzeczywistym wymiarze; nie oferować naprawy, która pogarsza błąd.

---

### N353 [P2] — OTWARTE: Nowa szuflada dostaje uchwyt mimo ustawienia „podfrez zamiast uchwytu”

**Odtworzenie i wynik:** Szafka 580 × 720 × 560, V-BOX, podfrez 25 mm zamiast uchwytu i jedna szuflada bez uchwytu. Kliknij „+ szuflada”. Oba fronty dostają podfrez, ale nowa szuflada dziedziczy domyślny uchwyt i zamówienie/PDF dodają 1 uchwyt bez zmiany trybu.

**Sugestia dla Claude’a:** W nowej szufladzie dziedziczyć tryb bez uchwytu, pozostawiając użytkownikowi możliwość jawnego włączenia.

---

### N354 [P1] — OTWARTE: Wyczyszczenie pola wysokości zapisuje cały ciąg z szafkami o wysokości 1 mm

**Odtworzenie i wynik:** Ciąg z trzema szafkami H720 i obok niezależna H720. W Technicznym → Ciąg meblowy → Wysokość i głębokość wyczyść wspólną wysokość i naciśnij Tab, bez wpisania zastępstwa. Zapis przyjmuje [1,1,1,720]; poza ostrzeżeniami CSV ma front −5 i HDF −1. Główny błąd to masowe zastosowanie pustej edycji.

**Sugestia dla Claude’a:** Traktować pustą wartość jako niezakończoną edycję i nie zmieniać szafek, dopóki użytkownik nie potwierdzi ważnego wymiaru.

---

### N355 [P2] — OTWARTE: Import nie utrzymuje powiązań szafek, jeśli identyfikator ciągu jest liczbą

**Odtworzenie i wynik:** Wczytaj syntetyczny projekt z bieżącą geometrią, jednym `id:12` i trzema szafkami wskazującymi `runId:12`. Import zgłasza sukces, normalizuje identyfikator ciągu do tekstu, lecz zapisuje wszystkie szafki jako wolnostojące. Kontrola z identyfikatorem i odwołaniem zapisanym jako tekst jest poprawna.

**Sugestia dla Claude’a:** Normalizować oba końce powiązania albo jawnie odrzucić format danych zamiast tracić przynależność.

---

### N356 [P2] — OTWARTE: Zmiana słojów i okleiny wypełnienia przesuwnego nie zmienia zamówienia

**Odtworzenie i wynik:** Techniczny, szafa przesuwna Sonoma 1800 × 2200 z dwoma skrzydłami. Przy wypełnieniu 2121 × 861 kliknij „w poprzek” i włącz „przód 2121”. Nadpisania są w projekcie, ale wybór nadal wygląda na „wzdłuż”, oklejanie i trzy pobrane CSV są identyczne.

**Sugestia dla Claude’a:** Uwzględnić obie ręczne zmiany w formatach drzwi przesuwnych albo wyłączyć niedziałające kontrolki ze wskazaniem powodu.

---

### N357 [P1] — OTWARTE: Lista zamawia tory 6000 mm z instrukcją „dociąć do 6464 mm”

**Odtworzenie i wynik:** Szafa przesuwna W6500 H2400, cztery skrzydła, światło 6464 mm. Uwagi poprawnie podają limit 6000 i zakaz łączenia. Lista mimo to zamawia po 1 × 6000 toru górnego, dolnego i maskownicy, z tekstem „dociąć do 6464 mm”. To zamówienie niemożliwe, niezależne od przycisku podziału N265.

**Sugestia dla Claude’a:** Oznaczyć pozycje niedostępne i nie przedstawiać ich jako nadających się do zamówienia przy niemożliwym świetle.

---

### N358 [P2] — OTWARTE: Kreator narożnika nie mieści się na mobilnym ekranie w poziomie

**Odtworzenie i wynik:** Techniczny, okno 667 × 320, na istniejącej ścianie wybierz „+ nowy ciąg”. Dialog obejmuje y=−108…428, a „Utwórz ciąg” jest poza ekranem na y=382…412. Przewijanie przesuwa wyłącznie edytor pod dialogiem, nie umożliwiając utworzenia ciągu. To inny dialog niż „Nowy projekt”.

**Sugestia dla Claude’a:** Dostosować wysokość kreatora narożnika do viewportu i umieścić akcje wewnątrz przewijanej lub stale widocznej części.

---

### N359 [P3] — OTWARTE: Czytnik widzi tę samą nazwę dla „przeczytane” i „przywróć” przy uwagach

**Odtworzenie i wynik:** Oznacz uwagę jako odczytaną, rozwiń przeczytane i sprawdź odwrotną akcję. Przy obu operacjach nazwa kontrolki dla czytnika brzmi tylko „✓”, mimo różnych tooltipów.

**Sugestia dla Claude’a:** Nadać jednoznaczne, różne etykiety i powiązać je z konkretną uwagą.

---

### N360 [P2] — OTWARTE: Dwie odmienne formatki mogą mieć bajt w bajt identyczne opisy w CSV

**Odtworzenie i wynik:** Dwie ręczne 390 × 170 nazwane „Maskownica dekoracyjna prawa nad wysoką zabudową kuchenną — NAD OKNEM” i analogicznie „POD OKNEM”, w tej samej szafce. PDF zachowuje końcówki. CSV ucina oba opisy i Info2 w tym samym miejscu; całe dwa wiersze mają identyczne bajty, mimo komunikatu „cała nazwa w Info2”. Inne pole i źródło niż N192.

**Sugestia dla Claude’a:** Zachować rozróżniający stały identyfikator lub końcówkę w limitach kolumn, a komunikat dostosować do faktycznego skrócenia.

---

### N361 [P2] — OTWARTE: Plan kołków półki dopuszcza nachodzące otwory i wiercenie na samej krawędzi

**Odtworzenie i wynik:** Szafka 580 × 720 × 120 z półką ruchomą. Ustaw kołki 59 mm od przodu i tyłu. PDF daje osie Ø5 na 59 i 61 mm na każdym boku, otwory nachodzą o 3 mm; brak uwagi o kołkach. Kontrola 50/50 daje 50 i 70. Drugi przypadek: D560, ustaw 0/0, wtedy osie przypadają dokładnie na 0 i 560 mm.

**Sugestia dla Claude’a:** Sprawdzać pełną średnicę od krawędzi i odstęp między osiami przed wydrukiem; oba przykłady to jedna walidacja.

---

## Kolejne 100 błędów, partia 4 — 332–350

**Wersja odtwarzania:** main `695f13a3487572f2d15a72b14a2f92c217926974`. Lokalna, syntetyczna próba; nie składano zamówień ani nie testowano montażu fizycznie.

### N332 [P1] — OTWARTE: Edycja wysokości sufitu dla góry nie zmienia sprawdzenia kolizji

**Odtworzenie i wynik:** Na ścianie z połączonym dołem i górą obie wysokości pomieszczenia początkowo 2600. W Technicznym na górnym ciągu wpisz 1400. Pole i dane góry pokazują 1400, ale uwagi dalej używają wartości dołu 2600 i podają 1030 mm wolnego. Faktyczna góra na 1570 przekracza nowy sufit o 170. Kontrola: ustawienie 1400 w obu wpisach pokazuje kolizję.

**Sugestia dla Claude’a:** Wysokość fizycznej ściany trzymać w jednym miejscu i spójnie odczytywać, nie przyjmować po cichu większej wartości.

---

### N333 [P1] — OTWARTE: Sugerowana blenda do sufitu potrafi wprowadzić kolizję, której wcześniej nie było

**Odtworzenie i wynik:** Na ścianie H1080 górna zabudowa kończy się na 1070 mm, a prześwit nad dołem już wynosi 0. Użyj „Blenda 100 mm do sufitu — szafki górne niżej”. Nie ma miejsca na obniżenie, ale program dodaje pełną blendę 100 mm i kończy na 1170, 90 mm ponad sufitem.

**Sugestia dla Claude’a:** Przed dodaniem blendy sprawdzić możliwe obniżenie i realną przestrzeń; zaproponować niższą lub nie zmieniać projektu.

---

### N334 [P1] — OTWARTE: Wyłączenie wspólnego wieńca tworzy osobny wieniec w szafce, która go nie miała

**Odtworzenie i wynik:** W ciągu jest szafka 600 × 720 × 560 z oboma złączami góry „bez wieńca”, CSV nie ma wieńca, boki 720 × 560. Włącz i wyłącz „Wspólny wieniec z płyty na całym ciągu”. Ciąg pozostaje, ale aplikacja zachowuje górne złącza nakładane, skraca boki do 702 i dodaje wieniec 600 × 560. To odrębne od rozwiązania całego ciągu N239.

**Sugestia dla Claude’a:** Zachować poprzednią konstrukcję szafek i przywracać ją po wyłączeniu wspólnego elementu.

---

### N335 [P3] — CZYTELNOŚĆ PDF: Instrukcja prawej półki wymaga przeliczenia otworów z układu całej szafki

**Odtworzenie i wynik:** Korpus 1160 × 840 × 560 z dwiema kolumnami. W prawej dolna klapa do góry z dwoma podnośnikami, nad nią półka stała na granicy światła 410 mm, góra otwarta. Zamówiona półka ma 553 × 560. PDF w instrukcji półki podaje 664 i 1040 mm i jawnie definiuje punkt odniesienia: od wewnętrznej strony lewego boku szafki. To nie są odległości od krawędzi półki ani dowód otworów poza płytą. Po przeliczeniu na układ półki odpowiadają 84 i 460 mm. Przy pracy z odłączoną płytą instrukcja wymaga ręcznego przeliczenia.

**Sugestia dla Claude’a:** Podawać wymiar lokalny konkretnej półki wraz z podpisem punktu odniesienia; wymiar globalny opcjonalnie zachować na rysunku całej szafki.

---

### N336 [P1] — OTWARTE: Ta sama pozycja wzmocnienia powoduje inną kontrolę zawiasu zależnie od strony wpisu

**Odtworzenie i wynik:** Korpus 580 × 720 × 560, jedne lewe drzwi i dolne wzmocnienie pionowe 120 mm. „Od tyłu” 520 lub „od lica” 22 daje tę samą geometrię z=22–40, y=18–138 i konfirmaty 31 mm od frontu. Tylko druga opcja zgłasza kolizję i przesuwa dolny zawias z 103 do 196 mm. Pierwsza pozostawia kolizję bez uwagi.

**Sugestia dla Claude’a:** Sprawdzać znormalizowane położenie w rzeczywistej geometrii bez względu na stronę odczytu.

---

### N337 [P2] — OTWARTE: Rozkrój kupuje dwa arkusze dla sześciu formatek mieszczących się na jednym bez obrotu

**Odtworzenie i wynik:** Własny arkusz 1000 × 800, obszar użytkowy 961,2 × 761,2. Przy wymuszonym usłojeniu formatki 120×202, 178×202, 143×555, 155×555, 656×121 i 656×636 zajmują dwa arkusze. Poprawny układ przy rzazie 3 mm ma początki (0,0), (123,0), (0,205), (146,205), (304,0), (304,124), mieści się w 960 × 760 mm i nie zmienia usłojenia.

**Sugestia dla Claude’a:** Przed dodatkowym zakupem próbować przynajmniej jednej alternatywnej kolejności cięć.

---

### N338 [P2] — OTWARTE: Długie etykiety zachodzą na sąsiednią formatkę i są obcinane w wydruku rozkroju

**Odtworzenie i wynik:** Dwie 390 × 170 obok siebie z nazwami „Maskownica kuchenna prawa pod zabudowę z gniazdkiem” oraz „Wypełnienie szerokie pod okap wiszący prawa strona”. W PDF etykieta pierwszej zajmuje x=−271…661 zamiast 0…390, druga 167…1009 zamiast 393…783; ujemna część zostaje obcięta przez SVG. Osobne od drobnych napisów PDF-1.

**Sugestia dla Claude’a:** Mierzyć czytelność i szerokość każdej etykiety względem jej pola; zastosować zawijanie, skrót albo identyfikator z legendą.

---

### N339 [P2] — OTWARTE: Strzałka w liście pomieszczeń od razu przenosi szafkę przed zatwierdzeniem

**Odtworzenie i wynik:** Techniczny, trzy pokoje: bieżący, Sypialnia, Kuchnia. Z fokusem na zwiniętym „Przenieś do pomieszczenia” naciśnij tylko strzałkę w dół bez Enter. Szafka zapisuje się w Sypialni i zmienia się lista, zanim można przejść do Kuchni.

**Sugestia dla Claude’a:** Rozdzielić wybór pokoju od zatwierdzenia przenosin.

---

### N340 [P2] — OTWARTE: Dwie przeciwległe krawędzie mają identyczny opis, ale zmieniają różne pola CSV

**Odtworzenie i wynik:** W standardowym wierszu Dno/wieniec są dwa przyciski „bok 560” z identycznym tytułem i wyglądem. Osobne próby dodają kod SIGOBRABS1119 wyłącznie do dwóch różnych pól CSV. Nie da się poznać z opisu, który dotyczy której krawędzi.

**Sugestia dla Claude’a:** Rozróżnić strony opisem lub ikoną powiązaną z orientacją rysunku i z kolejnością w CSV.

---

### N341 [P3] — OTWARTE: Informacja o zapisaniu pliku nie pojawia się jako komunikat dla czytnika

**Odtworzenie i wynik:** Pobranie „Zapisz do pliku” działa, po nim pokazuje się „zapisano plik QA.json” w zwykłym elemencie tekstowym. Nie ma `role=status`, alertu, aktywnego regionu ani przeniesienia fokusu, więc stan operacji nie jest automatycznie komunikowany.

**Sugestia dla Claude’a:** Ogłaszać wynik pobrania dostępnym statusem, także przy błędzie.

---

### N342 [P2] — OTWARTE: Cofnięcie pojedynczego przeciągnięcia sprzętu przywraca tylko połowę operacji

**Odtworzenie i wynik:** Po jednym rzeczywistym przeciągnięciu piekarnika z szafki źródłowej do drugiej pojedyncze Ctrl+Z nie odtwarza stanu początkowego. Potwierdzone także po ruchu do pustej kolumny. Kolejne cofnięcie jest konieczne, ale przegląd nie ustala stałej liczby kroków dla wszystkich wariantów. Dotyczy atomowości historii, odrębnie od nadpisywania zajętej kolumny.

**Sugestia dla Claude’a:** Zapis ruchu obu szafek w jednej transakcji historii i test jednego Ctrl+Z.

---

### N343 [P3] — OTWARTE: Edytor półki bez wyjaśnienia zamienia wpisane 900 mm na 606 mm

**Odtworzenie i wynik:** W Makiecie zakładka „Półki” → dwuklik półki. Dolne/górne światło jest 200/466. Wpisz 900 mm i kliknij OK: okno znika, model zapisuje 606, a po ponownym otwarciu widnieje 606/60 mm bez informacji o zmianie.

**Sugestia dla Claude’a:** Pokazywać zakres i zgłosić przekroczenie przed potwierdzeniem; nie ukrywać korekty wymiaru.

---

### N344 [P2] — OTWARTE: Po anulowaniu dotykowego przeciągania przeszkody podgląd zostaje aktywny

**Odtworzenie i wynik:** Makieta szczegółowa/Kolizje: chwyć przeszkodę ściany zapisaną na (80,120), przesuń i wykonaj systemowe anulowanie dotyku. Dane pozostają 80/120, ale SVG nadal pokazuje przestawioną przeszkodę; następujący zwykły ruch myszy bez kliknięcia dalej ją przesuwa. Odrębne od zapisanego anulowania szerokości N245.

**Sugestia dla Claude’a:** Czyścić bieżący gest i odtwarzać rysunek zapisanej pozycji również na pointercancel.

---

### N345 [P2] — OTWARTE: Wyrównanie półek do sąsiedniej kolumny zmienia liczbę i położenie drążków

**Odtworzenie i wynik:** Szafa 1150 × 1900 × 560, lewa z trzema światłami 510, 530 i auto oraz drążkami w 1 i 2, prawa z 555, 575 i auto. Makieta → Półki → kolumna 1 → „równo z kol. 2”. Półki się wyrównują, ale dwa drążki zmieniają się w jeden w otworze 3 bez informacji.

**Sugestia dla Claude’a:** Modyfikować tylko półki; zachować przypisanie drążków do wnęk albo jawnie zapowiedzieć zmianę.

---

### N346 [P1] — OTWARTE: Cofnięta przegroda dostaje dwa otwory prowadnicy całkowicie poza płytą

**Odtworzenie i wynik:** Korpus 1100 × 450 × 560, dwie kolumny, lewa z V-BOX NL400. Cofnij przegrodę od frontu o 480; ma tylko 80 mm głębokości. PDF daje dwa punkty −443 i −251 mm od jej przedniej krawędzi, a program nadal zamawia prowadnicę i radzi wydłużyć ją do 550. Przy braku cofnięcia punkty 37 i 229.

**Sugestia dla Claude’a:** Dobierać prowadnicę z uwzględnieniem obu faktycznych płyt nośnych i wstrzymać instrukcję przy niedostatecznej przegrodzie.

---

### N347 [P2] — OTWARTE: W zbyt płytkiej szafce PDF drukuje wiercenia prowadnicy o długości zero

**Odtworzenie i wynik:** Korpus 580 × 720 × 150 z jedną szufladą, automatyczna długość. Uwagi poprawnie podają za małą głębokość i w okuciach nie ma prowadnicy, ale PDF V-BOX nadal drukuje otwory 37 i 133 mm po obu stronach z dopiskiem „NL 0”.

**Sugestia dla Claude’a:** Nie generować wierceń, gdy nie istnieje dopasowana prowadnica; w PDF zostawić jasny błąd.

---

### N348 [P2] — OTWARTE: „Popraw głębokość” z Makiety kieruje do niewidocznego pola

**Odtworzenie i wynik:** Szafka 640 × 720 × 70, ostrzeżenie o małej głębokości. W obu Makietach klik „Popraw głębokość” pozostawia fokus na przycisku, bo pole techniczne jest ukryte. W Technicznym ten sam przycisk poprawnie ustawia fokus w widocznym polu liczbowym.

**Sugestia dla Claude’a:** Otworzyć panel z widoczną edycją głębokości lub jawnie przełączyć tryb.

---

### N349 [P3] — OTWARTE: Pola kolorów korpusu i pleców nie mają nazw dla czytnika

**Odtworzenie i wynik:** Techniczny → Płyty. Próbki korpusu i pleców dla czytnika pojawiają się jako dwa niedające się odróżnić pola tekstowe, oba z takim samym aktualnym kodem koloru; brak etykiet programowych.

**Sugestia dla Claude’a:** Nadać każdemu polu nazwę zawierającą konkretny rodzaj materiału.

---

### N350 [P2] — OTWARTE: Czytnik nie rozróżnia materiałów w panelu eksportu Kornera

**Odtworzenie i wynik:** W „Eksport do Korner Go” przejdź klawiszem Tab po wierszach HDF i Sonoma. Oba przełączniki eksportu są nienazwane, a różne pola kodu są odczytywane z tą samą podpowiedzią `np. WDCWIOLAM0263`. Zmiany dotyczą różnych rzeczywistych zamówień.

**Sugestia dla Claude’a:** Połączyć programowe nazwy pól i przełączników z materiałem w odpowiednim wierszu.

---

## Kolejne 100 błędów, partia 3 — 308–331

**Wersja odtwarzania:** main `695f13a3487572f2d15a72b14a2f92c217926974`. Lokalna, syntetyczna próba; nie składano zamówień ani nie testowano montażu fizycznie.

### N308 [P1] — OTWARTE: Instrukcja umieszcza górną krawędź zawieszki 18 mm nad obniżoną przegrodą

**Odtworzenie i wynik:** Wisząca szafka 1300 × 420 × 560 z dwiema kolumnami, przegroda „niższa o płytę” i górne poziome wzmocnienie. PDF zamawia przegrodę 366 × 560, lecz pokazuje wysokość górnej krawędzi zawieszki 384 mm od dołu (instrukcja: dwa wkręty od wewnątrz, bez wiercenia). To nie jest oś otworu. Niezgodność wysokości z obrysem przegrody nie dostaje ostrzeżenia.

**Sugestia dla Claude’a:** Nie przypisywać zawieszki do krótkiej przegrody bez sprawdzenia położenia mocowania; dobrać faktycznie dostępną płytę.

---

### N309 [P2] — OTWARTE: Korpus o głębokości 35 mm dostaje zawieszkę wymagającą 47,5 mm

**Odtworzenie i wynik:** Wisząca szafka H420, D35. Program każe ręcznie dociąć bok do 35 mm i drukuje zawieszkę z odsunięciem 10 mm od tyłu i korpusem okucia 37,5 mm, czyli 47,5 mm łącznie. Nie ostrzega o braku miejsca na zawieszkę.

**Sugestia dla Claude’a:** Walidować obrys okucia na rzeczywistym wymiarze po docięciu, nie na zaokrąglonym wymiarze zamawianym.

---

### N310 [P2] — OTWARTE: Opcja uwzględnienia pleców w głębokości używa globalnej zamiast rzeczywistej grubości

**Odtworzenie i wynik:** Korpus 900 × 720 × 560, zaznacz „Podana głębokość zawiera plecy”, globalnie HDF, lecz dla obu kolumn ustaw plecy z płyty 18 mm. Korpus ma głębokość 557, a po dodaniu pleców całość 575 zamiast 560. Kontrola: bez pleców w obu kolumnach jest tylko 557. Brak uwagi.

**Sugestia dla Claude’a:** Obliczać odsadzenie według pleców faktycznie użytych w kolumnach, sprawdzić wynikowy wymiar łącznie.

---

### N311 [P2] — OTWARTE: Wpisany podział frontów lodówki jest samoczynnie obcięty o 12 mm

**Odtworzenie i wynik:** Lodówka zamontowana na stałe, korpus 600 × 1816 × 570, dwa fronty. W polu modelu wpisz dolny 1760 mm. PDF zamawia dolny 1748 mm i górny 60 mm; nie ma komunikatu o zmianie podziału, tylko informacja o mocowaniu.

**Sugestia dla Claude’a:** Jawnie walidować oba wymiary lub pokazać korektę i wymagać potwierdzenia przed użyciem w zamówieniu.

---

### N312 [P2] — OTWARTE: „Do sufitu” przemieszcza górną zabudowę, choć dopasowanie jest niemożliwe

**Odtworzenie i wynik:** Połączone piętra: blat na 858 mm, górne korpusy 720 mm, sufit 1500 mm. Użyj „do sufitu (1500)”. Program zapisuje prześwit 0, obniża początek z 1408 do 858 i zostawia górę na 1578 mm, nadal 78 mm ponad sufitem.

**Sugestia dla Claude’a:** Przed zastosowaniem sprawdzić wykonalność; zaproponować niższą szafkę albo podać, że nie da się ustawić bez zmiany wysokości.

---

### N313 [P2] — OTWARTE: Odczyt wysokości górnego ciągu nie uwzględnia wyższej szafki

**Odtworzenie i wynik:** Górny ciąg ma wartość referencyjną 720 mm i wysokość montażu 1408, jedna jego szafka ma 895 mm. Pole „góra szafek górnych od podłogi — cały ciąg” pokazuje 2128 mm, choć najwyższa szafka sięga 2303 mm.

**Sugestia dla Claude’a:** Etykietować wysokość referencyjną albo raportować rzeczywisty maksymalny obrys oraz jego różnicę.

---

### N314 [P2] — OTWARTE: Pole góry górnego ciągu pokazuje odrzucony wymiar jako aktualny

**Odtworzenie i wynik:** Pole góry pokazuje 2128 mm. Wpisz 10 i zatwierdź Enterem. Nadal widać 10, mimo że model pozostał na 720 mm wysokości korpusu i brak błędu. F5 przywraca 2128.

**Sugestia dla Claude’a:** Po odrzuconym wpisie przywrócić rzeczywisty wymiar i pokazać przyczynę.

---

### N315 [P2] — OTWARTE: Kreator projektu na telefonie w poziomie ucina przycisk Anuluj

**Odtworzenie i wynik:** Przy 667 × 320 „Nowy projekt” otwiera okno o wysokości 420 px obejmujące y=−50…370. Nagłówek i Anuluj są poza ekranem; próba przewijania nie zmienia położenia. To problem dopasowania panelu, odrębny od pułapki fokusu N270.

**Sugestia dla Claude’a:** Ograniczyć wysokość okna do viewportu i umożliwić wewnętrzne przewijanie, z zawsze dostępnymi akcjami.

---

### N316 [P3] — OTWARTE: Przełączniki rysunku nie ujawniają czytnikowi wybranego stanu

**Odtworzenie i wynik:** W Technicznym przełącz „Zamk.” na „Z boku”. Klasa i wygląd zaznaczenia zmieniają się, ale dostępnościowe reprezentacje sześciu przycisków są identyczne i żadna nie podaje aktywnego trybu. To wspólny wzorzec komponentu segmentów.

**Sugestia dla Claude’a:** Udostępnić wybrany stan przez aria-pressed lub poprawnie zbudowaną grupę opcji.

---

### N317 [P2] — OTWARTE: Pełny ekran rysunku w niskim oknie daje SVG o wysokości 0

**Odtworzenie i wynik:** W oknie 820 × 220 zwykły rysunek techniczny ma SVG wysokości 396 px. Po kliknięciu „Pełny ekran” obiekt ma 0 px, ponieważ limit `100vh−230px` staje się zerem.

**Sugestia dla Claude’a:** Zachować minimalną przestrzeń na rysunek albo przeorganizować paski w niskim oknie.

---

### N318 [P3] — OTWARTE: Niezależny nowy projekt dziedziczy powiększenie starego rysunku

**Odtworzenie i wynik:** W Technicznym ustaw 150%, potem „Nowy projekt” → „Pusta szafka”. Pierwszy rysunek odziedziczy 150% i stary obszar dopasowania; opis produktu przewiduje domyślne „Dopasuj” dla nowego rysunku.

**Sugestia dla Claude’a:** Trzymać powiększenie na tożsamość projektu/szafki lub resetować do Dopasuj po zastąpieniu projektu.

---

### N319 [P3] — OTWARTE: Przycisk „+” po skalowaniu rolką przeskakuje poziom powiększenia

**Odtworzenie i wynik:** Użyj Ctrl z rolką do poziomu 110%; kliknięcie „+” podnosi do 150%, pomijając przewidziane 125%.

**Sugestia dla Claude’a:** Wybierać pierwszy kolejny próg wyższy od bieżącego, bez dodatkowego przesunięcia indeksu.

---

### N320 [P2] — OTWARTE: Ustawienie poziomu montażu górnego ciągu zapisuje liczbę, lecz nie rusza rysunku

**Odtworzenie i wynik:** Na ścianie z powiązanym dołem 720 i górą 350, prześwit 500 mm, Techniczny → Ciąg meblowy → Poziom montażu górnego ustaw z 1220 na 2540. Pole i projekt przyjmują zmianę, ale współrzędne oraz viewBox rysunku Całość są takie same. Kontrola: zwiększenie prześwitu o 300 przesuwa górę o 300.

**Sugestia dla Claude’a:** Pokazywać skuteczną wysokość wynikającą z prześwitu albo przeliczać prześwit przy zmianie poziomu montażu.

---

### N321 [P2] — OTWARTE: Kolejność własnych kawałków wymusza zakup arkusza, chociaż obie formatki mają miejsce

**Odtworzenie i wynik:** Własna płyta 2350 × 1200 za 511 zł, ręczne elementy 900 × 500 i 720 × 620, posiadane kawałki 1000 × 800 i 900 × 500. Plan tnie 900 × 500 z większego kawałka i planuje dokupienie pełnego arkusza dla 720 × 620. Próby potwierdzają, że formatka 900 × 500 mieści się na kawałku 900 × 500, a formatka 720 × 620 na 1000 × 800. Nie składano rzeczywistego zamówienia.

**Sugestia dla Claude’a:** Przydzielać ciasno dopasowane kawałki najpierw lub porównywać kilka kolejności, z priorytetem liczby kupowanych arkuszy.

---

### N322 [P2] — OTWARTE: „HDF jak korpus” przejmuje obcy dekor i usuwa domyślny kod HDF

**Odtworzenie i wynik:** Korpus z własnej płyty w kolorze Sonoma o nazwie „Egger QC36”, plecy białe ze sprawnym WDCHDFLAK0001. Kliknij „HDF jak korpus”. HDF przejmuje nazwę handlową płyty laminowanej, a CSV zapisuje zwykłe „HDF” bez kodu lub propozycji dostępnej Sonoma. To osobne od zakresu tej akcji i rozmiaru arkusza.

**Sugestia dla Claude’a:** Dopasowywać kolor w rodzinie HDF, użyć prawidłowej pozycji katalogowej lub poprosić o wybór zamiast kopiować dekor laminatu.

---

### N323 [P2] — OTWARTE: Dwa odrębne otwory blatu uznane są za nakładające się

**Odtworzenie i wynik:** Blat 900 × 600, dwa wycięcia 220 × 180 z tym samym X=340, 50 i 330 mm od frontu. Rysunki i PDF pokazują 100 mm prześwitu głębokości, jednak „Uwagi” twierdzą, że otwory zachodzą na siebie o 220 mm i sugerują przesunięcie w bok.

**Sugestia dla Claude’a:** Sprawdzać przecięcie w dwóch kierunkach, nie tylko wspólne X.

---

### N324 [P1] — OTWARTE: Obrócona formatka ma odbity zamiast obróconego otworu na wydruku rozkroju

**Odtworzenie i wynik:** Formatka 614 × 560 z prostokątnym otworem 80 × 60, w punkcie (12 od lewej, 120 od tyłu), musi się obrócić na arkuszu 600 × 700. Pozycja z symbolem ↻ i wymiarem 560 × 614 pokazuje punkt lokalny (120,12), co jedynie zamienia osie. Rzeczywiste obroty dają (380,12) albo (120,522) w tej konwencji.

**Sugestia dla Claude’a:** Stosować właściwy obrót razem z przesunięciem względem krawędzi. Sprawdzić niesymetryczne położenie w wydruku; nie dodawać danych CNC do CSV.

---

### N325 [P2] — OTWARTE: PDF samodzielnej zmywarki nie zawiera tabeli zamawianego frontu

**Odtworzenie i wynik:** Projekt tylko z jedną zintegrowaną zmywarką 600 lub 450 mm, bez wspólnego blatu. Aplikacja i rzeczywisty CSV pokazują „Front zmywarki” 814 × 596 lub 814 × 446. PDF rysuje rozkrój, ale nie ma tabeli zamówienia z tym frontem.

**Sugestia dla Claude’a:** Pokazać sekcję formatek także w raportach z pojedynczym urządzeniem bez osobnej tabeli korpusu.

---

### N326 [P1] — OTWARTE: Rozkrój sam przesuwa za duże wycięcie blatu do innej pozycji

**Odtworzenie i wynik:** Blat 900 × 600, wycięcie 220 × 460 ustawione 200 mm od przodu. Uwagi poprawnie podają przekroczenie tyłu o 60 mm, lecz plan ekranowy i PDF obcinają pozycję początku do 0 od tyłu, czyli przesuwają całe wycięcie na 140 mm od przodu. Rysunek nie sygnalizuje przesunięcia.

**Sugestia dla Claude’a:** Nie przesuwać obróbki bez zgody; pokazać rzeczywistą geometrię jako niepoprawną lub wykluczyć ją z planu z widoczną uwagą.

---

### N327 [P2] — OTWARTE: Klawiszowy awaryjny wydruk daje edytor zamiast raportu produkcyjnego

**Odtworzenie i wynik:** Przeglądarkowe Ctrl+P drukuje surowy interfejs z paskiem, polami i ostrzeżeniami, bez sekcji raportu PDF. W tej samej próbie przycisk „Zestawienie PDF” tworzy pięć stron raportu. Komunikat błędu własnego przycisku poleca Ctrl+P jako zastępstwo, ale wynik nie jest równoważny.

**Sugestia dla Claude’a:** Zapewnić ten sam dedykowany układ druku w ścieżce awaryjnej lub wskazywać prawdziwy sposób odzyskania raportu.

---

### N328 [P2] — OTWARTE: W otwartych „Wszystkich opcjach” klawiatura duplikuje szafkę pod panelem

**Odtworzenie i wynik:** Makieta szczegółowa → „Wszystkie opcje”. Esc nie zamyka panelu. Tab przechodzi za niego do „Kopiuj obok”; Enter faktycznie zapisuje trzecią szafkę obok dwóch poprzednich, a panel nadal jest otwarty. Odrębny panel i operacja od formularza „Nowy projekt” N270.

**Sugestia dla Claude’a:** Ograniczyć fokus do otwartego panelu, zablokować elementy pod spodem i obsłużyć Esc.

---

### N329 [P2] — OTWARTE: Przemianowanie górnego ciągu zostawia różne nazwy dla tego samego elementu

**Odtworzenie i wynik:** W Technicznym ustaw własną „Nazwa ciągu” powiązanej góry na „Górne osobno”. Pole „Należy do ciągu” pokazuje tę nazwę, a pasek „Ściana 1 — ciąg górny”. Zmiana dolnej nazwy na „Szafa dzienna” aktualizuje tylko napis w pasku. Obie nazwy odnoszą się do jednego ciągu.

**Sugestia dla Claude’a:** Ustalić jeden model nazewnictwa: własna nazwa górnego w obu miejscach lub wspólna nazwa ściany bez odrębnej edycji.

---

### N330 [P2] — OTWARTE: Wycena szafy przesuwnej wygląda na pełną mimo brakujących cen okuć

**Odtworzenie i wynik:** Szafa NOVO S 1650 × 2140 × 600, dwa skrzydła. Dziewięć wymaganych produktów (tor górny GTV i tor dolny EVO, wózki, rączki, pozycjonery itd.) ma dodatnie ilości, puste pola i cenę domyślną 0/„—”. Wycena wyświetla „Razem” jak pełny koszt bez uwagi o tych brakach.

**Sugestia dla Claude’a:** Odróżniać brak ceny od ceny 0, pokazywać liczbę niepoliczonych pozycji i oznaczać sumę jako niepełną.

---

### N331 [P2] — OTWARTE: Etykieta obrzeża wszystkich blatów zależy od aktualnie zaznaczonej szafki

**Odtworzenie i wynik:** W jednym pokoju z blatami 28 i 38 mm arkusze są oddzielnie. Wycena ma jeden wiersz taśmy 2,68 mb, 17,90 zł. Sam wybór innej szafki podmienia zbiorczą etykietę z ABS 33 na ABS 43, bez zmiany zawartości zamówienia.

**Sugestia dla Claude’a:** Dzielić obrzeże według rzeczywistej grubości i typu każdej formatki, nie według aktywnej szafki.

---

## Kolejne 100 błędów, partia 2 — 288–307

**Wersja odtwarzania:** main `695f13a3487572f2d15a72b14a2f92c217926974`. Lokalna, syntetyczna próba; nie składano zamówień ani nie testowano montażu fizycznie.

### N288 [P2] — OTWARTE: Ujemna cena zawiasów pomniejsza wycenę bez ostrzeżenia

**Odtworzenie i wynik:** W Wycena obok 2 sztuk „Zawias wpuszczany” wpisz −70 zł. Pole ma minimum 0, ale przyjmuje wpis, zapisuje −140,00 zł w wierszu i odlicza od całości. Odrębne od N237 o przecinku i N234 o dwóch wariantach.

**Sugestia dla Claude’a:** Odrzucić ujemną cenę jednostkową albo wprowadzić jawny mechanizm rabatu i etykietę.

---

### N289 [P3] — OTWARTE: Suma wyświetlonych pozycji wyceny różni się od „Razem”

**Odtworzenie i wynik:** Jedna szafka 580 × 720 × 560 z frontem lakierowanym RAL 9003. Ustaw ceny obrzeża 20.01 oraz lakierni 300.01. Pozycje 5,488 m i 0,411 m² pokazują 109,81 i 123,30 zł; suma wszystkich widocznych pozycji to 727,11 zł, ale „Razem” wynosi 727,12 zł.

**Sugestia dla Claude’a:** Stosować jedną konwencję zaokrąglania kwot i sum albo jawnie pokazywać korektę zaokrąglenia.

---

### N290 [P3] — OTWARTE: Zwykła płyta o długości 4100 mm wywołuje zalecenie kupienia blatu

**Odtworzenie i wynik:** Własna płyta 4100 × 1000 mm, dwie ręczne formatki 2090 × 700 i 2070 × 700, bez blatu w projekcie. Rozkrój poprawnie liczy dwa arkusze tej płyty, ale ostrzeżenie nazywa ją „Blat” i twierdzi, że po skróceniu o 102 mm nie trzeba kupować kolejnego blatu.

**Sugestia dla Claude’a:** Rozpoznawać grupę po rodzaju materiału, nie po samym nominalnym wymiarze.

---

### N291 [P2] — OTWARTE: Przycisk zamknięcia w 3D nic nie robi na zakładce „Półki”

**Odtworzenie i wynik:** W obu Makietach otwórz 3D szafki z frontem i zakładkę „Półki”. Front otwiera się automatycznie; kliknij widoczne „otwarte”. Przycisk pozostaje w miejscu, rysunek i otwarcie drzwi są niezmienione.

**Sugestia dla Claude’a:** Pozwolić zamknąć front lub wyłączyć kontrolkę z wyjaśnieniem, dlaczego bieżący widok go wymusza.

---

### N292 [P2] — OTWARTE: Rzut boczny wolnostojącej nie pozwala jej zaznaczyć kliknięciem

**Odtworzenie i wynik:** W Makiecie przy wolnostojącej wybierz Szafka → Żadna i widok „Z boku”. Tekst podpowiada zaznaczenie szafki na rysunku. Kliknięcie widocznego korpusu go nie zaznacza.

**Sugestia dla Claude’a:** Podłączyć zaznaczenie także w bocznym rzucie pojedynczej szafki lub ukryć podpowiedź w tym widoku.

---

### N293 [P3] — OTWARTE: Przełącznik „Fronty” nie zmienia bocznego rzutu dwóch poziomów

**Odtworzenie i wynik:** W obu Makietach pokaż górny i dolny ciąg w rzucie „Z boku”. Przełącz „Fronty”. Zmienia się stan kontrolki, SVG jest identyczne i wyświetla front.

**Sugestia dla Claude’a:** Przekazać ustawienie widoczności do bocznego rzutu, albo nie pokazywać tu nieobsługiwanej opcji.

---

### N294 [P3] — OTWARTE: Przełącznik pomocniczego rzutu z góry jest aktywny, ale niczego nie pokazuje

**Odtworzenie i wynik:** W Makiecie wybierz tylko zaznaczoną szafkę i rzut przedni. Przełącznik pomocniczego „Z góry” jest dostępny i zmienia stan, ale liczba SVG zawsze wynosi 1 i pozostaje tylko rzut przedni.

**Sugestia dla Claude’a:** Wyświetlać pomocniczy rzut także dla pojedynczej szafki lub stosownie ukryć przełącznik.

---

### N295 [P1] — OTWARTE: Zbiorcze zamówienie zlewa dwa niezamienne zestawy TIP-ON

**Odtworzenie i wynik:** Projekt z szafką W800 z szufladą TANDEMBOX TIP-ON L1 (ustawienie testowe 30 kg, nie katalogowa nośność zestawu) i W600 z L5 65 kg. Indywidualne listy oraz PDF mają T60B3330 i T60B3560, synchronizatory 524 i 324 mm. Zbiorcza lista i PDF sprowadzają je do jednego wiersza „2 kpl.” bez obu wymiarów.

**Sugestia dla Claude’a:** Grupować zestawy według SKU i zachować dyspozycje cięcia dla każdego wariantu.

---

### N296 [P2] — OTWARTE: Plan zakupu listew montażowych kupuje 13 m zamiast mieszczących się 12 m

**Odtworzenie i wynik:** Dziesięć szafek z listwami do cięcia: 1200, 1000, 600, 400, 400, 400 oraz cztery razy 2000 mm. Program zamawia 13 m. W tej samej konwencji bez dodatkowego rzazu wystarczy 12 m: cztery pełne listwy, 1200+400+400 na 2 m oraz 1000 i 600+400 na osobnych listwach 1 m. Gdy usuwa się pełne sztuki, sam program znajduje ten układ 4 m dla reszty.

**Sugestia dla Claude’a:** Oddzielić odcinki równe długości kupowanej listwy przed rozwiązywaniem układu, albo poprawić heurystykę przy większej liczbie pozycji.

---

### N297 [P2] — OTWARTE: „HDF jak korpus” w uwadze jednej szafki zmienia plecy w drugim pokoju

**Odtworzenie i wynik:** Dwie szafki, biała w Kuchni i Wotan w Biurze, obie z plecami Sonoma. W ostrzeżeniu aktywnej kuchennej użyj „HDF jak korpus”. Zmienia HDF w obu pokojach, bez informacji o zakresie. „Zostaw” też zatwierdza w obu pokojach. Kod celowo stosuje obie akcje w całym projekcie; usterka dotyczy niewidocznego dla użytkownika zakresu, nie losowej zmiany stanu.

**Sugestia dla Claude’a:** Ograniczyć akcję do szafki lub jawnie zapytać o zakres projektu.

---

### N298 [P2] — OTWARTE: Stare potwierdzenie różnicy HDF zostaje po zmianie koloru korpusu

**Odtworzenie i wynik:** Potwierdź pozostawienie HDF Sonoma przy białym korpusie. Z palety zmień tylko korpus na czarny. Plecy nadal są Sonoma i różnica koloru jest nowa, lecz potwierdzenie pozostaje aktywne i uwaga się nie pojawia. Inny przypadek niż ukrywanie identycznego ostrzeżenia N212.

**Sugestia dla Claude’a:** Wiązać potwierdzenie z konkretną parą kolorów i unieważniać po faktycznej zmianie.

---

### N299 [P2] — OTWARTE: Zmiana nazwy korpusu odłącza płytę od jej arkusza i ceny

**Odtworzenie i wynik:** Gdy korpus ma własną płytę za 511 zł z arkuszem 2350 × 1200, zmień tylko widoczne pole nazwy materiału korpusu (nie nazwę pozycji w bibliotece). Płyta traci ID i format arkusza, zachowuje stary dekor, a wycena wraca do 240 zł i domyślnego formatu. To osobne od N235 o cenie po edycji nazwy w bibliotece.

**Sugestia dla Claude’a:** Rozdzielić lokalną etykietę od zmiany materiału lub przed odłączeniem wyświetlić skutki.

---

### N300 [P3] — OTWARTE: Formularz resztki uznaje 5 mm za poprawne, ale porzuca wpis bez komunikatu

**Odtworzenie i wynik:** W Rozkroju → własny kawałek wpisz 5 × 500 mm. Pole wskazuje minimum 1 i uznaje liczbę za poprawną, ale kliknięcie „Dodaj” niczego nie dodaje ani nie zgłasza błędu. Wewnętrzny próg to 10 mm.

**Sugestia dla Claude’a:** Stosować jedną granicę w polu i zapisie oraz wyświetlać powód odrzucenia.

---

### N301 [P2] — OTWARTE: Ujemna liczba sztuk resztki dodaje jeden nieistniejący kawałek

**Odtworzenie i wynik:** Dodaj własny kawałek 1000 × 700 i wpisz −3 sztuki. Zamiast odrzucić liczbę spoza minimum 1, aplikacja zapisuje jedną sztukę. Plan może na niej rozłożyć zamówione płyty.

**Sugestia dla Claude’a:** Wymagać dodatniej liczby całkowitej, nie uzupełniać zapasu automatycznie po błędzie.

---

### N302 [P2] — OTWARTE: Usunięcie własnej płyty z biblioteki ukrywa zachowane resztki tej płyty

**Odtworzenie i wynik:** Zapisz resztkę własnej płyty 1200 × 1100, na której plan umieszcza formatkę. Usuń używaną płytę przez „Usuń z listy” (opis zapewnia, że szafki zachowają nazwę i kolor). Resztka pozostaje w zapisanych danych pod usuniętym ID, lecz znika z UI i nie jest już używana.

**Sugestia dla Claude’a:** Pokazać zależne kawałki przed usunięciem lub zachować możliwość ich przypisania i edycji.

---

### N303 [P1] — OTWARTE: Przeciągnięcie piekarnika nad zajętą kolumną usuwa mikrofalę

**Odtworzenie i wynik:** Makieta, wszystkie wolnostojące. Źródłowa 640 × 1400 × 560 ma piekarnik w dolnej wnęce. Docelowa 1200 × 1400 × 560 ma na dole dwie kolumny: po lewej mikrofalę, po prawej wolne miejsce. Przeciągnij piekarnik dokładnie na mikrofalę. Zielony cel akceptuje ruch, piekarnik znika ze źródła, a mikrofala z projektu bez komunikatu.

**Sugestia dla Claude’a:** Sprawdzać zajętość faktycznie wybranej kolumny i nie zastępować sprzętu bez jawnej decyzji.

---

### N304 [P2] — OTWARTE: Makieta twierdzi, że jest 360 mm miejsca, choć górny ciąg wychodzi poza ścianę

**Odtworzenie i wynik:** Ściana 1000 mm, dolny ciąg 640 mm, górny ciąg 1200 mm. Makieta prosta i szczegółowa piszą „na ścianie wolne 360 mm długości”, także po wyborze górnego. Szczegółowy rysunek pokazuje 1200 zabudowy na 1000 ściany, bez komunikatu o górnym ciągu.

**Sugestia dla Claude’a:** Liczyć ograniczenia długości dla aktywnego piętra i ostrzegać o przekroczeniu w każdym.

---

### N305 [P3] — OTWARTE: Wyłączenie wymiarów z przodu dodaje nowy napis z wymiarami

**Odtworzenie i wynik:** W Makiecie szczegółowej z zaznaczoną szafką w rzucie przednim wyłącz same wysokości. Pojawia się nowy napis „640 × 720”, którego wcześniej nie było. Napis pozostaje również po wyłączeniu szerokości. To widok z przodu, nie przypadek dwóch innych rzutów z N241.

**Sugestia dla Claude’a:** Nie zastępować wyłączonych wymiarów etykietą, która ujawnia oba wyłączone wymiary.

---

### N306 [P2] — OTWARTE: Po dołączeniu drugiego pokoju wycena dwóch płyt scala ceny aż do odświeżenia

**Odtworzenie i wynik:** Dołącz jako nowe pomieszczenie plik z własną płytą 18 mm o tej samej nazwie „Ten sam opis”, ale innym ID i kolorze. Ceny płyt to 120 i 400 zł. Bezpośrednio po dołączeniu wycena łączy je w 2 × 120 = 240 zł. F5 przy tej samej geometrii rozróżnia nazwę „(2)” i wycenia 520 zł. Dotyczy obejścia mechanizmu N95 na ścieżce dołączenia, nie kolizji ID N197.

**Sugestia dla Claude’a:** Identyfikować arkusze w wycenie po ID i usuwać niejednoznaczność już podczas dołączania.

---

### N307 [P2] — OTWARTE: Włączenie wspólnego blatu nie ustawia zapowiedzianej pary wzmocnień

**Odtworzenie i wynik:** W dolnym ciągu z korpusem o zwykłym wieńcu i bez wzmocnień włącz „Blat roboczy na całym ciągu”. Opis mówi, że pod wspólnym blatem nie ma wieńca i jest para wzmocnień. W CSV nadal występują 2 × 564 × 560 jako „Dno / wieniec”, identycznie jak przed zmianą. Aplikacja ma osobną uwagę i przycisk usunięcia wieńca; zgłoszenie dotyczy niespójności opisu przełącznika z jego bezpośrednim skutkiem.

**Sugestia dla Claude’a:** Stosować tę samą uzgodnioną konfigurację pod blat przy włączaniu przełącznika i przy tworzeniu szafki w ciągu, lub ujawnić, co nie zostanie zmienione.

---

## Kolejne 100 błędów, partia 1 — 271–287

**Wersja odtwarzania:** main `695f13a3487572f2d15a72b14a2f92c217926974`. Lokalna, syntetyczna próba; nie składano zamówień ani nie testowano montażu fizycznie.

### N271 [P3] — OTWARTE: Wieniec na wolnostojącej szafce nie znika mimo wyłączenia

**Odtworzenie i wynik:** W obu Makietach dla wolnostojącej 640 × 720 × 560: „Z góry” → wyłącz „Wieniec”. Stan przycisku zmienia się, całe SVG pozostaje identyczne i wnętrze nadal jest zasłonięte.

**Sugestia dla Claude’a:** Podłączyć przełącznik do rzutu pojedynczej szafki i potwierdzić, że stan wyłączony odsłania wnętrze.

---

### N272 [P2] — OTWARTE: Makieta nadal pokazuje dawną szafkę po wybraniu „Żadna”

**Odtworzenie i wynik:** W obu Makietach wybierz „Tylko zaznaczona szafka”, potem menu „Szafka” → „Żadna”. Nagłówek pokazuje brak wybranej szafki i filtr zaznaczenia jednocześnie, ale poprzednia szafka wciąż jest jedyną na rysunku.

**Sugestia dla Claude’a:** Po odznaczeniu albo nie rysować żadnej szafki, albo jawnie przełączyć filtr na pomieszczenie.

---

### N273 [P3] — OTWARTE: Menu „Widok” ignoruje Escape i nawigację strzałkami

**Odtworzenie i wynik:** W obu Makietach ustaw fokus na „Widok” i naciśnij Enter. Lista pięciu opcji się otwiera. Escape niczego nie zamyka, a strzałka w dół nie przechodzi od przycisku do opcji.

**Sugestia dla Claude’a:** Wprowadzić standardową obsługę klawiatury listy: strzałki, Enter i Escape z powrotem fokusu.

---

### N274 [P2] — OTWARTE: Import z błędną zaznaczoną szafką może pozostawić pusty ekran

**Odtworzenie i wynik:** Do zdrowej aplikacji wczytaj poprawny poza polem `active` projekt: dla tego pola tekst `brak`. Podgląd oferuje „Zastąp”. Po zatwierdzeniu strona jest pusta (`reading 'cab'`); odświeżenie przywraca wcześniejszy autosave. Odrębne od N265, które występuje przy podziale w działającym edytorze.

**Sugestia dla Claude’a:** Walidować lub przywrócić poprawny indeks wybranej szafki przed zastąpieniem.

---

### N275 [P2] — OTWARTE: Dowolny JSON bez geometrii może zastąpić istniejący projekt

**Odtworzenie i wynik:** Wczytaj poprawny składniowo plik `{"name":"przypadkowy JSON","items":[{}]}`. Podgląd twierdzi, że zawiera szafkę; jawne kliknięcie „Zastąp” zapisuje wygenerowaną „Szafkę 1”. Plik nie zawierał żadnego opisu korpusu.

**Sugestia dla Claude’a:** Sprawdzać wymagane dane przed pokazaniem opcji zastąpienia; celową migrację starszych plików odróżnić od brakującego projektu.

---

### N276 [P3] — OTWARTE: Kreator kolejnego projektu zachowuje wymiary poprzedniego

**Odtworzenie i wynik:** Utwórz Kuchnię z szerokością ściany 3120 i sufitem 2540. Otwórz niezależny „Nowy projekt”, wybierz Pokój bez wpisania wymiarów. Pola nadal są wypełnione poprzednimi danymi i wymiary zapisują się w nowym projekcie.

**Sugestia dla Claude’a:** Inicjować formularz niezależnego projektu od pustych wartości albo udostępnić jawne „Użyj poprzednich wymiarów”.

---

### N277 [P1] — OTWARTE: Podział dużej szafy kopiuje ustawienia wnętrza i zmienia plan cięć drążka

**Odtworzenie i wynik:** Szafa przesuwna 6500 × 2400 × 600, cztery kolumny z 0, 1, 2 i 3 półkami oraz drążek wyłącznie w ostatniej. Przycisk „Podziel na dwie szafy” daje dwa korpusy po 3250 mm. Każdy zachowuje konfigurację czterech kolumn (0, 1, 2 i 3 półki). W liście montażowej jeden odcinek drążka 1591 mm zmienia się na dwa po 783 mm; nadal kupowana jest jedna sztuka rury 2 m. Drugie odtworzenie nie potwierdziło 12 półek w zamówieniu (zbiorczy wiersz po podziale: 6). Brak informacji o sposobie podziału wnętrza.

**Sugestia dla Claude’a:** Rozdzielić elementy wnętrza między wynikowe korpusy lub pokazać zmianę i zażądać jawnej decyzji o powieleniu.

---

### N278 [P2] — OTWARTE: Zbiorczy PDF liczy własny kawałek jak arkusz w podsumowaniu

**Odtworzenie i wynik:** Dla płyty 600 × 500 dodaj posiadany kawałek 1700 × 1600 i rozłóż na nim cały korpus 580 × 720 × 560. Ekran pokazuje 0 do kupienia + 1 własny. PDF przy nominalnym 600 × 500 wpisuje „Arkuszy” 1; dopiero oddzielna strona rysunku ujawnia użycie własnego kawałka 1700 × 1600.

**Sugestia dla Claude’a:** W PDF osobno podawać liczbę arkuszy do kupienia i użytych własnych kawałków, niezależnie od nominalnego formatu.

---

### N279 [P2] — OTWARTE: Ostrzeżenie rozkroju szerokiego blatu trafia do błędnej sekcji bez pokoju

**Odtworzenie i wynik:** Tylko Kuchnia ma szerokie blaty 2050 × 920 oraz 2070 × 920 na 4100 × 1200, Biuro ma wyłącznie 620 × 580 na 4100 × 600. W zakresie „Projekt”, także przy aktywnej Kuchni, uwaga o 23 mm trafia do „Do sprawdzenia w innych pomieszczeniach”, bez nazwy pokoju i bez linku. Zakres „Pomieszczenie” w Kuchni przywraca ją lokalnie.

**Sugestia dla Claude’a:** Powiązać ostrzeżenia ze źródłowym pokojem i identyfikatorem materiału uwzględniającym arkusz, nie z etykietą.

---

### N280 [P3] — OTWARTE: Słowo „otworu” w nazwie prostokątnej formatki wywołuje zalecenie wycięcia otworu

**Odtworzenie i wynik:** Zwykła prostokątna dodatkowa formatka 710 × 75 mm bez otworu, nazwana „Maskownica otworu”, wywołuje komunikat Kornera „1 formatka ma wycięcie albo otwór”, z zaleceniem obróbki ręcznej. Zmiana samej nazwy na „Maskownica przejścia” usuwa ostrzeżenie; wymiary, kod i okleina są bez zmian.

**Sugestia dla Claude’a:** Rozpoznawać obróbkę z danych geometrii lub jawnej instrukcji, nie z nazwy własnej.

---

### N281 [P3] — OTWARTE: Kliknięcie ręcznej formatki włącza zaznaczenie innych, właściwych boków korpusu

**Odtworzenie i wynik:** Do szafki z bokami 720 × 560 dopisz ręczny element 710 × 75 o nazwie „Bok”. Kliknij „Pokaż na rysunku 3D” w wierszu 710 × 75. W tabeli zaznaczają się oba wiersze, a rysunek koloruje fizyczne boki 720 × 560. Ręczna płyta nie jest częścią geometrii.

**Sugestia dla Claude’a:** Wyłączyć funkcję dla pozycji bez geometrii, a inne elementy wiązać z wierszem identyfikatorem zamiast nazwy.

---

### N282 [P1] — OTWARTE: Rozeta drążka ma ujemny wymiar wiercenia przy cofniętej przegrodzie

**Odtworzenie i wynik:** Korpus 1230 × 2000 × 800, dwie kolumny, lewa z drążkiem. Techniczny → Luzy drzwi → cofnij przegrodę od frontu o 300 mm. PDF podaje rozetę 250 mm od frontu boku i −50 mm od przedniej krawędzi przegrody. Uwagi nie zgłaszają błędu. Dotyczy rozet, nie kołków półek z N225.

**Sugestia dla Claude’a:** Przeliczyć punkt do współrzędnych każdej płyty i sprawdzić, czy obie rozety leżą na płytach fizycznie.

---

### N283 [P1] — OTWARTE: Przednie zawiasy klapy mają być zamocowane w tylnym wzmocnieniu

**Odtworzenie i wynik:** Szafka 580 × 420 × 560 z klapą do góry, bez górnej płyty, tylko tylne wzmocnienie na głębokości 460–560 mm. Uwagi nie zgłaszają problemu, a PDF przydziela mocowanie przednich zawiasów do tego wzmocnienia.

**Sugestia dla Claude’a:** Sprawdzać głębokość rzeczywistej płyty przy zawiasie, nie tylko poziom wysokości i istnienie dowolnego wzmocnienia.

---

### N284 [P2] — OTWARTE: Plan klapy podaje punkt 25 mm na boku o głębokości 20 mm

**Odtworzenie i wynik:** Korpus 580 × 420 × 20 z klapą do góry. PDF wskazuje dla uchwytu podnośnika głębokość 25 mm od frontu. Uwagi wymieniają wąskie formatki, lecz nie blokują takiego mocowania.

**Sugestia dla Claude’a:** Weryfikować granicę mocowania od przodu i tyłu boku oddzielnie od minimalnych wymiarów formatek.

---

### N285 [P3] — OTWARTE: Program proponuje trzy zawiasy na klapie, która już ma trzy

**Odtworzenie i wynik:** W trybie automatycznym klapa do góry, szerokość korpusu 960 i wysokość 420. Aplikacja podaje „za dużo” i sugeruje 3; klik „Ustaw 3 zawiasy” nie usuwa ostrzeżenia, a PDF nadal ma trzy pozycje 84, 462, 840 mm.

**Sugestia dla Claude’a:** Nie proponować korekty do bieżącej wartości; uzgodnić regułę ostrzeżenia z automatycznym doborem.

---

### N286 [P2] — OTWARTE: Skok do ostrzeżenia na telefonie chowa je pod nagłówkiem

**Odtworzenie i wynik:** W Technicznym na 390 × 844 typowa szafka 640 × 720 × 560 z ostrzeżeniem o froncie 636 mm. Kliknij u góry „1 ostrzeżenie”. Przewijanie ustawia ostrzeżenie na y=43–183, cały blok kończy się na y=200, a nagłówek przykrywa do y=227. W Makiecie szczegółowej ostrzeżenie pozostaje widoczne po takim skoku.

**Sugestia dla Claude’a:** Przewijać z odstępem wynikającym z faktycznej wysokości przyklejonego nagłówka i testować na telefonie.

---

### N287 [P2] — OTWARTE: Po błędnym imporcie nadal można przez pomyłkę wczytać poprzedni plik

**Odtworzenie i wynik:** Wybierz prawidłowy A.json projektu „Oferta A” i pozostaw podgląd otwarty. Wybierz inny B.json z uszkodzoną treścią. Komunikat prawidłowo odrzuca B, lecz opcje „Zastąp” i „Dodaj” nadal dotyczą A. Kliknięcie widocznego „Zastąp” rzeczywiście zapisuje A, choć to już nie jest ostatnio wybrany plik.

**Sugestia dla Claude’a:** Czyścić wcześniejszą propozycję od razu przy zmianie pliku oraz blokować działania na starej propozycji po błędzie.

---

## 30 kolejnych zgłoszeń — audyt po N240

**Wersja odtworzenia:** main `695f13a3487572f2d15a72b14a2f92c217926974`, oba lokalne buildy webowe. Przypadki odtworzono na kopiach i danych syntetycznych. Sprawdzono pobrane CSV i wygenerowane PDF tam, gdzie wskazano; nie składano zamówień ani nie testowano montażu fizycznie.

#### Makiety i rysunki

### N241 [P3] — OTWARTE: „Wymiary: żadne” nie obowiązuje w dwóch rzutach makiety

**Odtworzenie i wynik:** Makieta szczegółowa, korpus 640 × 720 × 560 mm z blatem 38 mm. Wymiary → żadne. Z przodu wymiarów nie ma; z góry nadal np. 640 i 563, a z boku 583, 720 i 858.

**Sugestia dla Claude’a:** Użyć wspólnej konfiguracji widoczności wymiarów dla wszystkich rzutów.

---

### N242 [P2] — OTWARTE: Po wyłączeniu obu poziomów makieta z góry nadal rysuje szafkę

**Odtworzenie i wynik:** W obu makietach na jednej ścianie dół 640 × 720 × 560, góra 760 × 720 × 350. W widoku „Z góry” wyłącz „Ciąg górny” i „Ciąg dolny”. Front jest poprawnie pusty, ale z góry pozostaje zastępczy rzut dolnej szafki 640 × 560.

**Sugestia dla Claude’a:** Pusty wynik filtrów to stan pusty; nie uruchamiać wtedy rysunku zastępczego aktywnej szafki.

---

### N243 [P2] — OTWARTE: „Wyposażenie” nie ukrywa piekarnika z widoku 3D

**Odtworzenie i wynik:** Szafka wolnostojąca 640 × 1400 × 560, piekarnik w dolnej wnęce 590 mm. Makieta prosta lub szczegółowa → 3D → wyłącz „Wyposażenie”. Legenda sugeruje puste wnęki, ale SVG nie zmienia się (42 wielokąty w obu stanach).

**Sugestia dla Claude’a:** Podłączyć przełącznik do sceny 3D, uwzględnić rozróżnienie między maskowaniem piekarnika a usuwaniem go z projektu.

---

### N244 [P2] — OTWARTE: Rysunki makiety obcinają blat z dużym nawisem

**Odtworzenie i wynik:** Wolnostojąca szafka 640 mm, blat z płyty z nawisiem 250 mm po lewej, 300 po prawej, 140 z przodu, 90 z tyłu. Towarzyszący rzut z góry w trybie frontu ma pole x = −40…680 mm, natomiast blat x = −250…940 mm; SVG obcina krawędzie. Dedykowane „Z góry” pokazuje całość. Zmiana powiększenia nie odzyskuje obciętych fragmentów.

**Sugestia dla Claude’a:** Wyznaczać obszar SVG po wszystkich elementach i nawisach, nie po samym obrysie korpusu.

---

### N245 [P1] — OTWARTE: Anulowany gest dotykowy zapisuje zmianę szerokości szafki

**Odtworzenie i wynik:** Makieta prosta lub szczegółowa → „Tylko zaznaczona szafka”, wolnostojąca 640 × 720 × 560. Dotknij prawego uchwytu zmiany szerokości, przesuń do podglądu 750 mm i anuluj gest. W Chromium z symulacją dotyku przeglądarka wysyła `pointercancel`, bez `pointerup`. Pomimo anulowania aplikacja zapisuje 750 mm.

**Sugestia dla Claude’a:** Obsłużyć anulowanie oddzielnie: usunąć podgląd i zachować wartość 640. Zapisywać tylko po zakończeniu gestu.

---

#### Geometria i montaż

### N246 [P2] — OTWARTE: Cofnięta półka nadal przesuwa otwór zawiasu mimo braku wspólnej głębokości

**Odtworzenie i wynik:** Szafka 580 × 720 × 560 mm z jednymi drzwiami nakładanymi; pierwsze światło półki 86 mm, dół półki na y = 104 mm. Techniczny → Luzy drzwi → Dodatkowe cofnięcie półki: 150 mm. Mimo że zawias zajmuje 80 mm od frontu, aplikacja zgłasza kolizję i przesuwa dolny zawias z 100 na 44 mm względem frontu. W PDF współrzędna wiercenia od dołu boku to 47 zamiast nominalnych 103 mm. Odrębne od N226: tu przeszkody nie ma w głębokości.

**Sugestia dla Claude’a:** Przed przesuwaniem sprawdzić przecięcie nie tylko wysokości, lecz także głębokości półki i zawiasu.

---

### N247 [P2] — OTWARTE: Krótki front ma dwa zawiasy na liście, ale nie ma wierceń

**Odtworzenie i wynik:** Szafka 580 × 60 × 560 z jednymi standardowymi drzwiami nakładanymi, bez półek. Front ma 54 mm wysokości. Lista okuć zawiera dwa zawiasy, lecz w PDF nie ma żadnego punktu ich wiercenia. Uwagi dotyczą niskiego światła i minimalnej formatki, nie braku montażu zawiasów.

**Sugestia dla Claude’a:** Walidować minimalną wysokość dla wybranego okucia i nie zamawiać zawiasów bez możliwych punktów montażowych lub wyraźnie wymagać innego otwierania.

---

### N248 [P1] — OTWARTE: Ujemne cofnięcie półki wysuwa ją przez zamknięty front

**Odtworzenie i wynik:** W zwykłej szafce 580 × 720 × 560 z zamykanymi drzwiami nakładanymi i półką, Techniczny → Luzy drzwi → Dodatkowe cofnięcie półki: −40 mm. Program przyjmuje wartość bez ostrzeżenia, a PDF pokazuje głębokość półki 600 mm. Jej czoło jest 40 mm przed korpusem, w obszarze zamkniętych drzwi.

**Sugestia dla Claude’a:** Nie przyjmować ujemnego cofnięcia lub jawnie obsłużyć wystawanie i sprawdzić kolizję z frontem.

---

### N249 [P1] — OTWARTE: Na wąskiej klapie otwory pod zawiasy zachodzą na siebie lub wypadają poza płytą

**Odtworzenie i wynik:** Szafka 180 × 420 × 560 z klapą do góry. PDF wskazuje osie 60 i 84 mm dla zawiasów z puszką ⌀35, czyli odstęp tylko 24 mm. Przy szerokości szafki 90 mm punkty to −30 i 84 mm na płycie o szerokości 54 mm. Brak uwagi o zawiasach.

**Sugestia dla Claude’a:** Sprawdzić granice i minimalne odległości otworów, a przy braku miejsca blokować taki plan i zaproponować inne okucie.

---

### N250 [P1] — OTWARTE: Podnośnik klapy można zostawić po stronie usuniętej przegrody

**Odtworzenie i wynik:** Wczytaj poprawny projekt starszego formatu z szafką 1100 × 420 × 560, dwiema kolumnami i usuniętą środkową przegrodą (`noDiv`). Lewa kolumna ma klapę w górę z jednym podnośnikiem po prawej, prawa jest otwarta. Uwagi nie ostrzegają. PDF daje dwa punkty 313 i 337 mm na froncie, ale nie ma wiercenia korpusu po stronie bez przegrody. To zwykła szafka przelotowa, nie narożnik N187.

**Sugestia dla Claude’a:** Sprawdzić faktyczne istnienie płyty po stronie podnośnika i wskazać poprawny bok albo zablokować niemożliwą konfigurację.

---

### N251 [P2] — OTWARTE: Plan wiercenia rozet drążka wskazuje −2 mm od krawędzi płyty

**Odtworzenie i wynik:** Szafka 580 × 720 × 560, otwarta kolumna, półka ze światłem 40 mm, drążek w tej wnęce. Uwagi sygnalizują −20 mm luzu pod drążkiem, ale PDF nadal każe wiercić rozety na obu bokach na −2 mm od dolnej krawędzi i lista zamawia drążek.

**Sugestia dla Claude’a:** Nie generować wierceń poza płytą; przy błędzie wymiarowym jednoznacznie oznaczyć, że montaż nie jest możliwy, i wskazać korektę.

---

### N252 [P2] — OTWARTE: Wspornik środka drążka ma być przykręcony do nieistniejącej formatki

**Odtworzenie i wynik:** Szafka 2150 × 2000 × 560, otwarta kolumna, obie górne spoiny bez wieńca i brak wzmocnienia. Drążek 2112 mm. Program informuje jednocześnie o braku górnej płyty i planuje w PDF wspornik WP-10 do „Wzmocnienia pod blatem”, którego nie ma w formatkach; wspornik jest na liście zakupów. W kontroli dodano tylko tylne wzmocnienie na głębokości 460–560 mm: znika ogólne ostrzeżenie o górze szafki, ale otwór podpory nadal przypada na pustą przestrzeń 280 mm od frontu.

**Sugestia dla Claude’a:** Powiązać wspornik z faktyczną płytą; zgłosić brak podparcia albo poprosić o dodanie odpowiedniego elementu.

---

### N253 [P1] — OTWARTE: CSV Kornera zawiera przegrodę o ujemnym wymiarze

**Odtworzenie i wynik:** Szafka 580 × 720 × 560, dwie otwarte kolumny. Techniczny → Luzy drzwi → Cofnięcie przegród pionowych od frontu: 600 mm. Uwagi mówią „ma wymiar zero lub ujemny”, ale i PDF, i pobrany CSV mają przegrodę 684 × −40 mm; przy cofnięciu 560 mm CSV ma 0. Odrębne od N225: tu nieprawidłowa jest sama formatka, nie wiercenie.

**Sugestia dla Claude’a:** Sprawdzać górną granicę cofnięcia. Wykluczyć formatki o niedodatnich wymiarach z zamówienia z wyraźnym komunikatem o niepełnym eksporcie.

---

#### Formatki i rozkrój

### N254 [P2] — OTWARTE: Pole liczby sztuk pokazuje 1,5, ale zamówienie liczy 2

**Odtworzenie i wynik:** W edytorze ręcznej formatki 710 × 75 mm wpisz 1,5 sztuki (przeglądarka oznacza naruszenie kroku). Po wyjściu z pola nadal widnieje 1,5, przy polu nie ma błędu, a CSV zapisuje 2 sztuki. Zmiana na 1 daje 1 sztukę.

**Sugestia dla Claude’a:** Nie przyjmować ułamków jako ważnej ilości; jeśli aplikacja zaokrągla świadomie, wyświetlić ostateczną liczbę i wyjaśnić zmianę.

---

### N255 [P1] — OTWARTE: Zmiana nazwy ręcznej formatki przenosi ją z Kornera do lakierni

**Odtworzenie i wynik:** W szafce z lakierowanymi frontami RAL 9003 dodaj prostokątną formatkę 710 × 75 mm z jawnie wybranej płyty korpusu Sonoma, z okleiną. Nazwij ją „Wkładka zapasowa”: jest w CSV pod WDCWIOLAM0295. Zmień tylko nazwę na „Front zapasowy”: znika z CSV, pojawia się jako MDF lakierowany 18 mm w tabeli lakierni, mimo że pole materiału nadal wskazuje płytę korpusu.

**Sugestia dla Claude’a:** Ręczne formatki klasyfikować po jawnym wyborze materiału i procesu, nie według pierwszego słowa opisu. Zmiana nazwy nie może zmieniać sposobu zamówienia.

---

### N256 [P2] — OTWARTE: Ręczny podział drugiego blatu sprawdza pozycję w innej skali niż zapis

**Odtworzenie i wynik:** Techniczny → Podział blatu → własne cięcie, druga ściana zabudowy L, blat długości 1181 mm. Pozycja 10 mm od lewego końca nie zapisuje się i nie dostaje komunikatu. Pozycja 300 daje 300 + 881 mm. Pozycja 1190 mimo przekroczenia długości zapisuje się, lecz plan ją ignoruje.

**Sugestia dla Claude’a:** Sprawdzać wartości w lokalnym układzie formatki i jawnie odrzucać punkt poza blatem.

---

### N257 [P2] — OTWARTE: Ręczny podział pojedynczego blatu jest opisany jako cięcie na styku z okleiną

**Odtworzenie i wynik:** Jedna szafka, jeden prosty blat roboczy 1200 × 600, ręczny podział na 400 i 800 mm. Uwagi twierdzą, że cięcie jest na styku korpusów i łączenie będzie oklejone, choć nie ma styku szafek. CSV zamawia oba kawałki z okleiną tylko po zewnętrznych końcach, bez okleiny na łączeniu.

**Sugestia dla Claude’a:** Opis wyprowadzać z faktycznego rodzaju cięcia i z faktycznie zapisanych krawędzi.

---

### N258 [P1] — OTWARTE: Rozkrój HDF Sonoma sprawdza niewłaściwy rozmiar arkusza

**Odtworzenie i wynik:** Szafka H = 2800, W = 580, D = 400 mm, plecy HDF Dąb Sonoma 578 × 2798. W CSV jest właściwy WDCHDFLAK0005, którego [karta Kornera](https://kornergo.pl/pl/p/PL-HDF-HD3000-DAB-SONOMA-2.85X2.07-3I/9013) podaje 2850 × 2070 mm. Plan przyjmuje 2800 × 2100 przed obcięciem, odrzuca plecy i proponuje podział. Przy 2850 × 2070 i tym samym okrawaniu aplikacji formatka mieści się po obróceniu. Formatka kontrolna 2500 × 2040 przechodzi tylko na ogólnych wymiarach, nie na katalogowych przy tym samym okrawaniu; 700 × 570 przechodzi na obu. Nie potwierdzono efektywnego marginesu technologicznego Kornera dla SKU.

**Sugestia dla Claude’a:** Ujednolicić nominalne wymiary wybranego materiału dla ostrzeżeń, rozkroju i PDF, zachowując prawidłowy kod w CSV. Test obu przypadków granicznych i małej formatki.

---

### N259 [P2] — OTWARTE: Rozkrój obiecuje oszczędzić arkusz blatu po skróceniu, które nic nie daje

**Odtworzenie i wynik:** Trzy blaty bez możliwości obrotu 2800 × 600, 2800 × 600 i 2700 × 600 na arkuszach 4100 × 600. Aplikacja używa trzech arkuszy i sugeruje skrócenie pierwszego o 103 mm, aby użyć dwóch. Kontrolnie wprowadzono 2697 mm: nadal trzy arkusze, żadna para nie mieści się na jednym.

**Sugestia dla Claude’a:** Przed pokazaniem oszczędności rzeczywiście przeliczyć wskazany wariant. Nie opierać wskazówki wyłącznie na sumie wymiarów.

---

### N260 [P2] — OTWARTE: Aplikacja każe dzielić płyty, choć wszystkie mieszczą się na dodanym własnym kawałku

**Odtworzenie i wynik:** Własna płyta o standardowym arkuszu 600 × 500, korpus 580 × 720 × 560. Dodaj własny kawałek 1700 × 1600 w Rozkroju. Plan pokazuje 0 kupowanych arkuszy, 1 własny i brak odrzuconych części; wszystkie cztery formatki korpusu leżą na kawałku. Uwagi nadal oznaczają boki 720 × 560 i dno 544 × 560 jako błędy i proponują niepotrzebny podział.

**Sugestia dla Claude’a:** Odróżniać niemożność cięcia ze standardowego arkusza od udanego rozkroju z faktycznie zapisanych kawałków. Pokazywać brak zakupu i nie sugerować zmian korpusu.

---

#### Wycena i materiały

### N261 [P2] — OTWARTE: Wycena przypisuje obrzeże 22 mm do płyty grubości 25 mm

**Odtworzenie i wynik:** Projekt z korpusem z własnej płyty 25 mm i drugim ze standardowej 18 mm. Wycena podaje wyłącznie „Obrzeże 22 × 2 mm” (8,4 mb za 28,39 zł), wliczając krawędzie płyty grubszej niż taśma. Nie ma ostrzeżenia.

**Sugestia dla Claude’a:** Rozdzielić pozycje według odpowiedniej szerokości, albo zgłosić konieczność wyboru pasującej taśmy; nie sugerować 22 mm do 25 mm.

---

### N262 [P2] — OTWARTE: Jawne 0 zł za własną płytę zostaje w danych, ale wycena liczy 240 zł

**Odtworzenie i wynik:** Na aktywnej własnej płycie z ceną 350 zł wybierz Płyty → Edytuj → Cena za arkusz. Wpisz 0 i zapisz. W danych pozostaje 0; wycena używa domyślnej stawki 240, a edytor po ponownym otwarciu wygląda jak pusty.

**Sugestia dla Claude’a:** Rozróżniać jawne zero od pustej wartości. Jeśli zero nie ma być dozwolone, wyświetlić ten warunek przed zapisaniem.

---

### N263 [P2] — OTWARTE: Edytor własnej płyty po cichu podstawia inne wymiary niż wpisane

**Odtworzenie i wynik:** Otwórz własną płytę 18 mm, 2800 × 2100. Wpisz arkusz 150 × 0 i grubość −5. Zapis zamyka formularz bez błędu; aplikacja tworzy wartości 200 × 2070 × 1 mm zamiast odrzucić wpis. W próbie kontrolki przeglądarki również nie zgłaszały błędu.

**Sugestia dla Claude’a:** Nie zapisywać cichych zamienników dla niemożliwych wymiarów; wskazać każde błędne pole i dopuszczalny zakres.

---

### N264 [P1] — OTWARTE: Wycena podaje końcową kwotę mimo pominiętego arkusza

**Odtworzenie i wynik:** Formatka 1200 × 400 na własnym arkuszu 900 × 700 zostaje odrzucona. Karta Wycena bez ostrzeżenia pokazuje normalne „Razem” 549,07 zł i 0 arkuszy własnej płyty. Po zmianie tylko arkusza na 1500 × 700 formatka się mieści i całość rośnie do 1111,73 zł (własna płyta 511 zł i formatowanie 51,66 zł). To brak sygnału niepełnej ceny, osobny od N204 w PDF.

**Sugestia dla Claude’a:** Wskazać w wycenie odrzuconą formatkę i pokazywać kwotę jako niepełną do rozwiązania problemu.

---

#### Projekt i obsługa

### N265 [P1] — OTWARTE: Przycisk podziału szerokiej szafy może wyczyścić ekran aplikacji

**Odtworzenie i wynik:** Wczytaj działający projekt szafy przesuwnej 6500 × 2400 × 600 z czterema skrzydłami i ośmioma kolumnami wnętrza. W „Uwagi” kliknij „Podziel na dwie szafy”. Po kliknięciu cały interfejs staje się pusty (`Cannot read properties of undefined (reading 'shelfTargets')`). W zapisanym stanie nadal była wcześniejsza szafa 6500 mm, więc nie stwierdzono trwałej utraty projektu. W próbie kontrolnej z czterema kolumnami ten przycisk nie powodował pustego ekranu.

**Sugestia dla Claude’a:** Sprawdzić wynik podziału oraz poprawić indeksy zaznaczonych kolumn przed podstawieniem nowego widoku; zachować stan przed operacją, jeśli wynik jest nieprawidłowy.

---

### N266 [P2] — OTWARTE: Wybór dolnego i górnego ciągu tej samej ściany ma identyczną etykietę

**Odtworzenie i wynik:** Dwa ciągi na jednej ścianie (dolny i górny); Techniczny → Ciąg meblowy → Należy do ciągu. W menu są dwie pozycje „Ściana 1”. Wybór drugiej faktycznie przenosi szafkę na górę, choć etykieta pozostaje identyczna. Pasek szafek potrafi już dopisać „ciąg dolny/górny”.

**Sugestia dla Claude’a:** Użyć tych rozróżnień w opcjach i wartości wybranej.

---

### N267 [P2] — OTWARTE: Wąski ekran obcina sterowanie rysunkami w Technicznym

**Odtworzenie i wynik:** Chromium, 390 × 844 i typowa szafka 640 × 720 × 560. Szerokość strony rośnie do 577 px; przełączniki „Z boku”, „Z góry”, „Z tyłu” i „3D” wychodzą poza prawą krawędź, podobnie część pól Korpusu. W obu Makietach ten sam ekran mieści się na szerokość.

**Sugestia dla Claude’a:** Zawijać kontrolki, a przewijanie szerokich tabel ograniczyć do ich kart. Test widoczności wszystkich przełączników bez przewijania całej strony w bok.

---

### N268 [P2] — OTWARTE: Importu pliku nie można uruchomić klawiaturą

**Odtworzenie i wynik:** W nagłówku wciśnij Tab po „Zapisz do pliku”. Fokus przechodzi od razu do „Zestawienie PDF”. „Wczytaj plik” działa myszą, ale jest etykietą ukrytego inputu bez fokusowalnego przycisku.

**Sugestia dla Claude’a:** Udostępnić fokusowalny przycisk otwierający wybór pliku i sprawdzić Tab oraz Enter we wspólnym nagłówku.

---

### N269 [P2] — OTWARTE: „Pokaż rysunek” nie otwiera zwiniętej karty rysunku

**Odtworzenie i wynik:** W Technicznym kliknij „Zwiń wszystkie”, potem „Pokaż rysunek”. Strona się przewija, lecz karta rysunku zostaje zwinięta (52 px, bez SVG; wciąż „Rozwiń sekcję”).

**Sugestia dla Claude’a:** Najpierw rozwinąć kartę, potem przewinąć do widocznego rysunku.

---

### N270 [P2] — OTWARTE: Okno „Nowy projekt” przepuszcza fokus do elementów pod spodem

**Odtworzenie i wynik:** Otwórz „Nowy projekt”. Esc nie zamyka okna, fokus pozostaje na przycisku wywołującym, a kolejne Tab przechodzą np. do pokoju i duplikacji szafek za oknem zamiast do kreatora.

**Sugestia dla Claude’a:** Nadać dialogowi semantykę modalną, przenieść fokus do środka, ograniczyć Tab do okna oraz obsłużyć Esc i powrót fokusu.

---

## 20 nowych zgłoszeń — audyt po N220

**Wersja odtworzenia:** main `695f13a3487572f2d15a72b14a2f92c217926974`, oba lokalne buildy webowe. Projekty i kody z prób są syntetyczne. Sprawdzono pobrane CSV i wygenerowane PDF tam, gdzie wskazano; nie składano zamówień ani nie weryfikowano fizycznego montażu.

#### Makiety i rysunki

### N221 [P1] — OTWARTE: Wybrana ściana B jest na makiecie, ale przycisk zmienia ścianę A

**Odtworzenie i wynik:** W Makiecie szczegółowej zaznacz szafkę ze ściany A (2400 mm), następnie w menu ciągu wybierz ścianę B (3200 mm). Rysunek zmienia się na B, a nagłówek i pole nadal odnoszą się do A. Kliknięcie przy polu „+” zapisuje A = 2500 mm, B pozostaje 3200 mm.

**Sugestia dla Claude’a:** Związać rysunek i panel edycji z tym samym identyfikatorem wybranego ciągu. Test po wyborze B: edycja B, A bez zmian.

---

### N222 [P2] — OTWARTE: Korekta wysokości ściany pomija grubość blatu

**Odtworzenie i wynik:** Dolny korpus 720 mm + nogi 100 mm + blat 38 mm: widok boczny pokazuje 858 mm. Ustaw ścianę na 840 mm: brak ostrzeżenia. Przy 819 mm ostrzeżenie wraca, ale „wyrównaj do szafek” ustawia 820 mm i usuwa je, choć brakuje 38 mm do blatu.

**Sugestia dla Claude’a:** W ostrzeżeniu i przycisku używać całkowitej wysokości montażowej razem z blatem, zgodnej z wymiarem rysunku.

---

### N223 [P2] — OTWARTE: Rzut wszystkich mebli z góry pomija szafki wolnostojące

**Odtworzenie i wynik:** W pomieszczeniu z dwiema zabudowami i wolną szafką wybierz „Wszystkie ciągi i szafki wolnostojące”. Z przodu rysunek obejmuje wszystkie trzy szafki. Przełącz na „Z góry” bez zmiany zakresu: pozostają tylko dwie szafki z zabudów.

**Sugestia dla Claude’a:** Ujednolicić w każdym rzucie listę mebli z zaznaczonego zakresu; test z dwoma ciągami i wolną szafką plus test samego ciągu.

---

### N224 [P2] — OTWARTE: Rzut boczny dwóch podobnych ciągów pokazuje wymiar „-Infinity”

**Odtworzenie i wynik:** Dwa odrębne dolne ciągi z korpusami szerokości 640 i 770 mm, oba H = 720 mm, D = 560 mm, nogi 100 mm. Wybierz wszystkie i „Z boku”. Rysunek podpisuje jeden profil „dolny: z frontem -Infinity”; pojedynczy ciąg pokazuje 583 mm.

**Sugestia dla Claude’a:** Liczyć wymiary oddzielnie od deduplikacji obrysów; nie wywoływać maksimum na pustej liście i nie drukować nieliczbowych wyników.

---

#### Wiercenia i montaż

### N225 [P1] — OTWARTE: Plan wiercenia podaje otwór 70 mm przed przegrodą

**Odtworzenie i wynik:** Szafka 580 × 720 × 560 mm, dwie kolumny, lewa z półką na kołkach, prawa otwarta. Techniczny → Luzy drzwi → Cofnięcie przegród pionowych od frontu: 120 mm. W PDF dla „Przegroda 1” są pozycje −70 i 390 mm od jej przedniej krawędzi. Brak uwagi o otworze poza płytą.

**Sugestia dla Claude’a:** Po przeliczeniu w lokalnych współrzędnych zweryfikować granice przegrody; przenieść kołek w możliwe miejsce zgodnie z regułą podparcia lub zgłosić konflikt zamiast drukować ujemny wymiar.

---

### N226 [P1] — OTWARTE: Po automatycznej korekcie zawias nadal koliduje z półką

**Odtworzenie i wynik:** Szafka 580 × 720 × 560 mm, jedne drzwi nakładane, dwie pełnogłębokie półki, światła od dołu 60, 65 i auto. Pierwsza półka zajmuje y = 78–96 mm. W PDF środek dolnego zawiasu jest na 104 mm, więc obrys 55 mm przecina półkę. Aplikacja podaje zmianę 100→101 mm i 30 mm luzu, bez błędu.

**Sugestia dla Claude’a:** Ponownie sprawdzać wszystkie przeszkody po ostatniej zmianie. Jeżeli nie ma poprawnej pozycji, pokazać nierozwiązaną kolizję zamiast potwierdzać luz.

---

### N227 [P2] — OTWARTE: Dwukrotne dodanie wzmocnienia montuje dwie płyty w tym samym miejscu

**Odtworzenie i wynik:** Szafka 580 × 720 × 560 mm, Techniczny → Struktura. Kliknij „+ wzmocnienie” dwa razy bez zmiany parametrów. Obie przednie płyty zajmują tę samą pozycję i objętość. PDF zamawia 2 × 544 × 70 mm i 8 konfirmatów, ale powiela pozycje wierceń 650 i 685 mm po bokach, po 9 mm od frontu. Brak ostrzeżenia o nakładaniu.

**Sugestia dla Claude’a:** Nie tworzyć drugiego elementu w zajętej pozycji bez wyboru innego miejsca albo wyraźnie zaznaczyć konflikt i nie dublować wiercenia.

---

### N228 [P2] — OTWARTE: Dwa trójkąty pod płytką półką mają tę samą pozycję montażu

**Odtworzenie i wynik:** Szafka 580 × 720 × 560 mm z jedną półką na trójkątach w otwartej kolumnie. Cofnięcie półki 460 mm pozostawia 100 mm głębokości. PDF na obu bokach podaje tę samą wysokość y = 351 i pozycje „510 i 510 mm od przedniej krawędzi”; brak uwagi. Przy cofnięciu 470 mm punkty zamieniają kolejność na 520 i 510.

**Sugestia dla Claude’a:** Sprawdzić wymagany odstęp mocowań, dobrać inną pozycję albo ostrzec, jeśli dwa trójkąty się nie mieszczą. Test na głębokości 100 mm oraz na poprawnej, głębszej półce.

---

#### Formatki i eksport

### N229 [P1] — OTWARTE: Formatka poniżej minimum 30 mm mimo błędu trafia do CSV

**Odtworzenie i wynik:** W szafce dopisz ręczną listwę 710 × 25 mm z oklejonym przodem. „Uwagi” mówią, że poniżej 30 mm nie da się dociąć ręcznie i trzeba poprawić wymiar. Mimo to przycisk eksportu działa, a pobrany CSV zawiera listwę 710 × 60 mm. Dokumentacja projektu w `opisy/formatki.md` przewiduje brak zamówienia z tej pozycji dla wymiaru <30 mm; zakres 30–60 mm to inna, świadomie dopuszczona ścieżka.

**Sugestia dla Claude’a:** Wykluczyć pozycje niekwalifikujące się do docięcia i podać w eksporcie, co wykluczono. Kontrola 25 mm nie zamawia, 45 mm nadal zamawia 60 po czytelnym ostrzeżeniu.

---

### N230 [P2] — OTWARTE: Kreska pionowa w nazwie ucina instrukcję ręcznego docięcia

**Odtworzenie i wynik:** Dodatkowa formatka 710 × 45 mm o nazwie „Listwa plain” ma pełne ostrzeżenie z wymiarami zamawianym i docelowym. Po zmianie tylko nazwy na „Listwa | szafa” z uwagi zostaje „Formatka «Listwa” oraz przycisk „Tak, docinam ręcznie”. Nie widać już 45 ani 60 mm, chociaż plik nadal zamawia 710 × 60 mm.

**Sugestia dla Claude’a:** Oddzielić tekst uwagi od akcji jako dane zamiast rozdzielać całość po `|`. Test: pełna treść i przycisk działają z nazwą zawierającą `|`.

---

### N231 [P1] — OTWARTE: Blaty robocze 600 i 1200 mm współdzielą kod i włączenie eksportu

**Odtworzenie i wynik:** Dwa pomieszczenia, arkusze blatów 4100 × 600 i 4100 × 1200 mm. Rozkrój rozróżnia grupy, ale Korner nie. Włącz eksport tylko z widoku blatu 600 i wpisz testowy symbol QA600 (blat 620 × 575 mm). CSV projektu zawiera pod QA600 także blat o głębokości 920 mm z drugiego pomieszczenia. Wpisanie QA1200 przy drugim blacie zmienia kod obu pozycji.

**Sugestia dla Claude’a:** Do tożsamości w ustawieniach eksportu doliczać wybrany format arkusza blatu; sprawdzić niezależny kod oraz znacznik eksportu z różnych zakresów.

---

### N232 [P1] — OTWARTE: Zapis ceny nieużywanej płyty zmienia materiał aktywnej szafki

**Odtworzenie i wynik:** Aktywna A używa własnej białej płyty, B używa własnego dębu. W karcie Płyty kliknij ✎ przy dębie, zmień wyłącznie cenę z 300 na 350 zł, zapisz. A zostaje przełączona na dąb bez wyboru materiału. Zmiana zapisuje się, a w CSV oba korpusy przechodzą pod kod dębu zamiast osobnych kodów.

**Sugestia dla Claude’a:** Oddzielić zapis danych w bibliotece materiałów od przypisania płyty do szafki; test edycji płyty nieużywanej w aktywnej szafce.

---

### N233 [P1] — OTWARTE: Formularz resztki w jednej grupie zapisuje ją pod tożsamością innej

**Odtworzenie i wynik:** Standardowa Sonoma i własna płyta o tej samej widocznej nazwie „Płyta Dąb sonoma” (własna: 2200 × 1200 mm, standard: 2800 × 2100 mm) są dwiema grupami rozkroju. Kliknij „+ mam własny kawałek” w standardowej grupie. Formularz pojawia się w obu. Wpisz 1200 × 850 mm w formularzu własnej płyty i kliknij tam „Dodaj”. Kawałek jest zapisany i zużywany w grupie standardowej.

**Sugestia dla Claude’a:** Identyfikować aktywny formularz trwałym kluczem grupy, nie jej etykietą. Test dwóch jednakowych etykiet: tylko wskazana grupa ma formularz i przydzielony kawałek.

---

#### Wycena i kawałki płyt

### N234 [P2] — OTWARTE: Cena zawiasu nakładanego zmienia również cenę wpuszczanego

**Odtworzenie i wynik:** Dwie szafki 580 × 720 × 560 mm, po 2 zawiasy: jedna z drzwiami nakładanymi, druga z wpuszczanymi. W Wycena → Projekt obie pozycje mają po 6 zł (2 × 3 zł). Ustaw tylko cenę nakładanego na 50 zł. Obie pozycje stają się po 100 zł, choć pole wpuszczanego nadal ma domyślne 3. Wpisanie jawnej ceny wpuszczanego 7 zł daje z powrotem osobne 14 zł.

**Sugestia dla Claude’a:** Nie traktować klucza aktualnego wariantu jak historycznej ogólnej ceny produktu. Sprawdzić pozostawienie drugiego wariantu na domyślnym cenniku.

---

### N235 [P2] — OTWARTE: Zmiana nazwy własnej płyty przywraca starą cenę w wycenie

**Odtworzenie i wynik:** Ta sama własna płyta 18 mm, 2800 × 2100 mm, zachowuje identyfikator, a jej cena katalogowa to 350 zł. Ustaw w wycenie 510 zł i w karcie Płyty zmień tylko nazwę. Wycena wraca do 350 zł; nadpisana stawka została pod starą nazwą.

**Sugestia dla Claude’a:** Używać trwałej tożsamości materiału w cenach albo przenieść powiązanie przy zmianie nazwy. Zmiana samej etykiety nie może zmieniać sumy.

---

### N236 [P2] — OTWARTE: Ręcznie dodany kawałek płyty zamienia długość z szerokością mimo usłojenia

**Odtworzenie i wynik:** W rozkroju dodaj „własny kawałek tej płyty”: długość 400 mm, szerokość 820 mm, 1 szt. Aplikacja zapisuje 820 × 400 mm. Formatka 390 × 810 mm z ustalonym usłojeniem trafia na pełny kupowany arkusz. W kontroli, przy zachowaniu 400 × 820 mm, rozkrój wykorzystuje własny kawałek.

**Sugestia dla Claude’a:** Zachować kolejność wymiarów zadeklarowaną przez użytkownika lub jawnie zapytać o kierunek słojów. Test z formatką bez zgody na obrót.

---

### N237 [P2] — OTWARTE: Przecinek w cenie jednostkowej może zamienić 3,50 zł na 350 zł

**Odtworzenie i wynik:** W obu lokalnych buildach, Chromium z ustawieniem pl-PL: Techniczny → Wycena, cena jednostkowa „Formatowanie płyty”, 2 arkusze. Wpisz po kolei znaki `3,50`. Pole zostawia `350`, a wycena daje 700 zł. Kontrola `3.50` daje 7 zł, analogicznie `1,25` zmienia się w `125`. Nie sprawdzono innych przeglądarek.

**Decyzja użytkownika (2026-12-06):** Dla Korner Go „Formatowanie płyty” to stała stawka z cennika Kornera za pełny arkusz, nie koszt za formatkę ani pole do ręcznego wpisania przez użytkownika. Wycena oblicza liczbę arkuszy × stawka, pokazuje stawkę i kwotę, bez pola edycji. Koszt płyty, okleiny i usługi oklejania wykazywać osobno.

**Sprawdzenie w Korner Go:** Śnieżna Biel 18 mm, WDCWIOLAM0263, bez oklejania; pozycja KORUSLFOR0011: 42,00 zł netto / 51,66 zł brutto za arkusz. Pięć formatek 1000 × 850 mm: 1 arkusz → 51,66 zł brutto; dziesięć: 2 arkusze → 103,32 zł brutto. To potwierdzona stawka w tej próbie na tę datę, nie deklaracja dla wszystkich materiałów. Cena surowego arkusza była osobnym wierszem.

**Sugestia dla Claude’a:** Stawkę formatowania pobierać z cennika Kornera używanego w wycenie, nie z pola ręcznego; pokazywać liczbę arkuszy i spójną podstawę netto/brutto. Test odbioru na 1 i 2 arkuszach według powyższych kwot. Dla innych cen, które rzeczywiście są ręcznie edytowalne, zachować test błędu przecinka: `3,50` nie może stać się `350`; poprawnie rozpoznać separator albo pokazać błąd wpisu.

---

#### Edycja projektu

### N238 [P1] — OTWARTE: Otwarty kreator scalania może po usunięciu szafki scalić inną parę

**Odtworzenie i wynik:** Ciąg z A 600, B 700 i C 800 mm. Otwórz „Scal szafki” dla A+B (1300 mm). Gdy kreator nadal jest otwarty, usuń A przez × na pasku. Ten sam kreator zmienia parę na B+C (1500 mm), bez anulowania ani prośby o ponowny wybór. „Scal” zapisuje B+C.

**Sugestia dla Claude’a:** Zapamiętywać trwałe tożsamości szafek, nie indeksy tablicy. Gdy para przestaje istnieć, zamknąć lub unieważnić kreator.

---

### N239 [P2] — OTWARTE: Rozwiązanie ciągu zostawia szafkom ustawienia wspólnego dna i wieńca

**Odtworzenie i wynik:** Ciąg z trzema szafkami 600/700/800 mm, początkowo ze zwykłymi wieńcami i dnami między bokami. Włącz wspólne dno i wieniec, po czym kliknij „Rozwiąż ciąg — szafki zostają, wracają na wolnostojące”. Wszystkie odłączają się, ale zachowują ustawienie blatu odziedziczonego z ciągu (`top.zCiagu`) i zmienione połączenie dna. Kontrola: cofnięcie i odłączenie jednej szafki przez „Należy do ciągu” → „Wolnostojąca” przywraca zwykły wieniec oraz dno między bokami. W pobranym CSV dla A po rozwiązaniu: dno 600 × 560 i blat 600 × 580, po jednej sztuce. Po indywidualnym odłączeniu: dno/wieniec 564 × 560, 2 sztuki.

**Sugestia dla Claude’a:** Przy rozwiązaniu ciągu wykonywać dla każdej szafki to samo przywracanie geometrii co przy indywidualnym odłączeniu. Porównać formatki obu ścieżek.

---

### N240 [P2] — OTWARTE: Cofnij przywraca nazwę odrzuconą klawiszem Esc

**Odtworzenie i wynik:** Na pasku zmień nazwę aktywnej szafki na „Odrzucony szkic”. Naciśnij Esc: widać starą nazwę. Teraz kliknij przycisk „Cofnij”, gdy pole nie jest już otwarte. Odrzucony szkic wraca jako rzeczywista nazwa i zapisuje się. To osobne od N202 (skrót Ctrl+Z w trakcie edycji).

**Sugestia dla Claude’a:** Traktować edycję i Esc jako wycofany szkic, nie dodawać anulowanego tekstu do historii. Test: po Esc cofnięcie dotyczy poprzedniej zatwierdzonej operacji.

---

### N220 [P3] — OTWARTE: po zmianie zakresu Korner pokazuje potwierdzenie skopiowania starego zamówienia

**Test UI i faktycznego schowka**, main `695f13a3487572f2d15a72b14a2f92c217926974`, oba lokalne buildy webowe. W zakresie „Projekt” kliknij „Kopiuj dla Korner Go”: 5 wierszy i 12 sztuk. Przełącz na „Pomieszczenie” bez ponownego kopiowania. Podgląd ma już 4 wiersze i 6 sztuk, ale nadal widać zieloną akcję kopiowania oraz komunikat „skopiowano 5 wierszy — w Korner Go: Import → Schowek…”. Wklejenie z systemowego schowka dałoby stare 12 sztuk. Ponowne jawne kliknięcie kopiuje poprawne 6 sztuk; sama niezmienność schowka jest oczekiwana, problemem jest komunikat.

**Sugestia dla Claude’a:** po zmianie tekstu CSV, zakresu albo kodów wyczyścić sukces lub pokazać „Dane się zmieniły. Skopiuj ponownie”. **Test odbioru:** po kopiowaniu zmienić zakres i kod, stary sukces nie może opisywać bieżącej zawartości.

---

### N219 [P2] — OTWARTE: zbiorcze zamówienie traci podział ilości między szafki

**Test UI, CSV i PDF**, ten sam main, oba buildy. Dwie identyczne szafki 580 × 720 × 560 mm w Kuchni i Biurze. Gdy nazywają się różnie, zestawienie przypisuje „Dolna A × 2, Dolna B × 2” do wiersza dna/wieńca. Przez zmianę nazwy drugiej szafki w pasku nadaj obu „Dolna A”. Dla całego projektu tabela i PDF pokazują 4 sztuki pod jedną etykietą „Dolna A”. CSV także ma 4 sztuki i tylko „Dolna A” w Info1. Ilość łączna jest prawidłowa, ale nie wiadomo, że po 2 sztuki idą do różnych szafek w różnych pokojach. Indywidualne strony PDF zachowują pełną informację.

**Dodatkowy wariant, różne nazwy szafek. Identyczny CSV przy podziale 1+3 i 2+2:** na tym samym main i w obu buildach „Dolna A” w Kuchni i „Dolna B” w Biurze mają taką samą dodatkową formatkę „QA zapas” 710 × 75 mm, Sonoma, z oklejonym przodem. Zmieniono przez zwykłe pola „szt.” z 1 i 3 na 2 i 2. Tabela w aplikacji i zbiorczy PDF poprawnie pokazały oba podziały. Pobrane pliki CSV dla zakresu „Projekt” były identyczne bajt w bajt: 4 sztuki, Info1 „Dolna A, Dolna B”, bez ilości w pozostałych polach. Problem CSV nie wymaga kolizji nazw.

**Sugestia dla Claude’a:** grupować źródła po tożsamości szafki i eksportować przypisane ilości; przy powtórzonych nazwach odróżniać je pokojem lub oznaczeniem szafki. Zachować sumowanie identycznych formatek, format 28 kolumn i limity pól informacyjnych Kornera; oznaczać skrócenie, nie gubić podziału po cichu. **Test odbioru:** dwa pokoje i powtórzona nazwa mają rozróżnialne źródła. Przy różnych nazwach CSV odróżnia 1+3 od 2+2 mimo tego samego wiersza cięcia, ilości łącznej, wymiaru i oklejenia; obie wersje sprawdzić także z nazwą dłuższą niż 50 znaków (N192).

---

### N218 [P2] — OTWARTE: zbiorcza tabela w PDF łączy formatki o różnych kierunkach słojów

**Test UI, CSV i PDF**, ten sam main, oba buildy. Dwie szafki o różnych nazwach, po 2 sztuki „Dno / wieniec” 544 × 560 mm, ta sama płyta Sonoma i to samo oklejenie. W jednej ustaw „wzdłuż”, w drugiej „w poprzek”. Poszczególne strony PDF poprawnie podają kierunki. CSV ma oddzielne wiersze 2 × 544 × 560 i 2 × 560 × 544, z włączoną strukturą i przeliczoną krawędzią. W części „Zbiorcze zamówienie” PDF pozostaje jeden wiersz 4 × 544 × 560 bez kolumny „Słoje”. Czytając samą zbiorczą tabelę, nie da się ustalić dwóch kierunków.

**Sugestia dla Claude’a:** dodać efektywny kierunek słojów zarówno do klucza grupowania, jak i do kolumny tabeli PDF. **Test odbioru:** formatki wzdłuż i w poprzek różnią się w zbiorczej tabeli tak samo jak na stronach szafek i w CSV.

---

### N217 [P1] — OTWARTE: samo wejście do opróżnionego pokoju dodaje szafkę do projektu i zamówienia

**Test UI**, main `695f13a3487572f2d15a72b14a2f92c217926974`, oba lokalne buildy webowe. W projekcie jest jedna wolnostojąca szafka w Kuchni i jedna w Biurze. Przenieś ostatnią szafkę z Kuchni do Biura przez „Przenieś do pomieszczenia”. Eksport całego projektu ma nadal 8 wierszy. Teraz tylko kliknij zakładkę „Kuchnia”, nie dodając nic przyciskiem. Program tworzy i zapisuje szafkę 600 × 720 × 550 mm jako „Szafka 1”. CSV całego projektu ma już 13 wierszy: dochodzi 8 sztuk formatek, w tym 2 fronty, także po odświeżeniu. PDF drukuje dodatkową szafkę w rozdziale Kuchni. Potwierdzone niezależnie od duplikowania szafek.

**Sugestia dla Claude’a:** rozdzielić zakładanie pokoju od przełączania na istniejący pusty pokój. Pokazać pusty stan z przyciskiem dodania szafki; nie tworzyć nic do zamówienia podczas nawigacji. Jeśli biznesowo pusty pokój ma być zabroniony, poinformować przed przeniesieniem. **Test odbioru:** po przeniesieniu ostatniej szafki wejście do starego pokoju, przełączenie zakresu, odświeżenie i eksport nie dodają formatek ani okuć.

---

### N216 [P1] — OTWARTE: duplikowanie szafki narożnej L zmienia geometrię oryginału i pliki produkcyjne

**Test UI**, ten sam main, oba lokalne buildy webowe. Dwa ciągi w L, narożna na końcu pierwszego, korpus 1050 × 720 × 560 mm z ramieniem 500 mm na drugą ścianę. „Ciągi i szafki” → „Duplikuj tę szafkę” na narożnej. Po kliknięciu konfiguracja obu pozycji nadal ma włączony narożnik, ale miejsce na rogu zostaje przypisane wyłącznie kopii. W CSV i PDF oryginalny front `714 × 425` mm staje się `714 × 1046` mm, oryginał traci formatki ramienia, w tym front `418 × 714` mm. Kopia dostaje oryginalne wymiary i ramię. Objaw pozostaje po przeniesieniu całej zabudowy do drugiego pokoju. Kontrola: kopia szafki wolnostojącej zachowuje materiał, kierunek słojów i zmienioną okleinę także po przeniesieniu i odświeżeniu.

**Sugestia dla Claude’a:** nie wstawiać drugiej narożnej do tego samego fizycznego narożnika i nie modyfikować oryginału po cichu. Zablokować zwykłe duplikowanie z wyjaśnieniem lub umożliwić kopię do osobnej zabudowy z własnym narożnikiem. **Test odbioru:** przed i po duplikacji oryginalny front, ramię i ich przypisania w rysunkach, CSV i PDF identyczne; kopia nie udaje poprawnej narożnej bez drugiego miejsca na ramię.

---

### N215 [P3] — OTWARTE: opis zamówienia z jednego pomieszczenia mówi, że obejmuje cały projekt

**Test UI**, main `695f13a3487572f2d15a72b14a2f92c217926974`, oba lokalne buildy webowe. Projekt z dwiema szafkami w Kuchni QA i jedną w Biurze QA. Po wybraniu „Pomieszczenie” karty „Formatki” i „Produkty” poprawnie pokazują zakres Kuchni (2 szafki), ale każdy opis nadal mówi o sumie wszystkich szafek w projekcie i zamawianiu „na całość naraz”. Po wybraniu „Projekt” faktyczny zakres zmienia się na 3 szafki. To błąd opisu, nie obliczeń: w osobnym teście listy okuć i PDF zgadzały się na poziomie szafki, pomieszczenia i projektu po zmianie drzwi na klapy, zmianie kierunku, przeniesieniu i cofnięciu.

**Sugestia dla Claude’a:** uzależnić tekst pod obiema kartami od tego samego zakresu co tabela; przy „Pomieszczenie” podać, że inne pokoje nie są ujęte. **Test odbioru:** przełączanie „Pomieszczenie” ↔ „Projekt” dla dwóch pokoi; etykieta, opis, dane i zakres eksportu spójne.

---

### N214 [P3] — OTWARTE: wydruk A4 zrywa wiersz instrukcji montażu i zostawia jego końcówkę bez nazwy szafki

**Test generowania rzeczywistych PDF A4**, main `695f13a3487572f2d15a72b14a2f92c217926974`, oba lokalne buildy webowe. Projekt 12 szafek w dwóch pomieszczeniach, rozmiary 520–883 × 720 × 560 mm, na zmianę szuflady, dwoje drzwi i jedne drzwi. Zawartość obejmuje wszystkie 12 szafek. Na stronach 6 i 23 raportu przeglądarka drukuje jednak sam powtórzony nagłówek tabeli wiercenia i drugą połowę wiersza zawieszki ZK-ZAW-R0-10, bez identyfikatora projektu, pomieszczenia ani szafki. Na stronie 6 zostaje odłączony fragment „cm od pleców); ZK-ZAW-R0-10”; pozostała część wiersza jest na stronie 5 przy Szafce-QA-02. Tak samo na stronach 22–23 dla Szafki-QA-08. W obu PDF ten sam układ (47 stron).

**Sugestia dla Claude’a:** nie dzielić pojedynczego wiersza wierceń między strony i dodawać identyfikator szafki na kontynuacji. **Test odbioru:** wydruk A4 dłuższej tabeli z zawieszką i wielu pomieszczeń; żadna strona kontynuacji nie ma samej końcówki wiersza bez kontekstu.

---

## Makiety, wspólne formatki i operacje na szafkach — 2026-12-05

Powtórzone w obu lokalnych buildach webowych z `main` `695f13a3487572f2d15a72b14a2f92c217926974`. Projekty testowe; nie wysyłano zamówień. Kontrola obliczeń: 500 syntetycznych planów, 118 785 sprawdzeń orientacji, granic, nakładania, resztek i liczby części, bez naruszeń tych sprawdzonych warunków.

### N213 [P1] — OTWARTE: scalanie po cichu usuwa ręcznie dodane formatki z drugiej szafki

**Odtworzenie:** w ciągu umieść dwie sąsiednie szafki 600 × 720 × 560 mm z identycznymi płytami. W „Dodatkowych formatkach” pierwsza ma „QA zapas A” 710 × 75, 1 szt.; druga „QA zapas B” 805 × 80, 2 szt. Projektowy CSV zawiera obie pozycje. Kliknij „Scal z szafką obok w jedną” i „Scal”. W zapisie i w ponownie pobranym CSV zostaje tylko „QA zapas A”. Kreator nie uprzedza o utracie. Cofnięcie przywraca oba wiersze.

**Sugestia dla Claude’a:** zachować ręczne formatki obu szafek z ilościami, oklejaniem i identyfikacją materiału; jeśli wybrany wariant zmienia im płytę, pokazać skutek przed scaleniem. **Test odbioru:** dodatki tylko w prawej, w obu oraz o tej samej nazwie lecz różnych wymiarach; sprawdzić zapis i CSV przed, po i po Cofnij.

---

### N212 [P2] — OTWARTE: odhaczenie ostrzeżenia w jednej szafce ukrywa je nawet w innym projekcie

**Odtworzenie:** w dwóch szafkach z dwojgiem drzwi, w różnych pomieszczeniach, ustaw po 1 mm między drzwiami. Obie mają ostrzeżenie „Luz między drzwiami poniżej 2 mm”. Oznacz je jako przeczytane tylko w szafce A. W szafce B niezależne ostrzeżenie także znika z widocznej listy i licznika. Otwórz przez „Zastąp cały projekt” inny plik z trzecią szafką z luzem 1 mm: ostrzeżenie już trafia do „Przeczytanych ostrzeżeń”, mimo że tej szafki wcześniej nie sprawdzano.

**Sugestia dla Claude’a:** wiązać przeczytanie ostrzeżenia lokalnego z projektem i konkretną szafką; ostrzeżenia globalne rozkroju pozostawić na poziomie właściwego projektu. **Test odbioru:** ten sam tekst w dwóch pokojach oraz dwóch plikach; odhaczenie nie zasłania innego elementu, a stan tej samej uwagi nie znika przy zwykłym przełączeniu widoku.

---

### N211 [P1] — OTWARTE: wspólne dno i wieniec przekraczają użyteczny wymiar własnego arkusza

**Odtworzenie:** dwie szafki 600 × 720 × 560 mm, obie na własnej płycie z arkuszem 1100 × 800 mm (użyteczne 1061,2 × 761,2 mm), bez odstępu. Osobne formatki mieszczą się. Włącz „Wspólne dno na całym ciągu”. Karta pokazuje „jedna formatka 1200 × 560 mm”, taki wiersz trafia do tekstu CSV, ale rozkrój go odrzuca. Po włączeniu wspólnego wieńca to samo dzieje się z wieńcem 1200 × 580. Obie formatki są fizycznie dłuższe od przypisanego arkusza.

**Sugestia dla Claude’a:** granicę dla wspólnej płyty liczyć z faktycznego arkusza i orientacji; zaproponować podział na styku po zweryfikowaniu montażu, większy arkusz lub osobne płyty. **Test odbioru:** mały własny arkusz, standardowy arkusz i niemożliwy do wycięcia element; karta, rozkrój i CSV nie mogą sobie przeczyć.

---

### N210 [P1] — OTWARTE: „cały ciąg” w makiecie odpina własną płytę nawet od szafki źródłowej

**Odtworzenie:** w ciągu zaznacz szafkę z własną płytą 2400 × 1800 mm w kolorze zbliżonym do Sonoma, z fikcyjnym przypisanym kodem Kornera `QACODE123`. W Makiecie szczegółowej, przy płycie korpusu, kliknij „cały ciąg” bez wcześniejszego wyboru innej płyty. Źródłowa szafka traci identyfikator, wymiar arkusza i dekor, choć kolor się nie zmienia. Z pobranego CSV znika `QACODE123`; w jego miejsce wchodzi `WDCWIOLAM0295`. Kontrola: po Cofnij polecenie skopiowania korpusu w całym pomieszczeniu zachowuje płytę, arkusz i kod obu szafek.

**Sugestia dla Claude’a:** nie zmieniać szafki źródłowej przy kopiowaniu. Jasno rozróżnić „skopiuj kolor” i „skopiuj płytę”, a przy kopiowaniu płyty zachować identyfikator, arkusz i powiązany kod. **Test odbioru:** własny materiał w kolorze wzornika i spoza niego, zakres ciągu, porównanie plików CSV.

---

### N209 [P2] — OTWARTE: „fronty w linii” tworzy 20 mm uskoku między dwoma nakładanymi frontami

**Odtworzenie:** w jednym ciągu ustaw dwie szafki 600 × 720 × 560 mm z płytą frontu 18 mm, bez pleców i ręcznego odsunięcia. Pierwsza ma nakładane drzwi. Druga ma domyślne fronty wpuszczane, ale jej jedyna kolumna to szuflady z ustawieniem frontów „na korpusie”. Rzut z góry przy „korpusy w linii” pokazuje oba widoczne fronty w tej samej linii. Po „fronty w linii” szafka z szufladami jest dodatkowo wypchnięta o 20 mm. Odtworzone w Makiecie prostej i szczegółowej w obu buildach. Kontrola: po ustawieniu także ogólnego trybu szafki szuflad na nakładany, fronty pozostają w linii.

**Sugestia dla Claude’a:** wyznaczać lico z rzeczywistego montażu wygenerowanych frontów, z obsługą per-kolumnowych ustawień szuflad. Przy frontach o różnych licach w jednej szafce wskaż, które lico jest odniesieniem. **Test odbioru:** drzwi i szuflady nakładane, odwrócone dziedziczenie i przypadek mieszany, pomiar na rzucie.

---

## Reguły słojów, własne płyty i granice rozkroju — 2026-12-05

Powtórzone w obu lokalnych buildach webowych z `main` `695f13a3487572f2d15a72b14a2f92c217926974`, na danych syntetycznych.

### N208 [P2] — OTWARTE: zastosowanie własnej płyty w całym projekcie nie przenosi wymiaru arkusza

**Odtworzenie:** w projekcie z dwiema szafkami 600 × 720 × 560 mm wybierz na korpus pierwszej własną płytę z arkuszem 600 × 500 mm i kliknij „Cały projekt” w pytaniu o pozostałe szafki. Druga dostaje właściwą nazwę i identyfikator płyty, ale kontrola arkusza nie zgłasza przy niej boku 720 × 560; komunikat pojawia się dopiero po odświeżeniu. Odwrotnie: po przejściu zespołowym na arkusz 2800 × 2000 mm druga szafka przez chwilę nadal zgłasza, że bok nie mieści się na poprzednim arkuszu. Odświeżenie ponownie porządkuje komunikaty.

**Sugestia dla Claude’a:** przy zmianie materiału w zakresie odtworzyć pełne metadane tej samej płyty, jak przy przypisaniu jednej szafce. **Test odbioru:** zwykła płyta → własny mały arkusz → własny duży arkusz, w szafce źródłowej i docelowej, bez odświeżania.

---

### N207 [P2] — OTWARTE: CSV zamawia jedną długą listwę, którą aplikacja rozkłada na dwa kawałki

**Odtworzenie:** wisząca szafka 800 × 720 × 320 mm z dwojgiem drzwi, zawieszeniem na listwie i dystansem 18 mm. Własny arkusz 825 × 800 mm (użyteczne około 786,2 × 761,2 mm), fikcyjny kod testowy `QATEST825`. Rozkrój w aplikacji rozkłada listwę dystansową na kawałki 740 × 60 i 60 × 60 mm. CSV ma jedną formatkę 800 × 60 mm, której nie da się wykonać z zadeklarowanego użytecznego arkusza, a panel eksportu nie wskazuje różnicy. Nie importowano do prawdziwego zamówienia.

**Sugestia dla Claude’a:** przy elementach przeznaczonych do cięcia z kawałków jawnie rozróżnić długość do montażu od listy prostokątów do Kornera; pokazać wybór, czy użytkownik używa resztek, czy zamawia wykonalne odcinki. **Test odbioru:** listwa mieszcząca się w całości, dzielona z odpadów i niemożliwa do cięcia z przypisanego arkusza.

---

### N206 [P3] — OTWARTE: lakierowane drzwi nadal sprawdzane względem arkusza laminatu

**Odtworzenie:** dla drzwi na osobnej własnej płycie wybierz arkusz 600 × 500 mm. Aplikacja prawidłowo alarmuje, że drzwi 714 × 596 nie mieszczą się na tym arkuszu. Włącz „Lakierowanie (MDF)” → „Fronty”. Drzwi przechodzą do listy „Do lakierni” i znikają z CSV, lecz dokładnie ten sam błąd wymiaru laminatu nadal widnieje w Uwagach. Nie testowano limitów konkretnej lakierni.

**Sugestia dla Claude’a:** nie używać wymiarów niezamawianego laminatu do kontroli MDF kierowanego do lakierni; jeśli jest osobny limit MDF, podać go oddzielnie. **Test odbioru:** włączenie/wyłączenie lakierowania przy za małym arkuszu frontowym; pozostałe błędy zwykłych płyt mają pozostawać widoczne.

---

### N205 [P2] — OTWARTE: polecenie „widoczne wzdłuż” nie zmienia wcześniej ustawionych frontów w poprzek

**Odtworzenie:** w Formatkach wybierz „fronty w poprzek”, a potem „widoczne wzdłuż, niewidoczne dowolnie”. Boki mają wybrane „wzdłuż”, dno „dowolnie”, lecz widoczne drzwi nadal „w poprzek”. Dla frontu testowego w CSV pozostaje 616 × 714 mm i Struktura 1; dopiero „wszystkie wzdłuż” daje 714 × 616 mm. Tak samo w zakresie projektu i pomieszczenia.

**Sugestia dla Claude’a:** polecenie „widoczne wzdłuż” powinno objąć również fronty albo mieć nazwę mówiącą, że zachowuje poprzednią regułę frontów. **Test odbioru:** kolejność obu poleceń, z ręcznym wyjątkiem i bez; sprawdzić panel, zapis i CSV.

---

## Historia operacji i spójność wydruku — 2026-12-05

Powtórzone w obu lokalnych buildach webowych z `main` `695f13a3487572f2d15a72b14a2f92c217926974`, na danych syntetycznych. Kontrole: natychmiastowe Cofnij/Ponów odtwarza dane po przeniesieniu i po obu sposobach usunięcia pokoju; eksport PDF sprawdzono w rzeczywistych plikach.

### N204 [P2] — OTWARTE: PDF nie informuje, że rozkrój pominął niemożliwe formatki

**Odtworzenie:** przypisz szafce 600 × 800 × 560 mm własną płytę z arkuszem 600 × 500 mm (po okrawaniu 561,2 × 461,2). W PDF w zestawieniu szafki nadal są dwa boki 800 × 560, dwa wieńce/dna 564 × 560 i jedne drzwi 794 × 596 z tej płyty. W planie rozkroju przy materiale widnieje 0 arkuszy, bez zaznaczenia, że pięciu formatek nie da się rozmieścić. Jest tylko rysunek rozkroju osobnego HDF. Odbiorca samego PDF nie dowiaduje się, że plan jest niekompletny.

**Sugestia dla Claude’a:** na stronie rozkroju w PDF podać odrzucone pozycje, wymiary, ilości i przyczynę, a niepoprawną grupę wyraźnie oznaczyć. **Test odbioru:** wszystkie odrzucone, częściowo odrzucone, poprawny rozkrój i osobne grupy materiałów.

---

### N203 [P1] — OTWARTE: zbiorcza tabela w PDF przypisuje obie szafki do jednego dekoru

**Odtworzenie:** dwie szafki 600 × 720 × 560 mm. Korpusy z płyt o tej samej nazwie „Płyta”, grubości 18 mm i tym samym kolorze wzornika, ale z odmiennymi polami dekoru („QA Oak” i „QA Ash”). Indywidualne strony PDF pokazują po dwa boki 720 × 560 z właściwego dekoru. Zbiorcza tabela „Formatki całego projektu” pokazuje w jednym wierszu cztery boki jako „Płyta QA Oak”, choć arkusze rozkroju w tym samym PDF i panel CSV rozróżniają oba dekory. To osobny objaw w PDF, nie powtórzenie błędu grupowania w formatach ekranowych i rozkroju z N170.

**Sugestia dla Claude’a:** w zbiorczej tabeli PDF grupować po tożsamości materiału tak jak w aktualnych formatkach ekranowych i CSV. **Test odbioru:** dwa różne dekory przy tej samej nazwie, grubości i kolorze, oraz przypadek kontrolny z naprawdę wspólnym dekorem.

---

### N202 [P1] — OTWARTE: Ctrl+Z w polu nazwy może przenieść szafkę i zmienić nazwę innego pokoju

**Odtworzenie:** przenieś wolnostojącą szafkę z Kuchni do Biura. Będąc w Biurze, kliknij ołówek nazwy pomieszczenia i wpisz roboczą nazwę. Bez opuszczania pola naciśnij Ctrl+Z. Tekst nie zostaje cofnięty, szafka wraca do Kuchni, a pole z tekstem jest nadal aktywne. Naciśnięcie Enter nadaje tę nazwę Kuchni, nie Biuru. W obu wersjach zapis zawiera powrót szafki oraz zmianę nazwy niewłaściwego pomieszczenia.

**Sugestia dla Claude’a:** nie przechwytywać natywnego cofania podczas pisania w polu; przypisać otwartą edycję do konkretnego identyfikatora pokoju. **Test odbioru:** Ctrl+Z i Enter podczas edycji pokoju po wykonaniu innej operacji; ani szafka, ani inny pokój nie zmieniają się.

---

### N201 [P2] — OTWARTE: samo obejrzenie innego pokoju usuwa możliwość ponowienia operacji

**Odtworzenie:** przenieś wolnostojącą szafkę z Kuchni do Biura. Kliknij „Cofnij”; szafka wróci do Kuchni, a „Ponów” stanie się dostępne. Kliknij Biuro tylko po to, żeby je obejrzeć, nie zmieniając wyposażenia ani wymiarów. „Ponów” jest już nieaktywne. Kontrola: bez przełączania pokoju „Ponów” poprawnie powtarza przeniesienie.

**Sugestia dla Claude’a:** oddzielić zmianę widoku od historii operacji na projekcie; samo przełączenie istniejącego pokoju nie powinno czyścić historii ponawiania. **Test odbioru:** przeniesienie, cofnięcie, przełączenie widoku, ponowienie; faktyczna nowa edycja nadal zamyka tę gałąź historii.

---

### N200 [P1] — OTWARTE: przesunięcie ręcznego otworu kasuje wybór usłojenia i oklejenia formatki

**Test UI i pobranego CSV**, main `695f13a3487572f2d15a72b14a2f92c217926974`, oba lokalne buildy webowe. Szafka 600 × 720 × 560 mm, „Kierunek usłojenia ma znaczenie”, przeszkoda 80 × 80 mm, 30 mm od lewego zewnętrznego boku i 120 mm od tyłu, przez pełną wysokość, z włączonymi otworami. W Formatkach przy „Dno / wieniec — otwór …” wybierz „w poprzek” i włącz oklejanie tyłu. Następnie w „Elementach kolizyjnych” zmień tylko „Od tyłu” z 120 na 140 mm. Formatka ma ten sam prostokąt, lecz wraca „wzdłuż” i znika ręczne oklejenie tyłu. W CSV `560 × 564` ze wskazaniem dwóch oklejanych krawędzi zmienia się na `564 × 560` z jedną krawędzią. Oba ustawienia są nadal pod starą nazwą formatki w zapisie. Problem dotyczy usłojenia i oklejania prostokąta, nie przekazywania otworu do CNC.

**Drugi objaw tego samego mechanizmu:** dwie dodatkowe formatki nazwane „Półka luzem”, jedna 710 × 75 mm (1 szt.), druga 805 × 80 mm (2 szt.). Zmiana „w poprzek” i włączenie przedniej krawędzi w wierszu 710 powoduje tę samą zmianę w wierszu 805, mimo że go nie klikano. W tekście CSV obie pozycje zmieniają orientację i dostają oklejanie. Odtworzone w obu buildach; test odbioru powinien objąć także dwie różne formatki o identycznej nazwie.

**Sugestia dla Claude’a:** przypiąć ręczne wybory do stabilnego identyfikatora formatki, a przy faktycznym podziale lub zastąpieniu części jawnie obsłużyć przeniesienie wyborów. **Test odbioru:** przesunięcie ręcznego otworu bez zmiany formatu zachowuje usłojenie i liczbę oraz położenie oklejanych krawędzi w UI i CSV; PDF nadal odnotowuje aktualne położenie otworu.

---

## Import pomieszczeń i eksport po ponownym otwarciu — 2026-12-05

Sprawdzone na `main` `695f13a3487572f2d15a72b14a2f92c217926974`, w obu lokalnych buildach webowych, na projektach syntetycznych. Kontrola: „Anuluj” nie zmienia projektu, „Zastąp cały projekt” zachowuje badane dane z pliku. Błędy poniżej dotyczą „Dodaj jako nowe pomieszczenie”.

### N199 [P3] — OTWARTE: trzeci pokój o tej samej nazwie dostaje ponownie końcówkę „(2)”

**Odtworzenie:** do projektu z pomieszczeniem „Kuchnia QA” dołącz dwa razy plik z pomieszczeniem „Kuchnia QA”. Trzy zapisane pomieszczenia mają osobne identyfikatory, ale nazwy to „Kuchnia QA”, „Kuchnia QA (2)” i ponownie „Kuchnia QA (2)”. Trudniej odróżnić te dwa pomieszczenia przy wyborze; nie stwierdzono utraty szafek.

**Sugestia dla Claude’a:** wybierać kolejny wolny numer, sprawdzając również istniejące nazwy z sufiksami. **Test odbioru:** trzy importy tego samego pokoju oraz import przy zajętych numerach (2) i (3).

---

### N198 [P2] — OTWARTE: usunięcie jednego własnego kawałka usuwa też inne po imporcie

**Odtworzenie:** przygotuj dwa testowe pliki JSON z własnym kawałkiem o tym samym identyfikatorze, ale innych wymiarach (w próbie: 900 × 600 oraz 1100 × 500 mm). Dołącz plik jako nowe pomieszczenie. Po dołączeniu oba wpisy mają ten sam identyfikator. Po kolejnym dołączeniu w próbie kliknięcie „Usuń ten kawałek” przy 900 × 600 usunęło też wpisy 1100 × 500; lista w zapisie stała się pusta. Odtworzone przez rzeczywisty import JSON i kliknięcie w karcie rozkroju.

**Sugestia dla Claude’a:** przy łączeniu nadać niezależnym kawałkom unikatowe identyfikatory, a w przypadku tego samego fizycznego kawałka wyjaśnić konflikt zamiast niejawnie go mnożyć. **Test odbioru:** po imporcie i odświeżeniu usunięcie jednej widocznej pozycji nie usuwa drugiej bez zgody.

**Uzupełnienie 6.12, oba buildy (zapisane przez UI):** Zapisz projekt zawierający jeden własny kawałek 1900 × 850 mm (`qty=1`) i formatkę 1800 × 800. Wczytaj jego plik jako „Zastąp cały projekt”, a następnie dołącz ten sam plik jako kolejny pokój. Po dołączeniu rozkrój fizycznie używa **dwóch** kawałków o tym samym ID, nie tylko powiela wpis: w próbie na pierwszym kładzie formatkę QA, na drugim drzwi i bok. Jeśli to ta sama sztuka zapisana w kopii, drugi kawałek nie istnieje. Nie ustalano, o ile zmieniłaby się całkowita liczba nowych arkuszy po usunięciu powtórki. To skutek tego samego konfliktu co N198, nie nowy numer.

---

### N197 [P1] — OTWARTE: import może podmienić kod Kornera i grubość własnej płyty szafki

**Odtworzenie:** zapisz dwie wersje projektu z tą samą własną płytą (ten sam wewnętrzny identyfikator). W wersji A testowa płyta jest jasna, 18 mm, z kodem `QATEST18`; w B ciemna, 22 mm, z kodem `QATEST22`. Otwórz A, wczytaj JSON z B i wybierz „Dodaj jako nowe pomieszczenie”. Przed dołączeniem plik CSV z B ma kod `QATEST22`. Zaraz po dołączeniu panel nadal pokazuje ciemną płytę 22 mm, lecz jej formatki idą w CSV z kodem `QATEST18`. Po odświeżeniu szafka z B przechodzi na jasną płytę 18 mm. W PDF przed odświeżeniem są obie płyty; po odświeżeniu nie ma już ciemnej. Kody w tej pierwszej próbie były fikcyjne, nie składano zamówienia. **Druga próba, obie płyty 18 mm:** Śnieżna biel `WDCWIOLAM0263` i Dąb Sonoma `WDCWIOLAM0295`; ten sam identyfikator płyty w dwóch wersjach. Po dołączeniu sześć wierszy Dębu Sonoma szło z kodem Śnieżnej bieli, a po odświeżeniu ciemniejsza płyta znikała z PDF. Wynik w obu buildach; 22 mm nie jest warunkiem błędu.

**Sugestia dla Claude’a:** wykrywać ten sam identyfikator przy różnych parametrach lub kodach, a bez uzgodnienia nie scalać płyt. Rozdzielając materiał, przepiąć szafki, kody Kornera i powiązane resztki. **Test odbioru:** import dwóch kopii z rozbieżną płytą i kontrola wymiarów formatek, PDF oraz kodu CSV natychmiast po imporcie i po ponownym otwarciu.

---

## Sugestie do poprawy po audycie PR #46 — 2026-12-05

Sprawdzone na `main` `695f13a3487572f2d15a72b14a2f92c217926974`. Pełna regresja: 181 zestawów, 6230 sprawdzeń OK. Poniższe przypadki odtworzono w dodatkowych próbach, w obu lokalnych podglądach webowych.

### N196 [P3] — OTWARTE: „Dopasuj” nie mieści całego rysunku w makiecie szczegółowej

**Odtworzenie:** przy oknie 1440 × 950 px włącz jednoczesny widok przodu i góry w Makiecie szczegółowej i kliknij „Dopasuj”. Obszar widoku ma 705 px wysokości, a dół rysunku wypada na 963 px, czyli 258 px poniżej widocznego obszaru. Trzeba przewinąć. W Makiecie prostej ten sam projekt mieści oba rzuty. Potwierdzone w obu wersjach webowych.

**Sugestia dla Claude’a:** dopasować skalę do łącznej szerokości i wysokości obu rzutów z odstępem. Jeśli funkcja ma dopasowywać tylko szerokość, tak ją nazwać. **Test odbioru:** oba rzuty widoczne bez przewijania przy 1440 × 950 i przy mniejszych oknach; pojedyncze rzuty nadal dopasowują się poprawnie.

---

### N195 [P2] — OTWARTE: Nazwy szafek nachodzą na siebie w bocznym rzucie ciągu

**Odtworzenie:** dodaj szafkę i jej kopię; w „Ciąg” → „Z boku” napisy „Szafka 1” i „Szafka 1 (kopia)” nachodzą na siebie. Potwierdzone w trzech trybach (Makieta prosta, Makieta szczegółowa, Techniczny) w obu wersjach webowych.

**Sugestia dla Claude’a:** pokazywać w rzucie bocznym etykietę aktywnej szafki albo rozmieścić pozostałe nazwy w odnośnikach lub legendzie. **Test odbioru:** dwie i więcej szafek, różne długości nazw i skale; napisy nie nachodzą na siebie i można przypisać nazwę do szafki.

---

### N194 [P1] — OTWARTE: Druga karta przeglądarki po cichu nadpisuje zapisaną zmianę projektu

**Odtworzenie:** otwórz ten sam projekt w dwóch kartach jednego profilu. W karcie A zmień nazwę projektu i poczekaj na zapis. W karcie B, która wciąż pokazuje starą nazwę, zmień tylko szerokość ściany z 3600 na 3700 mm. Po zapisie projekt ma 3700 mm, ale wraca stara nazwa, także po odświeżeniu A. Potwierdzone w obu wersjach webowych. To inny przypadek niż N191: pierwsza zmiana była już zapisana.

**Sugestia dla Claude’a:** sprawdzać zapisaną wersję projektu przed zapisem z drugiej karty; zsynchronizować zmiany lub zablokować zapis nieaktualnej wersji z czytelnym komunikatem. **Test odbioru:** dwie karty ze zmianami różnych pól i tego samego pola; brak cichej utraty zapisanej zmiany.

---

### N193 [P3] — OTWARTE: Fałszywy alert o braku kodu po wpisaniu spacji

**Odtworzenie:** dla Dębu Sonoma wpisz samą spację w pole kodu płyty lub okleiny. Panel ostrzega o braku kodu, ale CSV zawiera odpowiednio domyślne `WDCWIOLAM0295` i `SIGOBRABS1119`.
**Sugestia:** w podglądzie, ostrzeżeniach i eksporcie korzystaj z tej samej reguły: wartość po normalizacji albo kod domyślny. Test odbioru: pole puste, same spacje, prawidłowy kod własny i materiał bez kodu domyślnego. Nie zakładaj minimalnej długości bez specyfikacji katalogu.

---

### N192 [P2] — OTWARTE: Długa nazwa szafki znika z Info1 w CSV (regresja)

**Odtworzenie:** nazwij jedyną szafkę „Szafka pod umywalkę obok pralki z koszem i dwiema szufladami” (60 znaków) i pobierz CSV do Korner Go. `Info1` jest puste; `Info3` zawiera urwany początek bez wielokropka. W #45 skrót trafiał do `Info1` z wielokropkiem.
**Sugestia:** zacznij zapis nazw od `Info1`, nie przekraczaj 50 znaków na pole i jawnie oznacz utracony tekst. Test odbioru: pojedyncze nazwy 49, 50, 51 i 60 znaków oraz lista wielu szafek.

---

### N191 [P1] — OTWARTE: Ostatnia zmiana może zniknąć po szybkim F5

**Odtworzenie:** w trybie technicznym zmień szerokość szafki z 600 na 777 mm, zatwierdź pole i od razu odśwież. Wraca 600 mm. Po poczekaniu na autozapis wraca 777 mm.
**Sugestia dla Claude’a:** zabezpiecz zatwierdzoną zmianę na wypadek odświeżenia albo pokaż ostrzeżenie o niezapisanej zmianie. Test odbioru: odśwież natychmiast po zatwierdzeniu wymiaru i sprawdź zachowanie bez utraty danych lub bez cichej utraty.

---

**Poza zgłoszeniami:** wycięcia wykonujemy ręcznie przy montażu. CSV Kornera ma służyć do cięcia i oklejania prostokątnych formatek; pełny wymiar i położenie otworu pozostają w PDF. Nie dodawać instrukcji CNC do CSV.

---

### N190 [P3] — OTWARTE: błędna treść komunikatu przy frezie równym grubości płyty

**Test UI**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: w syntetycznym projekcie z płytą korpusu 18 mm wybrano plecy „We frezie” i ustawiono szerokość frezu z grubości płyty na 18 mm. Aplikacja prawidłowo sygnalizuje, że z płyty nic nie zostanie, ale podaje nieprawdziwe porównanie „Frez 18 mm jest szerszy niż płyta 18 mm”: wymiary są równe. Po ręcznej zmianie frezu na 17 mm ten konkretny komunikat znika. Problem dotyczy treści komunikatu, a nie samego wykrycia nieprawidłowej geometrii. Przy komunikacie nie ma akcji korekty; nie oceniono, czy 17 mm zapewnia wystarczającą wytrzymałość. Inne ostrzeżenia w projekcie są niezależne.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** rozróżnić równość od przekroczenia oraz rozważyć działanie pomagające bezpiecznie zmienić frez po wybraniu właściwego wymiaru. **Test odbioru:** frez mniejszy, równy i większy od grubości płyty, inne materiały, treść, działanie korekty oraz wytrzymałość pozostałej ścianki. NAPRAWIONE po pozytywnej weryfikacji.

---

### N189 [P1] — OTWARTE: tip-on przecina element kolizyjny bez ostrzeżenia o odbojniku

**Test UI i obliczeń**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: syntetyczna szafka stojąca 600 × 720 × 560 mm bez pleców, jedne drzwi bez uchwytu z tip-on, przeszkoda 40 × 100 mm od lewego boku 550 mm, od tyłu 460 mm, pełna wysokość, bez zabudowy. `computeGeo` umieszcza tip-on w x=567–582, y=686–702, z=0–89 mm od frontu. Przeszkoda obejmuje x=550–590, y=18–702, od tyłu z=460–560, co w tej szafce odpowiada 0–100 mm od frontu. Obrysy nakładają się we wszystkich trzech osiach. W UI jest uwaga o odsłoniętej przeszkodzie i informacja o skróceniu boku, ale brak ostrzeżenia, że odbojnik przecina przeszkodę; element i tip-on są uwzględnione w projekcie. Fizycznego montażu nie sprawdzono. To inny problem niż N188: tutaj podpora jest, lecz w przestrzeni odbojnika znajduje się osobna przeszkoda.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** porównać bryłę tip-on z elementami i ich zabudową we wspólnym układzie współrzędnych, proponować wykonalne miejsce lub inne otwieranie. **Test odbioru:** przeszkoda na trasie i poza nią, przy górze/dole, lewa/prawa strona, zabudowa, przyciski, plan oraz wizualizacja. NAPRAWIONE po pozytywnym teście.

---

### N188 [P1] — OTWARTE: tip-on wybrany na cofniętej półce wisi poza płytą

**Test UI i obliczeń**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: syntetyczna szafka stojąca 600 × 2000 × 560 mm, jedna kolumna, jedne drzwi bez uchwytu z tip-on, jedna półka na środku, dodatkowe cofnięcie półki 200 mm. Zestawienie pokazuje półkę głębokości 360 mm i jeden tip-on; brak uwagi o braku podparcia. Geometria `computeGeo` wybiera półkę na wysokości y=991 mm jako podparcie; bryła odbojnika jest y=1009–1025 mm oraz z=0–89 mm od frontu, a przednia krawędź półki zaczyna się dopiero z=200 mm. W tym modelu odbojnik w ogóle nie leży nad płytą, zatem samo istnienie półki nie zapewnia mocowania. Test nie obejmuje fizycznego montażu. Odmienny wariant od N145: tutaj półka istnieje, ale jest cofnięta za odbojnikiem.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** przy wyborze podparcia sprawdzić rzeczywisty obrys płyty i położenie mocowania; jeśli wybrana półka nie dosięga, zaproponować inną odpowiednią płytę lub wykonalną zmianę, z zachowaniem działania drzwi. **Test odbioru:** półka w licu i cofnięta mniej/więcej niż długość odbojnika, różne głębokości, klapy, fixy, inna podpora, ostrzeżenia i przyciski, plan okuć i wizualizacja. NAPRAWIONE po pozytywnym teście.

---

### N187 [P2] — OTWARTE: zalecenie jednego podnośnika w narożniku bez przycisku

**Test UI i obliczeń**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: syntetyczna szafka narożna z ramieniem po prawej, 600 × 400 × 560 mm, jedna klapa do góry, wybrane dwa podnośniki. Uwaga informuje „drugi podnośnik nie ma boku do przykręcenia ... Daj jeden mocniejszy”, ale nie ma przy niej przycisku. Zamówienie pokazuje 2 × 80 N, a geometria rysuje tylko jeden podnośnik, bo drugiego boku brak. Ręczne kliknięcie „1” w ustawieniach zmienia dobór na auto 150 N, zamówienie na 1 × 150 N i usuwa tę uwagę. Jest to sprawdzone dla tej klapy według tabeli aplikacji, nie dla wszystkich frontów ani fizycznego montażu.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** rozważyć przycisk wyboru jednego podnośnika z ponownym doborem jego siły, a gdy jeden nie wystarcza, wyraźnie zaoferować inne możliwe rozwiązanie. **Test odbioru:** oba boki ramienia, klapa w górę i dół, jeden wystarczający i niewystarczający podnośnik, kliknięcie, geometria i zamówienie. NAPRAWIONE po pozytywnym teście.

---

### N186 [P3] — DO OCENY: uwaga o odsłoniętym elemencie proponuje zabudowę bez przycisku

**Test UI**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: syntetyczna szafka 800 × 720 × 560 mm z elementem kolizyjnym 100 × 100 mm przy tylnej ścianie, na pełną wysokość, bez zabudowy. Uwaga „Element kolizyjny nie ma zabudowy ... Włącz zabudowę, jeśli ma być schowany” wskazuje opcjonalną czynność, ale przy komunikacie nie ma przycisku. Ręczne otwarcie karty „Elementy kolizyjne” i zaznaczenie „Zabuduj element (odgrodź od wnętrza)” usuwa tę uwagę. To uwaga warunkowa: odkryty element może być celowy; nie uznano samego braku zabudowy za zawsze błędny. Działania przy komunikacie nie ma do kliknięcia. Inna uwaga o szufladzie dotyczy N184.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** rozważyć przycisk włączenia zabudowy lub przejścia do odpowiedniego elementu, z uwzględnieniem skutków dla formatek. **Test odbioru:** jeden i kilka elementów, różne wysokości i położenia, kliknięcie, formatki i kolizje, możliwość pozostawienia bez zabudowy. NAPRAWIONE po pozytywnym sprawdzeniu.

---

### N185 [P3] — DO OCENY: błąd grubości płyty odsyła do poprawki bez działania przy komunikacie

**Test UI**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: w syntetycznym projekcie w karcie „Płyty” zmieniono grubość wspólnej płyty korpusu, półek i frontów z 18 na 0 mm. Komunikat poprawnie wykrywa błąd i poleca „Popraw ją w karcie Płyty”, lecz przy komunikacie nie ma przycisku przejścia do pola ani przywrócenia wartości. Ręczne wpisanie 18 mm usuwa ten komunikat; pozostałe uwagi są niezależne. Nie należy wybierać 18 mm automatycznie jako jedynej poprawnej grubości. Zgłoszenie dotyczy zasady użytkownika dotyczącej działania przy komunikacie, nie braku walidacji.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** rozważyć przycisk prowadzący do właściwego pola lub bezpieczny wybór wartości przy uwzględnieniu osobnych materiałów. **Test odbioru:** grubość 0 w każdej płycie, wspólne i oddzielne materiały, działanie przycisku, obliczenia i lista formatek. NAPRAWIONE po pozytywnej weryfikacji.

---

### N184 [P2] — OTWARTE: fałszywa kolizja boczna szuflady i zapętlone zalecenia NL

**Test UI i obliczeń**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: syntetyczna szafka 800 × 720 × 560 mm bez pleców, szuflada V-BOX NL 550 i lewy fix 200 mm ze wspornikiem, element od lewego boku 20 mm, szerokość 100 mm, głębokość 100 mm, pełna wysokość, bez zabudowy. Geometria podaje element x=20–120 mm, początek skrzynki x=200 mm: w poziomie nie zachodzą na siebie. Mimo to komunikat „NL 550 sięga elementu” proponuje NL 450. Po kliknięciu w zamówieniu jest NL 450, ale pojawia się propozycja głębszej NL 550. Po kliknięciu powrotu wraca błąd i przycisk NL 450. Oba przyciski zmieniają prowadnice, ale zalecenia zapętlają się. Pozostaje niezależna uwaga o braku zabudowy. Montażu fizycznego nie sprawdzono.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** sprawdzać rzeczywisty obrys skrzynki, prowadnic i zabudowy w trzech osiach oraz stosować te same kryteria dla obu zaleceń. **Test odbioru:** przeszkoda obok i na drodze szuflady, fixy lewe i prawe, różne systemy, klikanie obu przycisków, wymiary i zamówienie. NAPRAWIONE po pozytywnym teście.

---

### N183 [P2] — OTWARTE: dwa nakładające się wycięcia tworzą kolidujące ścianki zabudowy bez ostrzeżenia

**Test UI i obliczeń**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: syntetyczna szafka 600 × 720 × 560 mm, bez pleców, dwa tylne wycięcia narożne lewe i prawe po 400 × 100 mm, pełna wysokość i zabudowa obu. Obszary wycięć nakładają się na szerokości 200 mm. Aplikacja podaje tylko informacje o przesunięciu nóżek, a w zestawieniu podaje cztery osobne ścianki zabudowy. `computeGeo` potwierdza, że ścianka boczna lewego wycięcia (x 400–418, głębokość 0–118) wchodzi w obszar prawego wycięcia (x 200–600, głębokość 0–100); analogicznie prawa wchodzi w lewe. W tej konfiguracji nie ma ostrzeżenia o tej kolizji ani przycisku korekty. Montażu fizycznego nie sprawdzono.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** wykrywać przestrzenne przecięcie wycięć i ich zabudów, a następnie umożliwić odpowiednią zmianę wymiarów lub wspólną zabudowę. **Test odbioru:** wycięcia rozdzielone, stykające i nakładające się, różne głębokości i wysokości; sprawdzić przyciski, ścianki, formatki, wizualizację i zamówienie. NAPRAWIONE po pozytywnym teście.

---

### N182 [P2] — OTWARTE: podział kolumny z rurą powiela szuflady w innym segmencie

**Test UI**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: syntetyczna szafka 2100 × 2000 × 560 mm, jedna kolumna z półką na 400 mm, w dolnym segmencie jedna szuflada V-BOX, w górnym dwoje drzwi i drążek 2062 mm. Przy ostrzeżeniu rury kliknięto „Podziel kolumnę przegrodą”. Powstają dwie kolumny, każda z szufladą: w zestawieniu front, dno i tył szuflady mają ilość 2 zamiast 1. Podział zmienia wymiary szuflad, a nie tylko podpiera drążek; treść przycisku nie uprzedza o powieleniu. Pojawia się również osobny błąd kolizji mocowań półek. Sprawdzono stan interfejsu i obliczenia; montażu fizycznego nie badano.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** ustalić z projektantem oczekiwany sposób podziału różnych segmentów; przed zmianą pokazać konsekwencje i pozwolić zdecydować, co zrobić z szufladą. **Test odbioru:** szuflady w jednym i wielu segmentach, inne wyposażenie, działanie przycisku, cofnięcie, formatki i zamówienie. NAPRAWIONE po pozytywnym sprawdzeniu.

---

### N181 [P2] — OTWARTE: podział kolumny z trzema lub więcej drzwiami zmienia strony zawiasów (nowy wariant N165)

**Test funkcji i UI**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: syntetyczna szafka 2100 × 2000 × 560 mm, jedna kolumna, trzy drzwi, jeden drążek 2062 mm. `computeGeo` przed podziałem określa kierunki kolejnych drzwi L/L/P. W UI kliknięto „Podziel kolumnę przegrodą” przy ostrzeżeniu drążka; powstają kolumny z dwoma i jednymi drzwiami. Test produkcyjnych funkcji `kolumnaNaDwie` oraz `computeGeo` dla tych danych pokazuje po podziale L/P/P, czyli kierunek środkowego skrzydła zmienia się z lewego na prawy. Dla czterech drzwi test funkcji daje przed L/L/P/P, po L/P/L/P; dla dwojga kontrolnie L/P przed i po. UI nie przedstawia tej zmiany w treści przycisku; szczegółowego otwierania 3D i kolizji w tym wariancie nie sprawdzono. N165 oznaczono naprawione **wyłącznie dla pary**, czego ten wynik nie unieważnia; jest to nowy wariant większej liczby frontów, nie ponowne zgłoszenie poprawionej pary.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** ocenić rzeczywiste możliwości zachowania stron po zmianie konstrukcji albo wyraźnie uprzedzić o skutkach i umożliwić wybór; sprawdzić podparcie, otwieranie i okucia. **Test odbioru:** 1–5 drzwi, ręczne i automatyczne strony, fixy, interfejs, działanie przycisku i cofanie, geometria, plan i zamówienie. NAPRAWIONE po pozytywnym sprawdzeniu.

---

### N177 [P3] — DO OCENY: ostrzeżenie o zbyt małym luzie drzwi bez przycisku korekty

**Test UI**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: nowy syntetyczny projekt, domyślna szafka 600 × 720 × 560 mm z dwojgiem drzwi. W karcie „Luzy drzwi” ustawić „Między drzwiami” na 1 mm. Uwaga mówi „Luz między drzwiami poniżej 2 mm — mogą się blokować przy otwieraniu”; ma tylko przycisk oznaczenia jako przeczytane, bez przycisku ustawiającego zalecaną wartość. Ręczna zmiana pola z 1 na 2 mm usuwa tę uwagę. To wykryty problem z możliwą ręczną korektą; brak przycisku należy ocenić według późniejszej zasady użytkownika, a nie przedstawiać jako brak wykrycia. Przypadek nie dotyczy wyjątków odnośnie do rozmiaru arkusza lub blatu. Otwierania i innych ustawień w tym teście nie badano.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** rozważyć przycisk ustawienia 2 mm z uwzględnieniem własnych luzów kolumn i skutków dla formatek. **Test odbioru:** 0/1/2 mm, drzwi w kilku kolumnach oraz ręczny luz kolumny, kliknięcie przycisku, geometria, wyrównanie i nowe ostrzeżenia. NAPRAWIONE po pozytywnej weryfikacji.

---

### N178 [P2] — OTWARTE: zalecane wzmocnienie szerokiej szuflady bez przycisku i w zamówieniu

**Test UI**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: nowy syntetyczny projekt, szafka 800 × 720 × 560 mm; w kolumnie wybrać „Szuflady” (domyślne V-BOX). Uwaga „szuflada szersza niż 600 mm — wzmocnij dno kątownikiem (Sevroll 40343)” wskazuje konkretne działanie, ale ma wyłącznie przycisk oznaczenia jako przeczytane. W widocznym zestawieniu produktów nie znaleziono pozycji kątownika 40343. Nie sprawdzono, czy ten element jest faktycznie wymagany przez producenta ani ręcznego sposobu jego dodania; nie twierdzę, że szuflada jest z pewnością niemontowalna. Według zasady użytkownika samo ostrzeżenie wymagające działania nie wystarcza bez działającego przycisku. W projekcie jest osobna uwaga o różnicy wysokości frontów.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** sprawdzić wymóg i sposób montażu w dokumentacji, a jeśli właściwy — rozważyć dodanie działającego wyboru wzmocnienia z odpowiednią pozycją w zamówieniu lub innej wykonalnej korekty. **Test odbioru:** szerokości wokół 600 mm, wszystkie systemy szuflad, kliknięcie każdej opcji, rzeczywista pozycja/ilość, formatki, montaż i wycena. NAPRAWIONE po pozytywnym teście.

---

### N179 [P2] — OTWARTE: błąd zerowej głębokości półki wskazuje korektę bez przycisku

**Test UI**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: nowy syntetyczny projekt, domyślna szafka 600 × 720 × 560 mm z półką. W karcie „Luzy drzwi” ustawić „Dodatkowe cofnięcie półki” na 560 mm. Program zgłasza „Głębokość półki wychodzi zero lub mniej — zmniejsz cofnięcie półki”, a ponadto błędy zerowej formatki i kołków; przy pierwszym komunikacie nie ma przycisku wykonania proponowanej zmiany. Ręczne przywrócenie cofnięcia 0 mm usuwa wszystkie trzy wskazane błędy. To nie brak wykrycia, tylko brak sprawdzonego działania przy komunikacie zgodnie z zasadą użytkownika; nie twierdzę, że zawsze należy wybierać 0 mm.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** rozważyć wykonalny przycisk korekty cofnięcia lub wybór wartości po uwzględnieniu kolizji z klapą i mocowań. **Test odbioru:** cofnięcie bliskie oraz ponad głębokością, różne fronty i plecy, działanie przycisku i wpływ na półki, kołki, wymiary oraz inne ostrzeżenia. NAPRAWIONE po pozytywnym teście.

---

### N180 [P2] — OTWARTE: zalecane przycięcie półki przy wycięciu narożnika bez działania w komunikacie

**Test UI**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: nowy syntetyczny projekt, domyślna szafka 600 × 720 × 560 mm z jedną półką; w karcie „Wycięcie w narożniku (tylne)” zaznaczyć lewe wycięcie (domyślne 100 × 100 mm). Uwaga „Poziom 1: półka na wysokości 351 mm wchodzi w wycięcie narożnika — przytnij ją na miejscu” proponuje konkretne działanie, lecz obok jest tylko przycisk oznaczenia jako przeczytane. Formatka półki figuruje pod nazwą „Półka”, bez informacji o tym wycięciu w nazwie. Uwaga o przesunięciu nóżki jest niezależna. Według zasady użytkownika należy ocenić możliwość działania przy tym komunikacie; sam fakt, że program wykrywa kolizję i poleca ręczne cięcie, nie potwierdza działania przycisku. Nie sprawdzono PDF ani fizycznego montażu.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** rozważyć wykonalny wybór związany z wycięciem lub zmianą półki oraz jednoznaczną informację w formatkach, z uwzględnieniem podpór i umiejscowienia cięcia. **Test odbioru:** lewe/prawe wycięcie, pełne i częściowe wysokości, jedna i wiele półek, rzeczywisty wynik każdego oferowanego przycisku, formatki i PDF. NAPRAWIONE po pozytywnej weryfikacji.

---

### N175 [P2] — DO WERYFIKACJI MONTAŻU: otwór usuwa tylny narożnik półki przy planowanym kołku

**Test UI i funkcji**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: syntetyczna szafka 600 × 1200 × 560 mm z jedną półką na kołkach, lewy tylny element 200 × 150 mm przez całą wysokość. Kliknięto „Wycinam otwory w płytach (na formatkach)”. Ostrzeżenie przecięcia półki zmienia się w informację, a formatka ma nazwę „Półka — otwór 182 × 150”. Plan wierceń funkcji nadal przewiduje w lewym boku dwa kołki na wysokości półki: 50 i 510 mm od przodu, czyli tylny 50 mm od tyłu przy głębokości 560. Wycięcie zajmuje tylny lewy narożnik na głębokości 150 mm, zatem tylny punkt podparcia wypada w obszarze wycięcia; zamówienie nadal ma kołki i nie ma osobnej uwagi o tym podparciu. Program podaje też ogólne ostrzeżenie o niezabudowanym elemencie. Fizycznego montażu i szczegółów styku z bokiem nie zweryfikowano; oznaczyć jako przypadek wymagający oceny, nie jako pewną niemontowalność całej półki. Ten przypadek dotyczy podparcia, a N171–N173 opisu i grupowania otworów.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** sprawdzić rzeczywiste dostępne punkty podparcia po wycięciu oraz zaproponować wykonalne mocowanie albo odpowiednie ostrzeżenie z działaniem. **Test odbioru:** oba narożniki, różne głębokości wycięcia, kołki/konfirmaty/trójkąty, z zabudową i bez, rysunek, plan i zamówienie oraz faktyczne kliknięcia. NAPRAWIONE po pozytywnym teście i ocenie montażowej.

---

### N176 [P2] — OTWARTE: przycisk przesunięcia pierwszej półki zmienia dalszy poziom

**Test UI**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: syntetyczna szafka 800 × 1800 × 560 mm, trzy poziomy: wysokości 500 mm, 500 mm oraz automatyczne 728 mm. Element 100 × 100 mm przy lewym tylnym narożniku, od 400 do 700 mm od dna wnętrza, przechodzi przez płytę między pierwszym a drugim poziomem. Komunikat oferuje „Płyta nad element (poziom 1: 700 mm)”. Po kliknięciu pierwszy poziom rzeczywiście staje się 700 mm i ostrzeżenie dla tej płyty znika, lecz drugi zmienia się z ręcznie ustawionych 500 mm na automatyczne 514 mm, a trzeci z 728 na 514 mm. Czyli także druga płyta między poziomami przesuwa się o 214 mm, chociaż komunikat i nazwa przycisku opisują pierwszą. Przycisk zmienia drugi poziom na auto; przy kilku automatycznych poziomach reszta rozdziela się między wszystkie. Wpływu na zawartość pozostałych poziomów ani przycisku „Płyta pod element” w tej konfiguracji nie sprawdzono.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** przed zmianą pokazać wszystkie skutki dla poziomów albo przeliczyć bez niezamierzonego przesuwania dalszych granic, jeśli geometria na to pozwala. **Test odbioru:** trzy i więcej poziomów, różne kombinacje wartości auto i ręcznych, przyciski nad/pod, porównanie położeń wszystkich płyt, formatek i ewentualnych nowych kolizji. NAPRAWIONE po pozytywnych testach.

---

### N173 [P2] — OTWARTE: formatki z otworami po przeciwnych stronach scalone w jeden wiersz

**Test UI**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: syntetyczna szafka 800 × 1800 × 560 mm, trzy poziomy, dwa elementy 100 × 100 mm od tyłu: lewy obejmuje wysokość 400–600 mm, prawy 900–1100 mm (liczoną od dna wnętrza). Pierwszy przechodzi przez płytę między poziomami 1 i 2, drugi przez płytę między 2 i 3. Kliknięto osobno przy obu „Wycinam otwory w płytach (na formatkach)”. Uwagi wskazują położenia od lewej odpowiednio 0 i 682 mm, ale tabela formatek łączy je w jedną pozycję „Półka przelotowa — otwór 82 × 100”, 764 × 560 mm, 2 szt., bez rozróżnienia strony i poziomu. Przy przygotowaniu dwóch płyt nie wynika z tego wiersza, że jedna ma wycięcie po lewej, druga po prawej. Informacje o poziomach i położeniach nadal znajdują się w Uwagach; PDF nie sprawdzono. Test funkcji potwierdza ten sam wynik. To osobne od N171 (tu każda płyta ma jeden otwór, ale dwie różne płyty są zsumowane).

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** uwzględnić liczbę, położenia i orientację otworów przy identyfikowaniu formatek oraz jawnie powiązać operację z płytą/poziomem; sprawdzić przypadki, w których obrót jest dopuszczalny. **Test odbioru:** lewy/prawy, różne i identyczne położenia, ten sam oraz różny poziom, po kliknięciu przycisków, zestawienie, rozkrój i PDF. NAPRAWIONE po pozytywnej weryfikacji.

---

### N174 [P2] — OTWARTE: przycisk potwierdza otwór w półce, której przeszkoda nie przecina

**Test UI i funkcji**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: syntetyczna szafka 800 × 1200 × 560 mm, pełne plecy z płyty wewnątrz o grubości 18 mm, dwa poziomy. Element 100 × 5 mm od tylnej płaszczyzny 0 mm, od lewego boku 200 mm, przez całą wysokość. Geometria funkcji podaje cofnięcie tylnej krawędzi półki `shelfBack=18`: element zajmuje zakres 0–5 mm, a półka zaczyna się na 18 mm, więc nie przecinają się. Element może natomiast kolidować z samymi plecami, czego osobno nie rozstrzygano. Mimo tego program ostrzega, że przechodzi przez płytę między poziomami, i proponuje „Wycinam otwory w płytach (na formatkach)”. Po kliknięciu ostrzeżenie zmienia się w informację, że w płycie jest otwór 100 × 5, podczas gdy formatka pozostaje nazwana „Półka przelotowa”, bez otworu. W kodzie warunek ostrzeżenia sprawdza tylko jedną granicę zakresu głębokości, a funkcja oznaczania formatki sprawdza obie. PDF i faktycznego montażu nie badano.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** stosować ten sam pełny test przecięcia brył do komunikatu, przycisku i oznaczenia formatki; osobno ocenić ewentualną kolizję z plecami. **Test odbioru:** przeszkoda przed, na granicy i za krawędzią półki, plecy różnego typu i cofnięcia; kliknąć działanie, porównać informacje, formatki, geometrię i PDF. NAPRAWIONE po pozytywnym sprawdzeniu.

---

**Uzupełnienie N171 — potwierdzenie UI:** w lokalnej kopii wczytano powyższy syntetyczny projekt z dwoma elementami bez zaznaczonych otworów. Kliknięto osobno przycisk „Wycinam otwory w płytach (na formatkach)” przy pierwszym, a następnie przy drugim elemencie. Oba ostrzeżenia zmieniły się w informacje, ale formatka nadal ma nazwę tylko „Półka przelotowa — otwór 82 × 100”, bez wymiaru drugiego otworu. Nie sprawdzono PDF.

### N172 [P2] — OTWARTE: informacja po kliknięciu podaje inny wymiar otworu niż formatka

**Test UI**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: ten sam syntetyczny projekt 800 × 1200 × 560 mm z dwoma poziomami i lewym tylnym elementem 100 × 100 mm. Po kliknięciu „Wycinam otwory w płytach (na formatkach)” komunikat mówi, że w płycie ma być otwór 100 × 100 mm od lewej krawędzi, zaś nazwa formatki „Półka przelotowa — otwór 82 × 100” podaje rozmiar faktycznego przecięcia z płytą. Te dwie liczby odnoszą się według komunikatu do tego samego otworu, co utrudnia poprawne wycięcie. Kontrola funkcji dla szafki W800 z elementem 200 × 150 od lewej pokazuje analogicznie informację 200 × 150 i nazwę formatki 182 × 150. W informacji dostępne są także położenia, nie twierdzę, że brakuje ich całkowicie. PDF i fizycznego cięcia nie sprawdzono. Jest to odrębne od N171: występuje już z jednym elementem i dotyczy sprzecznych wymiarów.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** rozróżnić wymiar przeszkody od wymiaru faktycznego przecięcia danej formatki i podać jednoznaczny wymiar cięcia oraz położenie; uwzględnić boki i krawędzie. **Test odbioru:** lewy i prawy bok, element częściowo poza formatką oraz w jej wnętrzu, przycisk, nazwa formatki, informacja, rysunek i PDF. NAPRAWIONE po pozytywnej weryfikacji.

---

### N171 [P2] — DO WERYFIKACJI UI: drugi otwór pomijany w nazwie formatki przy dwóch elementach

**Test funkcji**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: syntetyczna szafka 800 × 1200 × 560 mm, dwa poziomy z płytą między nimi, dwa elementy przez całą wysokość: lewy tylny 100 × 100 mm i prawy tylny 150 × 120 mm, oba z ustawioną opcją `otwory:true` odpowiadającą akcji „Wycinam otwory w płytach (na formatkach)”. `computeGeo` pokazuje dwie informacje o otworach, natomiast nazwę jednej formatki „Półka przelotowa — otwór 82 × 100” (przecięcie pierwszego elementu z płytą) i brak nazwy lub opisu drugiego otworu. `otworW` wyszukuje pierwszy pasujący element przez `find`, zamiast zebrać wszystkie. Zestawienie formatek może więc nie oddawać wszystkich operacji. Nie sprawdzono przycisków w interfejsie ani PDF; informacje o obu otworach w Uwagach istnieją, więc nie twierdzę, że informacje znikają całkowicie. Projekt jest syntetyczny.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** dla każdej formatki zebrać wszystkie kolizje oznaczone do wycięcia, uwzględnić wymiary i położenia oraz sposób czytelnego przekazania ich do formatek i PDF. **Test odbioru:** dwa i więcej rozłącznych elementów, kolejność, różne wymiary, pojedynczy element jako kontrola, półka/przegroda, kliknięcie każdego przycisku, formatki, rysunek i PDF. NAPRAWIONE po pozytywnym sprawdzeniu.

---

### Dodatkowy niezależny retest N150–N153 i N156 — main `5f0d60075d3be5c27204df86cfbe25b790593432`

Poniższe wyniki uzupełniają i aktualizują wcześniejszy wpis: dla opisanych wariantów nie pozostają już wyłącznie testy funkcji.

- **N150 — NAPRAWIONE w sprawdzonym wariancie UI.** Dwie syntetyczne wolnostojące szafki z blatami 1000 × 300 i 1000 × 700 mm oraz jeden własny kawałek blatu 1000 × 1000 mm. W rozkroju formatka 1000 × 700 zajmuje własny kawałek, a 1000 × 300 osobny kupowany arkusz 4100 × 600; podsumowanie pokazuje 1 własny kawałek i 1 kupowany arkusz. Nie użyto jednej resztki dwukrotnie. Test funkcji dodatkowo sprawdził dwie resztki. Wyceny i pozostałych kombinacji nie sprawdzono.
- **N151 — NAPRAWIONE w sprawdzonym wariancie UI.** Wczytany syntetyczny ciąg: szafka A 600 × 720 × 560 i B 600 × 2000 × 560, własne blaty z płyty i blat roboczy ciągu. Formatki całego projektu pokazują blat ciągu 600 × 600 oraz własny blat B 600 × 590, po 1 sztuce. Własny blat wysokiej szafki nie znika; innych pozycji w ciągu i PDF nie sprawdzono.
- **N152 — NAPRAWIONE w sprawdzonym wariancie UI.** Szafki A bez pleców i B z HDF. Kreator scalania wyjaśnia różnicę i oferuje „płyty jak w A/B”. Po wybraniu B i kliknięciu „Scal” formatki zawierają plecy HDF; po cofnięciu, wybraniu A i ponownym scaleniu pleców HDF nie ma. Wybrany wynik jest jawny. Innych materiałów nie sprawdzono.
- **N153 — NAPRAWIONE w sprawdzonym wariancie UI.** Szafka 3100 × 2000 × 560 mm, drążek 3062 mm. Błąd wyjaśnia, że dwa kawałki nie tworzą jednej rury i oferuje podział oraz usunięcie. Podział przegrodą daje plan 2 odcinków po 1521 mm, każdy z rury 2 m, bez błędu pierwotnej rury. Po cofnięciu i kliknięciu „Usuń rurę” pierwotny błąd oraz rura i rozety z zamówienia znikają. Oddzielne ostrzeżenia o rozmiarach formatek/frontów nie są objęte tym wynikiem.
- **N156 — NAPRAWIONE w sprawdzonym wariancie UI.** Trzy szafki A, B, C po 600 × 720 × 560 mm. W kreatorze scalono A z B z wyborem „dwie przegrody”, następnie wynik A+B z C ponownie z wyborem „dwie przegrody”. Formatki scalonej szafki zawierają 4 przegrody pionowe 684 × 560 mm; poprzednio pierwsza para zmniejszała się do jednej. Innych układów i montażu nie sprawdzono.

**N154 — częściowo naprawione, powiązany problem N170 pozostaje OTWARTY.** W syntetycznym ciągu z dwoma dekorami Oak/Ash, po wyłączeniu i ponownym włączeniu „Wspólne dno”, komunikat prawidłowo informuje „Dno zostaje przy szafkach: szafki mają korpusy z różnych płyt”. Powstają dwa oddzielne dna. Jednak zbiorcze formatki nadal łączą je w jeden wiersz materiału Oak, mimo że druga szafka ma dekor Ash — szczegóły N170 poniżej. Nie zamykać całego problemu zakupowego przed sprawdzeniem N170. N167/N168 nadal wymagają wskazanej oceny montażowej; PDF-1 wymaga kontroli aktualnego PDF.

### N170 [P2] — OTWARTE: zbiorcze formatki i rozkrój łączą różne dekory o tym samym kolorze

**Test UI**, main `5f0d60075d3be5c27204df86cfbe25b790593432`: wczytać syntetyczny projekt dwóch szafek S0/S1 600 × 720 × 500 mm w jednym ciągu, płyta korpusu w obu o nazwie „Płyta”, grubości 18 mm i kolorze `#d8c3a0`, ale dekor S0 `Oak`, S1 `Ash`. Włączyć wspólne dno (w starym zapisie włączone: najpierw wyłączyć, potem włączyć). UI prawidłowo wyjaśnia, że dno zostaje przy szafkach z powodu różnych płyt. W karcie Płyty szafki S1 pokazuje „Płyta Ash”, ale zbiorcze formatki pokazują m.in. „Dno — S0 × 1, S1 × 1 — Płyta Oak — 600 × 500 — 2 szt.”; analogicznie łączone są inne formatki korpusu. Rozkrój projektu pokazuje jedną grupę „Płyta Oak” i jeden arkusz, bez osobnej grupy Ash. Prawidłowe wykrycie różnych dekorów przy wspólnym dnie nie gwarantuje poprawnego zakupowego zestawienia. Danych z rzeczywistego projektu nie użyto. Nie ustalono, czy taka kombinacja dwóch nazw dekoru i identycznego kodu koloru jest osiągalna bezpośrednio w obecnym formularzu; została odtworzona przez wczytanie syntetycznego projektu.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** klucz scalania formatek w `projectCutList` porównuje nazwę, grubość, kolor i ID własnej płyty, lecz nie dekor; ocenić zastosowanie pełnej tożsamości płyty także przy tworzeniu wierszy i grup rozkroju, bez niezamierzonej zmiany zasad wyceny. **Test odbioru:** wczytany i ewentualnie utworzony w UI projekt z tymi samymi wymiarami i różnymi dekorami, odwrotna kolejność szafek, identyczny dekor jako kontrola, oddzielne formatki, zakup, własne resztki, PDF i ceny. Oznaczyć NAPRAWIONE po rzeczywistej weryfikacji.

---

# Niezależny retest poprawek — 30.10.2026, main `5f0d60075d3be5c27204df86cfbe25b790593432`

Poniższe statusy są aktualizacją starszych wpisów na tej gałęzi. **NAPRAWIONE w sprawdzonym wariancie** oznacza, że opisany przypadek odtworzono w izolowanej aktualnej aplikacji i sprawdzono faktyczny efekt przycisków; nie jest deklaracją pełnej kontroli wszystkich kombinacji, fizycznego montażu, PDF i wyceny. Wcześniejsze otwarte wpisy pozostawiono jako historię. Propozycje techniczne w raporcie są sugestiami GPT do weryfikacji, nie decyzjami użytkownika.

### N169 — NAPRAWIONE w obu sprawdzonych wariantach UI

- Drzwi: szafka 600 × 720 × 560 mm, trzy fronty, pierwszy zadany 198 mm, pozostałe auto. Aplikacja pokazuje 198/197/197 mm, wyjaśnia ręczny wymiar i oferuje „Wszystkie drzwi równo, luz 4 mm”. Po kliknięciu pokazuje trzy fronty 196 × 714 mm, a ostrzeżenie znika.
- Szuflady: ta sama szafka, trzy V-BOX, pierwszy front ręcznie 238 mm, dwa auto — 238/236/236 mm. Po kliknięciu „Wszystkie fronty równo, luz 3 mm” widoczne są trzy fronty po 236 mm i ostrzeżenie znika. Wcześniejsze przyciski zwiększające rozbieżność w tych wariantach nie są oferowane.

### N158, N159, N164, N165 — NAPRAWIONE w sprawdzonych wariantach UI

- N158: szafka 2100 × 2000 × 560 mm, jedna kolumna, 0 drzwi, drążek 2062 mm. Po kliknięciu „Podziel kolumnę przegrodą” są dwie kolumny po 0 drzwi, drążki pozostają, bez samoczynnego dodania frontów.
- N159/N164/N165: ta sama szerokość, dwa fronty, lewy fix 100 mm ze wspornikiem, pierwsze drzwi ręcznie 600 mm. Po kliknięciu podziału oba pola szerokości drzwi są automatyczne, nie ma błędu niewypełnionego pasma; formatki zawierają po 1 elemencie stałym i wsporniku, a UI pokazuje lewy zawias pierwszego i prawy drugiego skrzydła. Pozostają niezależne ostrzeżenia o dużych frontach poza tabelą. Przypadków z inną liczbą drzwi, prawym fiksem i pełnego zakresu otwierania nie sprawdzono w UI.

### N157 — NAPRAWIONE w sprawdzonym wariancie starszego projektu

Wczytano syntetyczny projekt 600 × 1200 × 560 mm z dwiema otwartymi kolumnami bez przegrody: lewa 1 półka, prawa 2. Komunikat uprzedza o zachowaniu wnętrza jednej kolumny i oferuje osobny wybór lewej/prawej. Kliknięcie prawej daje jedną kolumnę z 2 półkami; po cofnięciu kliknięcie lewej daje jedną kolumnę z 1 półką. W obu testach znika ostrzeżenie o przelocie. Nie badano wszystkich typów wnętrz ani dostępności tworzenia starej konfiguracji w obecnym UI.

### N166 — NAPRAWIONE w sprawdzonym wariancie UI

Szafka 600 × 300 × 80 mm, bez wieńca. „Dodaj parę wzmocnień pod blat” dodaje formatkę poziomą 564 × 62 mm zamiast 564 × 100 mm; ostrzeżenie o otwartym korpusie znika i nie pojawia się poprzedni błąd przekroczenia głębokości. Fizycznego montażu i innych głębokości w UI nie sprawdzono. Test funkcji obejmuje także przycisk korekty wcześniej zadanej formatki 100 mm; tego przycisku w UI w tej rundzie nie klikano.

### N145 — NAPRAWIONE w sprawdzanym zakresie braku płyty montażowej

Szafka 600 × 300 × 80 mm bez dna, wieńca i półek, jedne drzwi tip-on. Przy błędzie braku płyty są dwa przyciski. „Uchwyt zamiast tip-on” usuwa błąd oraz odbojnik z zamówienia, zaznacza uchwyt. Po cofnięciu „Dołóż półkę (tip-on na niej)” usuwa błąd braku płyty i pozostawia tip-on, ale pojawia się osobny błąd 89 mm odbojnika przy D80. Kliknięcie „Głębokość szafki 89 mm” usuwa tę kolizję; niezależny błąd kołków pozostaje i ma własny przycisk. Nie sprawdzano fizycznego montażu. Pozytywny wynik dotyczy również poprzednio sprawdzonego wariantu kolizji z plecami, a nie wszystkich możliwych kombinacji.

### N161 i N162 — NAPRAWIONE w sprawdzonych wariantach UI

- N161: wisząca 600 × 1200 × 560 mm, wycięcie 100 × 100 w górnym poziomie z zabudową, brak wieńca i wybrany wariant trójkątów. Zamiast twierdzić, że ścianka jest połączona z nieistniejącą płytą, ostrzeżenie oferuje „Dodaj wieniec”. Po kliknięciu widnieje informacja o połączeniu z wieńcem dwoma trójkątami oraz pozycja trójkątów w zamówieniu. Rzeczywistej nośności montażu nie oceniano.
- N162: wisząca 600 × 1200 × 560 mm, wycięcie 100 × 100 na całą wysokość wewnątrz zabudowanego elementu 200 × 150 w tym narożniku. Program zgłasza kolizję i kieruje zawieszkę na ściankę zabudowy elementu. „Bez zabudowy wycięcia” usuwa ten błąd bez ostrzeżenia o odsłonięciu; wskazanie zawieszki na ściance elementu pozostaje. Nie oceniano innych wzajemnych położeń ani montażu.

### N160 i N163 — NAPRAWIONE w sprawdzonym zestawieniu projektu

Wczytano syntetyczny górny ciąg z trzema szafkami, dwie z dystansami 50 i 100 mm. Zbiorcze zamówienie zawiera osobne wiersze listwy z grubością 50 i 100 mm (N160). Wkręty 4 × 30 dla zawieszek mają opis „zawieszki, 2 na zawieszkę”, a nie opis nieistniejących wzmocnień (N163). Indywidualne przyciski dystansów były kliknięte w poprzedniej rundzie; w tym reteście użyto wczytanego projektu. PDF i wyceny nie sprawdzono.

### N114 — NAPRAWIONE w sprawdzonych wariantach UI

Szafka 600 × 1200 × 560 mm z dwoma poziomami i syntetycznym elementem przez płytę: po kliknięciu „Wycinam otwory w płytach (na formatkach)” ostrzeżenie przechodzi w informację, a formatki mają oznaczone otwory. W odrębnym teście elementu od 400 do 700 mm kliknięto „Płyta nad element (poziom 1: 700 mm)”: poziom zmienił się na 700 mm i ostrzeżenie przecięcia przelotowej płyty znikło. Po cofnięciu „Płyta pod element (poziom 1: 382 mm)” ustawił 382 mm i również usunął tę uwagę. Inne półki i elementy mogą nadal wymagać osobnego sprawdzenia; rzeczywistego cięcia nie wykonano.

### N167 i N168 — częściowe potwierdzenie, pozostają DO OCENY

N167: po kliknięciu „Dodaj parę wzmocnień pod blat” w syntetycznej szafce narożnej 1000 × 720 × 560 mm, ramię 400, powstały dwie czołowe stojące płyty 60 mm odsunięte o 18 mm, zgodne ze sprawdzaną alternatywną regułą. To rozstrzyga zaobserwowaną różnicę działania przycisków w tym przypadku; poprawności fizycznego montażu jeszcze nie oceniono.

N168: test funkcji pokazuje, że dla ramienia liczba zaślepek odpowiada liczbie konfirmatów, a w zestawieniu szafki z ramieniem jest 16/16. Nie ustalono, które łby są faktycznie widoczne ani czy wszystkie wymagają zaślepek. Ocenę montażową zachować.

### Pozostałe zgłoszenia i zakres automatycznych testów

N150, N151, N152, N154, N156 i szerzej N153: testy funkcji w aktualnej wersji przechodzą dla scenariuszy w zestawie `testy/funkcje.mjs`, ale w tej rundzie nie odtworzono wszystkich wymaganych scenariuszy i przycisków w UI; nie oznaczać ich tu jako w pełni naprawionych. N155 pozostaje NAPRAWIONE w uprzednio sprawdzonym wariancie (zbiorczy model tip-on), teraz potwierdzonym także testem funkcji. PDF-1 pozostaje do osobnej kontroli aktualnego PDF i wydruku.

`node testy/funkcje.mjs`: **156 OK, 0 BLAD**. Zestaw `testy/audytgpt14.mjs` nie uruchomił się w tym środowisku Windows, ponieważ odwołuje się do nieistniejącej lokalnej ścieżki Playwright; powyższe testy UI wykonano niezależnie przez interfejs przeglądarki, nie przez ten skrypt.

---

### Retest przycisków podnośników klapy

**Test UI**, main `c201eb126a7baed70a943c16a3c93db4df62fb70`: zwykła szafka 600 × 400 × 560 mm, jedna klapa do góry 596 × 394 mm o wadze ok. 2,9 kg, jeden ręcznie wybrany podnośnik 50 N. Ostrzeżenie wskazuje zbyt małą siłę i oferuje „Zwiększ siłę do 150 N” oraz „Dołóż drugi — 2 × 80 N”. Kliknięto drugi przycisk: ostrzeżenie zniknęło, ustawienie siły pokazuje auto 80 N, a zamówienie 2 szt. podnośnika 80 N. Po cofnięciu kliknięto pierwszy przycisk: ostrzeżenie zniknęło, ustawienie pokazuje auto 150 N, zamówienie 1 szt. 150 N. Wynik obejmuje tę geometrię i odczyt tabeli aplikacji; nie jest potwierdzeniem fizycznego montażu ani innych wymiarów i kątów.

---

### N155 — NAPRAWIONE w sprawdzonym wariancie: model tip-on w zbiorczym zamówieniu

**Retest UI**, main `c201eb126a7baed70a943c16a3c93db4df62fb70`: syntetyczna zwykła szafka 600 × 720 × 560 mm, jedno skrzydło bez uchwytu z otwieraniem tip-on. Pojedyncze zamówienie pokazuje odbojnik GTV SALTO NOVA z numerem `AM-SVN-DL-MG-30`. Po powieleniu szafki i wybraniu „Produkty do zamówienia — Projekt” zbiorczy wiersz zachowuje opis „długi nakładany z magnesem, szary (AM-SVN-DL-MG-30)”, zastosowanie i prawidłową ilość 2 szt. Wcześniej w teście na `d601d4f` zbiorcze zamówienie gubiło oznaczenie modelu. Aktualny `scalOkucia` dodaje `model` do opisu. PDF, wyceny i innych modeli nie sprawdzono, dlatego status obejmuje wskazany zakres.

---

### N169 — dodatkowy wariant: fronty szuflad

**Dodatkowy wariant tego samego mechanizmu — szuflady, test UI:** zwykła szafka 600 × 720 × 560 mm, trzy szuflady V-BOX, ręczna wysokość pierwszego frontu 238 mm, pozostałe automatyczne; wynikowe wysokości 238, 236 i 236 mm przy luce 2 mm. Ostrzeżenie obiecuje identyczne fronty po zmianie luzu. Kliknięcie „Zwiększ luz do 3 mm” zmienia je na 238, 235 i 235 mm; różnica wzrasta do 3 mm, a ostrzeżenie znika. To ten sam błąd logiki `evenGapOptions`, nie odrębne zgłoszenie. **Test odbioru dodatkowo:** w analogiczny sposób sprawdzić fronty szuflad z różnymi ręcznymi wysokościami i rzeczywiste działanie obu kierunków zmian.

---

### N169 [P2] — OTWARTE: przycisk wyrównania drzwi zwiększa różnicę przy jednym ręcznym wymiarze

**Test UI**, main `c201eb126a7baed70a943c16a3c93db4df62fb70`: nowy syntetyczny projekt, zwykła szafka 600 × 720 × 560 mm, jedna kolumna, trzy drzwi. Ustawić szerokość pierwszych drzwi ręcznie na 198 mm, szerokości dwóch pozostałych zostawić automatyczne, luz między drzwiami 2 mm. Rysunek i formatki pokazują fronty 198, 197 i 197 mm. Ostrzeżenie mówi, że przy równym podziale fronty różnią się o 1 mm i zaleca zmianę luzu, „żeby formatki były identyczne”. Przycisk „Zwiększ luz do 3 mm” faktycznie kliknięto: szerokości stały się 198, 196 i 196 mm, a ostrzeżenie zmieniło różnicę na 2 mm. Kolejne kliknięcie oferowanego „Zwiększ luz do 4 mm” dało 198, 195 i 195 mm i ostrzeżenie zniknęło, mimo różnicy 3 mm. Przycisk „Zmniejsz luz do 2 mm” był dostępny po pierwszym kliknięciu, lecz w tym teście nie został kliknięty. Pierwszy wymiar jest ręczny i może być celowy; problem polega na tym, że komunikat i przyciski obiecują identyczne formatki, choć ich nie uzyskują. Źródło: wyznaczanie propozycji `evenGapOptions` wyrównuje pozostałe automatyczne fronty między sobą, podczas gdy rozrzut ostrzeżenia uwzględnia także wymiar ręczny; ostrzeżenie wyświetla się tylko do 2 mm różnicy.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** uwzględnić wszystkie ręczne szerokości przy wyliczaniu i opisie proponowanych działań; proponować przycisk wyrównania tylko, jeśli rzeczywiście daje identyczne fronty, albo jasno wskazać konieczność zmiany ręcznego wymiaru. **Test odbioru:** trzy i więcej drzwi, 0/1/wiele ręcznych wymiarów, przypadki z i bez możliwego rozwiązania, oba przyciski i powtórne kliknięcia; porównać rzeczywiste formatki i pozostałe ostrzeżenia. NAPRAWIONE dopiero po pozytywnym teście.

---


### N153 — dodatkowy retest przycisków: podział przy nieparzystej szerokości

**Test UI**, main `c201eb126a7baed70a943c16a3c93db4df62fb70`: syntetyczna szafka 2101 × 2000 × 560 mm, jedna kolumna z ręczną szerokością 2065 mm, dwa fronty, jedna półka i rura 2063 mm. Kliknięto „Podziel kolumnę przegrodą” przy ostrzeżeniu o uginaniu rury: powstały dwie kolumny, lecz przy zaokrągleniu aplikacja pokazała błąd przekroczenia szerokości wnętrza o 1 mm. Błąd oferował „Rozłóż kolumny automatycznie”. Po kliknięciu przycisku błąd zniknął; w dwóch kolumnach pozostały krótsze rury. Inne uwagi (wysokość pod rurą i fronty poza tabelą zawiasów) pozostały i nie są objęte tym potwierdzeniem. W kontrolnym wariancie z automatyczną szerokością kolumny podział nie spowodował błędu 1 mm. Test funkcji dla W2100–2103 potwierdził, że ręcznie zadana szerokość przy nieparzystych wymiarach może spowodować błąd i przeliczenie na auto go usuwa.

**Wniosek:** w tym konkretnym wariancie komunikat z działającym przyciskiem jest akceptowanym sposobem rozwiązania według kryterium użytkownika; nie zgłaszać samego błędu 1 mm jako osobnego otwartego błędu. N158–N165 dotyczą innych skutków podziału i nie zostały w ten sposób zamknięte. Szerszy zakres N153 wymaga osobnych testów.

**Dodatkowo:** po podziale każda z dwóch kolumn miała ostrzeżenie o 903 mm pod rurą i przycisk „Półka nad rurą wyżej o 97 mm”. Kliknięto go osobno w każdej kolumnie. W każdej światło z rurą zmieniło się z 973 na 1070 mm (1000 mm pod rurą), sąsiednie z 973 na 876 mm, a odpowiadające ostrzeżenie zniknęło. Pierwsze kliknięcie nie zmieniło drugiej kolumny. To pozytywny wynik dla tego układu; innych konfiguracji i pełnego montażu nie sprawdzono.

---

### Retest przycisków — wąskie drzwi, wariant podstawowy

**Test UI**, main `c201eb126a7baed70a943c16a3c93db4df62fb70`: syntetyczna zwykła szafka 300 × 720 × 560 mm z dwojgiem drzwi po 147 mm. Ostrzeżenie proponuje jedne drzwi 296 mm i dwa przyciski wyboru strony zawiasów. Po kliknięciu wariantu prawego powstał jeden front 296 × 714 mm, ustawienie wskazuje „auto (P)” i ostrzeżenie o wąskich frontach znikło. Po cofnięciu i kliknięciu wariantu lewego powstał ten sam wymiar jednego frontu, ustawienie pokazuje „auto (L)” i ostrzeżenie znikło. Potwierdzenie dotyczy tego przypadku, nie przesądza o kolizjach otwierania ani innych konfiguracjach; brak podstaw do nowego błędu w tym wariancie.

---

### N143 — dodatkowy pozytywny retest skrócenia wzmocnienia

**Test UI**, main `c201eb126a7baed70a943c16a3c93db4df62fb70`: syntetyczna szafka 600 × 2000 × 560 mm, jedna półka, rura w dolnym świetle, pionowe wzmocnienie przy lewym boku, wysokość 1200 mm, głębokość 100 mm i 230 mm od lica. Program zgłasza osobno przecięcie półki i rury. Przy kolizji rury proponuje „Wzmocnienie 1: 1043 mm”; po kliknięciu kolizja rury znika, a błąd przecięcia półki pozostaje. Kliknięcie „Wzmocnienie 1: 973 mm” przy tym drugim błędzie ustawia wysokość 973 mm i usuwa oba sprawdzane błędy; niezależne uwagi w projekcie mogą pozostać. Rury nie usunięto. Potwierdza to działanie obydwu przycisków w opisanym wariancie, nie wszystkich wymiarów ani fizycznego montażu. Wcześniejszy status N143 NAPRAWIONE w zakresie przycisku usuwania rury pozostaje, ten wpis rozszerza zakres testu.

---

### N168 [P2] — DO WERYFIKACJI: konfirmaty ramienia narożnika bez odpowiadających zaślepek

**Obserwacja UI**, main `c201eb126a7baed70a943c16a3c93db4df62fb70`: projekt syntetyczny z domyślną szafką stojącą i narożnikiem L z szablonu, blatem ciągu i nóżkami. W „Produkty do zamówienia — Projekt” jest 20 konfirmatów 7 × 50, w tym 3 opisane jako złącza ramienia narożnika; pozycja zaślepek podaje 1 opakowanie (17 szt.). `cornerArmParts` dodaje konfirmaty dna ramienia do boku, lecz w tym miejscu nie dodaje odpowiadających im zaślepek. Opis zaślepek mówi „po jednej na widoczny łeb konfirmatu”, dlatego należy ustalić, czy te trzy łby są widoczne w konkretnym sposobie montażu i wymagają zaślepek; sama różnica 20–17 nie dowodzi tego bez oceny. W przykładzie liczba opakowań pozostaje taka sama, ale przy innych ilościach może mieć znaczenie dla zakupu. Przycisków brak do sprawdzenia w tym przypadku.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** ustalić, które łby w boku ramienia i przy półkach są widoczne, i uwzględnić odpowiednie zaślepki, jeśli są potrzebne. **Test odbioru:** ramię z dnem/wieńcem i półkami na konfirmatach, różna głębokość, ukryty i widoczny bok, liczby blisko granicy 25 szt., zamówienie i wycena. NAPRAWIONE po pozytywnej weryfikacji.

---

### N167 [P2] — DO OCENY MONTAŻOWEJ: przycisk pary wzmocnień pomija regułę szafki narożnej

**Test funkcji**, main `c201eb126a7baed70a943c16a3c93db4df62fb70`: szafka narożna 1000 × 720 × 560 mm, ramię 400, oba złącza wieńca `brak`, bez wzmocnień. Ostrzeżenie proponuje akcję `parablat:0:0`, której obsługa dodaje `railPair()` bez argumentów. To tworzy z przodu płaską formatkę 964 × 100 mm i z tyłu stojącą 961 × 100 mm, obie z odsunięciem 0. Natomiast istniejąca funkcja `bezWienca` dla tego samego narożnika tworzy dwie stojące płyty 964 × 60 i 961 × 60, z odsunięciem 18 mm od przodu/tyłu, zgodnie z komentarzem w kodzie o połączeniu z kątownikiem. W UI odtworzono narożnik z szablonu 900 × 720 × 560, ramię 640 i blat ciągu: usunięto istniejącą parę i pojawiły się dwa ostrzeżenia. Kliknięcie „Dodaj parę wzmocnień pod blat” dodało przednią płytę poziomą o głębokości 100 i tylną wysokości 100, z odsunięciami 0; w ramieniu formatki 722 × 100 i 1143 × 100. Po cofnięciu kliknięto drugi przycisk „Dołóż parę wzmocnień”: powstały dwie stojące płyty o wysokości 60 i odsunięciach 18, a w ramieniu formatki 658 × 60 i 1143 × 60. Oba usunęły ostrzeżenie o braku wzmocnień. Rzeczywiste dopasowanie i fizyczny montaż wymagają oceny; różnica sama nie przesądza, który wariant jest właściwy.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** porównać działanie przycisku z regułą narożną i po potwierdzeniu zastosować właściwą parę w danym kontekście. **Test odbioru:** lewy i prawy narożnik, różne grubości frontu, z blatem i bez, przycisk, 3D, styki, formatki i zamówienie. NAPRAWIONE dopiero po pozytywnych wynikach.

---

### N166 [P2] — OTWARTE: przycisk dodania pary wzmocnień tworzy błąd przy płytkiej szafce

**Test UI**, main `c201eb126a7baed70a943c16a3c93db4df62fb70`: szafka 600 × 300 × 80 mm bez wieńca, z ostrzeżeniem „nad tą kolumną nie ma wieńca ani wzmocnienia”. Kliknięcie „Dodaj parę wzmocnień pod blat” dodaje wzmocnienie poziome głębokości 100 mm, które wystaje 20 mm poza korpus 80 mm, i pojawia się nowy błąd z instrukcją ręcznej korekty, bez przycisku przy tym błędzie. W tym teście szafka miała także tip-on; po dodaniu pary znika błąd braku płyty, ale pojawia się osobny błąd tip-on wchodzącego w plecy. Powtórzenie bez tip-on daje ten sam błąd. Ręczna zmiana głębokości poziomego wzmocnienia z 100 na 80 mm usuwa wskazany błąd i zmienia formatkę na 564 × 80 mm; niezależne ostrzeżenia o nóżkach i konfirmatach pozostają. Nie sprawdzono fizycznego montażu ani pozostałych konfiguracji.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** przy tworzeniu pary uwzględnić dostępną głębokość albo zaoferować wykonalną zmianę; ocenić skutki montażowe przed ustaleniem wymiaru. **Test odbioru:** D80 oraz wartości poniżej, na i powyżej 100 mm, z i bez pleców, wymiar formatek, 3D, mocowanie, zamówienie, wszystkie proponowane przyciski i ewentualne nowe kolizje. Oznaczyć NAPRAWIONE po pozytywnych testach.

---

### N165 [P2] — OTWARTE: podział kolumny zmienia stronę zawiasów prawego skrzydła

**Test funkcji i UI**, main `c201eb126a7baed70a943c16a3c93db4df62fb70`: szafka 2100 × 2000 × 560 mm, jedna kolumna z dwojgiem drzwi z automatycznymi zawiasami i drążkiem 2062 mm. Przed podziałem `computeGeo` wyznacza zawiasy lewego skrzydła po lewej, prawego po prawej. Ostrzeżenie o uginaniu proponuje „Podziel kolumnę przegrodą”. Po kliknięciu powstają dwie kolumny z jednymi drzwiami każda i dwa drążki 1021 mm, ale `computeGeo` wyznacza oba zawiasy po lewej. UI pokazuje dla obu nowych skrzydeł „auto (L)”; nie wyjaśnia zmiany kierunku prawego skrzydła. Przed podziałem i po nim są niezależne ostrzeżenia o dużych frontach poza tabelą GTV. Kliknięcie „z prawej” dla drugiej kolumny w UI zmienia jej ustawienie na „auto (P)” i przywraca stronę prawą; nie sprawdzono całego zakresu otwierania i kolizji.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** rozważyć zachowanie rzeczywistych kierunków istniejących skrzydeł lub jasno pokazać ich zmianę z wyborem; sprawdzić wpływ na otwieranie i dobór zawiasów. **Test odbioru:** para automatyczna i ręczne strony, inna liczba drzwi, fix lewy/prawy, otwieranie i kolizje, lista okuć, kliknięcia oraz cofanie; NAPRAWIONE po pozytywnym teście.

---

### N164 [P2] — OTWARTE: podział kolumny sam powiela boczny fix i jego wspornik

**Test UI**, main `c201eb126a7baed70a943c16a3c93db4df62fb70`: szafka 2100 × 2000 × 560 mm, jedna kolumna z dwoma drzwiami, lewy fix 100 mm i pionowy wspornik (dodany działającym przyciskiem przy błędzie zawiasu), drążek 2062 mm. Przed podziałem formatki zawierają jeden element stały 2000 × 100 i jeden wspornik 1964 × 100. Kliknięcie „Podziel kolumnę przegrodą” przy ostrzeżeniu drążka tworzy dwie kolumny z drążkami 1021 mm i usuwa ostrzeżenie o drążku, ale każda z kolumn ma lewy fix 100 i wspornik; formatki obu rosną z 1 do 2 sztuk. Drugi fix pojawia się przy środku frontu, bez uprzedzenia w komunikacie. W UI kliknięcie „brak” przy fiksie drugiej kolumny usuwa dodatkowy fix i wspornik z formatek (po 1 szt.), ale zmienia szerokość drugich drzwi; pozostaje niezależne ostrzeżenie o dużym froncie poza tabelą zawiasów. Nie sprawdzono wszystkich skutków montażowych ani innych stron. Test funkcji wskazał analogiczne powielanie prawego fiksu.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** ocenić zachowanie bocznych fiksów i wsporników przy podziale, pokazać skutki lub zachować element tylko po odpowiedniej stronie; sprawdzić zawiasy i pozostałą geometrię. **Test odbioru:** lewy/prawy/górny fix, ze wspornikiem i bez, 0/1/wiele drzwi, kliknięcie akcji i korekt, formatki, okucia, 3D oraz cofanie; NAPRAWIONE dopiero po pozytywnej weryfikacji.

---

### N163 [P3] — OTWARTE: zbiorczy opis wkrętów zawieszek przypisuje je wzmocnieniom

**Test UI**, main `c201eb126a7baed70a943c16a3c93db4df62fb70`: syntetyczny projekt ze standardowymi szafkami, w tym trzy wiszące bez wzmocnień, każda z dwiema zawieszkami. W pojedynczej szafce pozycja „Wkręt 4 × 30” wyjaśnia „zawieszki 2×2 szt.”; w zbiorczej liście projektu ilość 12 szt. jest poprawną sumą, ale specyfikacja brzmi „wzmocnienia i kątownik skręcane na licu — 4 na wzmocnienie, kątownik co ok. 200 mm”, choć w tym projekcie nie ma wzmocnień ani kątownika i wkręty są potrzebne do zawieszek. Nie twierdzę, że liczba jest błędna. `scalOkucia` zastępuje szczegółową specyfikację stałym `use` wiersza, który nie wymienia zawieszek; może to utrudnić przypisanie wkrętów do montażu. PDF nie sprawdzono.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** zachować w zbiorczym opisie faktyczne zastosowania i ilości dla zawieszek, wzmocnień i podwójnych przegród, bez zmiany prawidłowej liczby lub klucza ceny. **Test odbioru:** osobno zawieszki, wzmocnienia, podwójne przegrody i mieszane projekty, lista szafki, projekt, PDF i wycena; status NAPRAWIONE po pozytywnych testach.

---

### N162 [P2] — DO WERYFIKACJI UI: zabudowa wycięcia i zawieszka wchodzą w większy element tego samego narożnika

**Test funkcji**, main `c201eb126a7baed70a943c16a3c93db4df62fb70`: wisząca szafka 600 × 1200 × 560 mm, wycięcie lewego tylnego narożnika 100 × 100 mm przez całą wysokość z zabudową oraz element kolizyjny 200 × 150 mm w tym samym narożniku, od boku i tyłu 0, przez całą wysokość. `geoCuts.maskWalls` opisuje ściankę boczną wycięcia jako x=100..118, z=0..100, y=18..1182, natomiast `geoObs` opisuje element jako x=0..200, z=0..150, y=18..1182: bryła ścianki w całości wchodzi w element. Program planuje zawieszkę na tej ściance i podaje informację o jej zamocowaniu; nie zgłasza tego przecięcia jako błędu. Element bez zabudowy wywołuje tylko ogólną uwagę, że nie jest odgrodzony; po włączeniu jego zabudowy program dodatkowo tworzy drugą ściankę przy x=200..218, ale nadal wybiera zawieszkę na pierwszej ściance wewnątrz elementu. Kontrola bez elementu nie ma wskazanego przecięcia. W UI potwierdzono osiągalność podobnego układu: wycięcie 100 × 100 mm w górnym poziomie oraz element 200 × 150 mm na całą wysokość w lewym narożniku, oba zabudowane. Widnieje informacja, że zawieszka jest na ściance zabudowy wycięcia, bez osobnego komunikatu o kolizji tej ścianki z elementem; jest niezależne ostrzeżenie o elemencie przechodzącym przez półkę między poziomami. Powyższe współrzędne dotyczą testu funkcji z wycięciem na całą wysokość; nie potwierdzono niezależnie brył wariantu z UI.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** ocenić łączne obrysy przeszkód i zabudów, unikać formatek w kolizji oraz umieścić zawieszkę na rzeczywiście dostępnej ściance albo pokazać wykonalny wybór. **Test odbioru:** obie kolejności i strony, mniejszy/większy element, maski włączone i wyłączone, inne poziomy; kliknąć działania, skontrolować bryły, mocowania, formatki i zamówienie. NAPRAWIONE tylko po pomyślnych testach.

---

### N161 [P2] — OTWARTE: trójkąty ścianki z zawieszką odwołują się do nieistniejącego wieńca

**Test funkcji**, main `c201eb126a7baed70a943c16a3c93db4df62fb70`: szafka 600 × 1200 × 560 mm, dwa poziomy, lewy tylny narożnik wycięty 100 × 100 mm w górnym poziomie, zabudowa włączona, zawieszki, oba złącza górne `none` (brak wieńca). Informacja o ściance z zawieszką proponuje „złącz ją mocno z wieńcem, np. 2 trójkątami” z akcją `zawmoc:wyc:L:trojkaty`. Po ustawieniu odpowiadającego jej `zawMocowanie=trojkaty` informacja twierdzi „Ścianka złączona z wieńcem 2 trójkątami”, plan zawiera „trójkąt meblowy — wieniec”, a zamówienie dwa trójkąty, mimo że w formatkach brak wieńca. Niezależne ostrzeżenie o otwartym korpusie proponuje parę wzmocnień pod blat, ale nie sprawdzono, czy zapewnia właściwe zamocowanie ścianki. Kontrola z wieńcem ma fizyczną formatkę i ten sam plan. Potwierdzono w UI: szafka 600 × 1200 × 560, dwa poziomy, wycięcie 100 × 100 tylko w górnym, zabudowa, nóżki wyłączone i wieniec wyłączony. Po kliknięciu „2 trójkąty pod wieńcem” informacja twierdzi, że ścianka jest złączona z wieńcem, a do zamówienia trafiają dwa trójkąty pomimo braku wieńca. Pozostaje niezależne ostrzeżenie o otwartym korpusie. Kliknięto też „Dodaj parę wzmocnień pod blat”: zniknęło ostrzeżenie o otwartym korpusie, pojawiły się dwie formatki wzmocnień, lecz wieniec nadal nie istnieje, a opis połączenia z wieńcem pozostaje. Nie sprawdzono, czy wzmocnienia dają odpowiednie podparcie w rzeczywistym montażu.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** uzależnić propozycję i opis mocowania od faktycznej płyty nośnej; ustalić wykonalną konstrukcję lub jasno wskazać brak możliwości. **Test odbioru:** bez wieńca, zwykły wieniec, blat, wzmocnienia i obie strony; kliknąć oferowane działania i sprawdzić bryły, plan i zamówienie. NAPRAWIONE tylko po pozytywnej weryfikacji.

---

### N160 [P2] — OTWARTE: zbiorcze zamówienie miesza różne grubości dystansów zawieszek

**Test funkcji**, main `c201eb126a7baed70a943c16a3c93db4df62fb70`: syntetyczny ciąg górny, trzy wiszące szafki 600 × 720 × 300 mm z listwą, wysunięcia 0, 50 i 100 mm. Dla drugiej i trzeciej ustawiono odpowiednie dystanse 50 i 100 mm, odpowiadające akcjom przy komunikacie. `odScianyMsgs` pokazuje dwie informacje o dobranych dystansach bez błędu. `projectParts` zawiera dwie listwy dystansowe: 0,6 mb grubości 50 mm i 0,6 mb grubości 100 mm. Jednak `scalOkucia`, wykorzystywane dla zbiorczego zamówienia projektu, łączy je w jedną pozycję 1,2 mb o specyfikacji „szafka wisząca z dala od ściany”, bez żadnej grubości. Nie można z tego wiersza zamówić właściwych odcinków. Po przełączeniu całego ciągu na haki UI pokazuje analogicznie jeden wiersz „Klocek dystansowy pod hak”, 4 szt., bez grubości, mimo że dwie szafki mają dystans 50 i 100 mm. Potwierdzono w UI: dla drugiej i trzeciej szafki ustawiono wysunięcia 50 i 100 mm oraz kliknięto kolejno „Listwa na dystansie 50 mm” i „Listwa na dystansie 100 mm”. Każdy błąd zniknął i indywidualna pozycja pokazała właściwą grubość, jednak „Produkty do zamówienia — Projekt” pokazuje jedną listwę dystansową 1,2 mb ze specyfikacją „szafka wisząca z dala od ściany”, bez grubości. PDF nie sprawdzono.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** zachować i rozróżnić grubości przy sumowaniu listw i klocków, sprawdzić długości i oznaczenia dla wielu szafek oraz ceny. **Test odbioru:** różne i jednakowe dystanse, listwy i haki, szafki w ciągach i poza nimi, rzeczywisty wynik po kliknięciu przycisków, zbiorcze zamówienie, wycena i PDF. Oznaczyć NAPRAWIONE po pomyślnym sprawdzeniu.

---

### N159 [P2] — OTWARTE: podział kolumny zostawia niepasującą ręczną szerokość drzwi

**Wersja i test UI:** `standalone.html` z main `c201eb126a7baed70a943c16a3c93db4df62fb70`, syntetyczna szafka 2100 × 2000 × 560 mm, jedna kolumna, dwa drzwi, szerokość pierwszych zadana 600 mm, drugich automatyczna, drążek 2062 mm. Ostrzeżenie o uginaniu oferuje „Podziel kolumnę przegrodą”. Po kliknięciu dwie kolumny mają szerokość światła 1023 mm, lecz pierwsze drzwi nadal mają zadaną szerokość 600 mm. Program zgłasza błąd „zadane szerokości drzwi nie wypełniają pasma — różnica 446 mm” bez przycisku rozwiązania przy tym błędzie. Przed podziałem oba fronty wypełniały pasmo (600 i 1494 mm), choć szerszy miał niezależne ostrzeżenie o tabeli zawiasów. Sama obecność pola do ręcznej zmiany nie jest przetestowanym przyciskiem przy komunikacie. W teście funkcji wariant z obiema szerokościami zadanymi powodował również wystawanie frontów. Sprawdzono w UI: ręczne wyczyszczenie pola szerokości pierwszych drzwi usuwa ten błąd i ustawia dwa fronty po 1046 mm; pozostają niezależne ostrzeżenia o frontach poza tabelą GTV. Nie jest to przycisk przy komunikacie.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** przy podziale ocenić ręczne szerokości dla nowego pasma, zaproponować właściwą zmianę lub przycisk przy błędzie; sprawdzić skutki dla frontów i zawiasów. **Test odbioru:** wartości auto/ręczne, jedna i większa liczba drzwi, przycisk rozwiązania i jego skutek, formatki, kolizje, zamówienie i cofanie; oznaczyć NAPRAWIONE dopiero po pozytywnych testach.

---

### N158 [P2] — OTWARTE: podział kolumny z drążkiem sam dodaje drzwi

**Wersja i odtworzenie UI:** lokalny standalone z main `c201eb126a7baed70a943c16a3c93db4df62fb70`; projekt syntetyczny, szafka 2100 × 2000 × 560 mm, jedna kolumna „Półki i drzwi”, liczba drzwi 0, półek 0, jeden drążek. W uwagach ostrzeżenie, że drążek 2062 mm może się uginać, i przycisk „Podziel kolumnę przegrodą”. Przed kliknięciem brak drzwi w formatkach. Po kliknięciu są dwie kolumny i dwa krótsze drążki 1021 mm, ale program sam dodaje po jednych drzwiach: dwie formatki 1994 × 1046 mm, dwa uchwyty, po pięć zawiasów na każde skrzydło oraz dwa nowe ostrzeżenia o frontach poza tabelą GTV. Przycisk nie zapowiada dodania drzwi. Test funkcji `kolumnaNaDwie` potwierdził też kontrolne przypadki 1 i 2 drzwi; przy 0 kod wymusza minimum 1 drzwi na obie nowe kolumny.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** zachować brak drzwi przy podziale bezdrzwiowej kolumny; przeanalizować również podział frontów o ręcznych szerokościach, klap i innych wnętrz. **Test odbioru:** kliknąć akcję dla 0, 1, 2 i większej liczby drzwi, sprawdzić fronty, okucia, drążki, formatki, nowe uwagi i cofnięcie; oznaczyć NAPRAWIONE dopiero po pozytywnych wynikach.

---

### N157 [P2] — OTWARTE: akcja „Jedna kolumna” usuwa półki drugiej kolumny bez uprzedzenia

**Wersja i test UI:** lokalna kopia standalone z main `c201eb126a7baed70a943c16a3c93db4df62fb70`, dane syntetyczne. Wczytać starszy projekt szafki 600 × 1200 × 560 mm z dwiema otwartymi kolumnami, w lewej `noDiv=true` i jedna półka (`shelfTargets:[300,null]`), w prawej dwie półki (`shelfTargets:[200,200,null]`). Przed kliknięciem formatki mają 3 półki 282 × 560 mm; uwaga o braku przegrody proponuje „Przywróć przegrodę” i „Jedna kolumna na całą szerokość”. Kliknąć drugi przycisk. Ostrzeżenie znika i widnieje „bez uwag”, ale pozostaje jedna półka 564 × 560 mm, a dwie półki prawej kolumny znikają; kołki zmniejszają się z 12 do 4. Komunikat przed kliknięciem nie wyjaśnia utraty prawej konfiguracji. Test funkcji potwierdza, że `kolumnaZPrzelotu` wybiera wnętrze lewej, gdy obie mają półki. Odtworzono przez wczytanie syntetycznego starszego projektu — nie ustalono, czy taką konfigurację da się utworzyć obecnym interfejsem. Przycisku „Przywróć przegrodę” w tym wariancie nie sprawdzono.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** przed połączeniem różnych wnętrz pokazać skutki i pozwolić wybrać zachowywany układ albo zaproponować zachowanie możliwych elementów; ocenić skutki geometrii i podparcia. **Test odbioru:** obie kolumny o różnych półkach i drążkach, jedna pusta, różne rodzaje wnętrza, zmiana kolejności, kontrola przycisku, formatek, okuć i cofania. Oznaczyć NAPRAWIONE dopiero po pozytywnym sprawdzeniu.

---

### N145 — wariant bez płyty montażowej pozostaje OTWARTY

**Test UI, main `c201eb126a7baed70a943c16a3c93db4df62fb70`:** szafka 600 × 300 × 80 mm, bez dna i wieńca (złącza `brak`), bez półek i wzmocnień, jedno skrzydło z tip-on. Błąd „tip-on nie ma płyty do przykręcenia ... Dołóż półkę albo wzmocnienie, albo daj uchwyt” nie ma żadnego przycisku. Odbojnik pozostaje w zamówieniu. Inne ostrzeżenie o otwartej górze ma przycisk „Dodaj parę wzmocnień pod blat”. Po kliknięciu błąd braku płyty znika, lecz w szafce D80 wzmocnienie o głębokości 100 mm wychodzi poza korpus, pojawia się nowy błąd, a dodatkowo pokazuje się błąd tip-on 89 mm wchodzącego w plecy (ten drugi ma przyciski). Ta akcja może pomóc znaleźć płytę montażową, ale nie jest pełnym rozwiązaniem w tym przykładzie. Nie sprawdzono fizycznego montażu.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** przy błędzie braku płyty rozważyć wykonalne przyciski, np. zmiana na uchwyt lub dodanie odpowiedniej płyty, po kontroli geometrii i pozostałych kolizji. **Test odbioru:** oba sposoby i ich skutki, płytkie/głębokie szafki, zamówienie i inne błędy. Zachować osobny status od naprawionego wariantu kolizji z plecami.

---

### N145 — NAPRAWIONE w sprawdzonym wariancie: przyciski błędu tip-on w płytkiej szafce

**Retest UI, main `c201eb126a7baed70a943c16a3c93db4df62fb70`:** syntetyczna szafka 600 × 300 × 80 mm, HDF, półka, dwoje drzwi, jedno bez uchwytu z tip-on. Błąd o odbojniku 89 mm wchodzącym w plecy ma dwa przyciski. Kliknięcie „Głębokość szafki 89 mm” ustawiło D=89, usunęło błąd tip-on i zmieniło głębokości formatek; pozostały niezależne ostrzeżenia płytkiego korpusu i błąd kołków. Kliknięcie przycisku „Ustaw 39 / 39 mm” usunęło błąd kołków, a w zamówieniu pokazało 39 mm od obu krawędzi. Po cofnięciu i kliknięciu „Uchwyt zamiast tip-on” zaznaczono uchwyt, zniknął błąd tip-on i odbojnik z zamówienia; pozostał niezależny błąd kołków. Oba przyciski faktycznie kliknięto. Test funkcji 339 kombinacji sugerowanej głębokości (D 40–130, opcje uwzględniania pleców/frontu, tryby frontu i różne plecy) nie pozostawił błędu tip-on po zastosowaniu proponowanej wartości. Wynik dotyczy sprawdzanej kolizji z plecami; wariant braku płyty montażowej opisano osobno powyżej; pełnego 3D i PDF nie zweryfikowano.

---

### N114 — uzupełnienie do weryfikacji przycisku: ostrzeżenie o otworze w półce między poziomami

**Test UI, main `c201eb126a7baed70a943c16a3c93db4df62fb70`:** szafka 600 × 1200 × 560 mm z dwoma poziomami; element kolizyjny 200 × 150 mm przez całą wysokość w lewym tylnym narożniku. Program ostrzega: „Element kolizyjny przechodzi przez płytę między poziomami 1 i 2 ... wytnij w niej otwór 200 × 150 mm albo przesuń poziom”. Przy tym ostrzeżeniu jest tylko przycisk oznaczenia jako przeczytane; nie ma przycisku wykonania sugerowanego działania. W tym projekcie występują też inne, niezależne uwagi. Wcześniejsza naprawa N114 polegająca na wykrywaniu przecięcia nie jest kwestionowana; ten wpis dotyczy późniejszego kryterium użytkownika o sprawdzeniu działających przycisków, nie ponownego zgłoszenia starego braku ostrzeżenia.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** ocenić, czy można zaproponować przycisk bezpiecznej zmiany poziomu lub inny wykonalny wybór; nie zakładać automatycznego wycinania ani sposobu montażu. **Test odbioru:** rzeczywisty efekt przycisku i brak nowych kolizji, opis otworu i formatki, różne wymiary i wysokości elementu. Oznaczyć rozwiązanie dopiero po sprawdzeniu.

---

### Uzupełnienie testów UI — N155 i przycisk kołków

W odizolowanej lokalnej kopii aplikacji z main d601d4fe87eb8a2117b8ab1b1c7e3c25e079272e przetestowano syntetyczną szafkę 600 × 300 × 80 mm z tip-on. Lista pojedynczej szafki pokazała model AM-SVN-DL-MG-30; po powieleniu szafki zbiorcza lista projektu pokazała tylko ogólną nazwę odbojnika i ilość 2, bez kodu modelu. N155 potwierdzono także w interfejsie; pozostaje OTWARTE. PDF nie był sprawdzony.

Przycisk ostrzeżenia „Ustaw 35 / 35 mm” w tym samym syntetycznym przypadku został kliknięty: ostrzeżenie zniknęło, a zestawienie pojedynczej szafki pokazało cztery otwory na kołki 35 mm od przodu i tyłu. Potwierdza to działanie przycisku w tym konkretnym przypadku, nie we wszystkich konfiguracjach.

---

### N156 [P2] — OTWARTE: ponowne scalanie usuwa wcześniejszą podwójną przegrodę

**Test funkcji**, main `d601d4fe87eb8a2117b8ab1b1c7e3c25e079272e`: trzy sąsiednie szafki A, B, C 600 × 720 × 560 mm, ten sam ciąg i materiały. Połączyć A i B z opcją dwóch przegród na styku (`scalSzafki(..., „dwie”)`): powstają dwie płyty 684 × 560 i flaga `przegrodaPodw`. Następnie połączyć wynik z C, ponownie wybierając dwie przegrody. `scalenieBlad` nie zgłasza przeszkody, lecz po drugim scaleniu na wcześniejszym styku jest jedna przegroda, na nowym dwie; lista ma 3 zamiast 4 płyt. Funkcja usuwa flagi podwójnych przegród z kopiowanych kolumn. Interfejs, ostrzeżenia i przyciski nie zostały sprawdzone.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** zachowywać istniejące przegrody wewnątrz każdej scalanej szafki, a wybrany tryb stosować do nowych styków. **Test odbioru:** kolejne scalanie w obu trybach, wiele poziomów, pozycje i szerokości kolumn, wiercenia, formatki, zamówienie oraz przyciski; NAPRAWIONE dopiero po pozytywnej weryfikacji.

---

### N155 [P3] — OTWARTE: zbiorcza lista okuć gubi numer modelu tip-on

**Test funkcji**, main `d601d4fe87eb8a2117b8ab1b1c7e3c25e079272e`: szafka 600 × 720 × 560 mm z jednymi drzwiami bez uchwytu i otwieraniem tip-on. `computeGeo` generuje pozycję „Odbojnik tip-on GTV SALTO NOVA” o specyfikacji „długi nakładany z magnesem, szary (AM-SVN-DL-MG-30)” i z informacją o szczelinie. Po `scalOkucia` specyfikacja zmienia się na samo „drzwi bez uchwytu — otwieranie przez naciśnięcie”, bez numeru modelu i wariantu. Funkcja jest wykorzystywana w zbiorczej liście okuć; test UI i PDF nie został wykonany. Użytkownik wskazał konkretny model (BLEDY.md, 25.10). Przy zakupie sama nazwa rodziny może być niejednoznaczna.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** zachować w zamówieniu identyfikację modelu i wariantu obok zastosowania, sprawdzić inne pozycje z `use` oraz unikać nieprawidłowego sumowania różnych wariantów. **Test odbioru:** osobna szafka, kilka szafek, projekt, PDF, wycena i prawidłowe sumowanie; potem oznaczyć NAPRAWIONE.

---

### N154 [P2] — DO WERYFIKACJI UI: wspólne dno ignoruje różnicę dekoru

**Test funkcji**, main `d601d4fe87eb8a2117b8ab1b1c7e3c25e079272e`: dwie szafki 600 × 720 × 500 mm w ciągu z cokołem, odstęp 20 mm, wspólne dno. Płyty korpusu mają nazwę „Płyta”, kolor `#d8c3a0`, grubość 18 mm, lecz różne dekory `Oak` i `Ash`. Po `wedlugCiagu` funkcja `runBottom` zwraca wspólne dno 1220 × 500 z materiału Oak, a `projectParts` pomija oddzielne dna obu szafek. Przy dwóch jednakowych dekorach wynik wspólnego dna jest kontrolą. Porównanie w `runBottom` uwzględnia nazwę, kolor i grubość, ale nie dekor. Wymaga sprawdzenia dostępności ustawienia, ostrzeżeń i przycisków w UI.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** porównywać pełną tożsamość materiału dna i przed połączeniem różnych dekorów pokazać wybór lub zachować oddzielne dna. **Test odbioru:** oba dekory, identyczny dekor jako kontrola, różne własne płyty, formatki i zamówienie; sprawdzić działanie proponowanych przycisków. Po pozytywnym teście oznaczyć NAPRAWIONE.

---

### N153 [P2] — OTWARTE: plan zakupu dzieli pojedynczy drążek na dwie rury

**Test funkcji**, main `d601d4fe87eb8a2117b8ab1b1c7e3c25e079272e`: szafka 3100 × 2000 × 560 mm, jedna kolumna z drążkiem, nóżki 100 mm. `computeGeo` wylicza jeden drążek długości 3062 mm, a `scalOkucia` podaje zakup 1 × 3 m i 1 × 0,5 m oraz cięcie „3 m → cały; 0,5 m → 62”. Dwie osobne części nie są jednym drążkiem 3062 mm i w planie nie ma sposobu ich połączenia ani dodatkowego podparcia. W tym skrajnym przykładzie osobno pojawiają się również błędy za dużych formatek i ostrzeżenie o froncie; nie są to informacje o niemożliwym drążku. Kontrola W2000 daje jeden drążek 1962 z rury 2 m. Interfejs i jego przyciski nie były sprawdzone.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** gdy drążek przekracza najdłuższą dostępną rurę, rozważyć osobny komunikat i wykonalną zmianę konstrukcji zamiast przedstawiać dwa kawałki jako jeden drążek. **Test odbioru:** sprawdzić wartości poniżej, na i powyżej 3000 mm, geometrię, podparcie, zakupy oraz faktyczne działanie ewentualnych przycisków. Oznaczyć NAPRAWIONE dopiero po pozytywnym teście.

---

### N148 — dodatkowy wariant do weryfikacji: różna płaszczyzna zawieszenia

Test funkcji na main `d601d4fe87eb8a2117b8ab1b1c7e3c25e079272e`: dwie szafki wiszące 600 × 720 × 560, zawieszki na listwie, w jednym ciągu. Przy `offset` 0 dla obu `runRail` zwraca odcinek 1200 mm. Po wysunięciu drugiej o 100 mm funkcja nadal zwraca ten sam odcinek 1200 mm na wspólnej wysokości, mimo różnych płaszczyzn tyłu. Sprawdzić w interfejsie i dokumentacji rzeczywisty sposób podparcia, istniejące komunikaty i ich przyciski. Ten wariant wiąże się z N148, więc nie jest liczony jako osobny potwierdzony błąd. Sugestia GPT do weryfikacji: uwzględnić płaszczyznę zaczepów lub wyjaśnić wymagane podparcie i przetestować działania użytkownika.

---

### N152 [P2] — DO WERYFIKACJI UI: scalanie może usunąć plecy drugiej szafki

**Test funkcji**, main `d601d4fe87eb8a2117b8ab1b1c7e3c25e079272e`: dwie sąsiednie szafki ciągu 600 × 720 × 560 mm z jednakowymi materiałami i jednym poziomem; pierwsza bez pleców (`back=none`), druga z HDF (`back=hdf`). Przed scaleniem druga ma w formatach plecy HDF 598 × 718; `scalenieBlad` nie blokuje operacji, a `scalSzafki` bierze ustawienie pleców z pierwszej szafki i w wyniku nie ma pleców. Odwrotna kolejność wymaga osobnego sprawdzenia. Sam test funkcji nie wykazuje, jakie wyjaśnienia, wybory lub przyciski pokazuje kreator scalania w UI.

**Sugestia GPT do weryfikacji, nie decyzja użytkownika:** rozważyć rozpoznanie różnych ustawień pleców przed scaleniem i przedstawienie skutków lub zablokowanie nieobsługiwanego wariantu. **Test odbioru:** odtworzyć obie kolejności w interfejsie, sprawdzić wybory i kliknąć ewentualne przyciski, porównać geometrię, formatki oraz zamówienie. Status NAPRAWIONE dopiero po pozytywnej weryfikacji.

---

### N151 [P2] — OTWARTE: własny blat wysokiej szafki znika z zamówienia przy blacie ciągu

**Wersja:** main `d601d4fe87eb8a2117b8ab1b1c7e3c25e079272e`. **Test funkcji, nie test interfejsu:** w syntetycznym projekcie utworzyć jeden ciąg z włączonym blatem roboczym i dwiema szafkami 600 × 720 × 560 i 600 × 2000 × 560 mm, każda z własnym blatem z płyty, wysunięcie przednie 30 mm, nóżki 100 mm. `runTop` produkuje wspólny blat 600 × 600 mm tylko nad niższą szafką; `projectParts` usuwa jednak własny blat także wysokiej szafki, więc brakuje formatki 600 × 590 mm. Kontrola: po wyłączeniu blatu ciągu `projectParts` pokazuje osobny własny blat 600 × 590 obu szafek. Sprawdzić osiągalność w UI, komunikaty i przyciski; test funkcji nie przesądza o ich działaniu.

**Sugestia GPT do weryfikacji, nie decyzja ani propozycja użytkownika:** rozważyć pomijanie własnego blatu tylko dla szafki, której rzeczywiście zastępuje go wspólny blat. **Test odbioru:** sprawdzić niską i wysoką szafkę na końcu i w środku ciągu, listę formatek, geometrię, rozkrój i zamówienie oraz ewentualne przyciski. Po pomyślnym teście można oznaczyć jako NAPRAWIONE.

---

# Nowe ustalenie audytu — 30.10.2026

### N150 [P2] — OTWARTE: ta sama resztka blatu przypisana do dwóch grup rozkroju

**Wersja:** main `d601d4fe87eb8a2117b8ab1b1c7e3c25e079272e`. **Test funkcji, nie test interfejsu:** na danych syntetycznych utworzono rzeczywistymi funkcjami `wierszBlatu` i `matLabelOf` dwa elementy jednego materiału blatu, 1000 × 300 mm i 1000 × 700 mm. Powstały grupy arkusza 4100 × 600 i 4100 × 1200 mm. Przekazano do `buildCutPlan` jedną własną resztkę tego samego materiału 1000 × 1000 mm, ilość 1. Wynik przypisuje tę samą resztkę obu grupom i w obu pokazuje zakup 0. Przy rzazie 3 mm tych dwóch elementów nie da się wyciąć z jednej takiej resztki: 300 + 700 + 3 = 1003 mm. Może to zaniżyć zakupy i dać niewykonalny plan. Wymaga jeszcze odtworzenia przez interfejs i sprawdzenia komunikatów oraz ewentualnych przycisków.

**Sugestia GPT do weryfikacji, nie decyzja ani propozycja użytkownika:** rozważyć wspólne rozliczanie dostępnej liczby i pozostałej geometrii własnych kawałków pomiędzy grupami tego samego materiału. **Test odbioru:** powtórzyć dokładny przypadek w UI i funkcjach, sprawdzić ilości 0, 1 i 2 oraz rozmiary, rzeczywistą wykonalność cięcia, zakup i wycenę; sprawdzić działanie ewentualnych przycisków i dopiero po pozytywnych wynikach oznaczyć NAPRAWIONE.

---

# Przekazanie audytu dla Claude — 30.10.2026

**Pochodzenie sugestii:** poniższe propozycje przycisków i napraw są pomysłami GPT do oceny i weryfikacji technicznej. Nie są decyzją użytkownika, jego propozycją ani poleceniem wdrożenia konkretnego rozwiązania. Użytkownik ustalił jedynie kryterium: błąd lub ostrzeżenie można uznać za rozwiązane, gdy wskazuje działanie i ma działający przycisk; trzeba kliknąć i sprawdzić skutek, z podanymi przez niego wyjątkami dotyczącymi arkusza i blatu.

**Zasada statusów:** po naprawie odtwórz konkretny przypadek na aktualnym kodzie, uruchom odpowiednie testy i kliknij każdy proponowany przycisk. Sprawdź faktyczną zmianę projektu, usunięcie problemu, geometrię, formatki i zamówienie oraz nowe kolizje adekwatnie do przypadku. Dopiero po pozytywnym wyniku oznacz **NAPRAWIONE**, podaj wersję i zakres testu. Sama deklaracja lub obecność przycisku nie wystarcza. Istniejące przypadki ZROBIONE zachowują udokumentowany zakres.

### N143 — NAPRAWIONE w sprawdzonym wariancie

**Odtworzenie i wynik:** lokalny `standalone.html` z main `d601d4fe87eb8a2117b8ab1b1c7e3c25e079272e`; szafka 600×2000×560, pionowe wzmocnienie 400×100, od lica 230, drążek w górnym świetle. Błąd zawierał „Usuń rurę”. Kliknięcie wyłączyło drążek, usunęło błąd oraz rurę i rozety z zamówienia. Opcji skrócenia wzmocnienia nie testowano.

### N145 — OTWARTE: brak przycisku przy błędzie tip-on

**Odtworzenie i wynik:** w lokalnym UI szafka 600×300×80, HDF, drzwi bez uchwytu i tip-on. Pojawia się błąd o długości 89 mm i 80 mm do pleców; przy tym komunikacie brak przycisku, tip-on nadal znajduje się w zamówieniu. Wariant bez płyty montażowej przeszedł tylko test funkcji; nie odtworzono go w UI.

**Sugestie GPT do weryfikacji:** rozważyć akcję zmiany sposobu otwierania na uchwyt lub zaproponowania odpowiedniej głębokości, ale najpierw sprawdzić konsekwencje dla pozostałych elementów, sposób wyboru uchwytu i realne miejsce montażu; nie zakładać wartości ani wdrażać jako decyzji użytkownika. **Test odbioru:** odtworzyć oba warianty, kliknąć dostępne rozwiązania, sprawdzić montaż, geometrię, zamówienie i ewentualne nowe błędy.

### N147 — DO WERYFIKACJI UI

**Odtworzenie:** model dwóch kolumn, pierwsza `noDiv=true`, po półce w obu, bez drzwi. Test funkcji stwierdził brak wiercenia w nieistniejącej przegrodzie i błąd o półkach bez podparcia. Kod komunikatu nie zawiera przypisanej akcji; UI nie sprawdzono.

**Sugestia GPT do weryfikacji:** rozważyć przywrócenie przegrody przyciskiem, jeśli poprawne dla tego modelu. Nie jest to decyzja użytkownika. **Test odbioru:** odtworzyć stary zapis, sprawdzić komunikat i przycisk, po kliknięciu geometrię, podparcie półek, wiercenia, formatki i zamówienie.

### N149 — DO WERYFIKACJI UI

**Odtworzenie:** wisząca 600×1200×560, dwa poziomy, lewe tylne wycięcie 100×100 tylko w górnym poziomie, maska i zawieszki. Test funkcji potwierdził błąd zawieszki w wycięciu; kod komunikatu nie zawiera przypisanej akcji, UI nie sprawdzono.

**Sugestia GPT do weryfikacji:** rozważyć przycisk zmiany zakresu wycięcia, jeśli po sprawdzeniu zapewnia poprawne podparcie. Nie jest to decyzja użytkownika. **Test odbioru:** kliknąć proponowane działanie i sprawdzić obrys wycięcia, płytę pod zawieszką, geometrię, wiercenia, zamówienie i nowe kolizje.

### PDF-1 — OTWARTE

**Odtworzenie i wynik:** aktualny PDF użytkownika, 15 stron A4. Na renderach stron 1 i 5 wymiary i opisy są drobne, niektóre znaki około 2–3 pkt. Nie testowano fizycznego wydruku ani listwy 100 mm. **Sugestie GPT do weryfikacji:** większe opisy, dodatkowy widok lub legenda. **Test odbioru:** aktualny PDF zwykłej szafki, szuflad i arkusza z listwą 100 mm; czytelność w skali A4, brak nakładania i obcinania. Nie publikować prywatnego PDF ani projektu.

Poniższe starsze sekcje zachowują historię i mogą mieć dawne statusy; aktualne rozstrzygnięcia są powyżej.

---

## Retest przycisków — 30.10.2026

- **N143 — ZROBIONE w sprawdzonym wariancie:** w lokalnej kopii `standalone.html` z main `d601d4fe87eb8a2117b8ab1b1c7e3c25e079272e` odtworzono szafkę 600×2000×560, pionowe wzmocnienie 400×100 od lica 230 i drążek w górnym świetle. Błąd miał przycisk „Usuń rurę”. Po kliknięciu checkbox drążka został wyłączony, błąd kolizji zniknął, a rura i rozety zniknęły z zamówienia. Nie testowano osobno przycisku skracania wzmocnienia ani wszystkich kombinacji. Starsze wpisy poniżej o niesprawdzonym przycisku są nieaktualne.
- **N145 — DO UZUPEŁNIENIA DZIAŁANIA:** w UI szafka 600×300×80 z tip-on wyświetla błąd, że 89 mm wchodzi w plecy; przy tym komunikacie brak przycisku. W zamówieniu nadal jest tip-on. Propozycje do rozważenia: przycisk zmiany na uchwyt albo zwiększenia głębokości do poprawnej wartości, z kontrolą konsekwencji. To propozycje, nie przetestowane poprawki. Drugi wariant bez płyty montażowej nie został odtworzony w UI.
- **N147 i N149 — DO DALSZEJ WERYFIKACJI UI:** testy funkcji potwierdzają komunikaty; w kodzie komunikaty nie mają przypisanych akcji. Nie sprawdzono ich w interfejsie. Potencjalnie pomóc mogą przyciski przywrócenia przegrody (N147) lub zmiany zakresu wycięcia (N149), po sprawdzeniu geometrii i skutków.
- **PDF-1 — NADAL OTWARTY:** wcześniejsza kontrola aktualnego PDF wykazała drobne wymiary.

---

## Zasada użytkownika — sprawdzanie przycisków

Ostrzeżenie lub błąd, które wskazują konkretne działanie i mają działający przycisk rozwiązujący problem, są akceptowanym rozwiązaniem. Przycisk trzeba faktycznie kliknąć i sprawdzić zmianę ustawień, usunięcie problemu i ewentualne nowe kolizje; sama obecność przycisku nie wystarcza. Informacje o przekroczeniu arkusza oraz sugestie zmniejszenia wymiarów, aby zmieścić się na poprzednim arkuszu, w tym dla blatu, są wyjątkami wskazanymi przez użytkownika.

**Do sprawdzenia według tej zasady:** N143 — w kodzie przewidziano przycisk usunięcia rury i czasem skrócenia wzmocnienia, ale nie sprawdzono ich kliknięcia w tym przypadku. N145, N147, N149 — w sprawdzonych komunikatach kod zawiera instrukcje tekstowe bez przypisanych przycisków; wymagają sprawdzenia w UI i dalszej oceny. Starszych zgłoszeń oznaczonych ZROBIONE nie otwierać automatycznie ponownie: zakres ich wcześniejszej weryfikacji znajduje się w historii.

---

# Audyt GPT — aktualne statusy

Zgłoszenia oznaczone **ZROBIONE** nie wracają na listę błędów do naprawy, chyba że zostanie wykazana nowa regresja. Status podaje zakres rzeczywiście wykonanego sprawdzenia.

## Otwarte

- **PDF-1 — DO POPRAWY:** napisy i wymiary na stronach z rysunkami są bardzo drobne. Szczegóły kontroli aktualnego PDF poniżej. Kryterium odbioru: czytelne wymiary i podpisy bez nachodzenia oraz obcinania na A4; sprawdzić zwykłą szafkę, szuflady i listwy 100 mm.

## Zrobione — potwierdzone we wskazanym zakresie

- **N69–N138 — ZROBIONE:** zamknięte we wcześniejszym reteście 29.10; nie powtórzono ich wszystkich 30.10. Pełne wcześniejsze przypadki i dowody pozostają w historii raportu.
- **N140, N141, N142, N144, N146, N148 — ZROBIONE w testach funkcji:** poprawione zachowanie potwierdzone uruchomieniem testów 30.10. Nie przeprowadzono pełnego przeglądu UI, 3D i PDF dla tych przypadków.

## Wykrywane błędem — nie automatyczna naprawa konstrukcji

- **N143, N145, N147, N149 — WERYFIKACJA FUNKCJI OK, ograniczenie:** problem jest zgłaszany błędem; automatyczna korekta konstrukcji lub montażu nie została potwierdzona. To nie są niewykryte błędy; nie traktować ostrzeżenia jako poprawionej geometrii. Szczegóły poniżej.
- **N139 — ZAAKCEPTOWANE OGRANICZENIE:** układ bez podparcia prowadnicy jest zgłaszany jako niemontowalny; aplikacja nie tworzy automatycznie poprawnej konstrukcji.

Wcześniejsze opisy poniżej są archiwalne. Ich stare statusy nie nadpisują powyższych. [Pełny raport przed uporządkowaniem](https://github.com/darekn95/mebloprojekt/blob/d55f1209653a50c1cbbed3432c847a4b72de14e7/AUDYT_GPT.md).

---

## Aktualizacja 30.10.2026 — wyniki sprawdzenia

**PDF-1 pozostaje otwarty:** w aktualnym PDF (15 stron A4) wymiary i opisy na rysunkach są bardzo drobne. Na stronach 1 i 5 przykładowe znaki mają około 2–3 pkt; tabele formatek około 9 pkt. Arkusze rozkroju na stronach 11–15 są większe, lecz część podpisów małych elementów nadal drobna. Ocena na renderach ekranowych, bez wydruku na papierze. W tym projekcie nie było listwy 100 mm, więc jej nie sprawdzono. Powiększyć napisy i ponowić kontrolę. Nie publikować prywatnego projektu ani PDF.

**Testy:** main `d601d4fe87eb8a2117b8ab1b1c7e3c25e079272e`, blob `szafki.jsx` `cce173bd1949b2761405ad83185a6b6d0f5e5a72`. Istniejący zestaw `testy/funkcje.mjs`: 86 OK, 0 błędów, w tym 24 asercje N140–N149. To niezależne uruchomienie testów projektu, a nie pełny niezależny retest interfejsu, 3D i zamówień. Publiczny `standalone.html` odpowiada tej wersji kodu.

| Zgłoszenie | Wynik testu funkcji |
|---|---|
| N140 | Różne kolory blatów tworzą osobne grupy i arkusze. |
| N141 | Różny montaż frontów blokuje scalenie. |
| N142 | Blaty na różnych wysokościach pozostają osobne. |
| N143 | Kolizja drążka jest zgłaszana błędem; nie potwierdzono automatycznej korekty. |
| N144 | Kontrola wspornika uwzględnia wybrany NL szuflady. |
| N145 | Brak miejsca lub płyty montażowej tip-on jest zgłaszany błędem; nie potwierdzono automatycznej korekty. |
| N146 | Różne wysokości nie powodują zamówienia złączy w rogu i jest uwaga. |
| N147 | Brak wierceń w nieistniejącej przegrodzie, półki bez podpory zgłaszane błędem; nie potwierdzono automatycznej przebudowy. |
| N148 | Różne wysokości dają osobne odcinki listwy. |
| N149 | Kolizja zawieszki z wycięciem jest zgłaszana błędem; nie potwierdzono automatycznej zmiany mocowania. |

N69–N138 objęto wcześniejszym retestem 29.10, ale nie powtórzono ich wszystkich w tej rundzie. N139 pozostaje zaakceptowanym ograniczeniem. Poniżej zachowano historyczne opisy N140–N149; nie oznaczają, że wszystkie nadal występują.

---

## Stan historyczny przed aktualizacją 30.10

# Audyt GPT — aktualne uwagi

Stan po reteście 29.10.2026. Testowano kod `szafki.jsx` o SHA `9bea2d2643c2284b7b7528a6532cf7b90f1444db`.

- **N140–N149:** pozostawione bez zmian; w tej rundzie nie były sprawdzane na prośbę właściciela.
- **PDF-1:** wymaga ponownego sprawdzenia aktualnego wydruku. Dostępny PDF pochodzi z 21.10 i nie potwierdza aktualnej wersji.
- **N69–N138:** przypadki objęte wcześniejszym i obecnym retestem usunięto z listy otwartych zgłoszeń. W szczególności N117 dobiera odpowiedni wkręt, N122 przesuwa nóżkę poza podcięcie, a N132 tworzy oddzielne fronty poziomów. Testy funkcji do N139: 50 OK, 0 błędów, ok. 1 s w lokalnym środowisku testowym z adapterem parsera JSX. Nie jest to pełna weryfikacja wszystkich rysunków, PDF i interfejsu.
- **N139:** zaakceptowane ograniczenie konstrukcyjne: szuflada obok ramienia bez podparcia prowadnicy jest zgłaszana jako niemontowalna; aplikacja sugeruje zmianę układu. Nie oznacza to obsługi takiej szuflady.
- Opisy starszych zgłoszeń i wcześniejsze wyniki zachowano w [historii raportu](https://github.com/darekn95/mebloprojekt/blob/f1ed73df1da6fd4f559fe8a328200f5ae3599468/AUDYT_GPT.md).

## Szybki test regresji

W aktualnej kopii repozytorium można uruchamiać istniejący zestaw `node testy/funkcje.mjs` po przygotowaniu zależności zgodnie z dokumentacją projektu. Zestaw sprawdza obliczenia, lecz nie zastępuje przeglądu widoków 3D i wydruku. W tej rundzie uruchomiono część do N139; N140–N149 pominięto. Przy kolejnych zmianach warto wykonywać krótki test funkcji, a ręcznie przeglądać tylko widoki i scenariusze związane ze zmianą.

## PDF-1 [P3] Drobne wymiary i podpisy na wydruku A4

**Stan:** do sprawdzenia na aktualnym PDF — starszy wydruk miał problem z czytelnością; część podpisów została później zmieniona.

**Gdzie:** rysunki szafek na stronach 1–12 oraz podpisy długich, wąskich elementów rozkroju, szczególnie strona 18, w sprawdzonym PDF liczącym 21 stron.

**Objaw:** część wymiarów, opisów okuć i podpisów wąskich listew jest zbyt drobna do wygodnego odczytu na wydruku A4 w skali 100%. Osobne strony arkuszy poprawiły czytelność rozkroju, ale nie rozwiązują wszystkich małych podpisów. Nie stwierdzono znikania elementów ani ucięcia ich opisów.

**Wpływ:** podczas montażu lub oznaczania formatek trzeba powiększać dokument na ekranie; wydruk może być mało wygodny.

**Proponowana poprawa:**
- Zwiększyć rozmiar małych wymiarów i opisów na widokach szafki, zachowując odstępy między liniami wymiarowymi.
- Dla wąskich listew zastosować numer elementu powiązany z czytelną legendą albo podpis poza elementem.
- Jeśli powiększenie powoduje nakładanie tekstu, udostępnić dodatkowy wydruk pojedynczego widoku lub większy format strony.

**Kryterium odbioru:** na wydruku A4 w skali 100% można odczytać wymiary i jednoznacznie przypisać opisy do elementów; brak nakładania i obcinania podpisów. Sprawdzić zwykłą szafkę, szuflady oraz arkusz zawierający listwy 100 mm.



## Audyt 28.10.2026 — N140–N149

Dziesięć kolejnych odrębnych przypadków. Źródło `szafki.jsx`, blob `b4ebef6460072cc4d7d8aac0a752acb500996ac7`, sprawdzony także na koniec rundy — nadal niezmieniony. Testy korzystają z funkcji produkcyjnych, planów i brył; 14 ukierunkowanych asercji przeszło (`work/audit140/checks.json`). N144 potwierdzono dodatkowo w UI, gdzie jednocześnie widać zamówione NL400 i błąd o NL550. Pozostałe nie są deklaracją pełnego przeklikania UI. Projekt użytkownika przywrócono po kontroli; używano syntetycznych danych. Dowody lokalne w `work/audit140/`, bez prywatnego projektu w repozytorium. Nie zmieniano kodu ani nie testowano PDF. Trop powtórnego zużycia resztki w dwóch grupach o sztucznie zbieżnych etykietach pozostawiono poza tą listą; N140 dotyczy niezależnego, potwierdzonego łączenia dekorów blatów.

### N140 [P2] Różne kolory blatów roboczych trafiają na jeden arkusz rozkroju

- **Odtworzenie:** dwa blaty po1000×600, taka sama nazwa „Blat roboczy” i grubość, ale jeden biały `#e8e6e1`, drugi czarny `#2b2a28`. Wykorzystać rzeczywiste `matLabelOf` i `wierszBlatu` przy budowie wejścia rozkroju.
- **Wynik:** obie pozycje dostają identyczną etykietę „Blat roboczy” oraz arkusz4100×600. `buildCutPlan` kładzie oba kawałki obok siebie na jednym arkuszu i wylicza zakup jednego. Jeden fizyczny arkusz nie dostarczy obu dekorów. Lista formatek może zachowywać różne kolory, lecz etap grupowania rozkroju je gubi.
- **Przyczyna/poprawa:** `COLORED_KEYS` nie zawiera `worktop`; `ambiguousThickness` rozróżnia kolory osobno tylko dla HDF. Grupa rozkroju powinna nieść jednoznaczną tożsamość dekoru/grubości/produktu, nie samą etykietę. Kontrolna zmiana nazwy drugiego blatu rozdziela zakup na dwa arkusze. To nie N3 o formacie600/1200 ani N95 o dwóch własnych płytach tej samej nazwy. Dowody: `colors.mjs`, `worktopColors.json`, `checks.json`.

### N141 [P2] Scalenie zamienia drzwi wpuszczane drugiej szafki na nakładane

- **Odtworzenie:** dwie szafki600×720×560 z tych samych materiałów, w jednym ciągu. Pierwsza ma drzwi nakładane, druga wpuszczane. Scalić szafki.
- **Wynik:** `scalenieBlad` zwraca brak przeszkód. Przed scaleniem drugi front jest wpuszczany560×680; po scaleniu oba fronty są nakładane596×714. Zmieniają się też wynikające z montażu warianty zawiasów. Zachowanie ustawienia drugiej szafki nie jest proponowane ani wymagane.
- **Przyczyna/poprawa:** kolumny są kopiowane, lecz zależą od `frontMode` skopiowanego wyłącznie z pierwszego korpusu. Przed scaleniem sprawdzać zgodność ustawień, których nie da się zachować per kolumna, albo jawnie przenosić efektywne ustawienia. To osobne od N88 o zamianie materiałów — tu materiały są identyczne. Dowody: `mergeMode.json`, `probe.json:mergeMode`, `checks.json`.

### N142 [P2] Własne blaty szafek na różnych wysokościach łączą się w jedną formatkę

- **Odtworzenie:** ciąg bez wspólnego blatu roboczego; dwie szafki W600, H720 i900, obie z własnym blatem z tej samej płyty18 i wysunięciem przednim30.
- **Wynik:** geometria pojedynczych szafek ma górne płyty na y=702..720 i882..900. `runTop` łączy je w jeden blat1200×590 na wysokości702; `projectParts` usuwa oba własne blaty i zamawia jedną długą płytę. Nie może ona jednocześnie leżeć na dwóch poziomach. `worktopMsgs` nie zgłasza tej sprzeczności; niezależna uwaga o wysokości szafki w ciągu nie naprawia formatek.
- **Przyczyna/poprawa:** klucz łączenia własnych blatów uwzględnia materiał, ale nie efektywną wysokość; wysokość całego wyniku pochodzi z pierwszego źródła. Dzielić blaty według rzeczywistego poziomu albo pozostawiać własne płyty. Kontrolne dwie H720 mogą korzystać z jednej płyty1200. Dowody: `ownHeights.json`, `probe.json:ownDifferentHeights`, `verified.json:topControl`.

### N143 [P2] Drążek na wieszaki przecina pionowe wzmocnienie bez komunikatu

- **Odtworzenie:** 600×2000×560, jedna kolumna, drążek w najwyższym świetle. Dodać lewe wzmocnienie pionowe: wysokość400, głębokość100, od lica230, od góry.
- **Wynik:** drążek ma oś y=1912, z=280 i biegnie przez x=19..581. Wzmocnienie zajmuje x=18..36, y=1582..1982, z=230..330. Rzeczywiste bryły `Scene3D` przecinają się na17×25×25mm. Lista uwag jest pusta, drążek i mocowania pozostają w zamówieniu.
- **Poprawa:** kontrolować pełny przebieg drążka i dostępność płyt dla rozet wobec wzmocnień, zabudów i innych elementów wnętrza; dać wykonalną korektę albo usunięcie. Usunięcie wyłącznie wzmocnienia usuwa wskazane przecięcie. To nie N89 o rurze pozostawionej po zmianie poziomu na szuflady — tu kolumna jest zwykłą garderobą z drzwiami. Dowody: `rodRails.json`, `verified.json:rodHits`.

### N144 [P2] Wspornik szuflady sprawdzany według domyślnego NL zamiast faktycznie wybranego

- **Odtworzenie:** 600×720×560, fix lewy100 nakładany, wspornik gł.400, jedna DXS z ręcznie wybranym NL400; domyślne NL kolumny pozostawić automatyczne.
- **Wynik:** geometria i zamówienie mają prowadnicę400, wspornik również400, lecz aplikacja zgłasza błąd „prowadnica NL550 musi się na nim oprzeć ... daj minimum550” i proponuje powiększenie wspornika. W UI jednocześnie widać produkt „NL400 ... ind.05409” i błąd o550.
- **Przyczyna/poprawa:** kontrola wspornika odczytuje `rawCol.nl ?? maxNL`, ignorując indywidualne `drawers[].nl`. Sprawdzać maksymalną rzeczywistą wymaganą długość spośród szuflad mocowanych na tym wsporniku. Kontrolne wpisanie400 również jako domyślnego NL kolumny usuwa błąd bez zmiany faktycznych prowadnic. Dowody: `supportNl.json`, `more.json:supportNl`, `verified.json:supportControl`, UI.

### N145 [P2] Tip-on nie ma kontroli miejsca montażu i może przeciąć plecy

- **Odtworzenie główne:** szafka600×300×80, standardowe HDF przybijane, drzwi bez uchwytu, tip-on.
- **Wynik:** model odbojnika zajmuje z=0..89, plecy z=80..83. Bryły przecinają się na15×16×3mm, odbojnik wystaje za korpus. Jedyna uwaga dotyczy jednego konfirmatu przy płytkiej szafce; brak uwagi o niepasującym tip-on, który pozostaje do zakupu.
- **Dodatkowa kontrola tego samego braku walidacji:** bez dna, wieńca, półek i wzmocnień odbojnik nadal jest umieszczany pod umownym „sufitem” kolumny, choć według reguły w kodzie ma być mocowany na płycie poziomej. Jest ogólna uwaga o otwartym korpusie, bez wskazania montażu tip-on.
- **Poprawa:** wybierać rzeczywiście istniejącą płytę montażową, uwzględniać jej cofnięcie oraz pełne89mm korpusu odbojnika i dostępne miejsce do pleców. Nie traktować granicy światła jako dowodu istnienia płyty. Dowody: `tipBack.json`, `floatingTip.json`, `verified.json:tipBack`, `more.json:floatingTip`.

### N146 [P2] Złącza blatów w rogu ignorują automatyczną wysokość montażu ciągów górnych

- **Odtworzenie:** dwa ciągi górne połączone rogiem, `mountY=0`, wysokość wyliczana automatycznie od dolnych, prześwit500. Dolne ciągi H720 i900, z blatem38; górne H900 z blatem38.
- **Wynik:** `tierMountY` i rozmieszczenie dają montaż1258 i1438, więc wierzchy górnych blatów leżą na2196 i2376 — różnica180mm. `wierzchBlatu` porównuje jednak938 z938, a `runTopZlacza` zamawia dwa złącza styku w rogu. Nie ma uwagi o braku wspólnego poziomu tych blatów; inne uwagi dotyczą jedynie usztywnienia pod blatem.
- **Przyczyna/poprawa:** `wierzchBlatu` dodaje surowe `run.mountY`, pomijając wysokość obliczoną dla powiązanego piętra. Porównywać rzeczywiste wysokości z `tierMountY(project,run)` lub rozmieszczenia. To odrębny brak obsługi montażu automatycznego w ścieżce, w której N66 obsłużyło różne wysokości wpisane bezpośrednio. Dowody: `upperTopHeight.json`, `upperTopHeight-result.json` (także `layoutMount`), `checks.json`.

### N147 [P2] Projekt z `noDiv` dostaje wiercenia w nieistniejącej przegrodzie

- **Odtworzenie:** wczytać obsługiwany model dwóch kolumn, pierwsza `noDiv=true`, po jednej półce w obu kolumnach, bez drzwi. Pole oznacza przelot bez płyty i nadal jest interpretowane przez silnik; dotyczy również zgodności ze starszymi zapisami, nie twierdzę, że obecny UI udostępnia przełącznik usunięcia tej przegrody.
- **Wynik:** `geo.dividers=[]`, brak formatki przegrody, ale plan zawiera „Przegroda1” z kołkami z obu stron na333mm. Zamówienie daje dwie oddzielne półki282×560, które na styku nie mają podpory. Brak uwag.
- **Przyczyna/poprawa:** `panelsOfCol` wyznacza nośnik według numeru kolumny, bez sprawdzenia rzeczywistej przegrody. Dla przelotu zaplanować wspólną półkę/realne podparcie albo zgłosić nieobsługiwany układ, zamiast wiercić nieistniejącą płytę. Kontrolne usunięcie `noDiv` przywraca jedną przegrodę i uzasadnia ten plan. Dowody: `noDiv.json`, `more.json:noDiv`, `verified.json:noDivControl`.

### N148 [P2] Jedna ciągła listwa montażowa dla szafek z zawieszkami na dwóch wysokościach

- **Odtworzenie:** dwie wiszące szafki W600, H720 i900, ten sam poziom montażu1500, bez nóżek/cokołu, zawieszki na listwie.
- **Wynik:** plany szafek umieszczają górne krawędzie zawieszek702 i882mm od dołu boku, czyli na wysokościach2202 i2382 od podłogi. `runRail` mimo to tworzy jeden prosty odcinek1200, a zbiorcze zamówienie zastępuje nim obie listwy szafek: „jedna listwa1200mm przez ciąg”. Prosta pozioma listwa nie obsłuży tych dwóch poziomów. Ogólna uwaga o różnicy H w ciągu nie zmienia planu zakupu/cięcia.
- **Poprawa:** dzielić listwy według rzeczywistej wysokości i płaszczyzny zaczepów albo jawnie blokować wspólną listwę. Dla jednakowych H720 odcinek1200 jest poprawny; przy różnych wysokościach potrzebne są oddzielne odcinki przy danych szafkach. Dowody: `railHeight.json`, `more.json:railHeight`, `verified.json:railControl`.

### N149 [P2] Zawieszka pozostaje w obszarze górnego wycięcia narożnika

- **Odtworzenie:** wisząca600×1200×560, dwa poziomy, tylne lewe wycięcie100×100 tylko w górnym poziomie, maska włączona, zawieszki zawsze.
- **Wynik:** obszar wycięcia obejmuje y=609..1182 oraz100mm od tyłu przy lewym boku. Plan nadal mocuje lewą zawieszkę górną krawędzią na1182 i tylną10mm od tyłu boku. Zgodnie z wymiarami zawieszki zapisanymi w kodzie57,2×37,5×17,4 jej obrys pod górną krawędzią mieści się w obszarze przeznaczonym na przeszkodę/wycięcie. Mocowanie ma więc wypaść w usuniętym miejscu; zamówienie nadal zawiera obie zawieszki, bez uwag. Prostokątna formatka boku nie oznacza, że po wykonaniu przewidzianego wycięcia pozostaje tam materiał.
- **Poprawa:** sprawdzać rzeczywisty obrys i płytę montażową zawieszki względem wycięć/zabudów, wyznaczać alternatywne podparcie lub zgłaszać brak możliwości montażu. Kontrolne przeniesienie wycięcia do dolnego poziomu usuwa konflikt z górną zawieszką. To inny element i plan niż N122 o nóżce pod pełnym dolnym wycięciem. Dowody: `hangerCut.json`, `more.json:hangerCut`, `verified.json:hangerControl`.


