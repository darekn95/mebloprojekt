# Częściowe obniżenia na rysunkach planu i ciągu

Przykład: pokój 3500 × 3000 mm. Pas przy końcu Ściany 2 o głębokości 700 mm obniża początkowe 700 mm Ściany 3, nie całą ścianę. Pas wsunięty w głąb, który nie dotyka lica, nie obniża tej elewacji. W miejscu nakładania liczy się najniższa wysokość. Widok odwróconego obrysu zachowuje lokalną lewą i prawą stronę.

Rozbieżność wysokości wpisanej w ciągu jest tekstem w ustawieniach ściany, a nie kreską udającą obniżenie. Zapisany profil wykorzystuje również główny rysunek od przodu przypiętego ciągu w obu Makietach i w Technicznym (zakres Ciąg). Dane produkcyjne i geometria szafek nie zmieniają się. Rzut 2D i uproszczone 3D nadal używają rzeczywistych brył pasów.

`testy/plan-sufit-widoki.mjs`: osobne paski, sąsiednia i odległa ściana, strefy wspólne, obrót rzutu, 3D, trzy tryby głównej elewacji. Zajrzyj także do `testy/plan-szafki.mjs`. PR-y #51 i #52 są niezależne; przy scalaniu odtwórz standalone z połączonego JSX, nie podmieniaj go plikiem z osobnej gałęzi.
