"""Pack game resources into inert blocks, converting each to a Blob while the page parses."""
from pathlib import Path
import re,json,base64
root=Path(__file__).resolve().parent
parts=json.loads((root/'order.json').read_text())
source=''.join((root/name).read_bytes().decode('utf8') for name in parts)
(root/'index.html').write_text(re.sub(r"'(?:data:[\w/]+;base64,)?\{\{(assets/[\w.-]+)\}\}'",lambda m:repr(m[1]),source),encoding='utf8')
files=[]
def embed(m):
    files.append(root/m[1])
    return f'assets16[{len(files)-1}]'
source=re.sub(r"'(?:data:[\w/]+;base64,)?\{\{(assets/[\w.-]+)\}\}'",embed,source)
assert '{{assets/' not in source
head,engine=source.split('<script>',1)
target=root/'Ghost-Circuit-R27AB.html'
with target.open('wb') as f:
    f.write(head.encode())
    f.write((root/'src/loader.html').read_bytes())
    for i,path in enumerate(files):
        mime='image/webp' if path.suffix=='.webp' else 'audio/mpeg'
        f.write(b'<script type="application/octet-stream">')
        f.write(base64.b64encode(path.read_bytes()))
        f.write(f'</script><script>cache16("{mime}",{len(files)})</script>\n'.encode())
    f.write(b'<script>')
    f.write(engine.encode())
print(target)
