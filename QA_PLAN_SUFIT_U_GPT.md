# Plan pomieszczenia: test obniżonego sufitu w U

Wersja Claude’a: `69190c649cefe53999d2ef064ab03349ec7e5d01`. Sprawdzone przez interfejs w Chromium na lokalnej kopii `standalone.html` z włączonym `MP_PLAN_TEST`. Nie jest to weryfikacja publikacji na Pages ani artefaktu na claude.ai. Kod aplikacji bez zmian.

## Przykład użytkownika i wynik

1. Narożniki XY w mm: (0,0), (4000,0), (4000,3600), (0,3600). Zamknij obrys. Wysokość każdej ściany 2600 mm.
2. W „Ścianki i elementy techniczne” wybierz „Obniżenie sufitu”. Każdy odcinek: sufit 2300 mm od podłogi, zasięg 600 mm w głąb (przykładowy wymiar, nie pomiar), odstęp od krawędzi 0 mm. Ściana 1: szerokość 4000 od lewej; ściana 2: 1000 od lewej; ściana 4: 1000 od prawej. Ściana 3 bez obniżenia.
3. Suma trzech pasów po odjęciu dwóch nakładających się narożników to 2,88 m² z 14,4 m², czyli 20%. Rzut pokazuje trzy odcinki; z przodu ścian 1, 2 i 4 mają 300 mm wysokości i odpowiednio 4000, 1000 i 1000 mm szerokości. Ściana 3 jest pełnej wysokości. Zapis i odświeżenie zachowują wszystkie odcinki.
4. Szafki testowe szer. 450, gł. 560, bez cokołu i blatu: na ścianie 1 szafka H=2400 na pozycji 1700 mm; na ścianie 2 ciąg od 775 mm od lewej z dwiema szafkami H=2400 o zakresie 775–1225 i 1225–1675; na ścianie 4 szafka H=2290, 775 mm od prawej. Ostrzeżenie o kolizji jest dla szafki na ścianie 1 i tej wystającej częściowo poza granicę 1000 mm na ścianie 2. Druga na ścianie 2 i niższa na ścianie 4 nie dostają ostrzeżenia o kolizji. Odrębna informacja o różnicy sufitu dla szafek z blendą to nie kolizja.
5. Lokalny pas nie nadpisuje wspólnego sufitu ciągów 2600 mm. Nie zakładać, że lokalne obniżenie automatycznie skróci blendę albo formatkę do sufitu.

## Odtworzone błędy i braki

| ID | Odtworzenie i wynik | Proponowana poprawka / test |
|---|---|---|
| PLAN-U-01 | W powyższym obrysie dodaj na ścianie 3 pas szer. 450, zasięg 5000 mm. Program zapisuje go bez ostrzeżenia o wyjściu poza obrys, chociaż pokój ma 3600 mm w tym kierunku. W teście niepoprawna strefa dodatkowo oznaczyła szafkę „Poza pasem” jako kolidującą. | W zamkniętym obrysie sprawdzać cały wielokąt pasa, także przecięcia krawędzi przy wklęsłym pokoju. Podświetlić fragment poza pokojem i zablokować zapis geometrii do poprawy. Test 5000/3600 i kontrolny mieszczący się pas. |
| PLAN-U-02 | Przełącz na 3D przed i po usunięciu wszystkich trzech obniżeń (nie zmieniając wysokości ścian). Zawartość rysunku SVG jest identyczna. Rzut i elewacja pokazują obniżenia. | Pokazać spód i pionowe czoło pasa w 3D albo wyraźnie oznaczyć, że 3D nie pokazuje sufitu. |
| PLAN-U-03 | Przy pasie głównym na 2300 ustaw odcinek ściany 2 na 2200. Pasy pokrywają się w kwadracie 600×600 mm w narożniku. Można je zapisać; nie ma komunikatu, jaką wysokość ma strefa wspólna. Kontrole szafek już liczą oba pasy niezależnie. | Ustalić i pokazać regułę, np. najniższy sufit wygrywa; jednoznaczne rzuty i jeden komunikat kolizji na element z podaniem prześwitu. Jeśli różnica przypadkowa, zaznaczyć konflikt i umożliwić wyrównanie. |
| PLAN-U-04 | Odcinek jest na liście elementów ściany, ale ma tylko „Usuń element”. Zmiana wymiaru wymaga usunięcia i dodania od nowa. | Edycja istniejącego obniżenia w tych samych polach bez zmiany identyfikatora; wspólny krok Cofnij dla całego pasa. |

## Kolejność rozwoju

1. Najpierw geometria (PLAN-U-01) i jednoznaczne wskazanie efektywnego sufitu; nie wyliczać zmian produkcyjnych z niepoprawnego planu.
2. Narzędzie „Pas sufitu”: wybierz ścianę główną, długości nawrotów wzdłuż ścian i niezależną głębokość w głąb. Podać można różnicę od sufitu (np. 300 mm) albo wysokość od podłogi. Na rzucie i elewacjach pokazać jedną połączoną strefę z etykietą 2300, resztę jako 2600.
3. Dopiero potem opcjonalne stosowanie lokalnego prześwitu do szafek i blend, z podglądem wpływu na formatki przed zatwierdzeniem. Jeśli jedna szafka stoi w obu strefach: do sprawdzenia dopasowania przyjąć niższą wysokość nad jej rzeczywistym obrysem, nie wysokość całej ściany.
