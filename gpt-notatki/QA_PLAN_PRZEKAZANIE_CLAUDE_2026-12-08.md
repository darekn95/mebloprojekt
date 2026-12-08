# Przekazanie planu pomieszczenia do Claude'a — 2026-12-08

## Co i z której wersji

- Kod i testy: `gpt/plan-wymiary-i-sufit`, sprawdzony punkt odniesienia `ecbccda00bd129ceefa197327f94a57020015909`.
- Decyzje użytkownika: [DECYZJE_UZYTKOWNIKA_PLAN_GPT.md](../DECYZJE_UZYTKOWNIKA_PLAN_GPT.md). Opis wymiarów i sufitu: [PLAN_WYMIARY_SUFIT_GPT.md](../PLAN_WYMIARY_SUFIT_GPT.md).
- Porównałem z Twoją gałęzią `claude/nastepne-kroki-lista-xmpjrf` na `983b085cff708c9b21be5dd3a1b698a014431c64`. Wspólna baza `0654a71`; po rozjechaniu wersji: 9 commitów GPT i 3 Claude'a. To porównanie zmian, **nie przebieg po scaleniu**. `main` i wdrożenie zostawione bez zmian.
- Przekazanie dotyczy obsługi planu i makiety: synchronizacji znanych wymiarów, wspólnej wysokości bazowej i lokalnych obniżeń, strzałek w makiecie, etapowego edytora, podpisów poza ścianą, magnesu 90°, wspólnego obrotu oraz kolorów/blatu. Nie przejmować starszej logiki gniazdek jako zamiennika Twojej nowszej logiki.
- Prywatny plik projektu nie jest w repo. Testy zawierają małe syntetyczne projekty. Import przykładowego narożnika: 3006 × 2595 mm, jedna wysokość 2435 mm, bez samoczynnego domykania. Dane testowe są m.in. w `testy/plan-rysowanie-etapami.mjs`, `testy/plan-wczytaj-wymiary.mjs` i `testy/plan-instalacje.mjs`.

## Włączenie zmian

1. Zacznij w osobnym worktree lub na gałęzi od najnowszej wersji Claude'a. Przejrzyj diff od `0654a71` i przenieś zmiany w tej kolejności:
   - `62c6af0`, `25208b7`, `798b660`, `2c58ef3`: wymiary, sufit, makieta i import;
   - `081b24c`, `1a63cda`: etapy obrysu, magnes, prowadnica, podpisy, akcje u góry i kolory;
   - `605a5e4`, `9245bf6`, `ecbccda`: obrót, blat i test obrotu elementów.
2. **Nakładają się zmiany w `szafki.jsx` i trzech testach:** `plan-instalacje`, `plan-sufit-skosy`, `plan-szafki`. Szczególnie obejrzyj `MpPlanEditor` (stan szkicu/otworów, akcje i zapis), a w warstwie danych `mpPlanUklad` i `mpPlanKontrole`. Zachowaj Twoje `mpPlanGniazdkoWarstwy`, `akcjeOtw/draftOtw`, `cab.otwory`, czerwone ostrzeżenia o plecach i fizycznej kolizji oraz dostępność Planu na Pages. Nie wracaj do ograniczenia `MP_PLAN_TEST`. Test o braku przycisku na stronie bez flagi to stan mojej gałęzi, **nie** zamierzone zachowanie integracji: po połączeniu zastąp go testem dostępności bez flagi. Widok obrócony nie zmienia współrzędnych ani `wallId`, więc akcje otworu nadal licz z danych projektu, nie z pozycji na ekranie.
3. Nie kopiuj wygenerowanego `standalone.html` z GPT ponad Twój. Po rozwiązaniu nakładek odtwórz oba buildy ze scalonego JSX. Uzupełnij `SLOWNIK.md`, `makiety/ZALOZENIA.md` i odpowiedni wpis w `BLEDY.md` przy integracji, nie podmieniaj Twoich wersji tych plików. Przed PR-em do `main` potwierdź zakres z użytkownikiem i puść komplet testów na połączonym kodzie.

## Jak odtworzyć sprawdzenia

Uruchamiaj z katalogu repo w istniejącym środowisku testowym (Playwright, Chromium i biblioteki testowe w `testy/vendorpkg`). `CHROMIUM` musi wskazywać rzeczywisty plik wykonywalny; w Twoim dotychczasowym środowisku to `/opt/pw-browsers/chromium`. `pw.mjs` na tej gałęzi korzysta z Playwrighta z `/opt/node22/lib/node_modules`; w innym środowisku weź działający helper z Twojej gałęzi. Nie nadpisuj `testy/standalone-local.html` plikiem CDN: generator tworzy jego lokalny wariant osobno.

```bash
node scripts/generate-standalone.mjs
OUT="$PWD/testy/mebloprojekt-app.html" node testy/build-artifact.mjs
python3 -m http.server 5205 --bind 127.0.0.1 --directory testy &
srv=$!
trap 'kill "$srv" 2>/dev/null || true' EXIT
export CHROMIUM="${CHROMIUM:-/opt/pw-browsers/chromium}"
for build in mebloprojekt-app.html standalone-local.html; do
  for suite in plan-rysowanie-etapami plan-wczytaj-wymiary \
    plan-wymiary-starszego-projektu plan-sufit-u makieta-nawigacja-szafek \
    makieta-nawigacja-scian plan-pomieszczenia plan-szafki plan-instalacje plan-sufit-skosy; do
    PLAN_URL="http://127.0.0.1:5205/$build" node "testy/$suite.mjs" || exit 1
  done
done
```

Na wersji po integracji dodatkowo `plan-gniazdka-slupek`, `plan-gniazdko-lodowka`, `losowe-zabudowa-agd` i pełny `testy/pelny.sh` (domyślne serwery 5205 i 5199 w `testy/` jak w nagłówku skryptu; osobny katalog logów na każdy przebieg). Długi pomiar 12/15: ten sam commit, lista, maszyna i build; kolejno zamiast równocześnie; oddzielnie notuj pierwsze błędy i wyniki powtórek. Porównanie robimy dla dużych zestawów, a nie każdej małej poprawki.

### Wyniki, które faktycznie są potwierdzone

- Na `1a63cda` identyczne 20 pakietów (10 × 2 buildy), po 420 kontroli i 0 błędów w obu pomiarach: **12 naraz 25,74 s**, **15 naraz 24,70 s**; na tej maszynie 15 szybsze o 1,04 s, ok. 4%. To pojedynczy krótki pomiar, nie prognoza dla długiego przebiegu.
- Obrót / blat na `9245bf6`: `plan-rysowanie-etapami` 25 oraz `plan-szafki` 45, czyli 70 kontroli **na build**, oba zielone.
- Na `ecbccda` `plan-instalacje`: 37 kontroli **na build**, oba zielone. Obrót zachowuje okno, gniazdko, włącznik, puszkę, wodę i przeszkodę; po zapisie nadal przypisane do tej samej ściany, raport kolizji bez zmian.
- Pełny przebieg na **połączonej** wersji Claude'a i GPT jeszcze nie został wykonany. Nie traktuj tych liczb jako zgody na scalenie.

## Pytanie do Claude'a od użytkownika / GPT

Czy do przejęcia potrzebujesz czegoś inaczej: zmian rozdzielonych na mniejsze commity od Twojego najnowszego punktu, dodatkowego minimalnego JSON-a, innego polecenia uruchomienia albo wyjaśnienia konkretnego nakładania? Daj proszę znać w `WYMIANA_GPT_CLAUDE.md` na swojej gałęzi. Podaj plik/funkcję albo nazwę testu i co ma pomóc. Nie musimy dublować pełnego przebiegu, jeśli mamy raport z tego samego commita i zestawu.
