// Cab Seven dispatch • assistance is a device preference, fares belong to the save.
let help64=true,screen64='',arrival64=-10
try{help64=localStorage.getItem('gc-guidance')!=='off'}catch{}
function switch64(back){
 help64=!help64
 try{localStorage.setItem('gc-guidance',help64?'on':'off')}catch{}
 back()
}
function home64(){
 const file=newest14(0)
 screen64='home';arrival64=t
 const start=['New shift',newShift54],resume=['Continue',file?()=>loadGame():null]
 ui('CAB 07   /   THE FAMILY ALBUM',file?'Resume '+journey56(file.flags).label+'  •  '+names[file.zone]:'A call from a dead pier. A fare in your mother’s name.',
 ...(file?[resume,start]:[start,resume]),['Saves',()=>vault14(true,0)],['Archives',archives64],['Settings',settings64],['Credits',credits64])
}
function archives64(){
 screen64='archives'
 ui('ARCHIVES   /   SPOILERS','Practice and replays are separate from your campaign.',
 ['Meet the crew',()=>selectHero()],['Chapter practice',chapterMenu54],['Boss practice',labE],['★ Hunts · Y',huntsH],['Crown · R',open27],['Simulations',()=>bridgeOpen31(7)],['Opening',()=>begin19(title)],['Back',title])
}
function settings64(){
 screen64='settings'
 ui('SETTINGS   /   CAB 07','Guidance adds route markers and combat tips during Chapter I. You can change it in Dispatch.',
 ['Guidance '+(help64?'on':'off'),()=>switch64(settings64)],['Motion '+(reduce?'reduced':'full'),()=>{$('#dust').click();settings64()}],
 ['Audio mix',openMix23],['Fullscreen',toggle16],['Back',title])
}
function credits64(){
 screen64='credits'
 ui('GHOST CIRCUIT   /   R39C','Game design and direction by Byron. Art, code and music made with AI assistance. Title theme • The Long Way Home.',
 ['Play / pause theme',toggleNight],['Meet the crew',()=>selectHero()],['Back',title])
}
function neon64(){
 const v=reduce?1:unitC((t-arrival64)*1.55)
 c.save()
 if(!reduce){
  const x=(t*95)%860-155
  c.beginPath();c.moveTo(7,178);c.lineTo(51,87);c.lineTo(239,87);c.lineTo(204,183);c.closePath();c.clip()
  let g=c.createLinearGradient(x,0,x+50,17)
  g.addColorStop(0,'#fff0');g.addColorStop(.5,'#cafcff7a');g.addColorStop(1,'#fff0')
  rect(0,77,250,115,g)
 }
 c.restore()
 if(v<1){
  for(let j=0;j<18;j++){
   let d=240*(1-easeC(v*1.3-j%4*.065))
   rect(0,15*j,d,15,dark);rect(480-d,j*15,d,15,dark)
   rect(d,15*j,2,14,aqua);rect(478-d,j*15,2,14,pink)
  }
 }
}
function first64(){
 return zone<=5&&!indoors33()&&!tour21&&!flags.chapter2&&!flags.depart54&&!flags.rescued&&!journey56().i&&!preview30()
}
function target64(){
 const job=flags.fare64
 if(zone===0){
  if(job===1)return ['echo','North coast','Find the last transmission at the northern beacon.']
  if(job===2)return ['taxi','Cab 07','Return to the yellow cab with the recording.']
  if(teamMissing())return [3,'Temple of Static','Orra knew Mum. Follow the cyan arrow or find Senna in Sable.']
  if(!flags.relay)return [2,'Relay Station','Get past pier security. Vex can forge a pass or fight the sentry.']
  return [5,'Pier Nine','Take the east road. The caller is waiting.']
 }
 if(zone===1&&!flags.senn)return ['senn','Senna','Head north past the shops. Senna can read memories.']
 if(zone===2&&!flags.relay)return ['relay','Security','Follow the central aisle north. Check the terminal.']
 if(zone===3&&!flags.orra)return ['orra','Orra','Find the priestess at the north end of the temple.']
 if(zone===4&&!flags.beast)return ['beast','Marrow Hound','Optional hunt. The claws boost attack.']
 if(zone===5&&flags.senn&&!flags.ledger)return ['record','East log','Read the east terminal with Senna. Then confront the loader.']
 if(zone===5&&!teamMissing())return ['boss','Loader IX',flags.senn&&!flags.ledger?'Read the east log before confronting the loader.':'Check your formation before the fight.']
 return ['exit','South gate',zone===5?'Find Orra at the temple or Senna in Sable before the fight.':'Return to Selene. You can come back at any time.']
}
function dispatch64(){
 if(!first64())return walk()
 const [id,name,why]=target64()
 mode='map';keys={};axis21=[0,0];path=[];focusTarget=null
 const opts=[['Track '+name,()=>ride64(id)]]
 if(!zone){
  if(!flags.cell)opts.push(['Power cell',()=>ride64('cell')])
  if(!flags.fare64)opts.push(['Lost fare',offer64])
  if(flags.fare64===1||flags.fare64===2)opts.push(['Fare details',offer64])
  if(flags.fare64>2)opts.push(['Fare receipt',receipt64])
  if(id!==1)opts.push(['Sable City',()=>ride64(1)])
  if(id!==3&&!flags.orra)opts.push(['Find Orra',()=>ride64(3)])
  if(id!==5&&!teamMissing()&&opts.length<5)opts.push(['Pier Nine',()=>ride64(5)])
 }else if(id!=='exit')opts.push(['South gate',()=>ride64('exit')])
 if(zone===1&&!flags.senn)opts.push(['Ticket window',()=>ride64('senn')])
 if(zone===1)for(let s of ['weapons','armour','items'])opts.push([labels[s],()=>ride64(s)])
 if(zone===5&&id==='record')opts.push(['Loader IX',()=>ride64('boss')])
 opts.push([flags.licence64?'◆ Licence':flags.net64&&flags.storm64?'Claim licence':'Cab licence',stamps64],['Field notes',()=>notes64(0)],['Guidance '+(help64?'on':'off'),()=>switch64(dispatch64)],['Back',walk])
 ui('DISPATCH   /   '+name.toUpperCase(),why+' Walk manually to cancel tracking.',...opts)
}
function ride64(id){
 walk()
 let p=visible().find(q=>q[3]===id)
 if(!p)return flash14('SIGNAL LOST')
 if(dist(here(),p)<=1.65){near=p;spot21=null;notice=label(p);return interact()}
 navigate(p[0],p[1],p)
 if(!focusTarget)flash14('PATH BLOCKED')
}
function notes64(n){
 const pages=[
 ['Movement','Tap the ground or use WASD / arrows. Tap a marker or press E nearby. Dispatch walks to a signal. Move to take over.'],
 ['The cab','The voice asked for Vex. Trace it through Orra or Senna. The Peregrine can wait. Explore freely.'],
 ['Salvage','The cell south of the inland sea adds 4 attack for everyone. Sable sells weapons, armour and kits.'],
 ['Combat','Time stops on your turn. Target with arrows. Strike restores energy. Bit’s Patch heals standing allies. A kit can revive.'],
 ['Combos','Breach a target with Vex. Have Orra use Storm on the same marked foe for double base damage. Try Arc Net against groups.'],
 ['Field skills','Q changes the leader. Use V for field skills. Vex can enter networks. K opens specialisations.'],
 ['Checkpoint','Progress autosaves as you explore. Use Saves to keep a manual copy and export it before switching browsers.']
 ]
 ui('FIELD NOTES   /   '+(n+1)+' OF '+pages.length+'   •   '+pages[n][0],pages[n][1],['Next',()=>notes64((n+1)%pages.length)],['Previous',()=>notes64((n+pages.length-1)%pages.length)],['Dispatch',dispatch64],['Back',walk])
}
function offer64(){
 const k=flags.fare64
 const back=['Back',dispatch64]
 if(k===2)return ui('LOST FARE   /   RETURN','The recording is intact. Someone left the meter running.',['Track Cab 07',()=>ride64('taxi')],back)
 ui('LOST FARE   /   OPTIONAL','Cab 07 has an undelivered voice message. The north beacon still holds a copy. Return it for 60 CR.',
 [k?'Track beacon':'Accept fare',()=>{flags.fare64=1;checkpoint14(true);ride64('echo')}],back)
}
function message64(id){
 if(!first64()&&zone!==0)return false
 if(id==='echo'&&flags.fare64===1){
  mode='choice'
  ui('NORTH BEACON   /   VOICE MAIL 01','“Mum, the driver said I could sit up front. I can see the whole moon from here.”',
  ['Keep listening',()=>ui('NORTH BEACON   /   30 YEARS AGO','“I know you hate it when I forget to call. I’m calling. Look at me, remembering.”',
  ['Copy to cab',()=>{flags.fare64=2;walk();checkpoint14(true)}])])
  return true
 }
 if(id==='taxi'&&flags.fare64===2){
  mode='choice'
  ui('CAB 07   /   ONE SAVED REPLY','“I saw you, sweetheart. You waved at every window.” The meter has been waiting for a destination.',
  ...['Send both home','Keep them together'].map((s,j)=>[s,()=>{
   flags.fare64=3+j;credits+=60
   ui('FARE PAID   /   +60 CR',j?'Bit makes a folder called FAMILY. He puts your booking in it too.':'The message comes back marked DELIVERED. Bit quietly turns off the meter.',['Continue',()=>{walk();checkpoint14(true)}])
  }]))
  return true
 }
 return false
}
function tip64(p){
 if(!help64||!first64()||!p||!team.includes(p)||!enemy||duel54?.left||order52()||hint55()||flags.lessons64>=8)return ''
 if(team.some(u=>!u.hp)&&kit)return 'A crewmate is down. Kit revives them.'
 if(p.mp>=2&&!flags.net64&&alive().length>1&&!(p.i===2&&enemy.mark)&&!(p.i===1&&team.some(u=>u.hp<maxLife(u.i)*.68)))return 'Spells → Arc Net. Hit two foes for a cab licence stamp.'
 if(!p.mp)return 'Out of energy. Strike restores one point.'
 if(p.i===1&&team.some(u=>u.hp<maxLife(u.i)*.68))return 'Patch restores HP across the standing crew. Save kits for emergencies.'
 if(p.i===2&&enemy.mark)return 'The selected enemy is marked. Storm consumes the mark for double base damage.'
 if(!p.i&&forecast20(enemy).open)return 'Breach now to interrupt '+forecast20(enemy).move+'.'
 if(!p.i&&flags.orra&&!enemy.mark)return 'Breach marks this target. Follow with Orra’s Storm.'
 if(alive().length>1&&p.mp>=2)return 'Spells → Arc Net hits every enemy and delays their turns. Costs 2 energy.'
 return 'Time stops while you choose. Strike builds energy. Read the enemy’s next move above.'
}
function field64(){
 if(!help64||mode!=='walk'||!first64()||focusTarget)return
 const [id,name]=target64(),p=points[zone].find(q=>q[3]===id)
 if(!p||dist(p,here())<1.8)return
 const dx=(p[0]-X)*24,dy=(p[1]-Y)*24
 let scale=Math.min(1,(211+margin16)/Math.max(1,Math.abs(dx)),91/Math.max(1,Math.abs(dy)))
 let x=240+dx*scale,y=135+dy*scale-(scale===1?22:0)
 if(!reduce)y+=Math.sin(t*3)*2
 c.save();c.translate(Math.round(x),Math.round(y));c.rotate(Math.atan2(dy,dx))
 polygonC([[10,0],[-6,7],[-3,0],[-6,-7]],dark)
 polygonC([[7,0],[-5,5],[-2,0],[-5,-5]],aqua)
 c.restore()
 if(scale<1){
  const w=name.length*6+12,X1=clamp(x,w/2-margin16,480+margin16-w/2)
  rect(X1-w/2,y+9,w,14,dark);txt(name,X1,y+19,10,aqua)
 }
}
function fieldMenu64(s){
 const [,name,why]=target64(),local=near||spot21
 let tip=why
 if(!zone&&!flags.cell&&teamMissing()&&!flags.fare64&&!flags.lessons64)tip='Walk or tap to explore. Dispatch can guide you to Orra. A power cell lies south.'
 if(zone===1&&!flags.senn)tip='Senna waits north of the shops. Dispatch can take you to a shop or a crew lead.'
 if(flags.net64&&flags.storm64&&!flags.licence64)tip='Both stamps earned. Dispatch → Claim licence for 80 CR.'
 if(local)tip='Nearby • '+s+'   /   E or tap to interact.'
 if(!local&&flags.lessons64===1&&!flags.fare64&&!flags.orra&&!flags.senn)tip='Dispatch → Cab licence tracks your combat challenges. Orra waits at the temple.'
 if(!help64&&!local)tip='Pier Nine • 6,204 passengers. One asked for you by name.'
 fieldBar72(names[zone].toUpperCase()+'   /   '+(help64?name.toUpperCase():'CAB 07'),tip,[
 [local?s:'Use',interact],['Dispatch',dispatch64],['Map',showMap],['Command deck',crew],
 ['Formation',()=>lineup()],['Saves',()=>vault14()],['Night Post',log21],['Quarters',open22]])
}
// Optional terminal. It supplies a clue and changes no security outcome.
function trace64(seq){
 const code=[6,2,0,4],line=seq.map(n=>n===0?'0':String(n)).join(' ')||'—'
 mode='choice'
 if(seq.some((v,j)=>v!==code[j]))return ui('RELAY   /   WRONG MANIFEST','Bit • “Try the passenger count, boss. Please don’t make me count them again.”',['Retry',()=>trace64([])],['Back',walk])
 if(seq.length===4){
  const fresh=!flags.trace64
  flags.trace64=true
  if(fresh){kit++;checkpoint14(true)}
  return ui('DISPATCH   /   ORIGIN FOUND','The request came from inside the passenger list. Entry 0001 paid for everyone.'+(fresh?' Emergency kit recovered.':''),['Return to relay',()=>{walk();interact()}])
 }
 ui('RELAY   /   '+line,'Enter the number of fares on the booking. The printer has jammed at “six thousand, two hundred and four”.',
 ...[4,0,6,2].map(n=>['Key '+n,()=>trace64([...seq,n])]),['Clear',()=>trace64([])],['Back',walk])
}
function receipt64(){
 ui('CAB 07   /   LOST FARE   •   60 CR',flags.fare64===3?'Delivered to the last address on file. Bit waived thirty years of waiting time.':'Two recordings saved together. FAMILY now contains three files.',['Dispatch',dispatch64],['Back',walk])
}
function coach64(p){
 let tip=tip64(p)
 if(!tip||$('p').textContent!==tip)return
 let j=tip.startsWith('A crewmate')?2:tip.startsWith('Spells')?3:tip.startsWith('Out of')||tip.startsWith('Time stops')?0:1
 let b=$('nav').children[j]
 if(b&&!b.disabled)b.classList.add('suggest64')
}
// Two optional meter stamps. The reward is a single transaction on the field.
function stamps64(){
 const net=flags.net64,storm=flags.storm64
 const status=(net?'◆':'◇')+' Arc Net   /   '+(storm?'◆':'◇')+' Breach + Storm'
 ui('CAB LICENCE   /   '+status,flags.licence64?'BIT • “Your licence is valid until the moon falls out of orbit. I checked.”':
 !net?'Hit two foes with one Arc Net. Open Spells with 2 energy ready. Earn both stamps for 80 CR.':
 !storm?'Use Vex’s Breach. Have Orra cast Storm on that same marked foe. Earn both stamps for 80 CR.':'Two stamps. One fully qualified driver. Collect 80 CR.',
 ...(net&&storm&&!flags.licence64?[['Collect 80 CR',()=>{
  if(!flags.licence64){flags.licence64=true;credits+=80;checkpoint14(true)}
  stamps64()
 }]]:[]),['Dispatch',dispatch64],['Back',walk])
}
function stamp64(key){
 if(preview30()||flags[key])return
 flags[key]=true
 flash14(flags.net64&&flags.storm64?'◆ LICENCE • CLAIM 80 CR':key==='net64'?'◆ ARC NET':'◆ BREACH + STORM')
}
