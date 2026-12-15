#!/bin/bash
# Pelny przebieg testow: wszystkie suity szybko (po 5 naraz, ok. 3 min), potem
# tylko te z bledem jeszcze raz wolno (PW_WOLNO=1 — sztywne pauzy, patrz pw.mjs).
#   pada tez wolno     -> PRAWDZIWY BLAD (aplikacji albo testu) — do naprawy
#   wolno przechodzi   -> FALSZYWY ALARM z czekania — poprawic `zajeta` w pw.mjs
# Uzycie:  bash pelny.sh [katalog-na-logi] [nazwy suit...]
#   bez nazw — wszystkie suity (pliki wypisujace OK: '  OK   ', 'OK:' albo 'OK ' — suity GPT), logi domyslnie w /tmp/pelny
# Wymaga serwerow: python3 -m http.server 5205 i 5199 w katalogu testy/.
# PW_RAZEM=N — ile suit naraz w szybkim przebiegu (domyslnie 5). Pomiar 2026-12-07 na 4 rdzeniach (30 suit, po 2 proby):
#   5 -> 160 s, 8 -> 177 s, 12 -> 188 s — wiecej naraz wolniej; na mocniejszej maszynie (GPT) 12 bylo szybsze.
#   2026-12-15 (30 suit, 4 proby w kolejnosci 6-5-5-6): 6 -> 156 / 154 s, 5 -> 158 / 154 s — roznica ok. 1 s (w granicach rozrzutu),
#   zostaje 5.
cd "$(dirname "$0")"
L=${1:-/tmp/pelny}; shift 2>/dev/null
rm -rf "$L" && mkdir -p "$L"
if [ $# -gt 0 ]; then printf '%s\n' "$@" > "$L/lista.txt"
else grep -lE "[\"'\`]  OK  |[\"'\`]OK[: ]" *.mjs | sed 's/\.mjs$//' | grep -v '^pw$\|^build-artifact$\|^runner$' > "$L/lista.txt"; fi
# dlugie suity na czesci (SHARD): macierzszuflad (317 ukladow) w calosci przekracza 600 s przy 5 naraz
for d in macierzszuflad:4; do
  s=${d%:*}; k=${d#*:}
  grep -qx "$s" "$L/lista.txt" || continue
  grep -vx "$s" "$L/lista.txt" > "$L/lista2.txt"
  for i in $(seq 0 $((k - 1))); do echo "$s@$i-$k" >> "$L/lista2.txt"; done
  mv "$L/lista2.txt" "$L/lista.txt"
done
n=$(wc -l < "$L/lista.txt")

# zle: kod wyjscia inny niz 0 (dopisuje jedna.sh), BLAD / wyjatek w logu albo ani jednego OK
# (suity Claude'a: '  OK', suity GPT: 'OK:' / 'OK ' na poczatku wiersza)
zly() { grep -qE '^ *BLAD|Error:|TimeoutError|triggerUncaughtException|^## kod wyjscia: [1-9]' "$1" || ! grep -qE '^ *OK' "$1"; }

t0=$(date +%s)
xargs -P "${PW_RAZEM:-5}" -I{} sh jedna.sh {} "$L/{}.log" 600 < "$L/lista.txt"
t1=$(date +%s)
: > "$L/bledy.txt"
while read -r s; do zly "$L/$s.log" && echo "$s" >> "$L/bledy.txt"; done < "$L/lista.txt"
ok=$(cat "$L"/*.log | grep -cE '^ *OK')
echo "Szybko: $n suit w $((t1 - t0)) s, $ok OK, z bledem: $(wc -l < "$L/bledy.txt")"

[ -s "$L/bledy.txt" ] || { echo "WSZYSTKO ZIELONE"; exit 0; }
echo "Powtorka wolno (PW_WOLNO=1): $(tr '\n' ' ' < "$L/bledy.txt")"
PW_WOLNO=1 xargs -P 5 -I{} sh jedna.sh {} "$L/{}.wolno.log" 900 < "$L/bledy.txt"
prawdziwe=0
while read -r s; do
  if zly "$L/$s.wolno.log"; then
    prawdziwe=1
    echo "  PRAWDZIWY BLAD  $s"
    grep -E '^ *BLAD|Error|^## kod' "$L/$s.wolno.log" | head -5 | sed 's/^/      /'
  else
    echo "  FALSZYWY ALARM  $s — wolno przechodzi; popraw czekanie w pw.mjs"
    grep -E '^ *BLAD|Error|^## kod' "$L/$s.log" | head -3 | sed 's/^/      szybko: /'
  fi
done < "$L/bledy.txt"
exit $prawdziwe
