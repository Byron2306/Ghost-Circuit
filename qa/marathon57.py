"""Continuous browser run. Accelerates the clock and dialogue without setting milestones or party stats."""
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
 p.on("console",lambda msg:print(msg.text) if msg.type=='log' else None)
 E("""([seed,legacy,spend,full])=>{
 music=voices=fx=false;reduce=true
 let hist={},casts=0,byChapter=Array(7).fill(0); Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296); let battles=new Set(),actions=0,steps=0,seen=new Set()
 const nav=()=>[...$('nav').children],btn=s=>nav().find(b=>!b.disabled&&b.textContent.endsWith(s))
 function click(s){let b=typeof s==='number'?nav()[s]:btn(s);if(!b||b.disabled)throw Error('missing '+s);b.click()}
 function settle(){
 for(let i=0;i<400;i++){
 if(mode==='talk'){if(crossing56)seen.add(crossing56.n);click(0);continue}
 if(mode==='win'){click('Continue');continue}
 if(mode==='call29'){t+=.1;cinema29();continue}
 if(mode==='battle'){
 battles.add(foes);if(mission||duel54)console.log('Fight '+mission+' '+enemy.n+' LV '+level())
 for(let j=0;j<30000&&mode==='battle';j++){
 t+=.05;tick(.05)
 if(active&&team.includes(active)){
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
 else if(!legacy&&p.mp&&war53&&(match53(p,enemy)||crucible55?.heat>=2||read65(p,crucible55?.last.get(p))))artOrder53()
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
 function visit(id){
 let z=zone
 for(let i=0;i<30;i++){
 const v=visible().find(a=>String(a[3])===id)
 if(!v)throw Error('missing marker '+id)
 navigate(v[0],v[1],v)
 if(!focusTarget)throw Error('no path '+id)
 for(let j=0;j<5000&&mode==='walk'&&(path.length||focusTarget);j++){t+=.04;move(.04);steps++}
 if(mode==='battle'&&!mission&&!duel54){settle();continue}
 settle();return
 }
 throw Error('walk timeout')
 }
 let purchases=0
 function supply(){
  if(aboard291())click('Workshop');else bridgeOpen31(1)
  const find=s=>[...bridge31.querySelectorAll('.body31 button')].find(b=>!b.disabled&&b.textContent.startsWith(s))
  if(!bridge31.open||page31!==1)throw Error('no workshop')
  while(find('Claim '))(find('Claim 5')||find('Claim Votive')||find('Claim First light')||find('Claim ')).click()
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
   while(find("Calibrate"))find("Calibrate").click()
  }
  bridge31.close()
  console.log(JSON.stringify({purchases,credits,salvage:scrap66(),freight:flags.freight66,ranks:party.map(u=>rank66(u.i)),equip}))
 }
 function go(s){
 for(let k of s.split('/')){
 try{
 if(spend&&(mode==='walk'&&['@boss','@atlas','@way4','@o_west','@c0_wing1','@m0_d1'].includes(k)||aboard291()&&k==='The far side'))supply()
 if(k.startsWith('@'))visit(k.slice(1))
 else if(k==='PLANT'){
 while(bay26.page==='floor')click(guide26(bay26.hist.at(-1))[0])
 }else if(k==='NEXT'){for(let i=0;i<35&&(btn('Next')||btn('Continue'));i++)click(0)}
 else if(k==='PRESS'){for(let i=0;i<20&&btn('Pull pin');i++)click(({Clamp:'Brace',Writ:'Pull pin',Vent:'Ram',Sweep:'Rebuild'})[cycle26[bay26.turn%6]])}
 else if(k==='STORY'){if(!btn('Next ›'))throw Error('expected story');for(let j=0;j<100&&btn('Next ›');j++)click('Next ›');settle()}
 else if(k==='REMEMBER'){while(btn('Remember'))click('Remember')}
 else {if(aboard291()&&places29.includes(k))click('Deck map');click(k);settle()}
 }catch(e){console.log(JSON.stringify([k,mode,zone,round(),$('b').textContent,$('p').textContent,nav().map(b=>b.textContent),visible().map(a=>a[3]),mission]));throw e}
 }
 }
 go('New shift/Skip/@cell')
 if(full)go('@1/@senn/Take my hand/@exit')
 go('@3/@orra/@exit/@2/@relay/Forge ID/@exit/@5/@boss/Engage/Take Mum/Continue • II/Keep Mum’s place')
 go('@atlas/@jack/Defend Atlas/@garden/@kesh/@root/Free the bell/@back/@bridge/@helm/Take the bridge')
 go('@radio9/Enter plant/NEXT/PLANT/NEXT/PRESS/NEXT/Union hall/Return to ark/@radio9/Sever uplink/Broadcast • +3 attack/Deck 12/Enter deck')
 go('@relay10/@trace10/@lock10/@cradle10/Tap meter/Hear amber/Hear blue/Trust blue/Protect Mum/Continue • III/Land')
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
 go('@way4/@core4/@way3/@core3/@way4/@way5/@core5/Wait in silence/@way2/@core2/Engage/@way1/@core1/Engage/Offer shells/Continue • IV/Land')
 go('@o_west/@o_petal1/@o_bell/Low/High/Low/Engage/@o_exit/@o_east/@o_petal2/@o_eggs/@o_bone/Engage/@o_exit/@o_north/@o_petal3/@o_baton/@o_organ/Engage/@o_exit/@o_cradle/@o_bed/@o_exit/@o_stump/@o_heart/Engage/Keep the voices/Continue • V/Dock')
 go('@c0_wing1/@c1_cot/@c1_god/Face the god/Ask/@c1_back/@c0_wing2/@c2_sin/@c2_god/Face the god/Ask/@c2_back/@c0_wing3/@c3_bell/Name/Fault/Power/Consent/@c3_god/Face the god/Ask/@c3_back/@c0_ward/@c4_birth/@c4_back/@c0_throne/@c6_vicar/Face the god/Take the chair/Continue • VI/Answer')
 go('@m0_d1/@m1_rain/Shift • R/@m1_dry/@m1_trial/Eleven minutes/Engage/Shift • R/@m1_back')
 go('@m0_d2/@m2_rain/Shift • R/@m2_dry/@m2_trial/Two rings/Engage/Shift • R/@m2_back')
 go('@m0_d3/@m3_rain/Shift • R/@m3_dry/@m3_trial/A star/Engage/@m3_back/@m0_d4/@m4_call/@m4_last/Engage/Share the rain/Chapter VII/STORY')
 go('Nursery/Cradle/Sun 1/Sun 2/Sun 3/STORY/Voiceprint/Playback/Rain/Wire/Star/Wire/Glass/STORY')
 go('Last orchard/Listen/Grazer/Alone/Fang/Grazer/Seed/Alone/Grazer/STORY/The mess/Open/STORY/Shelter/Pressure lock/Repair/Fit brass/Outer skin/Ring bell/STORY')
 go('The far side/Confront/Hold on/Hold on/Hold on/Hold on/REMEMBER/Sing back/STORY/CALL HOME/Call home/STORY/Send our song/STORY')
 go('Take the fare/BIT/STORY/Take the long way/STORY/Roll credits/STORY/Cab Seven')
 if(!(flags.rides68&2)||!(flags.verses68&1))throw Error('last fare')
 if(full&&spend){
  const money=credits,stock=kit
  go('Last service/Depart/Hold on/Hold on/Hold on/Hold on/REMEMBER/Sing back/STORY/CALL HOME/Call home')
  if(!flags.trial68||credits!==money||kit!==stock||!newest14(0).flags.trial68)throw Error('last service')
  console.log('Last service cleared')
 }
 if(!flags.home29||!flags.seen29||seen.size!==6||flags.reels56!==63||!flags.briggs||!newest14(0)?.flags.home29)throw Error('incomplete')
 if(spend&&(flags.freight66!==127||purchases<12||newest14(0).flags.freight66!==127))throw Error('missing freight or upgrades')
 console.log(JSON.stringify({casts,byChapter,hist,battles:battles.size,actions,steps,seen:[...seen]}))
 }""",[int(os.getenv("SEED","65")),bool(os.getenv("LEGACY")),bool(os.getenv("SPEND")),bool(os.getenv("FULL_CREW"))])
 assert not errors,errors
 if os.getenv('FULL_CREW'):
  assert E("()=>{restore14(newest14(0));return flags.home29&&members().length===8&&flags.nyr}")
 b.close()
