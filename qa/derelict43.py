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
  p.screenshot(path='/tmp/ark43'+s+'.jpg')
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
 def inspect(i):
  use('ark43_'+str(i))
  assert E('mode')=='archive43',i
 E("()=>{music=false;quietNight();voices=false;preview10()}")
 click('Derelict Ark')
 E('()=>{ward=2000;bridgeOpen31(4);bridge31.close()}')
 shot('walk')
 E('showMap()')
 click('Suit 17')
 assert E('path.length>0')
 E('walk()')
 E('''()=>{for(let z of [8,9,10]){
  dock(z,36,45)
  for(const pt of points[z]){
   path=[];navigate(pt[0],pt[1]);if(!path.length&&dist(pt,here())>1.65)throw Error(pt[3])
  }
 }dock(8,36,46)}''')
 inspect(3);click('Return')
 for i in [1,0]:inspect(i);click('Return')
 inspect(2);click('Clock out');click('day');click('Try again');click('night · 17');click('Return')
 print('hangar OK')
 use('garden')
 for i in [7,5,4]:
  inspect(i)
  if i==7:click('Turn away')
  click('Return')
 inspect(6);shot('lung');click('Wake');click('Water');click('Try again');click('Vent');click('Water');click('Song');click('Return')
 use('back');use('bridge')
 for i in [9,11,8]:
  inspect(i);click('Return')
 inspect(10);click('Compare');click('03.14');click('Return')
 assert E('flags.find43===4095&&flags.channel43&&flags.lung43&&flags.shift43')
 use('down')
 print('all 12 sites, puzzles and lifts OK')
 saved=E('pack30(snapshot14())')
 for n,choice in enumerate(['Offer','Seal the car']):
  E('s=>restore14(parse30(s))',saved)
  inspect(3);click('Open carriage');shot('hunt')
  if not n:
   for k in 'wwdd':p.keyboard.press(k)
   assert E('mode')=='archive43'
   shot('caught');click('Retry')
  E("""()=>{for(let d of '00003331124211100111332222332')+d===4?bell43():step43(+d)}""")
  click(choice);click('Return')
  assert E('flags.end43')==n+1
  amount=E('credits')
  inspect(3);click('Return')
  assert E('credits')==amount
  E("""b=>{Object.assign(flags,{verdict:b?'names':'silence',rescued:true,atlas:true,kesh:true});dock(12,36,45)}""",n)
  use('shadow43');click('Return');use('shadow43');click('Return')
  assert E('credits')==amount+90
  E('restore14(parse30(pack30(snapshot14())))')
 assert E('!localStorage.getItem(key14(0,".auto"))')
 E('()=>{preview10()}')
 click('Derelict Ark');click('Resume')
 assert E('flags.end43===2')
 E('''()=>{const old=snapshot14();old.zone=8;old.X=36;old.Y=46;old.flags={boarded:true};restore14(old);if(mode!=='walk'||flags.find43)throw Error('legacy')
 for(const r of [{end43:1},{find43:4096},{lung43:true},{echo43:true}]){
 let rejected=false;try{check14({...old,flags:r})}catch{rejected=true}if(!rejected)throw Error('invalid flags')
 }
 reduce=true;field(0)}''')
 print('classic destinations, slot isolation, legacy save, invalid flags OK')
 assert not errors,errors
 print('reload, failed chase, retry, both endings, both Choir routes and repeat rewards OK')
 b.close()
