import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ['CHROME'],args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--disable-accelerated-2d-canvas','--autoplay-policy=no-user-gesture-required'])
 p=b.new_page(viewport={'width':1024,'height':640})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(os.environ['GAME_URL'])
 p.wait_for_selector('nav button',timeout=10000)
 E=p.evaluate
 print(E("""()=>{music=false;quietNight();voices=true;open27();return [sovereign38.naturalWidth,mode,finalCues38.length]}"""))
 for i in range(24):
  ok=E("i=>{sceneT(i);drawT();return !!playing}",i)
  if not ok:print('subtitles',i)
  if i==21:
   p.wait_for_timeout(260)
   p.screenshot(path='/tmp/bowl38.jpg')
 E("""()=>{silence();voices=false;for(let i=0;i<duetsD.length;i++){
 entryH=i;for(let j=0;j<duetsD[i].length;j++){takeD(j,true);drawIntroD()}}
 for(let i=0;i<6;i++){voices=true;callout(i);if(!masters38.has(playing))throw Error(i)}
 silence();title()}""")
 print('hunts and calls',errors)
 assert not errors
 b.close()
