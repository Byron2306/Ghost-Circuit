// Weight of Orders. Each valid command is one simulation tick. Menus and aim cost nothing.
const warA25=new Image
stage30(warA25,'{{assets/warA.webp}}')
let siege25=null
const starsA25=mask=>mask?mask.toString(2).split('1').length-1:0
const opsA25=[
 {name:'Cold start',par:17,map:['...#....T','.C.#..o..','S..%....E','...#..#..','.o.#..+..','...#.....'],
 task:'Free both amber pods. Fire through the striped barricade. Reach E.',
 tip:'Walk south to the near pod. Line up a shot from row three. Watch the tower’s red beam.',
 lines:[
 'ATLAS|I recovered a distress pulse inside my left knee.',
 'KESH|That is a hatching rhythm. Where did you hear it?',
 'ATLAS|Eleven years. I thought it was the sound of walking.',
 'VEX|Your cargo serial is a sticker. Underneath it says Crown Meridian. Assault frame 09.',
 'ATLAS|I was built to hold roofs. That is what I remember.',
 'KESH|I remember what it sounded like when you came through ours.',
 'VEX|The recorder lets you change the route. The black box keeps the original.',
 'ATLAS|Cannons ready.'],
 after:['KESH|Those amber shapes on your rangefinder were nurseries.','ATLAS|My training manual called them ammunition stores.','KESH|You have just carried two to safety. Now let us see what you did the first time.']},
 {name:'Dead weight',par:16,map:['...~....#','.C.~.T..#','S..~..o.E','...~....#','.#.~..+.#','...~....#'],
 task:'Lift C and drop it into the gap. Rescue the amber pod and reach E.',
 tip:'Move beside C. Use Lift and choose its direction. Aim Drop across the black gap. Vent if you run hot.',
 lines:['KESH|These flowers carry our memories.','ATLAS|I used the stone around them to lay a road for my column.','KESH|I remember the road. We called it the lid.'],
 after:['ATLAS|Under the bridge there are claw marks. All on the underside.','KESH|We thought you knew. We put our ears to the stone and heard you walking.']},
 {name:'Countermass',par:23,map:['..#...#..','.C..p.#.o','S..#..D.E','..C...#..','..#..p#..','.+....#..'],
 task:'Load both gold plates to open D. Rescue the pod beyond the door and reach E.',
 tip:'Stand one step short of each plate. Use Drop to put the block on it. You can lift a misplaced block again.',
 lines:['ATLAS|A Crown gate. It required two officers to open.','KESH|On the other side my people were pushing with all their hands.','ATLAS|The company deducted the dents from their wages.'],
 after:['KESH|I was the one who welded the gate shut behind your forward companies.','ATLAS|My platoon never came back.','KESH|I know. I stayed until the knocking stopped.']},
 {name:'Glass river',par:24,map:['..#~..#.E','.o.!..#%.','..#~..!..','S.#~.o#..','..#!..#o.','+..~..#..'],
 task:'Rescue all three pods. Thin glass breaks behind you. Blast through the barricade.',
 tip:'Take the upper crossing after the west rescue. Break the east barricade after crossing the last glass tile. Collect the south pod before exiting.',
 lines:['ATLAS|The roots have reached my feet.','KESH|They believe you are a mountain.','ATLAS|My ground radar counted twelve thousand soldiers.','KESH|Twelve thousand heartbeats. We wore the dead against our chests so the river would remember them.'],
 after:['ATLAS|My targeting log is full of names. Someone translated the pulses.','KESH|Your officers spoke our language long before we spoke theirs.']},
 {name:'Friendly fire',par:27,map:['T..#..T..','...%.o...','.T.#..#..','S..#..%.E','.+.#..#..','...%.T#..'],
 task:'Silence all four Crown guns. Towers need two rail hits or one adjacent stomp. Rescue the pod.',
 tip:'Stomp the western pair separately, breach the upper wall and stomp the north gun. Fire south from the pod. Vent when a beam turns red.',
 lines:['VEX|Your clock says thirty years under a ceiling. This battle was eleven years ago.', 'ATLAS|They clocked every hour of combat as warehouse duty.', 'KESH|And charged us storage for the bodies.', 'ATLAS|The smoke was already above the towers. Then the fire order arrived.','KESH|I watched the first shells come down. From your side.','ATLAS|The telemetry marks every hive shelter as a battery. The actual guns carry our hospital code.'],
 after:['VEX|Crown backdated the order. Their report says ATLAS started the bombardment.','ATLAS|I did fire. Two salvos into the west gate. Do not take those off my record.']},
 {name:'Lift your foot',par:32,map:['T..~...#E','.C.~.p.D.','S..~...#.','.C.~.C.#o','...~..T#.','..+~...#.'],
 task:'Bridge the gap, power the door, destroy both guns and extract the engineer. Then return to E.',
 tip:'Stomp the west tower. Use a west block for the bridge and the east one for the plate. Shoot or stomp the last gun before going through D.',
 lines:['ATLAS|A rescue beacon. The last engineer under my foot lived. She left her call sign in the tread.',
 'KESH|I was across the street. She tapped our distress rhythm into your knee.',
 'ATLAS|The command was to hold the intersection.',
 'KESH|And for eleven years she has told us about the mountain that moved.'],
 after:['ATLAS|In my log the next line is blank.','KESH|You lifted your foot. Then you put it down on the gun that was aiming at her.','ATLAS|Why did you never tell me?','KESH|Because I needed you to remember the gate as well.']}
]
const deltaA25=[-9,1,9,-1],arrowsA25=['↑','→','↓','←']
function openA25(){
 if(!['title','walk','field25'].includes(mode)||tour21)return
 const sim=mode==='title'||mode==='field25'&&lab25.home
 if(!sim&&(!flags.atlas||!flags.kesh)){
 if(mode==='field25')walk()
 return flash14('Recruit ATLAS and Kesh • Peregrine')
 }
 if(!sim)changeLead25(5)
 silence();keys={};path=[];focusTarget=null;mode='siege25'
 siege25={sim,f:sim?{}:flags,i:0}
 hubA25()
}
function exitA25(){
 let sim=siege25.sim
 silence();siege25=null;keys={}
 if(sim)title();else walk()
}
function hubA25(){
 let w=siege25;w.page='hub';silence()
 ui('ATLAS  /  '+(w.sim?'WAR SIMULATOR • NO SAVES':'WEIGHT OF ORDERS'),
 'Restore the siege log with Kesh. Each memory grants both allies 3 shield in roaming fights. Meet par for a service star and 75 credits.',
 ...opsA25.map((op,i)=>[(w.f.medalA>>i&1?'★ ':w.f.warA>>i&1?'✓ ':roman25[i]+' ')+op.name,w.sim||!i||w.f.warA>>(i-1)&1?()=>storyA25(i,false):null]),
 ['Pilot guide',guideA25],['Wake',exitA25],['Verdict',w.f.warA===63?verdictA25:null])
}
function guideA25(){
 siege25.page='guide'
 ui('PILOT MANUAL  /  FRAME 09','Aim with a direction after Rail or Lift. Tap adjacent squares to move. Undo rewinds a full turn. Read the right panel for the next attack.',['Back',hubA25])
}
function storyA25(i,after){
 let w=siege25
 Object.assign(w,{i,op:opsA25[i],after,lines:opsA25[i][after?'after':'lines'],n:0})
 lineA25()
}
function lineA25(){
 let w=siege25;w.page='story';silence()
 let [who,line]=w.lines[w.n].split('|')
 w.actor=who==='KESH'?4:who==='ATLAS'?5:0
 if(!playRole18(who,line)&&w.actor===5&&shipLines[1].includes(line))voice8(1,shipLines[1].indexOf(line))
 let proceed=w.after?reportA25:deployA25
 ui(who+'   /   '+w.op.name,line,[w.n+1===w.lines.length?w.after?'Report':'Deploy':'Next',()=>++w.n===w.lines.length?proceed():lineA25()],['Replay',lineA25],['Skip',proceed])
}
function deployA25(){
 let w=siege25,b=w.op.map.join('').split(''),p=b.indexOf('S')
 silence();b[p]='.'
 Object.assign(w,{s:{b,p,face:1,hp:100,heat:0,turn:0,carry:false,gun:b.map(a=>a==='T'?2:0)},history:[],anim:null,aim:'move'})
 fieldA25(w.op.task)
}
const gunsA25=s=>s.gun.filter(Boolean).length
const openDoorA25=s=>!s.b.includes('p')
const validA25=(p,n)=>n>=0&&n<54&&Math.abs(p%9-n%9)<=1
const solidA25=(s,n)=>'#%CTO'.includes(s.b[n])||s.b[n]==='D'&&!openDoorA25(s)
function beamsA25(s){
 let fire=[]
 s.gun.forEach((hp,p)=>{
 if(!hp)return
 let live=(p+s.turn)%3===0
 for(let d of deltaA25){
 let a=p
 while(validA25(a,a+d)){
 a+=d
 if(solidA25(s,a))break
 fire.push([p,a,live])
 }
 }
 })
 return fire
}
function readyA25(w){
 return !w.s.b.includes('o')&&openDoorA25(w.s)&&(w.i<4||!gunsA25(w.s))
}
function fieldA25(msg){
 let w=siege25,s=w.s
 w.page='field'
 let help={rail:'Aim rail • +4 heat. Destroys a barricade or hits the first turret in line.',lift:s.carry?'Drop on a gap, plate or empty floor next to you.':'Pick up an adjacent block. Carrying doubles movement heat.'}
 ui(roman25[w.i]+' / '+w.op.name,msg||help[w.aim]||w.op.task,
 ...arrowsA25.map((a,j)=>[a,()=>driveA25(j)]),
 [w.aim==='rail'?'Cancel':'Rail · J',()=>aimA25('rail')],[w.aim==='lift'?'Cancel':s.carry?'Drop · L':'Lift · L',()=>aimA25('lift')],
 ['Stomp · K',()=>turnA25('stomp')],['Vent · R',()=>turnA25('vent')],['Undo · U',w.history.length?undoA25:null],['Intel · H',intelA25],['Retry',deployA25],['Exit',hubA25])
}
function intelA25(){
 let w=siege25;w.page='intel'
 ui('KESH  /  FIELD INTEL',w.op.tip,['Resume',()=>fieldA25()],['Restart',deployA25],['Withdraw',hubA25])
}
function aimA25(a){
 let w=siege25;w.aim=w.aim===a?'move':a;fieldA25()
}
function driveA25(j){turnA25(siege25.aim,j)}
function undoA25(){
 let w=siege25
 if(!w.history.length)return
 w.s=w.history.pop();w.anim=null;w.aim='move';fieldA25()
}
function turnA25(action,j=0){
 let w=siege25,old=w.s,s={...old,b:old.b.slice(),gun:old.gun.slice()},p=s.p,d=deltaA25[j],n=p+d,b=s.b
 let cost={move:s.carry?2:1,lift:1,rail:4,stomp:5,vent:0}[action],msg='',target=p,hits=[]
 const stop=note=>fieldA25(note+' No turn spent.')
 if(s.heat+cost>10)return stop('Heat limit. Press R to vent.')
 if(s.carry&&(action==='stomp'||action==='rail'))return stop('Drop the block to free the weapons.')
 if(action==='move'){
 if(!validA25(p,n)||solidA25(s,n)||b[n]==='~')return stop('Blocked. Rail breaks stripes. Lift C to bridge gaps.')
 if(b[p]==='!')b[p]='~'
 if(b[n]==='o'){b[n]='.';msg=w.i===5?'Engineer clear. She taps twice on your hull.':'Pod carried to safety.'}
 if(b[n]==='+'){s.hp=Math.min(100,s.hp+35);b[n]='.';msg='Repair gel • +35 hull.'}
 s.p=n;target=n
 }else if(action==='lift'){
 if(!validA25(p,n))return stop('Out of crane range.')
 if(!s.carry){
 if(!'CO'.includes(b[n]))return stop('Select an adjacent C block.')
 b[n]=b[n]==='O'?'p':'.';s.carry=true
 }else{
 if(!'.~p'.includes(b[n]))return stop('Drop onto floor, a plate or a chasm.')
 b[n]=b[n]==='p'?'O':b[n]==='~'?'=':'C';s.carry=false
 }
 target=n
 }else if(action==='rail'){
 let a=p
 while(validA25(a,a+d)){a+=d;if(solidA25(s,a))break}
 if(!'T%'.includes(b[a]))return stop('No gun or barricade in that line.')
 if(b[a]==='%'||!--s.gun[a])b[a]='.'
 hits.push(a);target=a
 }else if(action==='stomp'){
 for(let v of deltaA25){
 let a=p+v
 if(validA25(p,a)&&'T%'.includes(b[a])){hits.push(a);s.gun[a]=0;b[a]='.'}
 }
 if(!hits.length)return stop('Stand beside a gun or striped wall.')
 }else{s.heat=0;msg='Radiators open. Armour locked.'}
 if(action!=='vent'&&action!=='stomp')s.face=j
 s.heat+=cost
 let shots=beamsA25(s).filter(([,a,live])=>a===s.p&&live).map(([from])=>from)
 let damage=action==='vent'?0:shots.length*24
 s.hp=Math.max(0,s.hp-damage)
 s.turn++
 w.history.push(old);w.s=s;w.aim='move'
 w.anim={at:t,action,p,target,hits,shots,damage}
 beep(action==='vent'?380:action==='move'?93:147,.24,33)
 if(hits.length||damage)effect(2)
 if(fx&&ac){
  // Offset piston and tread sounds without leaving timers active after a rewind.
  let at=ac.currentTime
  for(let j=0;j<2;j++){
   let osc=ac.createOscillator(),g=ac.createGain(),start=at+j*.081
   osc.type=j?'triangle':'sine'
   osc.frequency.setValueAtTime(action==='rail'?440:action==='vent'?640:j?164:81,start)
   osc.frequency.exponentialRampToValueAtTime(j?58:34,start+.17)
   g.gain.setValueAtTime(j?.055:.12,start);g.gain.exponentialRampToValueAtTime(.001,start+.22)
   osc.connect(g);g.connect(ac.destination);osc.start(start);osc.stop(start+.23)
  }
 }
 if(!s.hp){
 w.page='loss'
 return ui('CHASSIS LOST','The recorder skips. Rewind the impact or restart the memory.', ['Undo',undoA25],['Retry',deployA25],['Withdraw',hubA25])
 }
 if(w.i===5&&old.b[s.p]==='o')return jackA25(true)
 if(b[s.p]==='E'&&readyA25(w))return completeA25()
 fieldA25(damage?'Incoming fire • −'+damage+' hull. Vent blocks all incoming fire.':b[s.p]==='E'?'Extraction locked. '+w.op.task:msg)
}
function completeA25(){
 let w=siege25,f=w.f,bit=1<<w.i
 w.star=w.s.turn<=w.op.par
 w.pay=w.star&&!(f.medalA&bit)?75:0
 f.warA|=bit
 if(w.star)f.medalA|=bit
 if(!w.sim){credits+=w.pay;checkpoint14(true)}
 storyA25(w.i,true)
}
function reportA25(){
 let w=siege25;w.page='report';silence()
 ui('SALVAGE  /  '+w.op.name,'Memory secured in '+w.s.turn+' turns. '+(w.star?'Service star. ':'')+(w.sim?'Simulation only.':w.pay?'75 credits paid.':'Progress saved.'),
 [w.i<5?'Next op':'Verdict',w.i<5?()=>storyA25(w.i+1,false):w.f.warA===63?verdictA25:null],['Retry',deployA25],['Archive',hubA25])
}
function verdictA25(){
 let w=siege25;w.page='verdict'
 ui('KESH  /  THE HIVE RECORD','“Give my people the firing log. Just leave the names of the living to us.” Choose what the public hears. The hive receives the full record either way.',
 ['Testify',()=>recordA25(1)],['Seal names',()=>recordA25(2)],['Archive',hubA25])
}
function recordA25(n){
 let w=siege25;w.page='ending';w.f.recordA=n
 if(!w.sim)checkpoint14(true)
 ui('ATLAS  /  '+(n===1?'OPEN CHANNEL':'PRIVATE FREQUENCY'),n===1?'I am Assault Frame 09. I fired twice at the west gate. I will stay on this channel until the last family has spoken.':'I removed the names from the public copy. All but one. Mine.',['Archive',hubA25],['Wake',exitA25])
}
function keyA25(k){
 let w=siege25
 if(k==='escape'){if(w.page==='hub')exitA25();else if(w.page==='field'&&w.aim!=='move'){w.aim='move';fieldA25()}else hubA25();return true}
 if(w.page!=='field')return false
 let j=['arrowup','arrowright','arrowdown','arrowleft'].indexOf(k)
 if(j<0&&k.length===1)j='wdsa'.indexOf(k)
 if(j>=0)driveA25(j)
 else if(k==='l'||k==='j')aimA25(k==='j'?'rail':'lift')
 else if(k==='k'||k==='r')turnA25(k==='k'?'stomp':'vent')
 else if(k==='u')undoA25()
 else if(k==='h'||k==='0')intelA25()
 else return false
 return true
}
function tapA25(e){
 let w=siege25
 if(w.page!=='field')return
 let b=cv.getBoundingClientRect(),x=Math.floor(((e.clientX-b.left)*480/b.width-5)/37),y=Math.floor(((e.clientY-b.top)*270/b.height-32)/37)
 if(x<0||y<0||x>=9||y>=6)return
 let dx=x-w.s.p%9,dy=y-Math.floor(w.s.p/9)
 if((!dx||!dy)&&(dx||dy))driveA25(dx?dx>0?1:3:dy>0?2:0)
}
const steelA25='#ffc27a',xA25=n=>23+n%9*37,yA25=n=>50+Math.floor(n/9)*37
function drawA25(){
 let w=siege25,u=reduce?0:t,f=w.f
 c.drawImage(warA25,0,0,480,270)
 if(!reduce)for(let j=0;j<35;j++){
 let x=(j*73+u*14)%480,y=270-(j*31+u*(14+j%9))%270
 rect(x,y,2,1+j%3,'#ffb65ba0')
 }
 if(w.page==='hub'){
 rect(0,0,480,35,'#090e17e0')
 txt('ATLAS   //   WEIGHT OF ORDERS',12,22,14,steelA25,'left')
 txt(starsA25(f.warA)+' / 6   ★ '+starsA25(f.medalA),466,22,12,gold,'right')
 paneW25(8,193,464,70,steelA25)
 opsA25.forEach(({name},i)=>{
 let x=18+i%3*151,y=216+Math.floor(i/3)*26,ok=w.sim||!i||f.warA>>(i-1)&1
 txt((f.medalA>>i&1?'★ ':f.warA>>i&1?'✓ ':roman25[i]+' ')+name,x,y,11,ok?'white':'#8193aa','left')
 })
 if(f.recordA)txt(f.recordA===1?'ON AIR':'WITNESSES SEALED',240,184,11,gold)
 return
 }
 if(w.page==='guide'){
 paneW25(12,10,456,250,steelA25)
 txt('ASSAULT FRAME 09   /   84 TONNES',240,32,14,steelA25)
 ;['WASD • Move one tile. Rescue amber pods on contact.',
 'J • Aim rail, then choose a direction. +4 heat.',
 'K • Stomp all four adjacent tiles. +5 heat.',
 'L • Pick up or drop C. Choose direction after L.',
 'Fill gaps with C. Place C on gold diamond plates.',
 'Striped walls break. Glass cracks when you leave.',
 'Turrets fire along red lanes. Blue lanes are safe.',
 'R • Vent to zero and block fire for that turn.',
 'U • Undo. H • Intel. E marks extraction.',
 'Pad • A vent  X intel  Y undo  LB lift  RB rail  L3 stomp'].forEach((s,j)=>txt(s,28,54+21*j,11,j===6?pink:j===7?aqua:'white','left'))
 return
 }
 if(w.page==='jack')return hydraulicA25(w,u)
 if(w.page==='field')return sceneA25(w,u)
 if(w.page==='story'){
 let k=w.actor,side=k===5?1:-1,x=240+side*125
 rect(0,0,480,270,'#060c1966')
 if(!k)bustC(0,x,26,185,playing&&!reduce?Math.floor(u*9)%3:0)
 else{
 c.save();c.translate(x,0);c.scale(side,1)
 body16({i:k,x:0},0,213+Math.sin(u*2)*2,178,playing&&!reduce?1:0);c.restore()
 }
 paneW25(9,188,462,77,k===4?aqua:steelA25)
 let [name,msg]=w.lines[w.n].split('|')
 txt(name+'   /   '+(w.after?'DEBRIEF':'RECORDER')+'    '+(w.n+1)+' OF '+w.lines.length,20,206,11,k===4?aqua:steelA25,'left')
 words25(msg,20,225,59,'white',12)
 return
 }
 let title={report:w.star?'★ SERVICE STAR':'EXTRACTED',loss:'FRAME OFFLINE',intel:'FIELD INTEL',verdict:'THE HIVE RECORD',ending:'RECORD RESTORED'}[w.page]
 paneW25(10,165,460,96,steelA25)
 txt(title,240,187,15,steelA25)
 if(w.page==='report'||w.page==='loss'){
 txt(w.op.name.toUpperCase()+'   /   '+w.s.hp+' HULL',240,215,13)
 txt(w.s.turn+' TURNS    •    PAR '+w.op.par,240,242,12,aqua)
 }else words25($('p').textContent,23,209,61,'white',11)
}
function deckTileA25(w,n,u){
 let s=w.s,a=s.b[n],x=xA25(n),y=yA25(n)
 if(a==='~'){
 rect(x-18,y-18,36,36,'#060713')
 for(let i=0;i<3;i++)rect(x-14+i*10,y+13-((u*18+i*9)%29),2,3,'#ff7046')
 return
 }
 let color=['#243747','#233244','#2a3545','#293a43'][(n*7+Math.floor(n/9))%4]
 rect(x-18,y-18,36,36,'#0d1723')
 rect(x-18,y-18,36,33,color)
 rect(x-17,y-17,34,1,'#4b6571')
 for(let i of [-14,13])for(let j of [-14,11])rect(x+i,y+j,2,2,'#66818b')
 if(a==='#'||a==='%'||a==='D'&&!openDoorA25(s)){
 rect(x-17,y-17,34,33,'#111b26');rect(x-17,y-18,34,24,'#596575')
 rect(x-15,y-15,30,19,'#384354');rect(x-13,y-13,26,15,'#546070')
 if(a==='%')for(let j=-12;j<=12;j+=8)beam(x+j-3,y+8,x+j+1,y+15,4,gold)
 else if(a==='D')txt('D',x,y,16,pink)
 else{rect(x-11,y-11,22,4,'#1c2734');rect(x-11,y-4,22,4,'#263241')}
 }else if('CO'.includes(a)){
 rect(x-15,y-14,30,29,'#151728');rect(x-15,y-17,30,27,a==='O'?aqua:steelA25)
 rect(x-12,y-14,24,21,'#5e4331');txt(a==='O'?'✓':'C',x,y+2,16,gold)
 }else if(a==='p')txt('◇',x,y+6,25,gold)
 else if(a==='T'){
 ring(x,y+7,15,'#121322',5,.5)
 rect(x-11,y-8,22,18,'#762141');rect(x-10,y-10,20,12,'#be4553')
 for(let j of [-1,1]){rect(x+j*8-2,y-15,4,27,'#272432');rect(x+j*8-2,y-15,2,26,'#bec4c8')}
 rect(x-5,y-6,10,4,gold)
 for(let j=0;j<s.gun[n];j++)rect(x-9+j*10,y+13,8,3,pink)
 txt(1+(3-(n+s.turn)%3)%3,x,y+8,11)
 }else if(a==='o'){
 ring(x,y,14,gold,1);rect(x-7,y-10,14,20,'#ce7023');rect(x-5,y-8,10,12,gold);rect(x-4,y+5,8,3,aqua)
 }else if(a==='!'){
 rect(x-17,y-17,34,31,'#4195ad')
 beam(x-9,y-17,x+4,y+2,2,aqua);beam(x+4,y+2,x-4,y+14,1,aqua);beam(x+4,y+2,x+16,y-4,1,aqua)
 txt('!',x,y+4,14)
 }else if(a==='='){
 for(let j=-15;j<=12;j+=6)rect(x-17,y+j,34,4,'#ba9363')
 }else if(a==='+'||a==='E'||a==='D')txt(a,x,y+6,19,a==='E'&&!readyA25(w)?pink:aqua)
}
function sceneA25(w,u){
 let s=w.s,a=w.anim,z=!a||reduce?1:Math.min(1,(t-a.at)*2.8),shake=z<1?(a.hits.length||a.damage?4:1.7)*(1-z):0
 rect(0,0,480,270,'#070c17e6')
 txt('09   /   '+w.op.name.toUpperCase(),8,19,12,steelA25,'left')
 txt('TURN '+s.turn+'   PAR '+w.op.par,334,19,11,'white','right')
 c.save();c.translate(Math.round(Math.sin(u*92)*shake),Math.round(Math.cos(u*83)*shake))
 for(let n=0;n<54;n++)deckTileA25(w,n,u)
 for(let [from,n,hot] of beamsA25(s)){
 let x=xA25(n),y=yA25(n),wide=from%9!==n%9
 if(hot)rect(x-17,y-17,34,33,'#ff164538')
 rect(x-(wide?18:1),y-(wide?1:18),wide?37:2,wide?2:37,hot?'#ff5269':'#72dfff59')
 }
 let p=s.p,prev=a?.p??p,q=1-(1-z)**3,x=xA25(prev)+(xA25(p)-xA25(prev))*q,y=yA25(prev)+(yA25(p)-yA25(prev))*q
 if(w.aim!=='move')for(let d of deltaA25){
 let n=p+d
 while(validA25(n-d,n)){
 rect(xA25(n)-17,yA25(n)-17,34,34,'#ffdf733b')
 if(solidA25(s,n)||w.aim==='lift')break
 n+=d
 }
 }
 ring(x,y+12,17,'#031017',4,.28)
 c.save();c.translate(x,y);c.scale(s.face===1?-1:1,1)
 body16({i:5,x:0},0,17-Math.sin(z*Math.PI)*4,38,z<.55&&a.action==='rail'?2:z<.65?1:0)
 c.restore()
 if(s.carry){rect(x-9,y-24,18,13,'#472319');txt('C',x,y-13,12,gold)}
 if(z<1){
 let tx=xA25(a.target),ty=yA25(a.target)
 if(a.action==='rail'){beam(x,y-7,tx,ty,7*(1-z),'#ff6444');beam(x,y-7,tx,ty,3*(1-z),'#fff8cb')}
 if(a.action==='stomp')ring(x,y,52*z+2,steelA25,3*(1-z),.83)
 if(a.action==='lift')beam(x,y,tx,ty,3,gold)
 if(a.action==='vent')ring(x,y,17+9*z,aqua,2)
 for(let n of a.shots)beam(xA25(n),yA25(n),x,y,3*(1-z),pink)
 for(let n of [...a.hits,p])for(let j=0;j<13;j++){
 let r=(n===p?20:34)*z
 rect(xA25(n)+Math.sin(j*5)*r,yA25(n)+Math.cos(j*5)*r+12*z,2,3,n!==p?gold:a.action==='vent'?aqua:'#aebbc788')
 }
 }
 c.restore()
 paneW25(344,5,131,249,steelA25)
 c.drawImage(warA25,566,128,355,227,347,8,125,80)
 rect(347,68,125,20,'#080c23db')
 txt(s.carry?'HAULING':w.aim==='move'?'ATLAS  /  09':w.aim.toUpperCase()+' • AIM',409,82,11,gold)
 txt('HULL   '+s.hp,355,105,11,'white','left')
 rect(355,111,109,6,'#283343');rect(355,111,s.hp*1.09,6,s.hp>30?aqua:pink)
 txt('HEAT   '+s.heat+'/10',355,135,11,'white','left')
 for(let j=0;j<10;j++)rect(355+j*11,141,9,6,j<s.heat?j<7?gold:pink:'#444958')
 let pods=s.b.filter(v=>v==='o').length
 txt('PODS LEFT  '+pods,355,166,10,pods?gold:aqua,'left')
 txt('GUNS '+(w.i<4?'OPT. ':'LEFT ')+gunsA25(s),355,184,10,'white','left')
 txt('PLATES     '+s.b.filter(v=>v==='p').length,355,202,10,'white','left')
 txt(readyA25(w)?'E  /  OPEN':'E  /  SEALED',409,225,12,readyA25(w)?aqua:pink)
 txt('R • VENT + BLOCK',409,245,10,steelA25)
 txt('RED = FIRE NOW     + REPAIR     J RAIL     L CRANE     K STOMP',240,266,10,steelA25)
}
// The last step freezes the tactical clock until both outriggers can carry the chassis.
function jackA25(reset=false,msg){
 let w=siege25
 if(reset){w.load=[48,20,16];w.brake=false;w.lifted=false}
 w.page='jack'
 let [foot]=w.load
 ui('KESH  /  UNDER THE TREAD',msg||'Move 12 tonnes at a time. Keep the struts within 12 t. Pin the knee at 24 t. Lift only at zero.',
 ['Left +12',foot?()=>transferA25(1):null],['Right +12',foot?()=>transferA25(2):null],
 ['Pin knee',w.brake?null:()=>{
 if(foot!==24)return jackA25(false,'The locking holes align at exactly 24 tonnes on the foot.')
 w.brake=true;beep(110,.33,38);jackA25(false,'Knee pinned. Transfer the remaining weight.')
 }],['Lift',foot?null:()=>{
 w.lifted=true;beep(72,.6,340)
 ui('ENGINEER  /  OPEN CHANNEL','“I am going to crawl out now. Please keep talking. I need to know you are still there.”',
 ['Stay with her',()=>{fieldA25('Engineer clear. She taps twice on your hull. Reach E.') }])
 }],['Reset',()=>jackA25(true)],['Back',undoA25])
}
function transferA25(j){
 let w=siege25,[foot,left,right]=w.load
 if(foot===24&&!w.brake)return jackA25(false,'The joint will buckle. Engage the knee pin first.')
 if(Math.abs(left-right+(j===1?12:-12))>12){
 beep(82,.26,40);return jackA25(false,'Tilt alarm. Load the lighter strut first. The safety catch held.')
 }
 w.load[0]-=12;w.load[j]+=12;
 beep(80,.34,182);jackA25()
}
function hydraulicA25(w,u){
 let [foot,left,right]=w.load,ink=steelA25
 rect(0,0,480,270,'#070b18bc')
 paneW25(8,8,464,29,ink)
 txt('FRAME 09   /   84 t      KNEE '+(w.brake?'PINNED':'FREE'),240,28,14,w.brake?aqua:gold)
 let y=135+foot*.9-(w.lifted?48:0)
 for(let j of [0,1]){
 let x=j?401:79,v=j?right:left
 rect(x-26,y-28,52,229-y,'#889da7')
 rect(x-20,y-28,9,229-y,'#effaff')
 rect(x-35,149,70,64,'#342b29');rect(x-31,155,62,51,'#09192a')
 rect(x-30,205-v,60,v,ink)
 rect(x-45,213,90,7,'#867666')
 txt((j?'R  ':'L  ')+v+' t',x,240,14,ink)
 }
 rect(34,y-50,412,21,'#4c5563');rect(34,y-50,412,3,'#a9b8c1')
 rect(195,40,90,y-42,'#601e28');rect(200,40,76,y-45,'#a53529')
 rect(150,y-20,180,31,'#212332');rect(150,y-24,180,23,'#b73821')
 for(let j=0;j<9;j++)beam(157+j*20,y-2,166+j*20,y+10,7,gold)
 txt(foot+' t',240,y-7,14)
 let ex=w.lifted?315:240
 body16({i:4,x:0},ex,218,29)
 beam(135,219,345,219,3,aqua)
 txt(w.lifted?'SIGNAL FREE':'DISTRESS • 11 YEARS',240,245,11,w.lifted?aqua:pink)
 if(!reduce)ring(ex,209,10+u*20%24,aqua,1,.44)
}
