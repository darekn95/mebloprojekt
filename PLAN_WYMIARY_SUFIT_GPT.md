# Plan pomieszczenia: zapisane wymiary i lokalne wysokości sufitu

- Stary format ma długość ściany w `runs[].wallW` i wysokość bazową w `runs[].ceiling`, nie w samym `rooms[].plan`.
- W pustym planie „Zacznij z wymiarów projektu” zaczyna szkic bez domykania pomieszczenia. Wybór ciągu uzupełnia znane długość i wysokość; brak pozostaje pusty i wymaga decyzji. Kierunek ściany lub skręt podaje użytkownik. Zapis planu korzysta z istniejącej synchronizacji powiązanych ciągów; nie zastępuje wymiarów wszystkich nieprzypiętych ciągów na podstawie kolejności albo nazwy.
- Profil ściany pokazuje od lewej wysokość bazową i lokalne prześwity z ich głębokością. W obszarze pokrytym kilkoma obniżeniami sprawdzamy najniższe. Przycisk otwiera już istniejący formularz osobnego obniżenia; pas U i zapis wsteczny zostają bez zmian.
- Elewacja planu pokazuje schodkową kreskę sufitu z kreskowaniem. Rysunek zabudowy pokazuje rzeczywisty sufit bazowy po ścianach (bez kreski przy „auto”); schodki lokalnych stref są w elewacji planu. Obniżenia nie skracają automatycznie szafek, blend ani formatek.
- Test: `testy/plan-wymiary-starszego-projektu.mjs`, regresja: `testy/plan-sufit-u.mjs`. Dane testowe są syntetyczne. Repo nie zawiera projektu użytkownika ani pliku demo.
