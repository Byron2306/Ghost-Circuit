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
 window.land11=i=>{title();clickChoice(4);clickChoice(i);clickChoice();skip();ward=50000}
 land11(0);frame(last+25);return [zone,mode,names.length,roster.length]}"""))
 print(p.evaluate("""()=>{let n=0;for(let i=0;i<9;i++){cityDock(i);for(let p of visible()){path=[];navigate(p[0],p[1],p);if(!path.length)throw Error(i+' '+p[3]);n++}visit('store'+i);if(mode!=='shop')throw Error(i+' '+mode);walk();visit('stamp'+i);skip();visit('box'+i);skip()}hub11();frame(last+30);return [n,credits,count11()]}"""))
 print(p.evaluate("""()=>{cityDock(4);visit('core4');skip();cityDock(5);visit('core5');clickChoice(1);skip();cityDock(3);visit('core3');skip();cityDock(2);visit('core2');clickChoice();frame(last+30);return [mode,mission,foes.map(p=>p.n)]}"""))
 print(p.evaluate("""()=>{win11();for(let i=0;i<9;i++){cityDock(i);visit('job'+i);skip();cityDock(jobs11[i][3]);visit('task'+i);if(mode==='choice'){clickChoice();win11()}skip();cityDock(i);visit('job'+i);skip();if(flags['q'+i]!==3)throw Error('job '+i)}cityDock(1);visit('core1');skip();clickChoice();win11();clickChoice(2);skip();saveGame();skip();title();clickChoice(4);clickChoice(2);return [track11(),flags.done11,credits,zone]}"""))
 print(p.evaluate("""()=>{land11(1);flags.orra=flags.senn=false;for(let i of [4,5,2,3,1]){cityDock(i);visit('core'+i);skip();if(i===5){clickChoice(1);skip()}if(i===3||i===1){clickChoice();win11()}}clickChoice(0);skip();cityDock(6);ward=0;distance=0;danger(1);return [flags.done11,mode,foes.map(f=>f.n)]}"""))
