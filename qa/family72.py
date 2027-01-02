"""Production pass. Point GAME_URL at the served build or unpacked offline HTML."""
import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
 p=b.new_page()
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(os.environ['GAME_URL'],wait_until='domcontentloaded')
 p.wait_for_selector('nav button')
 for width,height in [(390,844),(1280,720)]:
  p.set_viewport_size(dict(width=width,height=height))
  E=p.evaluate
  E("""()=>{
   music=voices=fx=false; reduce=true
   window.check72=(v,s)=>{if(!v)throw Error(s)}
   window.tap72=s=>{
    const el=[...$('nav').children].find(x=>x.textContent.endsWith(s))
    check72(el&&!el.disabled,s+' missing from '+$('nav').textContent)
    el.click()
   }
   start();while(mode==='talk')shot17.advance()
   check72($('nav').children.length<=6,'opening controls')
   tap72('More');check72($('nav').textContent.includes('Saves'),'saves');tap72('Less')
   check72(invitation72().name===arcs22[0][1],'first invitation')
   Object.assign(flags,{chapter2:true,atlas:true,senn:true})
   walk();tap72('Quarters');tap72('Visit')
   check72(room22===-2&&$('nav').textContent.includes('Watch')&&!flags.bond22_4,'optional chess')
   flags.bond22_4=true;flags.arc22_1=2
   deck22();tap72('Visit');check72(room22===1,'continue cabin')
   flags.arc22_1=3;flags.kept22_1=0
   pairMenu22(0);tap72('VEX • Cabin');check72(room22===0,'locked bond shortcut')
   leave22();bridgeOpen31(0)
   check72(bridge31.textContent.includes('OFF DUTY'),'crew invite')
   bridge31.close()
   rehearsal29();tap72('Skip scene');chart291()
   check72(course72().includes('Nursery')&&!$('nav').textContent.includes('Family album'),'spoiler')
   flags.echo29=7;check72(course72().includes('mess'),'wake')
   flags.mother29=1;chart291();tap72('Family album')
   check72($('p').textContent.includes('wall'),'family album')
   for(let i=0;i<6;i++){draw48();tap72('Next')}
   draw48();tap72('Previous');tap72('Return')
   check72(page29==='map','album return')
   tap72('Back')
   finish29(true);for(let i=0;i<3;i++)tap72('Next ›')
   check72(chorus72===3&&pick28(0)===lullaby28,'first answer')
   tap72('Back');check72(chorus72===2&&pick28(0)===remember28,'rewind')
   tap72('Next ›');tap72('Next ›')
   check72(chorus72===4,'chorus')
  }""")
  if os.getenv('CAPTURE'):p.screenshot(path=os.environ['CAPTURE']+str(width)+'.png')
  E("""()=>{
   tap72('Next ›');check72($('p').textContent.includes('We grew up'),'Vex')
   tap72('Next ›');check72(chorus72===-1&&!flags.home29,'before choice')
   const before=credits
   tap72('Revisit scene');check72(chorus72===0,'revisit')
   tap72('Skip scene');check72(!flags.home29&&credits===before,'no decision or reward')
   tap72('Keep watch');tap72('Next ›');check72(flags.home29===2,'watch')
   sim29=false;station68(true);tap72('Family album');tap72('Return')
   check72($('nav').textContent.includes('Take the fare'),'fare return')
  }""")
  assert not errors,errors
  print(width,'field, crew, map, album, chorus, choice OK')
 b.close()
