# Miarka
Jeden przycisk „📏 Miarka”, dostępny w Planie pomieszczenia, odpowiednich rzutach 2D Rysunku i w widoku 3D. Nie zmienia istniejącego pokazywania wymiarów i nie dodaje osobnego trybu kamery.

- **Wymiary elementu.** Wskaż półkę, front albo inną formatkę. Podświetl tylko wybrany element i pokaż jego rzeczywiste wymiary z modelu (np. szerokość, głębokość i grubość półki), nawet jeśli nie każdy z nich jest widoczny w danym rzucie. Nie pokazuj wymiarów obwiedni całej szafki jako wymiarów formatki. Jeśli uproszczony Plan nie pokazuje półki lub frontu osobno, nie udawaj, że można je tam wskazać: szczegółowy wybór należy do Rysunku.
- **Odległość.** Wskaż dwa punkty. Podczas najechania pokaż proponowany zaczep, a po kliknięciu zaznacz oba dokładne punkty i narysuj linię z odległością w wybranej jednostce (mm lub cm). Domyślne przyciąganie do widocznych narożników i krawędzi, z możliwością świadomego wyboru wolnego punktu. Przykłady: od końca frontu do końca listwy uchwytu, między uchwytami sąsiednich szafek albo od krawędzi blatu wyspy do ciągu. Korzystaj z rzeczywistej widocznej krawędzi, nie z obrysu korpusu zamiast blatu czy uchwytu; jeśli element nie jest w danym widoku odwzorowany, nie zgaduj.
- **Odległość w 3D.** Wskaż dwa punkty modelu, np. narożnik półki i przeciwległy narożnik frontu. Pokazać rzeczywistą długość odcinka w przestrzeni, także jeśli różnią się wysokość, szerokość i głębokość. Zaznaczenie i przyciąganie dotyczą konkretnej widocznej krawędzi lub narożnika modelu, a nie podobnego punktu na ekranie. Obrót kamery, powiększenie i perspektywa nie zmieniają wyniku. Na rzucie 2D wynik pozostaje jawnie pomiarem na wybranej płaszczyźnie, nie musi odpowiadać przekątnej 3D.
- Ten sam odczyt dla tych samych punktów na tej samej płaszczyźnie. Zmiana skali i przesunięcie rysunku nie zmieniają wymiaru. To szybka kontrola bez zmiany modelu. Miarka niczego nie zapisuje w projekcie.

- **Jednostki.** W Miarkę dodać przełącznik „mm / cm”, dostępny w obu trybach oraz w 2D i 3D. Zmienić wyłącznie sposób wyświetlania już wskazanego wyniku i wymiarów elementu. Nie zmieniać danych, formatek ani ustawień jednostek innych części programu. Przeliczać z niezaokrąglonego wyniku modelu i wyraźnie pokazać jednostkę (np. 537 mm = 53,7 cm).

- **Punkty przypięte i odsunięcie** (dawne „Własne punkty pomiarowe”, połączone z Miarką przez Darka 20.12.2026: „do samego wyświetlania sobie live w programie bez zapisów”, wybór „Tak, jedno narzędzie”). Przyciąganie obejmuje też narożniki i ranty okien, boki wnęk, a na widoku ściany parapet i punkty elektryczne (gniazdka, wyłączniki, puszki). Podpowiedź mówi, do czego punkt zostanie przypięty; przyciąganie można wyłączyć i postawić punkt swobodnie. Do wskazanego punktu można dodać odsunięcie wpisane w mm w osi ściany (w prawo / w lewo / w górę / w dół), np. „80 mm w prawo od lewego rantu wnęki”; następny punkt może się odsuwać od poprzedniego. Gdy w trakcie pomiaru zmieni się element odniesienia (np. przesunięty otwór), punkt jedzie za nim, a odsunięcie zostaje. Wszystko tylko na żywo: zamknięcie Miarki kasuje punkty, nic nie trafia do zapisu, PDF ani listy „Do zmierzenia”.

- **Nazwa** (Darek 20.12.2026, wybór „Zmień też Tryb pomiaru”): przycisk „📏 Miarka”; dotychczasowy „📏 Tryb pomiaru” w Planie zmienia napis na „✓ Pomiar na budowie” (jak nazwa jego panelu), bez zmiany działania.

## Implementacja
Przyciąganie korzysta z krawędzi konkretnych kształtów renderera i tolerancji ekranowej; wyniki są liczone ze współrzędnych modelu. Rzut ściany obsługuje dynamiczne przypięcie i odsunięcie w osiach ściany. Kąt lub powiększenie kamery jedynie przelicza miejsce znaczników 3D; nie zmienia odcinka. Wyłączone przyciąganie w 3D oznacza punkt na widocznej powierzchni, nie dowolne miejsce w pustej przestrzeni.

W uproszczonym podglądzie 3D Planu Miarka korzysta z powierzchni posadzki, ścian, brył zabudowy i obniżeń sufitu; ten widok nadal nie pokazuje wymiarów nieodwzorowanych osobno formatek. W perspektywie znacznik poza polem widzenia kamery ukrywa się, nie kasując pomiaru. Zmiana drugiego wariantu w porównaniu usuwa punkty wyłącznie z wymienionego obrazu.

## Próby odbioru
1. Wybierz na Rysunku półkę i front; sprawdź różne wymiary formatek, w tym grubość.
2. Zmierz odległość od końca frontu do listwy uchwytu. Znaczniki mają pokazać konkretne krawędzie, a wynik odpowiada wymiarom z modelu.
3. Zmierz przerwę między uchwytami i między blatami. Nie przeskakuj do najbliższego korpusu; sprawdź zachowanie po powiększeniu.
4. Porównaj wynik między tymi samymi punktami obu zgodnych rzutów i sprawdź swobodny punkt bez przyciągania.
5. W 3D zmierz przekątną o różnicach 300 mm w poziomie, 400 mm w głębokości i 1200 mm w pionie: wynik 1300 mm. Obrót i powiększenie nie zmieniają wyniku ani wskazanych końców.
6. Bez ponownego zaznaczania zmień jednostki pomiaru 537 mm na 53,7 cm i z powrotem. Sprawdź również przełączenie jednostek wymiarów elementu i przekątnej 3D.
7. Na widoku ściany przypnij punkt do lewego rantu wnęki (podpowiedź „rant wnęki”), dodaj odsunięcie 80 mm w prawo, potem drugi punkt 300 mm w górę od pierwszego; odczyty zgodne z wymiarami planu. Przesuń wnękę o 50 mm — punkty jadą za nią, odsunięcia bez zmian.
8. Przyciąganie do parapetu i gniazdka działa; po wyłączeniu przyciągania punkt stoi tam, gdzie kliknięto.
9. Zamknij Miarkę, zapisz i wczytaj projekt — żadnych punktów w projekcie, PDF ani na liście „Do zmierzenia”.

W perspektywie, przy nakładaniu się powierzchni, cel wynika z głębokości w punkcie kliknięcia, nie z kolejności powierzchni w rysunku.
