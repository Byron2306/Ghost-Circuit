import os
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--disable-software-rasterizer','--disable-accelerated-2d-canvas','--js-flags=--max-old-space-size=192'])
 p=b.new_page(viewport={'width':1366,'height':768})
 errors=[]
 p.on('pageerror',lambda e:(errors.append(str(e)),print('ERROR',str(e)[:120])) if len(errors)<6 else None)
 p.goto((Path(__file__).resolve().parents[1]/'Ghost-Circuit-R20C.html').as_uri())
 p.wait_for_selector('nav button',timeout=45000)
 def snap(n):
  p.wait_for_timeout(220);p.screenshot(path='pc'+str(n)+'.png')
 def info():
  return p.evaluate("""()=>[mode,zone,margin16,...['body','#stage','canvas','section','p','nav'].map(n=>{let a=$(n);return [a.clientWidth,a.clientHeight,a.scrollHeight-a.clientHeight,a.scrollWidth-a.clientWidth]})]""")
 snap('title');print(info())
 p.click('#expand');p.wait_for_timeout(400);print('full',p.evaluate('!!document.fullscreenElement'));p.keyboard.press('f')
 p.locator('nav button').nth(2).click();p.wait_for_timeout(600)
 print('voice',p.evaluate('[playing===vex,vex.currentTime,vex.duration,vex.paused,vex.playbackRate]'))
 p.evaluate('start();walk()');snap('map');print(info())
 p.mouse.click(775,292);p.wait_for_timeout(500);print('movement',p.evaluate('[X,Y]'))
 p.evaluate("""()=>{Object.assign(flags,{orra:true,senn:true,kesh:true,atlas:true});window.scenario=(z,ids,order=[0,1,2,3])=>{flags.order=order;zone=z;conflict('',ids);for(let i=0;i<50&&!active;i++)tick(.05)}}""")
 for z,ids in [(0,[0,1,2]),(9,[12,13,14]),(12,[17,20]),(14,[24,25,30]),(22,[46,48,55]),(29,[58,68,63]),(35,[72,83,74])]:
  p.evaluate("([z,ids])=>scenario(z,ids,z%2?[4,5,3,0]:[0,1,2,3])",[z,ids])
  snap(z);print(info())
 p.evaluate("()=>{zone=5;wild=null;mission='';pending=[];battle(3)}");snap('boss')
 p.evaluate("title()")
 for width,height in [(1920,1080),(2560,1440),(1280,720),(1024,768),(960,540),(390,844),(844,390)]:
  p.set_viewport_size(dict(width=width,height=height));p.wait_for_timeout(180)
  print(width,info())
  if width in [390,960]:snap('s'+str(width))
 assert not errors,errors
