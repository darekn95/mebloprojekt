# Plan pomieszczenia: zapisane wymiary i lokalne wysokości sufitu

- Stary format ma długość ściany w `runs[].wallW` i wysokość bazową w `runs[].ceiling`, nie w samym `rooms[].plan`.
- W pustym planie „Zacznij z wymiarów projektu” zaczyna szkic bez domykania pomieszczenia. Wybór ciągu uzupełnia znane długość i wysokość; brak pozostaje pusty i wymaga decyzji. Kierunek ściany lub skręt podaje użytkownik. Zapis planu korzysta z istniejącej synchronizacji powiązanych ciągów; nie zastępuje wymiarów wszystkich nieprzypiętych ciągów na podstawie kolejności albo nazwy.
- Profil ściany pokazuje od lewej wysokość bazową i lokalne prześwity z ich głębokością. W obszarze pokrytym kilkoma obniżeniami sprawdzamy najniższe. Przycisk otwiera już istniejący formularz osobnego obniżenia; pas U i zapis wsteczny zostają bez zmian.
- Elewacja planu pokazuje schodkową kreskę sufitu z kreskowaniem. Rysunek zabudowy pokazuje rzeczywisty sufit bazowy po ścianach (bez kreski przy „auto”); schodki lokalnych stref są w elewacji planu. Obniżenia nie skracają automatycznie szafek, blend ani formatek.
- Test: `testy/plan-wymiary-starszego-projektu.mjs`, regresja: `testy/plan-sufit-u.mjs`. Dane testowe są syntetyczne. Repo nie zawiera projektu użytkownika ani pliku demo.

## Kolejna poprawka: przełączanie ścian i sufit bazowy

- W Makiecie szczegółowej obok „Ciąg” są strzałki. Działają też przy zwiniętym panelu. Pierwsza/ostatnia ściana nie zawijają listy, a przełączenie ustawia i widok, i edytowaną szafkę w tej ścianie. Ściany wynikające tylko z piętra górnego nie są powielane.
- Pierwsze ustawienie wysokości pustej ściany w pokoju bez bazy ustanawia bazę tego pokoju. Można ją ustawić też w Planie. Ściany bez jawnej wysokości dziedziczą bazę, jawne wysokości i lokalne obniżenia nie są nadpisywane. Starsze zapisane wysokości ścian po wczytaniu zachowujemy jako jawne; zmiana bazy nie zmienia ich bez decyzji użytkownika.
- Test: `testy/makieta-nawigacja-scian.mjs`: nawigacja, zgodność panelu z rysunkiem, baza pomieszczenia, dziedziczenie, zapis i ponowne wczytanie.
