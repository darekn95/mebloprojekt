# Cokół i nóżki

Karty „Cokół” i „Nóżki” szafki oraz podsekcje „Cokół” i „Nóżki” w karcie ciągu.

## Co program liczy sam

- **Cokół szafki**: płyta korpusu o podanej wysokości (domyślnie 100 mm), cofnięta od lica o „Cofnięcie w głąb”. Dwa sposoby montażu:
  - **„Pod korpusem”** — pod dnem, dokłada się do wysokości szafki;
  - **„Pod dnem, w obrysie”** — boki schodzą do podłogi, dno stoi nad cokołem, a cokół mieści się w wysokości korpusu. Wymaga dna między bokami.
- **Kolor cokołu** (użytkownik 2026-11-22): domyślnie **jak fronty**, do wyboru „jak korpus” (`plinth.kolor`; karta Cokół
  w Technicznym, zakładka „Cokół i nóżki” w makiecie; w ciągu — dla całego ciągu). Formatka idzie z płyty frontów, gdy fronty są
  z innej płyty niż korpus (`cokolKey`); rysunki i 3D — `kolorCokolu`.
- **Cokół ciągu**: jedna płaszczyzna pod całym ciągiem, z tym samym sposobem montażu.
  - Dłuższy niż formatka dzieli się na styku korpusów i jest oklejony także na łączeniu.
  - W rogu cokoły dwóch ciągów idą na zakładkę: koniec każdego dochodzi do płaszczyzny drugiego.
  - Szafka w L ma osobny cokół ramienia.
- **Nóżki**: regulowane, pod dnem.
  - Domyślnie 100 mm wysokości.
  - Liczba: 4, plus 2 na każde pełne 900 mm szerokości, czyli od 900 mm para pośrodku.
  - Stoją w dwóch rzędach, 40 mm od krawędzi korpusu.
  - Przy cokole w obrysie nóżka podnosi szafkę tylko o tyle, o ile jest wyższa od cokołu.
  - Zamówienie łączy tylko te same warianty (kształt, wysokość, kolor).
- **Mocowanie cokołu**:
  - na nóżkach — wpina się klipsami („Złączka do cokołu”, po jednej na nóżkę przedniego rzędu); do wyboru złącza Sevroll Blendo
    (`plinth.mocowanie = "blendo"`, 2026-11-15): połówka pod dnem szafki (cofnięta o cofnięcie cokołu, między nóżkami) i na tylnej
    stronie cokołu, co ok. 600 mm, pierwsze i ostatnie ok. 50 mm od końca (`blendoIle`; szafka 800 — 3 komplety); wtedy bez klipsów.
    Kolejność: szafki na nóżkach wypoziomowane → połówki pod dnem → połówki na cokole (wzornik Sevroll) → cokół zatrzaśnięty;
  - bez nóżek — skręcany do korpusu na trójkąty: po 1 na krótki bok i co ok. 300 mm wzdłuż, min. 2.

## Co ustawiasz ręcznie

- **Cokół** (szafka i ciąg): włączony, montaż, wysokość, cofnięcie; podział cokołu ciągu.
- **Nóżki**: włączone, kształt (kwadratowa / okrągła), kolor (czarny, grafit, aluminium, chrom, biały, złoty), wysokość, liczba.
- **Nóżki ciągu** (karta ciągu, ciąg stojący; 2026-10-24): „Nóżki pod wszystkimi szafkami” daje wszystkim szafkom ciągu nóżki aktywnej szafki (albo pierwszej z nóżkami), pole wysokości zmienia ją wszystkim. Liczba nóżek zostaje przy każdej szafce (z jej szerokości). Gdy część szafek ma nóżki — „Nóżki ma N z M szafek”.
- **Zmiana nóżek w szafce ciągu** (włączenie, kształt, kolor, wysokość) pyta „Takie same nóżki w całym ciągu?” (albo „Zdjąć nóżki w całym ciągu?”) z „Cały ciąg — N szafek” / „Tylko ta szafka”.
- **Nowy projekt, nowe pomieszczenie i szablon „Szafka stojąca”** — szafka na nóżkach 100 mm, bez cokołu (decyzja użytkownika 2026-10-24: „nóżki wszędzie”). Cokół włącza się w karcie „Cokół” szafki albo w karcie ciągu.

## Kontrole i przyciski

- **Nóżki niższe niż 50 mm** — błąd: najniższe regulowane w katalogu GTV to MLA-50 (50–75 mm). Przyciski „Ustaw 50 mm” / „Ustaw 100 mm”.
- **Cokół cofnięty w pas nóżek** (głębiej niż przedni rząd minus grubość płyty) — błąd: cokół wpięty w nóżki stoi przed nimi.
- **Za mało nóżek wpisanych ręcznie** (środek dna bez podpory przy szerokiej szafce) — ostrzeżenie z „Dołóż nóżkę na środku” / „parę na środku”.
- **Szafka płytka**: przedni i tylny rząd nóżek nachodzą na siebie (poniżej 160 mm) — ostrzeżenie z „Popraw głębokość”.
- **Cokół tej szafki inny niż ciągu** — ostrzeżenie: cokół ciągu idzie jedną płaszczyzną. Wyjątek — **cokół lokalny** (`cab.plinth.local`,
  PR GPT #56; decyzja użytkownika 2026-12-13): w makiecie, zakładka „Cokół i nóżki”, „Zakres cokołu” — **„Cały ciąg” domyślnie**, „Tylko ta
  szafka” dla wyjątku (np. inny cokół albo brak cokołu tylko przed zmywarką). Cokół lokalny zastępuje odcinek cokołu ciągu przed tą szafką
  (`runPlinth`: przerwa jak przy lodówce wolnostojącej, `cokolCiaguOf` pomija szafki lokalne przy ustawieniach ciągu), ma własną formatkę
  „Cokół” i nie daje ostrzeżenia o innym cokole. Szafka z cokołem lokalnym otwiera się na „Tylko ta szafka”; „Przywróć ustawienia ciągu”
  zdejmuje wyjątek, zmiana dla całego ciągu zastępuje cokoły lokalne (napis o tym przy przycisku).
- **Cokół ciągu dłuższy niż formatka** — ostrzeżenie o podziale albo błąd, gdy nie ma gdzie podzielić (`opisy/ciagi.md`).
- **Wysokość blatów w rogu / pomieszczeniu**: przycisk „Wyrównaj cokołem i nóżkami (N mm)” zmienia cokół i nóżki razem.

## Skąd liczby

- **Nóżka MLA-50**: katalog GTV 2023, s. 481 (regulacja 50–75 mm); błąd z przyciskiem to decyzja użytkownika 2026-10-17.
- **Rozstaw**: 40 mm od krawędzi i para co 900 mm to zasada robocza programu.
- **Mocowanie**: klipsy na nóżki przedniego rzędu i trójkąty co ok. 300 mm — ustalone z użytkownikiem; Sevroll Blendo — opcja (domyślnie klipsy, decyzja 2026-11-15).

## Gdzie w kodzie i testy

- **Obliczenia**: `computeGeo` — `plinthInBody`, `plinthH`, `legH`, `legBelow`, `legPlan`, formatka „Cokół”, okucia „Nóżka regulowana”, „Złączka do cokołu”, „Trójkąt meblarski”; stałe `NOZKA_MIN`, `LEG_INSET`, `LEG_W`, `autoLegs`.
- **Ciąg**: `runPlinth`, `runPlinthPanels`, `cokolCiaguOf` (ustawienia ciągu bez szafek z cokołem lokalnym); róg — `cornerArmParts` (cokół ramienia).
- **Testy**: `cokol`, `cokolstd`, `nozki`, `nozkistd`, `ciag2`–`ciag4` (cokół ciągu), `audytzabudowa` (cokoły w rogu na zakładkę), `blatwys` (wyrównanie), `makieta-cokol-lokalny` (zakres cokołu, formatki, Cofnij), `plan-cokol-lokalny` (plan).
