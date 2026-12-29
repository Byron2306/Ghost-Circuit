from pathlib import Path
import json
def routes(p):
 checks=p.evaluate(Path('qa/break.js').read_text())
 result={'checks':checks,'runs':[]}
 script=Path('tests/campaign.js').read_text()
 for branch in (0,1):
  for pair in (False,True):
   body=script.split('chapter=2;')[0].split("v('boss');pick();fight();")[0]
   body=body.replace("v('relay');pick();skip()",f"v('relay');pick({branch});if(mode==='battle')fight();skip()")
   body=body.replace('   pick(a.mp', "   if("+str(pair).lower()+"&&firstB&&!availabilityB()){previewB();confirmB();continue}\n   pick(a.mp")
   body+="""v('boss');pick();fight();return {mode,route,damage:battles.at(-1).damage,time:battles.at(-1).duration,pair:events20.filter(x=>x.action==='RETURN FARE').length,interrupts:events20.filter(x=>x.action==='INTERRUPTED').length}
   }catch(e){return {error:String(e),mode,zone}}}"""
   r=p.evaluate(body)
   print(r)
   assert r.get('route')==['hack','fight'][branch] and r['mode']=='choice' and bool(r['pair'])==pair,r
   result['runs'].append(r)
 Path('qa/first-break.json').write_text(json.dumps(result,indent=2))
 print(len(checks),'checks passed')
if 'p' in globals():routes(p)
