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
 window.trip=k=>{title();clickChoice(6);clickChoice(k);clickChoice();skip();ward=50000};window.v=id=>{visit('c'+aisle()+'_'+id);skip()}
 trip(2);frame(last+30);return [mode,zone,current,roster.length]}"""))
 p.wait_for_timeout(450)
 print(p.evaluate("""()=>{let n=0;for(let i=0;i<7;i++){go13(i);for(let p of visible()){path=[];navigate(p[0],p[1],p);if(!path.length)throw Error(p[3]);n++}}return [n,songs[6].duration,songs[6].currentTime]}"""))
 for k in (2,1,0):
  print(p.evaluate("""k=>{trip(k);v('wing1');if(k===2)v('wick1');v('cot');v('god');clickChoice();frame(last+25);return [mode,mission,foes.map(p=>p.n)]}""",k))
  print(p.evaluate("""k=>{win11();clickChoice(k%2);skip();v('back');v('wing3');v('score');v('bell');for(let n of [1,3,0,2])clickChoice(n);skip();if(k===2)v('wick3');v('god');clickChoice();win11();clickChoice(0);skip();v('back');v('wing2');v('sin');if(k===2)v('wick2');v('god');clickChoice();win11();clickChoice(1);skip();v('back');saveGame();skip();title();clickChoice(6);clickChoice(3);v('ward');v('birth');if(k===2){v('secret');v('saint');v('lower')}v('back');v('throne');return [zone,flags.birth13,flags.saint13,vows13(),wicks13()]}""",k))
  print(p.evaluate("""k=>{v('vicar');clickChoice();for(let i=0;i<90&&!active;i++){t+=.05;tick(.05)}clickChoice(4);clickChoice(k);t+=.7;frame(last+30);return [mode,mission,anim.name,foes[1].rest]}""",k))
  print(p.evaluate("""k=>{win11();clickChoice(k);skip();clickChoice();saveGame();skip();loadGame(5);return [mode,zone,flags.end13,boost,maxLife(2)]}""",k))
