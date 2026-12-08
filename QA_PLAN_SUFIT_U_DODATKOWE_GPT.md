# Dodatkowy audyt pasa sufitu

Sprawdzony commit aplikacji: `068cdf4a7617b29eb19cf0218913eab91af7c6c1`. Chromium: lokalny build artefaktu i standalone, w obu z testowo włączonym planem. Poprzednio 88 kontroli regresji planu w każdym buildzie; dodatkowo w każdym 15 kontroli zaliczonych, 2 błędy potwierdzone i 1 ograniczenie. To nie jest pełna regresja MebloProjektu. W tym commicie tylko raport.

## Błędy do poprawy

### PLAN-U-05: pas nie wykrywa kolizji z blatem (P1, błędna geometria)
1. Prostokąt 4000×3000, ściana 1, ciąg z szafką 600×720×560, podstawa/cokół 100 mm i blat 38 mm. Przypnij ciąg do ściany 1.
2. Dodaj na tej ścianie pas bez nawrotów, głębokość 600, wysokość od podłogi 850.
3. Na elewacji blat jest na 820–858 mm; górne 8 mm wchodzi w obniżenie. Brak ostrzeżenia o kolizji blatu. Jest tylko ogólna informacja, że sufit ciągu w programie to 2600 mm. Kontrola: zmiana wysokości pasa na 810 zgłasza kolizję korpusu o wysokości z podstawą 820.

**Propozycja:** w `mpPlanKontrole` nie odrzucać brył `b.co === "blat"` z lokalnej kontroli sufitu. Dla blatu porównać wierzch `b.z1`, nie dodawać blendy ani uwagi o szafce „do sufitu”. Oczekiwany komunikat: „Blat ciągu X: wierzch 858 mm, prześwit 850 mm, kolizja 8 mm”. Sprawdzić kontrolnie pas 860 mm i blat poza pasem.

### PLAN-U-06: „Zapisz plan” gubi niezastosowaną edycję pasa (P1, utrata pracy)
1. Zapisz pas w U (np. 1000/1000 mm, głębokość 600 mm, prześwit 2300 mm).
2. Otwórz plan → „Edytuj pas”. Wpisz 2150 mm. Nie klikaj „Zaktualizuj pas”, tylko „Zapisz plan”.
3. Okno zamyka się bez komunikatu. Po ponownym otwarciu pasa nadal jest 2300 mm.

**Propozycja:** albo jedno zatwierdzenie waliduje otwarty formularz i zapisuje niepodzielnie z całym planem, albo główny zapis jest nieaktywny z wyraźnym „Zatwierdź lub anuluj edycję pasa przed zapisem”. Dodać test anulowania i sprawdzić analogicznie formularze pojedynczych obniżeń i okien (te dwa formularze nie były sprawdzane w tej rundzie pod kątem utraty niezastosowanej edycji).

## Ograniczenie i rozwój

- **Trapez / skos:** narożniki (0,0), (4000,0), (3500,3600), (500,3600). Pas na pełnej ścianie 1, głębokość 600, bez nawrotów, wysokość 2300: program tworzy prostokąt, którego narożniki wychodzą za skosy, i słusznie blokuje zapis tej geometrii. Użytkownik nie może jednak wykonać pasa dochodzącego do skośnych ścian jednym formularzem. Kontrola: pojedyncze obniżenie szerokości 3800 mm od 100 mm zapisuje się. Docelowo docinać końce pasa do przyległych krawędzi i pokazać wymiar po docięciu, nie wyłączać walidacji głębokości (przypadek 5000/3600 nadal ma się nie zapisywać).
- **Wizualizacja konfliktu:** kliknięcie komunikatu otwiera tę ścianę i podświetla konkretną szafkę albo blat. Rysunek pokazuje dwa wymiary, np. 858 i 850 mm, plus różnicę. To szybsze niż czytanie długiej listy uwag.
- **Wygoda zapisu:** stały przycisk zapisu i kontekstowa edycja po kliknięciu elementu na rysunku zamiast przewijania kilku formularzy. Najpierw usunąć przypadek utraty zmian.

## Potwierdzone kontrole
- Cofnij/Ponów usuwa i odtwarza wszystkie trzy odcinki w jednym kroku oraz zachowuje identyfikatory.
- Pobrany JSON zawiera pas i przypięty ciąg. Dołączenie JSON jako nowego pomieszczenia zachowuje grupę pasa i mapuje ciąg do nowego pokoju.
- W nowym pokoju rzut z pasem i meblem jest dostępny w Makiecie prostej, Makiecie szczegółowej i Technicznym; brak wyjątków JS w opisanych scenariuszach.
