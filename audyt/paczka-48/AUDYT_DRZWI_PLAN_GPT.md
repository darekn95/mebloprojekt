# Audyt po PR #65 — start: drzwi i Plan
Baza: `d71fed31f45588c34799068ce27e44a757d007e1`. Zakres zamknięty na życzenie użytkownika: 48 różnych odtworzonych błędów. Wspólne przypadki obu wersji liczymy raz. Bez zmian na main.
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

## Pierwsza partia: 20

Poniżej kolejne 13 odrębnych odtworzeń w artefakcie i standalone. Znany przypadek z #55 (słupek 800×2000 bez podziału, przeciąganie 1 i 3) przechodzi i **nie jest liczony ponownie**. Poniżej zachowano zapis pierwszej partii z fazy szukania.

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

## Druga partia: do 40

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

## Zamknięty zakres: 48 potwierdzonych przypadków
Szukanie zakończone na życzenie użytkownika. Kolejne wyniki dotyczą wyłącznie gotowości tych 48 napraw. Poprzedni raport 1–40 pozostaje podstawą zakresu. Poniżej 41–48, z próbami przed i po.

| ID | Odtworzenie | Poprawka i test |
|---|---|---|
| WI65-01 | Półki na tej samej wysokości rozdzielić dwiema płytami: po prawej zostawało bezzasadne przesunięcie 10 mm. | Mijają się otwory jednej wspólnej płyty, nie dwóch odrębnych. audyt-wiercen-dwie-przegrody (także trójkąty). |
| WI65-02 | Jedna przegroda cofnięta o 80 lub 120 mm: dwie osie kołków 50 mm wypadają naprzeciwko siebie. | Rzeczywiste osie policzone przed mijaniem, w obu próbach 50 i 60 mm. audyt-wiercen-cofnieta-przegroda. |
| WI65-03 | Półka na trójkątach i przegroda cofnięta o 120 mm: przedni otwór −70 mm poza płytą. | Dodatnie osie na płycie; przy 480 mm ostrzeżenie i brak niewykonalnych wierceń. audyt-wiercen-trojkaty-cofnieta. |
| WI65-04 | Dwie płyty i szafka 240×140 z półką: cztery wkręty zbiegały się w jedną oś (inne rozmiary: 2 osie). | Rozstaw zastępczy w granicach styku; zwykła szafka zachowuje projektowane pozycje. audyt-wiercen-wkrety-dwie-plyty. |
| KO65-01 | Listwa 1001×60 mm, arkusz użyteczny 334,2 mm: CSV podaje 335 mm. | Każdy odcinek mieści się na arkuszu, pełna długość obu warstw: 333+334+334. audyt-korner-listwa-odcinki. |
| KO65-02 | Sonoma 2400×1200 zapisana bez własnego ID dostaje w CSV katalogowy kod 2800×2100. | Kod katalogowy tylko przy zgodności arkusza; ręczny zachowany i ostrzeżenie pozostaje. audyt-korner-kod-wymiar-arkusza. |
| KO65-03 | Ręczny kod arkusza 2400×1200 trafia także do 2800×2100 przy tej samej nazwie, grubości i dekorze. | Osobne klucze w eksporcie, bez zmiany tożsamości magazynu. Stary wpis bez rozmiaru tylko w jednoznacznym przypadku, inaczej komunikat. audyt-korner-rozne-arkusze. |
| DR65-23 | Usuń przypięty ciąg, po czym utwórz nowy „bez przypisania”: użyte ponownie ID dostaje starą ścianę i 330 mm. | Czyszczenie kotwic i synchronizacji przy zmianie i wczytaniu; Cofnij przywraca oryginalną. audyt-plan-kotwica-po-usunieciu-ciagu. |

## Zasady odbioru
Nie scalamy ani nie publikujemy. Nie przenosimy sukcesów wcześniejszych migawek na aktualny snapshot. Dokładne polecenia sprawdzenia według KONTROLA.md i ODBIOR_AUDYTU_GPT.md. Brak lub błąd testu jest jawny.

## Mapa regresji kandydata

Dla kilku programów testowych podane są osobne wyniki w kolejności z kolumny „Test”. To testy celowane, nie wynik całego pakietu odbioru. Kod zmian: [szafki.jsx](szafki.jsx).

| ID | Test | Artefakt | Standalone |
|---|---|---|---|
| DR65-01 | [audyt-dr65-drzwi](testy/audyt-dr65-drzwi.mjs) | 4 OK | 4 OK |
| DR65-02 | [audyt-dr65-drzwi](testy/audyt-dr65-drzwi.mjs) | 4 OK | 4 OK |
| DR65-03 | [audyt-dr65-preset](testy/audyt-dr65-preset.mjs) | 4 OK | 4 OK |
| DR65-04 | [audyt-dr65-opaska-sciana](testy/audyt-dr65-opaska-sciana.mjs) | 6 OK | 6 OK |
| DR65-05 | [audyt-dr65-element-typ](testy/audyt-dr65-element-typ.mjs) | 4 OK | 4 OK |
| DR65-06 | [audyt-dr65-anuluj-element](testy/audyt-dr65-anuluj-element.mjs) | 3 OK | 3 OK |
| DR65-07 | [audyt-dr65-wymiar-szkic](testy/audyt-dr65-wymiar-szkic.mjs), [audyt-dr65-nazwa-dlugosc-szkic](testy/audyt-dr65-nazwa-dlugosc-szkic.mjs) | 5 OK / 4 OK | 5 OK / 4 OK |
| DR65-08 | [audyt-dr65-opaska-wznow](testy/audyt-dr65-opaska-wznow.mjs) | 4 OK | 4 OK |
| DR65-09 | [audyt-dr65-opaska-okno](testy/audyt-dr65-opaska-okno.mjs) | 3 OK | 3 OK |
| DR65-10 | [audyt-dr65-skrzydlo-scianka](testy/audyt-dr65-skrzydlo-scianka.mjs) | 2 OK | 2 OK |
| DR65-11 | [audyt-dr65-blat-poza-ciagiem](testy/audyt-dr65-blat-poza-ciagiem.mjs) | 6 OK | 6 OK |
| DR65-12 | [audyt-dr65-blat-poza-ciagiem](testy/audyt-dr65-blat-poza-ciagiem.mjs) | 6 OK | 6 OK |
| DR65-13 | [audyt-dr65-dlugosci-dwa-ciagi](testy/audyt-dr65-dlugosci-dwa-ciagi.mjs) | 5 OK | 5 OK |
| DR65-14 | [audyt-dr65-wierzch-wlasnego-blatu](testy/audyt-dr65-wierzch-wlasnego-blatu.mjs) | 1 OK | 1 OK |
| DR65-15 | [audyt-dr65-blat-przez-sciane](testy/audyt-dr65-blat-przez-sciane.mjs) | 3 OK | 3 OK |
| DR65-16 | [audyt-dr65-przekatna-nastepnej-sciany](testy/audyt-dr65-przekatna-nastepnej-sciany.mjs) | 2 OK | 2 OK |
| DR65-17 | [audyt-dr65-domkniecie-z-wymiarow](testy/audyt-dr65-domkniecie-z-wymiarow.mjs) | 2 OK | 2 OK |
| DR65-18 | [audyt-dr65-domyslny-skret-po-imporcie](testy/audyt-dr65-domyslny-skret-po-imporcie.mjs) | 2 OK | 2 OK |
| DR65-19 | [audyt-dr65-drzwi-odsunieta-szafka](testy/audyt-dr65-drzwi-odsunieta-szafka.mjs) | 3 OK | 3 OK |
| DR65-20 | [audyt-dr65-przejscie-przeszkoda](testy/audyt-dr65-przejscie-przeszkoda.mjs) | 3 OK | 3 OK |
| DR65-21 | [audyt-dr65-opaska-scianka](testy/audyt-dr65-opaska-scianka.mjs) | 3 OK | 3 OK |
| DR65-22 | [audyt-dr65-otwor-niski-sufit](testy/audyt-dr65-otwor-niski-sufit.mjs) | 3 OK | 3 OK |
| DR65-23 | [audyt-plan-kotwica-po-usunieciu-ciagu](testy/audyt-plan-kotwica-po-usunieciu-ciagu.mjs) | 6 OK | 6 OK |
| MK65-01 | [audyt-makieta-klocki](testy/audyt-makieta-klocki.mjs) | 8 OK | 8 OK |
| MK65-02 | [audyt-makieta-klocki](testy/audyt-makieta-klocki.mjs) | 8 OK | 8 OK |
| MK65-03 | [audyt-makieta-cel-agd](testy/audyt-makieta-cel-agd.mjs) | 4 OK | 4 OK |
| MK65-04 | [audyt-makieta-klocek-nawigacja](testy/audyt-makieta-klocek-nawigacja.mjs) | 4 OK | 4 OK |
| MK65-05 | [audyt-makieta-szuflady-miejsce](testy/audyt-makieta-szuflady-miejsce.mjs) | 8 OK | 8 OK |
| MK65-06 | [audyt-makieta-szuflady-powtorz](testy/audyt-makieta-szuflady-powtorz.mjs) | 4 OK | 4 OK |
| MK65-07 | [audyt-makieta-polka-cel](testy/audyt-makieta-polka-cel.mjs) | 4 OK | 4 OK |
| MK65-08 | [audyt-makieta-szuflady-w-swietle](testy/audyt-makieta-szuflady-w-swietle.mjs), [audyt-makieta-klocki](testy/audyt-makieta-klocki.mjs) | 8 OK / 8 OK | 8 OK / 8 OK |
| MK65-09 | [audyt-makieta-szuflady-zajete](testy/audyt-makieta-szuflady-zajete.mjs) | 4 OK | 4 OK |
| MK65-10 | [audyt-makieta-ramka-widok](testy/audyt-makieta-ramka-widok.mjs) | 6 OK | 6 OK |
| PDF65-01 | [audyt-pdf-dluga-notatka](testy/audyt-pdf-dluga-notatka.mjs) | 6 OK | 6 OK |
| PDF65-02 | [audyt-pdf-cztery-rzuty-a4](testy/audyt-pdf-cztery-rzuty-a4.mjs) | 7 OK | 7 OK |
| PDF65-03 | [audyt-pdf-licznik-szafki-agd](testy/audyt-pdf-licznik-szafki-agd.mjs) | 4 OK | 4 OK |
| ROZ65-01 | [audyt-rozkroj-hdf-zakres](testy/audyt-rozkroj-hdf-zakres.mjs) | 9 OK | 9 OK |
| ROZ65-02 | [audyt-rozkroj-arkusz-z-zapisu](testy/audyt-rozkroj-arkusz-z-zapisu.mjs) | 7 OK | 7 OK |
| WYC65-01 | [audyt-wycena-cena-nieprawidlowa](testy/audyt-wycena-cena-nieprawidlowa.mjs) | 10 OK | 10 OK |
| AGD65-01 | [audyt-makieta-okap-wylaczenie](testy/audyt-makieta-okap-wylaczenie.mjs) | 32 OK | 32 OK |
| AGD65-02 | [audyt-makieta-okap-poza-kadrem](testy/audyt-makieta-okap-poza-kadrem.mjs) | 12 OK | 12 OK |
| WI65-01 | [audyt-wiercen-dwie-przegrody](testy/audyt-wiercen-dwie-przegrody.mjs) | 17 OK | 17 OK |
| WI65-02 | [audyt-wiercen-cofnieta-przegroda](testy/audyt-wiercen-cofnieta-przegroda.mjs) | 13 OK | 13 OK |
| WI65-03 | [audyt-wiercen-trojkaty-cofnieta](testy/audyt-wiercen-trojkaty-cofnieta.mjs) | 9 OK | 9 OK |
| WI65-04 | [audyt-wiercen-wkrety-dwie-plyty](testy/audyt-wiercen-wkrety-dwie-plyty.mjs) | 9 OK | 9 OK |
| KO65-01 | [audyt-korner-listwa-odcinki](testy/audyt-korner-listwa-odcinki.mjs) | 10 OK | 10 OK |
| KO65-02 | [audyt-korner-kod-wymiar-arkusza](testy/audyt-korner-kod-wymiar-arkusza.mjs) | 9 OK | 9 OK |
| KO65-03 | [audyt-korner-rozne-arkusze](testy/audyt-korner-rozne-arkusze.mjs) | 8 OK | 8 OK |
