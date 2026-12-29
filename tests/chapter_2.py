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
 window.fightTest=()=>{for(let i=0;i<1200&&mode==='battle';i++){t+=.05;tick(.05);if(active&&mode==='battle')clickChoice(active.i!==1&&active.mp?1:0)}if(mode==='dead')throw Error('lost');skip()}
 saveGame();skip();title();clickChoice(3);clickChoice(0);skip();frame(last+20);return [mode,zone,flags.preview10]}"""))
 for branch in (0,1,2,3):
  print(p.evaluate("""k=>{title();clickChoice(3);clickChoice(k%2);skip();if(k>=2)flags.senn=flags.orra=false;
  if(k<2){visit('hatch10');skip()}
  visit('relay10');if(mode==='choice'){clickChoice(k===1?1:0);if(mode==='battle'){fightTest();clickChoice()}}skip()
  visit('locker10');skip();visit('trace10');if(mode==='choice'){clickChoice();fightTest();clickChoice()}skip()
  visit('lock10');skip();saveGame();skip();title();clickChoice(3);clickChoice(2);visit('cradle10');skip();frame(last+20);return [zone,flags.verdict,flags.open10,mode,here(),$('b').textContent]}""",branch))
  print(p.evaluate("""k=>{clickChoice(2);clickChoice(0);clickChoice(1);frame(last+30);return [mode,playing?.currentTime,$('p').textContent]}""",branch))
  print(p.evaluate("""k=>{clickChoice(k<2?4-k:k+1);skip();clickChoice();frame(last+30);let v=[mission,pulse,flags.live10];fightTest();v.push(mode);clickChoice();skip();v.push(mode,flags.finish10);clickChoice();v.push(zone,JSON.parse(localStorage.getItem(slot)).zone);return v}""",branch))
