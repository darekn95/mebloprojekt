# Audyt MebloProjektu z 23 grudnia 2026

Baza `c2592748dd3e4a6c68712940e9d0f98d4b1c41bf`, po scaleniu #80. Gałąź robocza `gpt/audyt-main-2026-12-23`. Testy webowe na fikcyjnych danych. Bez publikacji na Pages.

## Reprodukcje przed poprawkami

- A23-01. W technicznym „+ szuflada” przy TANDEMBOX 65 kg TIP-ON ze wspólną NL 650 dodaje V-BOX ze zwykłym uchwytem. Obie wersje. Makieta również rozróżniała przy dodawaniu tylko DXS i V-BOX. Test `audyt-dodaj-szuflade-system`.
- A23-02. W komodzie głębokiej na 700 mm przy V-BOX i TANDEMBOX 65 kg bez ręcznej NL obie prowadnice dostają 650 mm. Nieistniejąca V-BOX 650 trafia też do okuć i opisu wiercenia. TANDEMBOX N w takiej komodzie dostaje 600 zamiast 550 mm, a w zbyt płytkiej szafce automat potrafi wziąć rozmiar spoza katalogu. Test `audyt-nl-katalog-auto`.
- A23-03. W kolumnie V-BOX z DXS-3D wspólna lista proponuje 270 mm. Wybranie tej wartości powoduje od razu błąd niedostępnej prowadnicy DXS. Indywidualne 270 dla V-BOX jest prawidłowe. Obie wersje. Test `audyt-nl-wspolna-lista`.
- A23-04. Po zastosowaniu profilu do docięcia na całe pomieszczenie szafka z tym samym modelem traci cenę 70 zł, długość 2500 mm, grubość blachy 1 mm i odsunięcia 30/50 mm. Profil znika z zamówienia. Obie wersje. Test `audyt-zakres-zachowaj-profil`.

- A23-05. W rozkroju przy jednym dekorze z formatami 2400 × 1200 i 2800 × 2100 kliknięcie „+ mam własny kawałek tej płyty” otwiera dwa formularze. Obie wersje. Test `audyt-rozkroj-formularz-arkusz`. Wspólna pula kawałków tej samej płyty ma pozostać bez zmian.

## Przebieg

Test startowy na bazie przeszedł na obu wersjach (po 71 kontroli). Trwa przegląd kolejnych sekcji. Powyższe przypadki są na tym etapie celowo odtwarzane na niezmienionym kodzie.
