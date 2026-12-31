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
 E("()=>{start();music=false;quietNight();voices=false;change(1);ward=20000}")
 def use(key):
  E("""key=>{
   const q=visible().find(p=>p[3]===key)
   if(!q)throw Error('Missing '+key)
   navigate(q[0],q[1])
   if(!path.length&&dist(here(),q)>1.65)throw Error('No route '+key)
   while(path.length){[X,Y]=path.shift();if(!pass(X,Y))throw Error('wall')}
   if(dist(here(),q)>1.65)throw Error('unreachable')
   X=q[0];Y=q[1];walk();field(0);interact()
  }""",key)
 def click(s):
  p.locator('nav button').filter(has_text=s).first.click(timeout=1500)
 def save(i):
  E('restore14(parse30(pack30(snapshot14())))')
  assert E('room33()')==i
  assert E("place33(snapshot14().zone,snapshot14().annex||0)===venues33[room33()]")
  p.wait_for_timeout(100)
  p.screenshot(path='/tmp/room'+str(i)+'.jpg')
 def back(key):
  use(key);click('Back')
 for i,q in enumerate([6,7,'sxSite0','sxSite1']):
  use(q);save(i)
  if i==0:back('sxSlip');back('sxSoup')
  if i==1:back('sxWard');back('sxCot');back('sxCot')
  if i==2:back('sxTape');back('sxDesk')
  if i==3:
   use('sxTicket');click('Ward');click('Retry');click('Soup');click('Ward');click('Tape');click('Back')
   before=E('[credits,ward]');back('sxTicket');assert E('[credits,ward]')==before
  use('exit')
  assert E('zone===1&&dist(here(),doors33['+str(i)+'])<=1')
 print('rooms, exits, restores, ticket OK')
 use('sxSite1')
 for i,s in enumerate(['Relay','Temple','Hollow','Pier']):
  use('sxRail');click(s);assert E('zone')==i+2
  use("sxTrace"+str(i));click("Follow trail");assert E("path.length>0")
  use('sxSite'+str(i+2));p.wait_for_timeout(90)
  p.screenshot(path='/tmp/site'+str(i)+'.jpg')
  click('Return');use('lift');click('Last Tram');assert E('room33()')==3
 use('exit');use('sxSite0')
 data=E('snapshot14()')
 for j,choice in enumerate(['Broadcast','Private']):
  E('d=>restore14(d)',data)
  use('sxDesk');click('KNOCK');click('Rewind');click('HISS');click('CHIME');click('KNOCK');click(choice);click('Back')
  assert E('flags.radio33')==j+1
  before=E('[credits,ward,kit]');back('sxDesk');assert E('[credits,ward,kit]')==before
  save(2)
 E('()=>{bridgeOpen31(4);bridge31.close()}')
 E("""()=>{walk();X=10;Y=9;walk();const r=cv.getBoundingClientRect();cv.onpointerdown({clientX:r.left+r.width/2,clientY:r.top+r.height*.98});if(zone!==1)throw Error("sign");change(6);const old=snapshot14();delete old.annex;old.Y=3;restore14(old);if(room33()!==0||Y!==5)throw Error("old save");for(const annex of [-1,1,4,"2"]){let rejected=false;try{check14({...old,annex})}catch{rejected=true}if(!rejected)throw Error("invalid room")}}""")
 assert not errors,errors
 print('four sites, tram, choices, repeat lockout OK')
 b.close()
