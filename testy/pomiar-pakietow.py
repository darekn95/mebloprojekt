"""Porównanie 40 paczek. Uruchom po obu buildach z serwerami 5205 i 5199.
python3 testy/pomiar-pakietow.py /tmp/pomiar-nowy-katalog
Wymaga Linux, GNU xargs, Node i Playwright jak dla pelny.sh.
"""
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from hashlib import sha256
from pathlib import Path
import os
import re
import subprocess as sp
import sys
import time

SUITES = """
plan-instalacje odsuniecie pomieszczenia plan-drzwi-opaska ciag4
plytywlasne audyt-uwaga-do-szafki plan-sufit-widoki zawiasy okucia3
zakres-wolnostojace makieta-uchwyty-poziome korner plan-drzwi-skrzydlo
przegroda karty zoom rogplecy makieta-kierunki-frontow wycena-abs-zakres
""".split()
JOBS = [(mode, name) for name in SUITES for mode in ('A', 'S')]
CONFIG = [('xargs', 7), ('watki', 15), ('xargs', 12), ('procesy', 15), ('xargs', 15)]
BAD = re.compile(r'^ *BLAD|Error:|TimeoutError|triggerUncaughtException', re.M)
# Identyczna komenda we wszystkich metodach. Każda paczka ma własny proces Node.
COMMAND = ['sh', '-ec', '''
    if [ "$1" = S ]; then export STD=1; fi
    log="$OUT/$1-$2.log"
    date +%s.%N > "$log.start"
    sh jedna.sh "$2" "$log" 600
    date +%s.%N > "$log.end"
''', 'pomiar']


def launch(job):
    sp.run(COMMAND + list(job), check=True)


def run(method, limit, jobs, folder):
    folder.mkdir()
    os.environ['OUT'] = str(folder)
    if method == 'xargs':
        data = ''.join(f'{mode} {name}\n' for mode, name in jobs)
        sp.run(['xargs', '-n', '2', '-P', str(limit)] + COMMAND, input=data, text=True, check=True)
    else:
        pool = ThreadPoolExecutor if method == 'watki' else ProcessPoolExecutor
        with pool(max_workers=limit) as executor:
            list(executor.map(launch, jobs))


def check(folder, jobs, details):
    bad, counts = [], {}
    for mode, name in jobs:
        path = folder / f'{mode}-{name}.log'
        data = path.read_text(errors='replace')
        code = re.search(r'^## kod wyjscia: (\d+)\s*\Z', data, re.M)
        n = len(re.findall(r'^ *OK', data, re.M))
        valid = code and code[1] == '0' and n and not BAD.search(data)
        if valid:
            counts[mode, name] = n
        else:
            bad.append((mode, name))
        ts = [Path(str(path) + suffix).read_text().strip() for suffix in ('.start', '.end')]
        print(folder.name, mode, name, 'OK' if valid else 'FAIL', n,
              code[1] if code else '?', *ts, sep='\t', file=details, flush=True)
    return bad, counts


def cpu():
    values = list(map(int, Path('/proc/stat').read_text().splitlines()[0].split()[1:9]))
    return sum(values), values[-1]


def main():
    out = Path(sys.argv[1]).resolve()
    out.mkdir(parents=True)
    os.chdir(Path(__file__).resolve().parent)
    for var in ['PLAN_URL', 'STD', 'URL', 'PW_WOLNO', 'SHARD']:
        os.environ.pop(var, None)
    files = ['../szafki.jsx', 'mebloprojekt-app.html', 'standalone-local.html',
             'jedna.sh', 'pw.mjs'] + [s + '.mjs' for s in SUITES]

    def snapshot():
        return {f: sha256(Path(f).read_bytes()).hexdigest() for f in files}

    hashes = snapshot()
    (out / 'sha256.txt').write_text(''.join(f'{h}  {f}\n' for f, h in hashes.items()))
    baseline = None
    failed = False
    with (out / 'pakiety.tsv').open('w') as details, (out / 'serie.tsv').open('w') as summary:
        print('seria', 'tryb', 'pakiet', 'wynik', 'OK', 'kod', 'start', 'koniec', sep='\t', file=details)
        print('seria', 'pierwsza_s', 'powtorki', 'bledy', 'OK', 'razem_s', 'steal_proc', sep='\t', file=summary)
        for i, (method, limit) in enumerate(CONFIG + CONFIG[::-1], 1):
            if snapshot() != hashes:
                raise RuntimeError('Zmiana plików podczas pomiaru')
            folder = out / f'{i:02}-{method}-{limit}'
            t0, s0 = cpu()
            start = time.monotonic()
            run(method, limit, JOBS, folder)
            first = time.monotonic() - start
            bad, counts = check(folder, JOBS, details)
            retries = len(bad)
            if bad:
                repeat = out / (folder.name + '-wolno')
                os.environ['PW_WOLNO'] = '1'
                run('xargs', 2, bad, repeat)
                del os.environ['PW_WOLNO']
                bad, more = check(repeat, bad, details)
                counts.update(more)
            duration = time.monotonic() - start
            t1, s1 = cpu()
            if not bad and baseline is None:
                baseline = counts
            failed |= bool(bad) or counts != baseline
            row = (folder.name, round(first, 3), retries, len(bad), sum(counts.values()),
                   round(duration, 3), round(100 * (s1 - s0) / (t1 - t0), 2))
            for stream in (summary, sys.stdout):
                print(*row, sep='\t', file=stream, flush=True)
    if failed or snapshot() != hashes:
        sys.exit('Niezgodne wyniki. Sprawdź logi przed porównaniem.')


if __name__ == '__main__':
    main()
