# Próba wniesienia i postawienia szafki

**Zaakceptowane do wdrożenia przez Darka 20.12.2026, zakres zawężony i doprecyzowany tego samego dnia. Implementacja na gałęzi roboczej; bez publikacji.**

Darek: „samo wniesienie przez drzwi i możliwość wstawienia szafki do pokoju na konkretną ścianę — czy da się w ogóle postawić taką
szafkę na swoim miejscu”. Bez korytarzy, klatek schodowych i zakrętów poza pokojem.

## Co sprawdzamy

Dla każdej szafki stojącej w pomieszczeniu, które ma plan z drzwiami (`plan.openings`, rodzaj „drzwi”):

1. **Przejście przez drzwi pokoju.** Wymiary bryły do wniesienia: złożony korpus bez frontów, uchwytów, cokołu i blatu
   (fronty, cokół i blat montuje się na miejscu). Szafka przechodzi, gdy jej najmniejszy wymiar mieści się w szerokości przejścia,
   a drugi co do wielkości — w wysokości przejścia (wnoszenie „bokiem” lub „na płasko”). Liczymy przy najlepszych drzwiach pokoju;
   wynik podaje, przez które. Szerokość przejścia: **światło ościeżnicy** (Darek 20.12.2026) — z rozmiaru drzwi (np. „80” ≈ 800 mm), z możliwością
   poprawienia wymiarem wpisanym w polu „Światło ościeżnicy (mm)” przy drzwiach (wpis ma pierwszeństwo). Przy otworze bez skrzydła używana jest szerokość otworu; przy skrzydle bez rozmiaru podaj rzeczywiste światło.
2. **Postawienie na miejscu.** Szafkę wnosi się leżącą i podnosi do pionu przy jej ścianie. Przy obrocie przez tył lub przód
   potrzeba wysokości równej przekątnej boku: √(głębokość² + wysokość korpusu bez nóżek/cokołu). Porównujemy z najniższym sufitem
   nad miejscem szafki (sufit ściany, obniżenie, pas sufitu, skos — ten sam sufit co obecna kontrola wysokości). Jeśli obrót przez
   tył się nie mieści, sprawdzamy obrót na bok: √(szerokość² + wysokość) — wynik mówi, który obrót przechodzi.

Szafki wiszące i elementy bez korpusu (blendy, wstawki, sprzęt wolnostojący) pomijamy. Szafka w L / narożna — bryła z ramieniem
jako całość (jeśli ramię jest osobnym korpusem, liczy się osobno).

## Wynik

- Żółta uwaga przy szafce i w kontrolach planu, np.
  „Szafa 2: nie przejdzie przez drzwi (najmniejszy wymiar 620 mm, przejście 600 mm — brakuje 20 mm)”,
  „Szafa 2: nie postawisz jej na miejscu — przekątna boku 2712 mm, sufit nad nią 2650 mm (brakuje 62 mm); obrót na bok też nie
  przechodzi”. Bez błędu blokującego zamówienie (to informacja, jak inne kontrole pomiaru).
- Przy niezaliczonym postawieniu podpowiedź: niższy korpus, nadstawka / blenda do sufitu, albo montaż korpusu na miejscu.
  Program niczego nie zmienia sam.
- Brak planu lub drzwi na planie — bez kontroli wniesienia (bez ostrzeżenia); brak wysokości drzwi — informacja „uzupełnij wysokość
  drzwi”, kontrola przejścia pominięta.

## Zapas
Wymagany luz **10 mm** (Darek 20.12.2026) — przy przejściu przez drzwi (szerokość i wysokość) i przy podnoszeniu pod sufitem.
Mniejszy luz daje uwagę.

Wyniki są dostępne w „Uwagach” szafki oraz pod „Próba wniesienia i postawienia szafki” w Planie. Sufit liczy się tylko dla szafki z położeniem na Planie; próba nie symuluje drogi obrotu ani kolizji z innymi meblami.

## Próby odbioru

Suita: `testy/plan-wniesienie-szafki.mjs` (oba buildy).
1. Szafa 600 × 2400 × 600 (szer. × wys. × gł.), drzwi z przejściem 800 × 2000: przechodzi. Ta sama przy przejściu 580 mm: uwaga
   z brakującymi 20 mm (+ zapas).
2. Wysoki słupek 600 × 2600 × 600 w pokoju z sufitem 2650: przekątna √(600² + 2600²) ≈ 2668 mm — uwaga „nie postawisz”, z liczbami.
   Przy suficie 2700 — bez uwagi.
3. Ta sama szafka pod obniżeniem sufitu: liczy się sufit nad jej miejscem, nie sufit bazowy pokoju.
4. Szafka wąska i głęboka 400 × 2600 × 800 przy suficie 2650: przez tył √(800² + 2600²) ≈ 2720 — nie, na bok
   √(400² + 2600²) ≈ 2631 — tak; wynik wskazuje obrót na bok.
5. Pokój bez drzwi na planie i szafka wisząca — bez uwag. Zmiana wysokości szafki lub sufitu od razu zmienia wynik.
6. Uwaga nie blokuje zamówienia ani pliku Kornera; po zapisie i wczytaniu wynik ten sam w obu buildach.
