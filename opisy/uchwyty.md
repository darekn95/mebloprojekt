# Więcej rodzajów uchwytów

**Zaakceptowane przez Darka 20.12.2026 (implementacja robocza do odbioru). Źródło danych: `/mnt/project-files/uchwyty/uchwyty-specyfikacja.md` (pliki projektu), oferty w sekcji „Źródła”.**

## Zachowanie starszych projektów
Uchwyt to włącznik przy froncie (`handle`), pozycja na drzwiach (bok / góra / dół), wpisana nazwa szafki (`cab.handleName`)
i wystawanie przed front (`handleOut`, domyślnie 20 mm). Rysunek to symbol (`uchwytObrys`), bez rozstawu, długości i otworów;
zamówienie liczy sztuki. Ten zestaw zostaje jako typ „Uchwyt dowolny” — stare projekty otwierają się bez zmian.

## Rodzaje — zestaw przykładowy Darka (4 przykłady pokazujące różnice)
Bez pełnego katalogu: wbudowane przykłady trzech rodzajów (reling, krawędziowy nakładany ×2, gałka) + „Własny model” każdego rodzaju (pola wymiarów, nazwa, cena).

| Rodzaj | Przykład (Allegro) | Parametry | Montaż | Kolizje i formatka |
|---|---|---|---|---|
| **Nakładany (reling)** | B&B srebrny mat: C=96, L=150, rurka ø12, odstawienie H=32 (słupki 20 + rurka 12), wkręty M4 | C, L, H, ø | 2 wkręty od tyłu frontu | H przed licem (zastępuje `handleOut`), obrys L × ø |
| **Krawędziowy nakładany (profil Γ)** | Allegro „nakładany 32/52…416/436”: półka 40, tylna ścianka 19, nosek ok. 9 w dół; L = C + 20 | C, L, półka, ścianka, nosek | nakładany na krawędź frontu, 2 wkręty przez tylną ściankę od środka szafki | przed licem: półka − grubość frontu (40 − 18 = 22); ponad krawędzią: grubość blachy (do odczytania); nosek w dół przed licem. Wariant **do docięcia**: odcinek = krawędź − odstęp lewy − prawy (600 − 30 − 30 = 540), zamówienie: odcinki + sztuki profilu |
| **Krawędziowy nakładany, krótki 64/80** (w ofercie „wpuszczany”) | złoty: C=64, L=80, ścianka 13, wysięg 37 | jak wyżej | wg rysunku oferty **bez frezu** — montaż jak nakładany | jak nakładany (37 − 18 = 19 przed licem). **Drugi przykład nakładanego** (Darek 20.12.2026: uchwyty z frezem pomijamy) |
| **Gałka** | fi 30, chrom mat, 1 śruba | D, H | 1 śruba od tyłu | H przed licem, koło D |

- Krawędziowe na szufladzie — górna krawędź, wyśrodkowane; na drzwiach — krawędź otwierania (pion) albo górna (poziom).
- Zasada z POMYSLY.md: każdy rodzaj ma swój obrys do kolizji i swoją regułę montażu; nie przenosić dwóch otworów na gałkę
  ani na listwę.
- Wymiary z galerii ofert Allegro (rysunki i parametry, `uchwyty-specyfikacja.md`). Do odczytania przed wdrożeniem: H gałki,
  grubość blachy profilu Γ.

- **Bez uchwytów frezowanych w płycie** (Darek 20.12.2026): żaden rodzaj nie wymaga frezu w krawędzi ani czole frontu.

## Wybór przy szafce
Model domyślny szafki dla jej frontów, wyjątek na pojedynczym froncie. Zmiana dla ciągu / pomieszczenia — przez
[zakres zmian ustawień](zakres-zmian-ustawien.md), w tej samej paczce (decyzja 20.12.2026).

## Położenie — jak dotąd w aplikacji (Darek 20.12.2026: „tak jak było do tej pory”)
Reguły obecne (`uchwytObrys`, `klapaUchwytY`) zostają; zmienia się tylko długość — z modelu (L), a otwory w rozstawie C
wyśrodkowane w tej długości:
- **drzwi, uchwyt z boku** — pionowo, oś 36 mm od krawędzi otwierania (`UCHWYT_OD_KRAWEDZI`), wyśrodkowany w wysokości drzwi;
- **drzwi, uchwyt u góry / u dołu** — poziomo, 30 mm od krawędzi otwierania, środek 40 mm od górnej / dolnej krawędzi (niższe drzwi: ¼ wysokości);
- **szuflady** — poziomo, wyśrodkowany w szerokości, środek 50 mm pod górną krawędzią (niski front: w połowie);
- **klapy** — jak szuflady, przy krawędzi wybranej przy klapie, 50 mm od niej;
- **gałka** — w tym samym punkcie co środek uchwytu danego frontu (na drzwiach z boku: 36 mm od krawędzi otwierania);
- krawędziowe — na krawędzi (szuflada: górnej, wyśrodkowany; drzwi: krawędzi otwierania).
Wszystko edytowalne przy froncie. Gdy L z modelu nie mieści się w regule (np. długi uchwyt na niskim froncie), ostrzeżenie, bez przesuwania po cichu.

## Rysunki, wiercenia, zamówienie
- Rysunek frontu i 3D z rzeczywistą długością, rozstawem i odstawieniem; Miarka mierzy do prawdziwych końców uchwytu.
- **Bez otworów w wierceniach** (Darek 20.12.2026: „nie pokazywać, do pominięcia”): uchwyt i gałka są narysowane w prawdziwym
  rozmiarze i położeniu, ale rysunek wierceń frontu, PDF i CSV nie dostają otworów pod uchwyty — wierci się na miejscu.
- Zamówienie: model, sztuki; profil — odcinki + sztuki profilu handlowego.

## Obsługa w aplikacji
Techniczny → Struktura wnętrza (model domyślny i wyjątek na froncie).
Makieta szczegółowa → Drzwi i klapy (model domyślny szafki). Przełącznik uchwytu nadal decyduje, czy front ma uchwyt.
Gałka i profile ze znanym obrysem korzystają z nowych wymiarów; z rysunku technicznego i kontroli
nie wynika żaden dodatkowy otwór ani frez. Gdy nie potwierdzono gabarytu profilu lub gałki, wpisz go samodzielnie
z pomiaru lub karty produktu: aplikacja pokazuje ostrzeżenie i jeszcze nie liczy tego elementu do zamówienia.
Podawana cena jest ceną jednej sztuki modelu; przy listwie docinanej dotyczy pełnej długości handlowej.
Nie dzielimy jednego odcinka uchwytu między dwie sztangi. Każde kolejne cięcie zabiera rzaz 3 mm: n odcinków mieści się w sztandze, gdy ich suma + (n − 1) × 3 mm ≤ długość handlowa. Po pierwszym bezpiecznym rozłożeniu odcinków ograniczone wyszukiwanie próbuje zmniejszyć liczbę sztang (A22-01); gdy nie znajdzie lepszego układu, zostaje prawidłowy plan początkowy. Szczególne fronty ramienia L i zewnętrzne bryły AGD
zachowują dotychczasowe uchwyty.

## Próby odbioru
1. Stary projekt z „uchwytem” — wygląda i liczy się jak dotąd (typ „Uchwyt dowolny”).
2. Drzwi 720 z relingiem C=96, L=150: rysunek L=150 na osi 36 mm od krawędzi, wyśrodkowany w wysokości; kolizja otwierania liczy H relingu; wiercenia frontu bez zmian.
3. Gałka fi 30 na szufladzie: narysowana w środku frontu; w wierceniach frontu żadnych otworów pod uchwyty.
4. Szuflady 600 z krawędziowym nakładanym do docięcia (profil np. 3500), odstępy 30/30: 4 odcinki 540 → 1 profil + lista cięć.
5. Krawędziowy wystający 10 mm ponad front pod frontem z szczeliną 3 mm — ostrzeżenie o kolizji z frontem wyżej.
6. Zmiana modelu w jednej szafce nie zmienia innych; „cały ciąg” przez zakres zmian — tylko szafki ciągu, długości liczone dla każdego frontu.

## Źródła (oferty Allegro, odczyt galerii 20.12.2026)
- Reling B&B 96: https://allegro.pl/oferta/10-x-uchwyt-meblowy-reling-96-mm-srebrny-metalowy-uchwyt-do-szafek-szuflad-17212074998
- Krawędziowy nakładany Γ: https://allegro.pl/produkt/uchwyt-meblowy-krawedziowy-srebrny-matowe-5-2-x-4-x-1-9-cm-9724e88e-69dd-4a00-9768-478bdf76123e?offerId=18171498573
- Krawędziowy 64/80 („wpuszczany” w tytule): https://allegro.pl/produkt/uchwyt-meblowy-krawedziowy-wpuszczany-aluminium-zloty-64mm-80mm-d5e8b164-9507-4d72-ba8e-95501c5c8b54?offerId=17848941974
- Gałka fi 30: https://allegro.pl/produkt/galka-meblowa-uchwyt-fi-30-mm-chrom-mat-montaz-na-srube-47d3d871-fd96-43dd-ad04-17f4f9910865?offerId=18152064642

### Zmiana modelu w wielu szafkach

Jeśli szafka ma już wybrany model, zastosowanie tego samego modelu w ciągu, pomieszczeniu lub projekcie zachowuje jego wymiary, nazwę i cenę. Zmiana jednego parametru w zakresie nadal dotyczy tylko tego parametru. Sprawdza to `audyt-zakres-zachowaj-profil` z wyceną jednego odcinka.
