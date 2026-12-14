# Audyt po PR #65 — start: drzwi i Plan
Baza: `d71fed31f45588c34799068ce27e44a757d007e1`. Cel: do 100 różnych odtworzonych przypadków, nie liczba wykonanych kontroli. Bez zmian na main.
**Stan roboczy:** 2 potwierdzone w obu wersjach webowych. Poprawki są sprawdzone celowanymi regresjami; trwa szersza weryfikacja zgodnie z KONTROLA.md. Ten zapis nie jest gotowym kodem do scalenia.

| ID | Reprodukcja | Stan |
|---|---|---|
| DR65-01 | Utwórz otwór 90 mm, wybierz zawiasy, szerokość skrzydła zostaw pustą. Przed poprawką formularz przyjmuje skrzydło 90 mm pomimo progu 100 mm wymaganego przez odczyt. | Regresja celowana: blokada z podpowiedzią powiększenia otworu lub pozostawienia go bez skrzydła. |
| DR65-02 | Dwa otwory na jednej ścianie (680 mm, szczelina między nimi 30 mm), obie opaski włączone, stary tryb zasięgu 60 mm. Plan nie ostrzega o nakładaniu obrysów. | Regresja celowana: ostrzeżenie o nakładaniu się obrysów; brak tego ostrzeżenia po wyłączeniu jednej opaski. |

[Propozycje ulepszeń są osobno](PROPOZYCJE_ULEPSZEN_GPT.md) i nie zwiększają licznika błędów.
