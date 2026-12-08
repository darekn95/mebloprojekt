# Gniazdka i otwory: integracja na gałęzi GPT

Źródło: zmiany Claude'a z `90cec6da5a8f0bda49e13d02002c0f2bea60087c`. Dołączone do planu GPT: zachowane import ścian, wysokość bazowa / obniżenia, obrót rzutu i wygląd blatu. Nie scalono do main.

- Program sprawdza plecy, korpus i urządzenie osobno. „Dodaj otwór w plecach” działa dopiero po kliknięciu, a przy zapisie planu otwór trafia do listy danej szafki. Dopasowany otwór usuwa kolizję ze skrawkiem pleców, nie z urządzeniem ani korpusem. Zbyt mały lub przesunięty otwór nie rozwiązuje kolizji.
- Głębokość urządzenia bierze z pola modelu (`dUrz`); jeśli brak, z wnęki z objaśnieniem. Kontrola uwzględnia wpisane wysunięcie gniazdka razem z wtyczką. Nie narzuca stałego luzu ani nie zaleca lokalizacji instalacji.
- Techniczny i Makieta szczegółowa korzystają z jednego panelu i jednej listy `cab.otwory`; zachowano tylne narożniki. Otwór trafia do wskazówek montażowych i PDF, nie zmienia formatek ani CSV Kornera. To nie jest schemat instalacji.
- Testy istotne dla integracji: `testy/plan-gniazdka-slupek.mjs`, `plan-instalacje`, `plan-rysowanie-etapami`, `plan-szafki`; regeneruj oba buildy ze źródła i użyj `PLAN_URL` oraz `CHROMIUM` jak w instrukcji przekazania. Użyto przypadków syntetycznych. Prywatnego projektu użytkownika nie dodano do repo.
