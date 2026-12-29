import os
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 p=b.new_page(viewport={'width':820,'height':700})
 p.on('pageerror',lambda e:print(e))
 p.on("console",lambda m:print(m.text[:100]))
 p.goto((Path(__file__).resolve().parents[1]/'Ghost-Circuit-R20C.html').as_uri())
 p.wait_for_selector('nav button',timeout=50000)
 p.wait_for_timeout(150)
 p.click('nav button')
 p.keyboard.press('Escape')
 p.wait_for_timeout(500)
 print(p.evaluate('[playing?.currentTime,cast[0].error?.message,cast[0].paused,cast[0].duration]'))
 for j in range(9):p.keyboard.press('Enter')
 p.wait_for_timeout(300)
 print(p.evaluate("""()=>{let misses=[];for(zone=8;zone<=10;zone++){X=36;Y=50;for(let p of visible()){path=[];navigate(p[0],p[1],p);if(!path.length)misses.push([zone,p[3]])}}zone=1;walk();return misses}"""))
 p.wait_for_timeout(200)
 print(p.evaluate("""()=>{window.requestAnimationFrame=()=>{};walk();let log=[]
 window.visit=id=>{let p=visible().find(q=>q[3]===id);if(!p)throw Error('missing '+id);navigate(p[0],p[1],p);for(let i=0;i<500&&(path.length||focusTarget);i++)move(.04);if(false&&zone!==id&&id!=='exit'&&id!=='lift')throw Error('stuck '+id+' '+here());log.push([id,zone,mode])}
 window.clickChoice=(i=0)=>$('nav').children[i].click()
 window.skip=()=>{while(mode==='talk')clickChoice()}
 window.fightTest=()=>{for(let i=0;i<1200&&mode==='battle';i++){t+=.05;tick(.05);if(active&&mode==='battle')clickChoice(active.i!==1&&active.mp?1:0)}if(mode==='dead')throw Error('lost');skip()}
 start();skip();visit('ark');clickChoice();skip();frame(last+30);return [zone,mode,here()]}"""))
 print(p.evaluate("""()=>{visit('atlas');frame(last+30);return [speaker,playing?.duration]}"""))
 p.wait_for_timeout(400)
 print(p.evaluate("""()=>{let v=playing?.currentTime;skip();visit('jack');clickChoice();fightTest();clickChoice();skip();visit('garden');visit('kesh');frame(last+30);return [zone,v,flags.atlas,speaker]}"""))
 print(p.evaluate("""()=>{skip();visit('root');clickChoice();fightTest();clickChoice();skip();saveGame();loadGame();visit('back');visit('bridge');visit('helm');clickChoice();fightTest();clickChoice();skip();return [zone,flags.rescued,members().map(p=>p.n)]}"""))
 print(p.evaluate("""()=>{flags.senn=flags.orra=true;visit('lounge');frame(last+20);return [zone,mode,visible()]}"""))
 print(p.evaluate("""()=>{for(let id of ['tea','prayer9','star9','bloom9','brace9']){visit(id);skip()}lineup();clickChoice(0);clickChoice(5);clickChoice(1);clickChoice(4);clickChoice(6);saveGame();loadGame();return [squad().map(p=>p.n),[0,1,2].map(bonded),zone]}"""))
 print(p.evaluate("""()=>{visit('out9');visit('depart');ward=500;visit(5);visit('boss');clickChoice();skip();return [mode,team.map(p=>p.n),reserves.map(p=>p.n)]}"""))
 print(p.evaluate("""()=>{window.ready9=()=>{for(let i=0;i<300&&!active&&mode==='battle';i++){t+=.05;tick(.05)}};ready9();let log=[active.n];clickChoice(4);clickChoice(0);log.push(anim.name);t+=.61;frame(last+20);return log}"""))
 print(p.evaluate("""()=>{ready9();clickChoice(4);clickChoice(0);let x=anim.name;fightTest();clickChoice(2);skip();return [mode,x,$('b').textContent]}"""))
 print(p.evaluate("""()=>{clickChoice();skip();visit('radio9');skip();clickChoice();frame(last+20);return [zone,mode,mission,foes.map(q=>q.n)]}"""))
 print(p.evaluate("""()=>{fightTest();console.log(mode);clickChoice();clickChoice(1);skip();saveGame();loadGame();return [mode,flags.verdict,flags.chapter2,zone,maxLife(0)]}"""))
