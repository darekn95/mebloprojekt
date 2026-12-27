# Warianty pomieszczenia

Przy nazwie pomieszczenia jest akcja **Utwórz wariant**, dostępna też na liście pomieszczeń w Makiecie. Pierwsze użycie daje „Kuchnia · Wariant 1” i niezależną kopię „Kuchnia · Wariant 2”, w której otwiera się rysunek. Obie nazwy można edytować. Kopiowane są ściany, otwory, instalacje, notatki planu, ciągi, szafki i ich rozmieszczenie. Ciągi zachowują powiązania w ramach kopii, a szafki dostają własne numery. Ceny, katalog i magazyn płyt pozostają wspólne; zamówienie nie jest kopiowane.

Jeśli nazwy z początkowymi numerami wariantów są zajęte, program wybiera pierwsze wolne numery dla obu pomieszczeń. Np. gdy istnieją już „Kuchnia · Wariant 1” i „Kuchnia · Wariant 2”, z osobnej „Kuchni” powstaną warianty 3 i 4. Inne pomieszczenia zachowują swoje nazwy (B27).

Rysunek i zakres **Pomieszczenie** pokazują otwarty układ. Przy zakresie **Projekt** pole „Do wyceny” wybiera po jednym wariancie każdej kuchni; pozostałe pomieszczenia liczą się normalnie. Wybór jest wspólny dla wyceny, rozkroju i formatek, zbiorczych wydruków i zamówień. Otworzenie innego wariantu do edycji nie zmienia tego wyboru. Po skasowaniu wybranego wariantu do wyceny stosuje się pierwszy pozostały.

**Porównaj w 3D (gałąź pakietu, bez publikacji).** Pokaż dwa warianty obok siebie, z tym samym punktem i kierunkiem patrzenia. Domyślnie od środka pomieszczenia; obrót i zmiana widoku są wspólne. Bez zapisywania nazwanych kadrów i bez mieszania wariantów w wycenie.

Implementacja robocza do odbioru: w Planie wariantu kliknij „Porównaj w 3D” i wybierz inny układ tej samej grupy. Oba muszą mieć poprawny, zamknięty obrys. Kamera ma jedną wspólną pozycję, kierunek, pochylenie i wysokość; gdy nie ma wspólnego punktu startowego, program wyjaśnia, dlaczego nie wyświetla porównania. Rzut pokazuje także obrys drugiego wariantu. Wybór do porównania nie zmienia wyboru „Do wyceny”, danych pokoju ani zamówienia. Rzut pokazuje też meble drugiego wariantu (przerywany obrys). Start kamery: najbliższy środka punkt wspólny obu obrysów, z odstępem 300 mm od ścian. Na telefonie widoki są jeden pod drugim. Próby: `testy/plan-porownanie-3d.mjs`, `testy/plan-porownanie-3d-usterki.mjs`.

Porównanie korzysta z perspektywy Planu, wymaga domkniętych obrysów obu wariantów. Gdy nie mają wspólnego punktu wewnątrz, widok nie podstawia dwóch różnych kamer. Próba odbioru: `testy/plan-porownanie-3d.mjs`.
