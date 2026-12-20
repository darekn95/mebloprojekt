# Ciągi, narożniki, górne szafki

**Ciąg** to szafki ustawione obok siebie pod jedną ścianą, ze wspólną wysokością,
głębokością, cokołem i blatem. Ciągi należą do pomieszczenia. Na jednej ścianie
może być ciąg dolny i górny. Dwa ciągi pod kątem prostym tworzą **narożnik**.

## Co program liczy sam

- **Stoi czy wisi**: ciąg dolny z poziomem montażu 0 stoi na podłodze — także szafki bez nóżek i cokołu (np. RTV): bez zawieszek, haków, listwy i uwag o wieszaniu (`ciagStoi`, `cabDoGeo` → `cab.naPodlodze`; użytkownik 2026-10-24). Ciąg wiszący (także dolny, np. szafki RTV na ścianie) — poziom montażu > 0.
- **Głębokość blatu wpisana ręcznie** (karta ciągu w makiecie: „Głębokość blatu (od ściany)”, `run.blatGl`; 2026-11-12):
  zastępuje głębokość z szafek (lico drzwi + 10 mm, arkusz 600); arkusz — najmniejszy, z którego się ją wytnie. Za płytki
  (fronty wystają przed blat) — ostrzeżenie z przyciskami „Blat N mm” i „Głębokość blatu automatycznie” (`blatgl`).
- **Blat przed frontami — nawis** (użytkownik 2026-11-12): dobrze 10 mm (`WORKTOP_OVERHANG`), co najmniej 1 mm
  (`WORKTOP_MIN_OVERHANG`; mniej — **błąd**: blat nie zasłania frontów od góry), do 20 mm w normie (`WORKTOP_MAX_OVERHANG`, wcześniej 30),
  ponad 20 mm — **ostrzeżenie**: „przytnij blat od ściany albo wysuń szafki ciągu do przodu”. Z szafek: cały arkusz 600, dopóki
  wystaje najwyżej 20 mm, dalej domyślnie docięty na 10 mm (ostrzeżenie z „Zamów cały arkusz” / „Zamów blat docięty” i
  zaleceniem „Zalecane: odsuń szafki ciągu od ściany o N mm — blat zostanie w całej szerokości arkusza (bez docinania)” — przycisk
  „Odsuń szafki „<ciąg>” od ściany o N mm”, akcja `odsun:N:<ciąg>:<nazwa>`, odsunięcie ciągu od ściany o N, przy podłodze i pod
  blatem; użytkownik 2026-11-13: „jeśli blat może być dłuższy, nie skracany, zalecamy odsunięcie szafki od ściany”). Blat docięty
  z innego powodu (na życzenie) — przy docince do 100 mm to samo zalecenie jako ostrzeżenie;
  od 1 do 9 mm — informacja z „Zmniejsz głębokość szafek”. Nawis wpisany w karcie Ciąg („Blat przed frontami — teraz N mm”,
  pole `ciag-nawis`, `run.blatNawis`) — głębokość blatu = lico drzwi + nawis, także po zmianie szafek; przyciski w uwagach
  „Blat 10 mm przed frontami” (`blatnawis`). Wpisanie głębokości blatu czyści nawis i odwrotnie. Na rzucie z góry
  (szczegółowa, „Wymiary → z góry”) wymiar „nawis N” (`mak-wym-nawis`), z boku „blat N (M przed frontem)”.
- **Różne głębokości blatów w narożniku** (np. 600 i 583) — **informacja** (od 2026-11-13; wcześniej ostrzeżenie „styk ze skokiem”):
  przy łączeniu na wprost przody blatów schodzą się normalnie, różnica zostaje z tyłu, przy ścianie — zbiera ją docięcie i dopasowanie
  blatu na miejscu (użytkownik, zdjęcia blatu 60 / 58 cm: „uskok jest od tyłu, nie od przodu blatu”). Gdy blaty mają mieć równą głębokość:
  „Odsuń szafki „<płytszy ciąg>” od ściany o N mm” (gdy jego blat jest docięty) albo zmniejszenie głębokości głębszego.
- **Słupek głębszy w licu ciągu** (bez wysunięcia, np. 580 w ciągu 560): reszta szafek stoi o różnicę od ściany (za nimi pusto),
  a blat sięga do ściany — może wyjść ponad arkusz 600. Uwaga „Blat wychodzi … za dużo na arkusz” i „różne szerokości w rogu” mówią
  wtedy o przyczynie i mają przycisk „To słupek — tył przy ścianie, front wysunięty o N mm” (`glebszeWLicu`, akcja `slupekgl`) zamiast
  „Zmniejsz głębokość szafek”; na rzucie z góry osobny wymiar „N pusto” (`mak-wym-pusto`, 2026-11-12: „brakuje 13 mm, a na rysunku nic nie widać”).
- **Słupek równo z blatem**: drzwi słupka wysuniętego (tył przy ścianie) nie mogą wyjść przed blat — „Za głęboki słupek:
  drzwi wystają N mm przed blat” z przyciskami „Głębokość szafki …” (płytszy, tył zostaje przy ścianie) i „Blat … mm”.
  Zmiana głębokości wysuniętej szafki zmienia jej wysunięcie o tyle samo — tył zostaje przy ścianie
  (`wysuniecieZaGlebokoscia` w `setProject`; 2026-11-12: „czemu po zmianie głębokości słupek sam się odsunął od ściany?”).
- **Wysokość blatu roboczego** (`worktopLevel`): wysokość, na której stoją szafki o największej łącznej szerokości;
  słupek (oznaczony albo wyższy niż 1500 mm) się nie liczy, chyba że w ciągu są same słupki — ciąg „dolna 450 +
  słupek 600” miał blat na słupku (2100 mm; poprawione 2026-11-12). Remis — niższa wysokość.
- **Szafka wysunięta z lica w ciągu z cokołem** (np. słupek 600 w ciągu 560 wysunięty o 40): cokół ciągu idzie prosto po
  licu reszty szafek, a przedni rząd nóżek tej szafki cofa się o jej wysunięcie (`cabDoGeo` → `cab.nozkiCofnij`), żeby
  nóżki nie stały w płycie cokołu (2026-11-12).
- **Ustawienie**: szafki stoją jedna za drugą od położenia na ścianie, z luzem między korpusami. Wysunięcie z lica i odsunięcie od ściany można ustawić całemu ciągowi albo jednej szafce.
- **Nowa szafka** („+ szafka”):
  - w pustym ciągu ma 550 mm głębokości (standard dolnych kuchennych od 2026-11-14, wcześniej 560);
  - nowy ciąg kuchenny (z blatem) stoi od razu 17 mm od ściany (`KUCHNIA_OD_SCIANY`, decyzja 2026-11-14): 3 + 550 + 2 + 18 + 17 = 590 — blat 600 cały, 10 mm przed frontami; ciąg górny i szafa — przy ścianie;
  - obok innych bierze wymiary sąsiedniej;
  - pod blatem dostaje parę wzmocnień zamiast wieńca;
  - szuflady dostaje w systemie z kontekstu (szafka → ciąg → pomieszczenie).
- **Wspólny wieniec** (opcja ciągu, zamiast blatu roboczego; użytkownik 2026-10-24, szafki RTV): jedna płyta korpusu na bokach szafek w najczęstszej wysokości ciągu (`wysokoscWienca`; wyższy słupek i szafka w L zostają przy swoim wieńcu), równo z frontami (nakładane: 2 mm luzu + grubość frontu), przykręcana od spodu na trójkątach. W szafce to „Blat z płyty” oznaczony `top.zCiagu` (`wieniecZCiagu`), wyłączenie wraca do wieńca. W zamówieniu „Wieniec ciągu” (pozycja „Wieniec — ciąg”), dzielony na stykach do długości arkusza swojej płyty (zwykła 2800; własna — jej arkusz, N211), przerywany słupkiem.
- **Wspólne dno** (opcja ciągu): szafki stoją bokami na jednej płycie — dno każdej pod bokami (`dnoZCiagu`, poprzednie złącza wracają po wyłączeniu); w zamówieniu „Dno ciągu” (pozycja „Dno — ciąg”), dzielone na stykach. Jak wieniec — tylko pod szafkami w wysokości ciągu: wyższy słupek i szafka w L mają swoje dno, słupek w środku dzieli dno na odcinki (użytkownik 2026-10-24). Różna głębokość / płyta dna — dna zostają przy szafkach (informacja w karcie ciągu, `runBottom`, `idxs` — szafki na wspólnym dnie).
- **„⊞ Scal szafki w jedną…”** (przycisk w karcie ciągu, „Cały ciąg”, albo znaczek ⊞ przy szafce na pasku — obok ⧉ duplikowania, z dymkiem „Scal z szafką obok w jedną”; użytkownik 2026-10-24): wybór szafek ciągu stojących obok siebie i boków na stykach. Znaczek zaznacza tę szafkę i sąsiada z prawej, rozwija kartę ciągu i przewija do okienka.
  - **Pojedyncze** — jedna szafka (nazwa „S2 + S3 + S4”, szerokość = suma korpusów i luzów) z przegrodami, wspólnym wieńcem i dnem; kolumny i ich wnętrza (półki, drzwi, szuflady, zawiasy) bez zmian; wymiar zewnętrzny zostaje (3 × 600 → 1800), a to, co zwolnił drugi bok i luz między korpusami, dzieli się równo na kolumny, w proporcji do ich szerokości (salon: 564 → 576 / 576 / 576); ostatnia kolumna auto (`scalSzafki`, użytkownik 2026-10-24).
  - **Dno i góra** (użytkownik 2026-11-08, „zawsze do wyboru”): dno wspólne / osobne, góra — wspólny wieniec / osobne wieńce / blat z płyty (na bokach) / blat roboczy (bez wieńca, para wzmocnień pod blat ciągu); domyślnie jak pierwsza szafka. Osobne dno albo wieńce same przełączają na dwie przegrody — przy jednej łączników z obu stron nie da się skręcić po kolei (`scalSzafki(…, opcje)`, `data-el="scal-dno"` / `"scal-gora"`). Przy osobnych dnach — nóżki: „osobne po 4” (każda część jak szafka, od 900 mm para pośrodku) albo „wspólne na łączeniu” (skrajne + para pod stykiem przegród; „zależy jak duże szafki”), zmiana też w karcie nóżek (`legs.uStyku`, `data-el="scal-nozki"` / `"nozki-styk"`). „Blat roboczy” w ciągu bez blatu włącza blat roboczy ciągu.
  - **Dodatkowe formatki** wszystkich scalanych szafek przechodzą do scalonej (każda z nowym identyfikatorem, ze słojami i oklejaniem
    ustawionymi przy niej; płyty — jak cała scalona szafka); okienko o tym mówi (audyt GPT N213 — zostawały tylko z pierwszej).
  - Okienko scalania pamięta skład ciągu (`podpisScalania`): gdy w tym czasie ciąg się zmieni (dodana / usunięta / przemianowana
    szafka), okienko się zamyka z komunikatem „zmienił się skład ciągu … wybierz szafki jeszcze raz” (audyt GPT N238).
  - Warunki (`scalenieBlad`, „Nie da się scalić: …”): obok siebie w jednym ciągu, ta sama wysokość, głębokość i podział na poziomy, bez szafki w L, wycięć i przeszkód.
  - **Różne płyty** (audyt GPT N88, 2026-10-28): szafka ma jeden zestaw płyt, więc przy różnych płytach zaznaczonych szafek (korpus, fronty, półki, plecy — te, które szafka naprawdę zamawia, z dekorem i grubością) kreator pokazuje różnice i wybór „płyty jak w [szafka]” (domyślnie pierwsza od lewej); scalona szafka bierze płyty, grubość i ustawienia „z tej samej płyty co korpus” z wybranej (`roznePlyty`, `scalSzafki(…, wzor)`). Wcześniej po cichu płyty pierwszej.
  - **Dwie przegrody** (użytkownik 2026-10-29, zamiast dawnych „podwójnych” boków, które zostawiały osobne szafki) — jedna szafka, wspólny wieniec i dno; na każdym styku dwie przegrody obok siebie, jak boki osobnych szafek (`col.przegrodaPodw` na ostatniej kolumnie każdej szafki poza ostatnią), więc wnętrza kolumn zostają jak były (2 × 600 → 564 / 564), a na kolumny idzie tylko luz między korpusami. Fronty zakrywają każdy swoją przegrodę, jak w osobnych szafkach (zawias nakładany, nie półnakładany). Przegrody skręcone 4 wkrętami — zasady w `opisy/korpus.md`. Przegrody „przelotowej” (od dołu do góry, wieniec i dno w kawałkach) nie ma — w praktyce to to samo co jedna przegroda (użytkownik 2026-10-29).
- **Nowa szafka** i szafka przeniesiona do ciągu dostają wspólny wieniec / dno ciągu (`wedlugCiagu`); wyjęta z ciągu — je oddaje.
- **Cokół ciągu**: jedna płaszczyzna przez cały ciąg, podzielona na formatki; w rogu cokoły na zakładkę (`opisy/cokol.md`).
- **Blat ciągu** (`opisy/korpus.md`): kawałki o długości arkusza z miejscem na słupki.
  - Ciąg bez blatu roboczego, a szafki z własnym blatem („Blat” zamiast wieńca): blaty z tej samej płyty łączą się w zamówieniu w jedną płytę ciągu — z płyty szafki, która blat ma (nie pierwszej w ciągu); w 3D każda szafka rysuje swój. Blaty z różnych płyt zostają przy swoich szafkach — informacja w Uwagach (audyt GPT N78, N79).
  - Głębokość: od ściany do lica frontów plus wysunięcie przed drzwi (domyślnie 10 mm).
  - Odsunięcie od ściany inne na dole i na wysokości blatu: blat zaczyna się przy ścianie na wysokości blatu — gdy tam jest dalej (dół 0, blat 100), blat sięga 100 mm za linię ściany przy podłodze, a wysięg z przodu zostaje zwykły (rysunki i 3D, audyt GPT N69).
  - Z arkusza 600 albo 1200 — szersze zamawia się docięte.
- **Narożnik** — kto wjeżdża w róg (`owner`) i z jakim luzem w rogu.
  - **Ślepy róg**: szafka ciągu wjeżdżającego ma zasłoniętą część frontu (głębokość sąsiada + jego front + 30 mm zapasu). Na zasłoniętą część robi się fix, na resztę jedne drzwi z zawiasem od zewnątrz, czyli uchwyt przy fixie.
  - **Szafka w L**: korpus z ramieniem wzdłuż drugiej ściany.
    - Drzwi w narożniku: na wspornikach, łamane (zawias 165° + łamany 90°), skręcone albo fix.
    - Kątownik w tylnym narożniku: ramiona 150 mm, z płyty półek (jej grubość w zamówieniu, rysunkach, 3D, stykach i wzmocnieniach — audyt GPT N70); półki kończą się przed nim.
  - **Wstawka w rogu** między ciągami (bez szafki w L):
    - płaska 18 mm w głąb albo szeroka 60 mm licem do przodu;
    - szeroka na trójkątach, na konfirmatach (w linii korpusu) albo na listwie;
    - konfirmaty co ok. 300 mm, min. 2.
  - **Blat w rogu**: jeden przechodzi, drugi dojeżdża do jego przedniej krawędzi (styk ze złączem) albo oba na łyżwę (cięte pod 45°).
- **Górny ciąg**: wysokość montażu = blat + prześwit nad blatem (domyślnie 500 mm).
- **Blenda przy ścianie** (2026-11-15): pozycja ciągu bez korpusu (`sprzetCiagu.typ = "blenda"`) na początku albo końcu ciągu (dolnego
  i górnego) — zakładka „Ciąg”: „z lewej / z prawej”. Płyta w licu drzwi (luzy jak drzwi), szerokość „sama do ściany” — wolne miejsce
  na ścianie (`runWallW`) minus reszta ciągu, narożnik i odsunięcie górnego; dwie automatyczne po równo; wpisana / przeciągnięta —
  stała (`auto: false`). Wysokość i „słupek” jak szafka obok (`blendyScianyZaCiagiem` w `naprawProjekt`). Cokół i blat idą dalej.
  Pas w głąb (`pas` mm, domyślnie bez; po włączeniu 100) wzdłuż boku szafki obok, z płyty korpusu — przykręcany od środka szafki
  wkrętami 4 × 30 co ok. 200 mm, z blendą na trójkątach (składane przed montażem). Bez pasa — trójkąty do boku szafki obok:
  przykręcić, zanim szafka dosunie się do ściany (potem nie ma dostępu). Węższa niż 60 mm — zamawiana 60 i docinana. Krawędź przy
  ścianie docina się na miejscu.
  - Wieszanie na listwie montażowej z zawieszkami albo na haczykach.
  - **Szafka wisząca z dala od ściany** (wysunięta z lica albo płytsza od reszty ciągu, więc stoi równo frontami; odstęp = lico ciągu + wysunięcie − głębokość, `odstepOdSciany`) — błąd „zawieszki nie sięgną listwy / haków, szafka zawisłaby w powietrzu” z „Do ściany (wysunięcie N mm)” (wysunięcie, przy którym tył dotyka ściany; bez tego przycisku, gdy przesunęłoby lico całego ciągu) i „Listwa / Haki na dystansie N mm” (`cab.dystans`: dystans równy grubości płyty albo dwóm — formatka „Listwa dystansowa” 60 mm × długość szafki z płyty korpusu, bez okleiny, 1 lub 2 warstwy, w rozkroju z kawałków ze zrzutów; inny — „Kantówka dystansowa” w zamówieniu, przekrój co 5 mm; obie rysowane za plecami pod wieńcem — na rysunku z boku szafki i ciągu (kantówka w kolorze drewna) i w 3D (`geo.dystansZa`, użytkownik 2026-11-04); na hakach — „Klocek dystansowy pod hak”; uwaga mówi, co i gdzie jest, a gdy listwa / kantówka nie równa się odstępowi — ile zostaje do ściany albo o ile jest grubsza (wyrównuje to regulacja wysunięcia zawieszek; szyna też trochę odstaje od ściany — użytkownik 2026-11-03); listwa ciągu dzieli się na odcinki przy innej płaszczyźnie; decyzja użytkownika 2026-10-31). Dystans przy szafce dosuniętej do ściany — ostrzeżenie z „Usuń dystans” (użytkownik 2026-10-30, audyt GPT N148).
  - Listwa jedna przez ciąg, na wymiar (nie tniemy jej pod szafki), od pierwszej do ostatniej szafki z zawieszkami; zakup w odcinkach 1 / 2 m — `opisy/zamowienie.md`. Szafka bez zawieszek w ciągu na listwie — ostrzeżenie „może to być pomyłka” (w środku listwa przechodzi za nią, na końcu kończy się przed nią). Szafka z plecami cofniętymi ma listwę w sobie — listwa ciągu kończy się przy niej.
  - Górna szafka w L (szablon) robi się na wzór dolnej, gdy przy rogu stoi szafka w L.
  - Szafki w L w ciągu nie kopiuje się obok: róg ma miejsce na jedno ramię, a kopia wstawiana obok przejmowała róg — oryginał tracił
    ramię i zmieniał front (714 × 425 → 714 × 1046; audyt GPT N216, 2026-12-05). Zamiast tego **kopia do wolnego rogu** (decyzja
    użytkownika 2026-12-05: „między następnymi ścianami”): ⧉ na pasku albo „Kopiuj do wolnego rogu…” w makiecie otwiera okienko
    z narożnikami dolnych ciągów tego pomieszczenia, w których nie stoi szafka w L (`wolneRogiL`); kopia staje na końcu ciągu
    wjeżdżającego w ten róg, z tym samym ramieniem, drugi ciąg odsuwa się o nie (`kopiaLDoRogu`), oryginał bez zmian. Bez wolnego
    rogu ⧉ wyłączony z wyjaśnieniem. Górne ciągi biorą narożnik od dolnych — do nich kopii nie ma. Szafka w L wolnostojąca (bez
    ciągu) kopiuje się jak każda.
- **Kontrola otwierania w całej zabudowie**: skrzydła, klapy i szuflady sprawdzane względem sąsiadów, ramion, blatu i sufitu (`opisy/drzwi.md`, `opisy/klapy.md`, `opisy/szuflady.md`).

## Co ustawiasz ręcznie

- **Karta „Ciąg meblowy”, cały ciąg**:
  - **Ściana**: nazwa, długość, położenie, odsunięcie od ściany (dół / blat).
  - **Wymiary i montaż**: wysokość i głębokość szafek, luz między korpusami, poziom montażu, prześwit nad blatem, wysokość pomieszczenia.
  - **Narożnik**: z którym ciągiem, kto wjeżdża, luz w rogu, wstawka.
  - **Cokół, blat (roboczy albo wspólny wieniec z płyty), wspólne dno, wieszanie**.
- **Karta „Ciąg meblowy”, ta szafka**: przynależność do ciągu, wysunięcie z lica, odsunięcie od ściany.
- **Kreator rogu** („+ ciąg” przy istniejącym ciągu):
  - do którego ciągu, za nim czy przed nim, kto w róg;
  - szafka w rogu: ślepa z fixem, w L albo bez;
  - szerokość, ramię, wstawka, blat.
- **Rodzaj zabudowy** (`run.zabudowa`, użytkownik 2026-11-09 — „na ciąg”): kuchnia (domyślnie, także stare projekty) /
  szafa w zabudowie / wolnostojąca. Ustawia się w nagłówku ciągu w makiecie; kuchnia włącza blat roboczy ciągu
  (stojącego), szafa i wolnostojąca go wyłączają. Ciąg górny bierze rodzaj od dolnego. Na liczenie wpływa tylko przez
  blat; reszta to makieta (paleta, AGD, ściana, szerokości do kliknięcia).
- **Pasek ciągów**: „+ nowy ciąg”, „+ szafka”, „+ ciąg górny”, nazwa ściany (kliknięcie), „× usuń ciąg”, przenoszenie do innego pomieszczenia.
  - „Należy do ciągu” (karta Ciąg meblowy): dolny i górny ciąg tej samej ściany mają dopisek „— ciąg dolny / — ciąg górny” (N266).
  - **Ciąg górny nosi nazwę swojej ściany** (decyzja użytkownika 2026-12-07, audyt GPT N329): jedna nazwa na pasku, w liście i w karcie
    („Ściana 1 — ciąg górny”). Pole przy górnym nazywa się „Nazwa ściany” i zmienia oba piętra; zmiana nazwy dolnego (pasek, karta, makieta)
    zmienia też górny. Własna nazwa górnego ze starszego zapisu ustępuje przy wczytaniu nazwie ściany (`loadProject`, `setRun`, `zmienNazweSciany`).
    Górny samodzielny (bez ściany) ma swoją nazwę.
  - „× usuń ciąg” nie kasuje szafek — wracają między wolnostojące, bez wspólnego dna i wieńca ciągu (każda dostaje swoje; audyt GPT N239).
  - Własne cięcie blatu wpisuje się w mm od lewego końca tego blatu (też drugiego blatu w L); poza blatem — komunikat pod polem (N256).
    Opis podziału mówi, czy cięcie jest na styku korpusów, czy własne, i jak łączone: blat roboczy złączem bez okleiny na łączeniu,
    płyta (wieniec, cokół) oklejona też na łączeniu (`opisCiec`, N257).
  - Nazwa szafki na pasku to szkic: zapisuje się (jedną zmianą w historii) po Enter albo wyjściu z pola, Esc przywraca poprzednią (N240).

## Kontrole i przyciski

- **Szafka inna niż ciąg**:
  - inna wysokość (fronty nie w linii) — ostrzeżenie z „Wyrównaj tę szafkę do ciągu” / „Ustaw cały ciąg”, a przy wyższej także „To słupek — wyjątek w ciągu” (`cab.slupek`): zostaje informacja, wspólna wysokość ciągu słupka nie zmienia, „To jednak zwykła szafka” cofa (użytkownik 2026-10-24);
  - niższa szafka, gdy ciąg ma wysokość od wyższej (salon: ciąg 1600 od pierwszej szafki, reszta 900) — też „Ustaw cały ciąg na 900 mm, wyższe jako słupki” (`ciagslupki:`);
  - inna głębokość — ostrzeżenie: lico zostaje w linii, cofa się tył, blat liczony na najgłębszą;
  - inny cokół (cokół idzie jedną płaszczyzną) — ostrzeżenie; bez ostrzeżenia przy cokole lokalnym szafki (`plinth.local`, „Tylko ta szafka”, `opisy/cokol.md`);
  - inny sposób wieszania (bez zawieszek przy innych na listwie, listwa / haczyki) — ostrzeżenie z przyciskami.
- **Ustawienie w ciągu**:
  - szafka wyżej / niżej od reszty — informacja;
  - odstaje od ciągu, więc blat jej nie obejmie — ostrzeżenie;
  - inna odległość od ściany niż reszta — informacja.
- **Ciąg za długi na ścianę** — błąd.
- **Cokół / blat dłuższy niż formatka / arkusz**:
  - dzieli się sam na styku korpusów — ostrzeżenie „pójdzie z N części po … mm, ciętych na styku korpusów (… mm od lewej) i oklejonych także na łączeniu”;
  - odcinek nadal za długi — błąd z przyciskiem „dołóż podział”;
  - nie ma styku, na którym dałoby się podzielić — błąd („zwęź szafkę albo potnij poza stykiem”).
- **Blat**:
  - za głęboki na arkusz albo za mało / za dużo wysunięcia przed drzwi — ostrzeżenia;
  - różna głębokość blatów sąsiednich ścian w rogu — ostrzeżenie;
  - różna wysokość blatów w rogu i w pomieszczeniu — ostrzeżenie z „Wyrównaj cokołem i nóżkami” / „Wyrównaj wysokością szafek”;
  - szafka pod blatem z wieńcem albo bez wzmocnień — ostrzeżenie z „Dołóż parę wzmocnień”.
- **Ślepy róg**:
  - szafka cała za ciągiem (nie da się otworzyć) — błąd;
  - zasłonięta część bez fixu — ostrzeżenie z „Ustaw szafkę w rogu: fix N mm + drzwi (+ wstawka)”;
  - fix inny niż zasłonięta część — „Popraw fix na N mm”;
  - po ustawieniu — informacja.
- **Szafka w L**:
  - brak frontu albo za mało frontu od strony ciągu — błąd / ostrzeżenie;
  - ramię krótsze niż 200 mm — ostrzeżenie;
  - drzwi ramienia szersze niż ok. 600 mm — ostrzeżenie;
  - front węższy niż 250 mm — ostrzeżenie;
  - półka bez pary od strony ramienia (skończyłaby się w powietrzu) — błąd;
  - kilka frontów jeden nad drugim w kolumnie przy ramieniu (dwa poziomy, podział kolumny) — ramię ma tyle samo frontów, w tych samych wysokościach („Front ramienia — dolny / górny”, każdy z zawiasami i uchwytem; maskownica na całą wysokość) — informacja (decyzja użytkownika 2026-10-28, N132);
  - szuflady w kolumnie przy ramieniu — błąd: od strony ramienia nie ma boku pod prowadnicę (N139);
  - własna szerokość wzmocnienia ramienia większa niż wysokość wnętrza (stojące) albo głębokość ramienia (leżące) — błąd z największą wartością (N125);
  - kołki półek nie mieszczą się na półce ramienia (płytkie ramię przy płytkim sąsiednim ciągu) — błąd z „Ustaw 50 / 50 mm” dla szafki w L (N136);
  - za duży luz przy boku — błąd;
  - opisy kątownika i zasięgu od rogu — informacje.
  - Liczby przykładu (szablon „Narożnik L”, korpus 900 × 720 × 550, ramię 650, kątownik 60): ramię z frontem zajmuje 553 + 18 = 571 mm
    lica korpusu („przejście do ramienia”), zostaje 329 mm, z tego kątownik z luzem 44 mm — **front korpusu 285 × 714** (2 zawiasy);
    **front ramienia 568 × 714** (650 − 18 drzwi − 2 luz − 60 maskownica − 2 luz; 2 zawiasy). Geometria szafki w L zawsze z kontekstem rogu
    (`armCtxOf`, w makiecie `geoZProjektu`) — bez niego drzwi wychodzą na całą szerokość korpusu (896, 3 zawiasy), czego w szafce nie ma
    (makieta tak liczyła do 2026-11-26).
  - Rysunek 3D w zakresie „Szafka” (techniczny i makieta „Tylko zaznaczona szafka”) pokazuje ramię — te same bryły co w „Ciąg”
    (`brylyRamienia3D`), z blatem nad ramieniem (2026-11-26; wcześniej sam korpus z otwartym przelotem).
- **Głębokość w rogu**: szafka sąsiedniego ciągu głębsza niż ta w rogu — błąd.
- **Górny ciąg**:
  - wystaje poza dolny — ostrzeżenie;
  - szafka dolna sięga w górne (słupek) — błąd; gdy słupek stoi na początku ściany — przycisk „Ciąg górny od N mm — za „…””
    (`gornyod`); nowy ciąg górny sam zaczyna się za słupkami na początku dolnego (`gornyZaSlupkami`, użytkownik 2026-11-14); podpis
    w karcie szafki górnej nazywa ostatni z tych słupków (`gornyZaSlupkami` → `{ ods, slupek }`, PR GPT #61, 2026-12-13);
  - położenie ciągu górnego w makiecie (karta szafki górnej): od lewej / od prawej, ile mm, „przy słupku” (`run.offsetFrom`, `run.offset`);
  - górne szafki ponad sufit — błąd; luz do sufitu — informacja. Sufit to wysokość pomieszczenia podana przy ciągu dolnym albo górnym
    tej ściany (`sufitSciany`, 2026-11-15); blenda nad szafką liczy się do wysokości („z blendą”). Korpusy na styk z sufitem (< 20 mm),
    bez blendy, na zawieszkach — ostrzeżenie z przyciskiem „Blenda 100 mm do sufitu” (szafki niżej, blenda do sufitu; `blendasufit`).
- **Kolizje otwierania w rogu**: przyciski „Przełóż zawiasy” i wstawka 18 / 60 mm — tylko gdy pomagają. Fronty „Skręcone 90°” liczą się jako jeden sztywny zespół na zawiasach korpusu — front ramienia obraca się wokół tej samej osi (audyt GPT N135), bez rady o przełożeniu zawiasów.
- **Ramię szafki w L w zamówieniu**: płyty ramienia mają oklejanie z tabeli formatek jak korpus (N130), zawiasy z grubości płyty frontu ramienia (N123), uchwyt także wpuszczany (wystawanie 0, N124), półki z mocowaniem swojej kolumny i granicy (N131), wzmocnienia z kolumny przy ramieniu bez powtórzeń (N137), plecy ze zszywkami / wkrętami co 100 mm po obwodzie (N138), kątownik od wierzchu dna — też przy cokole w obrysie (N134).
- **Wspólne dno ciągu**: rozpoznanie „dno pod bokami” z osadzenia dna, nie z obrzeży (N118); szafki różnie wysunięte z lica — każda zostaje przy swoim dnie (N133); w 3D jedna płyta „Dno ciągu” jak w zamówieniu (N119); płyta porównywana w całości — nazwa, kolor, **dekor**, grubość (`tozsamoscPlyty`): Oak i Ash o tej samej nazwie i kolorze to różne płyty i dna zostają przy szafkach (N154). Tak samo przy łączeniu własnych blatów szafek w jedną płytę ciągu.
- **Długość kawałka wspólnego dna, wieńca i cokołu** — do arkusza płyty, z której są (po okrawaniu; przy „Kierunek usłojenia ma znaczenie”
  tylko wzdłuż arkusza), a nie zawsze 2761 mm: własna płyta z arkuszem 1100 × 800 dzieli wspólne dno 1200 na styku na 2 × 600 (audyt GPT N211,
  `maxDlugoscPlyty`). Gdy na stykach szafek nie da się podzielić krócej — dno zostaje przy szafkach, w karcie ciągu powód z wymiarem arkusza;
  wieniec i cokół — błąd „nie mieści się w formatce (… mm)” jak dotąd.
- **Blat roboczy ciągu a własny blat słupka**: zamówienie zdejmuje własny blat tylko z szafek, nad którymi leży blat ciągu (`runTop(...).pokryte`); wyższa szafka (słupek) z blatem z płyty zostaje z nim w formatkach, w PDF i w zamówieniu (N151).
- **Prześwit nad blatem 0** zostaje 0 po zapisie i wczytaniu (N120).
- **Scalanie szafek** z różnym montażem frontów (nakładane / wpuszczane) — zablokowane z powodem (N141). **Różne plecy** (bez pleców / HDF / z płyty, frez, cofnięcie) — w kreatorze jak różne płyty („plecy: A — bez pleców; B — HDF 3 mm”), scalona dostaje plecy szafki wybranej w „płyty jak w” (`POLA_PLECOW`; wcześniej brała po cichu z pierwszej — N152). **Ponowne scalanie**: tryb „jedna / dwie przegrody” dotyczy tylko nowych styków; przegrody w środku scalanej szafki (też podwójne z wcześniejszego scalania i przeloty) zostają (N156).
- **Własne blaty szafek** łączą się w blat ciągu tylko z tej samej płyty i na tej samej wysokości (N142).
- **Blaty ciągów górnych w rogu** porównuje się na rzeczywistej wysokości (montaż automatyczny nad dolnym — `tierMountY`) — przy różnej bez złączy, z uwagą (N146).
- **Listwa montażowa** ciągu dzieli się na odcinki, gdy szafki mają zawieszki na różnych wysokościach (różne H) (N148).
- **Z uwagi do szafki** (ulepszenie 3, Darek 2026-12-16): kolizja otwierania (skrzydło, szuflada, klapa, drzwi sprzętu) zna szafki,
  których dotyczy (`cele` w `openingMsgs`) — przy niej przyciski „→ „D4”” (`uwaga-do-szafki`, bez szafki aktywnej) przechodzą do drugiej;
  zaznacza się na rysunku jak po kliknięciu. Nad Uwagami „◀ Poprzednia / Następna ▶” (`uwagi-nawigacja`) — po szafkach tego
  pomieszczenia z własnymi błędami albo ostrzeżeniami (te same co w „Do sprawdzenia w innych szafkach”), w kółko, z licznikiem
  „Szafka N z M z uwagami w tym pomieszczeniu”; pasek tylko wtedy, gdy uwagi ma jakaś inna szafka.

## Skąd liczby

- **Decyzje użytkownika** (`BLEDY.md` „Ustalone”, `NASTEPNE-KROKI.md`):
  - zapas ślepego rogu 30 mm (użytkownik robi ok. 50, 30 wystarcza);
  - wstawka 60 mm jako najwęższa formatka do oklejenia;
  - mocowania szerokiej wstawki (2026-10-11);
  - szafka w L i jej drzwi;
  - wysokość blatów w rogu (2026-10-19).
- **Prześwit nad blatem**: 500 mm domyślnie.
- **Zawieszka**: ZK-ZAW-R0-10 (`instrukcje/ZK-ZAW-R0-10_zawieszka_karta.pdf`).

## Gdzie w kodzie i testy

- **Układ**: `projectLayout`, `runLayout`, `runFrontDepth`, `wallGapOf`; róg — `run.corner`, `cornerPairMsgs`, `armCtxOf`, `cornerSpan`, `wstawkiOf`, `wstawkaMsgs`.
- **Uwagi ciągu**: `runCabMsgs`, `wallGapMsgs`, `worktopMsgs`, `openingMsgs`, `szufladyMsgs`; cokół / blat ciągu: `runPlinth`, `runTop`.
- **Testy**: `ciag`…`ciag10`, `ciagarm`, `pietra`, `gorne`, `gornaL`, `narozn`, `narozn2`, `narozn3`, `narjedne`, `narkat`, `rogplecy`, `rysrog`, `wstawka`, `blatrog`, `blatwys`, `otwier`, `audytzabudowa`, `kreator`, `odsuniecie`, `pomieszczenia`.

## Rysunek ciągu z boku (2026-10-24)

Zakres „Ciąg” ma widok „Z boku” — przekrój ściany: od ściany głębokość, od podłogi wysokość. Każdy inny profil szafki (głębokość, wysokość, zawieszenie) rysuje się raz, wyższe pod spodem; szafki stoją licem równo (lico ciągu jak przy blacie), fronty nakładane 2 mm przed korpusem. Do tego cokół, nóżki, blat roboczy, ciąg górny i ściana (przełączniki „Ukryj blat” / „Ukryj ścianę”). Wymiary: „z frontem” każdego piętra, „blat N (M przed frontem)”, łańcuch wysokości i wysokość całkowita. Zabudowa z rogami tego widoku nie ma (nie ma jednego boku).

## Wyrównanie szafek o różnej głębokości (2026-12-01)

Przy ciągu do wyboru (karta „Ciąg meblowy” — „Wyrównanie szafek o różnej głębokości”; makieta, zakładka Ciąg — „Wyrównanie szafek”;
`run.wyrownanie`). Użytkownik: „a kto powiedział, że mają mieć wspólne lico, a nie plecy?”, „do wyboru … czy korpusy mają być równo,
czy fronty — jak w jednej mamy fronty wewnętrzne, a w innej zewnętrzne, to przy równym licu nie może być uskoków”.
- **korpusy w linii** (domyślnie, jak dotąd) — lica korpusów w jednej linii; głębsza szafka odsuwa pozostałe od ściany (ostrzeżenie
  z przyciskami); fronty nakładane wystają 20 mm przed wpuszczane. Słupek głębszy — wyjątek „tył przy ścianie” jak dotąd.
- **fronty w linii** — lica frontów w jednej linii: szafka z frontami wpuszczanymi wychodzi do przodu o strefę drzwi nakładanych
  (grubość frontu + 2 mm luzu), bez uskoku. Np. słupki 600 z drzwiami nakładanymi i biurko 620 z wpuszczanymi — wszystko tyłem do ściany,
  fronty równo na 623 mm. Liczy się to, jak naprawdę siedzą fronty szafki: drzwi i klapy — tryb szafki, szuflady — tryb kolumny
  („na korpusie” / „wewnątrz”); przy mieszanych licach odniesieniem jest najbardziej wysunięte (kolumna szuflad „na korpusie” w szafce
  z frontami wpuszczanymi stoi jak nakładane — bez 20 mm uskoku, audyt GPT N209). Szafka bez frontów — tryb szafki.
- **plecy przy ścianie** — każda szafka tyłem do ściany (odstęp ciągu albo własny), głębsza wystaje frontem, płytsza jest cofnięta;
  przy szafce innej głębokości informacja (bez ostrzeżenia o odsuwaniu).
Liczone jako wysunięcie szafki (`offsetSzafki` = własne wysunięcie z karty + wyrównanie ciągu, `wyrownajCiag`) — z niego biorą położenie
rzut, 3D, blat, wspólne dno, cofnięcie nóżek pod cokołem i kontrole. Pozycje bez korpusu (maskownica, zmywarka) się nie przesuwają.

## Maskownica boku (2026-11-22)

Zakładka „Wzmocnienia” (makieta szczegółowa) przy szafce w ciągu: „maskownica boku — z lewej / z prawej” (użytkownik: „płyta na zewnątrz
od dołu do góry mebla na całą głębokość”; „nie musi być przy ścianie — do wyboru bok szafki, może być między meblami”). To pozycja ciągu
bez korpusu (`sprzetCiagu.typ = "maskownica"`) przy boku szafki: płyta grubości płyty (18 mm), od podłogi do góry wyższej z szafek obok
(z cokołem / nóżkami), głębokość i położenie jak szafka, którą maskuje — wyższa z sąsiadów, przy równych głębsza (`maskowanaSzafka`,
`maskowniceZaCiagiem`; od 2026-12-01 — wcześniej głębsza z sąsiadów: przy biurku 620 między słupkami 600 maskownice brały 620, wyznaczały lico
ciągu i odsuwały słupki od ściany); stoi z tym samym wysunięciem co ona (własnym i z wyrównania ciągu); głębokość wpisana ręcznie (pole
Głębokość, uchwyt z góry) zostaje (`sprzetCiagu.dReczna`), przycisk „jak „…”” wraca do automatu; maskownice jednego ciągu z różną głębokością
(do lica frontów / korpusu) — ostrzeżenie i przycisk „tak samo w całym ciągu”; w swojej karcie — głębokość do lica korpusu (domyślnie od 2026-12-01, decyzja użytkownika: „korpus 600 i maskownica 600”) albo do lica
frontów (tylko wybrane przyciskiem — `glWyb`; maskownice zapisane wcześniej z domyślnym `gl: "front"` wracają do korpusu) i kolor jak korpus (domyślnie, użytkownik 2026-11-22) albo jak fronty (tylko wybrane przyciskiem — `kolorWyb`; maskownice zapisane przed zmianą domyślnego wracają do korpusu) — także przy przyciskach maskownicy w zakładce Wzmocnienia („kolor maskownic”). Formatka „Maskownica boku” (okleina z przodu i u góry), wkręty 4 × 30 od środka
szafki obok w dwóch rzędach co ok. 400 mm — przykręcić, zanim wejdą półki i szuflady. Głębokość „do lica frontów” = głębokość korpusu + grubość frontu + 2 mm luzu (np. 600 + 20 = 620): tyle ma formatka i tyle
pokazuje rzut z góry w makiecie — napis „gł. 620 (600 + 20)”, uchwyt i ramka zaznaczenia przy przedniej krawędzi płyty (2026-11-26; wcześniej
napis mówił 600, a płyta była rysowana do lica drzwi — zgłoszenie użytkownika). Stoi na podłodze jak lodówka wolnostojąca
(`naPodlodzeCiagu`): cokół ciągu kończy się przy niej, bez uwag o wysokości.

## Biurko wiszące (2026-11-22)

Wzór „Biurko wiszące” (paleta „Wolnostojące”; upuszczony na szafkę w ciągu — do ciągu przy niej). Projekt użytkownika: blat wisi między
szafkami, przykręcony do ich boków i do ściany, a „biurko” to skrzynka z szufladami. Skrzynka 2100 × 250 × 600 mm, `cab.biurkoWiszace`:
- **blat = wieniec** skrzynki (płyta 18, na bokach) — na mimośrody (użytkownik 2026-11-23; konfirmaty od góry miałyby łby na blacie,
  `wienMimo` w `computeGeo`): trzpień 6,3 × 45 wkręcony od spodu wieńca (⌀5 × 12) w osi boku / przegrody, w górnym czole boku
  i przegrody ⌀8 pod trzpień, mimośród ⌀15 × 13 od wnętrza `MIMO_OS` (34) mm pod ich górą — w tych samych miejscach wzdłuż głębokości
  co konfirmaty; w zamówieniu „Mimośród z trzpieniem” na każde złącze (zamiast konfirmatów wieńca); kolejność montażu w notatce:
  trzpienie w wieniec → dno z bokami, przegrody → wieniec z góry → mimośrody od środka skrzynki, zanim wejdą szuflady;
- **szuflady** na szerokość po 600–800 mm (`biurkoWiszaceKolumny`: szerokość / 700), fronty wewnętrzne bez uchwytu;
- **dno cofnięte** o grubość frontu (`cab.dnoCof` 18 — formatka krótsza, wiercenia i bryła przesunięte), front najniższej szuflady schodzi
  przed nim do spodu korpusu (`cab.frontPodDnem` — tyle niżej, np. 10 mm);
- **wisi** `cab.dolGorny` (500) mm nad podłogą — blat ok. 750; w ciągu stoi poza wspólną wysokością i cokołem (`naPodlodzeCiagu`);
  w makiecie (zakładka Szafka) dolna krawędź przesuwa całe biurko i łapie półki szafek obok (`data-u="pion"`, `makLapaniePion`) —
  góra i dół biurka do obu krawędzi każdej półki w kolumnach i półki między poziomami (ta ostatnia od 2026-11-23: szafa z szufladami
  na dole ma przy biurku tylko ją), złapane — długa linia przez zabudowę i napis „dół … równo z …”;
- **przegrody między szufladami cofnięte** o grubość frontu (`cab.przegrodyCof` 18; biurka zapisane wcześniej dostają to raz —
  `biurkaPrzegrodyCof`), fronty szuflad przed nimi, między frontami tylko luz 2 mm, fronty równe (użytkownik 2026-11-22);
- **boki skrzynki** przykręcone do maskownic szaf obok (wkręty 4 × 30 od środka skrzynki) — gdy maskownic brak, uwaga to mówi.
Uwagi (`biurkoWiszaceMsgs`): fronty równo ze spodem dna — „nie ma za co chwycić” z przyciskami „Dodaj uchwyty” / „Front 10 mm poniżej
dna” (push to open — prowadnice w wersji PUSH, gdy dojdą; użytkownik 2026-11-23: przy cichym domyku uchwyt, front poniżej dna albo
tip-on — do ustalenia, `BLEDY.md`); szuflady spoza 600–800 mm — „Szuflady po ok. 700 mm”.

## Szafka RTV wisząca (2026-11-22)

Wzór „Szafka RTV wisząca” (paleta „Wolnostojące”; decyzje użytkownika: klapy w dół, zawieszki do ściany, 1600 × 400 × 450, 350 nad
podłogą) — jak biurko wiszące: bez nóżek i cokołu (zawieszki same, `maZawieszki`), dół nad podłogą `cab.dolGorny` (pole „dół nad
podłogą” w karcie Szafka, też dla biurka wiszącego), `cab.wiszacaRtv`; w ciągu poza wspólną wysokością i cokołem (`naPodlodzeCiagu`),
na rysunku wolnostojących też nad podłogą. Informacja w uwagach szafki (`computeGeoLiczy`).

## Biurko w ciągu (2026-11-22)

Wzór biurka (i biurka z kontenerem) upuszczony na szafkę w ciągu dolnym — albo wstawiony przy zaznaczonej szafce w ciągu — staje w tym
ciągu przed / za nią (`wCiag` w `MAK_PALETA`); „W ciąg” jest też dla biurka. W ciągu: blat bez nawisu na boki (stoi między szafkami),
głębokość ciągu; stoi na podłodze jak lodówka wolnostojąca (`naPodlodzeCiagu`) — własna wysokość, bez uwag o wysokości i cokole ciągu,
cokół ciągu ma przy nim przerwę.

## Słupek głębszy niż ciąg (2026-11-11)

Słupek ze wzoru (paleta makiety „Słupek”, szablon „Słupek”) wstawiony do ciągu, w którym już coś stoi, jest od razu
wyjątkiem w ciągu (`cab.slupek`, jak przycisk „To słupek — wyjątek w ciągu”) i ma cokół ciągu (cokół idzie przez cały
ciąg jedną płaszczyzną) — analiza 2026-11-21: wcześniej po wstawieniu były trzy ostrzeżenia. Głębokość (użytkownik 2026-11-21: „słupek
nie ma blatu” — nie może odsuwać reszty od ściany i poszerzać blatu): tył przy ścianie jak reszta ciągu, drzwi równo z przednią krawędzią
blatu — głębokość ciągu + wysięg blatu przed fronty, wysunięty o tyle (`item.offset`); np. kuchnia 550 z blatem 600 → słupek 560,
wysunięty 10 mm. Bez blatu roboczego — głębokość ciągu (`addCabinet`, `slupekWCiagu`).

Szafki ciągu stoją równo w licu, więc głębsza szafka odsuwa pozostałe od ściany o różnicę (stąd też szerszy blat).
Słupek (szafka wyższa niż 1500 albo oznaczona jako słupek) ma stać inaczej: tył przy ścianie, front wysunięty
o różnicę głębokości (`item.offset`), pozostałe szafki przy ścianie. Ustawia to przycisk przy uwadze o głębokości
(„To słupek — tył przy ścianie, front wysunięty o N mm”). Gdy wysunięcie pokrywa różnicę, uwagi o głębokości nie ma;
zostaje kontrola z blatem roboczym: korpus słupka głębszy niż blat (arkusz 600 albo blat docięty) — ostrzeżenie
„Za głęboki słupek” z przyciskiem wyrównania głębokości do blatu (`runCabMsgs`, parametr `poz`).

