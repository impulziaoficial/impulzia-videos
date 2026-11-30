"""Corta la voz completa en reels y arma el mapa de tiempos (voz -> animación) de cada video."""
import json, subprocess, sys
VOZ, TIMES, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
times = json.load(open(TIMES))
SPECS = [('v1-buscarx', [0, 2.2, 8, 12, 14.5, 21, 23.2, 25.5]),
         ('v2-mouse', [0, 2.5, 8, 13, 18.5, 23, 28.5]),
         ('v3-jefe-foto', [0, 2.5, 6.5, 9, 16, 21.5, 25]),
         ('v4-moverte', [0, 2.5, 7, 11.5, 16, 21, 27, 32]),
         ('v5-grafico', [0, 2, 5.6, 9, 11, 14.6, 17.5, 20.4, 24.5]),
         ('v6-facturas', [0, 2, 8, 10.2, 16.4, 22.2, 24.4, 26.5]),
         ('v7-limpiar', [0, 2.5, 8, 13.5, 18.5, 24, 28.5])]
DUR = {'v1-buscarx': 30, 'v2-mouse': 32, 'v3-jefe-foto': 30, 'v4-moverte': 36, 'v5-grafico': 29, 'v6-facturas': 31, 'v7-limpiar': 32}
plan = []
for r, (name, marks) in enumerate(SPECS):
    lines = times[r]; assert len(lines) == len(marks), (name, len(lines), len(marks))
    a0 = max(0, lines[0][0] - 0.15); a1 = lines[-1][1] + 0.25
    wav = f'{OUT}/voz-{30 + r}.wav'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', VOZ, '-ss', str(a0), '-to', str(a1), '-af', 'afade=t=in:d=0.03,areverse,afade=t=in:d=0.08,areverse', wav], check=True)
    vdur = round(a1 - a0 + 1.4, 2)
    warp = [[0, 0]] + [[round(l[0] - a0, 2), m] for l, m in zip(lines[1:], marks[1:])]
    # el cierre (tarjeta) dura lo que dura la voz final + 1,4 s; la animación termina en DUR
    warp.append([vdur, DUR[name]])
    plan.append({'spec': name, 'wav': wav, 'warp': warp, 'dur': vdur})
    print(name, vdur, warp)
json.dump(plan, open(f'{OUT}/plan.json', 'w'))
