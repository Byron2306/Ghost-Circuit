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
 const ok=(v,m)=>{if(!v)throw Error(m+' '+mode+' '+toast14)}
 const skip=()=>{for(let k=0;mode==='talk'&&k<90;k++){scene();shot17.advance()}}
 start();skip();change(5);flags.boarded=true;checkpoint14(true)
 ok(chapter49()===1&&leg54()===0,'early boarding')
 ok(chapter49({boarded:true,chapter50:2})===2,'legacy')
 ok(!valid56({reels56:64,signal29:true})&&!valid56({passage56:2,depart54:'core'}),'invalid')
 departure54('core');depart54();scene();shot17.advance();loadGame()
 ok(crossing56?.n===1&&shot17.index===1,'restart passage')
 skip();[...$('nav').children].find(b=>b.textContent.includes('Keep Mum')).click()
 loadGame();ok(flags.cup56===1,'remember choice');skip()
 ok(flags.reels56===1&&chapter49()===2,'arrival')
 const prior=JSON.stringify(flags);bridgeOpen31(4)
 ;[...bridge31.querySelectorAll('button')].find(b=>b.textContent.includes('The chipped cup')).click()
 ok(crossing56?.replay,'replay');skip()
 ok(mode==='walk'&&prior===JSON.stringify(flags),'replay side effects')
 change(5);ok(route54()[0]==='Return • Hangar'&&leg54()===1,'return')
 route54()[1]();ok(zone===8,'dock')
 ok(scene56(6,{cup56:1}).join()!==scene56(6,{cup56:2}).join()&&coda56().length===4,'echo')
 return 'Boarding, legacy, validation, interruptions, replay, return and coda OK'
 }"""))
 assert not errors,errors
 b.close()
