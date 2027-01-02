import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-gpu','--disable-accelerated-2d-canvas','--js-flags=--max-old-space-size=280'])
 p=b.new_page(viewport={'width':840,'height':480})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(os.getenv('GAME_URL','http://127.0.0.1:8765/'))
 E=p.evaluate
 p.wait_for_selector('nav button',timeout=18000)
 results=E("""()=>{
 music=voices=fx=false;reduce=true
 const ok=(v,m)=>{if(!v)throw Error(m+' '+mode+' '+$('b').textContent)}

 const skip=()=>{for(let k=0;mode==='talk'&&k<90;k++)shot17.advance()}
 const before=JSON.stringify(localStorage)
 // Verify cash-out once even when the second command hits three targets.
 enterE(2)
 {
  const [v,b,o]=team,s=crucible55
  function fire(p,j){
   active=p;anim=null;castSpell(j);record20(anim);anim=null
  }
  fire(v,0)
  ok(s.spark===v&&v.mp===1,'spark primed')
  const base=tune55(v,enemy,'ARC NET',100)
  ok(base<100&&s.spark===v,'self read')
  s.report.clear()
  fire(b,2)
  ok(v.mp===2&&!s.spark&&events20.at(-1).action.includes('SPARK'),'one refund across pack')
  s.heat=s.limit;v.hp-=15
  fire(o,1)
  ok(s.spark===o&&!s.heat,'mend resets')
  active=v;use(0)
  ok(!s.spark&&o.mp===3,'support refund')
  s.heat=s.limit
  fire(b,1)
  ok(!s.spark&&hot55(),'overheal')
 }
 exitE()
 for(const [i,j] of [[0,0],[1,4],[2,2],[3,2],[4,3]]){
  enterE(i)
  const s=duel54
  choose(s.f);active=team[0];act(s.f,99999,'STRIKE')
  anim=null;active=team[1];castSpell(j);record20(anim)
  ok(s.clears===1&&crucible55.open===2,'spell counter '+i)
  exitE()
 }
 // Practice with one specialist and three unspecialised crew. The full roster
 // is available here even before the corresponding story recruitments.
 let seed=65
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const results=[]
 for(let i=0;i<7;i++){
  let wins=0,casts=0,turns=0,loss=[]
  for(let id=0;id<16;id++){
   const hero=id>>1
   if(i===6)rehearsal29(true)
   else enterE(i)
   Object.assign(flags,{orra:true,senn:true,kesh:true,atlas:true,briggs:true,nyr:true,order:[hero,...[0,1,2,3].filter(j=>j!==hero)]})
   if(i===6)fight29()
   else{
    const [,m,pack]=finaleE[i]
    if(pack)conflict(m,pack);else battle(3)
   }
   const lead=team[0],mask=[1,3,7,15,47][points24(xp)-1]+64*(id%2)
   ok(lead.i===hero&&valid24(mask,xp),'illegal build '+id)
   lead.spec24=mask
   let fired=false
   for(let j=0;j<8000;j++){
    skip()
    if(mode!=='battle')break
    t+=.08
    if(anim)anim.time=t-6
    tick(.08)
    if(!active||!team.includes(active))continue
    turns++
    const p=active,f=duel54.f
    choose(alive().find(u=>u!==f)||alive()[0])
    if(p===lead&&p.mp>=2&&(!fired||crucible55.heat||crucible55.relay!==p)){
     cast24(p);ok(anim?.specFX===id,'skill '+id);fired=true
    }
    else if(p.i===1&&p.mp&&team.some(u=>u.hp&&u.hp<maxLife(u.i)*.65))use(1)
    else if(p.i===3&&p.mp&&i===5&&f.hp&&!f.anchored)powers15(p)[0][1]()
    else if(p.mp&&p.i===0&&forecast20(enemy).open)use(1)
    else if(p.mp&&p.i===2&&enemy.mark&&!read65(p,'STORM'))use(1)
    else if(pick65(p)!=null&&(alive().length>1||duel54.left||crucible55.heat>=2)){
     castSpell(pick65(p));casts++
    }
    else if(p.mp&&(match53(p,enemy)||crucible55.heat>=2||!p.i))artOrder53()
    else use(0)
   }
   ok(fired&&mode!=='battle','timeout '+i+' '+id)
   if(i===6?split29&&page29==='erase':!alive().length)wins++
   else loss.push(id)
   if(i===6)exit29();else exitE()
  }
  results.push({chapter:i+1,wins,casts,turns,loss})
 }
 ok(before===JSON.stringify(localStorage),'save isolation')
 return results
 }""")
 print(results)
 assert all(row["wins"]==16 for row in results),results
 assert not errors,errors
 b.close()
