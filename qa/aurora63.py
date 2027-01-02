import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':840,'height':480})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(os.getenv('GAME_URL','http://127.0.0.1:8765/'))
 E=p.evaluate
 p.wait_for_selector('nav button',timeout=75000)
 for width,height in [(1440,720),(390,844)]:
  p.set_viewport_size({'width':width,'height':height})
  result=E("""shots=>{
   function check(v,s){if(!v)throw Error(s)}
   music=voices=fx=false
   const views=[],spellsSeen=new Set(),pathsSeen=new Set()
   let renders=0
   function setup(i){
    mode='title';demoC=-1;playC(i);anim=null;active=team.find(p=>p.i===i)
    active.mp=3;active.hp=Math.ceil(maxLife(i)/2)
    active.load26=90;display16()
    for(let p of foes){p.hp=p.max=1000;p.mark=true}
    return active
   }
   function render(capture){
    let hp=()=>team.concat(foes).map(u=>[u.hp,u.mp,u.shieldD]).join()
    const before=hp()
    for(let f of [.1,.39,.52,.77,.97]){
     anim.time=t-f*anim.len
     arena16();fight();impact16();effectsT(anim)
     if(anim.specFX!=null)fx24(anim)
     glintB24(anim)
     if(shots&&capture&&f===.52)views.push(cv.toDataURL())
     renders++
    }
    check(hp()===before,'render mutated combat')
   }
   for(let quiet of [false,true]){
    reduce=quiet
    for(let j=0;j<9;j++){
     setup(0);if(j===5)team[1].hp=0
     castSpell(j);check(anim.j===j,'spell '+j);spellsSeen.add(anim.name)
     render(!quiet)
    }
    for(let id=0;id<16;id++){
     for(let tier=0;tier<(id<14?3:2);tier++){
      let p=setup(id>>1)
      p.spec24=63+64*(id%2);p.relic24=tier?13+id%2:0
      flags['awaken24_'+id]=tier===2
      cast24(p)
      check(anim?.specFX===id,'path '+id)
      check(!!anim.relicName===!!tier&&!!anim.relicName?.startsWith('★')===(tier===2),'weapon '+id)
      pathsSeen.add(anim.name)
      render(!quiet&&tier===(id<14?2:1))
     }
    }
    let p=setup(0);mode='ark29';page29='request';used29=false;invoke29(p,false)
    check(mode==='call29','summon')
    let cut=cut29
    for(let r of [.06,.23,.46,.66,.81,.96]){
     t=cut.start+(quiet?3*r:r<.3?cut.at.at(-1)*r/.3:cut.at.at(-1)+12*(r-.3)/.7)
     cinema29()
     if(shots&&!quiet)views.push(cv.toDataURL())
    }
    resolve29();check(anim.home29&&used29&&team.every(u=>u.hp===maxLife(u.i)),'recovery')
    render(!quiet)
   }
   mode='title';anim=null
   check(pathsSeen.size===16&&spellsSeen.size===9,'coverage')
   return {renders,views}
  }""",bool(os.getenv('AURORA_SHOTS')) and width==1440)
  print(width,result['renders'])
  if result['views']:
   import base64
   from pathlib import Path
   for j,data in enumerate(result['views']):
    (Path(os.environ['AURORA_SHOTS'])/f'view{j:02d}.png').write_bytes(base64.b64decode(data.split(',')[1]))
 assert not errors,errors
 b.close()
