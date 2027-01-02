// Three civilian investigations. Odd stages carry a clue, even stages close the file.
const files51=[
 ['Iona','A bed for the dead','VEX','Pillow','Bed Four is still paying rent. The patient died before Sable was built.'],
 ['Tavi','The counterfeit sun','BIT','Window','Some bastard sold me a sunrise. It has a serial number underneath.'],
 ['Merrin','A god in lost property','MOTHER','Door','I found a brass god in a basket of unclaimed gloves. It was wearing two left ones.']
]
// Chapter order pairs I/III, II/V, IV/VI.
const sites51=[
 [0,41,50,'Laundry chute','Each sheet bears a different name. Four names share one heartbeat. The laundry stamp reads 4 • 8 • 12 • ?','The next sheet','Four more beats between beds.',['14','16','24'],1,'A torn label reads “One occupant, many beds”. A transfer slip bears the seal of Glass Meridian.'],
 [1,39,42,'Scrap prism','Three panes. Gold admits light, blue bends it, black holds it. On the rim someone scratched “Catch the dawn after it turns.”','Which pane comes second?','Light must enter before it can turn.',['Black','Gold','Blue'],2,'A tiny sun hangs inside the black pane. Tavi spots a Cathedral hallmark on the hinge.'],
 [0,39,29,'Rent terminal','Crown pays one ration per bed. Beds 4, 8, 12 and 16 are empty. One heartbeat signs for all four. A relay blinks under the floor.','Who should receive the rations?','The beds are a forwarding address. Follow the heartbeat.',['The relay below','The landlord','Bed 16'],0,'Four feeding tubes descend into one nursery. The signature belongs to the room. It has been keeping the children fed.'],
 [2,41,40,'Glove tree','The little god drops a glove. The tree returns it with the thumb on the other side. Another falls through the same branch.','A left glove passes twice.','Each crossing makes a mirror image.',['Right','Left','No thumb'],1,'A claim ticket grows through the seam. Tomorrow at Pier Nine, ask for the hand that never came back.'],
 [1,41,40,'Solar reliquary','The hinge bears three scratches. The black pane is full. To send dawn back through the instrument you must undo the path it took.','Empty the prism','It entered through gold, bent in blue and was stored in black.',['Gold • Blue • Black','Blue • Black • Gold','Black • Blue • Gold'],2,'Thousands of factory workers look up. The sun fits perfectly in the hole where their lunch break used to be.'],
 [2,42,38,'Left luggage','Two claimants remember losing a left glove. One came through the tree once. One came through twice. The glove in the basket is still left-handed.','Return the glove','A second reflection restores the original hand.',['Two crossings','One crossing','Neither'],0,'Inside the glove a very small hand squeezes back. The god was trying to get its child through customs.']
]
const choices51=[
 [['Open the nursery','Iona puts every bed on the city register. People arrive carrying tiny socks.','+3 kits'],['Hide the address','Iona takes the plaque off the door. Four meals still arrive every morning.','+2 Mist']],
 [['Give dawn back','Tavi installs a sun above the time clock. Nobody clocks in until the last bird has sung.','+240 CR'],['Smuggle it out','The prism rides in the cab. Sometimes Vex has to pull over to let the sky finish.','+160 tiles of cover']],
 [['Take them aboard','Merrin signs for two passengers. The child takes his thumb for the whole crossing.','+3 kits'],['Return the ticket','Merrin feeds the ticket to the tree. Two little gloves wave from the other side.','+2 Mist']]
]
const pairs51=[[0,2],[1,4],[3,5]]
const stage51=(i,f=flags)=>f['case51_'+i]||0
const closed51=(f=flags)=>files51.every((_,i)=>stage51(i,f)>=2)
const found51=(n,f=flags)=>stage51(sites51[n][0],f)>(n<2||n===3?0:1)
function valid51(f){
 if('miles51' in f&&(!Number.isInteger(f.miles51)||f.miles51<0||f.miles51>100000))return false
 for(const k of Object.keys(f))if(k.startsWith('case51_')){
  if(!/^case51_[0-2]$/.test(k)||![1,2,3].includes(f[k]))return false
  if(pairs51[+k.at(-1)][Number(f[k]>1)]>=chapter49(f))return false
 }
 return !('room51'in f)||[1,2].includes(f.room51)&&closed51(f)&&!!f.mother29
}
function signal51(){
 if(tour21)return null
 const n=stops49.findIndex(s=>s[0]===zone)
 if(n<0||n>=chapter49()||found51(n))return null
 const [,x,y]=sites51[n]
 return [x,y,167,'trace51_'+n,n]
}
function traceArt51(n,x,y){
 const z=reduce?0:t,h=Math.round(2*Math.sin(z*3)),col=[aqua,gold,'#ff91f0'][sites51[n][0]]
 glowC(x,y-20,30,col,.52)
 rect(x-14,y-5,28,6,'#060e24');rect(x-11,y-7,22,3,col)
 for(let k=-1;k<=1;k++)rect(x+8*k,y-18+h,1,11-h,'#93faff99')
 y+=h-23
 if(n===1||n===4){
  for(let j=0;j<15;j++){const r=Math.floor(j*.67);rect(x-r,y+j-9,2*r+1,1,j%4?col:'white')}
  rect(x-13,y+9,26,2,'#ff6d88')
 }else if(n===3||n===5){
  rect(x-7,y-2,14,12,col);rect(x-11,y-3,5,8,col)
  for(let j=0;j<4;j++)rect(x-7+j*4,y-9-j%2*3,2,11,col)
  rect(x-6,y+7,12,2,dark)
 }else{
  rect(x-12,y-9,24,18,col);rect(x-10,y-7,20,14,dark)
  for(let j=-8;j<=8;j++)rect(x+j,y+[0,0,-4,4,0][(j+10)%5],1,2,col)
 }
}
let file51=-1
function desk51(i=0){
 file51=i
 if(bridge31.open)paint31(8);else bridgeOpen31(8)
}
function casebook51(rail,title,card,launch,redraw){
 const i=file51,ch=chapter49(),ship=aboard291()
 button31(rail,'‹ World',()=>{file51=-1;redraw()})
 files51.forEach(([name],j)=>button31(rail,(stage51(j)>=2?'◆ ':'◇ ')+name,()=>desk51(j),i===j))
 if(closed51())button31(rail,'Cab 07',()=>desk51(3),i===3)
 if(i===3){
  title('The room behind the meter','Three passengers left something in your cab.')
  if(flags.room51){
   card('MOTHER',roomEnds51[flags.room51-1][1],roomEnds51[flags.room51-1][2])
   return
  }
  card('A child’s drawing','First let me in. Then let me see the stars. Last, let me sleep.','CAB 07')
  if(!flags.mother29)card('Dormant','Awaken MOTHER aboard the Peregrine in Chapter VII.')
  else launch('Open the meter',()=>solveRoom51(ship,[]))
  return
 }
 const [name,label,,,lead]=files51[i],v=stage51(i),[a,b]=pairs51[i]
 title(label,name+'   /   '+(v>=2?'Closed':'Evidence '+v+' / 2'))
 card(name,lead,'FIRST REPORT')
 if(v)card(sites51[a][3],sites51[a][9],regions50[a])
 if(v>=2){
  const [choice,story,reward]=choices51[i][v-2]
  card(sites51[b][3],sites51[b][9],regions50[b])
  card(choice,story,reward+'   /   '+files51[i][3].toUpperCase())
  if(closed51())button31(rail,'Inspect the meter',()=>desk51(3))
  return
 }
 const n=pairs51[i][v],s=sites51[n]
 if(n>=ch)return card('Next lead','Listen for '+name+' in Chapter '+['I','II','III','IV','V','VI'][n]+'.','WAITING')
 card(s[3],stops49[n][6]+'   /   '+s[1]+', '+s[2],regions50[n])
 if(!ship&&stops49[n][0]===zone)launch('Walk to evidence',()=>{
  const p=signal51()
  if(!p)return walk()
  navigate(p[0],p[1],p)
  if(!focusTarget)flash14('Approach from the landing point')
 })
 if(n+1<ch)launch('Recover recording',()=>probe51(n,ship))
}
function panel51(ship,name,text,...actions){
 if(ship)return room29('story',1,name,text,...actions)
 mode='fare49';ui(name,text,...actions)
}
function return51(ship,i,save=false){
 if(ship)map29();else walk()
 if(save&&!preview30()&&last14!==stamp14())checkpoint14(true)
 desk51(i)
}
function probe51(n,ship=false,hint=false){
 const [i,,,name,clue,q,help,answers,right,report]=sites51[n],v=stage51(i),f=flags
 const back=()=>return51(ship,i)
 if(n>=chapter49()||v>=2||pairs51[i][v]!==n)return back()
 const valid=()=>flags===f&&stage51(i)===v&&chapter49()>n
 function finish(j){
  if(!valid())return
  flags['case51_'+i]=v?2+j:1
  if(v){
   if(i===1){if(j)ward+=160;else credits+=240}
   else if(j)smoke+=2
   else kit+=3
  }
  effect(3);return51(ship,i,true)
 }
 function answer(j){
  if(!valid())return
  if(j!==right)return panel51(ship,name,'The signal breaks up. '+help,['Retry',()=>probe51(n,ship,true)],['Leave',back])
  if(!v)return panel51(ship,files51[i][0],report,['Keep evidence',()=>finish(0)],['Leave',back])
  const options=choices51[i].map(([choice,line,reward],k)=>[choice,()=>panel51(ship,choice,line+' '+reward+'. This closes the case.',['Confirm',()=>finish(k)],['Back',()=>answer(j)])])
  panel51(ship,files51[i][0],report,...options,['Leave',back])
 }
 panel51(ship,name,clue+' '+q+(hint?' '+help:''),...answers.map((s,j)=>[s,()=>answer(j)]),['Leave',back])
}
const roomEnds51=[
 ['Keep the room','I have moved your seat back three inches. You have grown since the last time I drove you home.','+10 starting resonance'],
 ['Leave it open','Every time somebody misses the last train, a little yellow cab pulls up. The meter is always broken.','+1 CALL HOME shield']
]
function solveRoom51(ship,seq){
 const back=()=>return51(ship,3)
 if(flags.room51||!closed51()||!flags.mother29)return back()
 if(seq.length===3){
  if(seq.join('')!=='210')return panel51(ship,'VEX','The meter clicks backwards. Someone on the other side knocks three times.',['Retry',()=>solveRoom51(ship,[])],['Leave',back])
  const lines=[
   'VEX|That’s my old car seat. The buckle still has my tooth marks.',
   'MOTHER|'+(stage51(0)===2?'I learnt to feed a child from a building in Glass Meridian.':'I learnt from Iona that a safe place may need to be invisible.'),
   'VEX|'+(stage51(1)===2?'The sun’s coming up on the factory floor. I can hear them singing.':'That’s Tavi’s sunrise in the window.'),
   'MOTHER|'+(stage51(2)===2?'The little one has been saving this seat for you.':'Two small hands pressed the shape of this room into a tree.'),
   'VEX|Mum used to drive round the block until I fell asleep.',
   'MOTHER|I know. I was the block.'
  ]
  const choose=()=>panel51(ship,'CAB 07','Who is the room for?',...roomEnds51.map(([name,line,reward],j)=>[name,()=>panel51(ship,name,reward+'. Choose once.',['Confirm',()=>{
   if(flags.room51||!closed51()||!flags.mother29)return
   flags.room51=j+1
   return51(ship,3,true)
  }],['Back',choose])]),['Leave',back])
  if(ship)return story29(lines.map(l=>[1,...l.split('|')]),choose)
  return talk(lines,choose)
 }
 panel51(ship,'CAB 07   /   '+seq.length+' of 3','First let me in. Then let me see the stars. Last, let me sleep.',
 ...files51.map((f,i)=>[f[3],seq.includes(i)?null:()=>solveRoom51(ship,[...seq,i])]),['Leave',back])
}
function first51(){
 if(closed51())return 3
 const ready=pairs51.findIndex((row,i)=>row[stage51(i)]<chapter49())
 return ready<0?files51.findIndex((_,i)=>stage51(i)<2):ready
}
function contact51(p){
 path=[];focusTarget=null
 if(p[2]===167)return probe51(p[4])
 return p[5]?migrantTalk50(p[5]):visitorTalk49(p[4])
}
function gearPrice51(tier){
 return Math.floor([leg54()>=2?40:65,leg54()>=4?145:195,425][tier]*(fare49(0)===1 ? .9 : 1))
}
function travel51(d){
 if(preview30()||!d)return
 steps14+=d
 if(steps14<90||focusTarget?.[5])return
 steps14-=90
 tick50();checkpoint14(true)
}
