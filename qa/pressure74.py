"""Chromium lifecycle and cache eviction. Uses genuine browser pressure notifications."""
import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'))
 p=b.new_page()
 cd=p.context.new_cdp_session(p)
 errors=[]
 p.on('crash',lambda _:errors.append('crash'))
 p.on('pageerror',lambda e:errors.append(str(e)))
 E=p.evaluate
 # Headless shell keeps every tab visible. Inject the visibility transitions
 # while using Chromium's own critical memory notifications.
 def hide_and_return():
  E("""()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true})
   document.dispatchEvent(new Event('visibilitychange'))}""")
  p.wait_for_timeout(600)
  E("""()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))}""")
 def pressure():
  cd.send('Memory.simulatePressureNotification',{'level':'critical'})
 url=os.getenv('GAME_URL','http://127.0.0.1:8765/')
 p.goto(url,wait_until='domcontentloaded')
 pressure()
 p.wait_for_function("mode==='title'",timeout=65000)
 p.get_by_role('button',name='New shift').click()
 p.wait_for_function('film19?.time>0')
 hide_and_return()
 print('paused',E('[film19.paused,theme19.paused]'))
 assert E('film19.paused&&theme19.paused')
 p.get_by_role('button',name='Resume').click()
 p.wait_for_function('film19.time>1')
 p.get_by_role('button',name='Skip').click()
 for j in range(20):
  if E('mode')!='talk':break
  p.locator('nav button').first.click()
 assert E("mode==='walk'&&!!read14(0,'.auto')")
 for i in range(12):
  p.keyboard.down('ArrowRight')
  hide_and_return()
  assert not E('keys.arrowright')
  p.keyboard.up('ArrowRight')
  pressure()
  p.wait_for_timeout(750)
  before=E('t')
  p.wait_for_function('start=>t>start',arg=before,timeout=5000)
  assert E("mode==='walk'&&!!read14(0,'.auto')")
  assert not errors,errors
  print(i+1,cd.send('Memory.getDOMCounters'),round(cd.send('Runtime.getHeapUsage')['usedSize']/1048576,2))
 p.reload(wait_until='domcontentloaded')
 p.get_by_role('button',name='Continue').click(timeout=60000)
 p.wait_for_function("mode==='walk'")
 assert not errors,errors
 print('PASS')
 b.close()
