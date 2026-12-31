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
 def click(s):
  p.locator("nav button").filter(has_text=s).first.click(timeout=1800)
 def shot(s):
  p.wait_for_timeout(150)
  p.screenshot(path='/tmp/city44'+s+'.jpg')
 def use(key):
  E("""key=>{
   const q=visible().find(p=>p[3]===key)
   if(!q)throw Error('Missing '+key)
   navigate(q[0],q[1],q)
   if(!path.length&&dist(here(),q)>1.65)throw Error('No route '+key)
   while(path.length){[X,Y]=path.shift();if(!pass(X,Y))throw Error('wall')}
   if(dist(here(),q)>1.65)throw Error('Gap '+key)
   walk();field(0);interact()
  }""",key)
 E("()=>{music=false;quietNight();voices=false;seed11(true);shot17=null;silence();cityDock(7)}")
 for z in [7,0,1,2,3,5,6,8,4]:
  E("z=>{cityDock(z);field(0);map11()}",z)
  assert E("visible()[0][3]")=='ward44_'+str(z)
  use('ward44_'+str(z))
  print(z,E('[mode,X,Y]'),errors[:3])
  assert E('mode')=='civic44'
  if z==7:
   shot('first')
   p.keyboard.press('ArrowUp')
   assert E('near44()')==3
   p.keyboard.press('e')
   assert E('room44.page')
   click('Back')
  for k in [0,1,2]:
   p.locator('nav button').nth(k+1).click()
   click('Back')
  click('Relay')
  if z==7:
   click('02:00')
   assert E('heat27(flags)')==1
   click('Retry')
  p.locator('nav button').nth([2,0,2,1,1,0,2,1,0][z]).click()
  click(['Root Choir','Iron Union','Free Echoes'][z%3])
  assert E('owner44(district())')==z%3
  click('Street')
  if z==7:
   shot('freed')
   E('restore14(parse30(pack30(snapshot14())))')
   assert E('owner44(7)')==1
 E('()=>{hub11();grid11()}')
 shot('tram')
 E('()=>{cityDock(4);bridgeOpen31(4);bridge31.close()}')
 use('ward44_4')
 click('Relay')
 click('Nine Voices')
 E('restore14(parse30(pack30(snapshot14())))')
 assert E('[count44(),flags.law44,votes44()]')==[9,4,[3,3,3]]
 E("()=>{journal11()}")
 click("Night Census")
 click("Last Dispatch")
 assert E("district()===7&&path.length>0")
 assert E("""()=>{let d=snapshot14();d.flags.seat44_0=2;try{check14(d)}catch{return true}return false}""")
 assert E("Math.max(...wards.map((_,z)=>points[z+13].length))")<=14
 assert not errors,errors[:3]
 print('Nine venues, case resolutions, heat, council and save round trips passed')
 b.close()
