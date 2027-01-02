"""Exercise the real fullscreen API, keys and resize handling."""
import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 engine=os.getenv('BROWSER','chromium')
 b=getattr(w,engine).launch(executable_path=os.getenv('CHROME') if engine=='chromium' else None)
 p=b.new_page(viewport={'width':1280,'height':720})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(os.getenv('GAME_URL','http://127.0.0.1:8765/'),wait_until='domcontentloaded')
 E=p.evaluate
 p.wait_for_function("mode==='title'",timeout=60000)
 for size in [(1280,720),(1920,1080),(2560,1080),(3440,1440),(1024,576),(1366,768)]:
  p.set_viewport_size(dict(zip(('width','height'),size)))
  p.locator('#expand').click()
  p.wait_for_function("!!document.fullscreenElement && document.body.classList.contains('full75')",timeout=5000)
  for label,action in [('title','title()'),('opening','begin19(title)'),('talk','finish19();start()'),('walk','walk()'),('map','showMap()'),('battle','title();practice20()')]:
   E(action)
   p.wait_for_timeout(300)
   data=E("""()=>{
    const box=cv.getBoundingClientRect(),stage=stage16.getBoundingClientRect()
    const bad=[...document.querySelectorAll('main nav button,#expand')].filter(el=>{
     const r=el.getBoundingClientRect()
     return r.bottom>innerHeight+1||r.top<0||r.left<0||r.right>innerWidth+1||!r.width||
      !el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
    })
    return [mode,Math.abs(stage.width-box.width),Math.abs(stage.height-box.height),bad.map(el=>el.textContent),cv.width]
   }""")
   print(size,E('[innerWidth,innerHeight]'),data)
   assert E('!!document.fullscreenElement')
   if label=='map' and E('innerWidth<2*innerHeight'):
    assert data[0]=='map' and not data[3]
    continue
   assert data[0]==label and data[1]<2 and data[2]<2 and not data[3],data
   if label=='battle':E('end20()')
  p.keyboard.press('f')
  p.wait_for_function('!document.fullscreenElement&&!document.body.classList.contains("full75")')
 assert not errors,errors
 print('PASS',engine)
 b.close()
