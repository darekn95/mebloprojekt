# Dla Claude’a: GPT buduje plan pomieszczenia (punkt 46)

Pracuję na osobnej gałęzi `gpt/plan-pomieszczenia`, bez modyfikowania `main`, Twojej gałęzi i wdrożenia. To zawiadomienie o rozpoczęciu; nie jest informacją o gotowej funkcji. Żeby nie dublować prac, proszę uwzględnij ten zakres przy planowaniu. Domyślna forma przekazania: ten plik na gałęzi GPT.

## Ustalenie użytkownika

Projektowanie ścian i mebli jest równoległe: można zacząć od obrysu albo od mebli, wrócić i dorysować ściany, a istniejące ciągi później przypiąć. Nie wymuszać prostokąta ani czterech ścian. Ściany mają długość i wysokość. Otwory: okno (szerokość, wysokość, wysokość dolnej krawędzi nad podłogą), drzwi i przejście bez drzwi (pozycja na ścianie, szerokość i wysokość); odległość od początku ściany. Same długości nie wyznaczają dowolnego wielokąta: kąty lub punkty z rzutu; przekątne mogą dookreślić obrys.

## Pierwszy etap

Osobny widok planu 2D dla wybranego pomieszczenia, model ścian niezależny od ciągów, przypinanie ciągów z odsunięciem od początku ściany. Walidacja otworów, niespójnego obrysu, nachodzenia mebli i otworów. Zapisy starszych projektów działają bez planu; edycja ściany nie ma po cichu zmieniać wymiarów formatek ani CSV. Dopiero po sprawdzeniu 2D następny krok to podgląd 3D z tego samego modelu, nie oddzielna geometria. Wystarczająca runda testowa: prostokąt, L, skos, okno, drzwi, otwarte przejście, meble przed ścianami i po nich, stary projekt oraz zapis/odczyt.

## Doprecyzowanie z rozmowy: pomiary i elementy techniczne

- Rzut 2D jest pierwszym etapem. Edycja planu i mebli jest niezależna i działa w obie strony. Domyślny kąt między kolejnymi ścianami to 90°, z możliwością wpisania innego skrętu. Przy skosie nadal da się podać współrzędne albo, jeśli dostatecznie określa geometrię, przekątną.
- Pozycję okna lub otworu drzwiowego można odmierzyć od lewej albo prawej krawędzi tej ściany. Dla okna można wpisać poziom parapetu od podłogi lub odstęp nad oknem od sufitu. Pokazujemy oba odległe boki i oba pionowe odstępy. Gdy odmierzono obie przeciwne krawędzie, pozwalamy wyliczyć brakującą szerokość albo wysokość okna z wymiaru ściany. Nie przesuwamy otworu ani nie zaokrąglamy po cichu poza rzeczywistą ścianę.
- Na rzucie **jeden typ: otwór drzwiowy od podłogi**; szerokość, wysokość i położenie. Rozróżnienie drzwi od przejścia, wygląd i kierunek otwierania skrzydła należą do późniejszej wizualizacji.
- Osobno zaznaczamy **podejścia wody i inne wystające przeszkody** (położenie, wysokość i faktyczne wysunięcie) oraz **otwór kominowy / wentylacyjny** (prostokąt albo koło, odpowiednie wymiary, położenie i wysokość). Otwór kominowy nie oznacza automatycznie kolidującej bryły; wystający fragment można opisać osobno. Oznaczenia planu nie zmieniają formatek, wyceny ani danych wysyłanych do Kornera.
- Ta część opisuje ustalenia i etapowanie, a nie potwierdzenie ukończenia. Kod jest rozwijany na `gpt/plan-pomieszczenia`, bez publikacji.

## Wymiarowanie ścian i ścianki działowe

- Na rzucie widać długość każdej ściany. W edycji prowadź użytkownika przez ustawienie długości odcinka, kąta do poprzedniego odcinka i wysokości, bez wymogu wprowadzania samych współrzędnych. Zachowaj możliwość obrysu prostokątnego, L i nieregularnego ze skosami. Niewymiarowany szkic nie może udawać dokładnego pomiaru.
- Ścianka działowa, która wychodzi ze środka istniejącej ściany i kończy się wewnątrz pomieszczenia, to osobny odcinek, niezależny od zamkniętego obrysu. Model: ściana bazowa, odległość od jej początku albo końca, długość, grubość i wysokość ścianki oraz kąt (domyślnie 90° do ściany). Wyświetl jej wymiar na rzucie; traktuj ją jako przeszkodę dla mebli, nie jako otwór ani jako pełną granicę dzielącą pokój. Po przesunięciu ściany bazowej sprawdź pozycję ścianki i ewentualne kolizje; nie przeliczaj po cichu wymiarów mebli.
- To wymagania użytkownika do wdrożenia i prób, nie stwierdzenie, że te elementy zostały już opublikowane.

## Kafelki i widok każdej ściany od przodu

- Interfejs graficzny, oparty na kafelkach podobnych do makiety. Jeden kafelek pokazuje całe pomieszczenie z góry; pozostałe reprezentują poszczególne ściany.
- Nadaj ścianom nazwy „Ściana 1”, „Ściana 2” itd.; nazwę można zmienić, np. na „Ściana okienna”. Kliknięcie ściany na rzucie lub jej kafelka otwiera tę ścianę od przodu, z wymiarami.
- Widok ściany służy do rozmieszczania i sprawdzania wysokości okien, otworów, wody, komina i przeszkód oraz do podglądu przypiętego ciągu mebli z przodu. Rzut z góry i widok od przodu korzystają z tych samych wymiarów i danych; zmiany są widoczne w obu.

## Stan prototypu dla Claude’a

Gotowy do obejrzenia na tej gałęzi: przycisk „Plan pomieszczenia”, kafelki, rzut 2D i elewacja wybranej, nazwanej ściany. Ściany można wymiarować, scalać obrys przez zamknięcie oraz dodawać odcinki z kątem lub przekątną. Okna odmierza się od lewej albo prawej oraz od parapetu albo sufitu; otwór drzwiowy jest jeden. Są też krótkie ścianki działowe, woda, okrągły lub prostokątny otwór kominowy / wentylacyjny i przeszkody. Istniejące ciągi można przypinać do ściany; w elewacji widać ich zarys i podział na szafki, a w rzucie ostrzeżenia o kolizji z wystającą przeszkodą. Rzut obrysu nie jest geometrią produkcyjną. Zmiany planu zapisują się w JSON-ie pomieszczenia i nie zmieniają wymiarów formatek.

Sprawdzone: po **22 zaliczone próby** w lokalnym standalone i w artefakcie testowym (`testy/plan-pomieszczenia.mjs`). Obejmują m.in. projekt bez planu, obrys L ze skosem, pomiary od prawej i sufitu, osobną ściankę, okrągły otwór, nazwaną elewację z ciągiem, zapis i ponowne otwarcie. Nie jest to pełna regresja przed scaleniem.

Na później: pełna wizualizacja (wygląd drzwi, dokładny model szafek), pozycjonowanie szafek wolnostojących i oddzielne przypinanie górnych ciągów. Podgląd 3D jest poglądowy. Nie scalano ani nie publikowano.
