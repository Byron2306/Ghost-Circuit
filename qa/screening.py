import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.firefox.launch(firefox_user_prefs={'media.autoplay.default':0}) if os.getenv('FIREFOX') else w.chromium.launch(executable_path=os.environ['CHROME'],args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--disable-accelerated-2d-canvas','--autoplay-policy=no-user-gesture-required'])
 p=b.new_page(viewport={'width':960,'height':600})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(os.environ['GAME_URL'])
 p.wait_for_selector('nav button')
 E=p.evaluate
 p.click('#assist31')
 E("()=>{voices=true;window.before32=JSON.stringify(localStorage)}")
 for j,label in enumerate(E('reels32.map(r=>r[0])')):
  p.get_by_role('button',name=label,exact=True).click(timeout=3500)
  p.wait_for_function("shot17?.status==='VOICE'",timeout=5000)
  print(label,E('shot17.total'))
  E('auto17=false')
  for i in range(E('shot17.total')):
   if i:E('shot17.advance()')
   if os.getenv("TRACE"):print(E("[shot17.index,shot17.name,shot17.status,playing?.currentTime,playing?.stopAt]"))
   p.wait_for_function("shot17?.status==='VOICE'",timeout=5000)
   assert E('!!playing'),E('shot17.msg')
   E('()=>{shot17.born=t-1;scene()}')
   if os.getenv('SHOTS') and (i==0 or j==0 and i in (3,9,10)):
    p.wait_for_timeout(270)
    p.screenshot(path=f'/tmp/reel{j}-{i}.jpg')
  p.get_by_text('4 Exit reel',exact=True).click()
  assert E("mode==='title'&&bridge31.open&&!aboard22&&!preview22&&!shot17&&!playing")
  assert E('before32===JSON.stringify(localStorage)')
 assert not errors,errors
 b.close()
