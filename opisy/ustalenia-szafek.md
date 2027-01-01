# Ustalenia przy szafce

**Zaakceptowane do późniejszego wdrożenia przez Darka, 20.12.2026.**

**Doprecyzowane 20.12.2026 (wybory Darka):**
- „Szczegółowa i Techniczny” — sekcja „Ustalenia” jest w panelu szafki w Makiecie szczegółowej i w trybie Technicznym; Makieta prosta bez sekcji i bez kafelka.
- „Tak, kopiuj” — „Utwórz wariant” kopiuje wpisy do odpowiadających szafek nowego wariantu (z datami); dalsze zmiany w jednym wariancie nie zmieniają drugiego.

- **Panel szafki:** mała zwijana sekcja „Ustalenia”, osobno od „Notatki montażowej”. Jeden wpis to tekst i data; przy edycji zachować datę utworzenia i zapisać osobno datę zmiany. Przykład: „Zostawiamy wolne 30 cm od podłogi, bo za szafką biegnie rura”.
- **Makieta szczegółowa:** kafelek „Ustalenia” otwiera zbiorczą listę wszystkich szafek z wpisami. Kliknięcie nazwy/numeru szafki rozwija jej notatnik. Przy wielu ciągach lub pomieszczeniach rozróżnić szafki po numerze i miejscu; wstępnie proponowane grupowanie po pomieszczeniu. Na Makiecie prostej nie dodajemy kafelka.
- **Dodawanie i edycja:** plus w widoku zbiorczym otwiera listę wszystkich szafek (również tych bez wpisów); po wyborze od razu jest pole nowego wpisu. Ołówek przy wpisie pozwala go edytować. Panel i kafelek czytają i zapisują te same dane po stabilnym ID szafki, nie według kolejności czy nazwy.
- **Wyjście do montażu:** wpis jest domyślnie prywatną informacją projektu. Tylko świadomie wybrany wpis można przekazać do istniejącej notatki montażowej/PDF; nie eksportować całego dziennika. Treść nie zmienia geometrii, zamówienia, wierceń, wyceny ani ostrzeżeń. Jeśli potrzebna jest sprawdzalna strefa wolna na rurę, to osobny wymiarowany warunek, bez automatycznego czytania notatek.
- **Do ewentualnego doprecyzowania:** czy jawne potwierdzenie pomiaru powinno automatycznie dopisywać wartość i datę do ustaleń. Nie rejestrować każdego kliknięcia ani narzucać obowiązkowej notatki.

**Zapis i montaż:** wpisy są zapisywane z projektem (także w JSON) przy szafce identyfikowanej stałym numerem S. Przycisk „Kopiuj do notatki montażowej” dopisuje kopię wybranego tekstu do istniejącej notatki bez usuwania jej treści; ponowne kliknięcie nie dubluje identycznego wpisu. Późniejsza edycja lub usunięcie prywatnego wpisu nie modyfikuje przekazanej kopii — ją można zmienić w notatce montażowej. Pole przyjmuje do 4000 znaków.

**Kopia i scalanie** (Darek 2026-12-21): „Duplikuj szafkę” tworzy kopię bez Ustaleń i bez odhaczonych uwag szafki. Dotyczy to też kopiowania szafki w L do wolnego rogu (A01-04/05). Wariant pomieszczenia zachowuje Ustalenia. Scalenie szafek zbiera Ustalenia wszystkich scalanych (bez powtórzeń). Komunikat „Treść jest w notatce montażowej” pokazuje się tylko, gdy notatka faktycznie zawiera tekst wpisu (np. znika po „Cofnij”).

## Próby odbioru
1. Dwie szafki o tej samej nazwie w różnych ciągach. Dodaj wpis przez plus do pustej, w tym samym momencie sprawdź jego obecność w panelu właściwej szafki.
2. Edytuj wpis ołówkiem w kafelku, potem w panelu; widok zbiorczy zawsze pokazuje aktualny tekst. Zmiana nazwy lub kolejności szafki i ponowne wczytanie projektu nie przenosi wpisu do innej szafki.
3. Prosta Makieta pozostaje bez kafelka; szafki bez wpisów są na liście dodawania.
4. Sama notatka nie pojawia się w PDF, geometrii i zamówieniu. Przekazanie do montażu dodaje do PDF tylko celowo wybraną treść.
5. „Utwórz wariant” przy szafkach z wpisami: kopie wpisów są przy właściwych szafkach nowego wariantu; edycja lub usunięcie wpisu w wariancie 2 nie zmienia wariantu 1.
6. Makieta prosta — brak sekcji w panelu szafki; Makieta szczegółowa i Techniczny — sekcja jest i pokazuje te same wpisy.
