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
  p.screenshot(path='/tmp/chapel46'+s+'.jpg')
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
 E("()=>{music=false;quietNight();voices=false;quick13()}")
 click('Plant the door')
 E('()=>{silence();shot17=null;flags.enter13=true;go13(0);ward=2000}')
 legacy=E('pack30(snapshot14())')
 for i in range(7):
  E("i=>{go13(i);field(0);map13()}",i)
  use('c'+str(i)+'_crypt')
  assert E('mode')=='vespers46',errors
  if i in [0,2,5]:shot(str(i))
  click('Commune')
  click('Technomancy')
  if i==0:
   p.keyboard.press('e')
   click('Undo')
   shot('board')
  print(i,E("""()=>{
   let w=rite46,[path,spur]=cells46[w.i].slice(8),need=Array(25).fill(0)
   if(flow46(w).has(w.goal)&&!someRed46(w,flow46(w)))throw Error('free solve')
   for(let a of [path,spur])for(let j=1;j<a.length;j++){
    let p=a[j-1],q=a[j],d=cross46.indexOf(q-p)
    if(beside46(p,d)!==q)throw Error('broken path')
    need[p]|=1<<d;need[q]|=1<<((d+2)%4)
   }
   for(let p=0;p<25;p++)if(need[p]&&!w.fixed(p)){
    for(let k=0;k<4&&w.tiles[p]!==need[p];k++)rotate46(p)
    if(w.tiles[p]!==need[p])throw Error('wrong tile')
   }
   let s=flow46(w)
   if(someRed46(w,s)||!s.has(w.goal)||!s.has(w.blue))throw Error('circuit '+[...s])
   return w.log.length
  }"""))
  click('Test')
  assert E('heard46(aisle())&&lit46(aisle())')
  cash=E('credits')
  click('Resume')
  click('Test')
  assert E('credits')==cash
  click('Chapel')
  click('Testimony')
  click('Orra')
  click('Chapel')
  click('Surface')
  E('restore14(parse30(pack30(snapshot14())))')
  assert E('heard46(aisle())')
  E("""()=>{let [x,y]=stray46[aisle()]
   navigate(x,y)
   if(!path.length)throw Error('No parish route '+aisle())
   while(path.length>1){[X,Y]=path.shift();if(!pass(X,Y))throw Error('blocked')}
   walk();field(0);interact()
  }""")
  assert E("found46(aisle())&&mode==='vespers46'")
  click('Roll call')
  click('Service lift')
  p.locator('nav button').nth(i).click()
  assert E("mode==='walk'&&pass(X,Y)&&aisle()") == i
 assert E('flags.strays46===127')
 E('()=>{go13(0);bridgeOpen31(4);bridge31.close()}')
 before=E('pack30(snapshot14())')
 for i in range(3):
  E('s=>restore14(parse30(s))',before)
  use('c0_crypt')
  E("i=>$('nav').children[i].click()",i)
  after=E('[boost,credits,kit]')
  E('restore14(parse30(pack30(snapshot14())))')
  assert E('flags.hour46')==i+1
  E('go46()')
  assert E('[boost,credits,kit]')==after
  click('Surface')
 E('go46()')
 click('Orra’s vigil')
 for i in range(7):click('Next')
 click('Midnight')
 click('Hunt')
 click('Refuse payment')
 shot('fight')
 assert E("mission==='tithe46'&&foes[1].n==='THE TITHE'")
 E("""()=>{
   flags.god0=flags.god1=flags.god2='Free'
   let p=team.find(u=>u.i===2),f=foes[1],q=team[1]
   if(!p)throw Error('Orra missing')
   q.hp=1;active=p;invoke13(p,0,2,false)
   if(q.hp!==86||!f.rest)throw Error('Systole')
   active=enemy=f;wild=f.kind;f.count=1
   if(!forecast20(f).stopped)throw Error('unblocked')
   specialHit(f,q,true,30)
   if(anim.name!=='REFUSED')throw Error('refusal')
   foes[0].hp=0;active=f;specialHit(f,q,true,30)
   if(!foes[0].hp)throw Error('revive')
   f.guard=true;p.mp=3;active=p;invoke13(p,1,2,false)
   if(f.guard||!f.mark)throw Error('Vigil')
   let prev=f.hp;p.mp=3;active=p;invoke13(p,2,2,false)
   if(prev-f.hp!==122+power(2))throw Error('Cantor')
   leaveFight();go46()
 }""")
 click('Hunt')
 click('Refuse payment')
 print('Commands',E("""()=>{
  let n=0
  for(let k=0;k<4000&&mode==='battle';k++){
   if(anim)anim.time=t-4
   tick(.1)
   if(active&&team.includes(active)){
    let eye=foes[1]
    choose(eye.hp?eye:alive()[0])
    let patch=active.i===1&&active.mp&&team.some(u=>u.hp&&u.hp<108)
    use(patch||active.i===0&&active.mp&&eye.hp&&eye.count%2&&!eye.mark?1:0)
    n++
   }
  }
  if(mode!=='win')throw Error(mode)
  return n
 }"""))
 click('Continue')
 assert E('flags.idol46&&mode==="vespers46"')
 E('restore14(parse30(pack30(snapshot14())))')
 assert E('flags.idol46')
 assert E("()=>{let d=snapshot14();d.flags.voices46=3;try{check14(d)}catch{return true}return false}")
 E('s=>restore14(parse30(s))',legacy)
 assert E('!flags.lamps46&&mode==="walk"')
 assert not errors,errors[:3]
 print('Seven chapels, invocations, midnight, hunt and save validation passed')
 b.close()
