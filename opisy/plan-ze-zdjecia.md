# Plan ze zdjęcia szkicu — podkład do odrysowania

**Zakres zmieniony przez Darka 20.12.2026: na razie podkład ze zdjęcia, bez automatycznego odczytu przez AI. Gotowe na gałęzi roboczej do odbioru.**

Darek: „jak na razie podkład ze zdjęcia bez automatu z AI tak zapisujemy”. Aplikacja będzie publiczna: nie wysyłamy zdjęć na zewnątrz,
nie łączymy jej z kontem autora i nie zbieramy danych użytkowników. Zdjęcie zostaje na urządzeniu użytkownika.

## Zachowanie

1. W „Planie pomieszczenia” przycisk „Podkład ze zdjęcia”: wybór zdjęcia z urządzenia (aparat lub plik). Zdjęcie jest tłem rzutu 2D,
   pod ścianami; nie zmienia ścian, otworów ani szafek.
2. **Skala i ustawienie:** użytkownik wskazuje dwa punkty na zdjęciu i wpisuje odległość między nimi (np. ściana opisana 3000 mm).
   Dalej można przesunąć i obrócić podkład; suwak przezroczystości; przełącznik „Pokaż / Ukryj podkład”.
3. **Odrysowanie:** obrys rysuje się zwykłymi narzędziami planu (narożniki, ściany, otwory). Przy stawianiu narożnika pomocnicze
   przyciąganie do 90° względem poprzedniej ściany, wyłączalne. Długość ściany zawsze można wpisać ręcznie; wpisany wymiar ma
   pierwszeństwo przed kreską na zdjęciu.
4. **Stan wymiarów:** długości przeniesione z podkładu dostają stan „szacunkowy” (pomiar na budowie, `opisy/plan.md` §9), nie
   „zmierzony”. Skosy i nieprostokątny obrys sprawdzają istniejące przekątne planu (n − 3); program niczego nie domyka po cichu.
5. **Zapis:** podkład należy do pomieszczenia i zapisuje się w projekcie na urządzeniu (zmniejszony do rozsądnego rozmiaru);
   „Usuń podkład” zdejmuje go bez zmiany obrysu. Aplikacja zapisuje skompresowaną kopię JPEG (maks. 1600 px,
   zapis do ok. 196 KiB na zdjęcie), bez metadanych pliku. Zwykły zapis lokalnego pliku projektu JSON zawiera kopię.
   Podkład nie trafia do PDF, rozkroju, zamówienia, pliku Kornera ani funkcji „Wyślij do Claude”.
   Podkład jest opcjonalny — plan bez zdjęcia działa jak dotąd. Jeśli pomieszczenie ma podkład, „Utwórz wariant” kopiuje go do
   nowego wariantu razem z planem (Darek 20.12.2026: „jeśli wgrane do planu pomieszczenia i tworzymy wariant, to może się kopiować”).

## Poza zakresem (na później, osobna decyzja)

Automatyczny odczyt szkicu (obrys i opisane wymiary). Rozważone 20.12.2026:
- AI wbudowane w Chrome (Gemini Nano, na urządzeniu) — bez konta, ale tylko Chrome na komputerze, odczyt obrazów jeszcze w testach;
- mały model pobierany do aplikacji — offline, ale słabszy w odczycie pisma i wolny na telefonie;
- własny klucz Gemini użytkownika — zdjęcie wysyłane do Google na jego konto.
Odrzucone: klucz, konto lub projekt Firebase autora aplikacji; „publiczne” usługi bez klucza o niejasnych zasadach.

## Próby odbioru
1. Wczytaj zdjęcie szkicu, ustaw skalę na ścianie 3000 mm; inna ściana z rysunku ma długość zgodną z proporcją zdjęcia (±2 %).
2. Odrysuj obrys sześciościenny z wnęką; wszystkie wierzchołki zostają, długości mają stan „szacunkowy” i są na liście „Do zmierzenia”.
3. Wpisana długość ściany wygrywa z kreską podkładu; przyciąganie 90° można wyłączyć i postawić narożnik skośny.
4. Ukryj, przesuń, obróć i usuń podkład — ściany, otwory i szafki bez zmian. Anulowanie edycji planu nie zmienia projektu.
5. Zapis i ponowne wczytanie projektu przywraca podkład w tym samym miejscu i skali; PDF, rozkrój i Korner bez zdjęcia.
   „Utwórz wariant” przy pomieszczeniu z podkładem — nowy wariant ma ten sam podkład; usunięcie go w jednym wariancie nie zmienia drugiego.
   Pomieszczenie bez podkładu — wariant też bez.
6. Tryb samolotowy: cała funkcja działa bez internetu; żadne żądanie sieciowe nie wychodzi przy wczytaniu ani zapisie.

Po zmianie skali lub obrotu kadr rzutu obejmuje widoczne zdjęcie, żeby dało się odrysować także dalsze narożniki. Kadr nie wpływa na rzeczywisty wymiar.
