from pathlib import Path
import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':1920,'height':1080})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto((Path(__file__).resolve().parents[1]/'Ghost-Circuit-R20C.html').as_uri())
 p.wait_for_selector('nav button',timeout=50000)
 p.locator('#barks').click()
 p.evaluate('start();walk();battle(3)')
 assert p.evaluate('playing===null&&!calls16')
 p.locator('#barks').click()
 p.evaluate('selectHero(0);audition16(24)')
 p.wait_for_function("playing===vex&&vex.currentTime>87.1&&!vex.paused")
 print('story playback',p.evaluate('[vex.currentTime,vex.duration]'))
 print(p.evaluate("""()=>{window.requestAnimationFrame=()=>{};silence();frames16.clear()
 for(let kind of roster)for(let w of [79,144])body16({kind,i:5,x:134},134,220,w,-1,true)
 for(let u of party){for(let k=-1;k<=3;k++)body16(u,240,240,80,k)}
 let bad=[]
 for(let [key,f] of frames16)if(f.bottom<=f.top||f.top===0&&f.bottom===f.s.height)bad.push(key)
 if(bad.length)throw Error(bad)
 return [frames16.size,roster.length,assets16.length]}"""))
 print(p.evaluate("""()=>{flags.senn=flags.orra=flags.kesh=flags.atlas=true;zone=35;flags.enter15=true;flags.order=[0,1,2,3];conflict('mind1',[74,80,75]);frame(last+20);let outcomes=[]
 for(let i=0;i<6;i++){let a=party[i];a.hp=100;a.mp=3;a.x=310;a.y=182;team=[a];active=a;choose(foes[1]);use(0)
 for(let i=0;i<=14;i++){t=anim.time+anim.len*i/14;arena16();fight();impact16()}
 outcomes.push(anim.name);anim=null}
 return outcomes}"""))
 p.evaluate('flags.order=[0,1,2,3];conflict("mind1",[74,80,75]);active=team[0];commands(active);frame(last+10)')
 p.wait_for_timeout(150)
 x,y=p.evaluate("""()=>{let b=cv.getBoundingClientRect();return [b.left+(foes[1].x+margin16)*b.width/cv.width,b.top+(foes[1].y-35)*b.height/270]}""")
 p.mouse.click(x,y)
 assert p.evaluate('chosen===foes[1]')
 print('widescreen mouse targeting ok')
 assert not errors,errors
