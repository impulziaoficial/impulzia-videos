"""Renderiza las historias (videos 1080x1920 con música) a ../historias/"""
import os, sys, json, subprocess, tempfile, shutil, urllib.parse
from playwright.sync_api import sync_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import musica
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'historias'); os.makedirs(OUT, exist_ok=True)
CAR = os.path.join(HERE, '..', 'carruseles')
FPS = 30
T = [  # mañana: pregunta que lleva al reel del día
 ('2026-12-01', '⏱️ PREGUNTA DEL DÍA', '¿Cuánto tardas buscando <span>un dato</span> entre 2.000 filas?', 'Hoy te enseño a hacerlo<br>en <b>3 segundos</b>'),
 ('2026-12-02', '🖱️ PREGUNTA DEL DÍA', '¿Usas el mouse en Excel <span>solo para hacer clic</span>?', 'Hoy: <b>5 trucos</b> con el mouse<br>que casi nadie conoce'),
 ('2026-12-03', '📸 ¿SABÍAS QUE...?', 'Excel puede leer una <span>FOTO</span> y pasarla a tabla', 'Hoy te muestro<br><b>cómo hacerlo</b>'),
 ('2026-12-04', '😩 PREGUNTA DEL DÍA', '¿Bajas con la ruedita por <span>2.000 filas</span>?', 'Hoy: <b>6 atajos</b> para moverte<br>como experto'),
 ('2026-12-05', '😬 SÉ SINCERO', '¿Tus gráficos de Excel <span>se ven feos</span>?', 'Hoy: principiante<br><b>vs experto</b>'),
 ('2026-12-06', '🔴 PREGUNTA DEL DÍA', '¿Pintas a mano las <span>facturas vencidas</span>?', 'Hoy: Excel lo hace<br><b>solo, todos los días</b>'),
 ('2026-12-07', '🧹 PREGUNTA DEL DÍA', '¿Tu tabla de Excel es un <span>desorden</span>?', 'Hoy: <b>5 trucos</b> para limpiarla<br>en segundos'),
]
CARS = json.load(open(os.path.join(CAR, 'carruseles.json')))
STYLES = ['pop', 'lofi', 'pop', 'suspense', 'rock', 'lofi', 'pop', 'pop']

def make(params, dur, style, out):
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 540, 'height': 960}, device_scale_factor=2)
        pg.goto('file://' + os.path.join(HERE, 'historia.html') + '#' + urllib.parse.quote(json.dumps(params)))
        pg.wait_for_timeout(500)
        tmp = tempfile.mkdtemp(dir=os.environ.get('FRAMES_DIR', '/tmp'))
        for i in range(int(dur * FPS)):
            pg.evaluate(f'render({i / FPS})'); pg.screenshot(path=f'{tmp}/f{i:05d}.png')
        b.close()
    m = os.path.join(tmp, 'm.wav'); musica.make(style, dur, m)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', f'{tmp}/f%05d.png', '-i', m, '-filter_complex', '[1:a]volume=0.6[a]', '-map', '0:v', '-map', '[a]',
                    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '21', '-c:a', 'aac', '-b:a', '128k', '-t', str(dur), '-movflags', '+faststart', out], check=True)
    shutil.rmtree(tmp); print('ok', out)

for k, (fecha, tag, q, a) in enumerate(T):
    make({'kind': 'teaser', 'tag': tag, 'q': q, 'a': a, 'time': '🎬 Nuevo reel 12:30 p. m.'}, 8, STYLES[k + 1], os.path.join(OUT, f'manana-{fecha}.mp4'))
for k, c in enumerate(CARS):
    img = 'file://' + os.path.abspath(os.path.join(CAR, c['id'], '01.jpg'))
    make({'kind': 'post', 'tag': '✨ NUEVO POST', 'img': img, 'time': '👉 Desliza en mi perfil'}, 7, STYLES[k], os.path.join(OUT, f'noche-{c["fecha"]}.mp4'))
