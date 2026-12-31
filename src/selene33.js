// New Sable destinations share the small-room camera. Old saves retain both original doors.
const rooms33=stage30(new Image(),'{{assets/rooms33.webp}}')
const views33=stage30(new Image(),'{{assets/horizon33.webp}}')
let annex33=0,look33=-1
const indoors33=()=>zone===6||zone===7
const room33=()=>zone===7?1:annex33
const venues33=['Noodle House','Night Clinic','Radio Zero','Last Tram']
const doors33=[[24,34],[49,34],[12,28],[59,39]]
const roomsites33=[
 [[10,5,13,'chef'],[4,6,11,'song'],[16,6,0,'sxSlip'],[6,8,0,'sxSoup']],
 [[10,5,13,'medic'],[4,6,0,'sxCold'],[16,6,0,'sxWard'],[14,9,0,'sxCot']],
 [[4,6,0,'sxTape'],[10,5,0,'sxAir'],[16,6,0,'sxDesk'],[6,9,0,'sxCat']],
 [[4,6,0,'sxClock'],[10,5,0,'sxTicket'],[16,6,0,'sxRail'],[15,9,0,'sxBench']]
]
const destinations33=['Radio Zero','Last Tram','Dish','Votive','Nest','Manifest']
const sites33=[[1,12,28],[1,59,39],[2,13,18],[3,58,38],[4,45,18],[5,16,28]]
sites33.forEach(([z,x,y],i)=>{
 const key='sxSite'+i;labels[key]=destinations33[i];points[z].push([x,y,11,key])
})
Object.assign(labels,{sxSlip:'Receipt',sxSoup:'Thermos',sxCold:'Icebox',sxWard:'Ward 7',sxCot:'Cot',sxTape:'Tape 07',sxAir:'On air',sxDesk:'Mixer',sxCat:'Cat',sxClock:'Clock',sxTicket:'Ticket',sxRail:'Platform',sxBench:'Bench'})
function hall33(){
 return [...roomsites33[room33()].filter(p=>!flags[p[3]]),[10,10,-1,'exit']]
}
function enter33(i){
 annex33=i;zone=6;X=10;Y=9;face=3;effect(4);walk()
}
function leave33(){
 const [a,b]=doors33[room33()]
 annex33=0;zone=1;X=a;Y=b+1;face=0;effect(4);walk()
}
const clues33=[
 ['Dish','Crown muted the evacuation channel at 02.13. A technician kept the carrier alive under the weather report. The tape begins with a long hiss.','HISS'],
 ['Votive','A brass bell with the striker removed. Someone has been hitting it with a spoon. The inscription asks for one clear chime after the static.','CHIME'],
 ['Nest','A rib cage big enough to shelter a tram. The last sound in the bone is the double knock of a driver checking the doors.','KNOCK'],
 ['Manifest','The manifest calls 6,204 passengers freight. Car seven is blank. A hand has pencilled in a single destination. Home.','HOME']
]
const signal33=()=>flags.tapes33||0
function note33(title,msg,...buttons){
 mode='choice';path=[];focusTarget=null
 ui(title,msg,...buttons,['Back',walk])
}
function outlook33(i){
 flags.tapes33=signal33()|(1<<i)
 look33=i;mode='vista33';path=[];focusTarget=null;checkpoint14(true)
 beep([170,660,110,330][i],.26,270)
 ui(names[i+2].toUpperCase()+'   /   '+clues33[i][0],clues33[i][1],['Return',walk],['Field notes',()=>journal33()])
}
function journal33(){
 note33('THE WEATHER BAND',clues33.map((v,i)=>signal33()>>i&1?v[2]:destinations33[i+2]+' '+sites33[i+2].slice(1).join(',')).join('  ·  ')+'   /   Radio Zero in Sable at 12,28.')
}
function mixerSelene33(seq=''){
 if(flags.radio33)return note33('RADIO ZERO',flags.radio33===1?'A list of names runs under the weather. People leave their radios on through the night.':'One private channel is open. Every evening a woman calls in to read a chapter of a book.')
 if(signal33()!==15)return journal33()
 if(seq.length===3)return note33('CAR SEVEN   /   RECOVERED','The channel holds the last calls of the missing. Send the passenger list to the city, or give the families a private line?',...['Broadcast names','Private line'].map((s,j)=>[s,()=>{
  if(flags.radio33)return walk()
  flags.radio33=j+1;credits+=140
  if(j)kit+=3;else ward+=160
  checkpoint14(true)
  note33('WEATHER BAND   /   CLOSED',j?'Families have the frequency. +140 CR and three medkits.':'The city knows their names. +140 CR and 160 steps of Mist.')
 }]))
 note33('MIXER   /   '+seq.length+' OF 3','Reconstruct the signal in recording order. '+(seq?Array.from(seq,i=>clues33[i][2]).join(' → '):'The carrier came first. The doors closed last.'),...[2,0,1].map(i=>[clues33[i][2],()=>{
  beep([170,660,110][i],.16,280)
  if(i!==seq.length)return note33('TAPE SLIPPED',clues33[i][1],['Rewind',()=>mixerSelene33()])
  mixerSelene33(seq+i)
 }]))
}
function stamp33(seq=''){
 if(flags.fare33)return note33('TRANSFER   /   PAID','Someone has punched a tiny star through your ticket. The ink is still damp.')
 if((flags.paper33||0)!==7)return note33('THREE PUNCHES','Find the noodle receipt, the clinic bracelet in Ward 7 and Tape 07 at Radio Zero. Return with all three times.')
 if(seq.length===3){
  flags.fare33=true;credits+=190;ward+=90;checkpoint14(true)
  return note33('A SEAT FOR MUM','The punch prints a fourth time. Tomorrow, 00.01. Passenger VEX. Paid in advance by your mother. +190 CR and 90 steps of Mist.')
 }
 note33('A SEAT FOR MUM   /   '+seq.length+' OF 3','One journey crossed midnight. Punch the records in travel order, starting with supper.',...['Ward 00.04','Tape 00.11','Soup 23.58'].map((s,i)=>[s,()=>{
  if(i!==[2,0,1][seq.length])return note33('TRANSFER DECLINED','The inspector’s ghost points to the date. Supper was yesterday.',['Retry',()=>stamp33()])
  beep(380+100*seq.length);stamp33(seq+i)
 }]))
}
function inspect33(id){
 if(id.startsWith('sxTrace'))return trace33(Number(id.slice(-1)))
 if(id.startsWith('sxSite')){
  const i=Number(id.slice(6))
  return i<2?enter33(i+2):outlook33(i-2)
 }
 const j=['sxSlip','sxWard','sxTape'].indexOf(id)
 if(j>=0){
  flags.paper33=(flags.paper33||0)|(1<<j);checkpoint14(true)
  return note33('A SEAT FOR MUM   /   '+labels[id],[
   '23.58 • Two bowls. One to go. The cashier remembers a cab driver who always paid for the person behind her.',
   '00.04 • A bracelet made for an adult has been cut down to fit a child. In the margin, “Vex gets the window seat.”',
   '00.11 • “Keep the engine on, sweetheart.” A station jingle swallows the rest of the message.'
  ][j]+'   /   Punch at Last Tram, 59,39.')
 }
 if(id==='sxTicket')return stamp33()
 if(id==='sxDesk')return mixerSelene33()
 if(id==='sxAir')return flags.radio33?mixerSelene33():journal33()
 if(id==='sxSoup'){
  if(!flags.soup33){flags.soup33=1;checkpoint14(true)}
  return note33('NIGHT SHIFT',flags.soup33===1?'One insulated bowl for Bed 4. The lid has a separate compartment for the crunchy bits. Take it to the clinic cot.':'Bed 4 sent the bowl back. Someone washed it twice.')
 }
 if(id==='sxCot'){
  if(flags.soup33===1){
   flags.soup33=2;kit+=2;checkpoint14(true)
   return note33('NIGHT SHIFT   /   CLOSED','A mechanical hand taps twice against the lid. The crunchy bits made it. Two medkits are tucked under the tray.')
  }
  return note33('BED 4',flags.soup33?'The patient is asleep, holding the spoon.':'There is a dinner order taped to the pillow. Pick up the thermos at the Noodle House.')
 }
 if(id==='sxRail'){
  const stops=['Relay','Temple','Hollow','Pier'].map((name,i)=>[name,()=>{change(i+2);flash14('TRAM  /  '+name)}])
  return note33('LOCAL LINE   /   SELENE',flags.fare33?'Your transfer opens the service line. Use the south lift in any district to ride back.':'A punched transfer opens the service line. Try the ticket machine.',...(flags.fare33?stops:[]))
 }
 note33(labels[id].toUpperCase(),{
  sxCold:state33()===4?'No payment slot. The medicine stays cold all night now.':'The freezer runs on advertising credit. Every time a billboard blinks the temperature climbs.',
  sxCat:'The cat has its own mixing channel. It has received more fan mail than the morning show.',
  sxClock:'The clock stopped at 00.12. Every brass tooth has been filed off except one.',
  sxBench:'Four thousand identical apologies for the delay are stored under this bench. Only the passenger names change.'
 }[id])
}
function journalCards33(card){
 const mask=flags.paper33||0
 card('A Seat for Mum',['Receipt • Noodle House 24,34','Ward 7 • Clinic 49,34','Tape 07 • Radio Zero 12,28'].map((s,i)=>(mask>>i&1?'◆ ':'◇ ')+s).join('   /   ')+'   →   Last Tram 59,39',flags.fare33?'SERVICE LINE OPEN':'SABLE')
 card('Night Shift',!flags.soup33?'Collect the thermos at the Noodle House.':flags.soup33===1?'Bring supper to the cot in the night clinic.':'The crunchy bits made it.',flags.soup33===2?'DELIVERED':'SABLE')
 card('The Weather Band',clues33.map((v,i)=>names[i+2]+' • '+(signal33()>>i&1?v[2]:v[0]+' '+sites33[i+2].slice(1).join(','))).join('   /   ')+'   →   Radio Zero mixer',flags.radio33?['','ON AIR','PRIVATE'][flags.radio33]:'SELENE')
}
function panel33(img,i,x,y,w,h){
 const a=img.width/2,b=img.height/2
 c.drawImage(img,a*(i%2)+3,b*Math.floor(i/2)+3,a-6,b-6,x,y,w,h)
}
const inks33=['#ff9858','#71ffec','#ed9cff','#ffe489']
function interior33(){
 const i=room33(),ink=inks33[i],u=reduce?0:t
 rect(-margin16,0,cv.width,270,'#080d1d')
 panel33(rooms33,i,-12,-17,504,306)
 for(let side of [-1,1]){
  const x=side<0?-margin16:480
  rect(x,0,margin16,270,'#0b1120')
  for(let j=0;j<margin16;j+=16)rect(x+j,0,2,270,ink+'22')
 }
 if(!reduce){
  if(i===0)for(let j=0;j<18;j++)rect(119+Math.floor(j/6)*116+6*Math.sin(u*2+j),94-(j*7+u*13)%43,5,3,'#ffe6cf80')
  if(i===1)for(let j=0;j<14;j++)rect((j%2?99:159)+Math.sin(j+u)*5,95-(u*12+j*11)%52,2,2,'#baffffa0')
  if(i===2)for(let j=0;j<18;j++)rect(177+j*7,100,4,-Math.abs(Math.sin(j*5+u*4))*14,ink)
  if(i===3)for(let j=0;j<25;j++)rect((j*87+u*5)%480,110+Math.sin(j+u)*26,2,1,'#ffedaa8c')
 }
 rect(164,4,152,16,dark);txt(venues33[i].toUpperCase(),240,16,11,ink)
 for(const p of visible()){
  const [a,b,,id]=p,x=a*T,y=b*T+9
  if(id==='exit'){rect(207,249,66,20,dark);txt('▼ SABLE',240,262,11,gold);continue}
  if(id==='chef'||id==='medic')icon(13,x,y,34)
  else{
   ring(x,y-10,7+Math.sin(3*u),ink,1)
   rect(x-2,y-13,5,5,ink)
   rect(x-6,y,12,2,ink+'88')
  }
  const l=label(p).length*6+9,h=y-(p[2]?37:24)
  rect(x-l/2,h-10,l,13,dark);txt(label(p),x,h,10,near===p?gold:ink)
 }
 for(const [a,b] of path)rect(a*T-1,b*T+8,3,3,gold)
 fieldLead25(X*T,Y*T+13,41)
 if(mode==='map'){rect(58,191,364,42,dark);txt('WALK OR TAP A MARKER   /   SOUTH TO SABLE',240,216,12,ink)}
}
function vista33(){
 const i=look33,u=reduce?0:t,hue=[aqua,gold,'#a6ffc8',pink][i]
 rect(-margin16,0,cv.width,270,dark)
 panel33(views33,i,-margin16,0,cv.width,270)
 if(!reduce)for(let j=0;j<49;j++){
  const x=(j*53+u*(i===2?5:15))%cv.width-margin16,y=(j*89+u*(i===0?110:12))%270
  rect(x,i?270-y:y,i===3?4:1,i?2:7,hue+'a0')
 }
 rect(-margin16,0,cv.width,23,'#05081cd9');txt('SELENE    /    0'+(i+1)+'    •    '+names[i+2].toUpperCase(),240,16,12,hue)
 rect(-margin16,242,cv.width,28,'#05081ce6')
 for(let j=0;j<4;j++)txt(signal33()>>j&1?clues33[j][2]:'···',84+104*j,260,12,i===j?hue:'#c4c9df')
}
function region33(ox,oy){
 const i=zone-2,col=[aqua,gold,'#a6ffc8',pink][i],u=reduce?0:t
 for(let j=0;j<42;j++){
  const x=ox+((j*137)%70+1)*24,y=oy+((j*43)%51+2)*24
  if(x< -margin16-36||x>516+margin16||y<0||y>313)continue
  if(i===0){
   rect(x-2,y-35,4,35,'#13223a');rect(x-9,y-24,18,3,col);rect(x-2,y-37,4,4,pink)
   for(let a=0;a<3;a++)ring(x,y-37,3+(a*5+u*11)%15,col+'66',1)
  }else if(i===1){
   rect(x-2,y-26,4,26,'#2d1824');rect(x-6,y-28,12,13,'#ff783e');rect(x-4,y-27,8,10,'#ffdf80')
   glowC(x,y-23,23,col,.28+.08*Math.sin(u*3+j))
  }else if(i===2){
   for(let a=0;a<5;a++){const q=x+a*5-12,h=9+6*Math.sin(j+a+u)
    rect(q,y-h,2,h,'#57a89f');rect(q-3,y-h,8,3,col);rect(q-1,y-h-2,4,2,'#d5fff1')}
  }else{
   rect(x-14,y-9,28,12,'#181631');rect(x-14,y-10,28,2,col)
   for(let a=0;a<4;a++)rect(x-12+a*7,y-6,4,6,'#8a4968')
  }
 }
 const [,a,b]=sites33[zone],x=ox+a*T,y=oy+b*T
 ring(x,y,21+Math.sin(u*2),col,2)
 rect(x-35,y-55,70,14,dark);txt(destinations33[zone],x,y-44,10,col)
}
function place33(z=zone,room=annex33){
 return z===6?venues33[room]:z===7?venues33[1]:names[z]
}
// Readable field signs, reachable from either end of the route.
const trails33=[
 [2,46,39,'Wind farm','A weathervane is wired to a human molar. It chatters whenever Crown broadcasts. Follow its copper lead northwest to the Dish at 13,18.'],
 [3,11,28,'Spoon rack','Three hundred places for three hundred bells. One spoon missing. A line of gold leaf leads east to the Votive at 58,38.'],
 [4,23,48,'Milk teeth','The walls hold thousands of little shoes, paired by size. One set of enormous footprints leads northeast to the Nest at 45,18.'],
 [5,49,28,'Lost luggage','A suitcase has been going round the carousel for thirty years. Someone oils the wheels. Its claim number matches the Manifest west at 16,28.']
]
trails33.forEach(([z,x,y,n],j)=>{
 const id='sxTrace'+j;points[z].push([x,y,11,id]);labels[id]=n
})
function trace33(i){
 const fresh=!((flags.trace33||0)>>i&1)
 if(fresh){
  flags.trace33=(flags.trace33||0)|(1<<i);ward+=60
  checkpoint14(true)
 }
 note33(trails33[i][3].toUpperCase(),trails33[i][4]+(fresh?' +60 Mist.':''),['Follow trail',()=>{
  walk()
  const q=points[zone].find(p=>p[3]==='sxSite'+(i+2))
  navigate(q[0],q[1],q)
 }])
}
