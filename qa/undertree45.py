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
  p.screenshot(path='/tmp/hive45'+s+'.jpg')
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
 E("()=>{music=false;quietNight();voices=false;quick12()}")
 click('Individual choice')
 E('()=>{silence();shot17=null;flags.arr12=true;jump12(0);ward=2000}')
 legacy=E('pack30(snapshot14())')
 def route(x,y):
  return E("""([gx,gy])=>{
   let w=dive45,q=[[w.x,w.y,w.beat,[]]],seen=new Set
   for(let [x,y,b,p] of q){
    if(x===gx&&y===gy){
     for(let d of p){if(w.page)den45();step45(d)}
     if(w.x!==x||w.y!==y)throw Error('drift')
     return p.length
    }
    let id=[x,y,b%16].join()
    if(seen.has(id))continue
    seen.add(id)
    for(let d=0;d<5;d++){
     let u=x+[0,1,0,-1,0][d],v=y+[-1,0,1,0,0][d],a=floors45[w.i][v]?.[u]
     if(!a||a==='#'||d!==4&&(a==='+'&&b%2||a==='-'&&!(b%2)))continue
     if(v===2&&[b,b+1].some(beat=>beast45({beat})===u))continue
     q.push([u,v,b+1,[...p,d]])
    }
   }
   throw Error('no route '+w.i+' to '+gx+','+gy)
  }""",[x,y])
 for i,code in enumerate(['201','201','102','021','221','001']):
  E("i=>{jump12(i);field(0);index12()}",i)
  use('o_deep'+str(i))
  assert E('mode')=='burrow45',errors
  if i==0:
   shot('gate')
   p.keyboard.press('q')
   assert E('dive45.scan')
   p.keyboard.press('Space')
   assert E('dive45.beat')==1
  print(i,'rescue',route(0 if i%2 else 10,1),route(5,4))
  assert E('brood45(grove())')
  print(i,'records',route(0,0),route(10,0),route(5,0))
  assert E('seals45(grove())')==3
  if i==0:
   E("()=>{for(let i=0;i<3;i++)$('nav').children[0].click()}")
   click('Retry')
  E("code=>{for(let j of code)$('nav').children[j].click()}",code)
  assert E('saved45(grove())')
  if i==3:shot('memory')
  click('Back')
  click('Surface')
  E('restore14(parse30(pack30(snapshot14())))')
  assert E('saved45(grove())&&brood45(grove())')
 E("()=>{jump12(0);bridgeOpen31(4);bridge31.close()}")
 before=E('pack30(snapshot14())')
 for j in range(3):
  E('s=>restore14(parse30(s))',before)
  use('o_deep0')
  if j==2:shot('end')
  E("j=>$('nav').children[j].click()",j)
  after=E('[boost,kit,smoke]')
  E('restore14(parse30(pack30(snapshot14())))')
  assert E('flags.wake45')==j+1
  E('down45()')
  assert E('[boost,kit,smoke]')==after
  click('Surface')
 E('down45()')
 click('Channel 40')
 for i in range(6):click('Listen')
 click('Receiver')
 click('Hunt')
 click('Call it down')
 shot('fight')
 assert E('mission==="rootwatch"&&foes[1].n==="LISTENER"')
 print(E("""()=>{
  let f=foes[1],q=team[0]
  active=enemy=f;wild=f.kind;f.count=1;f.mark=true
  if(!forecast20(f).stopped)throw Error('forecast')
  specialHit(f,q,true,30)
  if(anim.name!=='DEAD AIR')throw Error('not interrupted')
  let energy=q.mp
  active=f;specialHit(f,q,true,30)
  if(q.mp!==energy-1)throw Error('energy')
  fight()
  leaveFight()
  return mode
 }"""))
 E("""()=>{
  for(let ending of ['door','cut','keep']){
   flags.ending12=ending;down45();answer45()
   for(let j=0;j<7;j++)$('nav').children[0].click()
   if(!$('b').textContent.includes('KESH')||!$('p').textContent)throw Error(ending)
  }
  delete flags.ending12
  down45()
 }""")
 click('Hunt')
 click('Call it down')
 print('Commands to win',E("""()=>{
   let turns=0
   for(let n=0;n<3000&&mode==='battle';n++){
    if(anim)anim.time=t-4
    tick(.1)
    if(active&&team.includes(active)){
     let eye=foes[1]
     let aim=foes.find(p=>p!==eye&&p.hp)||eye
     let counter=[0,4].includes(active.i)&&eye.hp&&eye.count%2&&!eye.mark&&!eye.pruned&&active.mp
     choose(counter?eye:aim)
     let patch=active.i===1&&active.mp&&team.some(p=>p.hp&&p.hp<95)
     use(counter||patch?1:0);turns++
    }
   }
   if(mode!=='win')throw Error(mode)
   return turns
 }"""))
 click('Continue')
 assert E('flags.watch45&&mode==="burrow45"')
 E('restore14(parse30(pack30(snapshot14())))')
 assert E('flags.watch45')
 assert E("()=>{let d=snapshot14();d.flags.young45=3;try{check14(d)}catch{return true}return false}")
 E('s=>restore14(parse30(s))',legacy)
 assert E('!flags.mercy45&&mode==="walk"')
 assert not errors,errors[:3]
 print('Six rescues, six memories, three endings, legacy and save validation passed.')
 b.close()
