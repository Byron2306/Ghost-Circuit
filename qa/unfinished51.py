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
 import json,pathlib
 fixtures=[json.load(open('tests/fixtures/'+i+'.json')) for i in ('I-budget','II','III','IV','V','VI','VI-rain')]
 print(E("""ds=>{
 const assert=(v,m)=>{if(!v)throw Error(m+' '+mode+' '+$('nav').innerText)}
 const nav=i=>{let q=$('nav').children[i];assert(q&&!q.disabled,'button '+i);q.click()}
 const pick=s=>{let q=[...bridge31.querySelectorAll('button')].find(b=>b.textContent.includes(s));assert(q&&!q.disabled,'missing '+s);q.click()}
 const close=()=>{if(bridge31.open)bridge31.close()}
 music=voices=fx=false;reduce=true
 for(let branch=0;branch<2;branch++){
  let cases={}
  for(let n=0;n<6;n++){
   let d=structuredClone(ds[n])
   Object.assign(d.flags,cases);restore14(d)
   zone=stops49[n][0];X=36;Y=[50,46,33,40,40,40][n];distance=200;walk()
   let [i,,,name,,,,,right]=sites51[n],v=stage51(i)
   crew();pick('Quests');pick('Unfinished Business');pick(files51[i][0]);pick('Walk to evidence')
   for(let j=0;j<200&&mode==='walk';j++)move(.04)
   assert($('b').textContent.includes(name),'route '+n+' '+$('b').textContent)
   nav((right+1)%3);nav(0);nav(right)
   if(v){nav(branch);nav(1);nav(branch)}
   const stale=$('nav').children[0]
   nav(0);const stamp=stamp14();stale.click()
   assert(stamp===stamp14()&&bridge31.open,'duplicate')
   close()
   restore14(read14(0,'.auto'))
   assert(stage51(i)===(v?2+branch:1)&&!signal51(),'persist '+n)
   cases['case51_'+i]=stage51(i)
  }
  const d=structuredClone(ds[6]);Object.assign(d.flags,cases,{signal29:true,echo29:7,mother29:1})
  restore14(d);embark291();map29()
  const epoch=galaxy50().clock
  steps14=89.95;keys={d:true};move291(.05);keys={}
  assert(galaxy50().clock===epoch+1,'ship travel')
  openWorld49();pick('Unfinished Business');pick('Open the meter')
  nav(0);nav(1);nav(2);nav(0);nav(2);nav(1);nav(0);nav(1);nav(branch);nav(0)
  close();restore14(read14(0,'.auto'));start29()
  assert(flags.room51===1+branch&&res29===(branch?0:10),'cab')
  assert(steps14>0&&steps14<1,'partial clock')
 }
 restore14(ds[0]);assert(!valid51({case51_1:1})&&!valid51({room51:2})&&!valid51({case51_0:2}),'sequence')
 const d=structuredClone(ds[6]);Object.assign(d.flags,{signal29:true,echo29:7,mother29:1})
 restore14(d);embark291();map29()
 for(let n=0;n<6;n++){
  const i=sites51[n][0]
  desk51(i);pick('Recover recording');nav(sites51[n][8]);if(stage51(i))nav(0);nav(0);close()
 }
 assert(closed51(),'recovered clues')
 return 'Six routes, retries, both endings, ship time, old saves and late recovery passed'
 }""",fixtures))
 assert not errors,errors
 b.close()
