import os
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-accelerated-2d-canvas','--js-flags=--max-old-space-size=280','--disable-gpu','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
 p=b.new_page(viewport={'width':720,'height':480})
 errors=[]
 p.on('pageerror',lambda e:(errors.append(str(e)),print(e.stack)))
 p.goto(os.getenv('GAME_URL','http://127.0.0.1:8765/'))
 p.wait_for_selector('nav button',timeout=20000)
 E=p.evaluate
 total=E("""()=>{
  voices=true;music=fx=false
  if(crossingCues57.length!==64)throw Error('bank')
  return crossingCues57.length
 }""")
 for i in range(total):
  E("""i=>{
   const [who,line,a,b]=crossingCues57[i]
   if(who==='MOTHER'||line.startsWith('There are two cups'))story29([[0,who,line]],walk)
   else talk([who+'|'+line],walk)
   if(playing!==crossingBank57||playing.stopAt!==b)throw Error('missing '+line)
   if(!/[1-9]/.test(levels17.get(playing).slice(a*20,b*20)))throw Error('mouth')
  }""",i)
  p.wait_for_function('i=>playing===crossingBank57&&!playing.paused&&playing.currentTime>crossingCues57[i][2]+.025&&playing.currentTime<playing.stopAt',arg=i,timeout=6500)
 E("""()=>{const b=[...$('nav').children].find(a=>a.textContent.includes('Replay'));b.click();if(playing!==crossingBank57)throw Error('replay');silence();voices=false;story29([[0,...crossingCues57.at(-1)]],walk);if(playing)throw Error('mute')}""")
 assert not errors,errors
 print(total,'voice cues, seek, envelopes, coda replay and mute passed')
 b.close()
