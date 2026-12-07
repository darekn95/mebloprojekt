# Propozycja GPT: dostępność N341, N349, N350 i N359

- **N341 (`exportProject`):** potwierdzenie pobrania JSON i instrukcja przy nieudanym pobraniu trafiają do istniejącego regionu `role=status`. Autosave nie zaczyna przez to ogłaszać każdego zapisu, ponowienie ręcznego pobrania tego samego pliku odświeża potomka regionu.
- **N349 (karta Płyty):** programowa nazwa pola koloru mówi, której części dotyczy, np. „korpus” albo „plecy”.
- **N350 (`KornerPanel`):** pola symbolu, kodu obrzeża i decyzji o eksporcie podają materiał z konkretnego wiersza.
- **N359 (`znacznik`):** obie akcje mają nazwy różniące się kierunkiem i odnoszą się do wybranej uwagi, bez technicznych znaczników akcji.

Nie zmieniono formatu JSON ani CSV, cen, katalogu, geometrii czy zachowania zaznaczeń i historii uwag. Test sprawdza strukturę dostępności Chromium, nie syntezator mowy ani fizyczny montaż.
`testy/audytgpt23-etykiety.mjs`: na bazie fdacdbd 4 OK / 5 BLAD; poprawka 9 OK / 0 BLAD w każdej z dwóch wersji web. Test kontrolny obejmuje realne pobranie z niezmienioną nazwą, odwracalność przełącznika eksportu i przywrócenie oznaczonej uwagi.
