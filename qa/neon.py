import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ['CHROME'],args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--disable-accelerated-2d-canvas','--autoplay-policy=no-user-gesture-required'])
 p=b.new_page(viewport={'width':1024,'height':640})
 p.set_default_timeout(10000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(os.environ['GAME_URL'])
 p.wait_for_selector('nav button')
 E=p.evaluate
 E("()=>{start();music=false;quietNight();voices=true;change(1)}")
 def visit(i):
  E("""i=>{const [a,b]=grid33[i];navigate(a,b);if(!path.length&&dist([a,b],here())>1)throw Error('path');X=a;Y=b;walk();field(0);interact()}""",i)
 def click(label):
  p.locator("nav button").filter(has_text=label).first.click(timeout=2000)
 def line():
  p.wait_for_function("shot17?.status==='VOICE'",timeout=5000)
  print(E('shot17.msg'))
  E('shot17.advance()')
 visit(0)
 line();line();click('Return')
 visit(2);click('Cut Blue');line()
 assert E('state33()')==1
 visit(1);click('Scan');assert '72' in E("$('p').textContent");click('Cut Blue');line()
 visit(1);click('Cut Amber')
 assert E('state33()')==2
 E('restore14(check14(snapshot14()))')
 assert E('state33()')==2
 visit(2);click('Cut Blue')
 before=E('[credits,kit]')
 visit(3);click('Cut Amber');line();line();click('Return')
 visit(3);click('Return')
 assert E('[credits,kit,state33()]')==[before[0]+160,before[1]+2,4]
 E('()=>{X=36;Y=48;walk();field(0);check14(snapshot14())}')
 p.screenshot(path='/tmp/street40.jpg')
 assert not errors,errors
 b.close()
