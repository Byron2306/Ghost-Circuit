import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-gpu'])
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
   function check(v,s){if(!v)throw Error(s+' / '+mode+' '+zone+' '+round()+' '+$('p').textContent)}
   function press(s){
    let b=[...$('nav').children].find(x=>x.textContent.slice(2)===s)
    check(b&&!b.disabled,'missing '+s);b.click()
   }
   function moveTo(){
    for(let j=0;j<1800&&mode==='walk'&&(path.length||focusTarget);j++){t+=.04;move(.04)}
   }
   function go(s){press('Dispatch');press(s);moveTo()}
   function settle(){for(let j=0;j<40&&mode==='talk';j++)shot17.advance()}
   function fresh(){
    title();press('New shift');if(mode==='title')press('Start over');press('Skip');settle()
    check(mode==='walk'&&first64(),'spawn')
    distance=900
   }
   title();press('Settings');press('Guidance on');check(!help64,'toggle');press('Guidance off');press('Back')
   press('Credits');press('Back');press('Archives');press('Back')
   for(let j=0;j<2;j++){
    fresh()
    press('Dispatch');press('Lost fare');press('Accept fare');moveTo()
    press('Keep listening');press('Copy to cab')
    check(flags.fare64===2,'message')
    title();press('Continue');check(flags.fare64===2,'restore')
    distance=900
    go('Track Cab 07');let old=credits
    press(j?'Keep them together':'Send both home');press('Continue')
    check(credits===old+60&&flags.fare64===3+j,'reward')
    interact();settle();check(credits===old+60,'duplicate')
    go('Fare receipt');press('Back')
   }
   go('Power cell');settle();check(flags.cell&&boost===4,'cell')
   go('Track Temple of Static');go('Track Orra');settle();check(flags.orra,'recruit')
   go('Track South gate');go('Track Relay Station');go('Track Security')
   press('Trace signal');press('Key 0');press('Retry')
   for(let n of [6,2,0,4])press('Key '+n)
   check(flags.trace64&&kit===3,'trace')
   press('Return to relay');press('Forge ID');settle()
   go('Track South gate');check(target64()[0]===5,'pier')
   go('Sable City');go('Weapons');check(mode==='shop','shop')
   walk();conflict('',[2,4,7]);active=team.find(u=>u.i===0);active.mp=3
   for(let f of foes)f.hp=f.max=500
   castSpell(0);check(flags.net64,'net')
   anim=null;active=team.find(u=>u.i===0);use(1);check(enemy.mark,'breach')
   anim=null;active=team.find(u=>u.i===2);use(1);check(flags.storm64,'storm')
   leaveFight();const cr=credits
   press('Dispatch');press('Claim licence');press('Collect 80 CR');press('Back')
   check(credits===cr+80&&flags.licence64,'stamp claim')
   title();press('Continue');check(flags.licence64&&credits===cr+80,'stamp save')
   title();return [flags.fare64,flags.trace64,flags.orra,flags.relay]
  }"""))
 assert not errors,errors
 b.close()
