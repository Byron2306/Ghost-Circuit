from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':1366,'height':768})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto((Path(__file__).resolve().parents[1]/'Ghost-Circuit-R20C.html').as_uri())
 p.wait_for_selector('nav button',timeout=60000)
 p.locator('nav button').first.click()
 p.keyboard.press('Escape')
 p.evaluate("Object.values(roleAudio18).forEach(a=>a.load())")
 p.wait_for_function("Object.values(roleAudio18).every(a=>Number.isFinite(a.duration))",timeout=30000)
 print(p.evaluate("""()=>{
 let log={}
 for(let [key,[a,start,end]] of cueIndex18){
  let n=key.split('|')[0],levels=levels17.get(a)
  if(!levels||start<0||end>a.duration+.03||!/[3-9]/.test(levels.slice(Math.ceil(start*20),Math.floor(end*20))))throw Error(key)
  log[n]=(log[n]||0)+1
 }
 for(let line of [...lines15.map(r=>r[2]),...shipLines[0]])if(!cueIndex18.has(key18(shipLines[0].includes(line)?'KESH':'SENNA',line)))throw Error(line)
 return log
 }"""))
 p.evaluate("""()=>{gain18.value=64;gain18.dispatchEvent(new Event('input'));talk([quote(0,0),quote(0,1),'SENNA|'+roleCues18.S0[0][2],'OTHER SENNA|'+roleCues18.S1[5][2],S15(0),'KESH|'+roleCues18.K2[0][2]],walk)}""")
 for i in range(6):
  p.wait_for_function("playing&&playing.readyState>=2&&!playing.paused&&signal17(shot17)>=3",timeout=6500)
  assert p.evaluate("playing.volume===.64&&playing.playbackRate===1&&playing.preservesPitch")
  print(p.evaluate('[speaker,playing.currentTime,playing.stopAt]'))
  if i==0:
   p.wait_for_function('!playing',timeout=8000)
   assert p.evaluate('signal17(shot17)===0')
  if i==1:
   p.evaluate("for(let i=0;i<8;i++)$('nav').children[1].click()")
   p.wait_for_timeout(650)
   assert p.evaluate('playing&&!playing.paused')
  p.keyboard.press('1')
 assert p.evaluate("mode==='walk'&&!playing")
 assert not errors,errors
