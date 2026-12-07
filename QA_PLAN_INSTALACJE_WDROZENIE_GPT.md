# Instalacje na planie: poprawki i przekazanie

Zmiany do wzięcia z gałęzi `gpt/qa-plan-sufit-u` razem z wcześniejszą obsługą pasów sufitu. `main`, Pages i gałąź Claude’a bez zmian. Źródło: `szafki.jsx`, wygenerowany plik `standalone.html`. Audyt początkowy: [QA_PLAN_INSTALACJE_GPT.md](QA_PLAN_INSTALACJE_GPT.md).

- **INST-01:** każdy element można edytować z zachowaniem ID. Zapis planu lub zmiana ściany nie gubią otwartej edycji elementu.
- **INST-02/03:** ostrzeżenia na elewacji dotyczą nakładania się elementów oraz wejścia elementu w światło okna lub drzwi. Ostrzeżenie nie blokuje celowych nałożeń. Pasy sufitu mają niezależną walidację, jak wcześniej.
- **INST-04:** dla punktu płaskiego rozdzielamy zasłonięcie (także na wysokości blatu) od fizycznej kolizji elementu wystającego. Nie obiecujemy dostępu przez plecy, nie wykonujemy wycięć.
- **INST-05, wykryte w tej rundzie:** przy wpisaniu nowego elementu bez kliknięcia „Dodaj element” zapis planu mógł pominąć wpisane wartości. Zapis jest wstrzymany do dodania albo jawnego porzucenia formularza; starsze zapisane elementy są niezależne.
- **Elektryka:** gniazdko (G), wyłącznik (W), puszka (P). Położenie osi w pełnych mm od lewej albo prawej krawędzi i od gotowej podłogi; status istniejący/planowany, opis i edytowalny obrys oraz wysunięcie. Tekst „Indukcja” to opis punktu, nie automatyczne przypisanie do konkretnego urządzenia. Przesunięcie mebli nie przesuwa instalacji. Zapis/import projektu zachowują punkty; nie tworzymy formatek.
- Test: `testy/plan-instalacje.mjs`, oba lokalne buildy w Chromium (standalone z flagą dostępu). Test obejmuje również nieparzystą szerokość puszki 81 mm i poprawny odczyt osi wpisanej od prawej.

## Kolejność rozwoju

1. **PDF dla ekipy:** numer punktu, oś od dwóch odniesień, wysokość od gotowej podłogi, ściana, opis i status, z możliwością wyłączenia mebli. Osobno od PDF produkcyjnego i CSV Kornera. Na rysunku łatwo rozróżnić pomiar istniejącej puszki od propozycji nowej.
2. **Powiązanie z konkretnym AGD:** istniejąca puszka zostaje na ścianie. Po przesunięciu płyty pokaż, które powiązanie wymaga sprawdzenia; po usunięciu AGD nie kasuj punktu. Kolejny krok: rozróżnić strefę serwisową od pleców, szuflady i urządzenia. Program ostrzega o dostępności i geometrii, nie dobiera sposobu podłączenia.
3. **Jedna warstwa dla ekip:** zasilanie LED, odpływ, woda, wentylacja/okap, z filtrem i legendą. Docelowo obsłużyć wyspę i punkty podłogowe, których nie można opisać samą ścianą.
