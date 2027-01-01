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
 E("()=>{music=voices=fx=false;reduce=true;bridgeOpen31()}")
 p.get_by_text('Orra + Senna',exact=True).click()
 p.locator('nav button',has_text='Tactics').click(timeout=7000)
 p.locator('nav button',has_text='Bell toll').click(timeout=5000)
 print(E("""()=>{
 const ok=(b,n)=>{if(!b)throw Error(n+' '+JSON.stringify([mode,mission,anim?.name]))}
 ok(chosen.tag53.id===2,'UI')
 const saves=JSON.stringify(localStorage)
 function set(i,f=foes[0]){anim=null;choose(f);active=team.find(u=>u.i===i);active.g=100;commands(active);warMenu53()}
 function press(i){$('nav').children[i].click()}
 function turn(f){active=anim=null;for(const u of [...team,...foes])u.g=0;f.g=100;tick(0)}
 let log=[]
 for(let i=0;i<8;i++){
  drillStart52([0,0,3,3,4,4,4,4][i])
  const f=foes[0],u=team[0]
  for(const v of foes)v.g=70
  for(const v of team){v.hp-=42;v.poison=2;v.mp=2}
  set(i^1);press(0);fight();show20()
  ok(f.tag53.id===(i^1)&&f.tag53.left===2,'prime '+i)
  set(i);ok($('nav').children[0].textContent.includes('◆'),'preview');press(0);fight()
  ok(!f.tag53&&anim.finish53&&events20.length===2,'combo')
  ok([foes.every(v=>v.g===40),u.poison===0&&u.hp===maxLife(u.i)-12,u.shieldD===24,f.g===25,u.hp===maxLife(u.i)-17,foes.every(v=>v.g===50),team.some(v=>v.shieldD===50),team.every(v=>v.mp>=2)][i],'benefit '+i)
  log.push(anim.name)
 }
 drillStart52(0);turn(squad52.lead)
 const o=order52();set(1,o.b);press(0);ok(!order52()&&!squad52.order,'quarantine')
 drillStart52(4)
 const f=foes[0]
 set(4);press(0);let hp=f.hp
 turn(f);ok(f.hp===hp-12&&f.tag53.left===1,'bleed')
 turn(f);ok(!f.tag53&&f.hp===hp-24,'expire')
 set(5);press(0);ok(speed53(f)===f.s*.65,'pin')
 set(6);press(0);ok(hit53(active,f,'STRIKE',100)===135,'fracture')
 drillStart52(3);set(2);press(0)
 ok(hit53(foes[0],team[0],'RIP',100)===70,'resonance')
 set(3);press(3);press(1);ok(speed53(team[0])===team[0].s*.85&&hit53(foes[1],team[0],'RIP',100)===70,'guard')
 for(let k=0;k<3;k++){turn(foes.find(v=>!hold52(v)));ok(anim,'resolved enemy action')}
 ok(!war53.left&&!war53.line,'balanced')
 set(0);press(3);press(0);ok(speed53(team[0])===team[0].s*1.25&&hit53(foes[1],team[0],'RIP',100)===120,'rush')
 set(1);team[0].poison=2;press(1);press(0);ok(team[0].shieldD===45&&!team[0].poison,'cover')
 set(2);team[1].g=0;press(2);press(0);anim=null;tick(0);ok(active===team[1],'relay')
 active.mp=0;warMenu53();ok([...$('nav').children].slice(0,3).every(b=>b.disabled),'energy')
 open20();ok($('#history20').textContent.includes('Waking Dream'),'intel');log20.close()
 for(let n=0;n<5;n++){
  drillStart52(n)
  let actions=0,chains=0
  for(let k=0;k<6000&&mode==='battle';k++){
   if(anim)anim.time=t-5
   tick(.1)
   if(!active||!team.includes(active))continue
   const f=alive().find(v=>match53(active,v))||alive().find(v=>!v.tag53)||alive()[0]
   choose(f)
   if(active.mp&&(!f.tag53||match53(active,f)))artOrder53()
   else use(0)
   if(anim.finish53)chains++
   actions++
  }
  ok(mode==='dead'&&!alive().length&&chains>0,'victory '+n)
  log.push([n,actions,chains])
 }
 end20();ok(JSON.stringify(localStorage)===saves,'saves')
 return log
 }"""))
 assert not errors,errors
 b.close()
