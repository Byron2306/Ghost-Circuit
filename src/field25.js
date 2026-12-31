// Field leadership is independent of the four combat slots.
// Each site offers two independent readings. The two permanent crew can cover all sites.
const briggs25=new Image()
stage30(briggs25,'{{assets/briggs25.webp}}')
const skills25=[
 ['NETRUN','Tap dispatch','Mark the first hostile in the next random encounter.'],
 ['TRIAGE','Salvage kit','Build one medkit from local supplies.'],
 ['COMMUNION','Ask the grid','The local AI grants one Veil charge next ambush.'],
 ['SUGGESTION','Plant a decoy','Send the next roaming patrol to a false memory.'],
 ['BIOSENSE','Seed a trail','Grow a pheromone trail that hides you for 85 tiles.'],
 ['HEAVY LIFT','Stack cover','Salvage plating for 24 shield per ally next ambush.'],
 ['DISMANTLE','Pull pins','Dismantle cover to strip guard and delay all enemies next ambush.'],
 ['GENESIS','Seed colony','Open the next ambush with two colonies on every living target.']
]
const files25=[
 {z:0,title:'Air on credit',brief:'Crown Meridian owns the air. A collection order just sealed the night clinic. Restore flow before the tanks run dry.',
 sites:[
 [23,19,'Meter',0,2,'The intake draws vacuum until the leak is sealed.','The pump refuses to breathe through an open wound. Seal the leak before intake.'],
 [28,16,'Ward',1,4,'A pressure spike will rupture the ward. Open beds only after intake.','The lung moss dies if beds open before the intake.'],
 [29,25,'Writ',0,5,'The seal needs power from the manual cell. Cell first, then seal.','I can crank the cell. The seal has no other power.']],
 parts:['Intake','Beds','Cell','Seal'],order:[2,3,0,1],hint:'Find the only control that needs nothing else. Follow the pressure from the cell to the patients.',
 end:'A woman takes off her mask to whistle. The meter bills her for the tune. Writ signed by D. Briggs.'},
 {z:12,title:'The fourth voice',brief:'Crown Meridian licenses speech on the Choir. Three callers are on a loop. Put the four transmissions in the order they were recorded.',
 sites:[
 [33,41,'Spool',0,3,'The cough ends exactly where the bell starts. No gap.','The caller tastes copper as she coughs. The very next sound is the bell.'],
 [39,36,'Throat',1,2,'The real breath comes before the cough. The rest is playback.','The relay says the cough was answering a breath.'],
 [34,30,'Carrier',1,4,'The dial tone cuts off the ringing bell. It came later.','Bell fungus had already flowered when the dial tone began.']],
 parts:['Bell','Dial tone','Breath','Cough'],order:[2,3,0,1],hint:'Treat cough and bell as one block. What must go on each side?',
 end:'The fourth caller is the switch itself. It has been paying royalties on its own voice for thirty years.'},
 {z:17,title:'One heart, twelve debts',brief:'Twelve citizens owe instalments on one pump. Sort the recovery slips by actual visit time. The company altered the printed dates.',
 sites:[
 [32,35,'Ledger',0,2,'Green immediately follows Red in the unedited audit trail.','The scanner remembers Red, then Green. Nobody came between them.'],
 [42,30,'Clinic',1,3,'Blue was scanned after Red.','The witness saw Red arrive before Blue.'],
 [36,21,'Lift',0,5,'Gold was the last slip through the lift.','Gold left the last mark on the lift brake.']],
 parts:['Blue','Gold','Green','Red'],order:[3,2,0,1],hint:'Fix the last slip. Can Blue go before the pair?',
 end:'Briggs signed all twelve. The last receipt has a second signature in pencil. “I still have a pulse.”'},
 {z:22,title:'Patent pending',brief:'Crown Meridian has patented a species. Reconstruct the nursery cycle to release its spores beyond the patent fence.',
 sites:[
 [38,37,'Gill',1,4,'Heat comes two steps after mist. One step between.','The seed tastes mist. One silent beat, then heat.'],
 [31,30,'Husk',0,3,'The final step cannot be heat. It burns the exit filter.','The keeper always did something after the heat. Her gloves remember.'],
 [46,30,'Vein',1,2,'The cut comes before the song.','The gate will only sing once its umbilical is cut.']],
 parts:['Heat','Song','Mist','Cut'],order:[2,3,0,1],hint:'If heat cannot be last, which slot is left for mist? Fit cut and song into the gaps.',
 end:'Four hundred unlicensed organisms take flight. One settles on the lens of the company camera.'},
 {z:28,title:'A god on lease',brief:'The Cathedral rents its gods by the minute. Arrange four fuses from left to right to disconnect billing without stopping the surgical pumps.',
 sites:[
 [38,39,'Fusebox',0,5,'Mercy and Rent occupy opposite ends of the rail.','The thick end clamps fit only Mercy and Rent.'],
 [24,32,'Pulse',1,2,'Pulse sits immediately left of Mercy.','Mercy asks to keep Pulse against her left hand.'],
 [51,32,'Choir',0,3,'Light must lie between Rent and Pulse.','I see Light between Rent and Pulse when the surgeon shuts her eyes.']],
 parts:['Pulse','Mercy','Rent','Light'],order:[2,3,0,1],hint:'Mercy needs a neighbour on the left. Pick her end first.',
 end:'The machine finishes a transplant for free. For the first time since consecration, it asks for a chair.'},
 {z:35,title:'Shelter designation',brief:'Crown Meridian calls the siege an evacuation. Reassemble four events from the day Atlas met the hive. Put the earliest first.',
 sites:[
 [38,36,'Tread',1,5,'A distress pulse started before the foot lifted. The fire order arrived before the lift.','Both FIRE and the distress pulse came before I lifted my foot.'],
 [26,32,'Pollen',1,4,'The fire order can be heard at the start of the distress pulse.','The hive heard the order before it called for help.'],
 [47,32,'Order',0,3,'The order was issued after the scorch. Someone backdated it.','Smoke from the city filled the booth before the officer said FIRE.']],
 parts:['Lift','Pulse','Scorch','Fire order'],order:[2,3,1,0],hint:'Was the city already burning when the order arrived? Compare the tread to the officer’s account.',
 end:'Atlas lifts his foot. The engineer crawls out. On the public record, the company claims the rescue as a successful weapons test.'}
]
// Rotate the physical controls independently of the solution.
const chapter25=()=>zone>=35?5:zone>=28?4:zone>=22?3:zone>=13?2:zone===12||zone===11&&flags.chapter2?1:0
const lead25=()=>members().find(p=>p.i===flags.lead25)?.i??(pier15()&&flags.senn?3:0)
const study25=()=>flags['study25_'+chapter25()]||0
const closed25=i=>flags['case25_'+i]
const lab25={home:false,page:'',site:0,seq:[],tries:0,clue:0,load:100,offset:0}
const roman25=['I','II','III','IV','V','VI']
const file25=()=>files25[chapter25()]
function near25(){
 if(zone!==file25().z||tour21)return -1
 return file25().sites.findIndex(s=>dist(s,here())<=1.65)
}
function fieldLead25(x,y,w){
 let i=lead25(),step=mode==='walk'&&walking&&!reduce
 if(!i)icon(face*4+(step?Math.floor(stride)%4:1),x,y,w,person)
 else if(i===3&&pier15())lead15(x,y-11)
 else{
  let bounce=step?Math.abs(Math.sin(stride*1.57)):0
  c.save();c.translate(Math.round(x),Math.round(y));c.scale(face===2?-1:1,1)
  ring(0,-3,i===5?15:10,swatches[i]+'99',1,.28)
  if(step&&i!==1&&i!==7)for(let s of [-1,1])rect(s*(4+Math.sin(stride*1.57)*3)-3,-5+2*s*Math.cos(stride*1.57),7,4,swatches[i])
  body16({i,x:0},0,-bounce*3,Math.round(w*[1,.76,1,1,1.15,1.28,1.2,1.3][i]))
  c.restore()
 }
 if(i!==1&&zone!==11&&mode!=='lairH')sprite(1,x+18,y-17,22)
}
function changeLead25(i){
 if(!members().some(p=>p.i===i))return
 flags.lead25=i;keys={};path=[];focusTarget=null;walking=false
 beep(240+i*60,.18,720);checkpoint14()
 if(mode==='walk'){flash14(names24[i]+'  /  '+skills25[i][0]);notice='';refresh()}
}
function cycle25(){
 const list=members().map(p=>p.i)
 changeLead25(list[(list.indexOf(lead25())+1)%list.length])
}
function support25(){
 let i=lead25(),key='tap25_'+zone
 if(flags[key]||flags.ready25&&![1,4].includes(i))return
 flags[key]=i+1
 if(i===1)kit++
 else if(i===4)ward=Math.max(ward,85)
 else flags.ready25=i+1
 checkpoint14(true);walk();flash14(skills25[i][1].toUpperCase()+'  ◆')
}
function ambush25(){
 if(!wild||mission||!real22()||tour21||practiceH||lab24)return
 if(flags.orra&&flags.fateF&&team.some(u=>u.i===2)){
  for(let u of team){
   if(flags.fateF&1)ward24(u,14)
   if(flags.fateF&2)advance24(u,15)
  }
 }
 if(flags.clearW&1<<chapter25())team.forEach(u=>ward24(u,12))
 if(flags.senn&&flags.heardP&1<<chapter25()){
  if(flags.hushP&1<<chapter25())pulse++
  else team.forEach(u=>advance24(u,12))
 }
 if(flags.senn&&flags.orderP){
  const f=foes[flags.orderP-1]||foes[0]
  f.cut20=true;delete flags.orderP
 }
 if(flags.atlas&&flags.kesh&&flags.warA){
  for(let u of team)if(u.i===4||u.i===5)ward24(u,3*starsA25(flags.warA))
 }
 if(flags.kesh&&flags.bloomK&&team.some(u=>u.i===4)){
  if(flags.fateK===2||flags.fateK===3)team.forEach(u=>advance24(u,6))
  if(flags.fateK===1||flags.fateK===3)team.forEach(u=>ward24(u,8))
  if(flags.huskK===63)foes[0].mark=true
 }
 const id=flags.ready25
 if(id===1)foes[0].mark=true
 else if(id===3)pulse++
 else if(id===8)foes.filter(lifeT).forEach(u=>u.colonyT=2)
 else if(id===7)foes.forEach(u=>{u.guard=false;u.mark=true;advance24(u,-40)})
 else if(id===6)team.forEach(u=>ward24(u,24))
 else return
 delete flags.ready25
}
function open25(){
 if(!['walk','title'].includes(mode)||tour21)return
 silence();keys={};path=[];focusTarget=null
 lab25.home=mode==='title';mode='field25'
 if(lab25.home)return desk25()
 roster25()
}
function desk25(){
 lab25.page='desk'
 ui('CROWN MERIDIAN   /   FIELD FILES','Six investigations. Practice with the full crew without touching campaign saves, or inspect the former recovery officer’s file.',
 ...files25.map((f,i)=>[roman25[i]+' • '+names[f.z],()=>{lab25.clue=i;lab25.offset=0;lab25.sample=0;case25()}]),['Briggs',()=>briggsFile25(0)],['Title',title],['Netrun · B',openW25],['Mindwalk · Z',openP25],['Siege · X',openA25],['Hive · O',openK25],['Rites',openF25],['Clinic',openG25],['Bay 13',enter26])
}
function back25(){return lab25.home?desk25():roster25()}
function roster25(){
 lab25.page='crew'
 let i=lead25(),pending=flags.ready25,used=flags['tap25_'+zone]
 let note=used?'Site spent by '+names24[used-1]+'.': 'One use shared per area.'
 if(pending)note+=' Ready • '+skills25[pending-1][1]+'.'
 ui(names24[i]+'  /  '+skills25[i][0],skills25[i][2]+' '+note,
 ...members().map(p=>[(i===p.i?'◆ ':'')+p.n,()=>{changeLead25(p.i);roster25()}]),
 [skills25[i][1],used||pending&&![1,4].includes(i)?null:support25],['Case '+roman25[chapter25()],case25],['Dossier',()=>briggsFile25(0)],['Return',walk],['Netrun · B',openW25],['Mindwalk · Z',openP25],['Siege · X',openA25],['Hive · O',openK25],['Rites',openF25],['Clinic',openG25],['Bay 13',enter26])
}
const current25=()=>lab25.home?lab25.clue:chapter25()
const evidence25=()=>lab25.home?lab25.sample:study25()
function case25(){
 lab25.page='case'
 let i=current25(),f=files25[i],bits=evidence25(),done=!lab25.home&&closed25(i)
 const count=f.sites.filter((s,j)=>bits>>j&1).length
 ui(roman25[i]+'   /   '+f.title.toUpperCase(),done?f.end+' '+outcome25(done):f.brief,
 ...f.sites.map((s,j)=>[(bits>>j&1?'✓ ':'')+s[2],()=>site25(j)]),
 [done?'Record':'Solve',count!==3?null:done?()=>verdict25(done):()=>solve25(true)],['Back',back25],['Return',lab25.home?title:walk])
}
function site25(j){
 lab25.page='site';lab25.site=j
 let f=files25[current25()],s=f.sites[j]
 let close=lab25.home||near25()===j
 let opts=s.slice(3,5).map((i,k)=>{
  const known=evidence25() & (1<<(3+2*j+k))
  const can=lab25.home||members().some(p=>p.i===i)
  return [(known?'✓ ':'')+skills25[i][0],can&&(close||known)?()=>scan25(j,k):null]
 })
 if(!lab25.home&&!close&&zone===f.z)opts.push(['Track',()=>{walk();navigate(s[0],s[1]);flash14('TRACKING  /  '+s[2])}])
 ui(s[2].toUpperCase()+'   /   '+names[f.z],close?'Choose a field lead to examine the evidence. A second opinion is optional.':zone===f.z?'Track this site or review an existing reading.':'Travel to '+names[f.z]+' to collect this evidence.',
 ...opts,...(!lab25.home&&flags.briggs&&close?[['Dismantle',()=>scan25(j,1,true)]]:[]),['Case',case25],['Return',lab25.home?title:walk])
}
function scan25(j,k,pry=false){
 const s=files25[current25()].sites[j],i=pry?6:s[3+k]
 let bit=1<<j|1<<(3+2*j+k)
 if(lab25.home)lab25.sample|=bit
 else{
  if(!members().some(p=>p.i===i))return
  if(near25()===j){changeLead25(i);flags['study25_'+chapter25()]=study25()|bit;checkpoint14()}
  else if(!(study25()>>3+2*j+k&1))return
 }
 lab25.page='read';lab25.actor=i;lab25.site=j;lab25.start=t
 beep(220+i*44,.27,1000)
 ui(names24[i]+'   /   '+skills25[i][0],s[5+k],['Case',case25],['Other lens',()=>site25(j)],['Return',lab25.home?title:walk])
}
function solve25(reset=false,note=''){
 const i=current25(),f=files25[i]
 if((evidence25()&7)!==7||!lab25.home&&closed25(i))return case25()
 if(reset){lab25.seq=[];lab25.tries=0;lab25.offset=[1,3,0,2,0,1][i]}
 lab25.page='solve'
 const q=lab25.seq
 const buttons=f.parts.map((_,j)=>{
  const n=(j+lab25.offset)%4
  return [f.parts[n],q.includes(n)?null:()=>{q.push(n);solve25()}]
 })
 ui(f.title.toUpperCase()+'  /  '+q.length+' OF 4',note||f.brief,
 ...buttons,['Undo',q.length?()=>{q.pop();solve25()}:null],['Commit',q.length===4?check25:null],['Hint',()=>solve25(false,f.hint)],['Case',case25])
}
function check25(){
 let f=files25[current25()]
 if(lab25.seq.join()!==f.order.join()){
  lab25.tries++
  lab25.seq=[]
  beep(155,.38,45)
  return solve25(false,['Vacuum detected. The clinic locks the line.','The voice folds back on itself.','Two patients have the same visit time.','The exit filter fills with ash.','The surgical pump skips a beat.','The tread log contradicts the order.'][current25()]+' '+(lab25.tries>=2?f.hint:'Recheck all three readings.'))
 }
 verdict25()
}
function outcome25(v){return v===1?'Public record • +160 CR.':'Witness protected • +2 kits.'}
function verdict25(v=0){
 const i=current25(),f=files25[i]
 lab25.page='result';lab25.choice=v
 const finish=n=>{
  if(!lab25.home&&!closed25(i)){
   flags['case25_'+i]=n
   if(n===1)credits+=160
   else kit+=2
   checkpoint14(true)
  }
  verdict25(n)
 }
 ui(v?'DISPOSITION   /   '+(lab25.home?'SIMULATION':roman25[i]):'CHAIN VERIFIED',v?f.end+' '+(lab25.home?'Practice only.':outcome25(v)):
 'Publish with signatures for a union bounty of 160 CR, or hide the witnesses and take two clinic kits. This decision stays in the file.',
 ...(v?[['Case',case25],['Briggs',()=>briggsFile25(2)],['Return',lab25.home?desk25:walk]]:[['Publish',()=>finish(1)],['Redact',()=>finish(2)]]))
}
const testimony25=[
 'I took the tram to work. Staff rode free. The people whose legs I collected still had to pay.',
 'Cable, piston, bronze bush. Every time I cross the red line I halve the safe load. I can still thread a needle. Ask me to lift the tram again and we both get to walk.',
 'That pink band? A patient wrote twelve names inside it. Same pump. Twelve debts. See the neat little ticks beside each signature? Those are mine.',
 'My last order was a mill turner’s thumb. I put it back. Took me nine minutes. I keep thinking about how fast I got at taking them off.'
]
function briggsFile25(n){
 lab25.page='briggs';lab25.sheet=n
 if(n===1)lab25.load=100
 briggsUI25()
}
function briggsUI25(){
 const n=lab25.sheet
 ui('DARIUS BRIGGS   /   '+['RECOVERY','BENCH TEST','WITNESS','REFUSAL'][n],testimony25[n],
 ...['Badge','Rig','Band','Statement'].map((l,j)=>[l,n===j?null:()=>briggsFile25(j)]),
 ...(n===1?[['Overdrive',lab25.load>12.5?()=>{lab25.load/=2;beep(160,.22,60);briggsUI25()}:null],['Rebuild',()=>briggsFile25(1)]]:[]),['Back',back25],['Rescue drill',()=>rescue25(100,0)],['Bay 13',enter26])
}
// Every emergency lift fatigues the yoke, even when a counterweight assists.
function rescue25(load,mask,used=false,msg=''){
 const jobs=[['Cab',48],['Gate',80],['Brake',38]]
 Object.assign(lab25,{page:'rescue',load,mask,used})
 const lift=(j,assist)=>{
  const [part,weight]=jobs[j],cost=weight-(assist?20:0)
  if(cost>load)return rescue25(load,mask,used,part+' needs '+cost+' tons. The relief valve opens. Try a different order or reset the drill.')
  const next=mask|1<<j
  beep(95,.22,35)
  rescue25(load/2,next,used||assist,part+' secured. The fatigue gauge drops by half.')
 }
 const reset=()=>rescue25(100,0)
 ui('BRIGGS   /   TRAM 31   •   '+load+' T',mask===7?'Everyone walks out. Briggs stays to file an injury claim for the man who used to collect his rent.':
 msg||'Lift all three. Each lift halves capacity. One counterweight cuts one load by 20 tons. Choose when to use it.',
 ...jobs.map(([n],j)=>[n,mask>>j&1?null:()=>lift(j,false)]),
 ...jobs.map(([n],j)=>['−20 '+n,used||mask>>j&1?null:()=>lift(j,true)]),
 ['Reset',reset],['Back',()=>briggsFile25(0)])
}
function words25(msg,x,y,len,col='white',size=11){
 let line=''
 for(let word of msg.split(' ')){
  if((line+word).length>len){txt(line,x,y,size,col,'left');y+=size+3;line=''}
  line+=word+' '
 }
 txt(line,x,y,size,col,'left')
}
function drawField25(){
 let l=lab25,i=current25(),f=files25[i],u=reduce?0:t
 rect(0,0,480,270,'#070e1c')
 if(l.page==='rescue'){
  if(briggs25.naturalWidth)c.drawImage(briggs25,0,0,480,320);rect(0,0,480,270,'#03091acf')
  txt('CROWN TRANSIT   /   COLLAPSED GANTRY',240,25,14,gold)
  txt('LOAD LIMIT   '+l.load+' T',240,60,21,l.mask===7?aqua:'white')
  rect(40,72,400,5,'#343452');rect(40,72,l.load*4,5,gold)
  ;['CAB','GATE','BRAKE'].forEach((name,j)=>{
   let x=91+j*149,up=l.mask>>j&1,y=up?104:143,col=up?aqua:gold
   for(let k of [-1,1])rect(x+k*39,87,3,y-87,'#8498ad')
   rect(x-57,y,114,54,'#122138');rect(x-57,y,114,4,col)
   txt(name,x,y+22,12,col);txt(up?'SECURED':[48,80,38][j]+' T',x,y+43,15)
   if(up)body16({i:j,x:0},x,205,40)
  })
  txt(l.mask===7?'LINE CLEAR   /   THREE SURVIVORS':l.used?'COUNTERWEIGHT SPENT':'ONE COUNTERWEIGHT   /   −20 T',240,230,13,aqua)
  txt('Each lift halves the remaining capacity.',240,252,11)
  return
 }
 if(l.page==='briggs'){
  if(briggs25.naturalWidth)c.drawImage(briggs25,0,0,480,320)
  let g=c.createLinearGradient(0,0,255,0);g.addColorStop(0,'#05091aff');g.addColorStop(.65,'#05091aeb');g.addColorStop(1,'#05091a00')
  rect(0,0,260,270,g)
  txt('CM   /   RECOVERY  07',14,23,11,gold,'left')
  txt('BRIGGS',13,57,30,'white','left')
  txt('ENFORCER   •   FILE ONLY',14,74,10,aqua,'left')
  words25(['Former seizure agent. Certificate revoked. Still carries the receipt book.','MK II / PRESSURE RIG   Safe load under fatigue. Bench simulation only.','Evidence band 31B. One serial number traced to twelve separate leases.','Field concept    Precision grip, joint locks and hydraulic overload.'][l.sheet],14,102,23,'#e6eafe')
  if(l.sheet===1){
   txt('SAFE LOAD   '+l.load+'%',14,187,12,l.load<30?pink:gold,'left')
   rect(14,196,144,8,'#39445c');rect(14,196,1.44*l.load,8,l.load<30?pink:gold)
   txt(l.load<=12.5?'LOCKOUT / REBUILD':'MECHANICAL ONLY',14,219,10,aqua,'left')
  }
  rect(0,241,480,29,'#090c18eb')
  let exposed=files25.filter((_,k)=>closed25(k)===1).length
  txt(l.home?'CROWN MERIDIAN   /   ASSET RECOVERY DIVISION':exposed+' PUBLIC FILES   /   '+(files25.filter((_,k)=>closed25(k)===2).length)+' REDACTED',240,260,11,gold)
  return
 }
 const col=swatches[l.page==='read'?l.actor:l.page==='crew'?lead25():i]
 for(let j=0;j<24;j++){
  rect(j*22,0,1,270,'#132339');rect(0,j*22,480,1,'#132339')
  rect((j*67+u*24)%480,j*11,12,1,col+'42')
 }
 rect(0,0,480,31,'#0e1931');rect(0,29,480,2,col)
 txt('CM   /   '+(l.home?'TRAINING COPY':'FIELD LINK'),12,20,12,col,'left')
 txt(l.page==='desk'?'06   CASES':l.page==='crew'?names[zone].toUpperCase():roman25[i]+'   '+f.title.toUpperCase(),467,20,11,'white','right')
 if(l.page==='crew'||l.page==='desk'){
  for(let j=0;j<6;j++){
   const x=10+j%3*155,y=41+Math.floor(j/3)*99,active=!l.home&&lead25()===j,unlocked=l.home||members().some(p=>p.i===j)
   rect(x,y,149,92,active?'#243654':'#0a1328');rect(x,y,149,2,unlocked?swatches[j]:'#465471')
   if(l.home){
    const im=[bg,choir10,cityBG,black12,rose13,station15][j]
    c.drawImage(im,x+2,y+3,145,62);rect(x+2,y+3,145,62,'#080b2244')
    txt(roman25[j],x+74,y+43,23,gold)
    txt(files25[j].title,x+74,y+81,10)
   }else{
    if(unlocked)bustC(j,x+38,y+11,68,!reduce&&(t+j)%3<.13?2:0)
    txt(unlocked?names24[j]:'—',x+110,y+35,13,swatches[j])
    txt(unlocked?active?'LEAD':'READY':'LOCKED',x+110,y+53,10,active?gold:aqua)
    txt(skills25[j][0],x+74,y+85,10)
   }
  }
  if(!l.home&&flags.nyr){txt((flags.briggs?'BRIGGS • DISMANTLE     ':'')+'NÝR • GENESIS     LEAD '+names24[lead25()],240,255,11,aqua);return}
  if(!l.home&&flags.briggs){txt('BRIGGS  /  DISMANTLE   •   '+(lead25()===6?'LEAD':'READY'),240,255,12,amber26);return}
  txt(l.home?'PRACTICE   /   NO SAVE CHANGES':'Q   CYCLE LEAD    •    COMBAT ORDER UNCHANGED',240,255,11,gold)
  return
 }
 if(l.page==='read'){
  const a=l.actor
  for(let j=0;j<4;j++)ring(112,151,65+(u*18+j*14)%56,col+'80',1)
  for(let j=0;j<36;j++){
   const v=j/36,q=v*6.283+u*.6,x=110+97*Math.cos(q),y=150+97*Math.sin(q)
   if(a===0)rect(18+5*j,49+(j*37+u*70)%193,2,10,col)
   if(a===1)beam(18+5*j,64,18+5*j,64+27*Math.sin(j+u*7)**13,2,col)
   if(a===2&&j%3===0)beam(x,y,110+113*Math.cos(q),150+113*Math.sin(q),3,gold)
   if(a===3)ring(112,151,89+10*Math.sin(q*4),col+'36',1,.42+v*.6)
   if(a===4)rect(106+95*Math.cos(10*v+u),52+j*5,5,4,col)
   if(a===5||a===6)rect(x-4,y-4,8,8,col)
  }
  bustC(a,112,68+Math.sin(u*3)*2,180,!reduce&&(t-l.start)%3<.16?2:0)
  rect(221,58,249,181,'#101b30');rect(221,58,3,181,col)
  txt(names24[a]+'  /  '+skills25[a][0],235,86,13,col,'left')
  words25($('p').textContent,235,119,30,'white',12)
  return
 }
 if(l.page==='site'){
  let s=f.sites[l.site]
  txt(s[2].toUpperCase(),240,66,19,gold)
  for(let j=0;j<2;j++){
   const a=s[3+j],x=126+j*228
   bustC(a,x,78,128)
   txt(names24[a]+'   /   '+skills25[a][0],x,215,12,swatches[a])
  }
  txt(names[f.z]+'   •   '+s[0]+', '+s[1],240,251,12,aqua)
  return
 }
 if(l.page==='result'){
  txt('CROWN MERIDIAN',240,70,24,gold)
  txt(l.choice===1?'PUBLIC COPY':l.choice===2?'NAMES WITHHELD':'AUTHORISED RECOVERY',240,94,12,pink)
  words25(f.end,34,131,50,'white',13)
  txt('SIGNATORY   /   D. BRIGGS',240,240,12,aqua)
  return
 }
 const bits=evidence25()
 f.sites.forEach((s,j)=>{
  let y=38+j*57,got=bits>>j&1
  rect(10,y,460,53,'#0d1b30');rect(10,y,3,53,got?aqua:'#506080')
  txt(s[2],21,y+21,12,got?aqua:gold,'left');txt(s[0]+' / '+s[1],21,y+38,10,'#b2c1de','left')
  if(got)words25(s[bits>>(3+j*2)&1?5:6],120,y+16,50,'white',11)
  else txt(names24[s[3]]+'  /  '+names24[s[4]],120,y+30,12,'#b2c1de','left')
 })
 if(l.page==='solve'){
  for(let j=0;j<4;j++){
   let x=11+j*116
   rect(x,216,109,40,j===l.seq.length?'#354058':'#15233e')
   txt(f.parts[l.seq[j]]||String(j+1),x+55,241,13,j===l.seq.length?gold:aqua)
  }
 }else txt(names[f.z].toUpperCase()+'   /   '+(l.home?'CHOOSE A SITE':zone===f.z?'YOU   '+round().join(', '):'TRAVEL REQUIRED'),240,240,12,gold)
}
function marks25(){
 if(tour21||zone!==file25().z)return
 let [ox,oy]=camera()
 file25().sites.forEach(([a,b,n],j)=>{
  let x=ox+a*T,y=oy+b*T,h=(study25()>>j&1)?aqua:gold
  if(x<0||x>480||y<16||y>265)return
  ring(x,y+5,12,h,1,.32)
  if(dist([a,b],here())>1){
   let u=y-14+(reduce?0:Math.sin(t*3)*2)
   polygonC([[x,u-10],[x+7,u],[x,u+10],[x-7,u]],h)
   rect(x-2,u-5,4,7,dark);rect(x-2,u+4,4,2,dark)
   rect(x-28,u-25,56,13,dark);txt(n,x,u-15,10,h)
  }
 })
}
function inspect25(j){
 if(mode!=='walk'||near25()!==j)return
 open25();site25(j)
}
