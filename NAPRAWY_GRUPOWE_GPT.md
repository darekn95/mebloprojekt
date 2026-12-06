# MebloProjekt — naprawy grupowe dla Claude’a

Punkt odniesienia: web `695f13a3487572f2d15a72b14a2f92c217926974`. Propozycje i kryteria odbioru, nie wdrożone poprawki. [Odtworzenia w audycie](AUDYT_GPT.md) · [Przegląd techniczny](PRZEGLAD_TECHNICZNY_GPT.md).

## 1. Geometria zabudowy górnej: jeden wynik dla gestu, pola, rysunku i ostrzeżenia

**Zgłoszenia:** N371 i N312 (zaakceptowane operacje nie spełniają obiecanego położenia), N372 (niewykonalna akcja jest oferowana, a po wyborze odrzucana bez informacji). N313, N314, N320, N332 to przypadki do sprawdzenia przy tej samej zmianie, ale nie naprawią się automatycznie po usunięciu jednego ograniczenia.

**Pierwszy mały PR.** W `dolCiagu` (`szafki.jsx:27192–27206`) powiązany ciąg ogranicza `clearance` do zera, ale odejmuje pełne `dy` od H. Najpierw wyliczyć jedną faktyczną zmianę po uwzględnieniu min. prześwitu i min. wysokości, następnie użyć jej do położenia, wysokości i komunikatu. Można zamiast przycinania jawnie odrzucić niemożliwą wartość; nie wolno zastosować różnego przesunięcia do dołu i do wymiaru H przy obietnicy stałej góry. Z głównego obliczenia brać też pozycję podglądu; nie obliczać ograniczeń drugi raz w dialogu (28673–28685).

**Rozwinięcie bez dużej przebudowy.** Wspólny resolver geometrii górnego ciągu: poziom montażu, górna krawędź referencyjna i rzeczywisty maksymalny obrys oraz sufit tej samej ściany. Pole edycji powinno zapisywać tę wartość, której użyje resolver (dla powiązanego ciągu np. przeliczyć prześwit, nie trzymać ignorowanego `mountY`). Niedozwolona zmiana zostawia model bez zmian i pokazuje przyczynę przy polu. „Do sufitu” korzysta z tego samego sprawdzenia wykonalności.

**Odbiór:** N372: H720/H300, ruch dołu o +130 mm – opcja skrócenia całego ciągu opisuje granicę 50 mm (H300 do H250), nie zamyka się bez wyjaśnienia i nie zapisuje szafki poniżej limitu. N371: 120 mm prześwitu, szafka 720, przeciąganie o 170 w dół – odmowa bez zmian albo realny ruch maks. 120, H maks. 840 i niezmieniona góra. Kontrole: przesuwanie bez zmiany H, przypadek w obie strony mieszczący się w limicie, ciąg bez powiązanego dołu, dwie szafki różnych wysokości, sufit niższy niż wysokość wymaganej zabudowy. Porównać obie makiety, wartości w Technicznym i zapis po F5.

## 2. Bramka „gotowe do zamówienia” dla formatek i okuć

**Zgłoszenia:** N253 (ujemna formatka), N354 (puste pole tworzy nieprawidłowe formatki), N357 (niedostępna długość toru w liście zakupowej). Wspólna bramka chroni przed skutkiem; przyczyny na wejściu też wymagają lokalnych napraw.

Po obliczeniach zwracać jawny wynik: prawidłowe pozycje, zablokowane pozycje i powód z ID szafki. Gotowy eksport dla aktywnego zakresu nie może po cichu pomijać lub wysyłać pozycji błędnych. Osobno pozwolić pobrać oznaczony szkic do weryfikacji. Wymiary muszą być dodatnie, wykończone elementy mieścić się w dozwolonej płycie lub długości handlowej, a ograniczenia dostawcy nie mogą być zastąpione instrukcją niewykonalnego docięcia. Puste pole w N354 naprawić dodatkowo przed zmianą projektu. **Odbiór:** w zakresie zawierającym błąd nie powstaje „gotowe” zamówienie; niezależne, poprawne pomieszczenie nadal da się wyeksportować.

## 3. Wspólne dane produkcyjne, różne widoki

**Zgłoszenia testowe:** N219, N295, N324, N346. To jeden wspólny model danych, lecz dwa osobne kroki wdrożenia: (a) stabilna tożsamość i ilości według szafek, materiałów i SKU; (b) znormalizowane położenie po obrocie oraz sprawdzenie otworów na faktycznej płycie nośnej. Porównać reguły `projectCutList`, zbiorczego PDF i mapowania `kornerProjektu` (ostatnie w okolicy 31793–31795). Nie grupować po etykiecie wyświetlanej. CSV Kornera nadal bez wierceń, PDF montażowy z nimi. **Odbiór:** dwa niezamienne TIP-ON nie zlewają się; niesymetryczny otwór po obrocie ma właściwe współrzędne; otwór poza nośnikiem nie jest prezentowany jako instrukcja montażu.

## 4. Jedna operacja użytkownika, jedna pozycja w historii

**Zgłoszenia:** N373 (grupowa wysokość), N342 (przeniesienie sprzętu). Pokrewne N201 (Ctrl+Z w polu uruchamia historię projektu) i N240 (odrzucony szkic nazwy zaśmieca historię) wymagają też rozdzielenia edycji tekstu od historii.

`zmienWys` (ok. 27160–27176) zapisuje wybraną szafkę przed wyborem zakresu, a `wysDla` (ok. 27206–27215) wykonuje drugi zapis. W pierwszym małym PR: przed rozstrzygnięciem trzymać podgląd poza historią; identyfikować aktualne szafki po ID, przygotować końcowy projekt zależnie od wybranej opcji i zapisać raz. Ustalić osobno semantykę zamknięcia bez wyboru („Anuluj” i „Tylko ta szafka” nie powinny być ukrytymi odpowiednikami). Ten sam wzorzec użyć w przenoszeniu sprzętu, bez mieszania tego z przebudową zapisu.

**Odbiór:** w N373 potwierdzenie „Cały ciąg” daje 850/850; jeden Ctrl+Z odtwarza 720/720, jedno ponowienie odtwarza 850/850. Dodać kontrolę „Tylko ta szafka”, anulowanie oraz rysunek i zapis po F5. W N342 jedno cofnięcie odtwarza zarówno źródło, jak i cel.

## 5. Wycena: rozdzielić tożsamość wiersza, stawkę i gotowość obliczeń

**Zgłoszenia:** N374 (zduplikowane widoczne pozycje), N375 (tymczasowa kwota i mylący komunikat), N376 (stare arkusze pod nowym zakresem), powiązane N264, N289, N330. Nie zmieniać na tej podstawie cennika dostawcy.

1. Mały PR: w `wycenaZ` (ok. 31966–31972) stosować odrębne `rowId` i `priceKey`. Wszystkie kolory lakierni mogą mieć wspólne `priceKey: lakier`, ale `rowId` musi różnić się według koloru/grubości; tabela (ok. 32757–32773) korzysta z `rowId`. Test: RAL 9003 i 9005, Projekt → Pomieszczenie → Projekt → Szafka, w pokoju zawsze dwa kolory, dla jednej szafki jeden właściwy wiersz, bez F5. Wpisanie stawki lakierni nadal aktualizuje obie pozycje zgodnie z obecnym założeniem.
2. Osobny fragment: kalkulator zwraca sumę wraz ze stanem zakresu (`liczę / niepełna / gotowa`) i powodami. Kod wyboru `quoteSzafki || quote` (ok. 31986–31997) i warunku komunikatu `!planSheets` (ok. 32743) dziś patrzy na różne plany. Renderować stan wybranej wyceny; wstrzymać końcowe „Razem”, jeśli brakuje arkuszy albo cen, zamiast ukrywać problem w innej sekcji. Jawne 0 to nie brak ceny. Test: debounce projektu >40 szafek, przełączenie na szafkę w jego trakcie, odrzucona formatka po gotowym rozkroju, brak ceny i jawne 0. Wyświetlane kwoty wierszy i suma muszą stosować zgodną regułę groszy (N289).

3. Ten sam kontrakt gotowości objąć Rozkrojem i Uwagami: `pokazPlan` (ok. 31846) przyjmuje również poprzedni `autoPlan`, podczas gdy Wycena już sprawdza jego klucz. Rozróżnić gotowy plan, poprzedni plan i podgląd szafki; nie podawać `Płyty do zamówienia` z poprzedniego zakresu pod nowym. Dla N376 sprawdzić Projekt ↔ Pomieszczenie przy dwóch różnych płytach w trakcie 5 s i po aktualizacji, także szybko powracając do tego samego zakresu. Dla N377 kto pokazuje rozmiary, ma brać je z grupy planu (`arkusz`, `sheetW/sheetH`, `wlasna`), a ogólny opis może wyjaśnić metodę. Test: standard, dwa różne własne arkusze i własny kawałek, wszystkie w jednej karcie.

## 6. Podgląd importu: najpierw pokaż skutki dołączenia, potem wykonaj jeden zapis

**Zgłoszenia:** N378 (oczekiwania co do cen), N198 (tożsamość faktycznego kawałka), N197 i N306 (tożsamość płyt), N287 (stara oferta zostaje po błędzie). To wspólne miejsce walidacji, ale odrębne testy. Docelowy kontrakt chroni poprawny zapis zgodnie z N274/N275.

`applyImportText` / `importDolacz` (ok. 29441–29464) powinny operować na ostatnim poprawnym i aktualnie potwierdzanym pliku; przed zapisem zbudować podgląd zgodności z bieżącym projektem. `dolaczJakoPomieszczenia` (ok. 3517–3538) dziś zachowuje ceny projektu docelowego, bierze lokalną płytę przy zbieżnym ID i skleja listy resztek bez konfliktów. Pokazać „zostają stawki projektu docelowego”; podać liczbę pomijanych własnych stawek z pliku. Zgodne ID resztki nie oznacza nowej sztuki: przy zgodnej treści domyślnie zachować jeden wpis, drugą fizyczną sztukę dodać tylko jawnie. Dla tej samej tożsamości i różnych danych oznaczyć konflikt i rozpatrzyć poprawne przepięcie materiałów, kodów, resztek i formatek. Nie deduplikować różnych ID na podstawie samych wymiarów.

**Odbiór:** kopia z 1 kawałkiem 1900 × 850 dołączona drugi raz daje dostęp do 1 kawałka, nie dwóch; dwie rzeczywiste sztuki pozostają możliwe po potwierdzeniu. Próba z dwoma plikami o tej samej tożsamości i innym materiale oraz z własną stawką 77 zł; żadnej cichej zmiany w dotychczasowym pokoju. Niepoprawny najnowszy plik nie zostawia przycisków poprzedniego.

## 7. Zakres eksportu ma być rozpoznawalny także poza aplikacją

**Zgłoszenia:** N379 (identyczna nazwa pobrań), N220 (po zmianie zakresu nadal widać potwierdzenie kopiowania starego zestawu). Same dane CSV w N379 były poprawne. Mały PR: przekazywać do `KornerPanel` strukturalny zakres (typ, nazwa, ID i tytuł projektu) zamiast sklejonego napisu. W `kornerPlik` (ok. 17600) zarezerwować miejsce na przyrostek rozróżniający projekt/pomieszczenie/szafkę i obcinać rdzeń; komunikat kopiowania/pobrania powinien odnosić się do konkretnego zakresu i znikać po zmianie danych. Źródło nazwy i komunikatu może być wspólne z widocznym zakresem. Nie wstawiać nagłówka i nie ruszać 28 kolumn ani obróbki ręcznej do PDF. **Odbiór:** 3 pobrania przy tytule 60+ znaków, dwa pokoje o podobnych nazwach, osobna szafka o nazwie takiej jak pokój oraz zmiana zakresu po skopiowaniu. Porównać bajty w środku, żeby poprawka nazw nie zmieniła danych produkcyjnych.
