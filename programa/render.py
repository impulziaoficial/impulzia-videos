"""Uso: python3 render.py specs/v1-buscarx.js salida.mp4 [--stills 1,5,10] [--voz voz.mp3]"""
import sys, os, subprocess, tempfile, shutil, json
from playwright.sync_api import sync_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import musica

HERE = os.path.dirname(os.path.abspath(__file__))
spec, outp = sys.argv[1], sys.argv[2]
stills = None; voz = None
if '--stills' in sys.argv: stills = [float(x) for x in sys.argv[sys.argv.index('--stills') + 1].split(',')]
if '--voz' in sys.argv: voz = sys.argv[sys.argv.index('--voz') + 1]
warp = None
if '--warp' in sys.argv: warp = json.loads(sys.argv[sys.argv.index('--warp') + 1])  # [[video_t, spec_t], ...]
def W(T):
    if not warp: return T
    for (a, sa), (b, sb) in zip(warp, warp[1:]):
        if T <= b: return sa + (sb - sa) * (T - a) / (b - a)
    return warp[-1][1]
FPS = 30

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 540, 'height': 960}, device_scale_factor=2 if not stills else 1)
    pg.goto('file://' + os.path.join(HERE, 'engine.html'))
    pg.add_script_tag(path=os.path.abspath(spec))
    pg.wait_for_timeout(300)
    dur = pg.evaluate('V.dur'); style = pg.evaluate('V.music')
    if warp: dur = warp[-1][0]
    if stills:
        for s in stills:
            pg.evaluate(f'render({s})'); pg.screenshot(path=f'{outp}-{s:05.1f}.png')
        b.close(); sys.exit(0)
    tmp = tempfile.mkdtemp(prefix='frames-', dir=os.environ.get('FRAMES_DIR', '/tmp'))
    for i in range(int(FPS * dur)):
        pg.evaluate(f'render({W(i / FPS)})')
        pg.screenshot(path=f'{tmp}/f{i:05d}.png')
    b.close()

mus = os.path.join(tmp, 'm.wav'); musica.make(style, dur, mus)
cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', f'{tmp}/f%05d.png', '-i', mus]
if voz:
    cmd += ['-i', voz, '-filter_complex', '[1:a]volume=0.18[m];[2:a]volume=1.0[v];[m][v]amix=inputs=2:duration=first:normalize=0[a]', '-map', '0:v', '-map', '[a]']
else:
    cmd += ['-filter_complex', '[1:a]volume=0.55[a]', '-map', '0:v', '-map', '[a]']
cmd += ['-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-c:a', 'aac', '-b:a', '160k', '-t', str(dur), '-movflags', '+faststart', outp]
subprocess.run(cmd, check=True)
shutil.rmtree(tmp)
print('ok', outp, dur)
