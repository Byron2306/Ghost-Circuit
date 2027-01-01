const choir10=new Image
stage30(choir10,'data:image/png;base64,{{assets/31-media.webp}}')
const public10=()=>flags.verdict==='names', side10=()=>public10()?-1:1
names.push('The Choir')
const communal10=[[36,47,52,'return10'],[36,11,54,'cradle10'],[36,27,54,'lock10'],[36,38,52,'hatch10']]
points.push(communal10)
const route10=()=>[...communal10,...(flags.end43?[[36+side10()*19,33,153,'shadow43']]:[]),[36+side10()*18,40,52,'relay10'],[36+side10()*21,18,54,'trace10'],[36+side10()*10,30,52,'locker10']]
Object.assign(labels,{return10:'Lounge',cradle10:'Twin signals',lock10:'Seal',hatch10:'Service lift',relay10:'Anchor',trace10:'Playback',locker10:'Lost property'})
function shortcut10(){return public10()?flags.orra:flags.senn}
function guide10(){
 if(flags.finish10)return 'Glass Meridian ahead. South lift to the lounge. Save via Menu.'
 if(flags.open10)return 'Head north to Twin signals. Test both channels before you choose.'
 if(flags.trace10)return 'Take the middle passage to the Seal at 36, 27.'
 if(flags.anchor10)return 'Follow the outer hall north to Playback at '+(36+21*side10())+', 18.'
 return (public10()?'West • follow the amber lamps.':'East • follow the blue lamps.')+' Find the Anchor.'+(shortcut10()?' Service lift available.':'')}
function tile10(i,j){
 let u=(i-36)*side10(),v=Math.abs(i-36)
 if(j<7||j>49||u< -6||u>27)return 9
 if(j===24&&v<=6&&!flags.open10)return 9
 if(v<=4||v<=6&&j<17||u>=0&&u<=22&&j>=38&&j<=43||u>=15&&u<=24&&j>=15&&j<=43||u>=0&&u<=21&&j>=25&&j<=31||u>=10&&u<=21&&j>=16&&j<=20)return 6
 return 9}
function floor10(x,y,i,j,k,r){
 let a=x-12,b=y-12,h=public10()?'#ffc866':'#54efff',z=public10()?'#804437':'#175677'
 if(k===9){
 rect(a,b,24,24,'#04061a')
 if(Math.abs(i-36)>29||j<5||j>51){if(r>.6)rect(a+r*20,b+random(j,i)*21,1,1,'#b7bbfd');return}
 if(j===24&&Math.abs(i-36)<=6){rect(a,b,24,24,'#3f193d');for(let u=0;u<4;u++)rect(a+u*6,b,2,24,pink);return}
 let d=j%2===0
 rect(a+1,b,22,24,'#121c37');rect(a+3,b,17,24,z);rect(a+4,b,15,24,'#07091db8')
 rect(a+5,b,1,24,h+'80');rect(a+16,b,2,24,h+'30')
 if(d){rect(a+1,b,22,4,'#455578');rect(a+7,b+1,8,1,h);rect(a+9,b+14,5,6,h+'88');rect(a+8,b+21,7,3,h+'55')}
 else{rect(a+8,b,7,10,h+'55');rect(a+10,b+10,3,7,h+'33');rect(a+1,b+21,22,3,'#364563')}
 rect(a+8+r*6,b+((t*9+r*24)%24),1,2,h);return}
 rect(a,b,24,24,'#0b1126');rect(a+1,b+1,23,23,r>.6?'#222f49':'#1c2944');rect(a+1,b+1,23,1,'#455577')
 rect(a+3,b+3,2,2,'#11162f');rect(a+20,b+20,2,2,'#11162f')
 for(let [u,v] of [[-1,0],[1,0],[0,1],[0,-1]])if(tile10(i+u,j+v)===9){
 let l=a+(u===1?21:0),m=b+(v===1?21:0);rect(l,m,u?3:24,v?3:24,z);rect(l,m,u?1:24,v?1:24,h)}
 if(i===36||i===36+19*side10()){rect(a+9,b,6,24,'#0d142b');rect(a+11,b,2,24,z);rect(a+11,b+20-(t*16%20),2,4,h)}
 if(j===41&&(i-36)*side10()>0)rect(a,b+10,24,2,h)
}
function preview10(){
 mode='preview';ui('CHAPTER II  /  QUICK START','Level 4 • separate save. Derelict Ark begins at Hangar 12. Broadcast and Go dark skip to the Choir.', ['Broadcast',()=>seed10(true)],['Go dark',()=>seed10(false)],['Resume preview',saved10()?()=>loadGame(true):null],['Back',title],['Bay 13 SOS',()=>{
 start();xp=315;kit=5;credits=760
 Object.assign(flags,{preview10:true,rescued:true,boarded:true,atlas:true,kesh:true,senn:true,orra:true})
 begin9()
 }],['Derelict Ark',()=>{if(saved10()){mode='preview';return ui('DERELICT ARK','A fresh start replaces the Chapter II autosave. The main campaign stays separate.',['Start fresh',preview43],['Resume',()=>loadGame(true)],['Back',preview10])}preview43()}])}
function saved10(){return !!newest14(1)}
function seed10(pub){
 start();xp=315;kit=5;credits=760;boost=pub?3:0
 Object.assign(flags,{preview10:true,chapter2:true,cleared9:true,rescued:true,boarded:true,atlas:true,kesh:true,senn:true,orra:true,verdict:pub?'names':'silence'})
 dock(11,10,8);enter10()}
function enter10(){
 if(flags.finish10)return arrival11()
 if(flags.visited10)return dock(12,36,45)
 let lines=['MOTHER|Vex, someone is using my voice.','BIT|I received that message twice. Once from Glass Meridian. Once from a room below our feet.',public10()?'RADIO|We heard your broadcast. We can light the old family entrance for you. Look west.':'ATLAS|Our names are gone. The east maintenance line is still drawing power. We can follow it.',flags.senn?'SENNA|My mother used to phone my dead aunt just to hear her answer the machine. Let’s find out who’s listening.':'KESH|One of the voices is growing roots in my garden.']
 talk(lines,()=>{flags.visited10=true;dock(12,36,45)})}
function board10(){silence();
 mode='choir';ui('DECK 12  /  THE CHOIR',public10()?'A family has lit the west gallery for you. Their voices carry through the walls.':'No names on file. The service gallery to the east is running on battery power.', ['Enter deck',enter10],['Back',walk])}
function deck10(id){if(id==='shadow43')return echo43();
 let pub=public10(),say10=(...lines)=>talk(lines,walk)
 if(id==='return10')return dock(11,10,8)
 if(id==='locker10'){
 if(flags.parcel10)return say10('BIT|I have labelled the remaining items “possibly somebody’s”.')
 flags.parcel10=true;kit+=2;credits+=85
 return say10('VEX|A lunch tin. Two medkits and 85 credits under the sandwiches.','BIT|The mustard expired twenty-nine years ago. I recommend extreme caution.')}
 if(id==='hatch10'){
 if(!shortcut10())return say10(pub?'BIT|Orra could sing this lift awake. The west gallery is open.':'BIT|Senna could read the old operator’s handprint. The east gallery is open.')
 return talk(pub?['ORRA|Every lift has a bell. This one has been waiting for someone to finish the chord.','ORRA|Listen for the click of the meter. A recording cannot count a new sound.']:['SENNA|The operator left her last trip in the buttons. I can take us along.','SENNA|Give the voices a sound they’ve never heard. See which one notices.'],()=>{X=36+18*side10();Y=flags.anchor10?20:41;walk()})}
 if(id==='relay10'){
 if(flags.anchor10)return say10('ANCHOR|Playback ready. Follow the outer corridor north.')
 if(pub){flags.anchor10=true;return say10('RADIO|Mara here. Dad and I took turns calling this number. We thought it was a hospital.','VEX|Who picked up?','MARA|A woman. Every time I sneezed she said bless you. Once I faked it. She laughed.','ANCHOR|Family channel live. Find Playback to the north.')}
 mode='choice';return ui('EAST  /  AUXILIARY POWER','The deck needs a new fuse. Strip one medkit or recover a cell from the maintenance drones.', ['Fight drones',()=>conflict('cell10',[12,13,14])],['Use kit',kit?()=>{kit--;anchorWin10()}:null],['Back',walk])}
 if(id==='trace10'){
 if(!flags.anchor10)return say10('PLAYBACK|No current. Find the Anchor south of here.')
 if(flags.trace10)return say10('BIT|The same words at precisely the same interval. The Seal is in the centre passage.')
 if(!pub||flags.orra)return traceWin10()
 mode='choice';return ui('WEST  /  PUBLIC FREQUENCY','The broadcast drew company listeners. Silence them to recover the loop.', ['Clear frequency',()=>conflict('trace10',[17,16,19])],['Back',walk])}
 if(id==='lock10'){
 if(flags.open10)return say10('SEAL|Passage clear. Follow the central lights north.')
 if(!flags.trace10)return say10('SEAL|'+guide10())
 flags.open10=true;plans[12]=null
 return say10('ATLAS|The door is opening.','BIT|I can see two life signs. Both have your mother’s pulse.','VEX|Then why is one of them keeping time with my watch?','SEAL|Twin signals accessible. Go north.')}
 if(id==='cradle10'){channel10=-1;
 if(!flags.open10)return say10('SEAL|'+guide10())
 if(flags.finish10)return enter10()
 if(flags.bound10)return gate10()
 return talk([flags.senn?'SENNA|I can hold both voices apart for a minute. Give them something that happened today.':'BIT|We could try an experiment. I still have the meter.', 'VEX|Mum? How long have you been waiting?'],()=>listen10())}}
function anchorWin10(){flags.anchor10=true;talk(['BIT|Power restored. The operator scratched a warning under the fuse.','LOG|The loop knows every word you ever said. Ask about something new.','ANCHOR|Playback ready to the north.'],walk)}
function traceWin10(){flags.trace10=true;talk([public10()&&flags.orra?'ORRA|I’ve tuned out the listeners. There’s a recording under the voices.':'PLAYBACK|Recovered loop. Three seconds long.',mum(4),mum(4),'VEX|Same breath. Same little catch on the last word.','BIT|Take the centre passage to the Seal.'],walk)}
let channel10=-1
function listen10(msg='Listen to each feed. Tap Bit’s meter, then listen again. Which voice can hear you?'){
 silence();mode='choir'
 ui('THE CHOIR  /  '+(flags.tap10?'METER × 3':'OPEN LINE'),msg,['Hear amber',()=>feed10(0)],['Hear blue',()=>feed10(1)],['Tap meter',()=>{
 flags.tap10=true;channel10=-1;for(let i=0;i<3;i++)setTimeout(()=>beep(310,.06,185),100+i*205)
 listen10('Three clicks travel down both lines. Listen again for a response.')}],...([0,1].map(k=>['Trust '+(k?'blue':'amber'),flags.listenA&&flags.listenB?()=>bind10(k):null])),['Leave',walk])}
function feed10(k){
 channel10=k;let real=k===Number(public10()),j=real&&flags.tap10?5:4
 if(flags.tap10)flags[k?'listenB':'listenA']=true
 if(j===5&&fx)for(let i=0;i<3;i++)setTimeout(()=>{if(mode==='choir'&&channel10===k)beep(610,.05,280)},1400+210*i);let reply=j===5?' Three answering taps. “The middle one still sticks, doesn’t it?”':' The same catch in her breath. The track resets.'
 listen10((k?'BLUE':'AMBER')+'   /   “'+mother[j]+'”'+(flags.tap10?reply:''))
 voiceLine('MOTHER',mother[j])}
function bind10(k){
 flags.bound10=true;flags.live10=k===Number(public10());channel10=-1
 talk(flags.live10?['VEX|The middle key. I got jam in it when I was six.',mum(0),'BIT|The live feed is holding. I can route her signal through our shields.']:
 ['CUSTODIAN|Thank you for confirming the archive copy. Deletion scheduled.',flags.senn?'SENNA|Wait. The other voice tapped back three times. I’ve got her.':'BIT|The other channel tapped back. I have rerouted it. Please do not do that again.'],gate10)}
function gate10(){mode='choir';ui('THE REDACTOR  /  LAST COPY',(flags.live10?'Mum shields the first three hits. ':'The copy has alerted security. ')+'Mark the Redactor with Breach before its Erase turn to cancel the attack.', ['Protect Mum',()=>conflict('erase10',[14,16,3])],['Prepare',walk])}
function finish10(){
 flags.finish10=true;flags.chime10=true;checkpoint14(true)
 talk([mum(6),'VEX|I thought I brought you home from Pier Nine.','MOTHER|You did. But the woman who took my shift was still in there.','VEX|The recording?','MOTHER|She was a recording for the first day. Then she started asking for Sundays off.',flags.senn?'SENNA|She counted every Sunday. There were 1,565.':'KESH|There is a new flower in the garden. It opens once a week.','BIT|I have a second fare. Same name. Different address.',public10()?'MARA|We can put her up. Dad’s making the spare bed.':'ATLAS|I have made room in the hangar. There is a window.', 'COPY|Could we take the long way? I’ve never seen the outside of this ship.'],()=>{mode='choir';ui('CHAPTER II COMPLETE  /  SUNDAYS','Glass Meridian has granted docking clearance. Earned Bell Pulse • start each battle with one protected hit.', ['Continue • III',arrival11],['Return to lounge',()=>dock(11,10,8)],['Stay here',walk])})}
function art10(){
 c.drawImage(choir10,0,0,480,270)
 if(channel10>=0){rect(channel10?0:240,0,240,270,'#07091c95')
 let x=channel10?357:123
 for(let i=0;i<31;i++){let h=4+Math.abs(Math.sin(i*.6+t*4)*Math.cos(i*.35-t*5))*24;rect(x+i*4-61,226-h/2,2,h,channel10?aqua:gold)}}
 for(let j=0;j<30;j++)rect(j*79%480,235-(j*33+t*9)%226,1,2,j%2?aqua:gold)}

