#!/bin/sh
# Jedna suita pelnego przebiegu (`pelny.sh`): nazwa albo nazwa@k-n — dluga suita
# dzielona na n czesci (SHARD=k/n), bo w calosci nie miesci sie w limicie czasu.
# Uzycie: sh jedna.sh <nazwa[@k-n]> <log> <limit s>
n="$1"; log="$2"; t="$3"; s="${n%@*}"
# PLAN_URL — adres aplikacji dla suit, ktore go czytaja (suity GPT; czesc ma na sztywno port z jego srodowiska, np. 5301,
# albo zawsze build artefaktu) — tu zawsze build tego przebiegu: STD=1 -> standalone-local (5199), inaczej artefakt (5205)
if [ -z "$PLAN_URL" ]; then
  if [ -n "$STD" ]; then PLAN_URL=http://127.0.0.1:5199/standalone-local.html; else PLAN_URL=http://127.0.0.1:5205/mebloprojekt-app.html; fi
  export PLAN_URL
fi
if [ "$s" != "$n" ]; then
  SHARD="$(echo "${n#*@}" | tr - /)" timeout "$t" node "$s.mjs" > "$log" 2>&1
else
  timeout "$t" node "$n.mjs" > "$log" 2>&1
fi
# kod wyjscia do logu — `pelny.sh` uznaje suite za zla przy kodzie innym niz 0 (124 = przekroczony limit czasu)
echo "## kod wyjscia: $?" >> "$log"
