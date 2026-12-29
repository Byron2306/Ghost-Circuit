from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':1100,'height':650})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto((Path(__file__).resolve().parents[1]/'Ghost-Circuit-R20C.html').as_uri())
 p.wait_for_selector('nav button',timeout=50000)
 p.locator('nav button').first.click()
 p.keyboard.press('Escape')
 p.evaluate("""()=>{window.linesTest=['VEX|'+cuts16[0][2],'ORRA|You have her pulse. I can hear it through the steel.','SENNA|'+speech14[0][2],'BIT|'+reels17.BIT[1][0][2],quote(0,1),quote(1,0),mum(0),'DISPATCH|Cab Seven, your next fare is waiting. Pickup at Pier Nine.'];talk(linesTest,walk)}""")
 for i in range(8):
  p.wait_for_function('playing&&!playing.paused&&playing.readyState>=2&&levels17.has(playing)&&signal17(shot17)>=4',timeout=6000)
  print(p.evaluate('[speaker,shot17.partner,playing.currentTime]'))
  p.keyboard.press('1')
 p.evaluate("talk(['SENNA|A short test.','ORRA|Listen.'],walk)")
 p.wait_for_timeout(250)
 assert p.evaluate('!playing')
 p.keyboard.press('1');p.keyboard.press('1')
 assert p.evaluate("!playing&&mode==='walk'")
 assert not errors, errors
