import os
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 p=b.new_page(viewport={'width':1280,'height':720})
 errors=[]
 p.on('pageerror',lambda e:(print(e),errors.append(str(e))))
 p.goto((Path(__file__).resolve().parents[1]/'Ghost-Circuit-R20C.html').as_uri())
 p.wait_for_selector('nav button',timeout=50000)
 def snap(n):
  p.wait_for_timeout(190)
  if os.getenv('SHOTS'):p.screenshot(path='/tmp/film19'+str(n)+'.png')
 p.click('#cinema19')
 p.wait_for_function("mode==='opening'&&theme19.currentTime>.5",timeout=5000)
 p.keyboard.press('Space')
 assert p.evaluate("film19.paused&&theme19.paused")
 for i in [4,10,17,25,29,31]:
  p.evaluate("s=>film19.time=s",i)
  snap(i)
 p.keyboard.press('Escape')
 assert p.evaluate("mode==='title'&&theme19.paused")
 p.locator('nav button').first.click()
 p.wait_for_function("theme19.currentTime>.4")
 p.click('#music')
 assert p.evaluate("theme19.muted")
 p.click('#music')
 p.evaluate('theme19.currentTime=35.4')
 p.wait_for_function("mode==='talk'&&speaker==='VEX'&&theme19.paused",timeout=5000)
 p.evaluate("zone=1;flags.started=false;postStory('ira')")
 p.wait_for_function('playing===roleAudio18.I9&&playing.currentTime>1')
 snap('ira')
 p.evaluate("talk([sol[0],ira[0]],walk)")
 snap('sol')
 p.evaluate("talk(['BIT|Recovered 35 credits.'],walk)")
 p.wait_for_function('playing===roleAudio18.B8&&!playing.paused')
 p.evaluate('title()')
 p.set_viewport_size({'width':390,'height':844})
 p.click('#cinema19')
 snap('phone')
 p.locator('nav button').first.click()
 assert p.evaluate("mode==='title'")
 assert not errors,errors
 print('opening, mute, skip, ending, family and pickups pass')
