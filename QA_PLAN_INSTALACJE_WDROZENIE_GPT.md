# Instalacje na planie: poprawki i przekazanie

Zmiany do wzięcia z gałęzi `gpt/qa-plan-sufit-u` razem z wcześniejszą obsługą pasów sufitu. `main`, Pages i gałąź Claude’a bez zmian. Źródło: `szafki.jsx`, wygenerowany plik `standalone.html`. Audyt początkowy: [QA_PLAN_INSTALACJE_GPT.md](QA_PLAN_INSTALACJE_GPT.md).

- **INST-01:** każdy element można edytować z zachowaniem ID. Zapis planu lub zmiana ściany nie gubią otwartej edycji elementu.
- **INST-02/03:** ostrzeżenia na elewacji dotyczą nakładania się elementów oraz wejścia elementu w światło okna lub drzwi. Ostrzeżenie nie blokuje celowych nałożeń. Pasy sufitu mają niezależną walidację, jak wcześniej.
- **INST-04:** dla punktu płaskiego rozdzielamy zasłonięcie (także na wysokości blatu) od fizycznej kolizji elementu wystającego. Nie obiecujemy dostępu przez plecy, nie wykonujemy wycięć.
- **INST-05, wykryte w tej rundzie:** przy wpisaniu nowego elementu bez kliknięcia „Dodaj element” zapis planu mógł pominąć wpisane wartości. Zapis jest wstrzymany do dodania albo jawnego porzucenia formularza; starsze zapisane elementy są niezależne.
- **Elektryka:** gniazdko (G), wyłącznik (W), puszka (P). Położenie osi w pełnych mm od lewej albo prawej krawędzi i od gotowej podłogi; status istniejący/planowany, opis i edytowalny obrys oraz wysunięcie. Tekst „Indukcja” to opis punktu, nie automatyczne przypisanie do konkretnego urządzenia. Przesunięcie mebli nie przesuwa instalacji. Zapis/import projektu zachowują punkty; nie tworzymy formatek.
- Test: `testy/plan-instalacje.mjs`, oba lokalne buildy w Chromium (standalone z flagą dostępu). Test obejmuje również nieparzystą szerokość puszki 81 mm i poprawny odczyt osi wpisanej od prawej.

## Zakres ustalony z użytkownikiem

Nie projektujemy instalacji i nie robimy osobnego rysunku ani PDF dla ekipy. Użytkownik nanosi istniejące punkty elektryczne, wodne i wentylacyjne jako odniesienie dla zabudowy. Program projektuje meble i wskazuje konflikty z naniesionymi elementami. Nie zmieniamy formatek ani CSV Kornera i nie przesuwamy instalacji automatycznie. Wcześniejsza propozycja PDF w audycie nie obowiązuje.

## Wysunięcie gniazdka

Nowe gniazdko wymaga jawnego pomiaru wysunięcia. Wpisz 0 tylko dla elementu niewystającego. Jeśli ma pozostać podłączona wtyczka, można wpisać całkowite wysunięcie od ściany wraz z nią. Warunek uwzględnia szerokość, wysokość, położenie i głębokość. Nawet 1 mm faktycznego wejścia w obrys zabudowy jest wykrywany; sam styk krawędzi nie jest kolizją. To sprawdzenie obrysu zabudowy, nie obietnica prześwitu przy konkretnych plecach, szufladzie czy okuciu.

Fizyczne nałożenie ma czerwony komunikat, a zasłonięcie lub ryzyko problemu z dostępem pozostaje oddzielną uwagą. Na tym etapie czerwony komunikat nie blokuje zapisu roboczego i nie generuje wycięć. Testy: wymiar niewpisany, 1 mm nakładania, styk bez nakładania, płaski punkt za szafką i przesunięcie mebli bez przesunięcia punktu.


### Kontrola luzu lodówki wolnostojącej

Czerwony komunikat dla punktu elektrycznego liczymy względem wymodelowanej bryły lodówki bez bocznych i tylnych luzów. W obrębie zarezerwowanego miejsca ostrzeżenie o dostępie i wymaganym luzie zostaje. Pozostałe kontrole pozycji, rysowanie obrysu i dane produkcyjne bez zmian.

`testy/plan-gniazdko-lodowka.mjs`: syntetyczna lodówka o szerokości 600 mm w pozycji 700 mm, 50 mm ustawionego luzu z tyłu plus 3 mm wynikające z odsunięcia pozycji w modelu. Dla 20 mm wysunięcia jest uwaga, 53 mm to sam styk, 54 mm daje kolizję. Punkt w bocznym luzie ma uwagę, punkt poza pozycją nie ma uwagi, a przesunięcie ciągu nie rusza zapisanego punktu. Przykład nie określa wymaganej wentylacji rzeczywistego modelu.
