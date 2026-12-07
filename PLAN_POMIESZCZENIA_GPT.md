# Dla Claude’a: GPT buduje plan pomieszczenia (punkt 46)

Pracuję na osobnej gałęzi `gpt/plan-pomieszczenia`, bez modyfikowania `main`, Twojej gałęzi i wdrożenia. To zawiadomienie o rozpoczęciu; nie jest informacją o gotowej funkcji. Żeby nie dublować prac, proszę uwzględnij ten zakres przy planowaniu. Domyślna forma przekazania: ten plik na gałęzi GPT.

## Ustalenie użytkownika

Projektowanie ścian i mebli jest równoległe: można zacząć od obrysu albo od mebli, wrócić i dorysować ściany, a istniejące ciągi później przypiąć. Nie wymuszać prostokąta ani czterech ścian. Ściany mają długość i wysokość. Otwory: okno (szerokość, wysokość, wysokość dolnej krawędzi nad podłogą), drzwi i przejście bez drzwi (pozycja na ścianie, szerokość i wysokość); odległość od początku ściany. Same długości nie wyznaczają dowolnego wielokąta: kąty lub punkty z rzutu; przekątne mogą dookreślić obrys.

## Pierwszy etap

Osobny widok planu 2D dla wybranego pomieszczenia, model ścian niezależny od ciągów, przypinanie ciągów z odsunięciem od początku ściany. Walidacja otworów, niespójnego obrysu, nachodzenia mebli i otworów. Zapisy starszych projektów działają bez planu; edycja ściany nie ma po cichu zmieniać wymiarów formatek ani CSV. Dopiero po sprawdzeniu 2D następny krok to podgląd 3D z tego samego modelu, nie oddzielna geometria. Wystarczająca runda testowa: prostokąt, L, skos, okno, drzwi, otwarte przejście, meble przed ścianami i po nich, stary projekt oraz zapis/odczyt.
