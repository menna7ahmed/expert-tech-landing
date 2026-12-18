"""Build index.html and dashboard.html from the sources in this folder.

Run from anywhere:  python3 src/build.py
"""
import json
import pathlib

SRC = pathlib.Path(__file__).resolve().parent
ROOT = SRC.parent

page = (SRC / 'page.html').read_text(encoding='utf-8')
css = (SRC / 'css.css').read_text(encoding='utf-8')
render = (SRC / 'render.js').read_text(encoding='utf-8')
data = json.loads((SRC / 'data.json').read_text(encoding='utf-8'))

index_html = (page
              .replace('{{CSS}}', css)
              .replace('{{DATA}}', json.dumps(data, ensure_ascii=False))
              .replace('{{RENDER}}', render))
(ROOT / 'index.html').write_text(index_html, encoding='utf-8')
(ROOT / 'data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')

dash_css = (SRC / 'dash.css').read_text(encoding='utf-8')
dash_html = ((SRC / 'dashboard.html').read_text(encoding='utf-8')
             .replace('{{DASHCSS}}', dash_css)
             .replace('{{ORIGINAL}}', json.dumps(data, ensure_ascii=False)))
(ROOT / 'dashboard.html').write_text(dash_html, encoding='utf-8')

print('index.html', len(index_html), 'bytes | dashboard.html', len(dash_html), 'bytes | data.json', len(json.dumps(data, ensure_ascii=False)), 'bytes')
