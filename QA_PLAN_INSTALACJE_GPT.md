# Plan instalacji: audyt i kierunek rozwoju

> Audyt historyczny. Po decyzji użytkownika nie robimy rysunku ani PDF-u instalacji. Obowiązujący zakres i stan poprawek: [notatka wdrożeniowa](QA_PLAN_INSTALACJE_WDROZENIE_GPT.md).


Sprawdzone przez interfejs w Chromium, lokalny artefakt i standalone z aktywnym planem, kod aplikacji `d770ee1`. Prostokąt 4000 × 3000, ściana 1, ciąg A z blatem 820–858 mm, szafka A1 na odcinku 2200–2800 mm od lewej. To audyt, nie zmiana działania aplikacji.

| ID | Odtworzenie i wynik | Oczekiwane |
| --- | --- | --- |
| INST-01 | Dodaj podejście wody 50 × 50, 2450 mm od lewej, dolna krawędź 300 mm, wysunięcie 0. Istniejący element ma tylko „Usuń element”. | Edytuj bez kasowania: zachowaj identyfikator i powiązania. Dotyczy też reszty elementów technicznych niebędących obniżeniem (potwierdzone w kodzie). |
| INST-02 | Dodaj drugi identyczny punkt. Dwa identyczne wpisy o różnych ID przechodzą zapis. | Ostrzeż o nałożeniu; nie blokuj różnych, celowo zgrupowanych elementów. |
| INST-03 | Okno od 1000 mm, szer. 800, dół 1100, wys. 900. Dodaj przeszkodę 100 × 100 z wysunięciem 50 mm, od 1200 mm i na wys. 1300. Elewacja rysuje element w świetle okna; brak uwagi, oba przechodzą zapis. | Ostrzeż o kolizji z otworem. |
| INST-04 | Dla punktu wody z INST-01 aplikacja pokazuje „dostęp przez plecy szafki”, choć potwierdziła tylko nałożenie na obrys A1. Dla punktu płaskiego w strefie blatu (2600 mm, dół 830, wys. 18) brak uwagi; wystający 40 mm (2700 mm, ta sama wysokość) poprawnie zgłasza kolizję z blatem. | Rozdziel „punkt zasłonięty / sprawdź dostęp” i fizyczną kolizję. Nie gwarantuj dostępu z samego obrysu, nie generuj wycięć automatycznie. |

Zapis zachował 5 elementów, okno i niezmienione szafki; brak błędów JS w tym przebiegu. Obecne rodzaje: ścianka, woda, wentylacja/komin, przeszkoda, obniżenie; brak osobnych typów elektrycznych. Powiązane miejsca: `mpPlanIssues` (walidacja), `mpPlanKontrole` (kolizje), `addFixture` i lista/elewacja w edytorze (edycja i oznaczenia), normalizacja `fixtures` (zapis/import).

## Proponowana kolejność

1. **Punkty instalacji na elewacji:** gniazdko, włącznik/wyłącznik, puszka przyłączeniowa (np. indukcja). Numer i nazwa, położenie osi od lewej/prawej i od gotowej podłogi, obrys i opcjonalne wysunięcie, notatka, rozróżnienie istniejący/planowany. Osobne symbole i widoczna legenda, opcjonalna warstwa na rzucie. Edycja, cofnięcie i eksport/import zachowują identyfikator.
2. **Opcjonalne powiązanie z konkretnym AGD:** punkt zostaje na ścianie przy przesunięciu płyty/zmianie ciągu. Program wskazuje brak punktu, zasłonięcie (np. blat, szafka) lub konflikt geometryczny; dopiero na dokładniejszym modelu osobne kontrole kieszeni serwisowej i wysuwu szuflady. Usunięcie AGD nie usuwa instalacji; import jako pokój mapuje identyfikatory bez mieszania pomieszczeń. To koordynacja z meblami, nie automatyczny dobór umiejscowienia czy parametrów elektrycznych.
3. **Oddzielny PDF instalacyjny dla ekipy:** elewacje z osiami punktów, legendą i numerami. W następnym kroku wspólna warstwa dla wody, odpływu, okapu i zasilania oświetlenia. Bez wpływu na formatki i CSV Kornera; ewentualne wycięcia dopiero po świadomej decyzji w projekcie.

Test do wdrożenia: kuchnia z płytą 60/80, szufladą, słupkiem, oknem i puszką; wariant punktu dostępnego i zasłoniętego, odwrotny kierunek obrysu, przesunięcie indukcji, zapis i ponowne otwarcie oraz PDF. Sprawdź, że CSV i formatki pozostają identyczne przy dodaniu samego punktu instalacji.
