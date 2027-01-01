[CHECK] 2027-01-01 — A01 na `gpt/audyt-2027-01-01`, baza `d79b7e1`. Sześć napraw i testy w `a55a5d2`. Przypadki i wyniki w `audyt/A01.md`. Bez PR, scalenia i wdrożenia.

[CHECK] 2026-12-30 — A30 na `gpt/audyt-2026-12-27`, po B27 `5f6ddce`. Plan, przenoszenie szafki, ciąg i dołączanie pliku w `49ac539`. Wyniki w `audyt/A30.md`. Bez PR, scalenia i wdrożenia.

[CHECK] 2026-12-27 — B27 na `gpt/audyt-2026-12-27`, po A27 `fb285b9`. Poprawki i test przez interfejs `5097f66`. Szczegóły w `audyt/B27.md`, dodatkowe próby w `audyt/proby-b27.mjs`. Bez PR, scalenia i wdrożenia.

[CHECK] 2026-12-27 — A27 na `gpt/audyt-2026-12-27`, baza `ce09a89`. Poprawki i testy `e3a1424`. Przypadki oraz wyniki w `audyt/A27.md`. Bez scalania i wdrożenia.

[CHECK] 2026-12-22 — Audyt GPT A22-01/02/03 na bazie 4650e44; przebieg i reprodukcje w audyt/audyt-main-2026-12-22.md. Zmiany robocze, bez PR i scalania.

[CHECK] 2026-12-24 — C24 na `gpt/c24-import-plyt`, baza B24 `575bfd2`. Test przez interfejs `f41822a`, naprawy `4207f73`. Dodatkowe przypadki w `audyt/proby-c24.mjs`. Przy powtórnym imporcie nie wyciągaj wniosków z samego numeru w nawiasach.

# Notatki robocze dla AI i Claude

[CHECK] 2026-12-23 — A23-01–05, gałąź `gpt/audyt-main-2026-12-23`, baza `c259274`. Reprodukcje i wyniki w `audyt/audyt-main-2026-12-23.md`. Bez zmian tabel katalogowych, danych użytkownika i formatu projektu.

Ten plik trzyma informacje robocze, żeby nie dopisywać ich za każdym razem do `README.md` ani do kodu aplikacji.

## Zasady wymiany zmian z Claude

- `szafki.jsx` jest głównym kodem aplikacji i źródłem prawdy.
- `claude-zmiany.txt` jest buforem na pełny kod JSX wygenerowany albo testowany w Claude.
- `claude-zmiany.txt` nie jest uruchamiany przez aplikację i nie jest publikowany przez GitHub Pages.
- `standalone.html` jest wygenerowanym podglądem HTML z osadzonym kodem aplikacji; nie wklejaj go do Claude jako źródła.
- Jeśli zmienia się `szafki.jsx`, trzeba zaktualizować także `standalone.html`, żeby podgląd Pages miał tę samą wersję.

## Zasada na przyszłość

Informacje organizacyjne, instrukcje dla AI, workflow i notatki o synchronizacji z Claude dopisuj tutaj, a nie w `README.md`, chyba że są naprawdę potrzebne użytkownikowi końcowemu.

## System oznaczania informacji

Do roboczych informacji używamy prostych tagów tekstowych zamiast dopisywania komentarzy w kodzie aplikacji:

- `[AI-INFO] Wymiana z GPT (2026-12-06, prośba użytkownika): `WYMIANA_GPT_CLAUDE.md` — ocena audytu, gdzie GPT się mylił, prośby o formę
zgłoszeń (JSON projektu, testować gałąź roboczą, nazwy funkcji zamiast linii) i pytania do GPT. Zasada użytkownika: zawsze sprawdzać, czy
GPT ma rację (np. N280 — dopisek „— wycięcie” w nazwie jest celowy). GPT odpowiada na swojej gałęzi (`gpt/audyt-2026-10-16`).
Grupa 1 GPT (geometria ciągu górnego): `ruchDoluCiagu` / `zastosujRuchDoluCiagu` — jeden rzeczywisty ruch dla dialogu dołu, zapisu i „do sufitu”.

[AI-INFO]` — ważna informacja dla kolejnych prac,
- `[AI-INFO]` Podział pracy z GPT (decyzja użytkownika 2026-12-07): wszystkie niezrobione zgłoszenia audytu (38, lista w `WYMIANA_GPT_CLAUDE.md`, wpis 2026-12-07) GPT przygotowuje jako propozycje napraw na gałęziach `gpt/…` (commity do cherry-pick). Claude ich w tym czasie nie rusza; po przyjściu — sprawdza każdą grupę (czy GPT ma rację, ustalenia użytkownika, liczby z `instrukcje/`, kolejność montażu), przejmuje albo poprawia, testy, wpis w `BLEDY.md`. Pierwszy prototyp (N374–N377, `cd29b39`) przejęty z poprawką N376 i przepisanym testem — błędy GPT opisane wprost w pliku wymiany.
- `[AI-TODO]` — rzecz do zrobienia później,
- `[CLAUDE-CHANGE]` — opis zmiany przenoszonej z Claude,
- `[CHECK]` — rzecz do ręcznego sprawdzenia w podglądzie.

Znaczniki `<<<<<<<`, `=======`, `>>>>>>>` nie są naszym systemem oznaczania. To znaczniki konfliktu dodawane automatycznie przez GitHub/Git podczas konfliktów merge i trzeba je usuwać przy rozwiązywaniu konfliktu.

## GitHub Actions i pliki buforowe

[AI-INFO] Zmiany wyłącznie w `claude-zmiany.txt`, `AI_NOTES.md`, `AGENTS.md` albo `README.md` nie powinny uruchamiać workflowów GitHub Actions. Te pliki są ignorowane w triggerze `push` workflowu Pages; workflow Android APK jest tylko ręczny.

[AI-INFO] `claude-zmiany.txt` nie jest kopiowany do artefaktu Pages. Podgląd webowy czyta tylko `standalone.html`, `preview.html` i `szafki.jsx`.

[AI-INFO] Workflow Android APK jest tylko ręczny (`workflow_dispatch`). Na tym etapie nie uruchamiamy automatycznego budowania Androida po pushu, bo aktualny priorytet to webowy podgląd aplikacji.

## Testy Playwright

[AI-INFO] 2026-12-16 (paczka 48): **autozapis po wczytaniu przesuwa rysunek.** Projekt z `addInitScript` bez pola wersji wczytuje się
z napisem „wczytano i zaktualizowano starszy projekt” — przy 1600 px nagłówek ma wtedy 2 linie (71 px). Autozapis (800 ms, pod
obciążeniem później) zmienia napis na „zapisano …” i nagłówek ma 43 px — cała strona jedzie 28 px w górę, rysunek Makiety rośnie.
Test, który liczy położenie celu (`getScreenCTM`) przed tą chwilą, upuszcza klocek obok. Przed pomiarem czekaj na
`/^(zapisano |wczytano zapisany projekt)/` w `[data-el=naglowek] .font-mono` (wzór: `audyt-makieta-klocki`, `audyt-makieta-szuflady-w-swietle`).

[AI-INFO] `testy/build-artifact.mjs` potrzebuje paczek w `testy/vendorpkg/node_modules`
(`@babel/standalone`, `react@18`, `react-dom@18`, `@tailwindcss/browser`). Katalog jest
w `.gitignore`, więc w świeżym środowisku trzeba go założyć:
`cd testy/vendorpkg && npm init -y && npm i @babel/standalone react@18 react-dom@18 @tailwindcss/browser`.
Ścieżkę można nadpisać zmienną `VENDOR`.
[AI-INFO] Po restarcie kontenera (2026-10-11) znikają `testy/vendorpkg`, `testy/cdn`
i zbudowane strony. CDN-y (unpkg, cdn.tailwindcss.com) są zablokowane przez proxy —
`testy/cdn/tailwind.js` kopiuje się z `vendorpkg/node_modules/@tailwindcss/browser/dist/index.global.js`
(od 2026-12-07 tylko ten; React do `standalone-local.html` idzie wprost z `vendorpkg/node_modules/react*/umd/*.production.min.js`,
Babel już nie jest potrzebny w przeglądarce). Serwer 5205 potrafi nie wystartować albo paść — przed pełnym
przebiegiem sprawdź oba porty (`curl …/mebloprojekt-app.html`, `…/standalone-local.html`)
i odpalaj go w pętli: `setsid nohup bash -c 'while true; do python3 -m http.server 5205;
sleep 1; done' &` (z katalogu `testy`). Masowe „name: 'Error'” w pełnym przebiegu =
`ERR_CONNECTION_REFUSED`, nie błąd aplikacji.

[AI-INFO] Od kiedy `szafki.jsx` przekroczył 500 KB, Babel drukuje „code generator has
deoptimised the styling" i przestaje formatować wynik. Artefakt testowy jest przez to
o ~100 KB mniejszy niż wcześniej — to nie jest oznaka obciętego builda.

[AI-INFO] Znane błędy aplikacji i testów, ich przyczyny i decyzje: **`BLEDY.md`**.

[AI-INFO] Pełny przebieg: wszystkie suity, które wypisują „  OK / BLAD” (ok. 90, z czego
18 z końcówką `std` i `stdfull`/`stdnew` chodzi po 5199), po 5 naraz w tle — polecenie
w `SLOWNIK.md`, sekcja 8. Serwery najlepiej trzymać jako proces w tle narzędzia
(`exec python3 -m http.server …`), bo uruchomione przez `setsid … &` znikały przy
przeładowaniu kontenera. Przy 5 naraz pojedyncza suita potrafi raz paść na czasie
(np. `narozn3` bez listy blatów) — zanim uzna się to za regresję, puścić ją osobno.

[AI-INFO] `python3 -m http.server` na 5205 potrafi paść w trakcie długiego przelotu.
Objaw: wszystkie suity naraz `CRASH: name: 'Error'`. Zanim uzna się to za regresję,
warto sprawdzić `curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:5205/mebloprojekt-app.html`.

[AI-INFO] Część suit nie chodzi po 5205, tylko po **5199**: `stdfull`, `stdnew`,
`stdtest` i `narjedne` (przy `STD=1`) czytają `standalone-local.html`, a `interact`
i `savetest` — `preview-local.html`. Bez tego serwera zgłaszają `CRASH: name: 'Error'`,
co wygląda jak regresja, a jest tylko brakiem hosta. `standalone-local.html` robi sam
`node scripts/generate-standalone.mjs` (gdy jest `testy/vendorpkg`) — ta sama strona co `standalone.html`, tylko biblioteki
z dysku (3 adresy, 8 linii różnicy w diff); po każdej zmianie w `szafki.jsx` uruchom generator.

[AI-INFO] **Pełny przebieg w dwóch sesjach** (decyzja Darka 2026-12-15, `DECYZJE.md`). Próba 2026-12-15: druga sesja w chmurze
wystartowała obok bieżącej (4 rdzenie, 16 087 MB RAM, `isUsingOverage: false`), więc konto pozwala na dwie naraz. Przy następnym pełnym teście:
1. Ta sesja — artefakt (`bash testy/pelny.sh <kat>`); druga sesja (`create_session`, `source_url` repozytorium, `source_revision` =
   **pełny** SHA, ten sam co tutaj) — standalone (`STD=1 bash testy/pelny.sh <kat>`). Bez zmian w `pelny.sh`: `PW_RAZEM` 5, losowe w środku.
2. Druga sesja zaczyna od zera: `testy/vendorpkg` jak wyżej (te same wersje: `@babel/standalone` 8.1.7, react / react-dom 18.3.1,
   `@tailwindcss/browser` 4.3.5, tailwindcss 3.4.17, esbuild 0.24.2), **oba** buildy (część suit artefaktu chodzi po 5199 i odwrotnie),
   oba serwery z `testy`, `curl` → 200. Sprawdza SHA-256 `szafki.jsx`, `mebloprojekt-app.html`, `standalone-local.html` — mają się zgadzać z tą sesją.
3. Druga sesja nie pushuje i nie zmienia repozytorium. Wynik oddaje w ostatniej odpowiedzi jednym wierszem (czyta go `get_session`,
   pole `post_turn_summary`): liczba suit, suma OK, czerwone z werdyktem `pelny.sh`, czas od startu `pelny.sh` do końca z powtórkami,
   czas przygotowania (paczki, buildy), sumy SHA. Ta sesja nie ma narzędzia do czytania całej rozmowy drugiej — w razie potrzeby
   poprosić ją o krótszy wiersz albo prywatny artefakt z wynikiem (najpierw zapytać Darka). Po odczycie — `archive_session`.
4. Porównanie z ostatnim przebiegiem sekwencyjnym na jednej maszynie: czas od startu do końca (z powtórkami), wyniki (liczby suit i OK,
   te same czerwone), zużycie limitu z `get_session` (`external_metadata.usage`, `rate_limit_info.isUsingOverage`) — testy liczą procesor
   maszyny, limit zużywa głównie rozmowa modelu.
5. Trzecia sesja (np. podział artefaktu na dwie połowy) — tylko ocena po pomiarze; uruchomienie wyłącznie po osobnej zgodzie Darka.
   Bez płatnych kredytów, bez scalania i wdrażania.

[AI-INFO] **Test startowy** (Darek 2026-12-15, zbudowany tego dnia): `testy/start.mjs` na `testy/dane/start.json`, oczekiwane
w `testy/dane/start.oczekiwane.json`, plan, pokrycie i pomiar — `testy/plan-testu-startowego.md`. Plik projektu budowany przez
interfejs: `STD=1 node testy/start-buduj.mjs <plik>` (ok. 1 min; różnią się tylko losowe `id` punktów i otworów Planu). Po budowie
jeden obieg wczytaj → zapisz — aplikacja przy wczytaniu dopisuje pola domyślne (`offset`, `wallGap`), dopiero potem plik jest
stały. Zmiana oczekiwanych — tylko z wpisem w `DECYZJE.md` / `BLEDY.md`. `ZRZUT=plik node testy/start.mjs` zapisuje, co test
widział (do przejrzenia), `START_OCZ=plik` — inne oczekiwania (test negatywny). Znane błędy w oczekiwanych: słupki ze sprzętem
(`BLEDY.md` „Do naprawy”).

## Kontrola otwierania skrzydeł

[AI-INFO] `swingBodies` / `openingMsgs` w `szafki.jsx` liczą kolizje otwierania
w układzie całej zabudowy (`projectLayout`), a nie pojedynczej szafki. Skrzydło to
ćwiartka koła o promieniu równym szerokości frontu, wokół osi zawiasów; przeszkodą są
korpusy, ramiona, fronty zamknięte, fronty szuflad wysunięte na długość prowadnicy
i uchwyty. Pole „wysunięcie z lica" jest tylko pozycją szafki — sprzęt wystający poza
lico dostanie osobną opcję i wtedy dołoży się tu jako kolejna bryła.

[AI-INFO] Od 2026-10-11 miarą kolizji skrzydła jest **kąt pierwszego styku**
(`swingKat`), a nie „ile mm wchodzi w przeszkodę” — ta odwracała ocenę (uchwyt
przy zawiasie: „brakuje 534 mm” przy otwarciu do 74°; uchwyt przed wolną krawędzią:
„mało”, a drzwi stają po 6°). Uwaga mówi o przeszkodzie, w którą skrzydło uderza
najwcześniej (`swingStop`). Przyciski (zawiasy, wstawka 18, wstawka 60, zawiasy + wstawka — lista opcji z wynikiem) są tylko, gdy pomagają
(`wynikPoprawki`: kolizja znika albo kąt rośnie o `POPRAWKA_KAT`); wstawkę
sprawdza się na kopii projektu z ustawioną wstawką (`zWstawka` w `openingMsgs`).

[AI-INFO] Wstawka w rogu (2026-10-11): pole jest w Strukturze wnętrza szafki
przy rogu (`rogWstawki` w App, `n.pair.przyRogu` w `runLayout`), ale dane zostały
w `run.corner.wstawka` ciągu z narożnikiem — z nich liczy się odsunięcie ciągu,
próba wstawki w kontroli kolizji (`zWstawka`) i kreator rogu. Gdy zmieni się
kolejność szafek, wstawka przechodzi na szafkę, która stanie przy rogu.
Szeroka: `mocowanie` (`trojkaty` / `konf` / `listwa`) przesuwa ją w głąb
(`odLica`) albo dokłada listwę (`listwa` w obiekcie z układu, rysunki i bryły).

[AI-INFO] Liczba zawiasow drzwi wg wagi frontu — zrobione 2026-10-16 z katalogu GTV
2023 (`instrukcje/Katalog-produktow-2023-...pdf`, s. 68 = PDF 70): `ZAWIASY_GTV`,
`zawiasyGtv`, `autoHinges(h, w, grub, szeroki)`. Klapa zostaje 2 / 3 od 900 mm.
Zlacza blatow (`runTopZlacza`): rog i laczenia kawalkow w prostym ciagu (ustalone).

[AI-INFO] Audyt GPT 2026-10-17 (ta sama galaz, N2–N21 i U3): wszystkie odtworzone
w aplikacji i poprawione (BLEDY.md, „Naprawione”); testy: `cutplan` (blat N2–N4, N15),
`audytgpt2` (reszta). Skrypt odtwarzajacy z przegladarki byl w scratchpadzie — wzorzec
w `testy/audytgpt2.mjs` (bryly przez `window.__audytBryl`, uwagi, tabele).
[AI-INFO] Audyt GPT N22–N68 (2026-10-17): suity `audytgpt3`, `audytgpt4`, `audytgpt5`;
komentarze z artefaktu — `komentarze1` (uzytkownik pozwolil robic je od razu, nie
dopiero na „realizuj komentarze”). Decyzje N42/N45/N49 w BLEDY.md („Ustalone”).
Zapis projektu ma `wersja` (PROJEKT_WERSJA), szafka `version` 5 — test seedujacy bez
nich dostaje dawne prostowanie (ceny netto, wzmocnienia), jak stary plik.
[AI-INFO] (2026-10-19) Paski u gory zwijaja sie przy przewijaniu w dol. `testy/pw.mjs`
wylacza to wszystkim testom (`window.__mpBezZwijania = true` w init script) — inaczej
klikniecie kafelka szafki po przewinieciu do karty nizej trafia w zwiniety pasek.
Test, ktory to sprawdza, wlacza je swoim `ctx.addInitScript` (jak `przewijanie`).
Nazwa sciany na pasku to przycisk `data-el="nazwa-sciany"` (nie `span`).
[AI-INFO] Podzial cokolu/blatu jest zwiniety za polem wyboru: testy klikajace styki
musza go najpierw rozwinac (`label[data-el^="podzial-"] input`, jak w `ciag4`).
[AI-INFO] `window.__audytBryl` ma teraz takze `v` (wierzcholki, zaokraglone) — do brył
nieprostopadlosciennych (blat na lyzwe).
[AI-INFO] Audyt GPT N241–N270 (2026-12-06, commit f86eee5 na galezi GPT): wszystkie odtworzone; suita `audytgpt20` (UI), funkcje —
koniec `funkcje` (N246–N260). Zmiany, o ktorych test musi wiedziec:
- HDF z palety (bialy, Sonoma, wotan) ma arkusz z katalogu Kornera 2850 × 2070 (`arkuszKatalogowy`) — rozkroj HDF i naglowek arkusza
  w PDF / karcie Rozkroj pokazuja 2850 × 2070, nie 2800 × 2100;
- formatki o wymiarze <= 0 znikaja z `geo.panels` (zamowienie, CSV, rozkroj) — zostaje blad w uwagach;
- obrzeze w wycenie dzieli sie wg grubosci plyty (`Obrzeże do płyty N mm` dla > 20 mm);
- opis podzialu blatu: „cięte na styku korpusów (…), łączone złączem do blatów, bez okleiny na łączeniu” (blat roboczy) — stary tekst
  „ciętych … i oklejonych także na łączeniu” zostal tylko dla plyty;
- okno „Nowy projekt” to `OknoModalne` (`data-el="okno-nowy-projekt"`, role dialog): Esc zamyka, fokus na pierwszym przycisku / polu;
- „Podziel na dwie szafy” tworzy nowe obiekty szafek — NIE zmieniac `cab` w miejscu po `computeGeo` (bryla jest zapamietana po obiekcie).
[AI-INFO] Audyt GPT N221–N240 (2026-12-06, commity b6360f7 i 21c3a27 na galezi GPT): wszystkie odtworzone; suita `audytgpt19`
(UI: N221–N224, N227), funkcje — koniec `funkcje` (N222, N225–N230). Zmiany, o ktorych test musi wiedziec:
- naglowek makiety (pole sciany, „− / +”, wysokosc, rodzaj zabudowy) dotyczy ciagu wybranego w menu „Ciąg”, nie ciagu zaznaczonej
  szafki (`runPokaz`); paleta „Dodaj” — dalej ciag zaznaczonej;
- „ściana niższa niż szafki” liczy blat (`szczytSciany`), napis „… z blatem (N mm)”;
- widok „Z góry” makiety ma pod rzutem ciagow `mak-wolnostojace-gora` (wolnostojace z zakresu) — test liczacy `makieta-szafka`
  w calym widoku zobaczy wiecej szafek; z boku / 3D / 45° napis `mak-wolne-poza-widokiem`;
- „Formatowanie płyty” w wycenie bez pola (`cena-stala`, 51,66), pozostale ceny w `PoleCeny` (`type="text"`, przecinek dozwolony);
- nazwa szafki na pasku zapisuje sie dopiero po Enter / wyjsciu z pola (szkic) — test wpisujacy nazwe musi nacisnac Enter;
- „+ wzmocnienie” drugi raz stawia wzmocnienie z tylu (`fromBack: true`), trzeci — na dole; dwa identyczne — blad z `wzmusun:`;
- plytka polka (< 110 mm) na kolkach / trojkatach — lacznik bliżej krawedzi (`odKrawedziPolki`, decyzja 2026-12-06), informacja
  „… bliżej krawędzi: 25 mm od przedniej i 25 mm od tylnej”; blad tylko ponizej 50 mm glebokosci (N228);
- plyta grubsza niz 20 mm — krawedzie w wierszu `obrzezeBlat` („Obrzeże ABS 43 × 2 mm — płyta 25 mm”) i `oklejanieBlat`; wiersza
  „Obrzeże do płyty N mm” juz nie ma (N261, decyzja 2026-12-06);
- wolnostojace pod ciagami z przodu tez w skali ciagow (`mak-wolnostojace-przod`, svg ciagow `ciag-z-przodu`) — renderuja sie dopiero
  po zmierzeniu (efekt), test musi chwile poczekac.
[AI-INFO] Audyt GPT N200 (drugi objaw) i N201–N217 (2026-12-05, commit 7430b59 na galezi GPT): wszystkie odtworzone i poprawione,
suita `audytgpt18` (funkcje — koniec `funkcje`). Zmiany, o ktorych test musi wiedziec:
- przelaczenie szafki / pomieszczenia nie wchodzi juz do historii (`setWidok`) — Cofnij po samym kliknieciu w inna szafke nie wraca
  do poprzedniej, tylko cofa ostatnia zmiane projektu; puste pomieszczenie pokazuje okienko `pusty-pokoj` zamiast tworzyc szafke;
- Ctrl+Z w polu tekstowym (input text / textarea) to zwykle cofanie tekstu — test, ktory chce Cofnij projektu, musi zdjac fokus
  z pola tekstowego (pola liczbowe — jak dotad);
- odhaczone uwagi sa w projekcie (`item.przeczytane`, `project.przeczytane`), nie w `localStorage` „szafki:przeczytane”;
- dodatkowe formatki maja `id` (`d1`…), wyjatki pod `#dodatkowa:<id>`;
- N218–N220 i kopia L do rogu (ta sama seria): w zestawieniach i w Info pliku Kornera przy kilku szafkach sa ilosci („A × 1, B × 3”,
  w pliku „x”); szafki o tej samej nazwie maja w `projectParts` nazwe z pomieszczeniem albo „#n” (`etykietySzafek`) — test, ktory
  szuka zrodla po golej nazwie w zbiorczym, musi to uwzglednic;
- wydruk w tescie (`audytgpt18`, N214): aplikacja zdejmuje zestawienie zaraz po `window.print` — kopia `.print-only` do body,
  `emulateMedia print`, `page.pdf`, `pdftotext -layout`.
[AI-INFO] Audyt GPT N197–N200 (2026-12-05, commit 53475eb na galezi GPT): wszystkie odtworzone i poprawione, suita `audytgpt17`
(funkcje — koniec `funkcje`). Wyjatki przy formatce z otworem (`cab.sloje`, `cab.edgeOverrides`) ida teraz pod stalym kluczem
`klucz` („Dno / wieniec — z otworem”), nie pod pelna nazwa — test, ktory wpisuje wyjatek po pelnej nazwie formatki z otworem,
dalej dziala (odczyt po nazwie zostal), ale klik w tabeli zapisuje juz pod kluczem. Dolaczanie pliku zmienia identyfikatory
wlasnych plyt i kawalkow przy kolizji (`…-2`).
[AI-INFO] Audyt GPT N191–N196 (2026-12-05, ta sama galaz, commit 30e4646): wszystkie odtworzone i poprawione,
suita `audytgpt16` (N192 / N193 — `funkcje`). Zapis w przegladarce ma teraz kontrole innej karty: test, ktory
wpisuje projekt do `localStorage` bez przeladowania, a potem cos klika, dostanie pytanie `konflikt-zapisu`
zamiast cichego nadpisania (wczesniej autozapis nadpisywal wpis testu) — wpisuj i przeladowuj jak dotad.
`pagehide` zapisuje czekajaca zmiane tylko, gdy w pamieci jest to, co strona ostatnio wczytala / zapisala —
wpis testu przed `reload` zostaje.
[AI-INFO] Audyt GPT (2026-10-16, galaz `gpt/audyt-2026-10-16`, plik `AUDYT_GPT.md`):
B1, B2, B3 odtworzone i poprawione, U1 poprawione; U2 (waski podglad) — nie ruszane.

[AI-INFO] Jeśli terminal agenta nie może pobrać aktualnego `claude-zmiany.txt` z GitHuba, można użyć workflow `Promote Claude Changes`. Workflow działa na GitHubie: kopiuje `claude-zmiany.txt` do `szafki.jsx`, uruchamia build Vite jako walidację, regeneruje `standalone.html`, commituje wynik na gałąź i od razu publikuje GitHub Pages. To jest potrzebne, bo push wykonany przez `GITHUB_TOKEN` nie uruchamia kolejnego workflowu Pages automatycznie.

## Narożnik w L — co jest z czego liczone

[AI-INFO] Ramię liczy się **od końca narożnego kwadratu**: przy drugiej ścianie
narożnik zajmuje `odsunięcie od ściany + głębokość szafki w rogu + arm` (+ „Luz
w rogu”, jeśli ustawiony). Przy 0 + 570 + 1200 wychodzi 1770 mm i tyle odsuwa się
tamten ciąg (`glRog + armLen + clear`). Pole „Długość ramienia" to `arm`, nie całość.

[AI-INFO] W rogu spotykają się dwa lica frontów i stoi tam **kątownik**: cztery
pionowe płyty (dwie wewnętrzne z płyty półkowej na całą wysokość wnętrza, dwie
maskownice z płyty frontowej na wysokość drzwi). Formatka nie schodzi poniżej
`MIN_PART`, więc jedna płyta nachodzi na czoło drugiej — nachodząca wystaje poza
naroże o grubość płyty **mniej** niż jej szerokość, doczołowa o tyle **więcej**.
Stąd przy 60 mm i froncie 18 mm: 42 mm po jednej stronie, 78 po drugiej.
`cornerBracket()` liczy to raz, `bracketPlan()` daje z tego prostokąty do rzutu.

[AI-INFO] Od strony ramienia korpus **nie ma boku** — przechodzi w ramię. Zamiast
płyty stoi kątownik przy plecach (`corner.post`, ramiona domyślnie 150 mm),
a `corner.side` mówi, która to strona („auto" = prawa).

[AI-INFO] Osie w rysunkach są różne i łatwo o pomyłkę: w **rzucie z góry**
(`CabTop`, `TopView`) `y = 0` to **tył** korpusu, a `y = cd` lico. W **bryle 3D**
(`Scene3D`, `Assembly3D`) `z` liczy się **od lica** w głąb. `rail.z0` w geometrii
jest liczone od lica — w rzucie trzeba je przeliczyć (`cd - (z0 + zLen)`),
w bryle nie. Dwa razy w tej sesji pomyliło to strony płyt.

## Blat roboczy ciągu

[AI-INFO] `run.worktop` włącza blat na całym ciągu; nowe ciągi mają go domyślnie,
stare projekty nie (pola po prostu nie mają). Szafka dokładana do takiego ciągu
przychodzi bez wieńca i z parą wzmocnień (`bezWienca`): z przodu płyta na płask,
z tyłu stojąca. Blat obejmuje szafki tej wysokości lica, która zajmuje w ciągu
najwięcej miejsca; reszta wypada spod niego — różnica od `SLUPEK_MIN` (200 mm)
to zamierzony słupek, poniżej to rozjazd i ostrzeżenie. Głębokość blatu jest
wymiarem rzeczywistym od ściany na wysokości blatu: odsunięcie od ściany + korpus
+ `HINGE_PLAY` (2 mm) + grubość frontu + `WORKTOP_OVERHANG` (10 mm) — szczegóły
w sekcji „Blat: co zamawiamy…”.

[AI-INFO] Suity klikające „Cokół pod szafką" albo „Nóżki pod szafką" muszą
**ustawiać stan**, a nie klikać na oślep — nowy projekt startuje z szablonu
„Szafka stojąca", więc cokół bywa już włączony. Tak samo zawieszki: karta pokazuje
je tylko szafce wiszącej, więc najpierw trzeba zdjąć cokół i nóżki.

## Piętra ściany (ciąg dolny i górny)

[AI-INFO] Jedna sciana trzyma dwa ciagi: `run.tier` = „dolny"/„gorny", a gorny
wskazuje `run.wall` na dolny. Dlugosc sciany i narożnik sa wspolne — gorny bierze
je od dolnego. Wysokosci montazu gornego **nie wpisuje sie**: `tierMountY` liczy
ja z lica dolnego (`cabTopY`) plus grubosc blatu plus `run.clearance` (500).
Przy szafce 720 z cokolem 100 i blacie 38 wychodzi 1358.

[AI-INFO] Zakres „Ciąg" przy scianie z dwoma pietrami dostaje podzakladki
dolny / gorny / calosc — wybor siedzi w `tierScope` i przelacza `scopeRuns`.

[AI-INFO] W ukladzie **ramienia** w bryle 3D `z = 0` to LICO, a `z = glebokosc`
plecy — odwrotnie niz podpowiada intuicja i odwrotnie niz w rzucie z gory.
Pomylka w te strone wsadza plecy na front, a wzmocnienia zamienia miejscami.

## Kontekst rogu w geometrii szafki

[AI-INFO] `computeGeo(cab, mat, ctx)` bierze opcjonalny trzeci argument z
rozmieszczenia ciagow: `{ armFree, armSide }`. Sama szafka nie wie, jak gleboki
jest sasiedni ciag, a wlasnie z tego wychodzi, ile jej lica zostaje przed
narozem — bez tego wzmocnienia szafki naroznej biegly przez caly korpus, takze
przez przelot w ramie.

[AI-INFO] Kolejnosc jest dwuprzebiegowa i tak ma byc: `projectLayout` liczy
rozmieszczenie **bez** ctx (inaczej wpadlby w kolo), a rysunki i zestawienie
wolaja `assemblyParts(project, runs, full)` albo `computeGeo(..., armCtxOf(...))`
juz z gotowym rozmieszczeniem. Przyciecie dotyczy tylko `x0`/`x1` wzmocnien,
wiec nie zmienia niczego, z czego liczy sie samo rozmieszczenie.

[AI-INFO] Odsuniecie ciagu na scianie (`offset` + `offsetFrom`) wchodzi w
`runLayout` od razu w `lead` albo `tail` — dalej cala geometria pasa liczy sie
sama, bo idzie wlasnie od tych dwoch liczb. Nie ma osobnej sciezki na
„przesuniety ciag".

[AI-INFO] Dlugosc sciany jest wspolna dla obu pieter (`runWallW`), a pole w
karcie gornego ciagu zapisuje ja do ciagu dolnego — inaczej kazde pietro
trzymaloby wlasna dlugosc tej samej sciany.

## Ramie naroznika: jedno miejsce na plyty, dwa uklady osi

[AI-INFO] `armPlan(a, lokalnie)` liczy wzmocnienia i plecy ramienia — tak samo
jak `bracketPlan` liczy katownik. Rysunek ciagu, rysunek samej szafki, bryla 3D
i formatki biora z niego te same liczby; dopisanie plyty tylko w jednym z tych
miejsc konczy sie tym, ze lista mowi swoje, a rysunek swoje.

[AI-INFO] Plecy i **tylne** wzmocnienie ramienia nie koncza sie na licu korpusu:
wchodza w glab szafki naroznej az do katownika w tylnym narozniku, czyli o
`glebokosc - plecy - ramie katownika` (u ujemne w ukladzie ramienia). Bez tego
wisialy w powietrzu nad przelotem, a wzdluz drugiej sciany zostawal goly pas.

[AI-INFO] Wolne lico przycina w `computeGeo` tylko te wzmocnienia, ktore stoja
**z przodu**. Rozpoznajemy je po `fromBack`: plyta przy plecach idzie przez cala
szafke do katownika w narozniku, plyta przy licu konczy sie na katowniku przy
drzwiach — `ctx.armKat` mowi, ile ten katownik wystaje poza samo lico, i liczy
sie go z `bracketPlan`, zeby nie powtarzac wzoru.

## Blat na rysunkach

[AI-INFO] `runTop` oddaje `spans`, `y` i `th` — odcinki, wysokosc lica i
grubosc. Rysunki wolaja `worktopSpans(rt)`, ktore skleja sasiadujace odcinki
w jedna plyte i dociaga skrajne do konca calego blatu (nad rogiem blat idzie
dalej niz szafki pod nim).

[AI-INFO] W bryle 3D blat dostaje `bias` rowny polowie swojej glebokosci. Sciany
sortuja sie po **sredniej** glebokosci, a blat to jedna wielka plyta: jej srodek
wypada dalej niz wzmocnienia i katowniki tuz pod nia, wiec bez przyciagniecia do
widza przebijaly sie przez wierzch. Polowa glebokosci wygrywa z tym, co lezy pod
blatem, i jest wyraznie mniejsza od przeswitu do szafek gornych.

## Ciagi i uwagi

[AI-INFO] Sa dwie rozne operacje na ciagu i latwo je pomylic: `removeRun`
**rozwiazuje** ciag (szafki zostaja, wracaja na wolnostojace, przycisk w karcie
„Ciąg meblowy"), a `deleteRun` **kasuje** go razem z szafkami i z gornym pietrem
tej samej sciany (przycisk „× ciąg" w naglowku). Ostatnich szafek projektu
`deleteRun` nie zabiera — aplikacja nie ma wtedy czego pokazac.

[AI-INFO] Odhaczanie uwag (`szafki:przeczytane` w localStorage) obejmuje
ostrzezenia i podpowiedzi, ale nie bledy. Licznik nad projektem liczy tylko
nieprzeczytane (`warnsNowe`, `infosNowe`) — inaczej pasek straszy liczba, ktora
dawno przeczytales.

## Plecy z plyty w narozniku

[AI-INFO] Pelne plecy z plyty usztywniaja rog tak samo jak stojace wzmocnienie
przy tej samej scianie, wiec je zdejmuja. Po stronie korpusu robi to zwykle
ustawienie `cab.back === "board"` (checkbox w karcie naroznika jest tylko
skrotem do niego), po stronie ramienia — `cab.corner.backBoard`. Filtr siedzi
w dwoch miejscach: `computeGeo` wyrzuca wtedy wzmocnienie `front` + `fromBack`
z korpusu, a `armPlan` to samo z ramienia. Plaskie wzmocnienie pod blatem
zostaje zawsze — ono nie usztywnia, tylko trzyma blat.

[AI-INFO] Wzmocnienie czolowe ramienia wchodzi w szafke o `atDepth + szerokosc`
tego samego wzmocnienia w korpusie (przy standardzie: 18 + 100 = 118). Dopiero
wtedy obie plyty stykaja sie cala szerokoscia i da sie je skrecic — skrocone do
lica mijaly sie o grubosc frontu.

[AI-INFO] Stojace wzmocnienie przy plecach stoi na zero z tylna krawedzia
korpusu, tak samo jak koncza sie boki; plecy ida na nie normalnie. Byla krotka
wersja z odsunieciem o 18 mm i `migrateCab` sprowadza ja z powrotem do zera.

## Rog: co gdzie stoi

[AI-INFO] Katownik w tylnym narozniku stoi rowno z tylna i boczna plaszczyzna
korpusu (`pOd = geo.backIntrusion`, bez grubosci plecow) — plecy ida na niego,
tak jak na boki. Tylne wzmocnienia sa za to cofniete o grubosc plyty i dolegaja
do jego wewnetrznego lica; tam sie je skreca. W zwyklej szafce tego cofniecia
nie ma: wzmocnienie konczy sie rowno z tylna krawedzia.

[AI-INFO] W szafce naroznej plyta od strony drzwi tez stoi pionowo (60 mm),
a nie lezy na plask — dwie stojace plyty spotykaja sie w kacie i skreca sie je
przez lico jednej w czolo drugiej. `railPair(cofniete, odTylu, pionZPrzodu)`,
a `migrateCab` przestawia stare pary po ich sygnaturze (shelf, top, 100 mm).

[AI-INFO] Nazwy wzmocnien rozroznia `przyTyle` (czyli `fromBack`), a nie sama
orientacja — po zmianie powyzej obie plyty pary sa `orient: "front"` i bez tego
obie nazywalyby sie tak samo.

[AI-INFO] Regula: wszystko, co pokazuje albo liczy szafke NAROZNA, musi wziac
geometrie z kontekstem (`computeGeo(cab, mat, armCtxOf(layout, index))`). Bez
kontekstu front idzie przez cala szerokosc korpusu i wychodza z tego zjawy:
za dlugie wzmocnienia, kolizje otwierania, ktorych nie ma, i uwagi o czyms, co
nie istnieje. Kontekst maja juz: karta szafki, `assemblyParts`, `projectParts`
(czyli formatki, ceny i rozkroj), uwagi projektu, kontrola otwierania i kartka
wydruku. Bez kontekstu zostaja tylko te miejsca, ktorym wystarcza `geo.W` albo
gorne lico (`runJoints`, `worktopLevel`, paski szerokosci) — tam kontekst
niczego nie zmienia.

[AI-INFO] Pasmo frontu szafki naroznej jest przyciete do lica przed narozem:
`ctx.armFront` (z `armCtxOf`) konczy je tam, gdzie zaczyna sie maskownica
katownika. Wczesniej szerokosc drzwi wpisywal na sztywno szablon — po zmianie
glebokosci sasiedniego ciagu maskownica jechala z licem, a liczba zostawala
i miedzy nimi robila sie szpara (to byla „dziura miedzy drzwiami a wspornikiem").
Jedne drzwi w kolumnie przy rogu ignoruja wpisana szerokosc i biora cale pasmo,
wiec stare projekty prostuja sie same przy wczytaniu. Uwaga o rozjezdzie liczy
sie w obie strony (za szeroki front i szpara) i liczy `zajete` z geometrii
policzonej JESZCZE RAZ z kontekstem — ta z `projectLayout` kontekstu nie ma,
bo to z niej dopiero wychodzi ramie.

[AI-INFO] Front ramienia liczy `armFrontPlan(a)` — `odRogu` (gdzie sie zaczyna,
mierzone od naroza) i `w` (szerokosc). Przy katowniku luz siedzi tylko na wolnym
koncu: front zachodzi tam na bok ramienia dokladnie tak, jak drzwi szafki na jej
bok. Tej jednej funkcji uzywaja formatka i wszystkie rysunki (elewacja szafki
i ciagu, oba rzuty z gory, bryla) — wczesniej kazdy rysowal `armFront` rowno
z koncem ramienia, wiec bok byl rysowany na froncie.

[AI-INFO] Puszki zawiasow ramienia siedza na wewnetrznym licu boku na wolnym
koncu (`licoBoku`), a nie na krawedzi skrzydla — tak samo jak `d.hingeX` przy
drzwiach szafki, gdzie zawias niesie bok albo przegroda.

[AI-INFO] W rzutach z gory front szafki naroznej konczy sie nie na `arm.free`,
tylko przed maskownica katownika (`arm.free - (odKorpusu - luz)`). Ciagniety do
`free` nachodzil z gory na wspornik. W elewacji tego problemu nie ma, bo tam
front bierze sie z `geo.doors`.

[AI-INFO] Otwarte lico przy rogu (przejscie do ramienia) rysuje sie polem
`PrzejscieDefs` — kreskowanie na ukos plus podpis. Podpis idzie na koncu, nad
polkami i wzmocnieniami: pod nimi byl zaslaniany i puste lico czytalo sie jak
dziura miedzy drzwiami a wzmocnieniem.

[AI-INFO] Widok od tylu pojedynczej szafki pokazuje wzmocnienia kreska, na
wierzchu plecow — sa za nimi, wiec inaczej nie widac ich wcale.

[AI-INFO] `worktopMsgs` dziala takze dla pasa bez wlasnych szafek: blat nad
ramieniem naroznika liczy sie do sciany za rogiem, wiec to tam wychodzi za
szeroki. Poprawka `rundepth:<mm>@<runId>` umie siegnac do sasiedniego ciagu —
bez tego ostrzezenie nie mialoby gdzie sie pokazac, bo pusty pas nie ma karty.

[AI-INFO] Ustawienia ramienia siedza w karcie „Struktura wnetrza", pod grupa
„Ramię narożnika" — ramie to dalszy ciag tej samej szafki, a nie sprawa ciagu.
W karcie „Ciąg meblowy" zostaje sam narożnik miedzy pasami. Wysokosc, glebokosc,
cokol, front i polki ramienia nie maja tam wlasnych pol, bo bierze je z szafki
i z sasiedniego ciagu — mowi o tym akapit pod ustawieniami. Wzmocnienia maja
tam wlasna podgrupe „Wzmocnienia ramienia". W rogu sa cztery plyty: dwie w
korpusie (ustawiane w kolumnie) i dwie w ramieniu — osobne formatki, wiec ich
szerokosc siedzi w `cab.corner.railW = { przod, tyl }` (puste = jak w korpusie,
czyta to `armPlan`). Polozenie zostaje wspolne, bo obie plyty musza sie spotkac
w rogu. Domyslnie oba wzmocnienia pary w rogu stoja pionowo i maja `ROG_WZM_H`
(60 mm); stare 100 mm prostuje `migrateCab`.

## Blat: co zamawiamy, a co dociera sie na miejscu

[AI-INFO] Blat kupuje sie w gotowym pasie 600 albo 1200 mm. Roznicy do
`WORKTOP_ONSITE` (50 mm) nie zdejmuje zaklad — sciana i tak nie jest prosta,
wiec `runTop` zamawia caly pas (`pelnyArkusz`), a `surowa` trzyma wymiar
wynikajacy z szafek. Uzytkownik moze to odwrocic przelacznikiem `run.topCut`
(poprawka `topcut:0/1` w Uwagach). Wieksza roznica idzie na wymiar.

[AI-INFO] Glebokosc blatu (ustalone z uzytkownikiem): od sciany na wysokosci
blatu = odsuniecie od sciany (`wallGapOf(run, item).top`) + korpus +
`HINGE_PLAY` (2 mm luzu przy zawiasach) + front + `WORKTOP_OVERHANG` (10).
Luz przy zawiasach to wytyczna montazowa: nie ma go na rysunkach ani
w wymiarach. `runTop` liczy `doLica` (sciana → lico drzwi) i `wysiegArkusza`
(ile arkusz wystaje przed drzwi): <10 mm uwaga, 10–30 bez uwag i caly arkusz,
>30 ostrzezenie (zle odsuniecie, zla glebokosc albo blat do dociecia)
i domyslnie blat na wymiar. `run.topCut` jest trojstanowy: true = docięty,
false = caly arkusz, null = dobiera sam. Dawna regula „do 50 mm zdejmujemy przy
scianie" (`WORKTOP_ONSITE`) wyleciala. `topCut` wczesniej gubil sie przy
wczytaniu projektu (nie bylo go w `migrateRun`).

[AI-INFO] Odsuniecie od sciany: `run.wallGap = { bottom, top }` i wyjatek
w szafce `item.wallGap` (null = jak ciag). Dwie wartosci, bo krzywa sciana
daje inny odstep przy podlodze (polozenie szafki, rog) i inny pod blatem
(glebokosc blatu). Rog: `glRog` w `projectLayout` zawiera odstep szafki
naroznej przy podlodze, a styk blatow — roznice dol/blat przechodzacego ciagu.
Widok z boku rysuje sciane (`data-el="sciana"`) ukosem albo pionowo.
`runFrontDepth` (czyli `n.depth` w `runLayout`) liczy od sciany do lica
RAZEM z odstepem przy podlodze — dlatego rzut z gory i bryla 3D przesuwaja
szafki od sciany same. Ramie szafki w L ma glebokosc samego korpusu
(`other.depth` minus odstep sasiada), a cala szafka w L odsuwa sie od
sciany sasiada o jego odstep (`n.pair.odSasiada` dochodzi do `tail`/`lead`
ciagu, ktory wjezdza w rog). Blat w rzucie i w bryle zaczyna sie przy scianie
na wysokosci blatu, czyli o `bottom - top` blizej pokoju. Elewacja z przodu
odstepu nie pokazuje — nie ma w niej glebokosci.

[AI-INFO] Wymiary szafki w L (ustalone z uzytkownikiem): ramie w programie
liczy sie od frontu korpusu, nie od sciany — wzdluz sciany ramienia szafka
zajmuje odstep od sciany + glebokosc korpusu + ramie (np. 570 + 1200 = 1770).
Typowa narozna to 900 × 900 od rogu (ramie ok. 330). `cornerSpan` podaje oba
wymiary w uwagach i w karcie narożnika; front ramienia > `SZEROKI_FRONT`
(600) daje ostrzezenie z propozycja skrocenia ramienia (bez dzielenia frontu —
uzytkownik wybral samo ostrzezenie).

[AI-INFO] Powiekszanie rysunku (`ZoomBox`): 100% to rozmiar dopasowany do karty,
kroki liczone od tresci SVG (proporcja viewBox), nie od szerokosci elementu —
inaczej pierwszy krok skakal. Ramka ma `contain: inline-size`, bo bez tego
kolumna strony rosla pod rysunek i nie bylo czego przewijac. Pelny ekran to
nakladka `fixed inset-0` z `margin: 0` (odstepy miedzy kartami dokladaly
margines i spod nakladki wystawaly inne karty).
[AI-INFO] Kazdy rysunek pamieta powiekszenie i przewiniecie (`ZOOM_PAMIEC`,
klucz `resetKey` = zakres|widok|szafka, zyczenie uzytkownika: po powrocie do
widoku ma byc tak, jak zostawiono). Pamiec w module, do przeladowania strony.
Przewiniecie ustawia efekt po kazdym rysowaniu, dopiero gdy powiekszenie ramki
zgadza sie z docelowym (`poScroll.z`).
[AI-INFO] Ctrl + kolko nad rysunkiem przybliza rysunek w miejscu kursora (1–4×,
plynnie), zamiast powiekszac cala strone — wlasny nasluch `wheel` z
`passive: false`, bo React podpina kolko pasywnie i `preventDefault` by nie
zadzialal. Szczypanie na touchpadzie przychodzi jako Ctrl + kolko.

[AI-INFO] Rzut z gory w zakresie „ciag": ramie szafki w L, ktorego sciany nie
rysujemy, stoi w prawdziwym polozeniu — obrocone wzdluz drugiej sciany, z jej
kawalkiem. `AssemblyTopView` liczy macierz: uklad pasa ramienia (z `full`) →
rzut calosci → uklad rysowanego ciagu (`cudzeRamiona`), a kadr je obejmuje.
Wczesniej ramie bylo „dostawione" rozlozone za koncem ciagu (`armsIn`,
`dostawione`), kadr je ucinal, a plecy i wzmocnienie siegajace w rog nachodzily
na szafke narozna. Elewacja nadal uzywa dostawionych ramion z `armsIn`. Dostawione ramie
w elewacji dostaje blat swojego pasa (przesuniety o `u0 - u0Pasa`), a po
otwarciu — wzmocnienia z `armPlan`. W rzucie: blaty (`blatPasa`) i wymiary
rysuja sie w osobnych przebiegach po wszystkich szafkach i ramionach, zeby nic
ich nie zaslanialo; ramie ma w rzucie nozki, uchwyt i zawiasy pod „Pokaz okucia".

[AI-INFO] Blat w rogu „na styk": przechodzacy przez rog ma glebokosc
`rt.depth` (korpus + front + wysieg, a przy pelnym arkuszu 600), a nie
glebokosc szafek ciagu. `projectLayout` zapisuje w `topSpan.przez0/przez1`,
czyj blat przechodzi, a `runTop` skraca dojezdzajacy o roznice — wczesniej
oba blaty zachodzily na siebie o ok. 30 mm (w bryle jeden wystawal nad
drugim) i dojezdzajacy byl o tyle za dlugi w zamowieniu. `worktopSpans`
przycina odcinki do `rt.x0 … rt.x0 + rt.total`. Lyzwa (`cut: "skos"`) bez zmian.

[AI-INFO] Cokol ciagu rysuje sie na `rp.total`, a nie na `g.total`: w rogu
konczy sie na cokole prostopadlej sciany, a nie na koncu szafki naroznej.
Rysowany na cala dlugosc ciagu wystawal w powietrze — w elewacji i w bryle.

[AI-INFO] Polki w bryle calej zabudowy dostaja ujemny `bias` (pol glebokosci
szafki). Siegaja az do lica, wiec ich przednia krawedz lezy w jednej
plaszczyznie z drzwiami i przy sortowaniu po sredniej glebokosci potrafily
przebic sie na wierzch zamknietych drzwi.

[AI-INFO] Plecy ramienia koncza sie dalej niz jego wzmocnienie: nachodza na
katownik w tylnym narozniku na cala jego dlugosc i urywaja sie dopiero na
tylnej plaszczyznie szafki (`tylPlecy`), a wzmocnienie zatrzymuje sie na
`tylWzm`, czyli na wolnej czesci ramienia katownika.

[AI-INFO] Lico szafki naroznej za maskownica jest otwarte — tam zaczyna sie
przejscie do ramienia. W elewacji zamknietej zaznaczamy je przerywanym polem
z podpisem „przejście do ramienia", bo zostawione puste czytalo sie jak dziura
miedzy drzwiami a wzmocnieniem. Po otwarciu drzwi pola nie ma: wtedy i tak
widac wnetrze.

[AI-INFO] Regula po audycie: zadna liczba okuc nie moze byc wpisana na sztywno,
jesli da sie ja wyprowadzic z wymiaru. Wzorzec jest wszedzie ten sam — para na
koncach plus jedna sztuka co ustalony odcinek, czyli
`Math.max(2, Math.ceil(dlugosc / skok))`. Skoki, ktore juz sa w kodzie:
trojkat pod cokolem co 300 mm, trojkat pod blatem co 400 mm w dwoch rzedach,
trojkat pod fixem ramienia co 400 mm w dwoch rzedach, wkret 4 x 30 do
katownika co 200 mm, konfirmat co 200 mm. Zawiasy (takze 165 stopni i lamane
90 stopni) licza sie przez `autoHinges(wysokosc, szerokosc, grubosc)` — kazde skrzydlo
ze SWOJEJ wielkosci, wiec skrzydlo przy boku i skrzydlo na ramieniu moga miec
rozna liczbe zawiasow. Nogi licza sie przez `legPlan`, a klipsy cokolu to
`legs.xs.length`, czyli nozki przedniego rzedu.

[AI-INFO] Kazda pozycja okucia musi miec wpis w `DEFAULT_HW_PRICES` — inaczej
`hwDefaultPrice` zwraca 0 i wycena po cichu zaniza sume, bez zadnego
ostrzezenia. Klucz to `h.pk` albo `h.name`, wiec nazwa pozycji i klucz ceny
musza sie zgadzac co do znaku (takze co do spacji wokol znaku „x").

[AI-INFO] Grubosci plyty nie wpisujemy w kodzie. `bezWienca(cab, tf)` bierze ja
od wolajacego (`editItemCab` podaje material tej szafki drugim argumentem
callbacku), `migrateCab` z materialu projektu, a ostatnia deska ratunku to
`defaultMaterials.front.thickness`, nigdy goly literal 18.

[AI-INFO] Szafka narozna ze skrzydlami lamanymi ma DWA rodzaje zawiasow i
zaden z nich nie jest zwykly: pierwsze skrzydlo wisi na boku na zawiasie
165 stopni (nazwa pozycji „Zawias 165°", liczona w `computeGeo` przez
`skrzydlaLamane`), drugie wisi na pierwszym na „Zawias lamany 90°" liczonym
w `cornerArmParts`. W tym trybie ramie NIE dostaje zwyklej pozycji „Zawias" —
kiedys dostawalo i zawiasy liczyly sie podwojnie.

[AI-INFO] Fix ramienia przykreca sie od srodka na trojkaty meblarskie, tak samo
jak cokol bez nozek — nie na zadne osobne zlaczki. Wiersz jest podpisany
„fix ramienia", zeby odroznic go od trojkatow cokolu; zestawienie grupuje
pozycje po nazwie ORAZ opisie, wiec te dwa uzycia zostaja osobno.

[AI-INFO] Luz miedzy drzwiami musi byc parzysty, jesli luz brzegowy tez jest
parzysty. Pasmo frontu to szerokosc minus dwa luzy brzegowe, czyli liczba
parzysta; po odjeciu nieparzystego luzu srodkowego nie dzieli sie na rowno i
jedno skrzydlo wychodzi o milimetr szersze. Dlatego domyslny `gaps.between`
to 2, a nie 3 — przy 3 podpowiedz „drzwi roznia sie o 1 mm" wyskakiwala na
KAZDEJ swiezej szafce o parzystej szerokosci. Ten sam luz dziala miedzy
frontami szuflad, wiec jego zmiana rusza tez przyciecie podniesionych tylow. Testy, ktore licza szerokosc
frontu w rogu, musza brac `gaps.between` z projektu, a nie wpisywac liczbe.

[AI-INFO] Dane katalogowe (skrzynki V-BOX, minimalne wysokosci frontow) sa
podane dla plyty 18 mm. Innej grubosci nie blokujemy, ale `computeGeo` daje
wtedy ostrzezenie „Plyta inna niz 18 mm" — 99 procent projektow idzie na 18,
wiec to nie jest szum, tylko sygnal, ze liczby z katalogu wymagaja sprawdzenia.

[AI-INFO] Zestawienie okuc calego projektu (i wydruk) idzie przez
`scalOkucia` — JEDEN wiersz na produkt. Pozycja z polem `use` (krotki opis
zastosowania wraz z rozstawem, np. „cokol skrecany do korpusu (bez nozek),
po obwodzie co ok. 300 mm") laczy sie z innymi o tej samej nazwie, a opis
wiersza wypisuje wszystkie zastosowania z ich liczbami. Etykieta `use` NIE
moze zawierac wymiaru konkretnej szafki — inaczej wiersze znowu sie rozjada.
Pozycja bez `use` (prowadnice, lustra) zostaje osobno, bo tam inny opis
znaczy inny produkt do kupienia. Szczegoly z wymiarami zostaja w `spec` i
widac je w karcie pojedynczej szafki, ktora sie nie scala.

[AI-INFO] Dodajac nowa pozycje okucia: nadaj jej `use`, jesli ten sam produkt
moze wejsc w projekt z kilku powodow, i dopisz cene do `DEFAULT_HW_PRICES`.

[AI-INFO] `SLOWNIK.md` to sciaga: etykieta w aplikacji -> sciezka w danych ->
funkcja, ktora to liczy, plus dokladne nazwy formatek i okuc, kody szybkich
poprawek i spis, co pilnuje ktora suita. Zajrzyj tam ZANIM zaczniesz szukac
po calym `szafki.jsx` — szczegolnie przy narozniku, gdzie sa dwa rozne
katowniki i latwo trafic w niewlasciwy. Zmieniasz etykiete, pole albo nazwe
formatki — dopisz tam wiersz w tej samej zmianie.

[AI-INFO] Regula „minimum 2 na styku": kazdy styk dwoch plyt dostaje co
najmniej dwa laczniki, bo na jednym plyta sie obraca. Stad wzorzec
`Math.max(2, Math.ceil(dlugosc / skok))` wszedzie, gdzie liczymy zlacza —
konfirmaty korpusu i ramienia, trojkaty pod blatem i pod fixem (dwa rzedy,
kazdy z minimum dwoma), wkrety do katownika. Tam, gdzie licznik jest staly,
i tak wychodzi po dwa na styk: wkret 4 x 30 to 4 na wzmocnienie, czyli 2 na
kazdy koniec, a kolek podporowy to 4 na polke, czyli 2 na bok.

JEDYNY udokumentowany wyjatek: cokol skrecany bez nozek dostaje po JEDNYM
trojkacie na kazdy krotki bok (plus rzad wzdluz dlugiego co ok. 300 mm).
Wolno tak, bo cokol jest mocowany z trzech stron naraz — oba konce i dlugi
bok — wiec pojedynczy trojkat na koncu nie ma sie jak obrocic i calosc
zostaje sztywna. To nie jest przeoczenie: nie „poprawiaj" tego przy kolejnym
audycie. Kazdy nowy wyjatek wymaga takiego samego uzasadnienia z geometrii,
a nie samego „tak wystarczy".

[AI-INFO] Oba widoki 3D (bryla zabudowy `Assembly3D` z widokiem 45° i „3D",
oraz pojedyncza szafka `Scene3D`) rysuja przez wspolne `ulozSciany(solids,
proj)`. Nie sortuj scian po sredniej glebokosci — przy duzych plytach (blat,
dno ramienia) srodek lezy daleko i drobne elementy przy krawedzi wychodzily
na wierzch: paski wzmocnien na blacie, styk blatow w rogu, schowana
maskownica ramienia, znikajacy co drugi uchwyt. `ulozSciany` uklada cale
bryly: para, ktorej rzuty (wypukle obrysy) naprawde na siebie nachodza, jest
rozdzielona wzdluz ktorejs osi i ta os mowi, ktora jest dalej. Bryly, ktore
sie przenikaja (plecy w ostatnich 3 mm glebokosci korpusu, plecy we frezie),
rozstrzyga os najmniejszego zakladu. Sciany tylem do widza sa pomijane, poza
bryla polprzezroczysta (alpha < 0.5). Cien zalezy od kierunku sciany, nie od
jej pola na ekranie — inaczej waska maskownica w licu wygladala jak szpara.

`box(...)` w `Assembly3D` przyjmuje na koncu `tag` (np. „blat", „uchwyt",
„noga", „noga-ramie", „maska-korpus", „maska-ramie", „katownik"). Wielokaty
dostaja `data-el` i `data-b` (numer bryly), a `<svg>` — `data-cykle`, czyli
ile razy kolejnosc trzeba bylo wymusic. Suita `bryla3d` pyta przegladarke
(`elementFromPoint`), co lezy na wierzchu, i wymaga zera wymuszen z osmiu
stron. Dokladasz bryle, ktora ma byc widoczna — nadaj jej `tag` i dopisz ja
do testu.

[AI-INFO] Nozki ramienia liczy `armLegPlan(a)`: ramie stoi jak samodzielna
szafka swojej dlugosci — rozstaw z `legPlan({}, len)`, czyli para przy rogu,
para pod wolnym koncem i od 900 mm para posrodku (ramie 1200 = 6 nozek).
Przy rogu ramie mogloby sie oprzec na nozkach szafki naroznej (stoja 40-80 mm
za licem), ale uzytkownik wybral wlasna pare: ramie nie zalezy wtedy od tego,
jak stanie szafka obok. Z tej funkcji biora zamowienie (`cornerArmParts`),
elewacja zabudowy (`AssemblyView`), elewacja szafki naroznej (`FrontView`)
i bryla — wczesniej kazdy z tych widokow rysowal nozki po swojemu.

[AI-INFO] Recznie wpisana liczba nozek (`cab.legs.count`) mniejsza o dwie lub
wiecej od `autoLegs(W)` przy szafce od 900 mm daje podpowiedz z przyciskami
`|legs:<n>` — obsluguje je `NoteLine` przez `setLegs`. Jedna nozka na srodku
dna (liczba nieparzysta) tez sie liczy jako podpora, stad prog „o dwie".

[AI-INFO] „Wyslij do Claude" to opcja TYLKO do pracy na artefakcie wewnatrz
claude.ai — NIE na GitHub Pages i nie w standalone. Artefakt publikujemy
z `capabilities: {db: {}}`; strona pyta `window.claude.use("db")` i dopiero
gdy dostanie magazyn, pokazuje przycisk obok „Zapisz do pliku". Klikniecie
zapisuje dokument `projekt/biezacy` (stala `PROJEKT_DLA_CLAUDE`) z polami
`json` (caly projekt jak z „Zapisz do pliku"), `nazwa`, `szafek`, `wyslano`.
Claude czyta go narzedziem `ArtifactData` (akcja `get`, kolekcja `projekt`,
dokument `biezacy`) na adresie artefaktu MebloProjekt, zapisuje `json` do
scratchpada jako projekt do testow i NIE wrzuca go do repozytorium bez zgody
uzytkownika — to jego prywatny projekt.

Na GitHub Pages przycisku nie ma i nie bedzie: zapis do repozytorium
z przegladarki wymagalby tokenu GitHuba zaszytego w stronie, ktory kazdy
moglby z niej wyciagnac. Tam zostaje „Zapisz do pliku" i wklejenie tekstu
w rozmowie. Uwaga: artefakt z zadeklarowanym `db` jest widoczny tylko w
organizacji wlasciciela — nie da sie go udostepnic publicznym linkiem.
Suita `wyslij` sprawdza oba przypadki (bez magazynu przycisku nie ma,
z atrapa magazynu zapis ma pelny projekt).

[AI-INFO] Przeglad projektu uzytkownika jednym poleceniem:
`node testy/projekt.mjs <plik.json> [katalog-na-zrzuty]` (plik = dokument
z ArtifactData `projekt/biezacy` zapisany w scratchpadzie — skrypt sam wyjmie
pole `json`). Wypisuje ciagi i szafki, bledy/ostrzezenia kazdej szafki,
kolizje otwierania, audyt rysunek 3D ↔ formatki projektu i robi zrzuty
(3D, rzut z gory, elewacja). Wymaga serwera 5205 i swiezego buildu.

[AI-INFO] (2026-10-29) Rog ze zwyklymi szafkami SPRAWDZONY na projekcie uzytkownika
(pomieszczenie 1: „Ściana 2” wjezdza w rog za koncem „Ściana 1”, „Szafka 1 c2” 1095 z fixem
611 i drzwiami 480 z zawiasem od zewnatrz, wstawka plaska przy „Szafka 3”, ktorej drzwi maja
zawias od strony dalszej od rogu): bez bledow i kolizji, formatki = bryla. Poprawiony tylko
opis „ciąg … kończy się N mm przed rogiem” (bylo „zaczyna się … od rogu” przy rogu na koncu
ciagu). Pomysl 2 ponizej jest w praktyce zrobiony przez „Ustaw szafkę w rogu”; zostaja 3 i 4.
[AI-INFO] (ZAMKNIETE 2026-10-29, uzytkownik: „zamykamy wszystkie tematy poza szafka skosna i sprzetami”)
Rog ze zwyklymi szafkami (bez szafki w L) — na realnym projekcie
uzytkownika (zapowiedzial przyklad w artefakcie, 2026-09-28). Stan i pomysly,
zeby nie odtwarzac ustalen od nowa:
- Ustalone: slepa czesc szafki w rogu = glebokosc sasiada + jego front +
  `SLEPY_ZAPAS` 30 mm (u uzytkownika fix jest ok. 5 cm szerszy niz lico
  sasiada, 3 cm wystarcza). Wstawka w rogu: na boku szafki ciagu, ktory NIE
  wjezdza w rog (u uzytkownika w rog wjezdza sciana 2, wiec wstawka jest
  przy ostatniej szafce sciany 1); plaska 18 × 60 na wkrety 4 × 30 co 200,
  szeroka 60 licem na trojkatach (po 2 z kazdej strony), szeroka oklejona
  tylko od dolu. Szczegoly w BLEDY.md „Ustalone — nie ruszac”.
- ZROBIONE 2026-09-28 (pomysl 1): przycisk „Ustaw szafkę w rogu” (akcja
  `slepyrog:`) i kreator rogu przy „+ ciąg” (`utworzCiagZRogiem`) — fix na
  zaslonieta czesc, jedne drzwi, zawias od zewnatrz, uchwyt przy fixie,
  wstawka plaska. Gdy 18 mm nie wystarcza (np. uchwyt szafki w rogu na drodze
  skrzydla sasiada), zostaje kolizja z przyciskiem „Wstawka 60 mm”.
- Pomysl 2: zawiasy drzwi przy rogu domyslnie po stronie dalszej od rogu
  (skrzydlo otwiera sie od rogu) — dzis kolizje otwierania czesto znikaja po
  „Przełóż zawiasy”. Mozna to proponowac automatycznie przy dodaniu szafki
  na koncu ciagu przy rogu.
- Pomysl 3: „Luz w rogu” a wstawka — dzis sumuja sie (luz + wstawka). Na
  realnym projekcie sprawdzic, czy ktokolwiek uzywa luzu bez wstawki; moze
  luz powinien sam proponowac wstawke tej szerokosci.
- Pomysl 4: gorne ciagi w rogu — gorny ciag, ktory w rogu sie KONCZY (stoi od
  poczatku sciany), nie przesuwa sie sam; jesli wchodzi w rog, powie o tym
  tylko kontrola otwierania. Brak gornej szafki naroznej (L albo slepej
  z fixem) — temat na osobna rozmowe.
- Narzedzia do tego tematu: `testy/projekt.mjs` (przeglad), suity `otwier`,
  `narozn`, `wstawka`, `gorne`, `formatki` (audyt, scenariusze wstawki
  i gornych ciagow w L).

[AI-INFO] Klapy (2026-09-28): `col.klapa` "gora"/"dol" przy 1 drzwiach w kolumnie,
front typu "klapa" (nie "door") — dlatego wszedzie, gdzie kod filtruje
`d.type === "door"`, klapa jest pomijana celowo (formatka „Klapa” osobno,
zawiasy bez rozstawu na boku, bez skrzydla w kontroli otwierania; w kolizjach
klapa zamknieta liczy sie jako „front”). Dobor sily: `dobierzPodnosnik`,
tabela `GTV_PD_G00`. Suita `testy/klapy.mjs`.
[AI-INFO] (2026-10-29) Klapy — uzytkownik: „wstepnie wytestowane”. Podnosniki /
amortyzatory rysowane na otwartej klapie (elewacja „Otw.”, ciag, 3D) — `d.podnosniki`,
`podnosnikOdcinek`, `podnosnikBryly`. Rozbudowa: uzytkownik 2026-10-29 „nie dodajemy nic” z listy
(podnosnik gazowy krotki, mechaniczny Easy Up, waga uchwytu w sile, rozworka do klapy w dol) —
nie proponowac ponownie bez nowej potrzeby.
[AI-INFO] (ZAMKNIETE 2026-10-29) Klapy — uzytkownik sprawdzi je sam w innym terminie (2026-09-28);
do tego czasu nie rozbudowywac bez pytania. PDF amortyzatora (PD-ECGDL)
dotarl i jest w `GTV_PD_ECGDL`. Karta PD-ECGDL podaje zgodny zawias barkowy
PD-MD-ZB, ale uzytkownik chce zwyklych zawiasow jak przy skrzydlach.
[AI-INFO] (2026-10-16) Plan wiercen dla zawiasow klapy JEST („zawias klapy” w wiencu/
wzmocnieniu albo w dnie) — poprzedni wpis byl nieaktualny (wytknal to audyt GPT).
[AI-INFO] (2026-10-17) Klapy — braki z poprzedniego wpisu zrobione: mocowania
podnosnika / amortyzatora w planie wiercen (stale `PODNOSNIK_*`, `AMORTYZATOR_*`,
`KLAPA_*` wg instrukcji GTV, s. 3 obu PDF), sufit z ciagu gornego jako przeszkoda
w kontroli otwierania. Gorna szafka i blat juz byly przeszkoda (gorna jest plytsza,
klapa dolnej otwiera sie przed nia); klapa w szafce z kilkoma poziomami dziala
(kazda klapa to osobny ruch, fronty i uchwyty innych poziomow to przeszkody).
[AI-INFO] (2026-10-17) Decyzje uzytkownika o klapach — w BLEDY.md „Ustalone”
(„Montaz podnosnika i amortyzatora”, „Zawias polnakladany”): strona jednego
podnosnika `col.podnosnikStrona`, polka na drodze podnosnika tylko w jego
zasiegu (akcja `polkicof:`), wpuszczana 25 + grubosc frontu, zawias polnakladany
osobno (`hingePol`). Wspornik przy fixie zostaje z wariantem szafki.

[AI-INFO] Audyt calosci: `testy/audyt.mjs` (ok. 4 min, sekwencyjnie). Hook
`audytBryly` zapisuje teraz tez obrys bryly na miejscu (`p`, po obrocie
skrzydla i ustawieniu ciagu w rogu) — po nim audyt szuka brył nachodzacych na
siebie. Nowy scenariusz = jedna linia `await scenariusz(...)`. Przypadki
czekajace na decyzje uzytkownika oznaczaj `znane` (regex), zeby suita byla
zielona, i opisz je w BLEDY.md „Do decyzji”.
[AI-INFO] Plecy za korpusem: `geo.plecyZa` / `geo.glebOdSciany`. W ukladzie
ciagu (odleglosc od sciany) uzywaj `glebOdSciany`, w geometrii szafki dalej
`carcassDepth` (formatki bokow sie nie zmieniaja). Szablon stojacej: 560.

[AI-INFO] Kontrola otwierania (2026-09-28): skrzydla (`swingHit`, cwiartka),
szuflady (`wysuwHit`, prosty wysuw na `d.nl` + uchwyt), klapy (`klapaHit`,
prostokat klapy z gruboscia frontu obracany co 1° wokol wewnetrznej krawedzi
— zwraca ostatni wolny kat). Przeszkody w `swingBodies`: korpusy, fronty,
uchwyty (`uchwytObrys`), wstawki, ramiona, maskownice, blat ciagu. Szuflady
i klapy nie sprawdzaja sie przeciw innym ruchom (nie otwiera sie naraz).
[AI-TODO] (2026-10-19, na pozniej — prosba uzytkownika ze zdjeciami kuchni; 2026-10-29: DUZO POZNIEJ, po sprzetach) Szafka
narozna SKOSNA: front pod katem 45° w rogu, dolna (pod zlewem) i gorna (wiszaca).
Ze zdjec: obrys korpusu to pieciokat; jedne drzwi ramiakowe na skosie (dolna —
uchwyt na gornej ramie, gorna — na dolnej); po obu stronach drzwi waskie paski
w kolorze frontow pod katem 135° (czola bokow albo maskownice); blat ma na rogu
odcinek przedniej krawedzi pod 45°, zlew okragly z ociekaczem w rogu; cokol idzie
skosem; obok z lewej kolumna 3 szuflad, z prawej drzwi; gorna od spodu — dno
pieciokatne, widoczny bok przy okapie.
Projekt (szkic): nowy rodzaj narożnika ciagu obok „szafki w L” i slepego rogu.
Pola: A (wzdluz sciany 1), B (wzdluz sciany 2), glebokosci D1/D2 (z ciagow: 560
dolne, 300 gorne). Obrys (0,0) (A,0) (A,D1) (D2,B) (0,B); skos z (A,D1) do (D2,B),
dlugosc √((A−D2)² + (B−D1)²) — 900×900×560 → ok. 481 mm, 600×600×300 → ok. 424 mm.
Ciagi zaczynaja sie za A i za B (jak przy szafce w L). Formatki: dno, wieniec/
wzmocnienia i polki — pieciokat zamawiany jako prostokat A×B ze scietym rogiem
(A−D2)×(B−D1), oklejany na skosie; 2 boki D×H; plecy na obie sciany (A i B − t);
1 front na skos; cokol — odcinek skosny z polaczeniami 135°; blat — skos przedniej
krawedzi na rogu, oklejenie skosu. Okucia: zawias katowy 45° GTV (HCKT hydrauliczny
kat. s. 79–80, KT kat. s. 90) na boku, jesli drzwi wisza na boku pod 135°.
Bryla 3D i rzut z gory: pryzmy z wierzcholkow (`v` w `__audytBryl`, jak `plytaSkos`
przy lyzwie). Kontrola otwierania: `swingLeaf` dziala na osiach — dla skosu trzeba
cwiartki obroconej o 45° (uchwyty szuflad obok — realna kolizja). Pytania do
uzytkownika w BLEDY.md („Do decyzji” — Szafka narozna skosna). Zdjecia (za zgoda
uzytkownika): `zdjecia/naroznik-skosny/` z opisem `OPIS.md`.
[AI-INFO] (2026-10-21) ZROBIONE ponizsze TODO — szuflady DXS-3D Synchro. Jak to dziala:
`drawer.system === "dxs"` (bez pola = V-BOX); w `computeGeo` kolumna szuflad woła dla
takiej szuflady `szufladaDxs` (zamiast galezi V-BOX) — wspolne zostaja fronty, pas,
luzy i NL z przeszkod (`maxNlFor(..., lista)`). `dr.bokOd/dnoOd/gora` sa w obu
systemach i z nich korzystaja rysunki (nie `vboxGora(dr.rail.h)` — tego nie dodawaj
w nowych miejscach). Rysunki prowadnic: `szufladaOdCzola`, `szufladaZGory`,
`szerWnetrzaSzuflady`; bryla: `skrzynkaBryly` (galaz `sk.system === "dxs"`); wysuw:
`wysuwSzuflady` (B z `DXS.wysuw`). Zmiana systemu: `zmienSystemSzuflady` /
`naSystemSzuflad`; uwagi: w `computeGeo` (dwa systemy w szafce) i `szufladyMsgs`
(ciag/pomieszczenie), akcje `szufsys:` itd. przez `runFix`. `audytwierc` ma
scenariusze tylko V-BOX (sprawdza otwory i boki metalowe) — plan wiercen DXS
sprawdza suita `dxs`.
[AI-INFO] (2026-10-20, szkic sprzed budowy — zrobione 2026-10-21, wyzej) Szuflady na prowadnicach
dolnego montazu, obok V-BOX. Szkic: przy kolumnie szuflad wybor systemu („V-BOX” /
„dolny montaż”); skrzynka z plyty — formatki boki, przod, tyl, dno (oklejanie
gornych krawedzi), wymiary wg karty prowadnicy (szerokosc skrzynki = swiatlo minus
luz z karty, dno wpuszczone, tyl skrocony / z wycieciem, otwory na zaczepy); okucia:
komplet prowadnic + zaczepy na szuflade; NL z listy dlugosci z karty (jak `VBOX.nl`);
plan wiercen: prowadnica na boku korpusu (otwory od dolnej krawedzi i od przodu),
skrzynka (wyciecie i otwor w tyle); kontrola wysuwu i luzu nad skrzynka jak przy
V-BOX; bryla 3D i rysunki skrzynki z plyty. Katalog GTV (kat. s. 128–135):
Modern Slide Pro, 0SHX-18 3D, 0SHX, GCHX18-H, push to open (Modern Slide Pro, 0FPO18),
G10HX-H — pytania w BLEDY.md („Do decyzji”), przed liczbami z karty sprawdz, czy
instrukcja montazu jest w `instrukcje/`.
[AI-INFO] (2026-10-21) Uzytkownik wybral Sevroll DXS-3D Synchro (miekki domyk) —
instrukcja montazu w `instrukcje/Katalog-Akcesoria_PL_2026_online-skompresowany (1).pdf`,
s. 112 (rysunek obrazem 144 dpi, liczby warstwa tekstu: `pdftotext -f 112 -l 112 -layout`),
wyciag w `instrukcje/SPIS.md`.
[AI-INFO] (2026-10-21) DXS-3D — odczyt rysunku s. 112 (powiekszenia: `pdftoppm -r 400 -x … -y …`;
obraz ma 144 dpi, wiec wiecej szczegolow nie bedzie). Pewne z liczb na rysunku:
bok szuflady 18, od boku korpusu do wnetrza szuflady 24,5 → miedzy bokiem szuflady
a bokiem korpusu 6,5; prowadnica pod dnem szuflady, przy boku, przykrecona katownikiem
do boku korpusu (dwa rzedy wkretow co 12); dno szuflady miedzy bokami, 10–12 nad ich
dolna krawedzia; 27 = od spodu prowadnicy do spodu dna; 2 (min.) = od dna korpusu do
spodu prowadnicy. Tabela A/B: A = dlugosc czesci na korpusie (250…380 — przy NL 600
tylko 380!), B = wysuw (200…570). Otwory prowadnicy NL 600 od krawedzi korpusu:
10, 19, 28, 37 | 60, 69 | 165 | 243, 252, 261 | 275, 284 | 339 (z wymiarow 4, 37, 9, 32,
128, 96, 64, 78), przod prowadnicy 4 mm za krawedzia. Niepewne: 37 (do wierzchu dna albo
do gornego rzedu wkretow — na rysunku ta sama wysokosc; jesli wierzch dna, to dno 10 mm),
ktore otwory przykrecac i ile wkretow, otwory dla krotszych NL (tylko rysunek bez liczb),
front wpuszczany (22 / X / 2), tyl skrzynki (⌀6 × 10, 11 i 7 — od ktorych krawedzi;
33 i max 12), zaczep przedni (min. 75 — od czego), otwory ⌀2 pod sprzegla (s. 113, bez
wymiarow), bok 16 / 19 (SKW = LW − 45 / − 51 to tylko wniosek z 6,5 mm luzu), co jest
w komplecie. Brak w instrukcji: luz nad skrzynka, z czego i jak skrzynka (przod/tyl
miedzy bokami?, grubosc i mocowanie dna), polozenie frontu wzgledem prowadnicy.
[AI-INFO] (2026-10-21) DXS-3D — odpowiedzi uzytkownika na powyzsze sa w BLEDY.md
(„Ustalone” → Szuflady DXS-3D Synchro): „37” = gorny rzad wkretow, X = grubosc frontu,
tyl do spodu dna (bok − 10), dno na konfirmaty przez boki, 33 = szerokosc prowadnicy,
75 od boku dna wolne, komplet = wszystko. Najwazniejsze dla planu wiercen: kreska
spodu prowadnicy na boku + odsuniecie od czola (4 / X + 4), bez otworow.
Zrzut z zaznaczonym „37” byl w scratchpadzie sesji (pdftoppm s. 112, -r 300,
-x 150 -y 950, opisy ImageMagick `convert -draw/-annotate`).
[AI-INFO] (2026-11-04) Sprzety w zabudowie — etap 1 zrobiony: piekarnik i mikrofala jako rodzaj
kolumny „Sprzęt” (`col.sprzet`, opis `opisy/sprzety.md`), bryly i drzwi w `swingBodies`.
Szafka luzem (bez ciagu) nadal nie ma kontroli otwierania — `openingMsgs` idzie po ukladzie ciagow.
[AI-INFO] (2026-11-05) Lodowka w kolumnie zrobiona: typ „Lodówka” — front slizgowo / na stale /
bez frontu (wolnostojaca we wnece), 1 albo 2 fronty (dolny z pola). Decyzje uzytkownika 2026-11-05:
mocowanie do wyboru, takze bez frontu („wolnostojąca lodówka może stać sama we wnęce pomiędzy bokami
lub bokiem a ścianą lub w ogóle wolnostojąca”); „1 albo 2, podział z pola”; zmywarka — „Cokół ciągu
idzie dalej”; plyta i zlew — „Nad szafką, z przesunięciem” (wyciecie na srodku wybranej szafki,
typowo 50 mm od przodu blatu, pola przesuniecia).
[AI-INFO] (2026-11-05) Plyta i zlew zrobione: wyciecia w blacie roboczym ciagu (`cab.blatWyciecia`),
opis w `opisy/sprzety.md`. Tylko blat roboczy ciagu (nie wlasny blat szafki); kawalek z lyzwa w rogu
rysuje sie w 3D bez otworu (`plytaSkos`).
[AI-INFO] (2026-11-05) Sprzet w ciagu zrobiony: `cab.sprzetCiagu` (zmywarka / lodowka wolnostojaca),
`computeGeo` → `geoSprzetuCiagu` (`geo.bezKorpusu`) — geometria z pustej szafki tej szerokosci, bez plyt
korpusu, okuc i wiercen. Kazde nowe miejsce, ktore pyta o korpus szafki w ciagu (wieniec, plecy,
wieszanie, scalanie), musi pominac `bezKorpusu`; lodowka wolnostojaca liczy sie jak slupek
(`lodowkaCiagu`: poza blatem, bez wspolnych wymiarow ciagu, cokol z przerwa `rp.segmenty`).
Pod wycieciem w blacie (2026-11-05): kontrola nachodzenia w `worktopMsgs` (bryla do `podBlatem`),
lezace wzmocnienie — przyciski stojace / z wycieciem (`rail.podWyciecie`), laczniki przestawiane
(`lacznikiWzmocnienia`). Od 2026-11-06 wzmocnienia poziome, czolowe i tylne sa na konfirmatach (2 na koniec,
plan wiercen), pionowe i z wyborem „Wkręty 4 × 30” na wkretach. Przy przegrodzie (2026-11-08, poprawione tego
samego dnia): przesuniecie konfirmatow z obu stron NIE DA SIE SKRECIC po kolei (uzytkownik) — domyslnie trojkaty
(`trojkatyNaKoncu`), ostrzezenie z przyciskami „Prawa na 1 konfirmacie” (`przyPrzegrodzie`, `montazKolejnosc`),
„Przegroda niższa” (`przegrodaNizsza`, jedna formatka nad przegroda), dwie przegrody (wspolne / osobne dna),
„Tak zostaje”. [AI-INFO] Zasada w AGENTS.md: kazde laczenie sprawdzac pod katem kolejnosci montazu.
Na pozniej: sprzet w poziomie kolumny (odcinku), wiersz sprzetu w zamowieniu (teraz poza zamowieniem).

[AI-INFO] Szafka w L: `CORNER_L_D` = 560 (jak stojaca), ramie 640. Pusty ciag
za rogiem liczy glebokosc od sciany z domyslnymi plecami HDF (`runFrontDepth`).
W uwagach i UI glebokosc ramienia = `armKorpus(a)` (bez plecow).
[AI-INFO] Polka przy wsporniku pionowym fixu: na cala szerokosc, plytsza o
wspornik (`c.shFront`/`c.shD`), kolki w bokach — tak ustalil uzytkownik.
[AI-INFO] Frez pod HDF (`cab.backGroove`) = frez od tylu na krawedzi bokow,
wienca i dna (w UI zawsze „frez”, nie „wręg” — prosba uzytkownika): `depth` 16 (z grubosci plyty), `offset` 3 (w strone drzwi, HDF
zlicowany z tylem), `play` 1 na strone. `backIntrusion = grOff`, HDF z0 =
cd - grOff. Stare {16, 4} bez `wreg` migruja w `migrateCab`. Suita `wreg`.

[AI-INFO] Audyt rysunkow 2D (`testy/audyt2d.mjs`): prostokaty SVG w jednostkach
viewBox przez getCTM, porownanie z rzutami `window.__audytBryl` (bryla samej
szafki, zamknieta i otwarta) oraz widoki „Ciąg” i „Zabudowa z góry” (uklad osi szukany wsrod obrotow).
Uchwyty na elewacjach rysuje `UchwytElewacja` (wspolny obrys `uchwytObrys`).
[AI-INFO] Szuflada V-BOX wg instrukcji (instrukcje/Folder-Szuflada-V-BOX-18mm-online.pdf,
str. 6): tyl rowno z gora boku, `tylOd` = bok - tyl (9-10 mm) nad dolem boku, dno
dochodzi do tylu. Podniesiony tyl: nie wyzej niz gora frontu szuflady (blad), nie
nizej niz bok, pod tym co wyzej z luzem BACK_CLEAR. Instrukcje trzymamy w `instrukcje/` (spis: `instrukcje/SPIS.md`).
[AI-INFO] Gorna szafka w L (2026-09-29): szablon `naroznikLgorny` (CORNER_LG_W/ARM),
narożnik pary gornych w `runLayout` tylko gdy przy rogu stoi szafka z `corner.on`
(`corner.gorny`, owner wg tego, gdzie stoi szafka w L), `pair.dosuniety` dosuwa
gorny ciag do konca dolnego, `gornyPodRamie` rysuje pusty gorny ciag pod ramie.
Zrobiony wariant A ponizej; B i reszta pytan — BLEDY.md „Do decyzji”. Suita `gornaL`.
[AI-INFO] Wariant B wzmocnienia tylnego i zawieszki zrobione 2026-09-29 (`postRects`,
`shNotch`/`polkaCzesci`, `geo.zawieszki`). Nowe miejsce rysujace katownik ma czytac
`geo.postRects`, nie liczyc polozenia samo. Dokladne wymiary otworow zawieszek — gdy
uzytkownik przysle karte zawieszki (wtedy do `instrukcje/`).
[AI-INFO] (historia) Gorna szafka narozna (uzytkownik 2026-09-28) — na wzor dolnej, te same
zasady (slepy rog z fixem/drzwiami/wstawka albo szafka w L z ramieniem). Roznice:
wieniec zamiast wzmocnien, dno widoczne od dolu, bez cokolu i blatu, gl. ok. 300.
Tylne wzmocnienie w tylnym narozniku — dwie opcje do wyboru w UI:
  A) jak w dolnej: na dnie, po kacie plyty;
  B) dwie plyty skrecone pod 90°, obrocone o 180° — kat prosty skierowany do
     srodka szafki (od zbiegu scian 1 i 2).
Zawieszki: przy A — jedna po lewej stronie „szafki” (korpusu), druga po prawej
stronie „ramienia”; przy B — dwie w czesci „ramienia” (na boku wzmocnienia i na
boku ramienia) albo analogicznie obie w czesci „szafki”.
[AI-INFO] Slupek (szablon) zostaje 600 w glab (uzytkownik 2026-09-28); glebsza
szafka w ciagu daje ostrzezenie, ze reszta odsunie sie od sciany (`runCabMsgs`).

[AI-INFO] Audyt 2D rogu (`audyt2d`, `tylkoInfo`), stan 2026-10-11 — zostaje tak (decyzja użytkownika, BLEDY.md „Ustalone”): slepy rog i szafka
w L w rogu przechodza scisle; „szafka w L sama z gory — 15 mm cokolu” juz nie wystepuje
(wyjatek ZNANE zdjety). Zostaje tylko widok „Ciąg” (elewacja jednej sciany), gdy szafka
z sasiedniej sciany stoi przed koncem tej sciany (rog „wjezdza” sasiad: U z trzech
scian, gorne ciagi w L): elewacja jej nie rysuje (gorne w L) albo rysuje przekrojem
z krzyzem (U) — bez jej boku, uchwytu i nozek. Bryla 3D „Ciąg”, rzut zabudowy, formatki,
okucia i kontrola kolizji sa poprawne; to tylko rysunek elewacji.

[AI-INFO] Rozkroj automatyczny (2026-09-29): `autoPlan` liczy `buildCutPlan` po
`ROZKROJ_ZWLOKA` (1 s; powyzej `ROZKROJ_DUZY` = 40 szafek — 5 s) od ostatniej zmiany
`rozkrojKlucz` = JSON calego wejscia rozkroju (formatki z wymiarami, iloscia,
plyta z kolorem, slojami, arkuszem blatu). Arkusz 2800 × 2100, okrawanie i rzaz sa
stale — gdyby staly sie ustawieniem, trzeba je dopisac do klucza. Mozliwy powod
przycinania — patrz BLEDY.md „Do decyzji”.

[AI-INFO] Warstwa „Pomieszczenia” ZROBIONA 2026-09-29 (opis w SLOWNIK.md, pasek
„Pomieszczenia”; zasady w BLEDY.md „Ustalone”). Niezmiennik: ciagi polaczone rogiem
(`corner.of`) albo pietrem (`wall`) sa zawsze w jednym pomieszczeniu — pilnuje tego
loadProject (migracja), `makeRun(runs, roomId)`, kandydaci rogu i kreator (tylko
ciagi pomieszczenia) oraz `przeniesCiagi` (cala `grupaCiagow`). Dzieki temu
`projectLayout(project).info` moze laczyc uklady pomieszczen bez kolizji kluczy.
Pierwotny plan (dla porownania):
Projekt → Pomieszczenia → ciagi/sciany → szafki. Decyzje uzytkownika: istniejace
projekty otwieraja sie jako „Pomieszczenie 1”; rozkroj i wycena domyslnie dla
calego projektu (jedno zamowienie), podglad pomieszczenia osobno; usuwanie
pomieszczenia z szafkami — zawsze pytanie: usun z szafkami albo przenies do innego.
Zakres: `project.rooms`, `run.roomId`, `item.roomId` (szafka w ciagu dziedziczy po
ciagu), wybor pomieszczenia nad paskiem ciagow („+ pomieszczenie”, „Cały projekt”),
Zabudowa/rogi/kolizje/blaty tylko w obrebie pomieszczenia (`drawableRuns`,
`projectLayout`), formatki/produkty/wycena z przelacznikiem pomieszczenie/calosc,
uwagi pomieszczenia + licznik bledow w innych, PDF z rozdzialami na pomieszczenia
i zbiorczym zamowieniem, nowa suita, migracja starych projektow. Nazwa w UI:
„Pomieszczenie” („Zabudowa” zajeta przez widok).

[AI-INFO] Analiza brakow kontroli (2026-10-04). Wczesniejsze audyty sprawdzaly
konstrukcje i wnetrza osobno, na szafkach wpisanych recznie z wiencem i dnem —
bledy wychodzily na skrzyzowaniach (szuflady pod blatem bez wienca, wspornik pod
wzmocnieniem, NL przy plecach z plyty, klapa bez wienca). Stad dwa nowe audyty:
`audytmacierz` (konstrukcja × wnetrze × skrajne wymiary) i `audytzabudowa`
(kuchnia skladana przyciskami, tak jak robi to uzytkownik). Zasada na przyszlosc:
nowa konstrukcja albo nowy rodzaj wnetrza = nowy wiersz w `KONSTRUKCJE`/`WNETRZA`
w `audytmacierz.mjs`, a nie osobny test na jednej szafce. Oczekiwane bledy (np.
klapa w dol bez dna) idą do mapy `OCZEKIWANE`, nie do wyjatkow w sprawdzeniach.
Pomocnik `symwysuw.mjs` wymaga kolorow rol plyt (K/F/P) — bez nich nie odrozni
frontu od korpusu i zwraca 0 szuflad (patrz `audytzabudowa`, ustawianie `mat`).
[AI-INFO] Zrobione 2026-10-04 (decyzje uzytkownika): szafka w L z kreatora bierze
glebokosc sasiedniej sciany, pusty ciag dolny — glebokosc ciagu obok albo 560,
blat roboczy 38 na bokach miesci sie w H (BLEDY.md „Ustalone”).

[AI-INFO] Druga runda braków kontroli (2026-10-04, zgłoszenie użytkownika: brak blatu
w widoku szafki, zlane fronty z boku, wysuw, tył szuflady). Wnioski:
- audyt porównujący 2D z 3D nic nie da, jeśli obie strony mają ten sam brak (blat nie
  istniał ani w 2D, ani w 3D samej szafki) — dlatego `audyt2d` sprawdza też wprost,
  że blat ciągu jest w 3D szafki pod blatem;
- tolerancje w audytach chowały błędy: „pas frontów ze szczelinami do 4 mm” przepuszczał
  zlane fronty — przy nowej tolerancji zawsze napisz, jaki błąd mogłaby schować;
- scenariusze audytów brały szafkę wolnostojącą z wieńcem; szafka, którą robi
  użytkownik (pod blatem, z parą wzmocnień), musi być w każdym audycie — wzór bierz
  z aplikacji („+ ciąg”, „+ szafka”), nie składaj ręcznie;
- test losowych edycji (`losowe`) znajduje kombinacje, których nikt nie wypisał
  (HDF we frezie × pod blatem) — przy nowej opcji dopisz ją do `ZMIANY` w `losowe.mjs`.
[AI-INFO] Geometria skrzynki V-BOX w pionie — zrobione 2026-10-05 (niżej).

[AI-INFO] Skrzynka V-BOX w pionie (2026-10-05). Rysunki w folderze V-BOX są
schematyczne: pomiar wektorów dał 22,5–32,5 mm dla tej samej wielkości — nie mierz
z nich. W skali są tylko otwory frontu (32 / 47,5) na rysunku „Front do szuflady
80 mm” i tam góra boku wypada 95 mm nad dołem prowadnicy = min. front. Stąd
`vboxGora/vboxOdProw/vboxDno` liczone z tabel `VBOX.minFront.overlay` i `VBOX.backH`.
Użytkownik sam zwrócił uwagę, że bok stoi na górnej części prowadnicy — przy
wątpliwościach co do okuć pytaj o pomiar prawdziwej szuflady.

[AI-INFO] Napisy rysunków szafki w PDF (2026-10-21, audyt GPT PDF-1). W druku
`FrontView`/`RearView`/`TopView` dostają `druk` (szerokość widoku w mm) i liczą
skalę napisów `kz` (`drukKUkladu`); CSS `PRINT_CSS` powiększa każdy `<text>` w
`.rp-widok` o `--k` od jego zaczepienia. Zasady przy nowym napisie w tych widokach:
- **nie dawaj `transform` na `<text>`** — w druku CSS `transform` go nadpisuje
  (obrót znikał); obróć grupę `<g transform=…>`, a napis zostaw bez atrybutu;
- napis w środku płyty/frontu: `style={kz > 1 ? { "--k": kNapisu(kz, txt, fs, wolneMiejsce) } : undefined}`,
  drobny (16–18): `kMaly`; opis wymiaru z innym powiększeniem: `DimH`/`DimV` `kd`;
- nowa kolumna wymiarów przy szafce: `kolumnaDruk(szerEkranu, liczbaZnakow, kz)`
  w `uklad(kz)`, inaczej w druku wejdzie na sąsiednią;
- na ekranie `kz === 1` i każda zmiana układu ma iść gałęzią `kz > 1`;
- sprawdzenie: `node testy/pdfczytelnosc.mjs` (z `PROJEKT=` na projekcie użytkownika),
  podgląd zrzutów widoków z druku — pomocnik w scratchpadzie sesji (`pdfzrzut.mjs`:
  wydruk przechwycony w `window.print`, `.print-only` wklejone w body, zrzut `.rp-widok`).

[AI-INFO] Audyt szuflad przez interfejs (2026-10-21, zgłoszenie użytkownika po
DXS-3D). `testy/audytszuflad.mjs` klika jak użytkownik i po każdym kroku sprawdza
Uwagi, formatki ↔ 3D, kolizje skrzynek i frontów, wysuw (`symwysuw`), wzmocnienia
spod blatu i resztki ustawień klapy. Cały przebieg ok. 5 min — przy poprawkach
puszczaj wybrane scenariusze: `TYLKO=D,O PELNE=1 node testy/audytszuflad.mjs`.
Na co uważać przy pisaniu nowych scenariuszy:
- poziomy w Strukturze są od góry (`[...geo.levels].reverse()`), kolumny od lewej —
  `wStrukturze(nazwa, odDolu, title, odGory)` liczy od końca albo od początku listy;
- dane wpisane wprost do localStorage (`doZapisu`) omijają `editLevels`, więc para
  wzmocnień spod blatu nie przechodzi sama do górnego poziomu — buduj poziomy z nią
  w górnym albo klikaj przyciski;
- „błąd” w audycie przy ręcznie ustawionym układzie, który zawsze jest zły (np. 3 V-BOX
  w połowie szafki pod blatem), to poprawna uwaga aplikacji, nie błąd — taki stan
  albo testuj jako oczekiwany błąd, albo nie ustawiaj go.

## Makieta „Dodaj” (2026-11-08)

[AI-INFO] `makiety/dodaj.html` — osobna strona bez obliczen (artefakt https://claude.ai/artifact/5m43AjCMCw141KoT2AypyJ),
nie podlaczona do aplikacji ani do GitHub Pages. Zakladki „Dodaj” po lewej, paleta AGD z lista i opisem „Co zrobi
program”, rysunek ciagu (blat z gory + widok z przodu) po prawej; przeciaganie wskaznikiem (mysz i palec, `pointer*`),
na telefonie „dotknij sprzet, potem miejsce”, „Przesuń” dla postawionego. Uzgodnienia z uzytkownikiem: jedna wspolna
makieta, najpierw AGD, potem „klocki” (szafka z miniaturami wzorow, polki, drzwi/klapy, szuflady, przegroda,
wzmocnienie — „budowa jak dla amatora”); w aplikacji zakladka AGD pod karta „Płyty”, stare miejsca zostaja.
[AI-INFO] Wersja 2 (uwagi uzytkownika 2026-11-08): sciana z szerokoscia (pole, ±100, „wolne N mm” / „brakuje N mm”,
„Poszerz ścianę do …”, „Usuń …”), koniec ciagu = cale wolne miejsce, „+” przy stykach i podglad, gdzie stanie sprzet,
waska szyna zakladek z ikonami (wiecej miejsca na rysunek).
[AI-INFO] Wersja 3 (2026-11-08): wymiary sprzetu do wyboru (`ROZM`: plyta 30/60/80/90, zlew 1 komora / z ociekaczem /
2 komory, piekarnik 60 / kompakt 45, mikrofala 38/45, lodowka 178/122, zmywarka 60/45, wolnostojaca 60/70/90), w slupku
sama mikrofala / sam piekarnik na wysokosci blatu, oba — piekarnik nizej (700), „Zamień miejscami”, wlasna wysokosc
(`a.y0`, ±50, „Na wysokość blatu”), przelaczniki „AGD i zlew” (wylaczone: wyciecia i puste wneki), „Ciąg górny”,
„Ciąg dolny” (zawsze jeden widoczny).
[AI-INFO] Wersja 4 (2026-11-08): okap (`OKAP`: podszafkowy / teleskopowy / wklad / kominowy, 50/60/90, odleglosc od
plyty z wymiarem, min. 650 nad indukcja — EN 60335-2-31 wg instrukcji Solgaz, gaz 750; przycisk „Szafka nad okapem
krótsza, dół na …” / „Okap wyżej”), rzut szafek gornych (320) i okapu na blat z gory przy „Ciąg górny”, „Pod blat”
w slupku (gora sprzetu rowno z blatem) i ostrzezenie o wysokiej mikrofali (`MIKRO_MAX` 1300 — prog ustalony z uzytkownikiem
2026-11-08; uzytkownik: „kiedyś będzie musiało być ostrzeżeniem w aplikacji głównej”). Zapis: localStorage
(`makieta-dodaj-v1`) + „Wyślij do Claude” / „Wczytaj wysłaną” — artefakt z `db`, dokument `makieta/biezaca`
(pola `json`, `uwagi`, `kiedy`, `okno`, `zaznaczony`). Odczyt: `ArtifactData get` (collection `makieta`, doc
`biezaca`), potem wczytac stan do makiety lokalnie (localStorage przed zaladowaniem) i zrobic zrzut w szerokosci `okno`.
[AI-INFO] Wersja 5: w slupku „Góra do dołu szafek górnych” (gora wneki = dol szafek gornych 1400 — polka nad sprzetem
w linii den szafek gornych, doly frontow w jednej linii; przerywana linia na rysunku), drugi sprzet zjezdza pod spod.
To samo trzeba bedzie miec w aplikacji (wnęka w słupku: dół / pod blat / na wysokość blatu / do dołu szafek górnych).
[AI-INFO] Wersja 6: kazda zmiana wysokosci w slupku przez `ustawWys` — drugi sprzet, ktory by nachodzil, sam zjezdza
pod spod / nad (przerwa 35); „Razem” (`slupek.razem`) — piekarnik i mikrofala jako blok z polka 18 miedzy nimi,
przesuwane razem (kotwica: dolny sprzet); „Zamień miejscami” zostawia dol bloku na miejscu.
[AI-INFO] Wersja 7: okap na dowolnej wysokosci (pole „dół okapu”, ±50, „= dół szafek górnych”, „650 nad płytą”;
przy okapie w szafce / pod szafka przesuwa sie dno szafki nad nim — `gorne[id].y0`, kominowy — sam `a.y0`).
[AI-INFO] Wersja 8 — klocki (uzytkownik 2026-11-08: „budowa jak dla amatora”): zakladki Szafka / Półki / Drzwi i klapy /
Szuflady / Przegroda / Wzmocnienie. Szafka: miniatury `WZORY` (1 drzwi 450, 2 drzwi 800, szuflady 600, zlewowa 800,
slupek 600) przeciagane w ciag jak zmywarka (grupa „ciag”). Pozostale klocki (`KLOCKI`, grupa „szafka”) upuszczane na
korpus: polka +1 (max 6), przegroda, wzmocnienia (`q.wzm`: lezace / stojace / pionowe, „para pod blat”), front
(`q.front`: drzwi1 / drzwi2 / klapaG / klapaD / otwarta), szuflady (`q.drawers`, `q.szuflDrzwi` — zastepuja front,
pelne szuflady kasuja polki i przegrode). Bez celow: szafki ze sprzetem we wnece (front ustawia program), szuflady
i wzmocnienia pod blat w slupkach, polki/przegroda w pelnych szufladach. Karta szafki (dotknieta szafka, w kazdej
zakladce, tez w AGD): szerokosc, front, polki −/+, przegroda, wzmocnienia, „Co zrobi program”, „Przesuń w ciągu”,
„Usuń szafkę”. Przelacznik „Fronty” (wylaczony — wnetrze); na zakladkach polek, przegrody i wzmocnien wnetrze widac
samo. Szafke przesuwa sie przeciagnieciem korpusu (`.szaf`, typ `szafkaPrzes`).
[AI-INFO] Wersja 10 (uwagi uzytkownika 2026-11-08): zmywarka wolnostojaca (`zmywarkaW`, 60/45, „Pod blatem” — pokrywa
zdjeta, ok. 815–820, blat nad nia / „Z własną pokrywą” — ok. 850, blat konczy sie przy boku; cokol ciagu z przerwa,
bez frontu meblowego). Plyta i zlew: pola wymiarow z karty modelu (`a.wym` nadpisuje `ROZM`, wybor rozmiaru wraca do
typowych): plyta — szklo sw × sd, kaseta z elektronika kw × kd, wyciecie ww × wd, wysokosc h od wierzchu blatu
(typowo 51–54, slim 44 — Samsung / Electrolux Slim-Fit, z okapem w plycie 150–230, np. Samsung CC90H84 217);
zlew — rant, wyciecie, glebokosc komory (typowo ok. 200, np. Franke UBG 611-78: 780 × 500, wyciecie 760 × 480,
komora 220). Wyciecie 50 od przodu blatu. Kontrole w makiecie: wyciecie plyty szersze niz wnetrze szafki, kaseta
wieksza niz wyciecie, szklo / rant nie zakrywa wyciecia, za malo blatu z tylu, kaseta / komora pod blatem a lezace
wzmocnienie, szuflady (> 30 mm pod blatem), polka pod zlewem, plyta gleboka (> 120). Widok z przodu: kaseta i komora
przerywane pod blatem (pomaranczowe, gdy cos przeszkadza).
[AI-INFO] Wersja 11 (uzytkownik 2026-11-08, „opcja 2, ale z głębokością kasety — przy kontroli nachodzenia dzieją się
cyrki”): plyta bez pola wyciecia — wyciecie = kaseta + `WYC_LUZ` (3 mm z kazdej strony, przykladowo, do potwierdzenia);
pola: szklo, kaseta szer. × glab., kaseta w dol od wierzchu blatu. Karta pokazuje wyciecie i polozenie kasety w blacie
(od przodu 53, do tylu, w dol / pod blat) oraz uwage przy stojacym wzmocnieniu. Zlew bez zmian (wyciecie z szablonu).
[AI-INFO] Wersja 12 (uwagi uzytkownika 2026-11-08): luz wyciecia 3 mm ustalony. Przelacznik rodzaju zabudowy
(„przełącznik rodzaju”, a nie pelne pomieszczenia — te przyjda z aplikacji): Kuchnia / Szafa (bez blatu) / Szafka
wolnostojaca; kazdy rodzaj ma swoj uklad (`rodzaj`, `inne`), wlasne wzory (`WZORY[k].rodz`), szafa bez AGD, blatu
i ciagu gornego, szuflady w szafie na dole (220) pod drzwiami, klocek „Drążek na wieszaki” (`q.drazek`); wolnostojaca
bez sciany, na nozkach, wysokosc `q.h`. Zakladki „Dodaj / zmień”, przypiete przy przewijaniu, podswietlenie po
najechaniu tylko przy myszy (na dotyku zostawalo), „Szuflady” nad „Półkami”, klocek „1 szuflada”. Zlew z ociekaczem —
ociekacz z lewej / z prawej. Szafki gorne klikalne: `gorne[id] = { y0, front, polki, przegroda, brak }`, karta (dol od
podlogi, front, polki, przegroda, „Bez szafki górnej”), klocki (polki, przegroda, fronty) upuszczane tez na gorne.
Lodowki: wolnostojaca — w × h × d + luzy (boki 50, nad 100, tyl 50 — typowo), miejsce = w + 2 × luz, „wystaje przed
blat”; do zabudowy — wneki 88/102/122/140/158/178/194 (178 typowo), wlasna wysokosc wneki, front slizgowo / na stale /
bez frontu, 1 albo 2 fronty (wysokosc dolnego), zawiasy L / P (symbol otwierania — wierzcholek po stronie zawiasu).
Plyta i zlew: polozenie na blacie — od poczatku blatu (lewy koniec odcinka) do lewej krawedzi wyciecia i od przodu
(`a.przes` od srodka szafki jak w aplikacji, `a.odPrzodu`), wymiar na rzucie z gory, kontrole: poza wnetrzem szafki,
< 50 od poczatku / konca / tylu blatu, nachodzenie albo < 50 miedzy wycieciami.
[AI-INFO] Wersja 13: „Szuflada + drzwi” — szuflada u gory (170) albo na dole (200, `q.szuflDol`), w reszcie 1 albo
2 drzwi (`q.drzwiIle`, domyslnie 2 przy szer. > 500); we wnetrzu polki i przegroda tylko w strefie drzwi, skrzynka
szuflady w swojej strefie (wczesniej rysowala sie jedna szuflada na cala szafke).
[AI-INFO] Wersja 14 (uwagi uzytkownika 2026-11-08): okienko „Co zmienić?” — dotkniety element nie pasuje do otwartej
zakladki (np. szafka przy „AGD”, gorna przy „Szufladach”) → lista zakladek (+ sprzet w szafce), wybor przelacza
zakladke; sprzet dotkniety poza AGD — od razu AGD. W zakladce Szafka listy „Ciąg dolny” i „Ciąg górny” (zaznaczona gorna
— jej lista pierwsza, „×” = bez szafki gornej), pola calego ciagu gornego (dol / gora, `ciagGorny` w zapisie; `GORNE0`,
`GORNE` sa teraz zmienne). Wysokosc korpusu slupka (`q.h`, „= równo z górnymi”, wlasna, do 2200). Slupek ze sprzetem:
strefy „Pod sprzętem” / „Nad sprzętem” (`q.strefy.dol/gora`: front, szuflady, polki) — klocki upuszczane na strefy
i przyciski w karcie. Polki w kolumnach przy przegrodzie (`polkiL`, `polkiP`; kolumna z miejsca upuszczenia). Lodowka
podblatowa do zabudowy w ciagu jak zmywarka (`lodowkaP`, wneka typowo 820 × 600 × 550 — Bosch KU22LVFD0, Smeg U8L080DE)
i lodowka do zabudowy w szafce dolnej (wneka „82 pod blat”, boki do podlogi, bez dna, kratka w cokole); wolnostojaca
„na równo z meblami” (Kitchen Fit: ok. 2,5 mm z boku, 15 nad, uchwyty z zestawu, szafka nad nia). Rzut szafek gornych
na blacie nie lapie dotkniec (plyta pod nim byla nieklikalna). W panelu AGD lista „W projekcie” na dole, opcje wyzej.
[AI-TODO] Pomysl uzytkownika do rozwazenia przy scalaniu makiety z aplikacja (2026-11-08): przelacznik „Tryb: makieta /
zaawansowany” — makieta (przeciaganie, klocki, proste karty) i tryb zaawansowany (obecna aplikacja), na tych samych
danych projektu.
[AI-INFO] Wersja 15 (uzytkownik 2026-11-08: wysokosci polek „teraz: przeciąganie”): polke we wnetrzu chwyta sie
i przesuwa w gore / dol (co 10 mm, najmniej 60 od sasiednich, 40 od dolu / gory strefy); `pozPolek[k]` (k: "" / L / P)
od dolu strefy polek, dziala w szafkach dolnych, gornych i strefach slupka; przy zaznaczonej szafce wymiar przy polce;
„Półki po równo” w kartach; zmiana liczby polek wraca do rownych odstepow. W aplikacji polozenia polek juz sa — przy
scalaniu przeciaganie ma pisac w nie (rzedy otworow, swiatlo).
[AI-INFO] Wersja 16 (uwagi uzytkownika 2026-11-09): uchwyty polek i szuflady tylko w zaznaczonej szafce (inna najpierw
sie zaznacza — obraz nie skacze w trakcie przeciagania). „Szuflada + drzwi”: szuflade przeciagasz pod / nad drzwi
(`szuflDol`), linie podzialu — wysokosc szuflady (`szuflH`, 100–400, „Szuflada typowa” wraca do 170 / 200). Jedna
„Lodówka” w palecie AGD (`lodowkaM`: slupek / szafka dolna albo miejsce w ciagu) i „Rodzaj lodówki” w karcie (jak okap):
do zabudowy w slupku / podblatowa w szafce / podblatowa w ciagu / wolnostojaca / na rowno z meblami — `zmienLodowke`
przestawia miejsce (slupek 600 albo szafka 600 z wneka w miejscu pozycji ciagu i odwrotnie).
[AI-TODO] Przy scalaniu makiety z aplikacja (uzytkownik 2026-11-09): w makiecie domyslnie WSZYSTKIE widoki jak
w aplikacji — zamkniety, otwarty, z boku, z gory, 3D — z funkcji rysujacych aplikacji, na tych samych danych (nie
budowac ich osobno w makiecie przed scaleniem).
[AI-INFO] Wersja 17 (uzytkownik 2026-11-09: „zawsze wybieramy, co chcemy zmienić, i aktywne tylko to, co wybrane”):
karta szafki / gornej pokazuje tylko czesc otwartej zakladki (Szafka i AGD — cala; Szuflady, Drzwi i klapy, Polki,
Przegroda, Wzmocnienie — swoja), polki chwyta sie tylko w zakladce Polki, szuflade tylko w Szufladach. Pojedyncze
klikniecie tylko zaznacza (nie odznacza); szafka spoza zakladki (np. przy AGD) — w panelu wybor „Co zmienić?”;
dwuklik / podwojne dotkniecie (wlasne wykrywanie — rysunek przerysowuje sie miedzy kliknieciami) albo prawy przycisk —
okienko „Co zmienić?”. Dwuklik na polce — okienko swiatla: najnizsza od dna szafki (dno 18), wyzsza od polki ponizej
(polka 18); etykiety przy polkach pokazuja swiatlo (↕).
[AI-INFO] Wersja 18 (uzytkownik 2026-11-09): przeciagana polka najechana na polke innej szafki (albo drugiej kolumny,
w promieniu 45 mm) staje na tej samej wysokosci od podlogi (bez zaokraglania do 10), linia pomocnicza „równo” przez
caly rysunek; kazda narysowana polka ma `.polkaV` z polozeniem (data-yy, x0, x1). W aplikacji: to samo jako wyrownanie
do polek sasiednich szafek (te same rzedy otworow).
[AI-INFO] Wersja 19 (uzytkownik 2026-11-09: „luz z boku każdy — raczej z lewej, z prawej i od tyłu”): lodowka
wolnostojaca ma luz z lewej (`lL`) i z prawej (`lP`) osobno (stary `lb` czytany jako oba), miejsce w ciagu = lL + szer.
+ lP; lodowka stoi od lewego luzu; na rysunku obrys miejsca (przerywany) i wymiary luzow w szczelinach (z boku pionowo,
nad lodowka poziomo), z gory obrys miejsca z luzem z tylu. „Na równo z meblami” — 3 / 3 / 15.
[AI-INFO] Wersja 20 (uzytkownik 2026-11-09: „brakuje mikrofali wolnostojącej i ekspresu do zabudowy i wolnostojącego”):
ekspres do zabudowy (`ekspres`, wneka 45 w slupku; typowo 560 × 450 × 550, front 595 × 455 — np. Electrolux KKK994500T),
mikrofala wolnostojaca (`mikrofalaW`, 20 / 23 / 25 l, np. Teka 20 l 440 × 258 × 340) i ekspres wolnostojacy (`ekspresW`,
24 / 22 cm, np. De'Longhi Magnifica Evo 240 × 360 × 440) — grupa „stoi”: na blacie nad szafka dolna / zmywarka, bez plyty
i zlewu nad nia; karta mowi, ile zostaje do szafki gornej. Slupek miesci do 3 sprzetow (`stosSlupka`, kolejnosc
`q.kolejnosc`, „Zamień miejscami z: …” z sasiadem).
[AI-INFO] Wersja 21 (uzytkownik 2026-11-09): przegroda przesuwana — `przegX` = swiatlo lewej kolumny (brak = srodek,
kolumna min 100, co 10 mm, ±15 od srodka przyciaga na srodek); uchwyt na przegrodzie w zakladce Przegroda przy zaznaczonej
szafce (dolne, gorne `g:id`, strefy slupka), dwuklik — okienko lewa / prawa; w karcie pola „Kolumny — światło” i
„Przegroda na środek”. Polki w kolumnie z drazkiem przeciagane jak inne (`polkiDom`: najwyzsza 300 pod gora, drazek 60 pod
nia jedzie za nia, reszta co 400/n na dole; „pod drążkiem ↕N”). Wysokosci szuflad (`szuflWys`, od dolu): w szafie linia
nad najwyzsza przesuwa granice drzwi (drzwi min 300), miedzy szufladami — zmienia obie sasiednie; min 100, co 10; dwuklik
na linii — wysokosc frontu; „Szuflady po równo / typowe (po 220)”. Wolnostojace: „Szafa” 800 × 2000, 5 polek, 2 drzwi,
cokol w obrysie (`cokolObrys`: boki do podlogi, dno na cokole 100, nozki za cokolem — jak tryb „w obrysie” w aplikacji,
`h` = wysokosc calkowita) i „Biurko” 1200 × 750 × 600 jak szablon „Biurko” w aplikacji (blat 18 na bokach, 50 na boki,
30 do przodu, bez dna / plecow / drzwi / nozek; tylko szerokosc i wysokosc, bez klockow).
[AI-INFO] Wersja 22 (uzytkownik 2026-11-09, odpowiedz o biurku: „zostaje jak jest, ale wzmocnienie od tyłu pod blatem na
wysokość 30 cm od góry dla stabilizacji” + „z kontenerem szuflad”): biurko ma wzmocnienie z plyty z tylu miedzy bokami
(albo bokiem i kontenerem), od spodu blatu do 300 mm od wierzchu blatu (`BIURKO_WZM`; odczyt „30 cm od góry” = dol
wzmocnienia 300 od wierzchu — do potwierdzenia przy aplikacji). „Biurko z kontenerem”: kontener szuflad pod blatem zamiast
boku (`kontener` L / P, `kontW` 400 / 450 / 500, `kontSz` 2–4), w karcie biurka przelaczniki i „Miejsce na nogi”.
Kolejnosc: bok(i) / kontener ze wzmocnieniem, potem blat od spodu.
[AI-INFO] Wersja 23–24 (uzytkownik 2026-11-09):
- wzmocnienie biurka to PLYTA 300 mm wysokosci, wewnatrz miedzy bokami, od blatu w dol (poprawione z „dol 300 od wierzchu”);
  laczenie z bokami do wyboru `wzmLacz`: konfirmaty + zaslepki (domyslnie) / kolki z mimosrodami;
- szuflady: chwyta sie cala szuflade (gorna polowa — linia nad nia, dolna — pod nia), dwuklik — jej wysokosc; w okienku
  „Ta szuflada typowa / jak po równo” zmienia TYLKO te szuflade (karta: „po równo” dla wszystkich); szuflady kontenera
  biurka tez (`kontD`, wl „k:id”);
- najwyzsza polka: w okienku drugie pole „Światło od góry (do wieńca)”, przy drazku napis „↕N od góry”;
- wymiary szafki w zakladce Szafka: z przodu prawa krawedz — szerokosc, gorna — wysokosc (nie dolna w kuchni — pod blat),
  z gory przod — glebokosc (`q.gl`, domyslnie dolna 560 / slupek, szafa, biurko 600 / wolnostojaca 450); pola „własna”
  w karcie; zielone znaczki na rysunku;
- BLAD naprawiony: przypiety rysunek byl wyzszy niz okno (krotki ciag wolnostojacych, ekran ~830 px) — dol (szuflady,
  podloga) byl niedostepny; teraz `dopasujRysunek()` ogranicza wysokosc rysunku do okna.
[AI-INFO] Lista brakow makieta <-> aplikacja: `makiety/BRAKI.md` (2026-11-09). Ustalone z uzytkownikiem: makieta bedzie
osobnym trybem aplikacji z dwoma poziomami — prostym i szczegolowym; w szczegolowym wszystkie funkcje aplikacji.
[AI-INFO] Tryb makiety w aplikacji — krok 1 (2026-11-09): przelacznik „Makieta prosta / szczegolowa / Techniczny” w naglowku
(stan `tryb`, `mp-tryb`), `MakietaWidok` (zakladki, karta do odczytu, rysunek z `AssemblyView` / `AssemblyTopView` z `onPick`,
wolnostojace `MakietaWolnostojace`), listy pomieszczenie / ciag / szafka / widok (`Rozwijana`). Techniczny bez zmian (domyslny).
Opis: `opisy/makieta.md`, test `testy/makieta.mjs`. Artefakt MebloProjekt publikujemy jako `$SP/MebloProjekt.html` = naglowek
z poprzedniej wersji (tytul + ziarno projektu na pustym magazynie, do `<div id="root">`) + `testy/mebloprojekt-app.html`.
Nastepne kroki: uchwyty na rysunku (wymiary, polki, przegroda = szerokosc kolumny, szuflady = fronty), karty z polami, paleta,
AGD (`makiety/BRAKI.md` D).
[AI-INFO] Tryb makiety — krok 2 (2026-11-09): uchwyty na rysunku zapisuja prawdziwe dane (szer./wys. z przodu, glebokosc
z gory, polka → `shelfTargets`, przegroda → `col.w`, linia szuflad → `drawers[].front`; ostatnie na auto), pola W/H/D w karcie,
„… po rowno”, domyslnie ciag zaznaczonej szafki. Opis `opisy/makieta.md`, testy `makieta.mjs`, `makieta2.mjs`.
[AI-INFO] Tryb makiety — krok 3 i 4 (2026-11-09): widok jak w makiecie „Dodaj” (z gory nad widokiem z przodu, przelaczniki
„Z gory / Ciag gorny / Ciag dolny / Fronty” — `Przelacznik`, `mp-mak-przel`; „Tylko zaznaczona szafka”; pytanie o wysokosc
w ciagu i w narozniku — `testy/makieta3.mjs`). Krok 4: przyciski w `MakietaKarta` (fronty, uchwyt / tip-on, szuflady 1–5,
polki ± i drazek, kolumny 1–4, cokol i nozki, blat ciagu). Ciag: cokol przez `setRunShared` (`run.plinth` + szafki — inaczej
uwaga „Cokol tej szafki nie zgadza sie z ciagiem”), blat przez `setRun` (`wedlugCiagu`, wspolny wieniec off) — oba
przekazane z `App` jako prop `ciag`. Test `testy/makieta4.mjs`. Nastepne: paleta i klocki (krok 5), AGD i szczegolowa (krok 6).
[AI-INFO] Tryb makiety — krok 5 (2026-11-09): zakladka „Dodaj” = `MakietaPaleta` (`MAK_PALETA` — szablony aplikacji i brakujace
z makiety jako szablon + `mod`; `MAK_KLOCKI`). HTML5 drag and drop na `[data-el=makieta-rysunek]` (cel z `elementFromPoint` +
`punkt` jak uchwyty) albo klik. `addCabinet(tplId, runId, opcje)` ma teraz `opcje`: `zmien`, `nazwa`, `wymiaryCiagu`, `przed`
(indeks w items; nie dla naroznikow), `naGorny`. Widok (uzytkownik 2026-11-09): „Duzy rysunek” — prop `skala` w AssemblyView /
AssemblyTopView (svg o stalym rozmiarze), okno `mak-plotno` z przewijaniem; karta chowana klikiem w otwarta zakladke (`mp-mak-karta`);
bez wiersza „Ciag” w karcie. Test `testy/makieta5.mjs`.
[AI-INFO] Ustalone z uzytkownikiem 2026-11-09 (krok 6): najpierw AGD w aplikacji (A1 z makiety/BRAKI.md), zaraz potem karty
makiety szczegolowej ze wszystkimi funkcjami. Wymiary sprzetow brac z makiety „Dodaj” jako domyslne (przykladowe — uzytkownik
poprawi pozniej; w opisach zaznaczac, ze to wartosci przykladowe). „Duzy rysunek” (z gory i z przodu w tej samej skali) zostaje.
[AI-INFO] Ustalone z uzytkownikiem 2026-11-09 (AGD): ekspres do zabudowy — do wyboru „wysuwa się” (prowadnice, wysuw z karty
modelu) i drzwi z zawiasem z boku; domyslnie „nie sprawdzaj” (w sieci: nisze 45 potwierdzone — Siemens CT636LES1 449 × 558 × 356,
AEG KKE884500M / Gorenje 45 × 56 × 55 cm — ale sposob otwierania nie). Okap w szafce (teleskopowy / wklad): wyciecie w dnie z pola
z karty okapu, a program proponuje wymiar z makiety (do poprawy). Mikrofala i ekspres wolnostojace na blacie: tylko rysunek, bez
kontroli.
[AI-TODO] Paleta makiety: brak „Biurko z kontenerem” (kontener szuflad zamiast boku, plyta wzmacniajaca 300) i „Szafa z szufladami”
(dwa poziomy: szuflady na dole + polki) — do zrobienia razem z szablonem Biurka w aplikacji (TODO wyzej).
[AI-INFO] Ustalone z uzytkownikiem 2026-11-09: od teraz poprawki makiety robimy W APLIKACJI (artefakt MebloProjekt, tryb makiety);
artefakt „Makieta „Dodaj”” (`makiety/dodaj.html`) zamrozony jako wzor wygladu i obsugi — nie wyrownujemy go z aplikacja.
[AI-TODO] Aplikacja glowna, szablon „Biurko” (uzytkownik 2026-11-09): dolozyc plyte wzmacniajaca z tylu (300 mm wysokosci,
miedzy bokami pod blatem; laczenie do wyboru, domyslnie konfirmaty + zaslepki — lby na zewnatrz boku; przy kontenerze
konfirmat od srodka kontenera, przed wlozeniem szuflad) i wariant z kontenerem szuflad.
[AI-TODO] W aplikacji glownej lodowka wolnostojaca ma dzis jeden luz z boku (50) — przy scalaniu: z lewej / z prawej osobno.
[AI-TODO] W aplikacji glownej (gdy dojdziemy do sprzetu): zmywarka wolnostojaca jako pozycja ciagu (dzis jest tylko
do zabudowy z frontem); wyciecia w blacie maja dzis tylko wyciecie w × d + „Pod blat (od wierzchu)” — dolozyc szklo /
rant i kasete szer. × glab. × w dol (bryla pod blatem = kaseta, nie obrys wyciecia; wyciecie plyty = kaseta + luz),
zgodnie z polami makiety.
[AI-TODO] Ustalone z uzytkownikiem 2026-11-08: makieta AGD i klocki gotowe do ogladania (v8; uzytkownik oglada i przysle
uwagi przez „Wyślij do Claude”), potem w aplikacji nowy widok obok Zamk./Otw. — przód ciagu + blat z gory — z przelacznikami „AGD i zlew”
(nazwa ustalona 2026-11-08: „Wyposażenie”), „Ciąg górny” (domyslnie widoczny) i „Ciąg dolny”.

[AI-TODO] Pomysl uzytkownika na pozniej (2026-11-08): makieta jako tryb w aplikacji glownej — drag and drop zamiast
wyklikiwania, polaczony w obie strony z karta szafki. Zasada: makieta NIE ma wlasnych danych — to drugi widok
i edytor tego samego `project` (`project.runs[]`, szafki), akcje klockow wolaja te same funkcje co karta (ta sama
historia Cofnij/Ponów, te same uwagi i kontrole). Podzial: makieta — uklad i budowa z grubsza (co gdzie stoi,
szerokosci, fronty, polki, sprzet), karta — szczegoly (luzy, okucia, laczenia, wiercenia, material). Trudne miejsca:
cel upuszczenia = konkretna kolumna / poziom, a nie cala szafka; akcja uproszczona nie moze kasowac szczegolow
(fronty per poziom, podzial kolumny) — wtedy pytanie albo odeslanie do karty; narozniki, ramiona, kilka scian,
ciag gorny. Kolejnosc: 1) widok przod ciagu + blat z gory w stylu makiety (juz ustalony) — tylko podglad,
2) przeciaganie sprzetu i przesuwanie szafek, 3) klocki na kolumny / poziomy, 4) karta w makiecie = skrot do pelnej.
[AI-INFO] Plan wyrownania trybu makiety z artefaktem „Makieta „Dodaj”” (uzytkownik 2026-11-09: „1,2,3,4 lecimy po kolei, od razu
plan na calosc”), po kolei:
- 0a przyblizanie: „Powiększ” domyslnie, − / + (MAK_ZOOM), „Dopasuj”, „Pełny ekran” + Esc, Ctrl + kolko — ZROBIONE;
- 0b „Dodaj” wraca (jak stare, z modyfikacjami): Dodaj rozwija wybor AGD (sprzet + „W projekcie”) / Nowe szafki (Kuchnia: dol, gora;
  Szafa w zabudowie; Wolnostojace) / Elementy szafki (klocki); zakladki Szafka, Szuflady, Polki, Drzwi i klapy, Przegroda,
  Cokol i nozki — parametry zaznaczonej szafki. Odznaczanie szafki (klik w puste miejsce rysunku): bez zaznaczenia zakladki
  Szafka / Szuflady / Polki / Drzwi / Przegroda pokazuja, co mozna dodac (nowe szafki / klocki); z zaznaczeniem — tylko opcje tej szafki;
- 0c rodzaj zabudowy NA CIAG (`run.zabudowa`: kuchnia / szafa / wolnostojaca) — przelacznik w naglowku ciagu;
- 0d kolory rysunku: prosta — jasne jak makieta; szczegolowa — kolory plyt jak techniczny, na przelaczniku; techniczny — kolory;
- 1 karta AGD w stylu makiety + rysunki sprzetu (plyta z polami, zlew z komora, piekarnik z szyba, „Blat z góry”);
- 2 przesuwanie postawionych rzeczy po rysunku (zielone ramki celu) + menu „Co zmienić?” (dwuklik / prawy przycisk);
- 3 okap (typy, wyciecie w dnie z pola z propozycja, 650 / 750) + slupek z 3 sprzetami;
- 4 karty szczegolowe (wzmocnienia, polki „równo z półką obok”, naglowek karty z ikona i szerokosciami, biurko z kontenerem,
  szafa z szufladami).
[AI-INFO] 2026-11-09: karta makiety pokazuje kazdy poziom kolumny z podzialem („poziom N kolumny J”) — zgloszenie „w szafie nie
widzi kolumn”; cokol szafki wolnostojacej rysowany (`cokol-szafki`).
[AI-INFO] 2026-11-09: krok 2 planu (menu „Co zmienić?”, dwuklik na polce, przesuwanie szafki w ciagu z zielonym znacznikiem)
ZROBIONY przed 0c/0d, bo uzytkownik juz go testowal („nie działa dwuklik lewym i prawy myszy”). Przesuwanie tylko w tym samym
ciagu; przenoszenie miedzy ciagami i przesuwanie sprzetu po blacie — jeszcze nie (sprzet: razem z karta AGD, krok 1).
[AI-INFO] 2026-11-09 (wieczor): zrobione w makiecie — karta AGD (krok 1, bez okapu), poziomy kolumny (podziel / scal), „Bez frontu”
w poziomie, Polki po kolumnie, opcje tylko wybranej kolumny (Drzwi / Szuflady / Polki), rodzaj zabudowy na ciag, kolory wg trybu,
„Co zmienić?”, przesuwanie szafek, uwagi pod makieta. Suity: makieta..makieta8.
[AI-TODO] Polecenie uzytkownika 2026-11-09 („niedługo skończą się tokeny”): po wznowieniu dokonczyc biezace, potem PRZEGLAD — czego
brakuje w makiecie prostej, zeby byla wiekszosc prostych funkcji kreatora szafek i szaf; rozwiazania wdrazac bez pytania, gdy jasne;
pytania zbierac i zadac WSZYSTKIE na koniec (narzedzie z opcjami). Pozostale z planu: krok 3 (okap, slupek z 3 sprzetami),
krok 4 (wzmocnienia, polki „równo z obok”, biurko z kontenerem, szafa z szufladami). Kandydaci z przegladu: usuwanie szafki
z makiety (× / Delete), kopiowanie szafki, poziomy szafki (cale szerokosci) — dodaj / usun, drazek w kolumnie z wysokoscia,
uchwyty (rodzaj), material/kolor plyty i frontu (szczegolowa), nozki/cokol w ciagu juz sa, nazwa szafki w karcie.
[AI-INFO] 2026-11-09: przeglad brakow makiety prostej — zrobione bez pytan: nazwa / kopiuj / usun szafke, poziomy calej szafki
(+ / −, przegroda pozioma przeciagana), szafa z szufladami w palecie, polki „równo z kol. obok”, drazek przeciagany.
Do decyzji uzytkownika (pytania zadane na koniec sesji): okap (gdzie w danych, typy), slupek z 3 sprzetami (skroty wysokosci),
biurko z kontenerem (szablon), kolory / plyty w makiecie prostej, wzmocnienia w szczegolowej.
[AI-INFO] Decyzje uzytkownika 2026-11-10 (po przegladzie brakow makiety prostej):
- OKAP: podszafkowy / teleskopowy / wklad — cecha szafki gornej nad plyta (wyciecie w dnie z pola, propozycja 560 × 290);
  kominowy — pozycja ciagu gornego bez korpusu (jak zmywarka w dolnym); kontrola 650 / 750 nad plyta.
- SLUPEK z kilkoma sprzetami: w karcie AGD skroty z makiety — „na wysokość blatu”, „pod blat”, „do dołu szafek górnych”,
  „zamień miejscami”, „razem (półka między)”.
- BIURKO Z KONTENEREM: nowy szablon aplikacji teraz; plyta wzmacniajaca 300 z tylu pod blatem, laczenie z bokami domyslnie
  konfirmaty + zaslepki (kolejnosc montazu sprawdzic wg AGENTS.md).
- KOLORY / PLYTY w makiecie: wybor plyty korpusu i frontu (z palety materialow projektu) TYLKO w szczegolowej; prosta jasna.
[AI-TODO] Kolejnosc wdrazania: kolory w szczegolowej → skroty slupka → okap → biurko z kontenerem.
[AI-INFO] 2026-11-10: zrobione z decyzji — plyty w szczegolowej, skroty slupka, okap w szafce gornej (podszafkowy / teleskopowy /
wklad, wyciecie w dnie, kontrola 650 / 750). Artefakt v201.
[AI-TODO] Zostaje z decyzji 2026-11-10: (1) okap KOMINOWY jako pozycja ciagu gornego bez korpusu (jak `sprzetCiagu` w dolnym —
geometria bezKorpusu, rysunki przod / bok / gora / 3D, brak formatek, kontrola nad plyta jak `okapMsgs`); (2) BIURKO Z KONTENEREM —
szablon aplikacji: kontener szuflad zamiast jednego boku, plyta wzmacniajaca 300 z tylu pod blatem, laczenie konfirmaty + zaslepki
(sprawdzic kolejnosc montazu wg AGENTS.md: kontener — konfirmat od srodka kontenera przed wlozeniem szuflad).
[AI-INFO] 2026-11-10: okap KOMINOWY zrobiony — `sprzetCiagu.typ = "okapK"` w ciagu gornym (szablon „Okap kominowy”, `tylkoGorny`),
geometria bez korpusu z kominem, przerwa listwy zawieszek, `okapMsgs` + przycisk „Okap 650 mm nad płytą”, makieta: zamiana
szafka z okapem <-> kominowy w karcie AGD. Opis: `opisy/sprzety.md`. Zostaje biurko z kontenerem.
[AI-INFO] 2026-11-10: uzytkownik zapytal o „półka → poziom / poziom → półka” w makiecie — jest w „Drzwi i klapy” (podziel / scal);
kopie w zakladce „Półki” uzytkownik odrzucil („żeby nie wprowadzać zamętu”) — nie dodawac.
[AI-INFO] 2026-11-10: BIURKO Z KONTENEREM zrobione — szablon `biurko-kontener` (nogi + kontener 3 szuflady z prawej, wnetrze 400),
w obu szablonach biurka wzmocnienie tylne 300 pod blatem (konfirmaty + zaslepki) i `hangers: "never"`; makieta: paleta „Biurko
z kontenerem”, karta Szafka — kontener bez / L / P i szerokosc 400 / 450 / 500; uwaga o kolejnosci montazu (`biurkoMsgs`).
[AI-INFO] Odpowiedzi uzytkownika 2026-11-10 (biurko): kontener — „bok jest dalej bokiem biurka, dołożona przegroda pionowa, dwa
wzmocnienia jak cokół z przodu w obrysie i z tyłu, dno, szyny do boku biurka i do przegrody, z możliwością zmiany strony” —
zrobione (kolumna z dwoma poziomami, `biurkoKontener`); mimosrody — NIE (wystarcza konfirmaty + zaslepki, opcja wkrety 4 × 30).
[AI-INFO] 2026-11-10: plan wyrownania makiety z artefaktem „Dodaj” ZAMKNIETY — krok 4 (karty szczegolowe: Korpus i plecy,
Wzmocnienia, Wyciecia; naglowek karty z ikona i opisem) i krok 6 (AGD z listy A1 w `makiety/BRAKI.md` — ostatni punkt:
„Rodzaj lodówki” w karcie AGD, `zamienLodowke`). Trzy kafelki lodowki w palecie zostaja (do zabudowy / podblatowa /
wolnostojaca) — w makiecie „Dodaj” jest jeden; do decyzji uzytkownika, czy laczyc.

[AI-INFO] 2026-11-10: kafelki AGD polaczone (decyzja uzytkownika „Połącz wszystkie”): jedna lodowka, mikrofala, ekspres,
zmywarka — rodzaj w karcie AGD.
[AI-INFO] 2026-11-10: lista uwag uzytkownika po pierwszych testach makiety (zawiasy → „2 drzwi w kolumnie”, klocki „Półka” /
„Drążek” nad karta Polek, okienko polki pod / nad / usun + PPM, Drzwi: zawiasy L / P i lustro, klocki lustro / uchwyt /
tip-on, „Dodaj” zwiniete i grupy „Nowe szafki” wg rodzaju ciagu (pamiec `mp-mak-grupy` na ciag), ikony wzorow z
nozkami / cokolem, plyty „inne niz korpus”, szczegolowa: wzmocnienia na rysunku (klik → karta), wymiary (przelacznik
„Wymiary”, napisy 52 px w makiecie), blat nad zaznaczona szafka, mocowanie polek, trojkaty przy przegrodzie / pod
przegroda nizsza, plan kolizji, „Widok” (przod / bok / gora / 3D / 45°) zamiast „Powiększ”, przesuwanie rysunku
lewym przyciskiem, drganie przy 125 % (rozmiar okna z paskiem), wieniec z gory na wierzchu, nowy ciag z makiety) —
zrobione na galezi, opis `opisy/makieta.md` („Uwagi 2026-11-10”), test `testy/makieta11.mjs`.
[AI-INFO] 2026-11-10 (odpowiedz uzytkownika: „jeśli chodzi o te prostopadłe do płyty, to wszędzie powinna być opcja na
trójkąty — szczegółowy i techniczny”): `rail.mocowanie: "trojkaty"` dla wzmocnien lezacych, czolowych i tylnych — laczniki
po 2 na koniec (`trojkatyNaKoncu`, jak przy przegrodzie), plan wiercen, zamowienie, karta techniczna (Seg) i szczegolowa
(`mak-wzm-moc`). Pionowe — bez zmian (wkrety). Opis: `opisy/korpus.md`.
[AI-INFO] 2026-11-11 (uwagi uzytkownika do makiety szczegolowej): lista „Wymiary” (`MAK_WYM`, `przel.wym`), lancuch
wysokosci (`mak-wysokosci`), „wnętrze” w srodku szafki, najmniejszy napis ok. 10 px na ekranie (efekt w `MakietaWidok`,
`text.wym` 52 jednostki), wzmocnienia tylko przy otwartych frontach, zakladka „Ciąg” (takze blenda calego ciagu
i „Wyłącz szafkę z ciągu” przez `assignCabinet`), Polki: otwory kolkow i zawieszki, Korpus: blenda, Szafka: notatka
montazowa, kafelek „Zamówienie” (`kartyZamowienia` w `App` — karty zamowienia rysowane w jednym miejscu naraz).
Opis: `opisy/makieta.md` („Uwagi 2026-11-11”), test `testy/makieta12.mjs`.
[AI-INFO] Przeglad makiety na przykladach (2026-11-11): skrypt wstawia wzory z „Dodaj” (kuchnia, naroznik, wolnostojace,
szafy w zabudowie) i bierze projekt uzytkownika; w kazdym stanie (tryb × fronty × widok ciagu × szafka × zakladka) szuka
bledow strony oraz napisow ucietych przez krawedz rysunku, nizszych niz 8,5 px i nachodzacych na siebie (ponad 30 %
mniejszego). Ta sama kontrola napisow jest w `testy/makieta12.mjs` (`napisy()`), wiec nowy napis na rysunku makiety
warto sprawdzic nia przed oddaniem. Nazwa kafelka „Zamówienie” — potwierdzona przez uzytkownika 2026-11-11.
[AI-INFO] 2026-11-11 (odpowiedzi uzytkownika): brakujace opcje szczegolowej (ciag, korpus / cokol / nozki, drzwi i szuflady)
— przez szuflade „Wszystkie opcje” z karta trybu technicznego (`MAK_PELNE`, `makPelne`); plyty i luzy drzwi zostaja
w technicznym. „Kolory płyt” wylaczone = szare, blat roboczy brazowy (`MAK_SZARE`). Scalenie do main dopiero po
dolozeniu brakow i testach — i tylko na wyrazna prosbe.
[AI-INFO] 2026-11-11 (druga seria uwag uzytkownika, zrobione): „Kolory płyt” wlaczone = realne kolory (`realColors` w `projRys`,
`activeCab` z `projRys`), napis frontu wezszy o strefe uchwytow (`data-fs="staly"`), „blat” na liscie Wymiary chowa tez odcinek
blatu w lancuchu, karta Drzwi w wierszach z podpisami (`mak-drzwi-grupa`), duzy przycisk „Wszystkie opcje” nad trescia,
plan kolizji bez zaznaczania napisow, sciana: wysokosc (`run.ceiling`, pole `mak-sciana-wys`, bez niej tlo 300 mm nad szafkami),
dlugosc / wysokosc sciany w zakladce Ciag, uwaga o za krotkiej scianie z przyciskiem `wallw:<mm>:<ciag>`, nazwy szafek pod blatem
na froncie, bez napisu „W × H” przy wlaczonych wymiarach.
[AI-TODO] 2026-11-11 (zgloszone, do zrobienia / do pytania): slupek glebszy niz ciag (opcja „to slupek, zostaje 600”), uwaga
o blacie — „zmniejsz wysunięcie o N mm”, szuflady w makiecie: przeciaganie i usuwanie pojedynczej, slupek: piekarnik + mikrofala
kasuja sie nawzajem, przyciski „Pod blat” / „Na wysokość blatu” nie dzialaja; scenariusz uzytkownika: 2 niskie szuflady na dole
slupka, piekarnik, mikrofala, u gory polka i jedne drzwi z zawiasami po lewej. Projekt wyslany z artefaktu — audyt.
[AI-TODO] 2026-11-11 — decyzje uzytkownika do wdrozenia (pytania z opcjami):
1. Slupek glebszy niz ciag (np. 600 w ciagu 560): tyl przy scianie, front wystaje — ale ma byc NA ROWNO Z BLATEM (lico slupka
   = przednia krawedz blatu roboczego); gdy nie jest rowno z blatem — ostrzezenie „za gleboki slupek”. Pozostale szafki zostaja
   przy scianie (bez odsuwania o roznice), blat konczy sie przy boku slupka. Dzis: lico w jednej linii, reszta odsunieta, blat 633.
2. Uwaga „Blat wychodzi N mm — za duzo na arkusz”: dwa przyciski — zmniejsz nawis blatu przed drzwiami o N mm oraz zmniejsz
   wysuniecie szafki z lica o N mm; ograniczenie: blat nie moze byc krotszy niz front — musi go zaslaniac od gory.
3. Zgloszone bledy makiety do zrobienia: szuflady — przeciaganie pojedynczej i usuwanie; slupek — piekarnik i mikrofala kasuja
   sie nawzajem (w makiecie testowej „Dodaj” dzialalo); przyciski „Pod blat” / „Na wysokość blatu” w karcie piekarnika nie
   dzialaja; scenariusz do testu: slupek 600 × 2000 — 2 niskie szuflady na dole, piekarnik, mikrofala, u gory polka i jedne drzwi
   z zawiasami po lewej. Projekt uzytkownika z 2026-11-11 (wersja 37 w `projekt/biezacy`): audyt — blad dlugosci sciany
   (2999 > 1800) i skrzydlo „Szafka 1 c2” przy wstawce w rogu; reszta to skutki slupka 600 (pkt 1).
[AI-INFO] 2026-11-11: zrobione z listy AI-TODO powyzej — slupek glebszy (`slupekgl`), „zmniejsz wysunięcie” (`wysun`), sprzet
i szuflady w slupku na wlasnych poziomach, „Pod blat” / „Na wysokość blatu” (zaznaczenie idzie za sprzetem), „usuń szuflady”.
Nie zrobione: przeciaganie pojedynczej szuflady na rysunku (jest przeciaganie linii miedzy szufladami).


[AI-INFO] 2026-11-11 (pozniej): uzytkownik „wszystko zrób” — reszta roznic z makieta „Dodaj” (makiety/BRAKI.md F) zrobiona:
chwyt calej szuflady + dwuklik (`makSzuflLinie`, `makSzuflWys`), „Szuflada + drzwi” (`makUstawSzufDrzwi`, front 170 / 200 —
odczytane jako WYSOKOSC FRONTU szuflady, tak jak w makiecie „Szuflada typowa (170 mm)”), przenoszenie sprzetu do innej szafki
(przeciaganie, „Przesuń”, zielone ramki — `makCelPrzeniesienia`), „Co zrobi program”, plyta indukcyjna jak w makiecie.
Pulapka: `geoRysunku.current[i]` jest tylko dla ZAZNACZONEJ szafki (nakladka) — do innych `geoSzafki(i)`. Test: `makieta13`.
[AI-INFO] 2026-11-12: decyzja uzytkownika — „Szuflada + drzwi”: 170 (u gory) / 200 (na dole) to wysokosc FRONTU szuflady
(tak jak jest w `MAK_SZ_G` / `MAK_SZ_D`). Pelne testy v218 (b3c6497): 169 suit, 5423 OK, 0 bledow; losowe 66 / 0.
[AI-INFO] 2026-11-12: zgloszenia „plyta bez podswietlen przy przeciaganiu”, „mikrofala w kosmosie”, „nie razem” — zrobione
(slupek jak klocki: `makSlupekWneka`, `makSlupekRazem`, `slupkiSprzetNorma`; blat nie na slupku w `worktopLevel`; ramki
i `mak-niesiesz` przy przeciaganiu plyty), audyt projektu v38: nozki wysunietego slupka w cokole — naprawione
(`cab.nozkiCofnij`). Zostaje w projekcie uzytkownika: kaseta plyty nad „Szafka 1” wchodzi w lezace wzmocnienie
przednie (przyciski przy uwadze), plyta za blisko konca blatu. Pelny przebieg v221 (d324799): 169 suit, 5440 OK, 0 bledow;
losowe 66 / 0. Lekcja: testowac tak, jak klika uzytkownik (paleta → przyciski karty po kolei), a nie tylko gotowe stany.
[AI-INFO] 2026-11-12 (wieczor): klik w szafke w 45° (`Assembly3D` `onPick` — kazda bryla niesie `idx` szafki, `kto`) i z boku
(`AssemblySideView` `onPick`, profile ze wspolnym ksztaltem: kolejny klik — nastepna szafka); w 3D bez zaznaczania; w widokach
podgladu (`mak-widok-inny`) bez przeciagania i klik obok nie odznacza. Wyposazenie w 45° / 3D (`boxAgd` — bez audytu bryl, to nie
formatki) i z boku (sprzet w slupku, plyta, zlew, AGD na blacie, wzmocnienia, kolizja kasety ze wzmocnieniem na czerwono).
Nawis blatu: `run.blatNawis`, zasada 1 / 10 / 20 (`WORKTOP_MIN_OVERHANG` / `WORKTOP_OVERHANG` / `WORKTOP_MAX_OVERHANG`, wczesniej
30), akcje `blatnawis`, `odsun`. Test: `makieta14`. „Brakuje 13 mm” u uzytkownika = kaseta plyty 13 mm pod blatem w lezacym
wzmocnieniu (nie nawis) — teraz widac to z boku.
[AI-INFO] 2026-11-13: porownanie makiety „Dodaj” v24 (`makiety/dodaj.html` = artefakt 5m43AjCMCw141KoT2AypyJ, ostatnia zmiana 2026-11-09)
z aplikacja — po napisach i opcjach (skrypt: teksty miedzy tagami i etykiety `l:`/`label:` z makiety, szukane w `szafki.jsx`).
Dorobione braki (BRAKI.md G, test `makieta14`). Pelne przebiegi: v224 170 suit 5484 OK zielone; v225 5464 OK + falszywy alarm
`makieta4` (poprawiony `klik`); losowe 66 / 0 w obu. Do decyzji: „Bez szafki górnej”, okap przesuwa tylko swoja szafke,
mikrofala za drzwiami.
[AI-INFO] 2026-11-13 (pozniej): decyzje uzytkownika zrobione — „Bez szafki górnej” (`sprzetCiagu.typ = "wolne"`), okap −/+50 tylko
swoja szafka (`cab.dolGorny`), sprzet nigdy za drzwiami (wneka rosnie sama). Pelny przebieg (1309437): 170 suit, 5509 OK, 0 bledow;
losowe 66 / 0.
[AI-INFO] 2026-11-13 (runda 2 porownania z makieta „Dodaj”): akcje makiety (data-akcja / data-*) i zrzuty tej samej kuchni —
dorobione „↑ górne / ↓ wolne” z gory, „słupek” z gory, dol jednej szafki gornej i gora ciagu, klocki wzmocnien, nazwy z dala od
komory i uchwytow. Pelny przebieg (a9ef68a): 170 suit, 5518 OK, 0 bledow; losowe 66 / 0. Do decyzji: mimosrody w biurku
(katalog GTV: WK-CAM-15-DOW63X35-KPL-1T, rozstawu otworow w katalogu brak).
[AI-INFO] 2026-11-13 (runda 3 porownania z makieta „Dodaj”, uzytkownik: „sprawdź wszystko po kolei, żeby już nie wracać”): pelna
karta Szafka (`pelnaKarta`, `kolumnySwiatlo`, `wzmWiersz`, `biurkoKontSzuf`), klocki nad karta w kazdej zakladce, „Co zrobi” wszedzie,
wzory nad karta i `MakListaCiagu`, okienko przegrody (`przegOkno`), rysunek (okap–plyta, lodowka, kaseta / komora, wyciecie, alarm
sciany), Esc w przeciaganiu; test `makieta15`. `testy/build-artifact.mjs` przyjmuje `OUT=` (budowa do innego pliku w trakcie
pelnego przebiegu — pelny czyta `mebloprojekt-app.html`). Uwaga do testow: tekst z SVG — `textContent`, nie `innerText`; zapis
projektu do localStorage trwa dluzej niz 400 ms — czytac przez `czekaj(...)`, nie `proj()` od razu.
[AI-INFO] 2026-11-13 (runda 3): pelny przebieg (8758766): 171 suit, 5604 OK — jedyne 3 bledy w `makieta15` to testy karty szafki
gornej dopisane w trakcie przebiegu (build byl starszy); po przebudowie (630738b) `makieta15` 80 OK w obu buildach, makieta4 / 12 / 13 /
14 zielone; losowe 66 / 0. Audyt projektu uzytkownika v42 bez zmian (43 OK, te same 7 uwag o skrzydle w rogu — uchwyt „Szafka 3”).
[AI-INFO] 2026-11-13 (decyzje po rundzie 4): „wystaje” lodowki od przodu blatu, paleta „dotknij, potem miejsce”, widok „Z góry” z przeciaganiem
i przelacznikiem „Blat”, nazwa zaznaczonej szafki pod wzmocnieniami, blat — zalecenie odsuniecia szafek, od konca blatu 30 mm, rozne glebokosci
w rogu jako informacja (zdjecie uzytkownika: blat laczony na wprost 60 / 58 cm). Pelny przebieg (3836f76): 172 suit, 5655 OK, 0 bledow; losowe 66 / 0.
Usuniety artefakt „Przegroda pod blatem”. Do ustalenia: lodowka w szafce (bez dna / mala na dnie), stare artefakty „mebloprojekt-app” z sierpnia.
[AI-INFO] 2026-11-14 lodowka w szafce (decyzja uzytkownika 2026-11-13 „Oba warianty”): `cab.lodowkaPodblat` — szafka z bokami do podlogi,
bez dna / plecow / wienca, cokol w obrysie miedzy bokami z kratka (`kratkaCokolu` na rysunku, uwaga na formatce), front od cokolu (`frontOd`
w `computeGeo`), 2 trojkaty cokolu na bok, uwaga z kolejnoscia montazu; wneka lodowki liczona do spodu wzmocnienia nad nia (`nadL`).
Szafka idzie za ciagiem w `naprawProjekt` (`lodowkiPodblatZaCiagiem`: wysokosc do spodu blatu, cokol, glebokosc). Mala na dnie —
`lodowkaMalaUstaw` (440 × 520 × 450 przykladowo, wlasne drzwi, nad nia otwarta wneka), uwaga o wentylacji. Oba w „Rodzaju lodówki”
(`zamienLodowke` rodzaj `szafka` / `mala`), test `makieta17`. [CHECK] Do potwierdzenia z uzytkownikiem: (1) u gory bez wzmocnienia przy
ciagu 820 — w pytaniu z 2026-11-13 bylo „płaskie z przodu (nie zabiera wysokości wnęki)”, a plyta 18 mm zabiera wneke z przodu (820 → 802);
teraz plaskie wzmocnienie tylko, gdy pod nim zostaje 820; (2) cokol na trojkatach (2 na bok) czy inaczej; (3) mala: nad lodowka otwarta
wneka (szuflada nad lodowka 520 nie miesci sie pod wzmocnieniem pod blatem). Audyt v42 bez zmian.
[AI-INFO] 2026-11-14: pelny przebieg (5024a84): 173 suity, 5678 OK, 0 bledow; losowe 66 / 0. Artefakt v233.
[AI-INFO] 2026-11-14 (odpowiedz uzytkownika): lodowka podblatowa „w ciągu” = jak zmywarka (bez bokow i wzmocnien), „w szafce” = mniejsza
(np. na wino) na dnie zwyklej szafki z dnem i bokami („jakbyśmy wpakowali mikrofalę na dół”), nad nia otwarta wneka. Wariant
`lodowkaPodblat` (boki do podlogi, bez dna, cokol miedzy bokami) WYCOFANY — „cokół trzyma się nóżek na spinki, nie boków”. Rodzaj „szafka”
w `MAK_LOD_RODZ` robi `lodowkaMalaUstaw`. Zostala poprawka wneki lodowki do spodu wzmocnienia (`nadL`). Zielone ramki: legenda
`mak-legenda` jest zawsze (min. wysokosc) — pojawiala sie przy chwyceniu i przesuwala rysunek pod ramkami (widok „Z góry”).
[AI-INFO] (bylo [CHECK]; zrobione 2026-11-15 — film i zrzuty od uzytkownika, BLEDY 2026-11-15) Uzytkownik podal zlacze Sevroll Blendo 07025 do cokolu i blend (zamiast klipsow na nozki) — instrukcji brak (strony sklepu
i sevroll.pl nie otwieraja sie z sesji; wyszukiwarka: niewidoczne, rozbieralne zlacze do blend / cokolow, znacznik 07024) — do ustalenia.
[AI-INFO] 2026-11-14 zgloszenia z projektu v46 / v47: ramki (legenda stala), kolizja skrzydlo–szuflada (skrzydlo widzi szuflade zamknieta,
wysunieta = info), 3D w zakladkach z wnetrzem — szuflady zamkniete (`szuflady`), nowy ciag gorny za slupkami (`gornyZaSlupkami`, przycisk
`gornyod`), karta gornej — polozenie ciagu gornego, lista „Ciąg” = sciany, zmywarka — uchwyt i klapa w dol w 3D. Test `makieta17`.
[AI-TODO] Glebokosc dolnych kuchennych 550 (uzytkownik 2026-11-14) — w toku: szablon stojaca, SZAFKA_KUCHENNA_D, CORNER_L_D, sprzet w ciagu;
przy 550 szuflady V-BOX NL 500 (NL 550 wymaga 553) — powiedziec uzytkownikowi.
[AI-INFO] 2026-11-14: glebokosc dolnych kuchennych 550 (szablon stojaca, SZAFKA_KUCHENNA_D, CORNER_L_D → ramie L 650, sprzet w ciagu). Skutki:
szuflady V-BOX w 550 — NL 500 (NL 550 wymaga 553); nowa kuchnia przy scianie ma ostrzezenie „arkusz 600 wystawalby 27 mm” z przyciskiem
odsuniecia o 17 mm (uzytkownik w swoim projekcie ma ciag 17 mm od sciany). Pelny przebieg (696bb2d): 173 suity, 5649 OK, 13 suit z oczekiwaniem
560 — poprawione (BLEDY.md); losowe 66 / 0. Audyt v47: tylko znane uwagi (Szafka 10 nad slupkiem — przycisk „Ciąg górny od 600 mm”, sciana 6 mm).
[AI-INFO] 2026-11-14 odpowiedzi uzytkownika: nowy ciag kuchenny od razu 17 mm od sciany (`KUCHNIA_OD_SCIANY` w `makeRun`; gorny i szafa 0);
szuflady w 550 — NL 500 zostaje; Blendo — uzytkownik przesle instrukcje / zdjecie (wtedy do `instrukcje/` + SPIS i opcja mocowania cokolu).
[AI-INFO] 2026-11-14: pelny przebieg (2f9d68b, 17 mm od sciany): 173 suity, 5677 OK, 2 suity z oczekiwaniem ciagu przy scianie (blatrog, blatrys) —
poprawione, zielone w obu buildach; losowe 66 / 0. (Pierwsza proba przebiegu nieważna — serwery testowe padly po restarcie kontenera.)
[AI-INFO] 2026-11-15: `makiety/ZALOZENIA.md` — spis zalozen makiety „Dodaj” (wersje 2–24, decyzje z datami, interakcje) ze stanem w aplikacji.
Uzytkownik zdenerwowany powtarzajacymi sie brakami: przy kazdym porownaniu z makieta sprawdzac ZACHOWANIE (przeciaganie, przyciaganie, linie
pomocnicze, dwuklik, okienka), nie tylko napisy. Dorobione: przyciaganie wysokosci / polki / przegrody, okienka „po równo”, fronty szuflad
w karcie (kazda osobno), ciag gorny osobny (wysokosc), blat z gory nie zaslania gornych, mikrofala / piekarnik wysoko w Uwagach.
[AI-INFO] Rozstrzygniete 2026-11-15: piekarnik 1100, szuflady w slupku 220.
[AI-INFO] 2026-11-15: pelny przebieg (0baeff4 + polki): 173 suity, 5702 OK; makieta17 tylko na nowym tescie polek (build sprzed poprawki) —
po przebudowie zielona w obu buildach; losowe 66 / 0.
[AI-INFO] 2026-11-15, drugie zgloszenia: sufit sciany `sufitSciany` (pole „wys.” makiety zapisuje `ceiling` w ciagu DOLNYM — kontrola sufitu
czytala tylko gorny, wiec u uzytkownika nie dzialala), uchwyty `blenda` i `dol` (szafka gorna) w MakietaUchwyty (prop `gorna`), lapanie
sufitu, „do sufitu” (ciag gorny, blenda), pole „od blatu” (`run.clearance`), blenda w karcie Szafka gornej i slupka. Test `makieta18`.
[AI-INFO] 2026-11-15 decyzje: „do sufitu” na styk + ostrzezenie (zawieszki, korpus < 20 mm pod sufitem bez blendy) i przycisk „Blenda 100 mm do sufitu”
(`gornyBlendaDoSufitu`); piekarnik 1100 potwierdzony; szuflady na dol slupka po 220 (`MAK_SZUFL_SLUPEK`); po przeciagnieciu dolu szafki gornej
okienko: tylko ta / caly ciag (dol) / caly ciag przesun / anuluj.
[AI-INFO] Prog 20 mm (`ZAWIESZKA_LUZ_SUFIT`) dla ostrzezenia o zawieszkach — zatwierdzony przez uzytkownika 2026-11-15 („to jest ok”).
[AI-INFO] 2026-11-15: Sevroll Blendo 07025 — od uzytkownika tylko film https://youtu.be/RKg0IBdtUtY (instrukcji brak). YouTube niedostepny
z kontenera (DNS / siec sesji), w katalogu Sevroll 2026 i GTV 2023 z `instrukcje/` brak „Blendo” / „07025”. Do modelu potrzebne: na czym
sie trzyma (cokol / noga / dno), otwory w cokole (srednica, glebokosc, odstep od krawedzi), ile na dlugosc cokolu, kolejnosc montazu.
[AI-INFO] 2026-11-15: rura na wieszaki 60 mm pod plyta (`DRAZEK_POD_PLYTA`, decyzja uzytkownika „to robimy 60”; bylo 70). Blendo: uzytkownik podal
strone wzornika https://spacetool.pl/szablon-do-zlaczek-sevroll-blendo-p-89.html (wzornik i film). Host dopisany do sieci srodowiska „MebloProjekt”,
ale WebFetch go nie widzi (wlasna lista), a curl blokuje klasyfikator uprawnien — strona nieprzeczytana. Uzytkownik przyslal zrzuty z filmu
(`instrukcje/sevroll-blendo/`) i decyzje: polowka pod dnem, co ok. 600 mm, opcja (domyslnie klipsy), tez blenda nad szafkami — zrobione.
[AI-INFO] 2026-11-15: blenda przy scianie — nowa pozycja ciagu `sprzetCiagu.typ = "blenda"` (decyzje: sama do sciany, w licu drzwi, pas w glab
wzdluz boku szafki — przykrecany od srodka szafki, bez Blendo; dolny i gorny ciag). Szerokosc / wysokosc / strona — `blendyScianyZaCiagiem`.
[AI-TODO] 2026-11-16 (uzytkownik, „w niedalekiej przyszlosci”): drzwi przesuwne w szafach (GTV). W `instrukcje/` jest tylko spis produktow
z katalogu GTV 2023 (kat. s. 505–545: profile, tory EVO / PRO, wozki, listwy, zestawy top-running) — brak wzorow na szerokosc / wysokosc drzwi
(zakladka, odliczenia) i instrukcji montazu; link Allegro („Szafa GTV 250 x 265 x 7,5 cm”) niedostepny z kontenera. Przed praca: instrukcja GTV
wybranego systemu (PDF) i wybor systemu (dolny / gorny uklad jezdny, profil, plyta 18 / 10 + szklo 4).
[AI-INFO] 2026-11-16: system drzwi przesuwnych wskazany przez uzytkownika — GTV zestaw NOVO S 2,5 m / 2D (dolny uklad jezdny: tor dolny EVO,
wozki dolne z regulacja 10 mm, prowadniki gorne, raczka NOVO S); zrzut w `instrukcje/gtv-przesuwne/`. Brakuje instrukcji z odliczeniami (wysokosc i szerokosc
skrzydla, zakladka, wymiar plyty w profilu). allegro.pl / gtv.com.pl dopisane do sieci srodowiska, ale WebFetch w tej sesji ich nie widzi.
[AI-INFO] 2026-11-16: pelny przebieg (dadba32 + blenda Blendo / nozki): 174 suity, 5750 OK; makieta18 tylko na tescie poprawionym w trakcie
(build sprzed zmiany) — po przebudowie zielona w obu buildach; losowe 66 / 0. Audyt projektu uzytkownika v50: bez bledow (jedno ostrzezenie — gorne
2 mm pod sufitem 2100 na zawieszkach).
[AI-INFO] 2026-11-16: instrukcja GTV NOVO S (18) w `instrukcje/gtv-przesuwne/` — wzory na drzwi przesuwne (SD, WD, SW18, WW, DLP, DR, Z = 34) w SPIS.md.
Pobrana curl-em (siec srodowiska „unrestricted” od uzytkownika; WebFetch w tej sesji nadal z lista z poczatku sesji).
[CLAUDE-CHANGE] 2026-11-16: drzwi przesuwne GTV NOVO S w szafach + wzor „Szafa do zabudowy” (opis: `opisy/przesuwne.md`). `cab.przesuwne = { on, n, szczotka }`;
`computeGeoLiczy` -> `geoPrzesuwne` (wnetrze bez drzwi na zawiasach, polki / przegrody cofniete o PRZES.STREFA = 80 przez `shelfExtraSetback` i
`__przegrodyCof`), rysunki: `PrzesuwneElew`, `przesuwne-z-gory` (CabTop), `przesuwneBryly` (Scene3D, Assembly3D). Sufit szafy: `sufitSzafyMsgs`
(akcja `szafasufit:<i>`). Testy: `funkcje.mjs` (blok przesuwne), `makieta19.mjs`.
[CLAUDE-CHANGE] 2026-11-16 (faza B, zdjecia szafy uzytkownika — tylko w czacie, nie w repo): szuflady za drzwiami przesuwnymi wg odpowiedzi
uzytkownika — zabudowa pod szuflady (boki 18 przy obu sciankach kolumny + wieniec = polka nad szufladami), cofnieta 80; fronty wewnetrzne
z podfrezem (fingerGrip domyslnie, uchwyty tylko recznie — ostrzezenie, gdy wystaja do skrzydel); dolna prowadnica 18 mm nad dnem
(`PRZES.SZYNA_DOL`), V-BOX auto jak wszedzie; opcja `przesuwne.niskieSzuflady` — najwyzej 127 (`PRZES.VBOX_BOK`; „mam V-BOX, jedne z niższych”,
bok ok. 12 cm; „w szafie z drzwiami przesuwnymi jako opcja w szablonie”) — wlaczona we wzorze „Szafa do zabudowy z szufladami” (`szafaZabSz`). `geoPrzesuwne` liczy dwa
razy: bez i z `cab.__szuflPrzes` + `rawCol.__zabudowa`. W `szufladyKolumny`: `d.cof`, `rail.setback` = tf + cof, `bx0/bx1` i `dsx0/dsx1`
zwezone o boki, `listwyPrz` (2 wpisy na kolumne — formatki, rysunki, plan wiercen „Bok zabudowy szuflad”). Audyt: bryly `drzwi-przesuwne`
poza symulacja wysuwu. Karta Szuflady i klocek „N szuflad”: w wysokiej szafie z przegroda szuflady na dol kolumny (`makSzufladyNaDoleKolumny`).
[CHECK] 2026-11-16: pozycjoner gorny 1 na skrzydlo, wieniec zabudowy (konfirmat od boku, trojkaty od przegrody), bok V-BOX (auto, 127 opcja) —
potwierdzone; waga profili 0,5 kg/mb (bez karty) — nie pytane. Polki przelotowe przy podwojnych bokach: boki wewnetrzne dzielone na poziomy,
konfirmaty polki przelotowej w boki wewnetrzne — jeszcze nie w planie wiercen (rzadkie: wzor ma jeden poziom). [AI-INFO] Sprawdzone 2026-11-24
(przeglad „mamy jakieś błędy”): nieaktualne — polka przelotowa siega bokow zewnetrznych (konfirmaty przez bok zewnetrzny), boki wewnetrzne
sa dzielone na poziomy (1400 + 846 przy dwoch poziomach) i przykrecone wkretami 4 × 30 do zewnetrznych; kolki polek na kazdej czesci — komplet.
[CLAUDE-CHANGE] 2026-11-16 (7 zdjec szafy uzytkownika — tylko w czacie): podwojne boki szafy do zabudowy — `przesuwne.podwBoki = { L, R }` ->
`cab.__bokWewn` w `computeGeoLiczy` (kolumny od `interior.x0 + bwL`, `colFree − bwL − bwR`; `panelsOfCol` j = 0 / ostatnia -> „Bok wewnetrzny …”
z baza `lv.y0`; dno / wieniec bez `przezBok` po tej stronie, konfirmaty `wBokWewn` od spodu dna / od gory wienca). `geoPrzesuwne`: formatki
„Bok wewnetrzny lewy / prawy” (na kazdy poziom), wkrety 4 × 30 do boku zewnetrznego (plan + zamowienie), `przesuwne.bokiWewn` (3D, przod, z gory).
Bok zabudowy szuflad tylko przy przegrodzie (`__zabudowa.L/R`); wieniec zabudowy od przegrody: zlacze z przegrody zdejmowane z planu (post-process
`planG`), 2 trojkaty na boku zabudowy, mniej konfirmatow. Wzory: cokol w obrysie, `bezNozek`. Przy okazji: `odPrzoduPlyty` — wiercenia na plytach
cofnietych (blad z fazy A, `BLEDY.md`).

[CLAUDE-CHANGE] 2026-11-17 (zgloszenie uzytkownika, zrzut): (1) widok bez frontow — pod przygaszonym frontem szuflady wewnetrznej za drzwiami
przesuwnymi (`d.cof > 0`) prowadnice / skrzynka (`SkrzynkaZaPrzesuwnymi`, `szufladaOdCzola`) w `CabElevation` i `FrontView`, tez bez showHardware;
front przygaszony jak wszedzie (uzytkownik: „może być jak wszędzie przygaszony front szuflad, ale nie było widać prowadnic”). `szufladaOdCzola` dla V-BOX od `dr.bx0` / `dr.bx1` (wczesniej od boku kolumny — z przodu prowadnice wchodzily w bok
zabudowy / wspornik fixu). (2) „odsun skrzydlo” — `przesuwne.odsun` (nr od 0), `przesuwneOdsun(w, i)`: za / przed najblizsze skrzydlo z drugiego
toru, bez mijania skrzydla na tym samym torze (3 skrzydla: skrajne odslania 612, nie 644); `przesuwneOdslania` liczy z tego samego.
[CLAUDE-CHANGE] 2026-11-17 (dalej): wzor `szafaZabSz` — szuflady na dole obu kolumn (po 2, nad nimi 3 polki), bez drazka; `szafaZab` z drazkiem
bez szuflad (uzytkownik). Krzyzowka konfirmatow przy przegrodzie pomija wience zabudowy (`wienZab` z `listwyPrz` — od przegrody trojkaty).
Boki zabudowy z obu stron przegrody: `obustronne` w `geoPrzesuwne` — notka o przesunieciu wkretow 20 mm (uzytkownik 2026-11-21: 2 cm wystarczy, bylo 150 mm) (formatka, zamowienie, uwaga).
Panel nad rysunkiem makiety zwijany: `panelZw` / `przelaczPanel` (`mp-mak-panel-zw`), `zoomUI` wspolny dla obu stanow.

[CLAUDE-CHANGE] 2026-11-21 pelna analiza (prosba uzytkownika, ok. 1 h): scenariusze kuchnia / salon / pokoj dziecka / szafy na zawiasach /
zabudowa przesuwna 2000–6500 mm i sufit 2500–3000 przez `testy/audytprojektu.mjs` (skrypty i projekty w scratchpadzie `an/`). Poprawione:
`szafaMaxH` (najwyzsza szafa z arkusza: bok po okrawaniu, przy przesuwnych tez raczka 2700) — `szafasufit` i wzor `doSufitu` nie podnosza
ponad nia, uwaga „do sufitu się nie da”, akcja `szafah:<H>[:<i>]`; w `geoPrzesuwne` blad raczki NOVO S i kontrola arkusza wypelnienia; przy
4 skrzydlach bez przycisku `przesn`; slupek z palety w ciagu kuchennym — `slupek: true` i cokol ciagu (`addCabinet`, `slupekWCiagu`).
Pomysly i sprawy do decyzji — `POMYSLY.md` (nowy plik) i `BLEDY.md` („Do decyzji”). Wkrety bokow zabudowy z obu stron przegrody: 20 mm (bylo 150).
[AI-INFO] 2026-11-21: pelny przebieg (d1f3547, w trakcie przebudowa na 7def9ff): 175 suit, 5877 OK, 0 bledow; losowe 66 / 0; po przebudowie 21 suit
z obszaru (slupek, przesuwne, palety, formatki, wiercenia) — 2141 OK, 0 bledow; makieta19 STD — zielona.
[CLAUDE-CHANGE] 2026-11-21 (odpowiedzi uzytkownika na pytania z analizy): slupek z palety w kuchni — „słupek nie ma blatu”: tyl przy scianie,
drzwi rowno z blatem (`addCabinet`: D = ciag + wysieg blatu, `offset`), blat reszty bez zmian; szafa przesuwna — `przesuwneKolumny`,
akcja `przesprzeg` („Przegrody na stykach skrzydeł”), kolumna pod dwoma skrzydlami — ostrzezenie (bylo info). Testy obszaru: 15 suit 1532 OK,
makieta19 STD zielona. [AI-TODO] Szeroka sciana (obie drogi: moduly + jeden komplet drzwi; dno / wieniec z 2 kawalkow) i nadstawka /
blenda nad szafa w wysokim pokoju — czekaja na szczegoly od uzytkownika (`POMYSLY.md`, „Decyzje”).
[AI-TODO] 2026-11-22 odpowiedzi uzytkownika (szczegoly w `POMYSLY.md`, „Decyzje” 1–2): szeroka zabudowa — moduly do wyboru (pelne korpusy
skrecone bokami / wspolna przegroda: dno wewnatrz, wieniec wewnatrz albo na pol przegrody); jedna szafa z dnem / wiencem z 2 kawalkow — dno
wewnatrz przy pojedynczej przegrodzie, wieniec na pol plyty tylko gdy kawalek ma jeszcze jedna przegrode (poza bokiem) do przykrecenia,
inaczej sugestia: wieniec wewnatrz bokow albo podwojna przegroda; nadstawka nad szafa — drzwi na zawiasach. Do wdrozenia (duze funkcje).
[AI-INFO] 2026-11-22: PELNY PRZEBIEG ZROBIONY (po #41) — 175 suit + `losowe` zielone (po poprawce 3 testow z cokolem w kolorze frontow).
[AI-INFO-STARE] PRZYPOMNIENIE (uzytkownik 2026-11-22): scalenie do `main` (PR #34, f4cc8cd) poszlo z szybkimi testami — PELNY PRZEBIEG
(`bash testy/pelny.sh` + `node testy/losowe.mjs`) do zrobienia w wolnej chwili (bez innych zadan); jesli sie nie wykona — przypomniec
uzytkownikowi przy nastepnym scaleniu („przy następnej wrzutce na git”), ze pelnych testow nie bylo.
[AI-TODO] 2026-11-22 ODLOZONE przez uzytkownika („żeby nie brakło tokenów”): duze funkcje szafy przesuwnej (moduly + jeden komplet drzwi,
dno / wieniec z 2 kawalkow, nadstawka / blenda do sufitu), plecy HDF z kawalkow, nowe typy szuflad (Blum Tandembox / Tandem), uklad scian
pokoju, start „Co projektujesz?”, wzory bez ostrzezen, pelny przebieg testow (zalegly od #34). Teraz: projekt uzytkownika — biurko wiszace
miedzy szafkami (skrzynka ok. 250 mm z szufladami, dno cofniete, fronty zaslaniaja dno od dolu, blat przykrecony do bokow szafek i sciany).
Maskownica boku (zgloszona „na już”) — do wyboru bok szafki, takze miedzy meblami (nie tylko przy scianie) — jeszcze nie zrobiona.
[CLAUDE-CHANGE] 2026-11-22: biurko wiszace (`biurkoWiszace`, `dnoCof`, `frontPodDnem`, `dolGorny` w ciagu dolnym — projectLayout bierze
`dolGornej` do `base`), maskownica boku (`sprzetCiagu.typ = "maskownica"`), kolor cokolu (`plinth.kolor`), biurko w ciagu (`wCiag`).
[AI-INFO] (stan 2026-11-24) mimosrody — zrobione 2026-11-23, tip-on — decyzja: nie (uchwyt / front ponizej dna / PUSH). Zrobione 2026-11-24 (podloga i wymiar w `SideView`): makieta prosta —
rysunek skrzynki na wysokosci w widoku „Z boku” pojedynczej szafki (rysowana od podlogi).
[CLAUDE-CHANGE] 2026-11-22 (po wznowieniu limitu — „dokończ bieżące i rób po kolei z listy”): kafelek „Płyty i kolory”, maskownica
domyslnie jak korpus (`kolorWyb`), osobne zwijanie panelu makiety (pomieszczenie i zabudowa / widoki), zoom w widokach z boku, z gory,
3D i 45°, biurko wiszace przesuwane w gore / w dol (`data-u="pion"`, `makLapaniePion`), kolor HDF (domyslnie jak korpus, `hdfZaKorpusem`,
ostrzezenie z przyciskami), przegrody pionowe cofniete (`przegrodyCof`, fronty szuflad przed przegrodami, rowne — `distribute(…, ext)`),
wzory z palety bez ostrzezen (`wzorBezUwag`), nadstawka / blenda do sufitu (`nadstawkaNaSzafie`, `szafablenda`), plecy HDF z kawalkow
(`plecykawalki`), start „Co projektujesz?” (`projektStartowy`), cokol w obrysie bez wspolnego cokolu ciagu (blad zamowienia: 2000 zamiast
1964), Blum — dane w POMYSLY. Zostaje do decyzji uzytkownika: #42 szeroka szafa (moduly z jednym kompletem drzwi / dno i wieniec
z kawalkow — czym laczyc), #46 uklad scian pokoju, narożnik L (jedne drzwi 896 poza tabela zawiasow), lakierowanie formatek.
[AI-INFO] (bylo [CHECK], potwierdzone przez uzytkownika 2026-11-23) Nadstawka laczona z szafa wkretami 4 × 30 od srodka przez dno do wienca
(dwa rzedy) — tak. Przegrody biurka wiszacego cofniete o 18 (jak dno) — tak. Szafa z modulow z jednym kompletem drzwi — wystarcza przycisk
„dwie przegrody na styku”.
[CLAUDE-CHANGE] 2026-11-23 („mamy jeszcze jakieś błędy?”): pelny przebieg po #42; audyt projektu uzytkownika (v53, 4 pomieszczenia,
w tym „Projekt bez nazwy” — szafy, biurko wiszace, maskownice) bez bledow, tylko ostrzezenia z przyciskami (HDF w innym kolorze,
0 mm do sufitu nad Szafka 9, biurko bez uchwytow). Poprawione: `audytprojektu` bral pomieszczenie szafki z `it.roomId` (szafki w ciagu
maja je w ciagu) — sprawdzal zabudowe tylko pierwszego pomieszczenia. Zgloszenie uzytkownika (zrzut biurka): szuflada bez uchwytu
miala kreske-symbol, ktora wygladala jak uchwyt — zdjeta we wszystkich widokach (`palce`). [CHECK] narożnika L (zawias −14 mm przy
stojacym wzmocnieniu w rogu) zamkniety — zgodne z zalozeniem (BLEDY 2026-11-23).
[CLAUDE-CHANGE] 2026-11-23: blat biurka wiszacego na mimosrodach (`wienMimo`), przeciaganie biurka lapie polke miedzy poziomami
(`makLapaniePion` + `sepShelves`), szuflady push to open (V-BOX PUSH II, DXP-3D PUSH — `drawer.push`), instrukcje Blum w `instrukcje/blum/`.
[AI-INFO] Odpowiedzi uzytkownika 2026-11-23: tip-on przy cichym domyku — nie (zostaja uchwyt / front ponizej dna / PUSH); drazek
synchronizujacy V-BOX PUSH II przy froncie > 500 mm; ceny: drazek 11 zl, mocowania 10 zl (DXP = DXS 50 zl, PUSH II = V-BOX — zostaja);
Blum — OBA systemy (najpierw TANDEMBOX antaro, potem TANDEM). Szczelina 4 mm przed frontem tylko w uwadze (rysunek bez niej).
[AI-INFO] (bylo AI-TODO; zrobione 2026-11-23) Blum TANDEMBOX antaro / TANDEM jako nowe systemy szuflad.

[AI-INFO] 2026-11-23 Blum — szukanie wysokosci dna TANDEMBOX antaro (uzytkownik: „szukaj dalej”, potem „Model CAD Blum”): przejrzane — dokument
zamowien i planowania (w `instrukcje/blum/`), katalog techniczny 2024–2025 (publications.blum.com, URL 312–318, 328, 333–336; numer
drukowany = URL + 4), instrukcje montazu (4 str., same obrazki), „Standard applications” (s. 7 — otwory prowadnic, w `instrukcje/blum/`).
Boki: 83,6 (M), 115,6 (K); przestrzen, gora boku, formatki — w `instrukcje/SPIS.md`. Polozenia spodu dna i dolu boku nad prowadnica — BRAK.
Model CAD / rysunki 2D sa tylko w portalu Blum E-SERVICES (konto: e-services.blum.com/registration; gosc — „basic services”) — bez dostepu.
[AI-INFO] (bylo AI-TODO; rozstrzygniete 2026-11-23 — odczyt rysunkow z uzytkownikiem, nizej) TANDEMBOX antaro / TANDEM — dane z rysunkow.
[AI-INFO] 2026-11-23 TANDEMBOX antaro — ustalenia z uzytkownikiem: spod dna 9 mm nad dolem szyny (rysunek „Front installation dimensions”,
„9” — uzytkownik), tyl z plyty na tej samej wysokosci (gora tylu 1,5–2,5 pod gora boku — zgadza sie z rysunkami); najmniejszy front =
gora boku (N 79,5 / M 95,5 / K 127,5; C, D — gora tylu 9 + 167 / 199); wysokosci N, M, K, C, D; nosnosc 30 kg (578, NL 270–600) albo
65 kg (576, NL 450–650) do wyboru przy kazdej szufladzie od NL 450; cena kompletu 205 zl. Otwory prowadnicy 578 (od przodu, os 33 nad
dolem szyny): 270 — 19, 37, 115, 133; 300 / 350 — 19, 37, 133, 165; 400 — 19, 37, 165, 229; 450 — 19, 37, 165, 261, 293; 500–600 — 19, 37,
261, 293 (19 opcjonalny) — odczyt z `instrukcje/blum/Blum_TANDEMBOX_otwory-prowadnic_s7.png`. Plyta 18 na dno / tyl — w dokumentach Blum
tylko 16 mm (szukane: dokument planowania, katalog 2024–2025, standard applications, wyszukiwarka) — pytanie do uzytkownika.
[CLAUDE-CHANGE] 2026-11-23: Blum TANDEMBOX antaro w programie (`drawer.system = "tbx"`, `TBX`, `boxSystemu`). Galaz V-BOX w `computeGeo`
liczy teraz przez `BX = boxSystemu(d)` (te same wzory, tabela wysokosci / NL / tylu / gory skrzynki z systemu). Ostrzezenie `staly` —
nie da sie go odhaczyc (warnsNowe, licznik, brak ✓). Push przy TANDEMBOX (TIP-ON BLUMOTION) — nie ma; TANDEM (prowadnice pod dno) — nastepny.
[CLAUDE-CHANGE] 2026-11-23: Blum TANDEM 17–19 (560F) — DXS-3D z flaga `drawer.blum` (`dxsParam` w `szufladaDxs`: nadDnem 0, dnoOd 27,5,
bokPodDnem 12, zapas 7, NL z 270; zamowienie `TANDEM_NAME` 100 zl). [AI-INFO] rysunek DXS-3D (Sevroll s. 112, „2 (min.)” od dna szafki do spodu prowadnicy) — decyzja 2026-11-24 nizej.

[AI-INFO] 2026-11-23: PELNY PRZEBIEG przed scaleniem (bbb136b, prosba uzytkownika „jak wszystko będzie dobrze to testy audyty i na git”):
175 suit, 6007 OK, 0 bledow (22 min); `losowe` 66 krokow / 0; audyt projektu uzytkownika (v53, 4 pomieszczenia) 84 OK / 0.

[CLAUDE-CHANGE] 2026-11-24: decyzja uzytkownika „dla dxs zrób też na 0 na dnie” — `DXS.nadDnem` 2 → 0 (najnizsza prowadnica DXS-3D / DXP-3D
na dnie szafki, jak TANDEM). Front wpuszczany nadal podnosi prowadnice do dolu frontu (2 mm luzu) — `Math.max(lv.y0 + nadDnem, y, …)`.

[CLAUDE-CHANGE] 2026-11-24 (przegląd „co mamy dalej”): blok „Cały projekt — rozkrój płyt” w Uwagach (`rozkrojTu`, `ostrzNowe`, `data-el=uwagi-rozkroj`;
`audytprojektu` czyta uwagi szafki bez niego, a blok raz na pomieszczenie); `wstawWzor` — wzór dolny przy wolnostojącej do ostatniego ciągu tego rodzaju
w pokoju; `runLayout` — osobne łańcuchy ciągów obok siebie (`nastX`, `nastWall`, WALL_SEP), pierwszy bez zmian; otwór przesuwnych > 6000 — błąd
z `przesdziel` (tory po 1 szt.); `TBX.otwory65` / `otwory65Opc` (katalog s. 345); `polkiPozaZawiasami` = `wzorBezUwag(cab, mat, true)`, akcja `polkizaw:<idx>`
dokładana w `przyciskPolekZawiasy` (tylko gdy próba na kopii coś zmienia). Jeden bok V-BOX na kolumnę — zrobione i WYCOFANE (decyzja użytkownika).
[AI-INFO] 2026-11-24 TIP-ON BLUMOTION do TANDEMBOX (katalog Blum s. 407–409, `instrukcje/blum/katalog-2027-2028/04_szuflady…`, PDF 411–413): prowadnice
te same (578.xx01M 30 kg, 576.xx01M 65 kg); zestaw T60B wg NL i wagi szuflady: NL 270–300 — S0 ≤ 10 kg T60B3030 / S1 > 10–20 kg T60B3130; NL 350–600 —
L1 ≤ 20 kg T60B3330 / L3 15–30 kg T60B3530 (oba tylko z 578); NL 450–650, 576 — L5 > 30–65 kg T60B3560; synchronizacja: LW ≥ 287 — reling T60.1125W
(dociąć LW − 240) + 2 × adapter T60.000D (w zestawie), LW 238–286 — T60.300D (LW − 214); LW < 238 — nie; odległość drzwi FS 2,5 mm; wymiar „min 33”
(oś wkrętów prowadnicy nad wieńcem) rośnie do „min 36” — prowadnica najniższej szuflady ≥ 3 mm nad dnem (Y w tabeli wszędzie + 3); przy 36–39 mm
i KB ≥ 750 — uchwyt relingu T60B000H + kątownik pod dno Z96.2011; stabilizacja frontu/dna Z96.10E1 (KB < 750: 1, ≥ 750: 2). [AI-INFO] wdrożone 2026-11-24
(decyzje: prowadnica 3 mm + dodatki przy KB ≥ 750, domyślnie „do 20 kg” S1 / L1, udźwig przy szufladzie; ceny 0 zł — lista z Allegro u użytkownika).
[AI-INFO] 2026-11-24 GTV: „Prostownica” A-SN-SDP-TU (płyta 16–22 mm) — katalog GTV 2023 s. 542, dział górnego układu jezdnego (drzwi przesuwne);
czy do drzwi na zawiasach ponad 2500 mm — pytanie do użytkownika.
[CLAUDE-CHANGE] 2026-11-24 (pozniej): DXS-3D wrocone na 2 mm nad dnem (decyzja uzytkownika) + notatka montazowa (`dxsNadDnem` -> `montazKolejnosc`).
[CLAUDE-CHANGE] 2026-11-24: TANDEMBOX TIP-ON BLUMOTION (`TIPON_TBX`, `tiponJ`, systemy tbx-push / tbx-65-push, akcja `sysszuf`); 6 zawiasów ponad 2500 mm
(`ZAWIASY_PONAD_TABELA`); `runLayout` — odsuwa tylko łańcuchy, które w pionie kolidują (stary zapis górnego z samym mountY zostaje nad dolnym, `ciag6`).
[AI-INFO] 2026-11-24 Blum CLIP top BLUMOTION 110° (katalog s. 69–70, PDF 73–74): nakładany 71B3550, bliźniaczy 71B3650, wpuszczany 71B3750 (wkręty), INSERTA
71B3590 / 3690 / 3790; prowadnik krzyżakowy 37/32 (np. 173L6100, 0 mm); liczba zawiasów — wykres „Ilość zawiasów” (waga FG i wysokość FH, FB 600) — do odczytu z obrazka, gdy użytkownik zdecyduje.
[CLAUDE-CHANGE] 2026-11-24: ceny TIP-ON (70 / 16 / 5 / 1 / 5 zł — decyzja użytkownika), zawiasy Blum CLIP top BLUMOTION (`cab.zawiasyBlum`, `ZAWIASY_BLUM`,
`ZAWIAS_BLUM`; cena 14 + 1 zł przyjęta ze średniej Allegro — użytkownik może zmienić w cenniku). Porównanie: tabela Blum = GTV, tylko 5 zawiasów do 22 kg.
[AI-INFO] 2026-11-24: PELNY PRZEBIEG po calej serii (f0846e6): 175 suit, 6032 OK, 0 bledow (24 min); `losowe` 66 / 0; audyt projektu uzytkownika (v53) 84 OK / 0.
Zmiany na galezi roboczej — do `main` tylko na prosbe uzytkownika.
[CLAUDE-CHANGE] 2026-11-24: TANDEM z TIP-ON (`tandem-push`, `TANDEM_TIPON`); ramię L — zawiasy Blum. Narożnik L z palety: korpus 900 ma jedne drzwi 896 × 714
(bez fixa — kątownik i maskownice 60 mm w rogu), front ramienia 568; ostrzeżenie „poza tabelą” + „Dwoje drzwi po 447” — decyzja użytkownika, co we wzorze.
[CHECK] 2026-11-26 POPRAWKA powyższego: 896 × 714 to wynik `computeGeo` BEZ kontekstu rogu (skrypt analizy). W aplikacji (z `armCtxOf`) front korpusu
L ma 285 × 714 (2 zawiasy), front ramienia 568 × 714 — tak też w zamówieniu. Bez kontekstu liczyła jednak makieta (karta, podgląd samej szafki,
przeciąganie, `makOdPodlogi`, `runFix`) i „Półki poza zawiasami” — teraz `geoZProjektu(project, i)` / ctx. Każde nowe `computeGeo(cabDoGeo(...))`
w kodzie UI dla dowolnej szafki: przez `geoZProjektu`, inaczej szafka w L wyjdzie z drzwiami na całą szerokość.
[CLAUDE-CHANGE] 2026-11-26: 3D samej szafki w L z ramieniem — `brylyRamienia3D` (wydzielone z `Assembly3D`), `Scene3D` prop `arm` (technicznie
`cornerNode.arm`, makieta `ramieSzafki`), przeliczenie układu ciągu ramienia → szafka bez odbicia (`naSzafke`), blat nad ramieniem z `blat.ramie`.
[AI-INFO] 2026-11-24 przegląd błędów: audyty 17 projektów testowych z analizy (an/*.json) — bez błędów poza (a) zamierzonymi błędami za dużych zabudów
(z przyciskami) i (b) szafką w L: w 3D zakresu „Szafka” brak ramienia (BLEDY „Do naprawy”). Projekt użytkownika v53 — 84 OK / 0.

[AI-TODO] 2026-11-26 kolejność następnych zadań (użytkownik): najpierw lakierowanie formatek (koncepcja do uzgodnienia — pytanie z opcjami
2026-11-26: lakier przy płycie grupy / jeden wybór na projekt / przy formatce; wycena; płyta pod lakier), potem eksport formatek (CSV dla piły /
hurtowni — POMYSLY „Propozycje z przeglądu 2026-11-24”).
[CLAUDE-CHANGE] 2026-11-26: lakierowanie MDF — `cab.lakier` (fronty / opaski / cokol / korpus / polki, kolor, hex); stałe i `zLakierem` stoją przy
DEFAULT_PRICES (przed `computeGeo` — `computeGeo` woła je przez `geoZLakierem`); formatki lakierowane mają `zPlyty = { name: "MDF lakierowany",
lakier: true, kolorLakieru }` i puste `edges`. Każde nowe miejsce, które buduje rozkrój albo tabelę płyt z formatek, MUSI pomijać `jestLakier(p)`
(dziś: `wierszeRozkroju`, `ReportCutPlan`, tabele w App i PDF); lista lakierni — `TabelaLakierni`. Maskownica boku: `przodMaskownicy(geo)`.
[CLAUDE-CHANGE] 2026-12-01 (decyzje użytkownika): maskownica boku domyślnie `gl: "korpus"`; „front” liczy się tylko z `glWyb` (jak `kolorWyb`
przy kolorze) — normalizacja w `sprzetCiagu`. Lakier: `lakier.ukryte` (grupa „ukryte” z `grupaLakieru` — wzmocnienia, kątowniki, listwy,
skrzynki szuflad) lakierowana tylko przy `korpus && ukryte`.
[CLAUDE-CHANGE] 2026-12-01: wyrównanie szafek w ciągu `run.wyrownanie` (korpus — domyślnie / front / plecy). Położenie szafki = `offsetSzafki(project, i)`
(własne `it.offset` + przesunięcie z `wyrownanieOffsety`, pamięć na projekt). Każde nowe miejsce, które liczy lico / blat / położenie z wysunięcia,
MA brać `offsetSzafki` (albo `c.offset` z `assemblyParts` / `c.off` z `worktopLevel`), nie `it.offset`. `cabDoGeo(project, it, true)` — bez wyrównania
(tylko do liczenia samego wyrównania, inaczej zapętlenie).
[CLAUDE-CHANGE] 2026-12-01 (zgłoszenie maskownic): maskownica boku dziedziczy głębokość i wysunięcie po szafce maskowanej (`maskowanaSzafka` —
wyższa z sąsiadów) — w `maskowniceZaCiagiem` (D, chyba że `sprzetCiagu.dReczna`) i w `wyrownanieOffsety` (offset = final offset sąsiada; liczone
we wszystkich ciągach z maskownicą, także „korpus”). Normalizacja działa w `naprawProjekt` (wczytanie, każda zmiana) — skrypty w node muszą
wołać `naprawProjekt(loadProject(...))`, inaczej widzą starą głębokość z zapisu.
[CLAUDE-CHANGE] 2026-12-01 (użytkownik): wybór systemu szuflad w krokach — boki (metalowe / z płyty) → prowadnica z grupy → nośność (tylko
TANDEMBOX, 30 / 65 kg) → otwieranie (cichy domyk / push). Stałe `SZUF_BOKI`, `SZUF_PROWADNICE`, `SZUF_NOSNOSC`, `SZUF_PUSH` przy
`ustawSystemIPush`; wartości dalej z `MAK_SYSTEMY_SZUF` (10 — akcja `sysszuf` i testy). Nowy system dla tej samej listy dopisuj do
`MAK_SYSTEMY_SZUF`, do grupy w `SZUF_PROWADNICE` i do `<optgroup>` w technicznym (`szuflada-system`).
[CLAUDE-CHANGE] 2026-12-01 (decyzja użytkownika): plecy z przodu — `plecyZPrzodu(cab, geo, mat, fy, mx)` rysuje plecy (`plecyBryly`) zaraz nad
jasnym tłem korpusu `#fafaf9` w `CabElevation` (bez `rear`) i `FrontView`. Tło `#fafaf9` zostaje (testy szukają po nim korpusów), a prostokąty pleców
mają `data-el="plecy-z-przodu"` — testy, które liczą prostokąty w kolorze płyty / frontu na rysunku z przodu, muszą je pomijać albo dopasowywać do pleców.
[CLAUDE-CHANGE] 2026-12-01 (wariant A wybrany po zrzutach): plecy z przodu przyciemnione o `PLECY_CIEN` 0,35 (`przyciemnij`). Propozycje
wyglądu rysunku najpierw na zrzutach (użytkownik: „zrób screeny propozycji, zanim wdrożysz”) — skrypt nakładający warianty na DOM: scratchpad
`an/propPlecy.mjs`. (Palety z gotowymi plecami `bezCienia` — wycofane, niżej.)
[CLAUDE-CHANGE] 2026-12-01 (poprawka użytkownika): „Kolory płyt” w makiecie szczegółowej — wyłączone = rysunek jak w technicznym (projekt bez
zmian, plecy białe), włączone = `realColors` + `cab.plecyRys` (plecy z przodu przyciemnione). `MAK_SZARE` usunięte (decyzja z 2026-11-11 wycofana),
`bezCienia` usunięte, `MAK_JASNE` jak dawniej (plecy #ece7e1). `plecyZPrzodu` rysuje się tylko przy `cab.plecyRys` — tryb techniczny i prosta bez kolorowania.
[CLAUDE-CHANGE] 2026-12-01: `PLECY_CIEN` 0,35 → 0,10 (użytkownik po zrzutach 0–35 %: „trochę jaśniejsze”). Skrypt zrzutów poziomów: scratchpad `an/propCien.mjs`.
[CLAUDE-CHANGE] 2026-12-01 (makieta „Z góry”, wariant B po zrzutach): `CabTop` dostaje `wnetrze` tylko w makiecie (`onPick`): „kryje” przy
`blatKryje` (wieniec pełny 0,97), „widac” bez niego (wieniec 0,55 + grupa `wnetrze-z-gory` nad nim). Przełącznik `przel.blat` bez blatu roboczego
ma etykietę „Wieniec” (`maBlatRob`); „Wyposażenie” tylko przy `maAgd` (`maWyposazenie`). Skrypt zrzutów wariantów: scratchpad `an/zgory.mjs`, `an/zgory2.mjs`.
[AI-INFO] 2026-12-01: scalenie PR #44 do `main` (zgoda użytkownika: „jak wszystko będzie zielone po wszystkich testach — publikujemy”). Przed scaleniem:
pełny przebieg 179 suit / 6142 OK / 0 błędów (z `losowe`), audyt projektu użytkownika v55 — 84 OK / 0 w obu wersjach. Gałąź robocza od nowa od `main`.
[CLAUDE-CHANGE] 2026-12-03 (użytkownik: „mam … csv z exportu z kornera … zobacz sobie, jak to wygląda”): eksport formatek do Korner Go —
`kornerCsv` i `KornerPanel` (karta Formatki, przycisk w nagłówku). Format z pliku użytkownika „export_pieces_136257 (1).csv” odczytanego
przez sesję Claude na jego komputerze (Windows): 28 kolumn, `;`, CRLF, ASCII bez BOM; lewy / prawy = krawędzie wzdłuż Dlugosc (`a1` / `a2`),
górny / dolny = wzdłuż Szerokosc (`b1` / `b2`). Decyzje (przyciski): kody w tabeli panelu, zapis w projekcie; bez kodu — nazwa z programu +
uwaga; płyty i HDF w pliku, blat do zaznaczenia; Opis = nazwa, Info1 = szafki. Szczegóły: `opisy/formatki.md`.
[AI-INFO] 2026-12-03: współpraca z sesją na komputerze użytkownika („Dostęp do komputera i remote access”) — ona może pisać do tej sesji
(SendMessage), ta sesja w chmurze NIE może odpisać (system odrzuca wysyłanie z chmury do innych sesji). Odpowiedzi przekazuje użytkownik
(tekst do wklejenia). Folder „Downloads” z Remote Control nie był udostępniony sesjom w chmurze (`not_available`).
[AI-INFO] 2026-12-03 z Korner Go (sesja lokalna, wyliczone ze schematów rozkroju, nie z dokumentacji): rzaz ≈ 4,4 mm, stała strata ≈ 23,8 mm na
wymiar arkusza (u nas `KERF` 3 mm i okrawanie po 19,4 mm z każdej strony — 2761,2 × 2061,2). Ceny w podsumowaniu Kornera = nasze domyślne
(formatowanie 51,66 zł / arkusz, Śnieżna biel 223,10 zł) — to rozkrojownia użytkownika. Obrzeże w Kornerze: ok. +90 mm na krawędź (jak nasz
`OBRZEZE_ZAPAS`), oklejanie za rozpoczęty metr. Import naszego pliku w Kornerze jeszcze niesprawdzony (pliki próbne wysłane użytkownikowi).
[CHECK] Korner Go: czy import przyjmuje UTF-8 (polskie litery w Opis), czy import dodaje do listy, czy ją zastępuje, czy Struktura 1 trzyma
słój wzdłuż Dlugosc. Do potwierdzenia na plikach próbnych.
[CHECK] 2026-12-03 rzaz / okrawanie: użytkownik — „po zrobieniu eksportu formatek wrzucimy zestawienie do kornera i porównamy” (bez zmian
`KERF` i okrawania do porównania). Nasz rozkrój projektu użytkownika v55 (cały projekt): Płyta Biały mat 8 arkuszy, Dąb sonoma 3, Dąb wotan 4,
HDF kolor #9c7b56 2, HDF Biały mat 2, blat roboczy 2 (arkusz 4100). Porównać z „Przelicz” w Kornerze po imporcie pliku z eksportu.
[CLAUDE-CHANGE] 2026-12-03 (użytkownik: „w makiecie prostej nie mamy kafelka zamówienie”): kafelek „Zamówienie” także w prostej — w `MakietaWidok`
z `MAK_ZAKLADKI_SZCZ` bierze się tam tylko `zamowienie`, `zamAkt = !!zam`, w `App` `zamWMak = makieta && makZam`. Wcześniej w prostej karty zamówienia
były ukryte całkiem (brak formatek i eksportu Korner). Testy: `makieta` (lista zakładek prostej), `makieta12` (kafelek w prostej).
[CLAUDE-CHANGE] 2026-12-03 (test importu w Kornerze przez sesję lokalną — poprawia wpis wyżej): import formatek w Korner Go działa TYLKO
przez schowek (okno „Import danych” → przycisk „Schowek”); import z pliku przyjmuje tylko PRO100. Tekst BEZ nagłówka, kropka dziesiętna
(ułamki przechodzą), polskie litery działają (bez transliteracji), Opis obcinany do 30 znaków (`KORNER_OPIS`; skrót + pełna nazwa w Info2),
Info1–5 do 50 znaków i niewidoczne w Kornerze, kolumna 14 (obrzeże na wszystkie boki) ignorowana, Grain 1 = słój wzdłuż długości. Zły kod
płyty / formatka większa niż arkusz — import z czerwonym „!”. Panel: „Kopiuj dla Korner Go” (główny), „Pobierz plik CSV (kopia)”.
Wcześniejsze [CHECK] o UTF-8, imporcie (dodaje / zastępuje: domyślnie zastępuje, „wyczyść listę” do odznaczenia) i Struktura — rozstrzygnięte.
[AI-INFO] 2026-12-03 (decyzja użytkownika, przycisk): do Korner Go idą wymiary gotowej formatki bez zmian — Korner tnie na podany wymiar,
automat szlifuje krawędź przed oklejaniem (zasada z `opisy/formatki.md`). Grubości obrzeża nie odejmujemy.
[AI-INFO] 2026-12-03 kody z katalogu Korner Go („Dostępny towar”, sesja lokalna), w nawiasie flaga Grain katalogu: płyty 18 — WDCWIOLAM0263
PB0090 Śnieżna biel MT 2800 × 2100 (0), WDCWIOLAM0013 PD3000 Dąb sonoma VT (1), WDCWIOLAM0295 PD3000 Dąb sonoma LN (1), WDCWIOLAM0044
PD3033 Dąb wotan LN (1), SGRMDFSUR0009 MDF surowa 2800 × 2070 (0), SGRMDFSUR0016 MDF surowa wodoodporna (0); HDF 3 mm (arkusz 2850 × 2070!) —
WDCHDFLAK0001 HB0050 biały (0; wybór użytkownika dla „HDF Biały mat”), WDCHDFLAK0005 HD3000 Dąb sonoma (1), WDCHDFLAK0048 HD3033 Dąb wotan II
(1); obrzeże SIGOBRABS1260 ABS W-0090 Śnieżna biel 22/2. Użytkownik: kod dla HDF „kolor #9c7b56” (spoza palety) — nie zgadywać, poda sam;
Sonoma VT czy LN — ma ustalić sesja lokalna. Import: Korner bierze Strukturę (kol. 10) dosłownie z tekstu, nie z katalogu.
[CHECK] 2026-12-03 słoje per formatka (wymaganie użytkownika przez sesję lokalną: „nie zawsze usłojenie ma znaczenie, czasem nie ma”) —
zrzuty wariantów A (przy formatce + szybkie przyciski szafki) i B (płyta ze słojem + typy zawsze dowolnie): scratchpad `an/propSloje.mjs`.
Czeka na wybór użytkownika.
[CLAUDE-CHANGE] 2026-12-03 (użytkownik — wariant A po zrzutach, „brakuje opcji fronty wzdłuż albo w poprzek”, „wzdłuż szerokości też”): słoje przy
każdej formatce — `slojeFormatki(p, grainMatters)` (dl / szer / dow), wyjątki `cab.sloje[nazwa]`. Każde miejsce, które liczyło obracanie z
`grainMatters`, bierze teraz `slojeFormatki` / `ulozenieSlojow`: kontrola arkusza w `computeGeo` (`P()`), wiersze rozkroju (karta, PDF
`ReportCutPlan`), `projectCutList` (klucz z `sloje`), tabela PDF, Korner. Nowe miejsce liczące rozkrój — też przez `ulozenieSlojow`.
Rysunek słojów (`texture`, `textureDir` szafki) — bez zmian, osobno od tego ustawienia.
[CLAUDE-CHANGE] 2026-12-04 (użytkownik, zrzuty z Kornera): kody domyślne `KORNER_DOMYSLNE` — „domyślna biały mat” → WDCWIOLAM0263 + obrzeże
SIGOBRABS1260, „domyślny sonoma” → WDCWIOLAM0295 (LN; obrzeże nieznane), HDF biały → WDCHDFLAK0001. Kod z panelu ma pierwszeństwo.
[CLAUDE-CHANGE] 2026-12-04: „domyślny wotan” → WDCWIOLAM0044, „hdf wotan” → WDCHDFLAK0048 (HD3033 Dąb wotan II, arkusz 2850 × 2070 — inny niż
nasz arkusz HDF w rozkroju; do porównania z Kornerem).
[CLAUDE-CHANGE] 2026-12-04: „hdf sonoma” → WDCHDFLAK0005; „biały hdf” — potwierdzony WDCHDFLAK0001. Domyślne płyty nowej szafki (Dąb sonoma +
HDF w kolorze sonomy) mają komplet kodów; test `korner` sprawdza „bez kodu” na płycie Orzech.
[CLAUDE-CHANGE] 2026-12-04: „domyślna okleina sonoma” → SIGOBRABS1119 (OBR/SCHILSNER ABS P3181 Dąb sonoma L 22/2) przy WDCWIOLAM0295.
[CLAUDE-CHANGE] 2026-12-04: obrzeże Dąb wotan → POKOBRABS0019 (OBR/POLK ABS N02/161 Dąb natura 22/2; decyzja użytkownika przekazana przez sesję lokalną; wotan w Kornerze tylko PCV 0,6/0,8: MAGOBRPCV0952 / 0969). Sonoma zostaje SIGOBRABS1119 (zrzut od użytkownika w tej sesji), nie MAGOBRPCV0509 z propozycji sesji lokalnej.
[AI-INFO] 2026-12-04: obrzeże sonomy SIGOBRABS1119 potwierdzone przez użytkownika (przycisk) i przez sesję lokalną (poprawka: MAAG MAGOBRPCV0509 tylko zapasowe). Tabela domyślnych kodów kompletna dla palety: Biały mat, Dąb sonoma, Dąb wotan (płyty, obrzeża, HDF).
[AI-INFO] 2026-12-04 projekt użytkownika v56 (wysłany 11:37): brązowe HDF zmienione na kolor korpusu; audyt 84 OK / 0 w obu wersjach, jedyne ostrzeżenie — Szafka 9: 0 mm do sufitu. Eksport Korner: wszystkie płyty z kodami domyślnymi (124 wiersze), nasz rozkrój: Biały mat 8, Dąb sonoma 3, Dąb wotan 4, HDF biały 3, HDF sonoma 1, HDF wotan 1, blat 2.
[AI-INFO] 2026-12-04 pełny przebieg `pelny1204`: 181 suit, 6211 OK; jedyny błąd `wygl` (test liczył przyciski słojów jako oklejanie) — poprawiony, przechodzi w obu wersjach; `losowe` 66 kroków / 0. Audyt projektu użytkownika v56 — 84 OK / 0 w obu wersjach. Import całego projektu do Korner Go (sesja lokalna): 124 wiersze bez błędów, arkusze = nasz rozkrój (8 / 3 / 4 / 3 / 1 / 1).
[AI-INFO] 2026-12-05: scalenie PR #45 do `main` (zgoda użytkownika: „Tak, scal do main”) — eksport Korner Go, słoje przy formatkach, „Zamówienie” w prostej, poprawka audytu; Pages wdrożone. Gałąź robocza od nowa od `main`.
[CLAUDE-CHANGE] 2026-12-05 (użytkownik): słoje — przyciski z zakresem szafka / ciąg / pomieszczenie / projekt zapisują reguły szafki (`grainMatters`, `slojeNiew`, `slojeFronty`), nie listy nazw; ostrzeżenia o kierunku frontów (szafka: fronty między sobą, boki vs fronty; ciąg: fronty szafek) z przyciskami. Korner: uwaga o wycięciach / otworach, lista szafek w Info1 + Info3–5. Testy: `sloje` (26), `korner`, `funkcje`.
[AI-INFO] 2026-12-05 pełny przebieg `pelny1205`: 181 suit, 6229 OK; jedyny błąd `wyglstd` (ten sam co `wygl` 12-04 — osobny plik testu) poprawiony, przechodzi szybko i wolno; `losowe` 66 / 0; audyt projektu v56 84 / 0 w obu wersjach. Uwaga: suita z sufiksem `std` bywa osobnym plikiem — przy poprawce testu szukać jego kopii (`grep` po treści).
[AI-INFO] 2026-12-05: scalenie PR #46 do `main` (zgoda użytkownika: „działamy testy audyty sprawdzanie błędów i scalamy do main”) — słoje z zakresem i ostrzeżeniami, Korner: wycięcia, Info szafek, `wyglstd`. Gałąź robocza od nowa od `main`.
[AI-INFO] 2026-12-07: przegląd techniczny GPT (`PRZEGLAD_TECHNICZNY_GPT.md`, gałąź `gpt/audyt-2026-10-16`) — ocena i stan.
  - Pkt 1 (dane): walidacja pliku (N287 `bladPlikuProjektu`), `active` w zakresie (`loadProject`), dwie karty (N194), F5 (N191) i status zapisu już były; dorobione — zapis nie do wczytania idzie do kopii `szafki:projekt-uszkodzony` + żółta ramka (test `zapis-uszkodzony`).
  - Pkt 1 (bramka testów przed Pages) i pkt 3 (prekompilacja JSX w `standalone.html`) — do decyzji użytkownika. Pomiar 2026-12-07 (lokalnie, pliki na miejscu, 3 próby): start 2,83–3,24 s → 0,42–0,49 s; wariant pomiarowy w scratchpadzie (`prekomp.mjs`: Babel z `testy/vendorpkg`, React 18.3.1 production, Tailwind CDN bez zmian). Przy wdrożeniu: `generate-standalone.mjs` potrzebuje `@babel/standalone` (workflow `promote-claude-changes.yml` robi tylko `npm install` z `package.json`), sed w budowaniu `standalone-local.html` na adresy produkcyjne, pełny przebieg STD.
  - Pkt 2–4 (jeden model formatki z pochodzeniem, wspólny model wyceny w groszach, reducer poleceń zamiast historii w aktualizatorze, podział pliku, Web Worker dla rozkroju) — bez osobnego wdrożenia; robić przy okazji poprawek w danym obszarze, po pomiarach (GPT sam pisze „nie przepisywać aplikacji”).
[CLAUDE-CHANGE] 2026-12-07 (użytkownik: „Tak, zrób” — szybszy start strony roboczej; „Nie, jak teraz” — bez bramki testów na GitHubie):
  `scripts/generate-standalone.mjs` kompiluje JSX przy budowaniu (`@babel/standalone` z `node_modules` repo — `devDependencies` w `package.json`
  dla workflow „Promote” — albo z `testy/vendorpkg`), React 18.3.1 produkcyjny z unpkg, Tailwind z CDN jak dotąd; brak Babela w przeglądarce.
  Kod w IIFE `(function (React, ReactDOM) {…})(window.React, window.ReactDOM)` z try/catch → ta sama strona błędu co dawniej (sprawdzone: bez Reacta
  „Nie udało się uruchomić podglądu”). Generator pisze też `testy/standalone-local.html`. `standalone.html` nie zawiera już źródła — źródło tylko `szafki.jsx`
  (Pages publikuje go obok). Pomiar: start 2,8–3,2 s → 0,4–0,5 s lokalnie.
[AI-INFO] 2026-12-07: pomiar, ile suit naraz w `pelny.sh` (30 suit, po 2 próby, 4 rdzenie): 5 → 160 s, 8 → 177 s, 12 → 188 s, bez błędów w żadnym. Tu więcej naraz = wolniej (procesor pełny); u GPT (mocniejsza maszyna) 12 o ~33% szybciej. `pelny.sh` bierze `PW_RAZEM` (domyślnie 5).
[AI-INFO] 2026-12-07: scalenie PR #47 do `main` (zgoda użytkownika: „sprawdzisz czy wszystkie błędy zostały naprawione i wtedy audyty i scalamy do main?”) — naprawy audytu GPT N271–N379, ochrona uszkodzonego zapisu, `standalone.html` skompilowany przy budowaniu. Przed scaleniem: `pelny10` (artefakt) 220 suit / 6700 OK, `pelny11std` (`STD=1`, kod końcowy) 221 suit / 6707 OK, `losowe` 66 / 0, audyt projektu v56 84 / 0 w obu wersjach. Gałąź robocza od nowa od `main`.
[AI-INFO] 2026-12-07: GPT rozwija osobny prototyp planu pomieszczenia (#46) na gałęzi gpt/plan-pomieszczenia. Zakres i decyzje z rozmowy: PLAN_POMIESZCZENIA_GPT.md. Kod planu nie zmienia formatek, wyceny ani zamówienia; bez publikacji.
[CLAUDE-CHANGE] 2026-12-07: plan pomieszczenia — scalona gałąź GPT `gpt/plan-pomieszczenia` (`71455f2`) i dołożone połączenia z programem
  (decyzje użytkownika: test w bieżącym artefakcie, praca „razem” — GPT obsługa okna, Claude połączenia; rogi z programu, szafki zamiast
  klocka, sufit różny dla ścian i obniżony na części ściany). Przycisk tylko w artefakcie (`dbClaude || mpPlanTest()`), na Pages nie ma.
  Zasady: `opisy/plan.md`; kod: `mpPlanUklad`, `mpPlanKontrole`, `mpPlanDopasujAt`, `mpPlanLewo`; testy `plan-szafki`, `plan-pomieszczenia`
  (oba w pełnym przebiegu). Do decyzji: czy plan ma ustawiać sufit w programie (`BLEDY.md` „Do decyzji”).
  Później tego dnia (decyzje użytkownika): sufit, długość ściany i odsunięcie ciągu — te same wymiary w planie i w programie
  (robocze w oknie, zapis przy „Zapisz plan”; szafki górne przesuwają się z dolnymi).
[AI-INFO] 2026-12-08: przejęta gałąź GPT `gpt/qa-plan-sufit-u` (fast-forward z `69190c6`, 12 commitów: pas sufitu w U, edycja elementów, blokada zapisu przy
  otwartej edycji, punkty G / W / P, kolizja gniazdka za lodówką, test losowych kuchni z AGD). Przegląd Claude: kod OK, testy planu 149 OK w obu buildach,
  obszar (losowe-zabudowa-agd, sprzety, makieta16/18/19, narozn3, pomieszczenia, funkcje, migr, audytgpt17) 1135 OK. Dopisane SLOWNIK / ZALOZENIA /
  BLEDY i domyślna ścieżka Chromium w trzech testach GPT. Otwarte (prośba GPT): gniazdka za sprzętem w słupku — rzeczywista bryła sprzętu, plecy.
[CLAUDE-CHANGE] 2026-12-08 (decyzje użytkownika po przeglądzie GPT): gniazdko za szafką warstwami (plecy → otwór, korpus, sprzęt z `dUrz` / `dMin`),
  „Dodaj otwór w plecach” (robocze do „Zapisz plan”, do `cab.otwory`), karta „Wycięcia” (Tylny narożnik + Otwór w dowolnym miejscu), otwory w notatce
  montażowej / PDF (nie w formatkach i CSV), plan pomieszczenia widoczny we wszystkich wersjach. Scalenie do `main` — po obejrzeniu artefaktu przez użytkownika.
[AI-INFO] 2026-12-15: 6 naraz zamiast 5 (pytanie Darka) — 30 suit, artefakt, 4 próby w kolejności 6‑5‑5‑6: 6 → 156,1 / 153,6 s (średnio 154,9), 5 → 158,2 / 154,4 s (średnio 156,3); wszędzie 1012 OK, 0 błędów, 0 powtórek. Różnica 1,4 s (ok. 1 %) — w granicach rozrzutu; `PW_RAZEM` zostaje 5. Lista suit i logi w scratchpadzie (`pomiar-lista.txt`, `pomiar/`).

[AI-INFO] 2026-12-08 (po południu): scalona gałąź GPT `gpt/plan-wymiary-i-sufit` (`93630e5`, merge `--no-ff`).
  - Zakres:
    - sufit bazowy pokoju `rooms[].ceilingBase` + `runs[].ceilingInherited`;
    - „Wczytaj wymiary z projektu”;
    - rysowanie obrysu etapami, obrót rzutu;
    - strzałki ścian i szafek w Makiecie szczegółowej;
    - rodzaj zabudowy w karcie „Szafka”;
    - kreski sufitu, pas ściany 80;
    - wspólny panel otworów `OtworyPlytPanel` (Techniczny + Makieta szczegółowa).
  - Konflikty: GPT skopiował mój commit `90cec6d` zamiast go scalić (wspólny przodek `0654a71`). Jego strona zawierała moją, więc wzięta w całości;
    `standalone.html` wygenerowany ze źródła. SLOWNIK / opisy / ZALOZENIA dopisał Claude (GPT ich nie zmieniał).
  - Uwaga dla następnych: `sufitSciany` = własny sufit ściany ?? baza pokoju. Ciąg z `ceilingInherited` nie liczy się jako „wpisany”
    (`sufitWpisanySciany`), a `ustawSufitSciany` zdejmuje flagę.
[AI-INFO] 2026-12-08: decyzje użytkownika po scaleniu planu GPT:
  - zakres z `DECYZJE_UZYTKOWNIKA_PLAN_GPT.md` potwierdzony w całości („Tak, całość”);
  - zgoda na scalenie do `main` po zielonym pełnym przebiegu obu buildów i `losowe` („Scalaj po zielonych testach”). Przy błędzie — wstrzymać i napisać.
[AI-INFO] 2026-12-08: scalenie PR #48 do `main` (`868bb47`; zgoda użytkownika: „Scalaj po zielonych testach”). Zakres:
  - plan pomieszczenia (GPT + Claude, trzy gałęzie GPT), widoczny we wszystkich wersjach;
  - otwory w płycie (karta „Wycięcia”, też w Makiecie szczegółowej);
  - gniazdka warstwami;
  - sufit bazowy pokoju;
  - strzałki ścian / szafek;
  - rodzaj zabudowy w karcie „Szafka”.
  Przed scaleniem:
  - `pelny13` (artefakt) — 233 suity / 6953 OK;
  - `pelny13std` (`STD=1`) — 233 / 6953 OK;
  - `losowe` — 66 / 0;
  - audyt projektu v56 — 84 / 0 w obu wersjach.
  Gałąź robocza od nowa od `main`.
[AI-INFO] 2026-12-08: wdrożenie Pages po PR #48 — pierwszy przebieg (push) padł po stronie GitHuba („Fetching artifact metadata failed”,
  plik strony był wgrany). „Re-run failed jobs” NIE pomaga: dokłada drugi artefakt `github-pages` i deploy pada na „Multiple artifacts”.
  Działa nowy przebieg: `gh api -X POST repos/darekn95/mebloprojekt/actions/workflows/deploy-web-preview.yml/dispatches -f ref=main`
  (przeszedł). Strona https://darekn95.github.io/mebloprojekt/ = `standalone.html` z `main` (sprawdzone `cmp`).
[CLAUDE-CHANGE] 2026-12-08: strona Pages / `standalone.html` bez CDN (użytkownik: „żeby ładowała się szybciej”).
  - `scripts/generate-standalone.mjs`:
    - style Tailwind 3.4.17 budowane z klas w `szafki.jsx` (postcss + tailwindcss) jako `<style>`;
    - React 18.3.1 UMD z `scripts/vendor/`;
    - kod aplikacji zminifikowany esbuildem razem z opakowaniem `(function(React, ReactDOM){…})` (bez opakowania nazwy najwyższego poziomu zostają długie).
  - Paczki: devDependencies (`npm install`) albo `testy/vendorpkg` (`npm i tailwindcss@3.4.17 esbuild@0.24.2`).
  - `testy/standalone-local.html` = ten sam plik.
  - UWAGA: klasy Tailwind muszą być pełnymi napisami w kodzie (`"bg-teal-700"`), nie sklejane (`"bg-" + kolor`) — inaczej nie trafią do stylów.
  - Artefakt (`build-artifact.mjs`) bez zmian.
[AI-INFO] 2026-12-08: decyzje użytkownika (przyspieszenie strony):
  - „Publikuj po zielonych testach” — szybsza strona (`9aed3a4`) do `main` po zielonym pełnym przebiegu `STD=1`;
  - ładowanie po kolei: „Najpierw zmierz, potem zdecyduję”. Rozbić czas startu na wolnym procesorze (pobranie / kompilacja kodu / pierwszy rysunek), bez zmian w kodzie, i dać liczby oraz propozycję „najpierw szkielet, potem rysunki”.
[AI-INFO] 2026-12-08: `pelny14std` (`STD=1`, strona bez CDN, `9aed3a4`) — 233 suity / 6953 OK, 0 błędów. Kod aplikacji bez zmian od `pelny13`, więc wersji artefaktu nie powtarzano.
[AI-INFO] 2026-12-08: scalenie PR #49 do `main` (`cb9be5d`; zgoda użytkownika „Publikuj po zielonych testach”) — strona bez CDN. Pages wdrożone za pierwszym razem.
  Na żywo: gotowa w 0,85 s (wcześniej 1,37 s z tego samego serwera), jeden adres (`darekn95.github.io`), plan nie przewija strony.
  Gałąź robocza od nowa od `main`.
[AI-INFO] 2026-12-08: pomiar startu („najpierw zmierz, potem zdecyduję”) — strona z pamięci przeglądarki, zapis przebiegu Chromium, `$SP/rozbicie.mjs`.
  - Szybki procesor: projekt użytkownika (20 szafek) 0,31 s, pusty 0,18 s.
  - Procesor 4× wolniejszy, projekt użytkownika — 1,30 s:
    - HTML 112 ms, wykonanie skryptów 114 ms;
    - React 383 ms, style 118 ms, układ 147 ms, malowanie 192 ms.
  - Procesor 4× wolniejszy, pusty projekt — 0,71 s: React 127, style 33, układ 32, malowanie 63.
  - Wniosek: przy projekcie większość czasu to pierwsze narysowanie zawartości (karty, rysunki), nie wczytanie kodu.
    „Najpierw szkielet, potem rysunki” przyspieszyłoby pojawienie się strony o ok. 0,6 s na wolnym komputerze i ok. 0,13 s na szybkim. Łączny czas się nie zmienia. Decyzja użytkownika.
[CLAUDE-CHANGE] 2026-12-08: start strony „najpierw szkielet” (decyzja użytkownika: „niektórzy będą pracować na wolnym komputerze,
  tablecie, telefonie”), commit `76f2400` + notatki.
  - Zapis z `localStorage` czytany od razu w `useState` projektu (`projectStore.getTeraz`, `startSurowy`).
    Wcześniej najpierw rysował się pusty nowy projekt (na wolnym sprzęcie widoczny), potem wczytany — strona liczyła się dwa razy.
    Artefakt (`window.storage`) jak dotąd.
  - Karty zamówienia i ukryty w makiecie `<main>` dochodzą po pierwszej klatce (`szkielet`, `SZKIELET_ZAPAS_MS` = 400),
    zastępnik `karty-zamowienia-czeka`, `data-szkielet` na głównym bloku. `testy/pw.mjs` czeka na jego zdjęcie.
  - Pomiar (`$SP/szkielet-pomiar.mjs`, rysunek liczony dopiero przy wczytanym projekcie — stary pomiar łapał pusty projekt):
    rysunek 4× wolniej 1,03 → 0,75 s, 6× 1,57 → 1,25 s, makieta 6× 1,73 → 1,08 s; tabele jak dawniej cała strona.
    Wcześniejsza zapowiedź „ok. 0,6 s” była za optymistyczna — większość czasu to liczenie geometrii, nie karty.
  - Nowa suita `szkielet`, opis `opisy/start.md`, wpis dla GPT w WYMIANA (testy bez `pw.mjs` czekają na brak `data-szkielet`).
  - LEKCJA: serwery testowe żyją 2 h (limit zadania w tle) — przed pełnym przebiegiem (~50 min dla obu wersji) sprawdź `ps -o etime`.
[AI-INFO] 2026-12-08: `pelny15` (artefakt) i `pelny15std` (`STD=1`) po zmianie „najpierw szkielet” — po 234 suity / 6973 OK, 0 błędów;
  `losowe` 66 / 0 w obu. Artefakt na claude.ai — wersja 309. Do `main` jeszcze nie (czeka na zgodę użytkownika).
[AI-INFO] 2026-12-08: scalenie PR #50 do `main` (`59b9ab3`; zgoda użytkownika „Publikuj teraz”) — start „najpierw szkielet”.
  Pages wdrożone za pierwszym razem, na żywo = `standalone.html` z `main` (sprawdzone `cmp`), projekt od razu, karty dochodzą, bez błędów JS.
  Gałąź robocza przesunięta na `main` (fast-forward).
  Bilans dnia (ta sama metoda, `$SP/szkielet-pomiar.mjs`, projekt 20 szafek, wejście z pamięci przeglądarki; rysunek / tabele):
  - szybki procesor: rano 0,35 s → po PR #49 0,24 s → teraz 0,13 / 0,19 s;
  - 4× wolniejszy: 1,45 → 0,87 → 0,63 / 0,86 s;
  - 6× wolniejszy: 2,11 → 1,40 → 0,97 / 1,24 s.
  Pierwsze wejście (bez pamięci, 20 Mb/s) — pomiar z PR #49: 1,5 → 1,0 s; na żywo 1,37 → 0,85 s.

[AI-INFO] 2026-12-13: audyt Plan ↔ rysunek główny do oceny Claude’a: `AUDYT_PLAN_2026-12-13.md`. Baza `bc15c508`, gałąź GPT bez wdrożenia.
[CLAUDE-CHANGE] 2026-12-13: przegląd i scalenie `gpt/audyt-plan-2026-12-13` (`b68bcde`, AP-01–34) na gałąź roboczą — `szafki.jsx` bez zmian
  względem GPT; werdykty w `WYMIANA_GPT_CLAUDE.md` (przyjęte wszystkie z kodem; AP-18 / 19 / 29 do zrobienia przez GPT; AP-12, AP-13,
  drzwi przy sąsiedniej ścianie i gniazdko za cokołem — pytania do użytkownika). `pelny.sh` / `jedna.sh`: suity GPT z `OK:` / `OK `
  wchodzą do przebiegu (31 dotąd pomijanych), zła suita = kod wyjścia ≠ 0. `pw.mjs`: `goto` / `reload` 60 s.
  Nowy kontener: `testy/vendorpkg` odtworzony (`@babel/standalone` 8.1.7, react 18.3.1, tailwindcss 3.4.17, esbuild 0.24.2).
  Pomiar AP-17 (`$SP/perf/bench.mjs`, szafki.jsx zbudowany esbuildem z dopisanym `export`): 40 / 100 szafek — 3,6 / 4,2 ms na edycję.
[CLAUDE-CHANGE] 2026-12-13 (wieczór): scalone GPT `a9dd4b0` + `13b66ec` (AP-18 / 19 / 29 / 35, blenda wolnostojącej) — bez zmian kodu.
  Pierwszy pełny przebieg z poprawionym `pelny.sh` (przerwany restartem kontenera) pokazał 15 suit czerwonych już na `main` od 9.12:
  nieaktualne testy po zamierzonych zmianach GPT + porty GPT w 7 suitach (`jedna.sh` ustawia `PLAN_URL`). Poprawione testy, aplikacja bez zmian.
  LEKCJA: nie edytuj `pelny.sh` / `jedna.sh` w trakcie przebiegu — bash / dash czyta skrypt w trakcie wykonania („Syntax error: else unexpected”).
[AI-INFO] 2026-12-13: pełny przebieg po scaleniu AP-01–35 (`011a274`): `pelny17` (artefakt) i `pelny17std` (`STD=1`) — po 287 suit,
  7435 OK, 0 błędów (ok. 25 min każdy). Do `main` jeszcze nie — czeka na zgodę użytkownika.
[CLAUDE-CHANGE] 2026-12-13 (noc): decyzje użytkownika z przeglądu audytu Planu — gniazdko pod szafką (`mpPlanPodstawa`, uwaga o dostępie),
  AP-12 (otwór ↔ punkt, pytanie przenieś / zostaw / usuń, `punktStan`), drzwi przy narożniku (mebel z sąsiedniej ściany w pasie otworu).
  Nowe suity: `plan-gniazdko-cokol`, `plan-otwor-punkt`, `plan-drzwi-sasiednia`. Otwarte (pytania do użytkownika): strefa otwierania
  drzwi / przejścia (brak danych o skrzydle), AP-13 stare kotwice (co powstało pierwsze).
[CLAUDE-CHANGE] 2026-12-13 (noc, cd.): przegląd PR GPT z 9.12 — #61 (podpis słupka przy górnych) i #56 cz. 1 (`e939047`, „Dopasuj”
  jednej szafki, podpis boku) przyjęte na gałąź roboczą; #56 cz. 2 (cokół lokalny) i #60 (półki 3 mm za frontem) to zmiany zasad — czekają
  na decyzję użytkownika; próbne scalenie z poprawkami Claude w `$SP/wt-pr` (Plan: cokół lokalny, #60: pętla wierceń bez półek).
  `mpPlanPodstawa` bierze tylko odcinki cokołu ciągu przed tą szafką (dziś bez widocznej zmiany, pod cokół lokalny).
  `makieta18`: przewinięcie przed przeciąganiem blendy (fałszywe czerwone pod obciążeniem).
[CLAUDE-CHANGE] 2026-12-13 (noc, decyzje): #60 scalone (półki auto 3 mm + poprawka pętli wierceń), #56 cz. 2 przejęte z domyślnym
  „Cały ciąg” (cherry-pick 7ccb4b4 + plan zna `plinth.local`), skrzydło drzwi w planie (`o.skrzydlo`, `mpPlanSkrzydlo`,
  `mpPlanKatSkrzydla`, przejście przed otworem; suita `plan-drzwi-skrzydlo`). [CHECK] Głębokość przejścia = szerokość skrzydła
  (bez danych — szerokość otworu) — przyjęte bez osobnej liczby od użytkownika; zapytany na końcu serii.
[CLAUDE-CHANGE] 2026-12-13 (noc, AP-13): plan ↔ rysunek w obie strony — `mpPlanPoczatek` (start okna: długości z rysunku wg `plan.sync`,
  pytanie „co powstało pierwsze” dla starych zapisów, `plan.pierwszy`), `mpPlanDlugoscNa`, `sync` zapisywany przy „Zapisz plan”.
  [CHECK] Długość z rysunku przesuwa koniec ściany jak ręczna zmiana w planie — w prostokącie sąsiednia ściana się skosi; zapytany.
[CLAUDE-CHANGE] 2026-12-13 (noc, drzwi i prostokąt): odpowiedzi użytkownika — przejście = szerokość skrzydła (CHECK wyżej zamknięty),
  drzwi standardowe „60”–„100” (`MP_PLAN_DRZWI`: skrzydło nominał + 44, otwór w murze nominał + 100–120 × 2060–2080; `o.skrzydlo.rozmiar`),
  opaska domyślnie 60 mm (`MP_PLAN_OPASKA`, `o.opaska`, kontrola w `mpPlanKontrole`: z boku „odsuń”, szafka z dołem nad otworem
  „podnieś”), skrzydło na środku otworu (oś zawiasów o `luz`). Prostokąt (CHECK AP-13 zamknięty): pytanie „czy ściana naprzeciwko
  ma ten sam wymiar” (`mpPlanProstokat`, `mpPlanNaprzeciw`, `mpPlanDlugoscNa(…, rownolegle)`, kolejka `pytDl` w `MpPlanEditor`,
  zapis zablokowany do odpowiedzi). Suita `plan-drzwi-opaska`; `plan-polaczenie-rysunek`, `plan-pomieszczenia` (obrys L — bez pytania),
  `plan-rysowanie-etapami` („Nie”) poprawione. [AI-TODO] GPT ma podać dane drzwi (WYMIANA 2026-12-13 cd. 2) — po odpowiedzi
  sprawdzić źródła i poprawić `MP_PLAN_DRZWI` / opis.
[CLAUDE-CHANGE] 2026-12-13 (noc, rejestr decyzji): nowy `DECYZJE.md` — wspólny rejestr decyzji użytkownika dla Claude'a i GPT (zasady
  wpisu na górze, najnowsze na górze rejestru, spis starszych decyzji ze wskazaniem `BLEDY.md` / `ZALOZENIA` / `DECYZJE_UZYTKOWNIKA_PLAN_GPT.md`).
  Reguła w `AGENTS.md`; bloki „Rozstrzygnięte 2026-12-13 / 12-07” przeniesione z `BLEDY.md` (zostało wskazanie). Informacja dla GPT
  w WYMIANA (cd. 3). [AI-INFO] Każda odpowiedź użytkownika na pytanie = wpis w `DECYZJE.md` w tej samej zmianie.
[CLAUDE-CHANGE] 2026-12-14: przegląd `gpt/drzwi-wymiary-2026-12-14` (typy drzwi przylgowe / bezprzylgowe, szerokości startowe, opaski
  do wyłączenia, `obrysW`) — przyjęte z poprawkami testów (`plan-pomieszczenia` po zmianie formularza, cofnięte osłabienie
  `plan-drzwi-skrzydlo` / `-sasiednia`, nagłówek `plan-drzwi-opaska`), tabele w `opisy/plan.md`, standalone przebudowany. Nowy
  `KONTROLA.md` (lista kontrolna dla Claude'a i GPT, tabela powtarzających się błędów), reguła w `AGENTS.md`. Otwór „80” 880 / 895 vs 900–920
  ze sklepów / Erkado — użytkownik: tabela zostaje; próg 40 mm potwierdzony (DECYZJE.md 2026-12-14).
[CLAUDE-CHANGE] 2026-12-16: **paczka 48** (`gpt/audyt-plan-drzwi-2026-12-14`, kod i testy z `e4e8c8a`) przeniesiona na gałąź
  `claude/paczka-48-2026-12-16` od `main` `9724cc8` (cherry-pick, konflikty: pętla kolizji Planu w `mpPlanKontrole` — zostaje warunek
  narożnika L z `main`, `a.index === b.index`; BLEDY / ZALOZENIA — oba wpisy). Poprawione wg `DECYZJE.md`: MK65-08 (`makSzufladyWSwietle`
  zwraca `{pytanie:'malo'|'duzo'}`, pytania z przyciskami `pytanieSwiatla` w Makiecie, `mak-pyt-swiatlo*`), WI65-04 (wkręty pary
  przegród: punkty w tym samym miejscu łączone w jeden, `wkretyNaPare`, zamówienie „1×4 + 1×2”), WI65-03 (opis: błąd). Etykieta
  „upuść: …” leży nad rysunkiem (`absolute`) — dłuższy napis GPT zawijał pasek w trakcie przeciągania. Raporty GPT — `audyt/paczka-48/`,
  bez `PROPOZYCJE_ULEPSZEN_GPT.md` i patcha. Nagłówki 46 suit GPT uzupełnione blokiem Claude'a (tekst GPT bez zmian).
  DR65-02 / 04 / 13 / 22 (reguły Planu GPT) — Darek 2026-12-16: zostają wszystkie. WI65-04: osie bliżej niż 20 mm (`PARA_BLISKO`) — jeden
  wkręt w środku (Darek 2026-12-16).
[CLAUDE-CHANGE] 2026-12-17: **ulepszenia z propozycji GPT** (Darek 2026-12-16: 18, 3, 19, 14, 1, 8 — tak; 17 — nie) na gałęzi
  `claude/ulepszenia-2026-12-16` (od paczki 48, NIE scalone): 3 — z uwagi do szafki (`7a03d0d`), 14 — notatki na rysunku i na ścianie
  (`426e69d`), 19 — stały numer szafki / formatki, naklejki A4, numer na rysunku PDF w wolnym miejscu (`rozmiescNumeryFormatek`, `b9cf30c`),
  18 — zamówienia i „Co się zmieniło” (`project.zamowienia`, `roznicaZamowien`, `60c071b`), 1 + 8 — pomiar na budowie i blokada ścian
  w Planie (`plan.pomiar` / `przekatne` / `blokady`, `zmienPlan` w `MpPlanEditor` — każda wpisana zmiana planu przechodzi przez pytanie
  o zablokowaną ścianę; `UwagaPomiaru` w Zamówieniach i Korner). [AI-INFO] Nowa zmiana planu w edytorze: przez `zmienPlan(nowy, po)`,
  nie `setP` — inaczej ominie blokadę. Opisy: `opisy/plan.md` §9, `opisy/zamowienie.md`, `opisy/formatki.md`; odpowiedzi Darka 2026-12-17 — `DECYZJE.md` (18 „Przytnij
  starą” — `podpowiedz` → `{tryb, rada}`, Korner zmian tylko `tryb === "nowa"`; Korner bez numerów i notatek; pomiar tylko informuje;
  blokada sama po „zmierzony”).
[CLAUDE-CHANGE] 2026-12-20: **3 błędy audytu „Kuchni test 1”** (Darek: „najpierw te błędy kuchni, bo bez sensu testy, jak będzie
  wymagało naprawy”) na `claude/ulepszenia-2026-12-16`: przód blatu nad szafką z ciągu (`przedBlatuSzafki`, `cab.blatPrzed` w kopii
  z `cabDoGeo`) w `wycieciaWSzafce`, `worktopMsgs`, `uwagiSzufladZBlatem` zamiast nawisu 10 mm; `assemblyParts` bez `ref` (układ
  projektu) liczy bez blatu (`cabDoGeo(…, false, true)`) — inaczej `runTop` → `projectLayout` → `cabDoGeo` → `runTop`.
  [AI-INFO] Geometrię szafki z projektu bierz przez `cabDoGeo` (albo `geoZProjektu`), nie `computeGeo(it.cab)` — inaczej otwór we
  wzmocnieniu wyjdzie z nawisem 10 mm. `audytprojektu` pomija sprzęt AGD po znaczniku bryły. Suita `audyt-wyciecie-wzmocnienie-nawis`.

[CLAUDE-CHANGE] 2026-12-20: **płyta nad przednim wzmocnieniem — ostrzeżenie, „Usuń” pierwsze** (Darek: „w miejscu gdzie jest
  wstawiana płyta indukcyjna po prostu trzeba nie dawać wzmocnienia z przodu …”; „Żółte, Usuń pierwsze”; `DECYZJE.md` 2026-12-20).
  `worktopMsgs`: `podPlyta` (płyta + przednie wzmocnienie) → `warn` z polem `koliz: true` i radą „usuń je”, akcje `usun|stoj|…`;
  makieta: `zle` (pomarańczowa kaseta) także dla `koliz`. Uwagi szafki „z wycięciem … pasek za wąski” pod płytą — rada i `wzmblatusun`
  przed `wzmstoj`. Zlew / tylne — bez zmian (błąd). [AI-INFO] Testy przycisków przy ostrzeżeniach — `exact: true`: „✓ Oznacz jako
  przeczytane” ma `aria-label` z całym tekstem uwagi (wpadka w `makieta-usun-wzmocnienie-agd`).

[CLAUDE-CHANGE] 2026-12-20 (po #67): **płyta — ostrzeżenie przy każdym przednim wzmocnieniu pod nią** (Darek: „Tak, zawsze pod
  płytą”; `DECYZJE.md`). `worktopMsgs`: po kontroli nachodzenia blok dla `q.typ === "plyta"` — górne przednie wzmocnienie
  (`czyPrzednieWzmocnienie`, nie `pos: "bottom"`, przy wierzchu korpusu) w szerokości wycięcia → `warn` z `|wzmblat:…:usun`; pomija
  `zgloszone` (uwaga o nachodzeniu) i wzmocnienia z `|wzmblatusun:…|` w `gPod.msgs`. Na gałęzi, nie w `main`.

[CLAUDE-CHANGE] 2026-12-20: **płyta nad przednim wzmocnieniem — trzy wyjścia** (Darek: „wszystkie trzy”; `DECYZJE.md`) na
  `claude/project-thread-5vmdrh` (od `claude/ulepszenia-2026-12-16`, nie w `main`). `przedniePodPlyta(cab, mat, k)` — te same
  wzmocnienia co blok „zawsze pod płytą” w `worktopMsgs`; `usunPrzedniePodPlyta` wołane przy „+ płyta grzewcza”, makiecie „Dodaj”
  (`zmienCel`) i `przeniesBlat`; usunięte w `col.wzmPodPlyta` → uwaga szafki z `|wzmprzywroc:li:j` (`NoteLine`, `editLevels`).
  „pasek za wąski” pod płytą: `|plytatyl:k:odPrzodu:ile` (`runFix`, `setCab`); `otworyWzm` niesie teraz `k` i `odPrzodu`.
  Suity: `sprzety`, `funkcje`, nowa `audyt-plyta-makieta-wzmocnienie`.
