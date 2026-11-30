"""Renderiza los carruseles de carruseles.js a JPEG 1080x1350 en ../carruseles/<id>/NN.jpg"""
import os, json, io
from playwright.sync_api import sync_playwright
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'carruseles')
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1080, 'height': 1350})
    pg.goto('file://' + os.path.join(HERE, 'carrusel.html')); pg.add_script_tag(path=os.path.join(HERE, 'carruseles.js')); pg.wait_for_timeout(400)
    C = pg.evaluate('C.map(c=>({id:c.id,n:c.slides.length}))')
    for ci, c in enumerate(C):
        d = os.path.join(OUT, c['id']); os.makedirs(d, exist_ok=True)
        for i in range(c['n']):
            pg.evaluate(f'show(C[{ci}],{i})'); pg.wait_for_timeout(50)
            png = pg.screenshot()
            Image.open(io.BytesIO(png)).convert('RGB').save(os.path.join(d, f'{i+1:02d}.jpg'), quality=90)
        print(c['id'], c['n'])
    json.dump(pg.evaluate('C.map(c=>({id:c.id,fecha:c.fecha,n:c.slides.length,caption:c.caption}))'), open(os.path.join(OUT, 'carruseles.json'), 'w'), ensure_ascii=False, indent=1)
    b.close()
