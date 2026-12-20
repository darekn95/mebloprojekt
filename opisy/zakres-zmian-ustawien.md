# Zastosowanie zmiany ustawienia w szafce, ciągu lub pomieszczeniu

**Zaakceptowane do późniejszego wdrożenia przez Darka, 20.12.2026. Na razie opis, bez kodu.**

Darek: gdy zmienia uchwyt w jednej szafce, chce zdecydować, czy tę samą zmianę zrobić tylko tam, w całym ciągu albo we wszystkich ciągach danego pomieszczenia. Nie klonujemy szafki ani całej jej konfiguracji.

## Pierwsza wersja: uchwyty

1. Obok zmienianego ustawienia, po zatwierdzeniu wartości, pokaż wybór zakresu: **Tylko ta szafka** (domyślnie), **Cały ciąg**, **Całe pomieszczenie**. Proponowany interfejs to mały wybór przy polu lub nienachalna akcja po zmianie; bez modalnego pytania przy każdym kliknięciu i bez zapamiętywania szerokiego zakresu na następną edycję.
2. Przenosi się tylko zmianę w edytowanym polu: np. nowy typ uchwytu, nie jego położenie, długość ani całe wnętrze. Wymiary uchwytu zależne od konkretnego frontu przelicza się dla odbiorcy; nie kopiuje się długości listwy od frontu o innej szerokości.
3. **Cały ciąg** = szafki o identyfikatorze tego ciągu; niedostępne dla szafki bez ciągu. **Całe pomieszczenie** = zgodne szafki we wszystkich jego ciągach (włączenie wolnostojących do tej akcji pozostaje do ustalenia). Granica pomieszczenia po ID, nie po nazwie ani numerze ściany.
4. Sama zmiana typu nie włącza uchwytów na frontach ustawionych jako „bez uchwytu” ani na elementach nieobsługujących typu. Jeżeli typ jest niezgodny z danym frontem, pozostaw jego dotychczasowe ustawienia i pokaż, ile pominięto i dlaczego. Nie przeliczaj ani nie zmieniaj liczby szuflad/półek, frontów lub sprzętów.
5. Zastosowanie zbiorcze zapisuje jedną operację do cofnięcia. Po wyniku podać liczbę zmienionych i pominiętych; brak dodatkowego potwierdzenia po świadomym wybraniu zakresu.
6. Następne pola dopiero po osobnej decyzji. Nie zastępuj istniejących zakresów cokołu i płyt ani nie naruszaj ich lokalnych wyjątków. Gałki i listwy to osobna rozbudowa typów uchwytów; pierwszą wersję zakresu można przetestować na dostępnych ustawieniach uchwytu.

## Pozostałe pola: do rozważenia, nie w pierwszej wersji

- Dekor/kolor frontu, ewentualnie wykończenie (np. mat/połysk) tylko tam, gdzie aplikacja przechowuje je niezależnie od grubości i konstrukcji. Nie dublować już istniejącego stosowania płyt w pomieszczeniu ani nie mieszać samego koloru ze zmianą formatek.
- Uchwyt krawędziowy docinany: przenosi się wybrany typ (i tylko ten parametr, który był zmieniany). Długość cięcia przelicza każdy front. Nie kopiować pomiaru jednego frontu do pozostałych.
- Na razie odłożyć kierunek zawiasów, zawiasy/mocowania, prowadnice i wymiarowanie; zależą od konkretnej geometrii. Cokół ma już zakres ciągu.

## Próby odbioru
- Dwa ciągi w kuchni oraz drugi pokój z ciągiem o tej samej nazwie. Odpowiednio: tylko jedna szafka, jeden ciąg, dwa ciągi tej kuchni; drugi pokój nigdy bez zmiany zakresu.
- W każdym zakresie poprzednie wymiary, półki, urządzenia, pozycje uchwytów i niezwiązane pola pozostają identyczne.
- Uchwyt wyłączony i niezgodny front nie zmieniają się samoczynnie; wynik pokazuje pominięcia.
- Szafka bez ciągu nie oferuje zakresu ciągu; jeden Ctrl+Z przywraca wszystkie wartości z akcji zbiorczej.
- Po zapisie i ponownym wczytaniu oba buildy pokazują te same wartości i rysunki; nie zmieniają się inne pomieszczenia.
