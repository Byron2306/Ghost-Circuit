import json
from pathlib import Path
def run(p):
 r=p.evaluate(Path('tests/campaign.js').read_text())
 if 'error' in r:raise ValueError(r)
 folder=Path('tests/fixtures');folder.mkdir(exist_ok=True)
 for name,d in r.pop('files').items():(folder/(name+'.json')).write_text(json.dumps(d))
 Path('tests/campaign-report.json').write_text(json.dumps(r,indent=1))
 print(len(r['battles']),r['steps'],r['back'])
if 'p' in globals():run(p)
