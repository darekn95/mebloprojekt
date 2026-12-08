# MebloProjekt — decyzje użytkownika z rozmowy 8 grudnia 2026

**Dla Claude’a:** użytkownik prosi o przeczytanie tego pliku i potwierdzenie z nim zakresu przed włączeniem poniższych zmian do Twojej gałęzi lub do `main`. To zapis jego decyzji produktowych, nie polecenie scalenia. Nie wysyłano osobnej wiadomości w Claude w sprawie tego przekazania.

## Makieta i plan

1. **Szybkie przełączanie ścian.** W Makiecie szczegółowej poprzednia/następna ściana ma być pod ręką przy „Ciąg”. Jedno kliknięcie zmienia widok i edytowany ciąg w aktualnym pomieszczeniu. Bez przechodzenia przez „Wszystkie ciągi” i ręcznego klikania szafki.
2. **Rodzaj zabudowy poza nagłówkiem rysunku.** Usuń „Kuchnia”, „Szafa (bez blatu)” i „Wolnostojąca” spod nagłówka ściany/ciągu. Kontrolki zostają w karcie „Szafka” jako osobne ustawienie z jasnym opisem: działa na cały ciąg i może zmienić wspólny blat. Nie zmieniaj znaczenia opcji.
3. **Wymiary ścian zgodne w planie i widoku zabudowy.** Wykorzystaj wymiary, które już są w starszych projektach przy ciągach. Przykład: Ściana 1 ma 3006 mm i wysokość 2435 mm, Ściana 2 ma 2595 mm i brak wpisanej wysokości. Brakującej geometrii nie zgaduj. Powiązanie z konkretną ścianą, nie dopasowanie po samej nazwie.
4. **Jeden sufit bazowy dla pomieszczenia.** Puste ściany dziedziczą bazę, ale nie obniżenia z sąsiedniej ściany. Na jednej ścianie może być kilka niezależnych obniżeń (np. lewe i prawe, z pełną wysokością pośrodku). Każde ma położenie, długość, głębokość i wysokość od podłogi. Sprawdzaj najniższą wysokość faktycznie nad szafką; nie przycinaj jej i nie zmieniaj formatek automatycznie.
5. **Sufit czytelny na rysunku.** Pozioma kreska i krótkie ukośne kreski powyżej. W elewacji planu oznacz też schodki lokalnych obniżeń.

## Ustalenia przekazane wcześniej w trakcie tej rozmowy

- Gdy gniazdko koliduje z pełnymi plecami HDF lub twardymi, pokaż ostrzeżenie i przycisk „Dodaj otwór w plecach”. Dopiero na klik zapisz wymiary i położenie otworu do wycięcia przy montażu. Otwór usuwa wyłącznie kolizję z plecami, jeśli rzeczywiście mieści gniazdko; osobno sprawdź bryłę sprzętu i gniazdko z wtyczką, w tym lodówkę, piekarnik i mikrofalę. Użyj wymiarów modelu lub rzeczywistego pomiaru, nie stałego odstępu. Osobno potraktuj dostęp i wentylację. Bez rysunku instalacji i bez wycięcia w CSV Kornera.
- W „Wycięciach i kolizjach” (także w Makiecie szczegółowej, nie tylko Technicznym) zachowaj obecne tylne wycięcia narożne i dodaj „Otwór w dowolnym miejscu”. Użytkownik wybiera formatkę, położenie i wymiary. Otwory ręczne oraz dodane przyciskiem z ostrzeżenia są na tej samej liście. Sprawdzaj, czy otwór mieści się w płycie i usuwa kolizję. To odrębny zakres, niezaimplementowany w tej gałęzi przez GPT.

## Kolejne doprecyzowanie

- W Makiecie szczegółowej obok „Szafka” dodaj takie same strzałki jak przy „Ciąg”. Poruszają się po szafkach aktualnego zakresu rysunku; bez zmiany pomieszczenia. Nie dodawaj strzałek przy pomieszczeniach.
- **Przed kolejnym demem HTML:** zmniejsz szerokość rysunkowego pasa ściany za meblami w rzucie z góry o 20% (100 → 80 jednostek rysunku). Lico i faktyczne wymiary projektu bez zmian. Kreskowanie sufitu dwa razy gęstsze, ta sama wysokość i położenie linii.

- Na pustym planie wyraźny zielony przycisk „Wczytaj wymiary z projektu”. Podgląd pokazuje znane ściany razem; zapisane narożniki pozwalają wstawić połączone odcinki z zachowaniem długości. Nie dorysowuj nieznanego obrysu, nie łącz niezależnych ścian z automatu i nie przyjmuj brakującej wysokości bez decyzji. Przy jednej znanej wysokości można jej użyć jako bazy dla ścian bez własnej wysokości.

## Kolejne doprecyzowanie: najpierw obrys, potem szczegóły

- Pierwszy widok to cały rzut z góry 2D. Na otwartym szkicu nie pokazuj otworów, ścianek, punktów ani formularzy przesuwania ciągów. Po domknięciu nadal najpierw widać całe pomieszczenie; kliknięcie konkretnej ściany otwiera jej elewację i ustawienia. Powrót do rzutu chowa szczegóły.
- W trakcie ruchu myszą, także podczas trzymania przycisku, pokazuj następny odcinek i jego długość. Narożniki można przeciągać również po domknięciu; nie zapisuj ruchu, który nakłada narożniki lub wprowadza nowy błąd geometrii.
- Można dodać np. ścianę 3 po długości i kierunku, bez znajomości X/Y. Dokładne współrzędne są opcją zaawansowaną. Nie zamykaj automatycznie dwóch prostopadłych boków trzecią ukośną ścianą: użytkownik może dodać bok, jawnie domknąć prostokąt albo osobno potwierdzić skos.
- Podpisy na rzucie: nazwa ściany nad jej wymiarem, po stronie zewnętrznej (nie między meblami a ścianą). Pole długości pokazuje aktualny wymiar po zmianie i zapisie. Wpisanie odcinka wracającego do startu domyka obrys bez tworzenia zdublowanego narożnika.

### Podpowiedzi kąta i domknięcia w rzucie (2026-12-08)

- W trakcie rysowania mocniejsze przyciąganie liczy kąt 90° względem poprzedniej ściany, także obróconej, a nie od osi ekranu. Podwójne kółko pokazuje złapany kąt, a przerywana prowadnica pojawia się, gdy nowy narożnik jest wyrównany do startu; równa długość sama w sobie nie wystarcza. Daleko od magnesu nadal można rysować skosy.
- Po kliknięciu narożnika na prowadnicy można kliknąć punkt startowy i dorysować ostatni bok. „Domknij prostokątem” zostaje jako zielony skrót.
- „Zapisz plan” na górze po prawej od „Zamknij bez zapisu”. Rzut szafek bierze kolory płyt, elewacja kolory frontów, blat kolor materiału używany przez rysunek.
- Przed wdrożeniem do głównej wersji potwierdzić zakres z użytkownikiem. Nie scalano do main.

### Orientacja i czytelność rzutu

- Na rzucie z góry obrót w lewo i w prawo o 90° oraz powrót do domyślnego ułożenia. To jedynie orientacja widoku: współrzędne, kolejność i nazwy ścian, montaż mebli i kolizje są bez zmian.
- Szafki górne zachowują własny kolor i przerywany obrys opisany w legendzie, żeby można było odróżnić je od dolnych i słupków, także gdy mają ten sam dekor.
- W rzucie blat ma przykrywać szafki dolne jak na rysunku: ciemniejsza, półprzezroczysta powierzchnia w kolorze materiału, z widocznymi pod spodem podziałami. Szafki górne pozostają widoczne nad blatem. Razem ze ścianą obraca się jej zabudowa, nie tylko podpis.
