import os
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-accelerated-2d-canvas','--js-flags=--max-old-space-size=280','--disable-gpu','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
 p=b.new_page(viewport={'width':720,'height':480})
 errors=[]
 p.on('pageerror',lambda e:(errors.append(str(e)),print(e.stack)))
 url=os.getenv('GAME_URL')
 if not url:
  from tempfile import TemporaryDirectory
  from zipfile import ZipFile
  folder=TemporaryDirectory(dir=Path.cwd())
  with ZipFile('Ghost-Circuit-R38D-No-Passenger-Left-Behind-offline.zip') as z:z.extractall(folder.name)
  url=(Path(folder.name)/'index.html').as_uri()
 p.goto(url,wait_until='domcontentloaded')
 p.wait_for_selector('nav button',timeout=30000)
 E=p.evaluate
 def press(label):
  if E('s=>aboard291()&&places29.includes(s)',label):press('Deck map')
  E("""label=>{const a=[...document.querySelectorAll("nav button")];let q=a.find(b=>b.textContent.endsWith(label));if(!q||q.disabled)throw Error(label+' '+a.map(b=>b.textContent));q.click();if(mode==='ark29')draw29()}""",label)
  E("""()=>{for(let j=0;j<600&&aboard291()&&route291.length;j++)move291(.05)}""")
  if label=='Chapter VII' and E("page29==='story'"):
   p.wait_for_function('playing===speech291&&!playing.muted&&playing.currentTime>lines291[document.querySelector("p").textContent][0]&&playing.currentTime<playing.stopAt',timeout=4500)
  if label=='Skip scene' and E("aboard291()&&cell29===0"):
   p.wait_for_timeout(60)
   if os.getenv("SHOT"):p.screenshot(path="/tmp/deck291.png")
 def go(s):
  for label in s.split('/'):press(label)
 E('window.preSave=JSON.stringify(localStorage)')
 go('Archives/Chapter practice/Chapter VII/Skip scene/Awake preview/Skip scene/Listen/Kin/Deck/Title')
 go('Archives/Chapter practice/Chapter VII/Skip scene/Nursery/Cradle/Sun 1/Sun 2/Sun 3/Skip scene/Voiceprint/Playback/Rain/Wire/Star/Wire/Glass/Skip scene/Last orchard/Listen/Grazer/Alone/Fang/Grazer/Seed/Alone/Grazer/Skip scene/The mess/Open/Skip scene/Shelter')
 def shot(n):
  p.wait_for_timeout(80)
  p.screenshot(path='/tmp/kin48'+n+'.jpg')
 def travel(k):
  E("""key=>{
   let w=ark48,q=[[w.p,w.tide,[]]],seen=new Set()
   for(let [a,z,path] of q){
    if(seen.has(a+100*z))continue
    seen.add(a+100*z)
    if(tile48(a)===key){
     for(let d of path){
      if(!w.field)free48()
      if(d===4)shift48();else move48(d)
     }
     if(tile48(w.p)!==key)throw Error('drift')
     return
    }
    if(!'+~'.includes(tile48(a)))q.push([a,z^1,[...path,4]])
    for(let [d,step] of [-13,1,13,-1].entries()){
     let b=a+step,g=tile48(b)
     if(g&&g!=='#'&&g!==(z?'+':'~')&&Math.abs(a%13-b%13)<2)q.push([b,z,[...path,d]])
    }
   }
   throw Error('missing path '+[w.i,key])
  }""",k)
 assert E('sim29&&flags.mother29===1')
 go('Kin/Family album/Next/Next/Next/Next/Next/Next/Kin')
 shot('menu')
 for i,n in enumerate(['Nacre','Vesper','Anvil','Threnody']):
  press(n)
  print(i,E('[cell29,page29,near48(),helm291.x,helm291.y]'))
  assert E('on48()&&near48()===ark48.i')
  if not i:shot('arrival')
  press('Cross')
  if not i:shot('board')
  for k in 'AB':
   travel(k)
   press('Return')
  travel('C')
  E('i=>$("nav").children[i].click()',[1,2,0,1][i])
  assert E('linked48(ark48.i)')
  press('Return')
  travel('R')
  assert E('safe48(ark48.i)')
  press('Kin')
 assert E('flags.cargo48===15&&preSave===JSON.stringify(localStorage)')
 E("""()=>{let {scan48,cargo48,arks48}=flags;sim29=false;zone=35;X=36;Y=40;route='';equip=party.map(()=>[2,2]);kit=12;flags={chapter2:true,senn:true,enter15:true,end13:'open',end15:'rain',order:[0,1,3],signal29:true,echo29:7,mother29:1,home29:2,scan48,cargo48,arks48};check14(snapshot14());store29();restore14(read14(0,'.auto'))}""")
 assert E('aboard291()&&flags.arks48===15&&flags.cargo48===15')
 base=E('pack30(snapshot14())')
 for i in range(3):
  E('s=>restore14(parse30(s))',base)
  go('Kin/Graveyard')
  E("i=>$('nav').children[i].click()",i)
  assert E('flags.dawn48')==i+1
  E("restore14(read14(0,'.auto'))")
  assert E('flags.dawn48')==i+1
 go('Kin/Graveyard/First crossing/Next/Next/Next/Next/Next/Next/Next/Next/Next/Graveyard/Hunt/Answer it')
 shot('fight')
 assert E("mission==='kinJaw'&&res29===10")
 print('commands',E("""()=>{
  let n=0
  for(let i=0;i<4000&&mode==='battle';i++){
   if(anim)anim.time=t-5
   tick(.1)
   if(active&&team.includes(active)){
    let f=foes[1]
    choose(f.hp?f:alive()[0])
    if(res29===100&&!used29){
     let p=active;ask29();invoke29(p,true);t+=1.4;cinema29();resolve29()
    }else use(active.mp&&(active.i===0&&f.hp&&!f.mark||active.i===1&&team.some(u=>u.hp&&u.hp<100))?1:0)
    n++
   }
  }
  if(!flags.jaw48||!used29)throw Error(mode+' '+page29)
  return n
 }"""))
 E("restore14(read14(0,'.auto'))")
 assert E('flags.jaw48&&aboard291()')
 assert E("()=>{let d=snapshot14();d.flags.cargo48=3;try{check14(d)}catch{return true}return false}")
 assert not errors, errors[:3]
 print('Four Arks, rescues, endings, hunt, rehearsal isolation and campaign saves OK')
 b.close()
