# Gotowy plan → nowy ciąg na wybranej ścianie (9 grudnia)

- W Technicznym: **+ nowy ciąg → Osobny ciąg → Ściana z planu**. Dostępne są wolne ściany gotowego obrysu; można też zostawić ciąg bez przypisania. Przypięcie i utworzenie ciągu to jeden zapis. Kreator narożnika pozostaje osobną opcją.
- W Makiecie: **Dodaj → Ściana z planu → Nowe szafki**. Na pustej ścianie wskazany wzór dolny tworzy przypięty ciąg; na zajętej dołącza do bieżącego ciągu tej ściany. Jawny cel na rysunku ma pierwszeństwo, a bez wybranej ściany działa dotychczasowe dodawanie. Nie zmieniono działania szafek wolnostojących.
- W Planie: wybór istniejącego ciągu nie zmienia ściany docelowej. Widać, gdzie ciąg jest teraz i dokąd można go przypiąć. Gniazdka i inne elementy ściany nie przenoszą się z meblami. Zapis planu nie odpina świeżo utworzonego ciągu bez szafek.
- Test: `testy/plan-przypisanie-sciany.mjs`, oba buildy, zapis i cofanie. Jeśli scalisz po PR #51, zachowaj obie zmiany w `szafki.jsx` i odtwórz `standalone.html` przez `node scripts/generate-standalone.mjs` zamiast nadpisywać HTML całym starszym plikiem.
