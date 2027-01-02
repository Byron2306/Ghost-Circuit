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
 go('Archives/Chapter practice/Chapter VII/Skip scene/Nursery/Cradle/Sun 1/Sun 2/Sun 3/Skip scene/Voiceprint/Playback/Rain/Wire/Star/Wire/Glass/Skip scene/Last orchard/Listen/Grazer/Alone/Fang/Grazer/Seed/Alone/Grazer/Skip scene/The mess/Open/Skip scene/Shelter')
 print('Puzzles',E('flags.echo29'))
 p.wait_for_timeout(50)
 go('Pressure lock/Repair/Fit brass/Outer skin/Ring bell/Skip scene/The far side/Confront')
 print('Fight',E('[mode,enemy.n,enemy.hp]'));p.wait_for_timeout(50)
 E("""()=>{for(let j=0;j<8000&&mode==='battle';j++){t+=.08;tick(.08);if(active&&team.includes(active))use(active.i===1&&active.mp?1:active.i===0&&active.mp?1:0)} }""")
 print(E('[mode,page29,enemy.hp,res29]'))
 assert E("page29==='erase'&&mode==='ark29'")
 go('Hold on/Hold on/Hold on/Hold on')
 for i in range(7):press('Remember')
 go('Sing back/Skip scene/CALL HOME/Cancel/CALL HOME/Call home')
 E('()=>{for(let j=0;j<cut29.len;j++){t=cut29.start+j;cinema29()}}')
 p.wait_for_timeout(200)
 E('()=>{if(cut29)resolve29();t+=3;tick(.05)}')
 print('Result',E('[mode,page29,enemy.hp,used29]'))
 go('Skip scene/Send our song/Skip scene/Title')
 assert E('preSave===JSON.stringify(localStorage)')
 print('Rehearsal clean')
 assert not errors,errors[:2]
 E("""()=>{reset();party=makeParty14();flags={chapter2:true,senn:true,enter15:true,end13:'open',end15:'rain',order:[0,1,3]};xp=1500;boost=14;kit=8;route='';jump15(0);check14(snapshot14());epilogue15()}""")
 go('Chapter VII/Skip crossing/Skip scene/Nursery/Cradle/Sun 1/Sun 2/Sun 3/Skip scene')
 assert E('read14(0,".auto").flags.echo29===1')
 E('restore14(read14(0,".auto"))')
 go('Voiceprint/Playback/Rain/Wire/Star/Wire/Glass/Skip scene/Last orchard/Listen/Grazer/Alone/Fang/Grazer/Seed/Alone/Grazer/Skip scene/The mess/Open/Skip scene/Listen/Disembark')
 assert E('read14(0,".auto").flags.mother29===2')
 E("""()=>{restore14(read14(0,'.auto'));conflict('',[1,2]);reduce=true;active=team[0];team[1].hp=0;res29=100;commands(active)}""")
 go('CALL HOME/Call home')
 assert E('cut29.len===3')
 E('()=>{t+=4;cinema29()}')
 assert E('used29&&guard29===3&&team.every(p=>p.hp===maxLife(p.i)&&p.mp===3)&&!alive().length')
 print('Campaign save, restore and reduced summon OK')
 assert not errors,errors[:2]
 E("""()=>{anim=active=null;mission='';wild=null;pending=[];battle(3);active=team[0];res29=100;commands(active)}""")
 go('CALL HOME/Short cut/Skip')
 assert E('used29&&enemy.hp>0&&guard29===3')
 E("""()=>{anim=null;active=team[1];commands(active);ask29()}""")
 assert E("mode==='battle'&&used29&&![...document.querySelectorAll('nav button')].some(a=>a.textContent.includes('CALL HOME'))")
 print('Repeat lockout and shortened replay OK')
