# Audyt po PR #65 — start: drzwi i Plan
Baza: `d71fed31f45588c34799068ce27e44a757d007e1`. Cel: do 100 różnych odtworzonych przypadków, nie liczba wykonanych kontroli. Bez zmian na main.
**Stan roboczy:** 7 potwierdzonych w obu wersjach webowych. Poprawki są sprawdzone celowanymi regresjami; szersza weryfikacja trwa zgodnie z KONTROLA.md. Ten zapis nie jest gotowym kodem do scalenia.

| ID | Reprodukcja | Stan |
|---|---|---|
| DR65-01 | Utwórz otwór 90 mm, wybierz zawiasy, szerokość skrzydła zostaw pustą. Przed poprawką formularz przyjmuje skrzydło 90 mm pomimo progu 100 mm wymaganego przez odczyt. | Regresja celowana: blokada z podpowiedzią powiększenia otworu lub pozostawienia go bez skrzydła. |
| DR65-02 | Dwa otwory na jednej ścianie (680 mm, szczelina między nimi 30 mm), obie opaski włączone, stary tryb zasięgu 60 mm. Plan nie ostrzega o nakładaniu obrysów. | Regresja celowana: ostrzeżenie o nakładaniu się obrysów; brak tego ostrzeżenia po wyłączeniu jednej opaski. |

| DR65-03 | Zapisz drzwi „70”, ponownie otwórz i zmień na „80”. Zostają stare szerokości 745/780/850; ręczne i domyślne pola są po wczytaniu traktowane jednakowo. | Zapis pochodzenia każdego pola. Nowe domyślne 845/880/950; osobno sprawdzone zachowanie ręcznych 834 mm po zmianie rozmiaru. |
| DR65-04 | Otwór przy narożniku albo tuż pod sufitem: opaska 60 mm nie mieści się na licu, ale Plan po cichu skraca jej widoczny zakres. | Ostrzeżenie ze stroną i brakującym wymiarem; dokładny styk i brak opasek nie zgłaszają błędu. |
| DR65-05 | Wybierz rodzaj „Gniazdko” i bez zatwierdzenia zapisz Plan. Szkic znika bez ostrzeżenia, mimo że rozpoczęto dodawanie. | Wybór rodzaju uruchamia szkic, który trzeba dodać albo odrzucić. |
| DR65-06 | Otwórz edycję punktu na 2200 mm, wpisz 2500 i kliknij Anuluj. Zapisany punkt jest nadal na 2200, ale odrzucone 2500 przechodzi do nowego elementu. | Anulowanie zeruje formularz dodawania; zapisany punkt zostaje bez zmian. |
| DR65-07 | Wpisz wysokość ściany 2435 mm i kliknij „Zapisz plan” zamiast „Ustaw wysokość”. Zapis zachowuje 2600 mm bez ostrzeżenia. | Zatwierdzenie albo anulowanie przed zapisem i zmianą ściany; test zachowania i zapisania wyniku. |

**Weryfikacja obejmująca każdy przypadek:** odtworzone przed zmianą i zaliczone próby po poprawce na obu buildach. Szersza seria Planu dla migawki z DR65-01…06: po 45 pakietów i 515 kontroli bez błędów; DR65-07 osobno: próba docelowa, zależności prostokąta i synchronizacja z rysunkiem. To nie jest jeszcze pełna weryfikacja wydania.

**Następny priorytet użytkownika:** klocki w Makiecie szczegółowej. Najpierw porównanie zielonych 1–4 z przeciąganiem i kliknięciem; sprawdzamy również miejsce upuszczenia, podział kolumn i to, czy pozostałe wyposażenie zostaje. Przypadku poprawianego w #55 nie liczymy ponownie, chyba że jest odtwarzalna regresja lub inny przypadek.

[Propozycje ulepszeń są osobno](PROPOZYCJE_ULEPSZEN_GPT.md) i nie zwiększają licznika błędów.
