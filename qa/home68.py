import os
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-accelerated-2d-canvas','--js-flags=--max-old-space-size=280','--disable-gpu','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
 p=b.new_page(viewport={'width':720,'height':480})
 errors=[]
 p.on('pageerror',lambda e:(errors.append(str(e)),print(e.stack)))
 url=os.getenv('GAME_URL')
 if not url:
  from tempfile import TemporaryDirectory
  from zipfile import ZipFile
  folder=TemporaryDirectory(dir=Path.cwd())
  with ZipFile('Ghost-Circuit-R39B.1-The-Definitive-Sound-offline.zip') as z:z.extractall(folder.name)
  url=(Path(folder.name)/'index.html').as_uri()
 p.goto(url,wait_until='domcontentloaded')
 p.wait_for_selector('nav button',timeout=30000)
 E=p.evaluate
 for width,height in [(1250,760),(390,844)]:
  p.set_viewport_size(dict(width=width,height=height))
  print(width,E("""()=>{
   music=voices=fx=false;reduce=true
   const ok=(v,m)=>{if(!v)throw Error(m)}
   const tap=s=>{
    const b=[...$('nav').children].find(q=>q.textContent.replace(' ◆','').endsWith(s))
    ok(b&&!b.disabled,s+' '+$('nav').textContent)
    b.click();draw29()
   }
   const through=()=>{for(let j=0;j<24&&$('nav').textContent.includes('Next ›');j++)tap('Next ›')}
   for(let choice of [1,2]){
    reset();sim29=false;party=makeParty14();zone=35;X=36;Y=40;route='';equip=party.map(()=>[2,2]);kit=12
    flags={chapter2:true,senn:true,enter15:true,end13:'open',end15:'rain',order:[0,1,3],signal29:true,echo29:7,mother29:1}
    map29(0);let money=credits,levelBefore=xp
    end29(choice);tap('Skip scene');tap('Take the fare')
    ok(!$('nav').textContent.includes('NÝR'),'missing recruit')
    tap('Alone');through()
    ok(!$('nav').textContent.includes('Let her drive'),'third gate')
    tap('Pull over');through();tap('Roll credits');tap('Deck');tap('Cab Seven')
    ok(flags.rides68===1&&flags.verses68===2,'solo')
    end29(3-choice);through()
    ok(flags.home29===choice&&money+1000===credits&&levelBefore+300===xp,'reward')
    Object.assign(flags,{atlas:true,orra:true,kesh:true,briggs:true,bayStage:3,writ26:1,nyr:true,arks48:15,cargo48:15,scan48:255})
    for(let i=0;i<8;i++){
     flags.dawn48=i%3+1;flags['arc22_'+i]=3;flags['kept22_'+i]=i%2
     station68();tap('Take the fare');tap(i?party[i].n:'Alone')
     for(let j=0;j<4;j++)tap('Next ›')
     ok(pick28(0)===crew28[i]&&$('p').textContent===rides68[i][1+i%2],'personal scene')
     through();ok(pick28(0)===reprise68,'music')
     tap(['Pull over','Take the long way','Let her drive'][i%3]);through();tap('Roll credits');through()
     tap('Cab Seven')
    }
    check14(snapshot14());restore14(read14(0,'.auto'))
    ok(flags.verses68===7&&flags.rides68===255,'reload '+JSON.stringify(flags))
    bridgeOpen31(9);filter67=0;paint31(9)
    const entry=[...bridge31.querySelectorAll('button')].find(b=>b.textContent==='Return tickets')
    ok(entry&&bridge31.textContent.includes('8 / 8 rides'),'manifest')
    entry.click()
    const before=stamp14()
    tap('Other answer');tap('BIT');through();tap('Take the long way');through()
    ok($('p').textContent.includes(choice===1?'good time':'harmony'),'other answer')
    tap('Roll credits');through();tap('Cab Seven');ok(before===stamp14(),'preview wrote progress')
    flags.bond22_14=true
    ride68(7);through()
    ok(pick28(0)===reprise68,'bond reprise')
    tap('Station');tap('Last service');tap('Depart')
    ok(enemy.encore68&&mode==='battle','encore')
    enemy.hp-=400;const hp=enemy.hp
    for(let j=0;j<2;j++)feed29({p:team[0],name:'STRIKE'})
    ok(enemy.hp>hp,'echo')
    kit=1;finish29(false);ok(kit===12&&!flags.trial68,'retry')
    tap('Retry');kit=0;finish29(true);tap('Cab Seven')
    ok(kit===12&&flags.trial68&&read14(0,'.auto').flags.trial68,'clear')
   }
    tap('Disembark');bridgeOpen31(9);filter67=0;paint31(9)
    const board=[...bridge31.querySelectorAll('button')].find(b=>b.textContent==='Board Peregrine')
    ok(board,'boarding link');bridge31.close()
   return 'both signals, rides, three stops, preview, credits, retry and save OK'
  }"""))
  E('()=>{reduce=false;stop68(0,false,true)}')
  p.wait_for_timeout(720)
  p.screenshot(path='/tmp/turn68-'+str(width)+'.png')
 assert not errors,errors
 b.close()
