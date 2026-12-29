from pathlib import Path
import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':1280,'height':720})
 errors=[]
 p.on('pageerror',lambda e: (print(e),errors.append(str(e))))
 p.goto((Path(__file__).resolve().parents[1]/'Ghost-Circuit-R20C.html').as_uri())
 p.wait_for_selector('nav button',timeout=30000)
 p.locator('nav button').first.click()
 p.keyboard.press('Escape')
 def snap(i):
  p.wait_for_timeout(420)
  if os.getenv('SHOTS'):p.screenshot(path='/tmp/show'+str(i)+'.png')
 snap(0)
 print(p.evaluate('[speaker,playing?.currentTime,shot17.partner]'))
 p.keyboard.press('1');p.keyboard.press('1');snap(1)
 assert p.evaluate("speaker==='BIT'&&playing===cast[0]")
 p.evaluate("talk(['VEX|'+reels17.VEX[1][0][2],'BIT|'+reels17.BIT[1][1][2]],walk)")
 p.wait_for_function("playing===reels17.VEX[0]&&playing.currentTime>0.6")
 p.keyboard.press('2')
 p.keyboard.press('3')
 p.wait_for_function("speaker==='BIT'&&playing===reels17.BIT[0]",timeout=12000)
 p.locator('#voices').click()
 assert p.evaluate("!playing")
 p.keyboard.press('1')
 for i,n in enumerate(['ORRA','SENNA','KESH','ATLAS','MOTHER','DISPATCH','OTHER SENNA','REGISTRAR','MAKER']):
  p.evaluate("n=>talk([n+'|Hello there.','VEX|See you soon.'],walk)",n)
  snap(i+2)
 p.set_viewport_size({'width':390,'height':844})
 p.evaluate("start()")
 snap(12)
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
 assert not errors,errors
 print("Pass")
