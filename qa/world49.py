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
 E("()=>{music=voices=fx=false;reset();party=makeParty14();route='';walk()}")
 def click(label):
  assert E("""s=>{let btn=[...document.querySelectorAll(bridge31.open?'#bridge31 button':'nav button')].find(b=>!b.disabled&&b.textContent.includes(s));if(btn)btn.click();return !!btn}""",label),(label,E("[mode,$('b').textContent,$('nav').innerText]"),errors)
 def send(j):
  for _ in range(E('scenes49(next49()).length')):click('Continue' if E("mode==='talk'") else 'Next')
  label=E("j=>replies49[next49()][j][0]",j)
  click(label);click('Back');click(label);click('Send reply')
  assert E('bridge31.open&&page31===8'),errors
  click('Close')
 old=E('pack30(snapshot14())')
 for j in (0,1):
  E('s=>restore14(parse30(s))',old)
  for i in range(7):
   E("""i=>{
    Object.assign(flags,[{},{boarded:true,chapter2:true,soup33:2},{verdict:'names',landed11:true},{done11:'shell',arr12:true,kesh:true,atlas:true},{ending12:'door',enter13:true,orra:true},{end13:'open',enter15:true,senn:true},{end15:'rain',signal29:true,echo29:7,mother29:1}][i])
    if(i===6){embark291();map29();return}
    distance=150;zone=stops49[i][0];X=36;Y=[50,46,33,40,40,40][i];walk()
    check14(snapshot14())
    const v=visitor49();navigate(v[0],v[1],v)
    for(let n=0;n<80&&mode==='walk';n++)move(.04)
   }""",i)
   if i==6:click('World');click('Answer call')
   else:assert E("mode==='talk'"),(i,E('[zone,X,Y,mode,near]'),errors)
   p.wait_for_timeout(20)
   send(j)
   assert E("read14(0,'.auto')?.flags?.fare49")==str(j+1)*(i+1),(i,E('[flags,toast14]'))
   E("restore14(read14(0,'.auto'))")
   assert not errors,errors
  assert E('aboard291()')
  print(j,E("()=>{start29();return [res29,patchG25(),maxLife(0),flags.heat27]}"))
  assert E("res29")==25*j
  assert E('patchG25()')==37+2*j
  assert E('flags.heat27')==2*(1-j)
  before=E('stamp14()')
  click('World');click('Replay call');click('Skip scene');click('Close')
  assert E('stamp14()')==before
  E("""()=>{for(let m=0;m<128;m++){let d=snapshot14();d.flags.fare49=Array.from({length:7},(_,i)=>1+(m>>i&1)).join('');check14(parse30(pack30(d)))}}""")
 E('s=>restore14(parse30(s))',old)
 assert E("""()=>['','11','x',11,'123','11111111'].every(v=>{let d=snapshot14();d.flags.fare49=v;try{check14(d)}catch{return true}return false})""")
 E('crew()');click('World');click('Answer call')
 for _ in range(4):click('Continue')
 click('Later')
 assert E('next49()===0')
 # Verify the modifiers on their real consumers, including a second Crown specialist.
 assert E("""()=>{
  const original=pack30(snapshot14()),results=[]
  for(const v of ['1111111','2222222']){
   restore14(parse30(original))
   flags={fare49:v,chapter2:true,enter15:true,end13:'open',senn:true,end15:'both',signal29:true,echo29:7,mother29:1}
   shop(0);const price=$('nav').innerText.includes('Buy 67 CR')
   zone=20;mode='walk';open27();op27.j=0;admit27();op27.second=true;admit27()
   const blocks=op27.guard;op27=null
   fight29()
   const g=team[0].g,first=pulse
   split29=true;res29=100;active=team[0];ask29();invoke29(team[0],true);resolve29()
   results.push([price,blocks,g,first,guard29])
  }
  restore14(parse30(original))
  return results
 }""")==[[True,0,75,1,5],[False,1,81,2,4]]
 assert E("""()=>{
  const before=JSON.stringify(localStorage)
  rehearsal29();flags.signal29=true;map29()
  for(let i=0;i<7;i++){
   call49(i,true)
   $('nav').children[1].click();$('nav').children[i%2].click();$('nav').children[0].click()
   bridge31.close()
  }
  if(flags.fare49!=='1212121'||members().some(p=>!memory49(p.i)))return false
  let seen=new Set()
  for(let f of ['1111111','2222222'])for(let home of [1,2]){
   flags.fare49=f;flags.home29=home;seen.add(fareEnd49())
  }
  exit29()
  return seen.size===4&&before===JSON.stringify(localStorage)
 }""")
 assert not errors,errors
 print('7 stops, two campaign paths, 128 saves, legacy, replay and invalid flags OK')
 b.close()
