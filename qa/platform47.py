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
  p.screenshot(path='/tmp/pier47'+s+'.jpg')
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
 E("()=>{music=false;quietNight();voices=false;quick15()}")
 click('Release')
 E('()=>{silence();shot17=null;flags.enter15=true;jump15(0);ward=2000}')
 legacy=E('pack30(snapshot14())')
 def path(i,z):
  grid=E('([i,z])=>grid47({i},z)',[i,z])
  start=grid.index('S')
  steps=[]
  for k in ('BX' if not z else 'X'):
   queue=[(start,[])]
   seen=set()
   for u,s in queue:
    if u in seen:continue
    seen.add(u)
    if grid[u]==k:
     steps.extend(s)
     start=u
     break
    for j,d in enumerate([-9,1,9,-1]):
     v=u+d
     if 0<=v<45 and abs(v%9-u%9)<=1 and grid[v]!='#':queue.append((v,s+[j]))
   else:raise Exception((i,z,k))
  return steps
 for i in range(6):
  E('i=>{jump15(i);field(0);map15()}',i)
  use('m'+str(i)+'_booth')
  assert E('mode')=='echo47',errors
  if i in [0,3,5]:shot(str(i))
  click('Rain')
  click('Other ear')
  click('Booth')
  first=i%2
  click(['Rain','Copper'][first])
  click('Record here')
  if not i:
   p.keyboard.press('Space')
   p.keyboard.press('z')
   assert E('echo47.line.length')==1
   shot('maze')
  a,other=path(i,first),path(i,1-first)
  print(i,len(a),len(other))
  total=max(len(a),len(other))
  E('a=>a.forEach(advance47)',a+[4]*(total-len(a)))
  click('Play')
  if not i:
   E('n=>{for(let j=0;j<n;j++)advance47(4)}',total)
   click('Retry walk')
  E('b=>b.forEach(advance47)',other+[4]*(total-len(other)))
  assert E('done47(room15())&&paper47(room15())')
  click('Booth')
  click('Surface')
  E('restore14(parse30(pack30(snapshot14())))')
  assert E('done47(room15())&&paper47(room15())')
  E('shift15()')
  for z in range(2):
   E("""()=>{
    let [x,y]=seek47()
    navigate(x,y)
    if(!path.length)throw Error('no route '+[zone,x,y])
    while(path.length>1){[X,Y]=path.shift();if(!pass(X,Y))throw Error('wall')}
    walk();field(0);interact()
   }""")
   assert E('mode==="echo47"&&seek47()[3]')
   click('Reunion' if z else 'Trace')
   click('Surface')
   E('shift15()')
  assert E('trace47(room15())===3')
 E('()=>{jump15(0);bridgeOpen31(4);bridge31.close()}')
 before=E('pack30(snapshot14())')
 for i in range(3):
  E('s=>restore14(parse30(s))',before)
  use('m0_booth')
  E("i=>$('nav').children[i].click()",i)
  after=E('[boost,credits,kit]')
  E('restore14(parse30(pack30(snapshot14())))')
  assert E('flags.reply47')==i+1
  E('room47()')
  assert E('[boost,credits,kit]')==after
  click('Surface')
 E('room47()')
 click('Night school')
 for i in range(9):click('Next')
 click('Last train')
 click('Hunt')
 click('Show tickets')
 shot('fight')
 assert E("mission==='mindFare'&&foes[1].n==='INSPECTOR'")
 E("""()=>{
  let f=foes[1],q=team[0]
  active=enemy=f;wild=f.kind
  f.last47=f.hp;f.hp-=60;specialHit(f,q,true,35)
  if(f.hp!==f.max)throw Error('rewind')
  active=f;f.last47=f.hp;f.hp-=60;f.anchored=true
  specialHit(f,q,true,35)
  if(f.hp!==f.max-60||anim.name!=='LOST TICKET')throw Error('anchor')
  leaveFight();room47()
 }""")
 click('Hunt')
 click('Show tickets')
 print('Commands',E("""()=>{
  let n=0
  for(let k=0;k<4000&&mode==='battle';k++){
   if(anim)anim.time=t-4
   tick(.1)
   if(active&&team.includes(active)){
    let eye=foes[1]
    choose(foes.find(u=>u!==eye&&u.hp)||eye)
    if(active.i===3&&active.mp&&eye.hp&&!eye.anchored)powers15(active)[0][1]()
    else use(active.i===1&&active.mp&&team.some(u=>u.hp&&u.hp<105)?1:0)
    n++
   }
  }
  if(mode!=='win')throw Error(mode)
  return n
 }"""))
 click('Continue')
 assert E('flags.punch47&&mode==="echo47"')
 E('restore14(parse30(pack30(snapshot14())))')
 assert E('flags.punch47')
 assert E("()=>{let d=snapshot14();d.flags.paper47=3;try{check14(d)}catch{return true}return false}")
 E('s=>restore14(parse30(s))',legacy)
 assert E('!flags.sync47&&mode==="walk"')
 assert not errors,errors[:3]
 print('Six pairs, retries, all letters, endings, hunt and save validation passed')
 b.close()
