# Szuflady za drzwiami: druga dziesiątka usterek (20.12.2026)

Wszystkie przypadki dotyczą szuflad wewnętrznych za drzwiami na zawiasach. Punkt odniesienia: `ab00fd225ecb2d56ee8397efbcf51aa6477c3044`. Żaden wcześniejszy przypadek nie został doliczony. Dane syntetyczne. Bez zmian na `main`, bez publikacji.

| # | Odtworzony objaw | Naprawa | Nowa regresja |
|---|---|---|---|
| 1 | W kolumnie bez bocznej przegrody lub od strony przelotu szafki L program obiecywał wysuw, choć jedna prowadnica nie miała podparcia. | Przy braku boku albo przegrody pokazuje, której stronie brakuje płyty, i nie generuje niekompletnego montażu. | `szuflady-wewn-podparcie` |
| 2 | Ctrl+Z w edytowanym wymiarze dystansu cofał zmianę całego projektu. | Cofanie i ponawianie wpisu zostają w polu, a nie przechodzą do historii projektu. | `szuflady-wewn-zmiana-polek` |
| 3 | Zamiana półki na poziom powielała szufladę w dwóch poziomach albo pozostawiała stary numer światła. | Zostaje jedna szuflada w wyjściowym paśmie z przeliczonym numerem światła. | `szuflady-wewn-zmiana-polek` |
| 4 | Po usunięciu półki pod wybranym światłem szuflada w Makiecie przeskakiwała do innego światła. | Łączenie świateł przelicza numer wnęki. Techniczny używa tej samej reguły dla aktywnej szuflady. | `szuflady-wewn-zmiana-polek` |
| 5 | PDF do planu wierceń sprzęgła Blum TANDEM podawał wzornik Sevroll. | Sprzęgła TANDEM dostają wzornik T65.1000.02 według [katalogu Blum 560F](https://publications.blum.com/2026/catalogue/pl/455/); DXS zostaje przy specyfikacji Sevroll. | `szuflady-wewn-okucia-katalog` |
| 6 | TANDEM błędnie ostrzegał dla płyty 17 mm, a przepuszczał 16 mm. | Sprawdza zakres 17–19 mm dla 560F według katalogu producenta; zakres DXS bez zmian. | `szuflady-wewn-okucia-katalog` |
| 7 | DXS potrafił zamówić wkręt niedochodzący do frontu lub podać w PDF domyślną długość mimo braku pasującego wkrętu. | Ten sam dobór dla zamówienia i PDF: wkręt musi przejść przez przód skrzynki i zostawić dotychczasowe 3 mm pod licem. Bez pasującego wkrętu aplikacja zgłasza błąd. | `szuflady-wewn-okucia-katalog` |
| 8 | Gdy geometria wymagała ponad 90°, przeszkoda poza pierwszym wycinkiem nie była wykrywana. | Zakres kontroli drzwi dla tych szuflad dochodzi do wymaganego kąta. Bez zmiany zwykłej kontroli drzwi. | `szuflady-wewn-obrot` |
| 9 | Schowany front szuflady był widoczny na zamkniętym rysunku w Makiecie. Ten sam błąd widoczności występował w numeracji PDF. | Makieta nie pokazuje szuflady na zamkniętym froncie; PDF przypisuje jej numer w widoku otwartym. | `szuflady-wewn-widoki-i-lakier` |
| 10 | Lakierowany korpus kierował ukrytą listwę dystansową do lakierni nawet przy wyłączonej opcji części ukrytych. | Dystans podlega temu samemu ustawieniu co pozostałe niewidoczne listwy. | `szuflady-wewn-widoki-i-lakier` |

## Weryfikacja

- 18 nowych scenariuszy przeglądarkowych na każdą wersję i dwie dodatkowe asercje kąta w rzeczywistym wspólnym kodzie obliczeń (lewy i prawy zawias).
- Buildy wygenerowano z repozytorium: artefakt z zerem znaków spoza ASCII i standalone SHA-256 `c1238c257932ec797d2c480d7e439de44db1d3ea62cef88228902fa54e252715`.
- Nie wykonywano fizycznej próby montażu ani pełnego przebiegu wydaniowego.

Poza tą paczką: w audycie osobno odnotowano brak podświetlenia listwy dystansowej z wiersza formatki i to, że 3D pokazuje stos dwóch płyt jako jedną bryłę. Nie są wliczone do tych dziesięciu.
