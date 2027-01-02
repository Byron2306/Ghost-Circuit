"""Continuous browser run. Accelerates the clock and dialogue without setting milestones or party stats."""
import json, os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 intro=bool(os.getenv('PROLOGUE'))
 alternate=bool(os.getenv('ALTERNATE'))
 mobile=bool(os.getenv('MOBILE'))
 b=getattr(w,os.getenv('BROWSER','chromium')).launch(executable_path=os.getenv('CHROME') or None,args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':390,'height':844} if mobile else {'width':1280,'height':720})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 url=os.getenv('GAME_URL','http://127.0.0.1:8765/')
 p.goto(url,wait_until='domcontentloaded')
 E=p.evaluate
 p.wait_for_selector('nav button',timeout=60000)
 p.on("console",lambda msg:print(msg.text) if msg.type=='log' else None)
 assert not E('saved()')
 if intro:
  p.get_by_role('button',name='New shift').click()
  p.wait_for_function("mode==='opening'")
  p.wait_for_function("mode==='talk' && !film19",timeout=95000)
  print('Prologue completed')
 result=E("""async ([seed,legacy,spend,full,alternate,intro,present])=>{
 music=voices=fx=false;reduce=!present
 quietNight();stopScore70()
 const passages=[],report=[],snapshots=[],targets=[],routeSeed=seed
 const ok=(v,s)=>{if(!v)throw Error(s)}
 const frame73=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))
 let painted=0
 const paint=async()=>{
  if(!present)return
  const before=t
  await frame73()
  ok(t>before||mode==='title','animation stopped '+mode)
  painted++
 }
 const checkpoint=(name,chapter)=>{
  const d=read14(0,'.auto')
  ok(!preview30()&&!bank14(flags)&&d,'wrong bank or missing autosave '+name)
  ok(journey56().i===chapter&&journey56(d.flags).i===chapter,'wrong chapter '+name)
  ok(d.xp===xp&&d.credits===credits&&d.kit===kit&&d.boost===boost&&JSON.stringify(d.equip)===JSON.stringify(equip),'inventory mismatch '+name)
  ok(xp>=(report.at(-1)?.xp||0)&&credits>=0&&kit>=0&&level()>=1,'progress '+name)
  if(chapter===6)ok(d.deck&&d.deck.x===helm291.x&&d.deck.y===helm291.y&&d.deck.lead===helm291.lead,'ship position '+name)
  ok(d.time>(report.at(-1)?.time||0),'stale save '+name)
  ok((d.flags.reels56||0)===(1<<chapter)-1,'crossing mask '+name)
  ok(cleared56.slice(0,chapter).every(k=>d.flags[k])&&landed56.slice(0,chapter).every(k=>d.flags[k]),'incomplete '+name)
  const crew=members().map(u=>u.n)
  ok(crew.length===new Set(crew).size&&targets.every(n=>crew.includes(n)),'lost crew '+name)
  targets.splice(0,targets.length,...crew)
  const row={name,chapter:chapter+1,time:d.time,xp,level:level(),credits,kit,boost,crew,battles:battles.size,actions,steps,purchases,zone}
  console.log('CHECK '+JSON.stringify(row))
  report.push(row);snapshots.push(localStorage.getItem(key14(0,'.auto')))
 }
 const mark=async (name,i)=>{await frame73();checkpoint(name,i)}

 let hist={},casts=0,byChapter=Array(7).fill(0); Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296); let battles=new Set(),actions=0,steps=0,seen=new Set()
 const nav=()=>[...$('nav').children],btn=s=>nav().find(b=>!b.disabled&&b.textContent.endsWith(s))
 function click(s){let b=typeof s==='number'?nav()[s]:btn(s);if(!b||b.disabled)throw Error('missing '+s);b.click()}
 async function settle(){
 for(let i=0;i<400;i++){
 if(mode==='talk'){await paint();if(crossing56&&!seen.has(crossing56.n)){
   const n=crossing56.n
   ok(n===seen.size+1&&read14(0,'.auto')?.flags.passage56===n,'passage '+n)
   seen.add(n);passages.push(localStorage.getItem(key14(0,'.auto')))
  }click(0);continue}
 if(mode==='win'){click('Continue');continue}
 if(mode==='call29'){t+=.1;cinema29();continue}
 if(mode==='battle'){
 await paint()
 battles.add(foes);if(mission||duel54)console.log('Fight '+mission+' '+enemy.n+' LV '+level())
 for(let j=0;j<30000&&mode==='battle';j++){
 t+=.05;tick(.05)
 if(active&&team.includes(active)){
 await paint()
 if(void29()&&btn('CALL HOME')){if(!answered29)throw Error('premature summon');return}
 const p=active,heal=team.some(q=>q.hp&&q.hp<maxLife(q.i)*.78)
 if(duel54?.i===2&&alive().length>1&&enemy===foes[0])cycle(1)
 if(team.some(q=>!q.hp)&&kit)click(2)
 else if(!legacy&&p.i===3&&p.mp&&mission.startsWith("mind")&&foes[1].hp&&!foes[1].anchored)click("Anchor −1")
 else if(!legacy&&p.mp&&p.i===1&&heal)click(1)
 else if(!legacy&&p.mp>=2&&(!p.i&&forecast20(enemy).open||p.i===2&&enemy.mark)&&!read65(p,p.i?'STORM':'BREACH'))click(1)
 else if(!legacy&&pick65(p)!=null&&(duel54?.left||alive().length>1||hot55()||crucible55.heat>=2||read65(p,crucible55.last.get(p))||enemy.guard||enemy.tag53)){
  click('Spells');click('Cast '+spells[bookPage][0])
  casts++;byChapter[seen.size]++
 }
 else if(!legacy&&p.mp&&war53&&(match53(p,enemy)||crucible55?.heat>=2||read65(p,crucible55?.last.get(p)))){click('Tactics');click(0)}
 else click(p.mp&&[0,2,4,5].includes(p.i)||p.i===1&&heal&&p.mp?1:0)
 hist[anim?.name]=(hist[anim?.name]||0)+1; actions++
 }
 }
 if(mode==='battle')throw Error('battle timeout')
 continue
 }
 if(aboard291()&&route291.length){move291(.05);continue}
 return
 }
 throw Error('loop')
 }
 async function visit(id){
 for(let i=0;i<30;i++){
 const v=visible().find(a=>String(a[3])===id)
 if(!v)throw Error('missing marker '+id)
 navigate(v[0],v[1],v)
 if(!focusTarget)throw Error('no path '+id)
 for(let j=0;j<5000&&mode==='walk'&&(path.length||focusTarget);j++){t+=.04;move(.04);steps++}
 if(mode==='battle'&&!mission&&!duel54){await settle();continue}
 await settle();return
 }
 throw Error('walk timeout')
 }
 let purchases=0,losses=0
 function supply(regroup=false){
  if(!regroup){if(aboard291())click('Workshop');else bridgeOpen31(1)}
  const find=s=>[...bridge31.querySelectorAll('.body31 button')].find(b=>!b.disabled&&b.textContent.startsWith(s))
  if(!bridge31.open||page31!==1)throw Error('no workshop')
  for(let n=0;find('Claim ');n++){ok(n<10,'claim loop');(find('Claim 5')||find('Claim Votive')||find('Claim First light')||find('Claim ')).click()}
  for(const [j,u] of squad().slice(0,4).entries()){
   ;[...bridge31.querySelectorAll('.rail31 button')][j].click()
   if(who31!==u.i)throw Error('roster')
   for(let k=0;k<2;k++){
    const n=wares[k][u.i][equip[u.i][k]]
    const b=n&&(find('Build '+n)||find('Buy '+n))
    if(b){b.click();purchases++}
   }
   const fit=find('Install '+['Feedback','Capacitor','Induction','Induction'][j])
   if(fit)fit.click()
   for(let n=0;find('Calibrate');n++){ok(n<10,'calibration loop');find('Calibrate').click()}
  }
  bridge31.close()
  console.log(JSON.stringify({purchases,credits,salvage:scrap66(),freight:flags.freight66,ranks:party.map(u=>rank66(u.i)),equip}))
 }
 async function go(s){
 const other={'Keep Mum’s place':'Leave it open','Offer shells':'Protect the network','Keep the voices':'Sever the root','Take the chair':'Break the circuit','Share the rain':'Trade places','Shelter':'Listen','Fit brass':'Let it heal','Send our song':'Keep watch'}
 for(let k of s.split('/')){
 if(alternate)k=other[k]||k
 try{
 if(spend&&(mode==='walk'&&['@boss','@atlas','@way4','@o_west','@c0_wing1','@m0_d1'].includes(k)||aboard291()&&k==='The far side'))supply()
 await paint()
 if(k.startsWith('@'))await visit(k.slice(1))
 else if(k==='PLANT'){
 for(let n=0;bay26.page==='floor';n++){ok(n<100,'plant loop');click(guide26(bay26.hist.at(-1))[0])}
 }else if(k==='NEXT'){for(let i=0;i<35&&(btn('Next')||btn('Continue'));i++)click(0)}
 else if(k==='PRESS'){for(let i=0;i<20&&btn('Pull pin');i++)click(({Clamp:'Brace',Writ:'Pull pin',Vent:'Ram',Sweep:'Rebuild'})[cycle26[bay26.turn%6]])}
 else if(k==='STORY'){if(!btn('Next ›'))throw Error('expected story');for(let j=0;j<100&&btn('Next ›');j++){await paint();click('Next ›')}await settle()}
 else if(k==='REMEMBER'){for(let n=0;btn('Remember');n++){ok(n<8,'remember loop');click('Remember')}}
 else {if(aboard291()&&places29.includes(k))click('Deck map');click(k);await settle()}
 if(mode==='dead'&&mission==='mind4'&&!spend&&!legacy&&!losses){
  losses++
  const stock=savedKit,points=xp
  console.log('Loss at the Promise • '+credits+' CR')
  click('Workshop')
  ok(mode==='walk'&&kit===stock&&!flags.free15&&xp===points,'retreat')
  supply(true)
  await visit('m4_last');click('Engage');await settle()
  ok(flags.free15&&xp>=points&&purchases>0,'regroup failure')
 }
 }catch(e){console.log(JSON.stringify([k,mode,zone,round(),$('b').textContent,$('p').textContent,nav().map(b=>b.textContent),visible().map(a=>a[3]),mission]));throw e}
 }
 }
 if(intro)await settle();else await go('New shift/Skip')
 await mark('Selene',0)
 await go('@cell')
 if(full)await go('@1/@senn/Take my hand/@exit')
 await go('@3/@orra/@exit/@2/@relay/Forge ID/@exit/@5/@boss/Engage/Take Mum/Continue • II/Keep Mum’s place')
 await mark('Ark',1)
 await go('@atlas/@jack/Defend Atlas/@garden/@kesh/@root/Free the bell/@back/@bridge/@helm/Take the bridge')
 await go('@radio9/Enter plant/NEXT/PLANT/NEXT/PRESS/NEXT/Union hall/Return to ark/@radio9/Sever uplink/Broadcast • +3 attack/Deck 12/Enter deck')
 await go('@relay10/@trace10/@lock10/@cradle10/Tap meter/Hear amber/Hear blue/Trust blue/Protect Mum/Continue • III/Land')
 await mark('Meridian',2)
 if(full){
  bridgeOpen31(9);filter67=1;paint31(9)
  const lot=[...bridge31.querySelectorAll('.body31 button')].find(b=>b.textContent==='Attend auction')
  if(!lot)throw Error('no auction')
  lot.click()
  for(let n=0;n<30&&mode==='crown27'&&!flags.nyr;n++)click(0)
  click('Streets')
  if(!flags.nyr||members().length!==8||!newest14(0)?.flags.nyr)throw Error('recruitment')
  console.log('Eight aboard and saved')
 }
 await go('@way4/@core4/@way3/@core3/@way4/@way5/@core5/Wait in silence/@way2/@core2/Engage/@way1/@core1/Engage/Offer shells/Continue • IV/Land')
 await mark('Orchard',3)
 await go('@o_west/@o_petal1/@o_bell/Low/High/Low/Engage/@o_exit/@o_east/@o_petal2/@o_eggs/@o_bone/Engage/@o_exit/@o_north/@o_petal3/@o_baton/@o_organ/Engage/@o_exit/@o_cradle/@o_bed/@o_exit/@o_stump/@o_heart/Engage/Keep the voices/Continue • V/Dock')
 await mark('Cathedral',4)
 await go('@c0_wing1/@c1_cot/@c1_god/Face the god/Ask/@c1_back/@c0_wing2/@c2_sin/@c2_god/Face the god/Ask/@c2_back/@c0_wing3/@c3_bell/Name/Fault/Power/Consent/@c3_god/Face the god/Ask/@c3_back/@c0_ward/@c4_birth/@c4_back/@c0_throne/@c6_vicar/Face the god/Take the chair/Continue • VI/Answer')
 await mark('Pier Nine',5)
 await go('@m0_d1/@m1_rain/Shift • R/@m1_dry/@m1_trial/Eleven minutes/Engage/Shift • R/@m1_back')
 await go('@m0_d2/@m2_rain/Shift • R/@m2_dry/@m2_trial/Two rings/Engage/Shift • R/@m2_back')
 await go('@m0_d3/@m3_rain/Shift • R/@m3_dry/@m3_trial/A star/Engage/@m3_back/@m0_d4/@m4_call/@m4_last/Engage/Share the rain/Chapter VII/STORY')
 await mark('Peregrine',6)
 await go('Nursery/Cradle/Sun 1/Sun 2/Sun 3/STORY/Voiceprint/Playback/Rain/Wire/Star/Wire/Glass/STORY')
 await go('Last orchard/Listen/Grazer/Alone/Fang/Grazer/Seed/Alone/Grazer/STORY/The mess/Open/STORY/Shelter/Pressure lock/Repair/Fit brass/Outer skin/Ring bell/STORY')
 await mark('Awake',6)
 await go('The far side/Confront/Hold on/Hold on/Hold on/Hold on/REMEMBER/Sing back/STORY/CALL HOME/Call home/STORY/Send our song/STORY')
 await mark('Transmission',6)
 await go(alternate?'Take the fare/SENNA/STORY/Pull over/STORY/Roll credits':'Take the fare/BIT/STORY/Take the long way/STORY/Roll credits')
 await mark('Credits',6)
 await go('STORY/Cab Seven')
 if(!(flags.rides68&(alternate?8:2))||!(flags.verses68&(alternate?2:1)))throw Error('last fare')
 if(full&&spend){
  const money=credits,stock=kit
  await go('Last service/Depart/Hold on/Hold on/Hold on/Hold on/REMEMBER/Sing back/STORY/CALL HOME/Call home')
  if(!flags.trial68||credits!==money||kit!==stock||!newest14(0).flags.trial68)throw Error('last service')
  await mark('Encore',6)
 }
 if(!flags.home29||!flags.seen29||seen.size!==6||flags.reels56!==63||!flags.briggs||!newest14(0)?.flags.home29)throw Error('incomplete')
 if(spend&&(flags.freight66!==127||purchases<12||newest14(0).flags.freight66!==127))throw Error('missing freight or upgrades')
 const choices=['cup56','done11','ending12','end13','end15','mother29','home29'].map(k=>flags[k])
 ok(JSON.stringify(choices)===JSON.stringify(alternate?[2,'net','cut','break','stay',2,2]:[1,'shell','keep','chair','rain',1,1]),'choices '+JSON.stringify(choices))
 ok(![1,2,3,4,5].some(n=>newest14(n)),'practice bank written')
 return {routeSeed,painted,losses,passages,choices,report,snapshots,casts,byChapter,hist,battles:battles.size,actions,steps,seen:[...seen]}
 }""",[int(os.getenv("SEED","65")),bool(os.getenv("LEGACY")),bool(os.getenv("SPEND")),bool(os.getenv("FULL_CREW")),alternate,intro,bool(os.getenv("PRESENT"))])
 assert not errors,errors
 saves=result.pop('snapshots')
 passages=result.pop('passages')
 print('RESULT',json.dumps(result,ensure_ascii=False))
 # The campaign has finished. Exercise Continue from the title in an isolated
 # second browser context so no earlier checkpoint can affect the live run.
 q=b.new_page(viewport=p.viewport_size)
 q.on('pageerror',lambda e:errors.append(str(e)))
 q.goto(url,wait_until='domcontentloaded')
 q.wait_for_selector('nav button',timeout=60000)
 def resume(raw):
  q.evaluate('''raw=>{
   localStorage.clear()
   localStorage.setItem(key14(0,'.auto'),raw)
   title()
   const d=parse30(raw)
   if(d.deck&&!$('p').textContent.includes('Peregrine • '+places29[nearest291(d.deck.x,d.deck.y)]))throw Error('wrong Continue location')
  }''',raw)
  q.get_by_role('button',name='Continue',exact=False).first.click(timeout=5000)
 for n,raw in enumerate(passages,1):
  resume(raw)
  q.evaluate('''n=>{
   if(crossing56?.n!==n||flags.passage56!==n)throw Error('resume crossing '+n)
   for(let j=0;j<80&&crossing56;j++)$('nav button').click()
   if(crossing56||flags.passage56||flags.reels56!==(1<<n)-1)throw Error('finish crossing '+n)
  }''',n)
 print('CROSSINGS RESTORED',len(passages))
 for raw,row in zip(saves,result['report']):
  resume(raw)
  q.evaluate("""([row,raw])=>{
    const saved=parse30(raw),actual=snapshot14()
    if(!saved||preview30()||!['walk','ark29'].includes(mode))throw Error('resume '+row.name)
    for(const k of ['xp','credits','kit','boost','zone','X','Y','equip','deck','flags','route','smoke','ward','distance'])
     if(JSON.stringify(actual[k])!==JSON.stringify(saved[k]))throw Error(row.name+' restore '+k+' '+JSON.stringify([actual[k],saved[k]]).slice(0,180))
    if(row.chapter===7&&!aboard291())throw Error(row.name+' dropped off ship')
    if(level()!==row.level||members().map(u=>u.n).join()!==row.crew.join())throw Error('crew restore '+row.name)
  }""",[row,raw])
 print('RESTORED',len(saves))
 # Damage only the isolated test copy. The title must select the intact backup.
 q.evaluate("""raw=>{
  localStorage.clear()
  const key=key14(0,'.auto')
  localStorage.setItem(key+'.old',raw)
  localStorage.setItem(key,raw.slice(0,-12))
  title()
 }""",saves[-1])
 q.get_by_role('button',name='Continue',exact=False).first.click(timeout=5000)
 assert q.evaluate("""raw=>{
  const original=parse30(raw)
  return toast14==='BACKUP RESTORED'&&aboard291()&&flags.home29===original.flags.home29&&
   flags.rides68===original.flags.rides68&&xp===original.xp&&credits===original.credits&&
   JSON.stringify(equip)===JSON.stringify(original.equip)
 }""",saves[-1])
 print('BACKUP RESTORED')
 assert not errors,errors
 b.close()
