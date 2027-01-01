import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':840,'height':480})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(os.getenv('GAME_URL','http://127.0.0.1:8765/'))
 E=p.evaluate
 p.wait_for_selector('nav button',timeout=18000)
 print(E("""()=>{
 music=voices=fx=false;reduce=true
 const ok=(v,m)=>{if(!v)throw Error(m+' '+mode+' '+$('b').textContent+' '+zone+' '+toast14)}
 const click=s=>{const a=[...$('nav').children].find(u=>u.textContent.endsWith(s));ok(a&&!a.disabled,s);a.click()}
 const skip=()=>{for(let k=0;mode==='talk'&&k<90;k++)shot17.advance()}
 let visits=[]
 function resume(ch){
  const d=newest14(0);ok(d&&leg54(d.flags)===ch&&chapter49(d.flags)===ch+1&&d.flags.depart54===flags.depart54,'checkpoint '+ch)
  title();click('Continue')
  ok(xp===388&&credits===777&&equip[0][0]===2&&kit===7&&flags.spell4&&flags.patrol52_0==='23','continuity')
  visits.push([ch+1,zone])
 }
 for(const id of ['ark','cab','core','mum']){
  start();skip();change(5)
  xp=388;credits=777;kit=7;equip[0][0]=2
  Object.assign(flags,{spell4:true,patrol52_0:'23',routeX:true,orra:true,senn:true})
  if(id==='ark'){Object.assign(flags,{kesh:true,atlas:true,boarded:true,rescued:true});arkEnd()}
  else if(id==='cab')home()
  else epilogue(id==='core')
  skip();ok(flags.depart54===id,'ending')
  resume(0);click(id==='ark'?'II • Lounge':'II • Hangar');skip()
  ok(mode==='choice'&&flags.passage56===1,'seat choice');click(id==='core'?'Keep Mum’s place':'Leave it open');skip()
  if(id!=='ark'){
   ok(zone===8&&!flags.rescued&&!flags.atlas&&!flags.kesh,'hangar')
   shipWin('atlas');skip();shipWin('kesh');skip();shipWin('helm');skip()
  }
  ok(zone===11&&flags.kesh&&flags.atlas&&flags.chapter2,'lounge')
 }
 flags.cleared9=true;resolve9(true);skip();click('Deck 12');click('Enter deck');skip()
 finish10();skip();resume(1);click('III • Meridian');skip();click('Land');skip();resume(2)
 end11('choice');skip();resume(2);click('IV • Orchard');skip();click('Land');skip();resume(3)
 end12('keep');skip();resume(3);click('V • Cathedral');skip();click('Dock');skip();resume(4)
 conclude13('chair');skip();resume(4);click('VI • Pier Nine');skip();click('Answer');skip();resume(5)
 finish15('rain');skip();resume(5);click('Chapter VII');skip();click('Skip scene');resume(6)
 ok(flags.reels56===63&&flags.cup56===2&&!flags.passage56&&flags.signal29&&flags.end15==='rain'&&flags.end13==='chair'&&flags.ending12==='keep'&&flags.done11==='choice'&&flags.verdict==='names'&&aboard291(),'deck')
 return visits
 }"""))
 assert not errors,errors
 b.close()
