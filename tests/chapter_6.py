import os
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv("CHROME"),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 p=b.new_page(viewport={'width':850,'height':820})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto((Path(__file__).resolve().parents[1]/'Ghost-Circuit-R20C.html').as_uri())
 p.wait_for_selector('nav button',timeout=40000)
 p.get_by_text('Chapter VI',exact=False).first.click()
 p.wait_for_timeout(350)
 p.screenshot(path='start15.png')
 p.locator('nav button').first.click();p.locator('nav button').first.click()
 p.wait_for_timeout(650)
 print(p.evaluate('[mode,zone,current,playing===roleAudio18.S2,playing?.currentTime,playing?.paused,roster.length]'))
 print(p.evaluate("""()=>{window.requestAnimationFrame=()=>{}
 window.step=(k=0)=>{let a=$('nav').children[k];if(!a||a.disabled)throw Error('locked '+k+' '+$('b').textContent);a.click()}
 window.skip=()=>{let n=0;while(mode==='talk'&&n++<60)step()}
 window.visit=id=>{if(mode!=='walk')throw Error(mode+' heading to '+id);let key='m'+room15()+'_'+id;let p=visible().find(p=>p[3]===key);if(!p)throw Error('missing '+key);go11(key);for(let n=0;n<650&&(path.length||focusTarget);n++)move(.04);if(path.length||focusTarget)throw Error('stuck');skip()}
 window.testFight=()=>{let phase=false
 for(let i=0;i<7000;i++){
 if(mode==='talk'){phase=true;skip()}
 if(mode!=='battle')break
 t+=.05;tick(.05)
 if(active&&mode==='battle'){let a=[...$('nav').children].find(b=>b.innerText.includes('Anchor'));if(active.i===3&&active.mp&&a&&foes[1]?.hp&&!foes[1].anchored)a.click();else step(active.mp&&active.i!==1&&active.i!==3?1:0)}
 }
 if(mode!=='win')throw Error('fight '+mode+' '+mission);step();skip();return phase}
 skip();ward=50000;frame(last+30);return [mode,zone,team?.length]}"""))
 p.screenshot(path='platform15.png')
 print(p.evaluate("""()=>{let misses=[];for(let g=0;g<6;g++){jump15(g);for(let j=0;j<2;j++){for(let p of visible()){path=[];navigate(p[0],p[1],p);if(!path.length)misses.push(p[3])}shift15()}}jump15(0);visit('d1');visit('rain');shift15();visit('dry');visit('phone');visit('trial');step(0);skip();visit('trial');step(1);skip();step();frame(last+30);return [misses,mode,mission]}"""))
 p.screenshot(path='time15.png')
 print(p.evaluate("""()=>{testFight();visit('back');for(let j of [2,3]){visit('d'+j);visit('dry');shift15();visit('rain');visit('phone');visit('trial');step(j===2?0:2);skip();step();testFight();shift15();visit('back')}saveGame();skip();title();quick15();step(3);return [mode,zone,seals15(),phones15(),flags.preview15,bank14(flags)]}"""))
 print(p.evaluate("""()=>{visit('d5');visit('tea');visit('back');visit('d4');visit('call');visit('last');step();let phase=testFight();frame(last+30);return [phase,mode,flags.free15,flags.tea15]}"""))
 print(p.evaluate("""()=>{let d=JSON.stringify(snapshot14()),results=[];for(let j of [0,1,2]){restore14(JSON.parse(d));visit('last');step(j);skip();step();write14();loadGame(6);results.push([mode,zone,flags.end15])}return results}"""))
 print('errors',errors)
 assert not errors
