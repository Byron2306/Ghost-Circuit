"""Wall-clock browser soak with real media, no fast-forward or save edits."""
import os,time,sys,json
from playwright.sync_api import sync_playwright

engine=sys.argv[1]
seconds=int(os.getenv('SECONDS74','300'))
url=os.getenv('GAME_URL','http://127.0.0.1:8765/')
with sync_playwright() as w:
 b=getattr(w,engine).launch(executable_path=os.getenv('CHROME') if engine=='chromium' else None)
 p=b.new_page(viewport={'width':1280,'height':720})
 errors=[]
 p.on('crash',lambda _:errors.append('crash'))
 p.on('pageerror',lambda e:errors.append(str(e)))
 E=p.evaluate
 nav=p.locator('nav button').first
 def boot():
  start=time.monotonic()
  p.goto(url,wait_until='domcontentloaded')
  p.wait_for_function("mode==='title'",timeout=90000)
  print('ready',round(time.monotonic()-start,2))
 boot()
 E("""()=>{window.pulses74=0;window.gap74=0;let prev=performance.now()
 function pulse(now){gap74=Math.max(gap74,now-prev);prev=now;pulses74++;requestAnimationFrame(pulse)}
 requestAnimationFrame(pulse)}""")
 p.get_by_role('button',name='New shift').click()
 start=time.monotonic()
 p.wait_for_function("mode==='opening'")
 p.wait_for_timeout(3000)
 p.get_by_role('button',name='Pause').click()
 frozen=E('film19.time')
 p.wait_for_timeout(1700)
 assert E('film19.time')==frozen
 p.get_by_role('button',name='Resume').click()
 p.wait_for_function("mode==='talk'",timeout=90000)
 print('opening',round(time.monotonic()-start,1),E('film19===null'))
 for i in range(20):
  if E('mode')!='talk':break
  p.wait_for_timeout(3200)
  nav.click()
 print('field',E('[mode,zone,t,pool30.size]'))
 assert E("mode==='walk'")
 p.keyboard.down('ArrowRight')
 p.wait_for_timeout(380)
 p.keyboard.up('ArrowRight')
 p.wait_for_timeout(1400)
 assert E('!!read14(0,".auto")')
 stats=[]
 while time.monotonic()-start<seconds:
  i=len(stats)
  if i%4==0:p.set_viewport_size([{'width':390,'height':844},{'width':1280,'height':720},{'width':844,'height':390}][i//4%3])
  if i%6 in (1,2) and E("mode==='walk'||mode==='map'"):p.keyboard.press('m')
  p.wait_for_timeout(5000)
  row=E('[pulses74,Math.round(gap74),mode,t,pool30.size,frames16.size,document.querySelectorAll("*").length]')
  print(round(time.monotonic()-start),row)
  assert not errors,errors
  assert not stats or row[0]>stats[-1][0] and row[3]>stats[-1][3]
  stats.append(row)
 print('elapsed',round(time.monotonic()-start,1))
 for i in range(3):
  boot()
  p.get_by_role('button',name='Continue').click()
  p.wait_for_function("mode==='walk'")
  assert E('zone===0')
  E('title()')
  E('practice20(true)')
  p.wait_for_timeout(4200)
  assert E("mode==='battle'")
  E('end20()')
  assert E('!!read14(0,".auto")')
 assert not errors,errors
 print('PASS',engine,b.version)
 b.close()
