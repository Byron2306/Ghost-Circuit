"""Check final cut boundaries in decoded audio. Run at the repository root."""
import json
import subprocess
from pathlib import Path
import numpy as np

rate=24000
total=0
for line in Path('src/cast78.js').read_text().splitlines():
    if not line.startswith('cast78(audio20('):
        continue
    path,body=line.split('{{',1)[1].split("}}'),",1)
    raw,env=body.rsplit(",'",1)
    rows=json.loads(raw)
    audio=np.frombuffer(subprocess.check_output([
        'ffmpeg','-loglevel','error','-i',path,'-ar',str(rate),
        '-ac','1','-f','f32le','-']),dtype='<f4')
    assert abs(len(env[:-2])/20-len(audio)/rate)<.15,path
    last=0
    for actor,msg,a,b in rows:
        segment=audio[round(rate*a):round(rate*b)]
        assert last<=a<b<=len(audio)/rate+.001,(path,msg)
        assert np.max(abs(segment))>.01,(path,msg)
        assert max(np.max(abs(segment[:120])),np.max(abs(segment[-120:])))<.015,(path,msg)
        last=b
    total+=len(rows)
    print(path,len(rows))
assert total==684,total
