# Ciągły audyt szuflad za drzwiami, 20.12.2026
Punkt wyjścia: `85b9be2`. Gałąź robocza, bez scalenia i publikacji. Poniżej potwierdzone poprawki; to nie wynik pełnych testów wydania.

| Usterka | Korekta i regresja |
| --- | --- |
| Wybrany dystans nie podświetlał się z listy formatek. | Wybranie nazwy podświetla tylko parę po odpowiedniej stronie. |
| 3D i rzut pokazywały jeden blok 36 mm zamiast dwu formatek 18 mm; kolor mógł nie odpowiadać materiałowi. | Dwie płyty, ten sam obrys 36 mm i właściwy materiał, bez zmiany zamówienia. |
| Zewnętrzny front wymagał 107° do wysuwu; uchwyt mógł uderzyć w sąsiedni element przy 105°, choć front go mijał. | Uwzględnienie rzeczywistego obrysu uchwytu i wysokości przeszkody w kontroli od 0° do wymaganego kąta. Lewe/prawe zawiasy i kontrola poza wysokością uchwytu. |
| Cofnięte dno przenosiło ukryty front poza wybrane światło, nawet pod szafkę. | Reguła zejścia pod dno tylko dla zwykłego frontu szuflady. |
| Dystans wpadał w ręcznie wstawiony element kolizyjny bez ostrzeżenia. | Kontrola trzech osi; blokada instrukcji wiercenia prowadnicy dla zablokowanej szuflady. |
| Zachodzące na siebie sąsiednie listwy blokowały tylko późniejszą szufladę. | Kolizja blokuje obie strony tej pary; styk bez nakładania nie jest błędem. |
| Poziome wzmocnienie przy dole kolidowało z listwą, ale PDF nadal ją dopuszczał. | Sprawdzenie wszystkich rzeczywistych brył wzmocnień; osobny test kontroli pozytywnej. |
| TIP-ON umieszczał na liście cięcie 1189 mm z profilu 1140 mm. | Zbyt długi odcinek nie wchodzi do zamówienia, ostrzeżenie pozostaje. Granica 1140 mm jest dozwolona. |
| V-BOX PUSH II proponował cięcie zbyt długiego drążka z profilu 1100 mm i zamawiał jego mocowania. | Warunek dostępnej długości, zachowanie granicy 1100 mm, ostrzeżenie bez zamawiania niewykonalnego cięcia. |
| Wąski wewnętrzny TANDEMBOX zamawiał niepasujący TIP-ON BLUMOTION mimo błędu. | Mechanizm pominięty poniżej 238 mm światła, zachowany od 238 mm. |
| Wewnętrzny TANDEMBOX 65 kg mógł automatycznie dobrać niedostępną prowadnicę 400 mm. | Wybór tylko z tabeli danego systemu; 450/500 mm zachowane, przy niedostatku komunikat zamiast niedostępnej pozycji. |
| Za mały luz nad skrzynką nie blokował zielonego komunikatu ani wierceń. | Błąd danej szuflady nie blokuje sąsiedniej poprawnej szuflady. Sprawdzone także w PDF. |
| Drzwi pokojowe w Planie nie wykrywały wystającego uchwytu zamkniętego frontu meblowego. | Przy 100 mm test wykrywa trafienie przy 67°, przy 20 mm i otwieraniu na zewnątrz nie. Nie zmieniano kąta 90°. |

Testy obszaru: `testy/szuflady-wewn-obrot.mjs`, `testy/szuflady-wewn-dystanse-3d.mjs`, `testy/szuflady-wewn-montaz.mjs`, `testy/szuflady-wewn-okucia-katalog.mjs`, `testy/plan-drzwi-uchwyty.mjs`. Dane syntetyczne. Propozycja innych uchwytów jest tylko wpisem w `POMYSLY.md`; zdjęcia użytkownika pozostają poza repozytorium.

Regresje przeglądarkowe wykonano dla obu wersji. Na końcowych źródłach zaliczono 667 sprawdzeń funkcji, bez błędów.

### Dodatkowe przypadki z dalszych prób

- Tylny narożnik mógł odciąć fragment powierzchni pod listwą mimo gotowości do wysuwu; kontrola liczy rzeczywisty zasięg wycięcia, w tym jego osłonę.
- Przy przełączeniu na drzwi przesuwne ustawienia dla drzwi na zawiasach nie aktywują się i nie generują fałszywego błędu. Pozostają zapisane; dotychczasowe szuflady przeznaczone do zabudowy przesuwnej nadal działają.
- W opisie wierceń po stronie bez dystansu całkowite cofnięcie prowadnicy nie jest nazywane „grubością frontu”. Położenie otworów nie zmieniło się.
- W V-BOX sprawdzono też bok bez dystansu: wycięcie może zabrać materiał spod otworu montażowego mimo wolnej drogi skrzynki. Kontrola odróżnia takie wycięcie od płytkiego, które nie usuwa podparcia.
- W zamówieniu okrągłego relingu TANDEMBOX TIP-ON BLUMOTION (rodzina T60.1125W) odrzucono cięcie ponad 1125 mm, nie usuwając osobnego kątownika dna. Granica katalogowa: światło 1365 mm, długość LW − 240 mm.
- Wariant 3D przy lakierowaniu ukrytych części: materiał dystansu z półek nie może narzucać koloru laminatu lakierowanej formatce. Widok używa koloru odpowiadającego zamówieniu, także przy samym lakierowaniu półek bez listew.


### Kryterium zakończenia

Ostatnia nowa usterka (kolor lakierowanego dystansu) około 16:31:42 czasu polskiego. Do 16:42:12 trwało aktywne sprawdzanie bez nowej usterki. Końcowa macierz przeglądarkowa na aktualnym kodzie: 949 prób w artefakcie i 1144 w standalone, bez flag. Różne rozmiary, głębokości, liczby szuflad, strony zawiasów, rodziny prowadnic i materiał dystansów; osobne testy wierceń, zamówienia, Planu, 3D i zapisu. Nie jest to pełne testowanie wydania ani próba fizycznego montażu.
