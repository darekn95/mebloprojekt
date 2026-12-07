# Po poprawkach PLAN-U-05–07: losowe zabudowy z AGD

Kod napraw: `d770ee1f28a973a0b20aca52d51c6297af027166`. Lokalna kopia Chromium: build artefaktu i standalone z testowo aktywnym planem. W każdym buildzie:

- Plan: `plan-pomieszczenia` 22, `plan-sufit-u` 23, `plan-sufit-skosy` 24, `plan-szafki` 43. Razem **112 zaliczonych kontroli**.
- `losowe`: ziarna 11, 23 i 37, po 22 kroki: **66 edycji, 0 problemów**. Zależnie od kroku: formatki i zgodność brył, szuflady i ich wysuw, wnętrza, fronty, korpus, cokół i głębokość.
- `sprzety` 82, `makieta16` 48, `narozn3` 32: **162 zaliczone kontrole**, w tym płyta 60/80, wycięcie w blacie, pozycja od przodu, przednie wzmocnienie i opcje wycięcia/przestawienia, sprzęt w ciągach oraz narożniki.
- `losowe-zabudowa-agd`: ziarna **119, 237, 381, 499, 633, 809, 971, 1103, 1259, 1409**: **10 kuchni i 99 zaliczonych kontroli**. Słupki z piekarnikiem, mikrofalą lub ekspresem, 2/3 szuflady, losowe wymiary, głębokość i wysokość, obniżenie, kuchnie z narożnikiem i bez, Makieta prosta/szczegółowa/Techniczny. Kontrole rozróżniają wysunięcie **szkła** i **wycięcia** za tył blatu, sprawdzają także wierzch blatu i kolizję kasety z bokiem lub przednim wzmocnieniem. Zapis edycji planu i pobranie projektu zachowały AGD, szuflady i płytę.
- Odtworzenie: np. `LOSOWE_AGD_ZIARNA=381,809 STD=1 node testy/losowe-zabudowa-agd.mjs`, przy uruchomionym lokalnym buildzie; bez STD testuje drugi build, `PLAN_URL` pozwala wskazać inny adres. `LOSOWE_AGD_ZRZUT` zapisuje wejściowy projekt z problematycznym ziarnem w podanym istniejącym katalogu.

W tych przebiegach nie odtworzono nowych błędów aplikacji. W dwóch ziarnach poprawiono założenie testu: komunikat o szkle wystającym za blat nie oznacza komunikatu o wycięciu; po rozdzieleniu obu kontroli oba wyniki są zgodne z wymiarami. Nie jest to pełna regresja wszystkich funkcji ani weryfikacja rzeczywistych modeli urządzeń. Pod konkretne AGD nadal podstawia się wymiary i warunki montażu z instrukcji modelu.
