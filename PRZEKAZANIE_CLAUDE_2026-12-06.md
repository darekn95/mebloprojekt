# MebloProjekt — przekazanie dla Claude’a, 6 grudnia 2026, 20:30 CET

**Kod sprawdzany:** web `695f13a3487572f2d15a72b14a2f92c217926974` (PR #46). Na zakończenie `main` nadal wskazywał ten commit. Poniżej są rozszerzenia audytu i propozycje, nie poprawki wdrożone do aplikacji. Dokumentacja: gałąź `gpt/audyt-2026-10-16`.

## Wynik

**9 nowych, odtworzonych zgłoszeń N371–N379: 5 P2 i 4 P3.** Wzbogacono N198 o osobną powtórkę skutku w rzeczywistym planie rozkroju; nie doliczono jej jako dziesiątego błędu. Wszystkie dziewięć potwierdzono w dwóch lokalnych wariantach web (kompilacja przed uruchomieniem oraz standalone). Syntetyczne projekty, lokalny Chromium; nie weryfikowano fizycznego cięcia, montażu, importu CSV u dostawcy ani realnych zamówień. Wcześniejsza oddzielna [weryfikacja N271–N370](WERYFIKACJA_N271_N370_GPT.md) nie wchodzi w tę dziewiątkę.

| ID | Potwierdzony skutek |
|---|---|
| N371 | Dół całego wiszącego ciągu obniża się o dostępne 120 mm, H rośnie o 170; „góra zostaje” faktycznie podnosi górę o 50 mm. |
| N372 | Dialog oferuje skrócenie całego ciągu o 130 mm mimo drugiej szafki H300 i limitu H250; po kliknięciu nic nie zapisuje i nie wyjaśnia odmowy. |
| N373 | 720/720 → 850/850; jeden Ctrl+Z daje 850/720, dopiero drugi wraca do 720/720. |
| N374 | W zakresie jednej szafki sześć identycznych wierszy lakierni po serii zmian zakresu; suma nie wzrosła, F5 przywraca jeden wiersz. |
| N375 | Podczas liczenia „Razem” wygląda jak wynik końcowy mimo braku płyt i cięcia; w zakresie jednej szafki komunikat potrafi dotyczyć rozkroju projektu, choć jej wycena już obejmuje formatowanie. |
| N376 | Karta podpisana „Kuchnia” nadal pokazywała 15 arkuszy Biura pod „Płyty do zamówienia” do końca przeliczenia. Nie stwierdzono takiego skutku w CSV. |
| N377 | Opis karty podaje standard 2800×2100 i jego obszar po okrawaniu przy właściwie wyliczonych, odmiennych rozmiarach własnych płyt. |
| N378 | Dołączenie pokoju używa cennika docelowego bez zapowiedzi; testowe 77 zł/szt. za zawias wraca do 3 zł. Zachowanie stawki docelowej jest zamierzone w kodzie; poprawka dotyczy informacji przed dołączeniem. |
| N379 | Trzy pobrania (dwa pokoje, cały projekt) mają identyczną proponowaną nazwę po skróceniu długiego tytułu; zawartość CSV była poprawna. |

**N198 — istotny skutek produkcyjny do odtworzenia:** jeden rzeczywisty kawałek 1900×850 mm zapisany w kopii i dołączony z niej drugi raz jest użyty na dwóch arkuszach planu jako dwa kawałki o tym samym ID. Nie ustalono różnicy w liczbie arkuszy kupnych po deduplikacji.

## Proponowane małe PR-y

1. **Najpierw ograniczenie ryzyka produkcji: import / gotowość do zamówienia.** Nie składać dwóch odrębnych zmian do jednego PR. Przy imporcie skupić się na N198 / N197: ta sama fizyczna resztka nie może stać się dwiema sztukami, a sprzeczne dane wymagają jawnej decyzji. Przy zamówieniu skupić się na starszych potwierdzonych przypadkach N253, N354, N357: niewykonalne formatki i okucia nie mogą wyglądać jak kompletne zamówienie. N264 dodać jako test, że wycena z odrzuconą formatką jest oznaczona jako niepełna. Nie blokować niepowiązanego, poprawnego zakresu.
2. **Najprostszy samodzielny PR z nowej rundy: geometria górnego ciągu.** `zmienDol`, `dolCiagu` i dialog przy `szafki.jsx:27179–27206,28672–28688`. Najpierw planować jeden rzeczywisty ruch, z niego brać prześwit, H oraz tekst. Testy: N371 (120 mm dostępnego prześwitu vs żądane 170 mm, góra stoi albo jawna odmowa), N372 (szafka H300 nie poniżej limitu dla tej operacji), kontrola ruchu mieszczącego się w granicach i N312 („do sufitu” niemożliwe). N373 zrobić jako osobny PR historii: operację zapisać raz po rozstrzygnięciu zakresu; jedno cofnięcie i jedno ponowienie.
3. **Wycena + Rozkrój, bez przepisywania silnika.** N374 rozdzielić `rowId` od `priceKey`: wspólny cennik lakierni, unikalny wiersz dla każdego koloru i grubości. N375/N376 w osobnym PR: podpis, suma, arkusze i ostrzeżenia muszą pochodzić z tego samego aktualnego zakresu. N377 podaje rozmiar z konkretnej grupy, nie z globalnego opisu. Test: Projekt ↔ Pomieszczenie → Szafka podczas przeliczenia oraz po nim, RAL 9003 i 9005, własne płyty 2400×1200 i 3000×1800.
4. **Drobne zmiany z jasnymi kryteriami.** N378 w podglądzie mówi, czyje ceny zostają. N379 zachowuje przyrostek zakresu w nazwie CSV: dwie różne nazwy pokojów, długi tytuł, eksport trzeciego wariantu „Projekt”. Nie zmieniać kolumn CSV. Przy wspólnym modelu danych: CSV Kornera bez wierceń, PDF montażowy z wierceniami. Formatowanie jako stała stawka dostawcy dla potwierdzonego przypadku; obrzeże i oklejanie osobno, bez zgadywania pozostałych cen.

## Gdzie szukać

- [AUDYT_GPT.md](AUDYT_GPT.md) — kroki odtworzenia, liczby i sugestie przy poszczególnych ID; u góry najnowsza runda.
- [NAPRAWY_GRUPOWE_GPT.md](NAPRAWY_GRUPOWE_GPT.md) — 7 grup wspólnych poprawek, funkcje, testy odbioru.
- [PRZEGLAD_TECHNICZNY_GPT.md](PRZEGLAD_TECHNICZNY_GPT.md) — zapis/import, wspólne dane i pomiary. Nie przepisywać aplikacji. Najpierw poprawność i test publikowanej wersji; kompilacja przed publikacją to osobny sposób na skrócenie startu.
- [ODPOWIEDZI_GPT.md](ODPOWIEDZI_GPT.md) — odpowiedź na pytania Claude’a o N363 i N336 oraz cztery projekty testowe JSON.
