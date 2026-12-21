# Audyt wariantów pomieszczenia — 20 grudnia 2026

Gałąź `gpt/warianty-pomieszczenia`. Testowany kod: `d5e45c1586b15e1fd7ab8672cb4d93021bec9b20`. Bez scalenia i publikacji. Użyto danych syntetycznych, bez wysyłania zamówień do dostawcy.

## Odtworzone i naprawione

1. **Ręczna cena płyty znikała z wyceny.** Zmiana koloru pleców HDF w niewybranym wariancie zmieniała globalną etykietę materiału, więc wcześniej zapisana cena nie pasowała do nowego klucza. Próba: 2197,14 zł zmieniało się na 2045,14 zł mimo niezmienionego składu zamówienia. Kontekst etykiet i uwag obejmuje tylko właściwe warianty. Test: `testy/warianty-pomieszczenia.mjs`.
2. **Cena innego modelu zawiasu mogła przejść między wariantami.** Cena zawiasu nakładanego 199 zł była użyta dla dwóch wpuszczanych (398 zł). Program rozpoznaje współczesne klucze okuć niezależnie od zakresu, ale do wyceny bierze wyłącznie okucia wybranego układu. Test: `testy/warianty-wycena-okucia.mjs`.
3. **Dwa niezależne wybory wariantu miały tę samą etykietę po dołączeniu projektów z kuchniami o tej samej nazwie.** Selektory w wycenie są rozróżnione bez zmieniania nazw rysunków ani łączenia grup. Kontrole obejmują dołączenie, cofanie, ponawianie i usunięcie wybranego wariantu. Test: `testy/warianty-polaczenie.mjs`.

Niezależnie od tych usterek poprawiono też zapis dokumentacji na GitHubie: przywrócono pełne `SLOWNIK.md` oraz `BLEDY.md`. Zgodność całego drzewa końcowego GitHub z lokalnym drzewem potwierdzono.

## Sprawdzenia końcowe

Próba w Chromium: 1–3 niezależne grupy wariantów, dodatkowe zwykłe pomieszczenia, zmienne wymiary, materiały i fronty. W różnych przebiegach kontrolowane są: oddzielna wycena pomieszczenia i całego projektu, kopia oraz niezależny wybór, skład migawki zamówienia albo zawartość wydruku PDF.

| Wersja | Scenariusze | Sprawdzenia | Aktywny czas bez nowego błędu | Zweryfikowane odcinki |
| --- | ---: | ---: | ---: | ---: |
| Artefakt | 117 | 1834 | 624.0 s | 429.7 + 194.4 s |
| Standalone | 121 | 1891 | 619.6 s | 429.0 + 190.6 s |

Do wyniku wliczono wyłącznie potwierdzone aktywne próby po ostatniej naprawie. Przerwę środowiska pominięto; po wznowieniu testowano kolejne układy na tym samym kodzie.

Na obu wersjach zielone także testy pomieszczeń, Planu, wyceny i PDF, rozkroju i odrzuconych formatek, Kornera oraz szuflad za drzwiami. To testy obszaru, nie pełne testy wydania.
