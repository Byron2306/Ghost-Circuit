import json,os,time,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 p=b.new_page(viewport={'width':1366,'height':768})
 start=time.monotonic()
 p.goto(Path(sys.argv[1]).resolve().as_uri(),wait_until='domcontentloaded',timeout=90000)
 p.wait_for_selector('nav button',timeout=80000)
 perf={'chromium':b.version,'title_seconds':round(time.monotonic()-start,2)}
 p.evaluate("music=voices=fx=false")
 for reduced in (False,True):
  p.evaluate('v=>{reduce=v;title();begin19(title)}',reduced)
  for label,cmd in [('opening',''),('street','finish19();seed11(true);cityDock(4)'),('dialogue',"talk(['VEX|One','BIT|Two','SENNA|Three','KESH|Four','ATLAS|Five','ORRA|Six'],walk)"),('boss',"conflict('gmcourt',[38,39,37])")]:
   if cmd:p.evaluate(cmd)
   p.wait_for_timeout(150)
   perf[label+('-reduced' if reduced else '')]=p.evaluate("""async()=>{let d=[],last=performance.now();for(let i=0;i<36;i++){await new Promise(requestAnimationFrame);let now=performance.now();d.push(Math.round(now-last));last=now;if(mode==='talk'&&i%6===5&&i<35)$('nav button').click()}d.sort((a,b)=>a-b);return {median_ms:d[18],p95_ms:d[34],mode}}""")
   print(label,list(perf.values())[-1])
 p.evaluate("localStorage.clear()")
 Path('qa/reference-performance.json').write_text(json.dumps(perf,indent=2))
 s=Path('tests/campaign.js').read_text().replace('skip();let r=', 'skip();let events20=[],hp=new Map(team.map(u=>[u,u.hp]));let r=').replace('  t+=.05;tick(.05)','  for(let u of team){let delta=u.hp-hp.get(u);if(delta)events20.push({changes:[u.n+" "+delta]});hp.set(u,u.hp)};t+=.05;tick(.05)')
 r=p.evaluate(s)
 assert 'error' not in r,r.get('error')
 r.pop('files');Path('qa/reference-campaign.json').write_text(json.dumps(r,indent=1))
 print('reference fights',len(r['battles']))
