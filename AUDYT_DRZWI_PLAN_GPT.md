# Audyt po PR #65 — start: drzwi i Plan
Baza: `d71fed31f45588c34799068ce27e44a757d007e1`. Cel: do 100 różnych odtworzonych przypadków, nie liczba wykonanych kontroli. Bez zmian na main.
**Pierwsza paczka:** 7 potwierdzonych w obu wersjach webowych. Poprawki są sprawdzone celowanymi regresjami; szersza weryfikacja trwa zgodnie z KONTROLA.md. Ten zapis nie jest gotowym kodem do scalenia.

| ID | Reprodukcja | Stan |
|---|---|---|
| DR65-01 | Utwórz otwór 90 mm, wybierz zawiasy, szerokość skrzydła zostaw pustą. Przed poprawką formularz przyjmuje skrzydło 90 mm pomimo progu 100 mm wymaganego przez odczyt. | Regresja celowana: blokada z podpowiedzią powiększenia otworu lub pozostawienia go bez skrzydła. |
| DR65-02 | Dwa otwory na jednej ścianie (680 mm, szczelina między nimi 30 mm), obie opaski włączone, stary tryb zasięgu 60 mm. Plan nie ostrzega o nakładaniu obrysów. | Regresja celowana: ostrzeżenie o nakładaniu się obrysów; brak tego ostrzeżenia po wyłączeniu jednej opaski. |

| DR65-03 | Zapisz drzwi „70”, ponownie otwórz i zmień na „80”. Zostają stare szerokości 745/780/850; ręczne i domyślne pola są po wczytaniu traktowane jednakowo. | Zapis pochodzenia każdego pola. Nowe domyślne 845/880/950; osobno sprawdzone zachowanie ręcznych 834 mm po zmianie rozmiaru. |
| DR65-04 | Otwór przy narożniku albo tuż pod sufitem: opaska 60 mm nie mieści się na licu, ale Plan po cichu skraca jej widoczny zakres. | Ostrzeżenie ze stroną i brakującym wymiarem; dokładny styk i brak opasek nie zgłaszają błędu. |
| DR65-05 | Wybierz rodzaj „Gniazdko” i bez zatwierdzenia zapisz Plan. Szkic znika bez ostrzeżenia, mimo że rozpoczęto dodawanie. | Wybór rodzaju uruchamia szkic, który trzeba dodać albo odrzucić. |
| DR65-06 | Otwórz edycję punktu na 2200 mm, wpisz 2500 i kliknij Anuluj. Zapisany punkt jest nadal na 2200, ale odrzucone 2500 przechodzi do nowego elementu. | Anulowanie zeruje formularz dodawania; zapisany punkt zostaje bez zmian. |
| DR65-07 | Wpisz wysokość ściany 2435 mm i kliknij „Zapisz plan” zamiast „Ustaw wysokość”. Zapis zachowuje 2600 mm bez ostrzeżenia. | Zatwierdzenie albo anulowanie przed zapisem i zmianą ściany; test zachowania i zapisania wyniku. |

**Weryfikacja obejmująca każdy przypadek:** odtworzone przed zmianą i zaliczone próby po poprawce na obu buildach. Szersza seria Planu dla migawki z DR65-01…06: po 45 pakietów i 515 kontroli bez błędów; DR65-07 osobno: próba docelowa, zależności prostokąta i synchronizacja z rysunkiem. To nie jest jeszcze pełna weryfikacja wydania.

**Następny priorytet użytkownika:** klocki w Makiecie szczegółowej. Najpierw porównanie zielonych 1–4 z przeciąganiem i kliknięciem; sprawdzamy również miejsce upuszczenia, podział kolumn i to, czy pozostałe wyposażenie zostaje. Przypadku poprawianego w #55 nie liczymy ponownie, chyba że jest odtwarzalna regresja lub inny przypadek.

[Propozycje ulepszeń są osobno](PROPOZYCJE_ULEPSZEN_GPT.md) i nie zwiększają licznika błędów.

## Meldunek 20/100

Poniżej kolejne 13 odrębnych odtworzeń w artefakcie i standalone. Znany przypadek z #55 (słupek 800×2000 bez podziału, przeciąganie 1 i 3) przechodzi i **nie jest liczony ponownie**. Poprawki do nowych pozycji przygotowuję w kopii roboczej; nie jest to gotowy kod do scalenia.

| ID | Odtworzone zachowanie | Propozycja / weryfikacja |
|---|---|---|
| MK65-01 | Podzielona lewa kolumna, wybrany górny odcinek. Klocek „1 szuflada” przez „Do zaznaczonej szafki” zmienia prawą kolumnę. Zielona 1 celuje prawidłowo. | Zapis tego samego odcinka dla zielonej opcji, kliknięcia i przeciągnięcia; próby celowane po poprawce zielone w obu buildach. |
| MK65-02 | Upuść klocek w pustej części rysunku. Zamiast anulować gest, program zmienia aktywną szafkę. | Po upuszczeniu bez celu bez zmian w projekcie; regresja obiema wersjami. |
| MK65-03 | Paleta pokazuje zieloną ramkę i napis „upuść” nad słupkiem w całości zajętym przez lodówkę. Klocek faktycznie nie pasuje. | Faktyczna dostępność kolumny/odcinka do szuflad; zielony nadal na zgodnym słupku. Próby po poprawce w obu wersjach. |
| MK65-04 | Wybierz klocek w „Szufladach”, przejdź do „Półek”, kliknij szafkę. Stary klocek nadal aktywny: zamiast zaznaczyć szafkę, dodaje szufladę. | Zmiana kontekstu unieważnia wybrany klocek. Test karty i Escape po poprawce zielony w obu wersjach. |
| MK65-05 | Cztery szuflady dla poziomu 920 mm: 880 mm szuflad + 18 mm przegroda + 60 mm reszty przekracza 920 mm. Program zmniejsza inny poziom, nie ostrzega. | Nie zmieniaj projektu, gdy się nie mieści; podaj wymagany wymiar. Kontrola pozytywna: 1100 mm i cztery szuflady. |
| MK65-06 | Po ręcznym ustawieniu frontu na 180 mm ponowne wybranie tej samej liczby „2” kasuje wymiar. | Taka sama liczba nie jest poleceniem resetowania; rzeczywista zmiana liczby nadal działa. Próby obu ścieżek. |
| MK65-07 | Upuszczenie klocka „Półka” na istniejącą płytę dodaje półkę i zeruje wcześniejszy ręczny rozstaw 150/205 mm. | Wybór poprawnego światła lub komunikat; stare półki nie zmieniają położenia. Próby po poprawce w obu buildach. |
| DR65-08 | Zmierzona opaska 75 i obrys 970 mm znikają po wyłączeniu, zapisie, otwarciu i ponownym włączeniu. | Pamiętaj nieaktywne wymiary oddzielnie od kontrolowanej opaski. Próby po poprawce w obu buildach. |
| DR65-09 | Otwór okienny obok drzwi nachodzi na opaskę, choć same otwory się nie przecinają. Brak ostrzeżenia. | Oddzielna kontrola okna i opaski tylko na wspólnej wysokości. Próby po poprawce w obu buildach. |
| DR65-10 | Drzwi otwierane do pokoju uderzają w skośną ściankę działową poza światłem otworu. Brak ostrzeżenia. | Sprawdź obrys ścianki i wysokość na drodze skrzydła. Oba buildy po poprawce pokazują kontakt około 51°. |
| DR65-11 | Sąsiedni wolnostojący słupek rozminął się z korpusem, ale wchodzi w wystający blat. Plan nie ostrzega. | Sprawdź bryłę blatu względem mebla innego ciągu. W kontroli negatywnej odsunięcie słupka ma wyciszyć ostrzeżenie. |
| DR65-12 | Główny rysunek pokazuje blat wolnostojący z nawisem 20 mm. Plan pokazuje tylko szafkę. | Wspólne wymiary bryły blatu dla rzutu, elewacji i 3D; kontrola szerokości 620 mm, grubości 38 mm, górnej krawędzi 758 mm w próbce. |
| DR65-13 | Dwa ciągi tej samej ściany zmienione w rysunku z 4000 na 3800 i 4300 mm. Plan pokazuje tylko 3800 mm i pomija drugą wartość. | Pokaż obie wartości i poczekaj na wybór wymiaru ściany, zamiast używać kolejności ciągów. |

**Odbiór:** [testy i audyty końcowe](ODBIOR_AUDYTU_GPT.md); lokalne wyniki kierunkowe nie oznaczają pełnej serii wydania. Main i strona bez zmian.

## Druga partia: 40/100 potwierdzonych

Poniższe 20 przypadków dochodzi do poprzednich 20, bez liczenia pomysłów ulepszeń. Powtórzenie scenariusza w obu buildach nie zwiększa licznika.

| ID | Odtworzenie i kierunek poprawki |
|---|---|
| DR65-14 | Szafka 720 z nogami 100 i własnym blatem 38: rysunek główny błędnie mówi 858 zamiast 820. Nie doliczać blatu zawartego w wysokości. |
| DR65-15 | Blat do 650 w pomieszczeniu o głębokości 625 przechodzi przez ścianę bez zgłoszenia. Sprawdzać nawis niezależnie od korpusu. |
| DR65-16 | Prowadnica ukośna z poprzedniej ściany blokuje następny odcinek. Rozdzielić przyciąganie od wyboru kierunku. |
| DR65-17 | Czwarta ściana zamknięta wymiarami traci nazwę, 2435 i podpięty ciąg. Zachować dane istniejącej ściany. |
| DR65-18 | Tuż po imporcie istniejących ścian edytor podpowiada 0° zamiast 90°. Przeliczać względem ostatniego zaimportowanego odcinka. |
| DR65-19 | Szafka w osi drzwi daje ten sam błąd nawet 933 mm od ściany. Rozróżnić próg, dojście i wolną przestrzeń. |
| DR65-20 | Ścianka blokuje dojście do przejścia lub drzwi otwieranych na zewnątrz, a program milczy. Sprawdzić pas dojścia niezależnie od skrzydła. |
| DR65-21 | Stała ścianka nachodzi na opaskę poza samym otworem. Kontrola rzeczywistej bryły, z warunkiem włączonych opasek. |
| DR65-22 | Obniżenie 1900 mm nad drzwiami 2050 nie ostrzega, bo ściana ma wysokość 2600. Użyć lokalnego profilu sufitu. |
| MK65-08 | Klocek szuflad dodany między dno a półkę zmienia położenie pozostałych półek. W Makiecie szczegółowej podświetlić i zmienić tylko wskazane światło; blokada zamiast zgadywania. |
| MK65-09 | Klocek zmniejsza stałą blendę, choć nie ma wolnej wnęki. Wykluczyć zajętą strefę, nie przesuwać elementów wyżej. |
| MK65-10 | Po wybraniu klocka zielone cele z elewacji zostają po przejściu do 3D, 45° lub widoku bocznego. Anulować narzędzie po zmianie rzutu. |
| PDF65-01 | Pierwsza strona fizycznego A4 ucina koniec nieprzerwanego kodu z notatki montażowej. Zawijać tekst bez rozpychania nagłówka. |
| PDF65-02 | Wąskie szafki, np. 350×2400 i 400×1100, wypychają rzuty na kolejną stronę. Dopasować wysokość z zachowaniem proporcji i czytelności. |
| PDF65-03 | Nagłówek liczy 3 szafki tam, gdzie są 2 szafki i lodówka bez korpusu. Osobne liczniki; formatki sprzętu bez zmiany. |
| ROZ65-01 | Na katalogowy HDF 2850×2070 mieści się tył 578×2798, ale zbiorczy Rozkrój i Wycena używają 2800×2100 i odrzucają element. Zachować materiał przy agregowaniu. |
| ROZ65-02 | Gdy starszy zapis ma rozmiar arkusza tylko w materiale szafki, Rozkrój i PDF go ignorują. Używać zapisanego arkusza, zachowując okrawanie i grupy rozmiarów. |
| WYC65-01 | Nieprawidłowa cena maskownicy EVO z importu (−125 lub tekst) ukrywa „Bez ceny”. Nie mylić odrzuconej kwoty z celowym zerem. |
| AGD65-01 | Wyłączenie wyposażenia zostawia daszek i komin na elewacji oraz w 3D. Cała pozycja okapu podporządkowana przełącznikowi. |
| AGD65-02 | Pozycja okapu 250 mm poniżej szafek z boku jest całkiem ucięta; przy ustawieniu wysoko rzut z przodu i z boku ucina górę. Kadr uwzględnia rzeczywisty zasięg po obu stronach. |

**Pakiet roboczy:** [patch kodu i testów](audyt/audyt-40-roboczy.patch), na bazę `d71fed31f45588c34799068ce27e44a757d007e1`. Zastosowanie najpierw sprawdzić przez `git apply --check audyt/audyt-40-roboczy.patch` w kopii tej bazy. To nie jest wydanie ani polecenie scalenia. Niektóre suity obszarowe przeszły na wcześniejszych migawkach, nie przenosić ich wyniku na obecny kod. Pełny odbiór obu wersji, losowe edycje, niezależne wiercenia/formatki i prywatny projekt użytkownika nadal przed nami.
