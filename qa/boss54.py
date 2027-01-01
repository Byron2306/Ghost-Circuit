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
 const ok=(v,m)=>{if(!v)throw Error(m+' '+mode+' '+$('b').textContent)}
 const click=s=>{const a=[...$('nav').children].find(u=>u.textContent.endsWith(s));ok(a&&!a.disabled,s);a.click()}
 const skip=()=>{for(let k=0;mode==='talk'&&k<90;k++)shot17.advance()}
 const before=JSON.stringify(localStorage)
 const results=[]
 for(let i=0;i<6;i++){
  enterE(i)
  const s=duel54
  ok(s?.i===i,'practice')
  let count=0
  for(let j=0;j<8000;j++){
   skip()
   if(mode!=='battle')break
   if(anim)anim.time=t-6
   tick(.08)
   if(active&&team.includes(active)){
    count++
    const p=active,f=s.f
    choose(alive().find(u=>u!==f)||alive()[0])
    if(s.left&&[0,1,3].includes(i)&&!p.i)choose(f)
    if(s.left&&i===5&&p.i===3&&p.mp){powers15(p)[0][1]();continue}
    if(i===3&&p.i===4&&f.hp)choose(f)
    if(i===5&&p.i===3&&p.mp){powers15(p)[0][1]();continue}
    if(p.mp&&crucible55.heat>=2&&p.i>1&&!s.left){artOrder53();continue}
    if(p.mp&&(p.i===0&&(!enemy.mark||s.left)||p.i===1&&team.some(u=>u.hp&&u.hp<maxLife(u.i)*.56)||[2,4,5].includes(p.i)))use(1)
    else use(0)
   }
  }
  results.push([i,count,s.phase,s.clears,team.map(u=>u.hp),alive().map(u=>u.hp)])
  ok(mode==='bossResult'&&!alive().length&&s.phase===3,'loop '+i)
 }
 exitE()
 for(let i=0;i<6;i++){
  enterE(i)
  const s=duel54,f=s.f
  function hit(p,name){anim=null;active=p;choose(f);act(f,999999,name)}
  hit(team[0],'STRIKE')
  ok(s.phase===2&&s.left===2&&f.hp>0,'overkill')
  if(i===1)f.mark=true
  if(i===2)foes[0].hp=foes[2].hp=0
  if(i===3)f.pruned=true
  if(i===4)f.rest=true
  if(i===5)f.anchored=true
  hit(team[1],i?'STRIKE':'BREACH')
  ok(s.clears===1&&s.phase===3&&f.hp>0,'counter '+i)
  exitE()
 }
 labE();interval54.click()
 ok(sim29&&duel54.i===6&&void29(),'seventh')
 active=team[0];act(enemy,99999,'STRIKE');ok(duel54.left===2,'dead air')
 for(const p of team.slice(0,2)){active=p;act(enemy,99999,'STRIKE')}
 ok(duel54.clears===1&&duel54.phase===3&&enemy.hp===Math.ceil(enemy.max/2),'erasure')
 exit29()
 ok(before===JSON.stringify(localStorage),'practice wrote save')
 return results
 }"""))
 assert not errors,errors
 b.close()
