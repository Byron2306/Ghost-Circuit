import os,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required'])
 p=b.new_page()
 errors=[]
 p.on("pageerror",lambda e: errors.append(str(e)))
 p.goto(sys.argv[1],wait_until='domcontentloaded')
 p.wait_for_selector('nav button',timeout=60000)
 def check(js,test):
  p.evaluate("()=>{"+js+"}")
  try:p.wait_for_function(test,timeout=6500)
  except Exception:
   print(errors[:4],p.evaluate('[mode,current,songs[current]?.src,songs[current]?.error?.message,night.error?.message,playing?.src]'));raise
  print(js,'OK',flush=True)
 check('title()','night.currentTime>0')
 for i in range(8):
  check(f'selectHero({i})',f'current===crew28[{i}]&&songs[current].currentTime>0')
 check('title();practice20(true)','current===fight28&&songs[current].currentTime>0')
 for i in range(6):
  check(f'title();enterE({i})','current==='+('boss28' if i!=5 else 'final28')+'&&songs[current].currentTime>0')
 check('songs[current].currentTime=62','current===phase28&&songs[current].currentTime>0')
 check('split15()','current===remember28&&songs[current].currentTime>0')
 check('title();open22();cabin22(0)','current===crew28[0]&&songs[current].currentTime>0')
 check('silence();deck22();preview22=false;flags.arc22_0=3;wait28=0;quiet28=10','current===lullaby28&&songs[current].currentTime>0&&humming28?.currentTime>0')
 check('cabin22(1)','!humming28&&current===crew28[1]')
 check("document.querySelector('#music').click()","!music&&songs.every(a=>a.paused)&&night.paused")
 assert not errors,errors[:4]
