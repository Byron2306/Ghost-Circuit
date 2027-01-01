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
 // 0 basic, 1 legacy rotation, 2 forced Atlas/Kesh rotation, 3 same lineup using tactics.
 const skip=()=>{for(let k=0;mode==='talk'&&k<90;k++)shot17.advance()}
 const before=JSON.stringify(localStorage)
 const results=[]
 for(let style=0;style<4;style++)for(let i=0;i<6;i++){
  enterE(i)
  if(style>=2){
   const [n,m,pack]=finaleE[i]
   Object.assign(flags,{atlas:true,kesh:true,order:[5,4,0,1]})
   if(pack)conflict(m,pack);else battle(3)
  }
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
    if(style===3){
     if(p.i===1&&p.mp&&team.some(u=>u.hp<maxLife(u.i)*.55&&u.hp))use(1)
     else if(p.mp&&(match53(p,enemy)||crucible55.heat>=2||p.i===4&&i!==3||p.i===1))artOrder53()
     else if(p.i===0&&p.mp)use(1)
     else use(p.mp&&p.i>=4?1:0)
    }else use(style&&p.mp&&(p.i===4||p.i===5||p.i===1&&team.some(u=>u.hp&&u.hp<maxLife(u.i)*.55))?1:0)
   }
  }
  ok(mode==='bossResult','timeout '+i)
  results.push([style,i,count,s.clears,team.reduce((a,u)=>a+u.hp,0),alive().length])
  exitE()
 }
 for(const [style,i,count,clears,hp,left] of results){
  ok(style===3?hp>0&&!left:!hp&&left,'balance '+style+' '+i)
 }
 ok(before===JSON.stringify(localStorage),'bank')
 enterE(0)
 const f=enemy,p=team[0]
 ok(tune55(p,f,'REND',100)===65,'plate')
 f.mark=true;ok(tune55(p,f,'REND',100)===100,'exposed')
 f.mark=false;ok(tune55(p,f,'BREACH',100)===120,'weak')
 crucible55.report.clear()
 for(let i=0;i<5;i++){active=p;act(f,1,'STRIKE')}
 ok(hot55(),'hot')
 active=team[1];use(1);ok(hot55(),'healing cannot reset')
 active=p;use(1);ok(!hot55(),'reset')
 exitE();enterE(3)
 const k=team.find(u=>u.i===4)
 for(let j=0;j<3;j++){
  k.hp=20;active=k;choose(foes[1]);use(1)
  ok(k.hp===(j<2?42:24),'rend healing '+j)
 }
 active=team.find(u=>!u.i);use(1)
 ok(!tired55('REND'),'rend restored')
 open20();ok($('#history20').textContent.includes('THE CRUCIBLE'),'intel');log20.close()
 exitE();ok(before===JSON.stringify(localStorage),'save isolation')
 return results
 }"""))
 assert not errors,errors
 b.close()
