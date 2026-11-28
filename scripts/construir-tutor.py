"""Genera tutor.html a partir de src/tutor.html incrustando las imágenes de docs/img.
Uso: python3 scripts/construir-tutor.py"""
import base64, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
src = (root / 'src' / 'tutor.html').read_text(encoding='utf-8')
img = root / 'docs' / 'img'
def data_uri(name):
    for ext, mime in (('webp', 'image/webp'), ('png', 'image/png')):
        p = img / f'{name}.{ext}'
        if p.exists():
            return f'data:{mime};base64,' + base64.b64encode(p.read_bytes()).decode()
    raise SystemExit(f'Falta la imagen {name} en docs/img')
out = re.sub(r'%%IMG:([a-z_]+)%%', lambda m: data_uri(m.group(1)), src)
(root / 'tutor.html').write_text(out, encoding='utf-8')
print('tutor.html generado:', len(out) // 1024, 'KB')
