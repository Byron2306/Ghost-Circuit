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
 print(p.evaluate("""()=>{window.requestAnimationFrame=()=>{};start();walk();let log=[]
 window.visit=id=>{let p=visible().find(q=>q[3]===id);if(!p)throw Error('missing '+id);navigate(p[0],p[1],p);for(let i=0;i<500&&(path.length||focusTarget);i++)move(.04);if(false&&zone!==id&&id!=='exit'&&id!=='lift')throw Error('stuck '+id+' '+here());log.push([id,zone,mode])}
 window.clickChoice=(i=0)=>$('nav').children[i].click()
 window.skip=()=>{while(mode==='talk')clickChoice()}
 window.fightTest=()=>{for(let i=0;i<4000&&mode==='battle';i++){t+=.05;tick(.05);if(active&&mode==='battle')clickChoice(active.i!==1&&active.mp?1:0)}if(mode==='dead')throw Error('lost');skip()}
 window.win11=()=>{fightTest();if(mode!=='win')throw Error(mode);clickChoice();skip()}
 window.trip=k=>{title();clickChoice(5);clickChoice(k);clickChoice();skip();ward=50000};window.v=id=>{visit('o_'+id);skip()}
 trip(2);frame(last+30);return [mode,zone,current,roster.length]}"""))
 p.wait_for_timeout(450)
 print(p.evaluate("""()=>{let n=0;for(let i=0;i<6;i++){jump12(i);for(let p of visible()){path=[];navigate(p[0],p[1],p);if(!path.length)throw Error(p[3]);n++}}jump12(0);return [n,songs[5].duration,songs[5].currentTime]}"""))
 for k in (2,1,0):
  print(p.evaluate("""k=>{trip(k);if(k===1)flags.senn=flags.orra=false;v('west');if(k===2)v('petal1');v('toll');v('bell');clickChoice();clickChoice(1);clickChoice();clickChoice();frame(last+25);return [mode,mission,foes.map(p=>p.n)]}""",k))
  print(p.evaluate("""k=>{win11();v('exit');v('north');v('baton');if(k===2)v('petal3');v('organ');clickChoice();win11();v('exit');v('east');v('eggs');if(k===2)v('petal2');v('bone');clickChoice();win11();v('exit');if(k===2){v('cradle');v('bed');v('exit')}saveGame();skip();title();clickChoice(5);clickChoice(3);v('stump');return [mode,zone,scars12(),notes12(),flags.reveal12,flags.bed12]}""",k))
  print(p.evaluate("""k=>{v('heart');clickChoice();frame(last+33);return [mode,mission,team.map(p=>p.n)]}""",k))
  print(p.evaluate("""k=>{win11();clickChoice(k);skip();clickChoice();saveGame();skip();loadGame(4);return [mode,zone,flags.ending12,boost,maxLife(4)]}""",k))
