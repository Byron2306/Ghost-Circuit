import json,os
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 for engine in [w.chromium,w.firefox]:
  options=dict(executable_path=os.getenv('CHROME'),args=['--disable-dev-shm-usage','--disable-gpu','--disable-accelerated-2d-canvas','--no-sandbox','--autoplay-policy=no-user-gesture-required']) if engine==w.chromium else {}
  b=engine.launch(**options)
  p=b.new_page(viewport=dict(width=1366,height=768))
  errors=[]
  p.on('pageerror',lambda e:errors.append(e.stack))
  p.goto(os.getenv('GAME_URL','http://localhost:8731/index.html'),wait_until='domcontentloaded')
  p.wait_for_selector('nav button',timeout=15000)
  E=p.evaluate
  def shot(name):
   if os.getenv('SHOTS'):p.screenshot(path='/tmp/'+name+'31.png')
  shot('start')
  p.click('#assist31')
  assert E('bridge31.open')
  p.keyboard.press('Escape')
  E("()=>{start();silence();voices=false}")
  p.wait_for_timeout(420)
  shot('talk')
  E("""()=>{for(let i=0;i<9;i++)shot17.advance()}""")
  p.keyboard.press('c')
  assert E('bridge31.open')
  p.keyboard.press('Escape')
  for f in sorted(Path('tests/fixtures').glob('*.json')):
   E('d=>{restore14(d);bridgeOpen31();for(let j=0;j<8;j++)paint31(j);bridge31.close()}',json.loads(f.read_text()))
  E("""()=>{Object.assign(flags,{senn:true,kesh:true,atlas:true,orra:true,briggs:true,bayStage:3,writ26:1,nyr:true});smoke=2;bridgeOpen31()
  for(let p of [0,1,3])for(let i=0;i<8;i++){who31=i;paint31(p)}
  who31=0;paint31(0)}""")
  shot('deck')
  def click(name):p.locator('#bridge31').get_by_role('button',name=name,exact=True).click(timeout=2400)
  E('()=>{let pad=n=>({buttons:Array.from({length:17},(_,i)=>({pressed:i===n})),axes:[0,0]});poll21(pad(5));poll21(pad(-1))}')
  assert E('page31===1')
  click('Fit legendary gear')
  p.wait_for_selector('#forge24[open]')
  p.keyboard.press('Escape')
  p.wait_for_selector('#bridge31[open]')
  click('Skills')
  click('Open skill tree')
  p.wait_for_selector('#tree24[open]')
  p.keyboard.press('Escape')
  p.wait_for_selector('#bridge31[open]')
  click('Crew')
  click('Swap position')
  p.locator('.rail31 button').last.click()
  assert E('squad()[0].i===0||squad().at(-1).i===0')
  click('Inventory');click('Use mist capsule')
  assert E('smoke===1&&ward>=100')
  click('Bonds');shot('bonds')
  for width,height in [(390,844),(844,390),(1280,720)]:
   p.set_viewport_size(dict(width=width,height=height))
   for page in range(8):
    assert E('j=>{paint31(j);return bridge31.scrollWidth<=bridge31.clientWidth+2&&document.querySelector(".body31").clientHeight>70}',page),(page,width)
    if width==390 and not page:shot('phone')
  click('Bonds');click('Play chess')
  assert E('mode==="chess22"')
  E('()=>{reveal22();scene()}')
  print(engine.name,E("""()=>{
   let dialogue=[...arcs22.flatMap(a=>[...a[3],a[8],...a[11]]),...pair22.flatMap(a=>a?.[2]||[])]
   for(let l of dialogue){
    const [n,m]=l.split('|')
    if(!cueIndex18.has(key18(n,m)))throw Error(l)
    talk([l],walk);scene()
   }
   return dialogue.length+' cabin and bond cues'
  }"""))
  E('''()=>{
   reset();title();openA25()
   for(let j=0;j<6;j++)for(const after of [true,false]){
    storyA25(j,after)
    for(let l=0;l<siege25.lines.length;l++){
     siege25.n=l;lineA25();drawA25()
     const [n,m]=siege25.lines[l].split('|')
     if(!cueIndex18.has(key18(n,m))&&!shipLines[1].includes(m))throw Error(m)
    }
   }
  }''')
  if engine==w.chromium:
   p.set_default_timeout(30000)
   print(E('''async()=>{
    voices=true;music=false;quietNight()
    let count=0
    for(let rows of [lines31,lines32,cues33,cues34,cues36,cues37,finalCues38]){
     for(let [n,m] of rows){
      const [bank,s,e]=cueIndex18.get(key18(n,m))
      talk([n+'|'+m],walk)
      const start=performance.now()
      while(playing===bank&&(bank.paused||bank.currentTime<=s+.02)&&performance.now()-start<3000)await new Promise(r=>setTimeout(r,30))
      if(playing!==bank||bank.paused||bank.currentTime<=s||bank.currentTime>=e)throw Error(n+' '+m+' '+bank.currentTime)
      count++
     }
    }
    return count+' new voice cues played'
   }'''))
  assert not errors,errors[:3]
  b.close()
