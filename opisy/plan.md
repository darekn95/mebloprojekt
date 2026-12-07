# Plan pomieszczenia (prototyp)

Ściany pokoju z otworami i elementami technicznymi, a na nich ciągi z programu. Plan służy do sprawdzenia, czy zabudowa pasuje
do pomieszczenia. Niczego nie zmienia w szafkach, formatkach, wycenie ani zamówieniu.

Stan: prototyp, który budujemy razem z GPT (od 2026-12-07). GPT robi obsługę okna planu (kafelki, przeciąganie, pola),
Claude — połączenia z programem (ten opis). Przycisk „Plan pomieszczenia” jest **tylko w artefakcie na claude.ai**. Na GitHub Pages
i w standalone go nie ma. Zapis planu (`rooms[].plan`) zostaje we wszystkich wersjach.

## 1. Co program liczy sam

- **Ciągi z programu, nie z planu.** Rozmieszczenie bierzemy z `runLayout`: rogi, odsunięcia, szafki w L, ciąg górny nad dolnym.
  Plan tylko przenosi je na ścianę.
- **Przypinasz jeden ciąg z łańcucha.** Łańcuch to ciągi połączone rogiem razem z ciągiem górnym nad dolnym.
  Reszta łańcucha staje sama, tak jak w programie. Przypięcie innego ciągu z tego samego łańcucha zastępuje poprzedni.
- **Puste odsunięcie ustawia ciąg samo.** Program próbuje dwóch położeń: od lewego końca ściany i do prawego.
  Wybiera to, przy którym każdy ciąg stoi przy ścianie i róg z programu wypada w narożniku planu.
  Uwagi o oknach albo wodzie nie przesuwają ciągu.
- **Każda szafka osobno.** Szafka ma swoje położenie i wysokość, razem z cokołem albo nóżkami pod korpusem i blendą nad nim.
  Osobno liczą się ramię szafki w L, blat (`runTop`: od, długość, głębokość, wierzch) i szafki górne.
  Dawniej (wersja GPT) cały ciąg był jednym klockiem o wysokości najwyższej szafki.
- **Lewa i prawa strona ściany** — tak, jak widzi ją ktoś stojący w pokoju twarzą do niej, jak elewacja w programie.
  Przy obrysie rysowanym w drugą stronę lewa strona to koniec odcinka.
  Otwory i elementy są zapisane od początku odcinka, a `mpPlanLewo` przelicza w obie strony.
  `mount.at` liczy się od lewego końca ściany do początku ramki ciągu (u = 0).

## 2. Co ustawiasz ręcznie

- **Obrys:**
  - narożniki XY albo odcinki: długość, skręt (domyślnie 90°), przekątna;
  - gotowy prostokąt 4 × 3 m;
  - nazwa, długość i wysokość każdej ściany.
- **Otwory:**
  - okno: od lewej albo prawej, od parapetu albo sufitu;
  - otwór drzwiowy.
- **Elementy na ścianie:**
  - ścianka działowa;
  - podejście wody;
  - otwór kominowy albo wentylacyjny;
  - wystająca przeszkoda;
  - **obniżenie sufitu** (od, szerokość, wysokość sufitu w tym miejscu, zasięg od ściany w głąb pokoju).
    Na jednej ścianie mogą więc być dwie wysokości sufitu.
- **Ciągi:** ciąg, ściana i odsunięcie od lewego końca ściany. Puste odsunięcie = ustaw samo.
- **Sufit ściany to jeden wymiar w dwóch miejscach** (decyzja użytkownika 2026-12-07): wysokość ściany na planie i sufit ciągu
  w programie (`run.ceiling`, pole „wys.” makiety, karta ciągu).
  - Plan przy otwarciu i przy przypięciu ciągu bierze sufit z programu (`mpPlanSufitZProgramu`).
  - Po „Zapisz plan” wysokość ściany trafia do sufitu ciągów przy niej (`mpPlanSufityDoProgramu`, `ustawSufitSciany` — dolny i górny
    tej ściany), razem z planem, jako jeden krok Cofnij. Zapisuje się, gdy w programie sufit jest i jest inny, albo gdy wysokość
    wpisano w tym oknie.
  - Domyślne 2600 nowego planu nie nadpisuje „auto” w programie.
  - Od sufitu w programie zależą blendy „do sufitu”, szafki do sufitu i formatki. Zanim zapiszesz, pod planem jest uwaga, co się
    zmieni.
  - Obniżenie na części ściany zostaje tylko na planie, bo program ma jeden sufit na ścianę. O różnicy mówią uwagi.

## 3. Kontrole (ostrzeżenia pod planem, `mpPlanKontrole`)

- **Ciąg z łańcucha:**
  - nie stoi przy żadnej ścianie;
  - wychodzi poza ścianę o N mm.
- **Róg z programu:**
  - wypada N mm od najbliższego narożnika planu;
  - narożnik planu ma inny kąt niż 90°.
- **Otwory:** szafka, szafka górna albo blat zachodzi na okno albo otwór drzwiowy.
  Liczy się wysokość tej szafki i wierzch blatu (np. 100 + 720 + 38 = 858 przy parapecie 850), a nie najwyższej szafki ciągu.
- **Elementy techniczne:**
  - ścianka, woda albo przeszkoda, która wystaje ze ściany, wchodzi w szafkę;
  - otwór wentylacyjny zasłonięty szafką;
  - podejście wody za szafką — dostęp przez plecy.
- **Między ciągami:**
  - szafki z różnych ciągów nachodzą na siebie;
  - szafka wychodzi poza ściany pomieszczenia.
- **Sufit:**
  - szafka razem z blendą wyższa niż ściana;
  - szafka nie zmieści się pod obniżeniem;
  - obniżenie nad ciągiem, który w programie ma wyższy sufit (blenda i szafki „do sufitu” liczą się do sufitu z programu);
  - przed zapisem: „po zapisaniu planu sufit ciągu w programie zmieni się z X na Y” / „ciąg dostanie w programie sufit Y”.
- **Błędy obrysu i otworów** (`mpPlanIssues`, GPT) blokują „Zapisz plan”:
  - ściany przecinają się;
  - otwory nachodzą na siebie;
  - otwór albo element wychodzi poza ścianę;
  - obniżenie wyżej niż sufit ściany.

## 4. Skąd liczby

- Decyzje użytkownika z 2026-12-07:
  - dowolna kolejność ścian i mebli;
  - nie zawsze cztery ściany;
  - rogi z programu;
  - szafki zamiast klocka;
  - sufit różny dla ścian i obniżony na części ściany.
- Szczegóły rozmowy z GPT: `PLAN_POMIESZCZENIA_GPT.md`. Kierunek z 24.11: `POMYSLY.md`, „Wizualizacja projektu”.
- Tolerancje rysunku:
  - 3 mm — ciąg na linii ściany;
  - 5 mm — róg w narożniku;
  - 0,5° — kąt narożnika;
  - 2 mm — styk szafek to nie nachodzenie.

## 5. Gdzie w kodzie i testy

- **Kod:**
  - `mpPlanUklad` — łańcuchy, kotwice, bryły szafek i blatów na planie;
  - `mpPlanKontrole` — kontrole;
  - `mpPlanDopasujAt` / `mpPlanNiepasuje` — puste odsunięcie;
  - `mpPlanSufitZProgramu` / `mpPlanSufityDoProgramu` — sufit w obie strony;
  - `mpPlanOs` / `mpPlanLewo` — lewa i prawa strona z pokoju;
  - `MpPlanEditor` — okno, GPT;
  - `mpPlanNormalize` — odczyt.
- **Testy:**
  - `plan-szafki` — rogi, szafki, okno, woda, wentylacja, obrys w drugą stronę, sufit, przycisk tylko w artefakcie;
  - `plan-pomieszczenia` — obrys, otwory, ścianki, zapis, GPT.
