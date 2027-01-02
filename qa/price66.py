import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-gpu','--disable-accelerated-2d-canvas','--js-flags=--max-old-space-size=280'])
 p=b.new_page(viewport={'width':840,'height':480})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(os.getenv('GAME_URL','http://127.0.0.1:8765/'))
 E=p.evaluate
 p.wait_for_selector('nav button',timeout=75000)
 for width,height in [(1250,760),(390,844)]:
  p.set_viewport_size({'width':width,'height':height})
  print(width,E("""()=>{
   music=voices=fx=false;reduce=true
   const ok=(x,m)=>{if(!x)throw Error(m)}
   start();while(mode==='talk')shot17.advance()
   const old=parse30(pack30(snapshot14()))
   ok(!old.flags.scrap66,'legacy')
   const select=s=>[...bridge31.querySelectorAll('.body31 button')].find(b=>b.textContent.startsWith(s))
   function press(s){
    const b=select(s)
    ok(b&&!b.disabled,'missing '+s)
    b.click();return b
   }
   bridgeOpen31(1)
   ok(select('Build Pulse').disabled,'no materials')
   const first=press('Buy Pulse')
   first.click()
   ok(credits===135&&equip[0][0]===1,'stale quote')
   bridge31.close()
   flags.scrap66=40;credits=3200;flags.depart54='mum'
   bridgeOpen31(1)
   press('Build Mesh')
   ok(credits===3164&&scrap66()===38,'craft price')
   press('Install Capacitor')
   ok(tune66(0)===2&&credits===2939&&scrap66()===33&&select('Calibrate').disabled,'socket')
   press('Claim 5')
   ok(scrap66()===38&&!select('Claim '),'claim')
   let body=bridge31.querySelector('.body31')
   ok(body.scrollWidth<=body.clientWidth+2,'overflow')
   bridge31.close()
   restore14(read14(0,'.auto'))
   ok(tune66(0)===2&&scrap66()===38&&!pending66(),'reload')
   for(let [k,v] of Object.entries({dry66:5,scrap66:-1,freight66:128,tune66_0:4,rank66_0:2})){
    const d=snapshot14();d.flags[k]=v
    let rejected=false
    try{check14(d)}catch{rejected=true}
    ok(rejected,'accepted '+k)
   }
   conflict('',[2,4])
   ok(team[0].shieldD===24,'capacitor')
   leaveFight()
   flags.done11=true;flags.ending12='keep'
   bridgeOpen31(1)
   press('Claim Academy');press('Claim Hollow')
   ok(knows(6)&&knows(7),'spells')
   press('Switch to Feedback')
   ok(credits===2939&&scrap66()===38,'free change')
   bridge31.close()
   flags.tune66_1=1;equip[1]=[1,1]
   conflict('',[2,4])
   const [v,b]=team
   active=v;castSpell(0);record20(anim);anim=null
   ok(tune55(b,enemy,'TEST',100)===145,'induction')
   active=b;use(0)
   ok(v.g===18&&crucible55.cashed66,'feedback')
   const oldKit=kit
   flags.dry66=4
   foes.forEach(u=>u.hp=0);anim=null;reward()
   ok(kit===oldKit+1&&scrap66()===41&&!flags.dry66,'loot')
   title()
   return 'Legacy • purchase • salvage • circuits • claims • save validation OK'
  }"""))
 assert not errors,errors
 b.close()
