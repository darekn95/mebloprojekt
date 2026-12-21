# Odtworzone nowe błędy w main ece0727

## MPA-001 — Miarka w perspektywie wybiera tylną bryłę zamiast widocznej ścianki
- Repro na obu buildach (Chr. 131, repo bez modyfikacji): uruchom `node testy/audyt-main-miarka-depth.mjs` z katalogu audytu; projekt syntetyczny: szafa i niska ścianka, kamera z wnętrza, Miarka bez przyciągania.
- Dwa kliknięcia w widoczną ściankę trafiają w zasłoniętą szafę. Rzeczywiste punkty na ściance: (2892.0078,850,1192.9185) i (2983.6481,783.2223,1200), odległość 113.6105 mm. Obie wersje pokazują 56.1293 mm z punktów na szafie. Udokumentowane głębokości: 892/984 mm ścianka vs 1129 mm szafa.
- Przyczyna: WebGL korzysta z bufora głębokości, a niewidoczna warstwa SVG układa całe wielokąty według średniej głębokości. Miarka bierze pierwszy element DOM, zamiast policzyć głębokość pod kursorem. Zbadać wspólny wybór najbliższej widocznej powierzchni dla pomiaru, trybu elementu i przyciągania, ale nie liczyć jako osobnych błędów bez niezależnej przyczyny. Zachować zachowanie SVG bez WebGL i rozstrzygnąć półprzezroczyste okno w teście. To odrębne od poprzednich usterek kadru, punktów po zmianie wariantu i pomiaru XYZ.

## MPA-002 — Zbiorcza zmiana długości sztangi przyjmuje niemożliwy odcinek
- Projekt testowy z dwiema szafkami w jednym ciągu (420 i 750 mm), ten sam profil krawędziowy do docięcia, po 30 mm odsunięcia od obu krawędzi, sztanga 2000 mm. Na mniejszej szafce zmień „Długość handlowa” na 500 mm i wybierz „Całe pomieszczenie”.
- Chromium, oba buildy: „Zmieniono: 1, pominięto: 0” i zapisuje 500 mm także do szerszej szafki. Jej profil ma ponad 680 mm i nie może powstać z jednej sztangi 500 mm. W szerszej szafce istniejąca walidacja wymiaryUchwytu ustawia błąd „sprawdź długość handlową profilu”; okucia pomijają taki uchwyt. Właściwe zachowanie: nie zmieniać szerszej szafki, zachować 2000 mm, pokazać powód pominięcia.
- Repro: testy/audyt-main-uchwyt-sztanga.mjs, logs/probe-uchwyt-sztanga.log. Przyczyna w czyPasujeZakresUchwytu: odczytuje obrys i odstępy, ale nie porównuje dostępnej długości sztangi z odcinkiem; nie dublować znanego błędu z lokalnymi wyjątkami. Naprawę zawęzić do weryfikowalnych niezgodności; nie blokować wyboru modelu tylko dlatego, że dopiero trzeba wpisać jego wymiary.

## MPA-003 — W skalowanym zdjęciu szkicu nie można kliknąć narożników większego pokoju
- Na pustym Planie wczytaj szkic prostokątnego salonu. „Ustaw skalę”: wskaż lewy i prawy narożnik tej samej ściany, wpisz 6200 mm i zatwierdź. Odrysuj pierwszy narożnik, spróbuj odrysować drugi. Oba buildy Chromium: poprawnie skaluje zdjęcie, ale drugi narożnik trafia poza obszar SVG i nie da się go kliknąć. Po dwóch kliknięciach pozostaje jeden narożnik. `testy/audyt-main-podklad-kadr.mjs`
- Kadr wynosi x=-400…4600, a skalibrowany prawy narożnik jest x≈6619. Przesunięcie samego zdjęcia odrywa je od już odrysowanego punktu. Oczekiwane: zmieścić skalibrowany szkic lub pozwolić oddalić/przesunąć cały widok bez zmiany położenia szkicu względem obrysu. Nie zmieniać realnej skali ani geometrii pokoju.

## MPA-004 — Niemożliwa liczba szuflad kasuje półkę, nie tworząc szuflad
- Makieta szczegółowa, szafka 600 × 500 × 550, drzwi i półka wydzielająca dolne światło 215 mm, w nim jedna działająca wewnętrzna V-BOX z frontem 170. Kliknij „3” przy wewnętrznych.
- Oba buildy: drzwi pozostają (to nie poprzednia usterka), znika półka i znika poprzednia działająca szuflada, żadne trzy nie powstają (brak frontów/dystansu w Formatkach). Pojawia się komunikat, że wybrane fronty się nie mieszczą. Stan zapisu: półki [215,null] → [null]; n=3. Trzy fronty nie zmieszczą się nawet bez półki, bo 3 × 170 mm > pełna zewnętrzna wysokość 500 mm.
- Oczekiwanie: nie niszczyć poprzedniego działającego układu, jeśli po planowanej zmianie nie da się wykonać zleconej opcji. Wykonać transakcyjnie na kopii, dopiero gdy powstanie miejsce dla wszystkich frontów. W wygranym przypadku nadal zdejmować tylko półki na drodze, zgodnie z DECYZJE.md. Test `testy/audyt-main-szuflady-nie-mieszcza.mjs` Dodatkowo pokryć klocek z palety i świeże włączenie trybu w zbyt niskim świetle.

## Przelot
105 wykonań suit (53 artefakt, 52 standalone), 2168 zaliczonych kontroli w przebiegu, 30 min 47,599 s aktywnych sprawdzeń od ostatniego nowego błędu. Suity uruchamiano sekwencyjnie; przerwy nie są wliczone.

**Regresja kontrolna okapu:** początkowe czerwone wyniki widoku od przodu odtworzone na niezmienionym `main`.
Inspekcja pokazała, że okap faktycznie pozostawał ukryty przez `display:none` na nadrzędnym `<g>`.
Chromium/Playwright uznał potomny SVG za widoczny mimo ukrytej grupy. Test sprawdza teraz także widoczność
warstw nadrzędnych; obie wersje zaliczyły po 32 kontrole. To korekta testu, nie dodatkowy błąd programu.

## MPA-005 (potwierdzony w regresji) — opóźniony autozapis wyciszał komunikat o kopii ręcznej

Odtworzono w artefakcie na bazowym `main` i na pierwszym kandydacie. Ślad DOM: nieudane pobranie
wyświetla instrukcję; kończący się autozapis zastępuje komunikat nagłówka i opróżnia region live, mimo otwartego okna kopii.
Instrukcja zależy teraz od stanu otwartego okna kopii, nie od późniejszych komunikatów tła.
Suita `audytgpt23-etykiety` wymusza opóźniony autozapis, nieudane pobranie, a po zwolnieniu autozapisu sprawdza region live,
widoczną instrukcję i poprawny JSON. Oba buildy zaliczyły próbę.
