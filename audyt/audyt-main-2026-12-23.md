# Audyt MebloProjektu z 23 grudnia 2026

Baza `c2592748dd3e4a6c68712940e9d0f98d4b1c41bf`, po scaleniu #80. Gałąź robocza `gpt/audyt-main-2026-12-23`. Testy webowe na fikcyjnych danych. Bez publikacji na Pages.

## Reprodukcje przed poprawkami

- A23-01. W technicznym „+ szuflada” przy TANDEMBOX 65 kg TIP-ON ze wspólną NL 650 dodaje V-BOX ze zwykłym uchwytem. Obie wersje. Makieta również rozróżniała przy dodawaniu tylko DXS i V-BOX. Test `audyt-dodaj-szuflade-system`.
- A23-02. W komodzie głębokiej na 700 mm przy V-BOX i TANDEMBOX 65 kg bez ręcznej NL obie prowadnice dostają 650 mm. Nieistniejąca V-BOX 650 trafia też do okuć i opisu wiercenia. TANDEMBOX N w takiej komodzie dostaje 600 zamiast 550 mm, a w zbyt płytkiej szafce automat potrafi wziąć rozmiar spoza katalogu. Test `audyt-nl-katalog-auto`.
- A23-03. W kolumnie V-BOX z DXS-3D wspólna lista proponuje 270 mm. Wybranie tej wartości powoduje od razu błąd niedostępnej prowadnicy DXS. Indywidualne 270 dla V-BOX jest prawidłowe. Obie wersje. Test `audyt-nl-wspolna-lista`.
- A23-04. Po zastosowaniu profilu do docięcia na całe pomieszczenie szafka z tym samym modelem traci cenę 70 zł, długość 2500 mm, grubość blachy 1 mm i odsunięcia 30/50 mm. Profil znika z zamówienia. Obie wersje. Test `audyt-zakres-zachowaj-profil`.
- A23-05. W rozkroju przy jednym dekorze z formatami 2400 × 1200 i 2800 × 2100 kliknięcie „+ mam własny kawałek tej płyty” otwiera dwa formularze. Obie wersje. Test `audyt-rozkroj-formularz-arkusz`. Wspólna pula kawałków tej samej płyty ma pozostać bez zmian.

## Przebieg przed poprawką

Test startowy na bazie przeszedł na obu wersjach (po 71 kontroli). Dwie serie przekrojowe obejmowały 214 uruchomień, razem 4096 kontroli, bez błędów w istniejących scenariuszach. Pięć nowych testów odtworzyło usterki na bazie. Po A23-05 od 21:43:51 do zakończenia ziarna 97 na standalone minęło 914,69 s aktywnych udanych prób po odjęciu przerwy między seriami, bez sumowania równoległych czasów.

## Poprawki

1. Tryb techniczny i makieta dziedziczą pełny wariant szuflady. Nowa szuflada z otwieraniem PUSH ma wyłączony uchwyt.
2. Automat liczy NL dla konkretnego systemu i klasy. W przypadku mieszanym okucia i wiercenia pokazują odpowiednio 600 oraz 650 mm. W zbyt płytkiej szafce program zgłasza brak miejsca.
3. Kolumna pokazuje długości wspólne. Indywidualna lista nadal dopuszcza 270 mm dla V-BOX. Wartość spoza listy w starym projekcie pozostaje widoczna.
4. Ponowny wybór identycznego modelu zachowuje parametry. Test odczytuje z wyceny 516 mm i 70 zł.
5. Format arkusza rozróżnia formularze. Własne kawałki tej samej płyty są nadal wspólne.

## Dodatkowe kontrole

`testy/audyt-a23-macierz.mjs` powtarza na danych fikcyjnych cztery zestawy niezależnych kontroli.

- 1500 rozkrojów, 20 292 ułożone formatki, 5956 arkuszy oraz 4016 sztuk za dużych dla danego arkusza. Zgodność ilości, obrotu i wymiarów, granice arkusza, odstępy 3 mm oraz zasadność odrzuceń.
- 120 projektów po pięć kopii pomieszczeń. Powiązania planu po zapisie, liczba szafek i ciągów do produkcji, jeden wybrany wariant na grupę.
- 1200 prób zmiany prowadnic dla ciągu, pomieszczenia lub projektu. Powtórzenie nie zmienia projektu ani innych wariantów.
- 10 × 10 par wariantów prowadnic przy 15 głębokościach korpusu. Sprawdzenie wartości auto i części wspólnej list katalogowych.

## Kontrola wersji

- SHA-256 `szafki.jsx` — `b7e93ac68857ee37fd1d9423808e9e1957de04edd1b3a2e008a164e6601215f6`.
- SHA-256 `standalone.html` — `a4c19739e5b0327e282d721fdfe53b7b146bf89d4a5b68491ca5974921d6eba9`.
- Trwa pełny przebieg na obu wersjach. Gałąź robocza, bez PR i bez scalenia.
