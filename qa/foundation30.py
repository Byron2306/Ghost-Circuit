"""Run from repository root against a local web build with Python Playwright."""
import json, os, time, statistics
from pathlib import Path
from playwright.sync_api import sync_playwright

fixtures={f.stem:json.loads(f.read_text()) for f in Path('tests/fixtures').glob('*.json')}
url=os.getenv('GAME_URL','http://localhost:8729/index.html')
with sync_playwright() as w:
 for engine in [w.chromium,w.firefox]:
  options=dict(executable_path=os.getenv('CHROME'),args=['--disable-dev-shm-usage','--disable-gpu','--disable-accelerated-2d-canvas','--js-flags=--max-old-space-size=192']) if engine==w.chromium else {}
  errors=[]
  times=[]
  for i in range(int(os.getenv('STARTS','10'))):
   if i:b.close()
   b=engine.launch(**options)
   p=b.new_page()
   p.on('pageerror',lambda e:errors.append(e.stack))
   start=time.monotonic()
   p.goto(url,wait_until='domcontentloaded')
   p.wait_for_function("document.querySelector('nav button') && mode==='title'",timeout=12000)
   times.append(time.monotonic()-start)
   assert not errors,errors
  print(engine.name,len(times),'fresh contexts, median seconds',round(statistics.median(times),3))
  E=p.evaluate
  E("""data=>{
   music=false;quietNight()
   function ok(v,m){if(!v)throw Error(m)}
   for(const [name,d] of Object.entries(data)){
    restore14(d)
    const b=bank14(flags)
    ok(write14()&&read14(b).equip.length===8&&read14(b).xp===d.xp,name)
   }
   localStorage.clear()
   const d=data['VI-both']
   restore14(d);write14();credits++;write14()
   ok(read14(0,'.old').credits===d.credits,'manual backup')
   X+=.01;safe30();ok(read14(0,'.auto').X===X,'position')
   credits++;checkpoint14()
   let k=key14(0,'.auto'),bad=JSON.parse(localStorage[k]);bad.xp++
   localStorage[k]=JSON.stringify(bad)
   ok(!read14(0,'.auto')&&read14(0,'.auto.old').X===X,'corruption')
   localStorage[key14(0)]='{'
   ok(newest14(0).X===X,'fallback')
   write14('.auto')
   const prev=localStorage[k],set=Storage.prototype.setItem
   Storage.prototype.setItem=function(key,val){if(key===k)throw Error('quota');set.call(this,key,val)}
   credits++;checkpoint14()
   Storage.prototype.setItem=set
   ok(localStorage[k]===prev&&toast14.includes('FAILED'),'quota')
   flags.signal29=true;enter29();map29(4);switch291();helm291.x+=.2;safe30()
   ok(read14(0,'.auto').deck.lead===1,'lead')
   const state=JSON.stringify(localStorage)
   rehearsal29();checkpoint14(true);safe30()
   ok(state===JSON.stringify(localStorage),'rehearsal')
  }""",fixtures)
  p.reload(wait_until='domcontentloaded')
  p.wait_for_selector('nav button')
  assert E("()=>{loadGame();return aboard291()&&cell29===4&&helm291.lead===1&&helm291.x===41.2}")
  print('restored deck and leader, fixtures',len(fixtures),'backup, corruption, quota, rehearsal OK')
  E("()=>{music=false;quietNight();window.base30=read14(0,'.auto')}")
  heap=[]
  if engine==w.chromium:cdp=p.context.new_cdp_session(p)
  for i in range(60):
   E("""i=>{
    restore14(base30);map29(i%7);draw29()
    exit29();conflict('',[1,2]);arrange16();arena16();fight()
    body16(team[0],100,180,48+i,i%3)
    body16(team[1],150,180,60+i,i%3)
    songs[i%songs.length].currentTime=1
   }""",i)
   p.wait_for_timeout(35)
   if i%10==9 and engine==w.chromium:
    cdp.send('HeapProfiler.collectGarbage')
    heap.append(round(cdp.send('Runtime.getHeapUsage')['usedSize']/1048576,2))
  stats=E('[frames16.size,pixels30,pool30.size]')
  print('60 transitions, frames / pixels / audio',stats,'post-GC JS MiB',heap)
  assert stats[0]<=96 and stats[1]<=2097152 and stats[2]<=8
  assert not errors,errors[:2]
  b.close()
