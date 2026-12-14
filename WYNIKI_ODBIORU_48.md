## Wyniki na migawce 48a

Źródło i obie binarne wersje HTML zamrożono przed odbiorem. Wersje testu: artefakt i standalone; żadnej publikacji.

| Plik | SHA-256 |
|---|---|
| szafki.jsx | `de7395d8a6152531aabc7bf6dfcc6a6b89d6ba32da4421b20b4d9d3d361b81ba` |
| standalone.html | `57d131632889a40d30c64e466f9f7a8fc75e4f0eef2546f57cb7a90c467a23a9` |
| artefakt | `10e79a858aa13079894fde56085a32134264bab58c2278da7bd46d37ff0c482a` |

### Regresja repozytorium i macierz szuflad

| Wersja uruchomienia | Pakiety OK | Niepróbowane/przerwane | Niezaliczone | Kontrole OK | Macierz (układy zaliczone / 317) | Niezaliczone pakiety macierzy |
|---|---:|---:|---:|---:|---:|---:|
| Artefakt | 342 / 342 | 0 | 0 | 7583 | 317 / 317 | 0 |
| Standalone | 342 / 342 | 0 | 0 | 7583 | 317 / 317 | 0 |

W liczbie przebiegów są starsze pakiety z nieprzełączalnym adresem (53 rozpoznanych); uruchomienie z inną flagą nie zmienia ich buildu. Weryfikuj je według adresu. Macierz rozłożona na 32 części bez wyłączania przypadków. Limit czasu sam nie dowodzi regresji.

### Próby dodatkowe

| Próba | Artefakt | Standalone |
|---|---|---|
| Prowadnice z PR #60 | OK (5) | OK (5) |
| Audyt pozycji wierceń | OK (209) | OK (209) |
| Plan wierceń (dedykowany test własnego buildu) | OK (12) | OK (12) |
| Formatki | OK (66) | OK (66) |
| Cofnięcia półek | OK (2) | OK (2) |
| Mała kopia: audyt projektu | OK (4) | OK (4) |
| Mała kopia: import/zapis/PDF/CSV | OK (6) | OK (6) |
| Losowe edycje | OK (66) | OK (66) |
| Losowe zabudowy z AGD | OK (99) | OK (99) |
| Plan ↔ główny rysunek | OK (31) | OK (31) |

Losowe edycje: seedy `11, 23, 37`; zabudowy z AGD: `119, 237, 381, 499, 633, 809, 971, 1103, 1259, 1409`. Liczby w tabeli oznaczają sprawdzenia, nie liczbę błędów.

### Odtworzenie

Z checkoutu commita kodu `e4e8c8af95d0ee718021bea8a6033d0158420b72` odtwórz dwa buildy według `testy/README.md` i `KONTROLA.md`. Porównaj ich sumy z tabelą; jeśli generator wstawia metadane środowiska, sprawdź źródło i treść wygenerowanego kodu osobno. Po uruchomieniu serwerów testowych użyj `bash testy/pelny.sh /tmp/odbior-art` i `STD=1 bash testy/pelny.sh /tmp/odbior-std`. Kody wyjścia i wpisy BLAD sprawdzaj łącznie. Mapę celowanych prób zawiera `AUDYT_DRZWI_PLAN_GPT.md`. Nie zastępuj wersji głównej ani danych użytkownika.

Dostępna kopia ma 1 szafkę i 1 pokój. To nie jest brakujący pełny zapis „kuchnia test 1” (20 szafek, 4 pokoje). Pliku i logów z treścią prywatną nie publikujemy. Próby na kopii nie zastępują odbioru pełnego projektu.

Regresja N348 znaleziona przy sprawdzaniu pierwszej wersji napraw: przejście z Półek do pola głębokości w Makiecie nie otwierało karty Szafka. Test kontrolny na bazie był zielony. Usunięto zależność zmiany karty od stanu zapamiętanego w nasłuchu; czyszczenie starych ramek i klocka pozostało. To korekta pakietu, a nie dodatkowy przypadek z audytu.
