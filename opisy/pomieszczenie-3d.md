# Pełne pomieszczenie 3D z punktem patrzenia

**Zaakceptowany kierunek na później (Darek 20.12.2026), doprecyzowany tego samego dnia. Opis zamknięty. Próbna implementacja na gałęzi roboczej; do niezależnego odbioru przed wdrożeniem.**

## Zachowanie
1. Nowy widok obok obecnego uproszczonego podglądu 3D w Planie: pomieszczenie (ściany, otwory, obniżenia, skosy) i meble widziane
   **z perspektywy osoby stojącej w pokoju**.
2. **Punkt i kierunek wybiera się na rzucie 2D** (znacznik oka z kierunkiem). Domyślnie środek pomieszczenia; przy nietypowym
   obrysie, gdy środek wypada poza nim, najbliższy poprawny punkt wewnątrz, 300 mm od ścian (tuż przy ścianie widok pokazywał tło). Punktu nie da się postawić poza obrysem ani w ścianie.
3. **Stoję i rozglądam się** (wybór Darka): w samym 3D tylko obrót „głowy” na boki i w górę / w dół (palec, mysz, strzałki).
   Bez chodzenia w 3D — żeby przejść, wskazuje się nowy punkt na rzucie.
4. **Wysokość oka 1600 mm, z polem do zmiany** (wybór Darka), np. 1200 mm — widok z pozycji siedzącej. Wartość w granicach
   od podłogi do sufitu nad punktem.
5. Widok tylko do oglądania: nie zmienia projektu, nie przesuwa mebli, nie zapisuje nazwanych kadrów (odrzucone). Przełączniki
   jak w obecnym 3D (fronty otwarte / zamknięte, AGD) — te same bryły co `Assembly3D`, bez osobnego modelu.
6. Technicznie: obecne 3D jest rzutem SVG bez perspektywy; ten widok wymaga perspektywy i obcinania tego, co za kamerą
   (ściany za plecami). Zachować wspólną geometrię brył, żeby 3D nie rozjechało się z rzutem i kolizjami.
7. **Porównaj w 3D** z [wariantów pomieszczenia](warianty-pomieszczenia.md) korzysta z tej samej kamery: dwa widoki obok siebie,
   ten sam punkt, kierunek i wysokość oka, obrót wspólny. Wdrażać razem albo po tym widoku.

## Próby odbioru
1. Prostokątny pokój 4 × 3 m: widok startuje ze środka na wysokości 1600 mm; ściana naprzeciwko kierunku patrzenia widoczna,
   ściana za plecami nie zasłania widoku.
2. Obrys w L, w którym środek wypada poza pokojem — punkt startowy jest wewnątrz, najbliżej środka.
3. Zmiana punktu i kierunku na rzucie od razu zmienia widok; obrót w 3D nie przesuwa punktu na rzucie, tylko kierunek.
4. Wysokość oka 1200 mm — szafki górne widać bardziej od spodu; wpis ponad sufit lub poniżej 0 — poprawiony do granicy z informacją.
5. Projekt po obejrzeniu identyczny (zapis i porównanie); żadnych zapisanych kadrów.
6. Kuchnia z obniżeniem sufitu i skosem — oba widoczne w tym samym miejscu co w rzucie i elewacji.

## Implementacja
- W Planie akcja „Widok z wnętrza 3D” obok „Podgląd 3D”. W małym rzucie: „Wskaż punkt” i „Wskaż kierunek”. Kierunek można zmienić także klawiszami lub przeciągnięciem obrazu.
- Tryb nie umieszcza mebli bez powiązania z Planem; położenia bierze z przypiętych ciągów i szafek ustawionych na ścianach. Bryły mebli korzystają z tych samych funkcji co 3D zabudowy/szafki. Obraz stosuje obcinanie w przestrzeni kamery i bufor głębokości, a bez WebGL wyświetla zastępczy podgląd SVG.
- Sprawdzenie aplikacji: `testy/plan-perspektywa.mjs`.
