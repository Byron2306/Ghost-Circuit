// VII • Keep free play outside the save banks. Campaign anchors live in flags.
const panels29=new Image()
stage30(panels29,'{{assets/ark29.webp}}')
let sim29=false,page29='',art29=0,age29=0,cell29=0,seq29=[],mask29=0,breath29=0
let res29=0,used29=false,guard29=0,split29=false,cut29=null,answered29=false
const void29=()=>mission==='void29'
const ready29=()=>!!flags.mother29&&(!sim29||void29()||mission==='kinJaw')&&!lab24&&!drill20&&demoC<0&&demoD<0
const blocked57=()=>void29()&&!answered29
const canCall57=()=>ready29()&&!used29&&res29>=100&&!blocked57()
function store29(){if(!sim29)checkpoint14(true)}
function room29(page,img,head,text,...buttons){
 silence();keys={};mode='ark29';age29=t;page29=page;art29=img
 ui(head,text,...buttons)
 const cue=cueIndex18.get(key18(head,text))
 if(cue?.[0]===crossingBank57||lines291[text]){
  const play=()=>cue?.[0]===crossingBank57?clip7(...cue):narrate291(text)
  play()
  let b=document.createElement('button');b.textContent='↻ Replay'
  b.onclick=play;$('nav').append(b)
  layoutButtons16([...buttons,['Replay']])
 }
}
function story29(rows,after,i=0){
 if(i>=rows.length)return after()
 let [pic,who,line]=rows[i]
 record32(who,line,'PEREGRINE  /  VII',!!lines291[line]||cueIndex18.get(key18(who,line))?.[0]===crossingBank57)
 room29('story',pic,who,line,['Next ›',()=>story29(rows,after,i+1)],['Skip scene',after])
}
function rehearsal29(bossOnly=false){
 reset();sim29=true;silence();party=makeParty14();xp=1760;boost=23;kit=12;credits=2400;equip=party.map(()=>[2,2])
 Object.assign(flags,{end15:'both',enter15:true,end13:'open',chapter2:true,orra:true,senn:true,kesh:true,atlas:true,briggs:true,nyr:true,order:[0,1,3,7,2,4,5,6]})
 if(bossOnly===true){Object.assign(flags,{signal29:true,echo29:7,mother29:1});zone=35;return fight29()}
 enter29()
}
function exit29(){
 silence();mission='';wild=anim=active=null;pending=[];cut29=null
 if(sim29){reset();title()}else{mode='walk';walk()}
}
function enter29(){
 if(crossingNeeded56(6,enter29))return
 if(!flags.end15)return
 answered29=false
 aboard22=false;keys={};path=[];focusTarget=null;cell29=0
 embark291();if(flags.signal29)return map29()
 story29([
 [0,'VII   /   THE THINGS BETWEEN GALAXIES','Three minutes after the last train, every screen aboard the Peregrine displays the same departure time. Eleven billion years ago.'],
 [2,'INCOMING   /   CONTINUITY VESSEL 0007','Your position has been confirmed. Resume evacuation. They have crossed the void.'],
 [0,'BIT','Vex? I just did a head count. The ship says we have one more passenger than we have people.'],
 [3,'SENNA','I hear somebody counting us in her sleep. She starts over every time I move.'],
 [0,'VEX','Show me the manifest.'],
 [3,'PASSENGER 09   /   PEREGRINE','I am afraid.']
 ],()=>{flags.signal29=true;store29();map29()})
}
const places29=['The mess','Nursery','Last orchard','Pressure lock','Voiceprint','The far side','Outer skin']
const trails29=[[1,2,3],[0,4],[0,4,6],[0,6],[1,2,5],[4,6],[2,3,5]]
const coords29=[[88,121],[172,60],[192,122],[172,188],[305,65],[402,120],[304,186]]
const bit29=i=>!!((flags.echo29||0)&(1<<i))
const solved29=()=>flags.echo29===7
function map29(n=cell29){
 if(!helm291||nearest291(helm291.x,helm291.y)!==n)embark291(n)
 cell29=n
 let task=[flags.home29?'Open Kin to trace the Arks, or revisit the far side.':flags.mother29?'Open Kin to follow the Arks. The Interval waits on the far side.':solved29()?'The mess has grown another door. Open it.':'Trace the three gold memories in any order.',
 'The cradle stops turning when a light goes out.','A living sample. Something is tapping on the glass.','A maintenance ticket filed before this hull existed.',
 'Mum’s recording has a second voice underneath it.','The stars behind you are going out, one by one.','There is a bicycle bell welded to the outer hull.'][n]
 let op=[solved29()&&!flags.mother29?awaken29:null,bit29(0)?null:()=>lights29(5),bit29(1)?null:()=>river29(0,0),flags.hull29?null:repair29,bit29(2)?null:()=>song29([]),flags.mother29?fight29:null,bell29][n]
 ops291=op
 let label=['Open','Cradle','Listen','Repair','Playback',flags.home29?'Rematch':'Confront','Ring bell'][n]
 room29('deck',3,'VII  /  '+places29[n].toUpperCase()+'  •  '+[0,1,2].filter(bit29).length+'/3'+(sim29?'  •  REHEARSAL':''),task,
 [op?label:'Inspect',inspect291],['Deck map',chart291],['Switch',switch291],[sim29?'Title':'Disembark',exit29],...(flags.mother29?[['Kin',menu48]]:sim29?[['Awake preview',()=>{flags.echo29=7;awaken29()}]]:[]),[waiting49()?'World ◆':'World',()=>openWorld49()],['Workshop',()=>bridgeOpen31(1)],['Manifest',()=>bridgeOpen31(9)],...(flags.home29&&!sim29?[['Cab Seven',()=>station68()]]:[]))
}
function gain29(i,rows){
 flags.echo29=(flags.echo29||0)|(1<<i);store29()
 story29(rows,()=>map29())
}
function lights29(mask){
 mask29=mask
 if(mask===15)return gain29(0,[[3,'BIT','These aren’t hospital beds. They’re incubators. This one has an entire atmosphere.'],[3,'PEREGRINE','They woke in shifts. I had four suns and seven hundred thousand mornings to arrange.']])
 room29('lights',3,'01  /  CRADLE OF SUNS','Light all four suns. A switch flips its own sun and both immediate neighbours. The ends do not wrap.',
 ...[3,7,14,12].map((m,j)=>['Sun '+(j+1),()=>lights29(mask^m)]),['Reset',()=>lights29(5)],['Leave',()=>map29()])
}
function river29(i,bits){
 // Transfer the keeper and at most one specimen across the membrane.
 mask29=bits
 if(bits===15)return gain29(1,[[3,'GENETIC ARCHIVE   /   SPECIMEN 014',flags.nyr?'NYR: Glub. I demand that you sort this catalogue by importance.':'A drop of sea water. Someone drew a tiny crown on the label.'],[3,'SENNA','She thought the archive died. Look at the branches. Every species out there is her family.']])
 function ferry(j){
  let next=bits^8^j,alone=next&8?~next:next
  if((alone&3)===3||(alone&6)===6)return river29(1,bits)
  river29(0,next)
 }
 room29('river',3,'02  /  THE LIVING FERRY',i?'Unsafe crossing. The grazer eats the seed. The fang eats the grazer. Try another passenger.':'Move everyone right. The keeper carries one or none. Never leave Seed with Grazer, or Grazer with Fang, unsupervised.',
 ...[1,2,4,0].map((j,k)=>[['Seed','Grazer','Fang','Alone'][k],!j||!!(bits&j)===!!(bits&8)?()=>ferry(j):null]),['Reset',()=>river29(0,0)],['Leave',()=>map29()])
}
function song29(seq,miss=false){
 seq29=seq
 const notes=[0,2,3,2,1],hz=[294,349,440,466],labels=['Rain','Glass','Wire','Star']
 function play(i,d=0){if(fx&&context())swoop(hz[i],hz[i],.35,.07,d,'sine')}
 if(seq.length===5)return gain29(2,[[3,'RECOVERED VOICE   /   VEX’S MOTHER','If something happens to me, will you look after her?'],[0,'PEREGRINE','I have forgotten how.'],[3,'VEX’S MOTHER','So had I. Then one night she cried and I got up. Start there.']])
 room29('notes',0,'03  /  THE FIRST LULLABY',miss?'The tape folds back. Start with Rain.':'Play the five notes on the tape. Read left to right, low to high. The recorder also works without sound.',
 ...labels.map((label,i)=>[label,()=>{play(i);i===notes[seq.length]?song29([...seq,i]):song29([],true)}]),['Hear tape',()=>notes.forEach((v,i)=>play(v,i*.45))],['Leave',()=>map29()])
}
function repair29(){
 let fix=()=>{flags.hull29=true;store29();map29()}
 room29('story',0,'SERVICE REQUEST  /  LEFT ACTUATOR','A worn brass joint flexes inside the wall. Replace it for an extra shield charge, or let the ship grow it back for starting resonance.',
 ['Fit brass',()=>{flags.brass29=true;fix()}],['Let it heal',fix],['Back',()=>map29()])
}
function bell29(){
 story29([[0,'SERVICE LOG   /   UNBILLED','Two wheels. One patch. Adhesive eyes, assorted. One bell, audible from the bridge.'],[3,'BIT','He thinks that button calls the admiralty.'],[3,'PEREGRINE','It does. I always answer.']],()=>{flags.bell29=true;store29();map29()})
}
function awaken29(){
 story29([[3,'SENNA','How long have you been alone?'],[3,'PEREGRINE','I don’t remember.'],[3,'SENNA','What do you remember?'],[3,'PEREGRINE','All of you.'],[1,'ARK VII   /   M.O.T.H.E.R.','Mnemonic Organic Transgalactic Habitat for Evolutionary Renewal. Primary function restored. Nurture.'],[1,'VEX','That tune. Mum used to sing it when I was scared.'],[1,'MOTHER','She taught it to me. She said you hated the last verse. It meant she was leaving the room.']],
 ()=>room29('story',1,'MOTHER  /  A REQUEST','I can shield you, or I can help you hear one another. Which would you like?',
 ...['Shelter','Listen'].map((s,i)=>[s,()=>{flags.mother29=i+1;store29();map29()}])))
}

function fight29(trial=false){
 const encore=trial===true&&!!flags.home29&&!sim29
 answered29=false
 mission='void29';pending=[];hunt24=null;postal=false
 wild={id:129,n:'THE INTERVAL',s:59,hp:1820,d:42,skill:'UNNAME',trait:'drain'}
 battle(5)
 enemy.max=enemy.hp=390*team.length+250
 if(encore){
  enemy.encore68=true;enemy.n='THE INTERVAL  /  ECHO'
  enemy.max=enemy.hp=Math.round(enemy.max*1.5);enemy.s+=9
 }
 enemy.force14=team.length<4 ? .9 : 1;enemy.g=15
 if(encore)return ui('LAST SERVICE   /   ECHO','Repeated commands restore the Echo. Alternate techniques. Mark before UNNAME.')
 ui('THE INTERVAL   /   I','It eats names. Mark it before UNNAME to reflect the drain. Keep changing who acts to build resonance.')
}
function start29(){
 used29=split29=answered29=false;guard29=0;cut29=null
 res29=(flags.room51===1?10:0)+(fare49(5)===2?10:0)+(fare49(6)===2?15:0)+(boon48(0)?10:0)+(flags.hull29&&!flags.brass29?15:0)+(flags.mother29===2?15:0)
}
function feed29(a){
 if(!ready29()||used29||a.home29)return
 const own=team.includes(a.p)
 const saved=team.some(p=>!before20.get(p)&&p.hp>0)
 const healed=team.some(p=>p.hp>before20.get(p))
 let add=saved?45:a.link||a.fare?38:a.sig?23:healed&&own?24:own&&a.name==='BREACH'?17:own?9:4
 if(own&&a.p.n!==events20.at(-1)?.actor)add+=5
 res29=Math.min(100,res29+add)
 // The midpoint must survive even a party-wide limit break.
 if(void29()){
  const f=foes[0],floor=split29?1:Math.ceil(f.max*.5)
  if(f.encore68&&own&&!split29){
   if(f.last68===a.name){
    f.hp=Math.min(f.max,f.hp+Math.ceil(f.max*.065))
    advance24(f,25);a.tactics52='ECHO • repeated command healed the Interval'
   }
   f.last68=a.name
  }
  if(f.hp<floor)f.hp=floor
 }
}
function unname29(p,q,big,d){
 if(!big)return act(q,d,'COLD SUN')
 if(p.mark){p.mark=false;res29=Math.min(100,res29+18);p.g=0;return act(q,0,'NAME RETURNED')}
 if(!guard29)q.mp=0
 return act(q,Math.round(d*1.32),'UNNAME')
}
function erase29(){
 split29=true;active=anim=null
 for(const p of team)p.hp=Math.min(1,p.hp)
 const lost=[
 ['ITEMS','I know what hurts. I cannot find the medicine.'],
 ['TECHNIQUES','Vex? I am having difficulty remembering your face.'],
 ['ATTACK','Were we going somewhere?'],
 ['RESONANCE','VEX  /  Home. You were taking us home.']]
 function lose(i){
  if(i===4)return remember29(0)
  room29('erase',2,'CHANNEL LOST   /   '+lost[i][0],lost[i][1],['Hold on',()=>lose(i+1)])
  breath29=i
 }
 lose(0)
}
function remember29(i){
 const crew=members(),p=crew[i]
 if(!p){
  answered29=true
  return story29([[3,'PEREGRINE','Oh. There you are.'],[1,'MOTHER','You have called for me so many times. This time, I came on my own.'],[1,'VEX','You never left the room.']],
  ()=>{
   for(let u of team){u.hp=maxLife(u.i);u.g=85;u.mp=3;u.poison=0}
   res29=100;guard29=2;mode='battle';active=team[0];active.g=100;commands(active);$('p').textContent='The Interval cannot be killed by weapons. Ask Mother. Choose CALL HOME.'
  })
 }
 const line=[
 flags.arc22_0===3?'The last passenger. Two credits. Mum kept that fare open for nine years.':'Cab Seven. Six thousand, two hundred and four passengers. Bring my daughter.',
 flags.tea15?'The tea ticket. You kept the kettle warm.':'The cab that asked me to fasten my organs.',
 flags.end13==='chair'?'The woman who stayed in the chair.':'A priest who taught a machine to say no.',
 flags.end15==='both'?'Two tickets. Enough time to finish the tea.':flags.end15==='stay'?'The relief operator who stayed behind.':'Two men who chose to share the rain.',
 flags.ending12==='door'?'The orchard became a door.':'A garden that remembered the dead.',
 flags.bond22_4?'The chess match. Bit swore the bishop had always moved like that.':'A siege engine that chose to guard the garden.',
 flags.brass29?'The worn joint. You kept the old pin in your pocket.':'A man who asked what the repairs would cost before he asked if he would live.',
 flags.bell29?'The admiralty. One bell. One answer.':'A whole ocean asking us to take the castle out of his bowl.'
 ][p.i]
 breath29=i
 room29('remember',3,'REMEMBER   /   '+p.n,memory49(p.i)?line+' '+memory49(p.i):line,[i+1===crew.length?'Sing back':'Remember',()=>remember29(i+1)])
 beep(294*2**([0,7,8,7,3,2,3,0][i]/12),.45)
}
function ask29(){
 if(mode!=='battle'||!active||anim||used29||res29<100||!ready29())return
 if(blocked57())return ui('NO CARRIER','The Interval still has her voice. Break its first half.',['Back',()=>commands(active)])
 let p=active
 room29('request',0,'CALL HOME  /  ONCE PER BATTLE','Ask the Peregrine to intervene. All enemies take piercing damage. Everyone returns with full health and energy.',
 ['Call home',()=>invoke29(p,false)],...(flags.seen29?[['Short cut',()=>invoke29(p,true)]]:[]),['Cancel',()=>{mode='battle';commands(p)}])
}
function invoke29(p,short){
 if(used29||mode!=='ark29'||page29!=='request')return
 used29=true;res29=0;active=null;p.g=0
 const crew=members(),at=[0]
 for(let u of crew){
  let [a,b]=lines291[calls291[u.i]]
  at.push(at.at(-1)+b-a+.17)
 }
 cut29={p,start:t,len:short||reduce?3:at.at(-1)+12,at,spoken:-1}
 mode='call29';silence()
 if(music&&current===remember28)songs[remember28].currentTime=40
 ui('CONTINUITY PROTOCOL  /  ARK VII','A BILLION YEARS OF GRIEF',...(flags.seen29?[['Skip',resolve29]]:[]))
 if(fx&&context()){
  swoop(55,110,cut29.len*.65,.075,0,'sine')
  for(let j=0;j<6;j++)swoop(220*2**([0,7,12,15,19,24][j]/12),440,.75,.038,cut29.len*(.35+j*.055),'sine')
 }
}
function resolve29(){
 if(!cut29||mode!=='call29')return
 let {p}=cut29;cut29=null;silence()
 flags.seen29=true
 let hits=alive().map(f=>{
  const damage=void29()?999999:hunt24?Math.ceil(f.max*.23):Math.max(460,Math.ceil(f.max*.55))
  f.hp=Math.max(0,f.hp-damage);f.guard=false
  return [f,damage]
 })
 for(let u of team){
  u.hp=maxLife(u.i);u.mp=3;u.poison=0;chargeB[u.i]=3
 }
 guard29=3+(flags.room51===2?1:0)+(fare49(6)===1?1:0)+(boon48(1)?1:0)+(flags.brass29?1:0)+(flags.mother29===1?1:0)
 mode='battle';anim={home29:true,logged20:true,wind:true,sounded:true,p,q:enemy,hits,d:hits[0][1],name:'CALL HOME',time:t,len:1.1}
 record20(anim)
 ui('MOTHER   /   '+(void29()?'999,999':hits.map(h=>h[1]).join(' • ')),'All crew restored. Incoming damage blocked for '+guard29+' hits.')
}
function finish29(win){
 active=anim=wild=null;mission='';pending=[]
 if(enemy?.encore68){
  kit=savedKit
  if(win&&!flags.trial68){flags.trial68=1;store29()}
  return room29('end',1,win?'LAST SERVICE   /   CLEAR':'LAST SERVICE   /   RETRY',win?'The last train makes it across. A gold light now burns in the cab window.':'Avoid repeating the last crew command. Mark before UNNAME. Your kits have been returned.', ['Cab Seven',()=>station68()],['Retry',()=>fight29(true)],['Deck',()=>map29(0)])
 }
 if(!win){
  kit=savedKit
  return room29('story',2,'SIGNAL LOST','You can still hear her counting. Mark before UNNAME. Patch, revive and alternate attacks to charge CALL HOME.',['Retry',fight29],['Deck',()=>map29(0)])
 }
 answered29=true
 story29([[2,'THE INTERVAL','You carry a dead galaxy. Why will you not put it down?'],[0,'MOTHER','I thought I had lost you.'],[3,'SENNA','Listen.'],[1,'THE FIRST LULLABY','In Glass Meridian a stranger hums into a disconnected phone. In the Orchard, a billion wings pick up the next note.'],[1,'MOTHER','There are so many…'],[3,'VEX','Yeah, Mum. We grew up.']],
 ()=>room29('story',1,'CONTINUITY   /   THE LAST INSTRUCTION','There are other Arks out there. Broadcasting will reveal us. Listening will leave them to choose.',
 ...(flags.home29?[[ 'Recall decision',()=>end29(flags.home29)]]:['Send our song','Keep watch'].map((n,i)=>[n,()=>end29(i+1)]))))
}
function end29(choice){
 if(flags.home29)choice=flags.home29
 if(!flags.home29){flags.home29=choice;credits+=1000;xp+=300;store29()}
 story29([[0,choice===1?'OUTGOING  /  ALL VESSELS':'PASSIVE ARRAY   /   NIGHT WATCH',choice===1?'One by one, distant lights turn towards the little freighter.':'At dawn a single voice asks permission to come in.'],[3,'MOTHER',flags.nyr?'Specimen fourteen, your wheels need oil.':'Tea is ready. I counted twice.'],...coda56(),...(fare49(6)?[[1,'MOTHER',fareEnd49()]]:[]),...(flags.room51?[[1,'MOTHER',roomEnds51[flags.room51-1][1]]]:[])],
 ()=>sim29?room29('end',0,'VII COMPLETE   /   THE LONG WAY HOME','Rehearsal complete. Continue a campaign after Pier Nine to keep CALL HOME.',['Title',exit29],['Deck',()=>map29(0)]):station68(true))
}

function sky29(i,alpha=1){
 c.save();c.globalAlpha=alpha
 const w=panels29.naturalWidth/2,h=panels29.naturalHeight/2
 if(w)c.drawImage(panels29,i%2*w+3,(i>>1)*h+4,w-6,h-10,-margin16,0,cv.width,270)
 c.restore()
}
function stars29(speed=1){
 const z=reduce?0:t*speed
 for(let j=0;j<84;j++){
  let a=j*2.4,r=(j*41+z*18)%340,x=240+r*Math.cos(a),y=135+r*Math.sin(a)*.64
  rect(x,y,j%6?1:2,1,j%2?'#ffe59a':'#81fff6')
 }
}
function counsel29(){
 if(enemy?.encore68&&!split29&&enemy.last68)return 'Avoid '+enemy.last68
 const wounded=team.find(u=>!u.hp)
 if(wounded)return wounded.n+' is down. '+(kit?'Use a kit.':'I still hear them.')
 if(void29()&&canCall57())return 'Vex, call home.'
 if(void29()&&enemy.count%2&&!enemy.mark)return 'Mark it before UNNAME.'
 if(guard29)return 'I have you. '+guard29+' hits.'
 if(used29)return 'I need a moment.'
 if(res29===100)return void29()?'Break the signal.':'Ask me. I can help.'
 return active?.i===1?'Healing builds resonance.':'I hear you together.'
}
function rail29(){
 if(mode==='battle'&&ready29()){
  const v=used29?'ARK • '+(guard29?'SHIELD ×'+guard29:'RESTING'):res29===100?(blocked57()?'◆ SIGNAL LOCKED':'◆ CALL HOME'):'RESONANCE '+res29+'%'
  rect(4-margin16,49,134,17,'#050722ed')
  if(!anim&&active){
   rect(4-margin16,67,158,13,'#050722e6');txt(counsel29(),8-margin16,77,9,aqua,'left')
  }
  rect(4-margin16,64,134*res29/100,2,gold);txt(v,71-margin16,60,10,used29?aqua:gold)
 }
 if(!flags.mother29||!['walk','crew','vault','deck22','formation'].includes(mode))return
 let msg=mode==='crew'?tab==='Items'?'I kept these for you.':tab==='Bestiary'?'I remember their names.':'I count you twice.':mode==='vault'?'I will keep this moment.':mode==='deck22'?'Welcome home.':mode==='formation'?'I have the others.':near?'I see it too.':flags.bell29?'Admiralty standing by.':'Still with you.'
 if(mode==='crew'&&tab==='Crew'){
  const p=members()[sel]
  if(p)msg=['She taught me your song.','You may keep the bishop.','I hear your prayers.','Sleep. I will take watch.','Your garden is growing.','My doors are yours.','Left actuator. Again.','Admiral. Your bell works.'][p.i]
 }
 let y=mode==='walk'?32:258
 rect(3-margin16,y-10,189,15,'#060819ee')
 for(let i=0;i<24;i++){
  let h=reduce?1:1+4*Math.exp(-(((i-t*16%32+4)/3)**2))*Math.sin(i*1.3)
  rect(7+i-margin16,y-h,1,2*h,gold)
 }
 txt('M • '+msg,36-margin16,y,9,gold,'left')
}
function draw29(){
 if(page29==='fare68'&&mode==='ark29')return draw68()
 if(on48())return draw48()
 if(mode==='call29')return cinema29()
 if(page29==='deck')return drawShip291()
 const z=reduce?0:t
 sky29(art29)
 if(page29==='story'&&art29===1){
  const count=members().length
  for(let j=0;j<count;j++){
   const a=j*Math.PI*2/count+z*.18
   glowC(240+115*Math.cos(a),123+72*Math.sin(a),7,gold,.9)
  }
  rect(147,201,186,17,'#090720de')
  txt('ARK VII    /    DEPENDANTS  0'+count,240,213,10,gold)
 }
 if(art29!==3)stars29(.32)
 if(page29==='story'){arkMemory39();arkShot32()}
 if(page29==='map'){
  rect(0,0,480,270,'#020824b5')
  trails29.forEach((row,i)=>row.forEach(j=>{
   if(j<i)return
   const [x,y]=coords29[i],[u,v]=coords29[j]
   beam(x,y,u,v,2,'#54708b')
   const h=(z*.42+i*.3)%1
   rect(x+(u-x)*h,y+(v-y)*h,3,3,gold)
  }))
  coords29.forEach(([x,y],i)=>{
   let b=[1,2,4].indexOf(i),col=i===cell29?'#ffffff':b>=0&&!bit29(b)?gold:i===5?pink:aqua
   glowC(x,y,23,col,.4);ring(x,y,i===cell29?13+Math.sin(z*3):7,col,2)
   rect(x-2,y-2,5,5,col);txt(places29[i],x,y+25,10,col)
  })
  txt('P E R E G R I N E   /   D E E P   S T R U C T U R E',240,21,10,gold)
  txt(flags.mother29?'ARK VII    ◆    MOTHER ONLINE':'HULL TEMPERATURE    36.8°C',240,252,10,aqua)
 }else if(page29==='lights'||page29==='river'||page29==='notes'){
  rect(23,25,434,215,'#03081ae6')
  if(page29==='lights'){
   for(let i=0;i<4;i++){
    let x=102+i*92,on=mask29>>i&1
    if(on)glowC(x,125,46,gold,.88)
    ring(x,125,23+Math.sin(z*3+i)*2,on?gold:'#62758d',2)
    txt(on?'ON':'OFF',x,129,12,on?'white':'#8199bd')
    txt('0'+(i+1),x,185,12,aqua)
   }
  }else if(page29==='river'){
   txt('SOURCE',123,56,12,gold);txt('SANCTUARY',357,56,12,aqua)
   for(let i=0;i<4;i++){
    let x=mask29>>i&1?357:123,y=83+i*39
    ring(x-53,y,7,i===3?gold:aqua,2);txt(['SEED','GRAZER','FANG','KEEPER'][i],x,y+4,12)
   }
   for(let i=0;i<80;i++)rect(240+6*Math.sin(z*3+i/7),37+i*2.4,2,2,aqua)
  }else{
   for(let j=0;j<4;j++){
    let y=191-j*43
    txt(['RAIN','GLASS','WIRE','STAR'][j],80,y+3,10,aqua)
    rect(116,y,315,1,'#446183')
   }
   ;[0,2,3,2,1].forEach((n,i)=>{let x=144+i*64,y=191-n*43
    ring(x,y,10,i<seq29.length?aqua:gold,2);txt(i+1,x,y+4,10)
    if(seq29.length===i)glowC(x,y,22,gold,.6)
   })
  }
 }else if(page29==='erase'){
  rect(0,0,480,270,'#05041488')
  for(let j=0;j<4;j++){
   let y=62+j*45
   rect(112,y,256,31,'#090718ef')
   txt(j<=breath29?'—   MISSING   —':['ITEMS','TECHNIQUES','ATTACK','RESONANCE'][j],240,y+20,13,j<=breath29?pink:aqua)
  }
  if(!reduce)for(let j=0;j<25;j++)rect((j*183+z*55)%480,j*11,47,1,'#ff456578')
 }else if(page29==='remember'){
  rect(0,0,480,270,'#0706248a')
  const crew=members()
  crew.forEach((p,i)=>{
   let x=240+(i-(crew.length-1)/2)*56
   if(i<=breath29){glowC(x,166,42,gold,.45);body16({...p,x},x,194,52);txt(p.n,x,211,9,gold)}
   else ring(x,167,12,'#7c7091',1)
  })
  txt('A SEAT AT THE TABLE',240,49,15,gold)
 }else{
  rect(0,224,480,46,'#050618bc')
  txt($('b').textContent,240,244,12,gold)
  txt('VII   /   THE THINGS BETWEEN GALAXIES',240,260,9,aqua)
 }
}
function abyss29(x,y,w){
 let z=reduce?0:t,charge=!reduce&&anim&&anim.p===enemy?Math.sin(Math.PI*clamp((t-anim.time)/anim.len,0,1)):0
 for(let j=0;j<9;j++){
  let a=z*.6+j*Math.PI*2/9,d=w*(.51+.04*Math.sin(z*2+j)-charge*.19)
  let dx=Math.cos(a)*d,dy=Math.sin(a)*d
  rect(x+dx-1,y-w*.5+dy-1,3,3,j%3?pink:gold)
 }
 c.save();c.beginPath();c.arc(x,y-w*.5,w*(.47-charge*.1),0,7);c.clip()
 c.drawImage(panels29,154,507,424,424,x-w/2,y-w,w,w)
 c.restore()
 for(let i=0;i<3;i++)ring(x,y-w*.5,w*(.46+i*.036)+2*Math.sin((reduce?0:t)*4+i),i===1?pink:'#800b51',1)
}
function cinema29(){
 const elapsed=t-cut29.start,at=cut29.at,brief=cut29.len===3,z=reduce?0:t
 const r=brief?clamp(elapsed/3,0,1):elapsed<at.at(-1)?.3*elapsed/at.at(-1):clamp(.3+.7*(elapsed-at.at(-1))/12,0,1)
 let index=brief?Math.floor(r/.3*members().length):at.filter(v=>v<=elapsed).length-1
 if(!brief&&index!==cut29.spoken){
  cut29.spoken=index
  narrate291(index<members().length?calls291[members()[index].i]:'Close your eyes, children.')
 }
 const crew=members()
 if(r<.3){
  sky29(0);stars29();song63(crew,index,r)
  const p=crew[Math.min(crew.length-1,index)]
  rect(0,182,480,88,'#06051cd9');body16({...p,x:62},62,262,72)
  txt(p.n,123,212,13,gold,'left')
  txt(calls291[p.i],123,239,13,'white','left')
 }else if(r<.73){
  sky29(1);choir63(r);stars29(3)
  if(!reduce)for(let side of [-1,1])for(let j=0;j<19;j++){
   const a=(j-9)*.082,d=clamp((r-.3-j*.004)*5,0,1),x=240+side*Math.cos(a)*223*d,y=120+Math.sin(a)*139*d
   beam(240,126,x,y,1,'#fff4b848');glowC(x,y,4,gold,.78)
  }
  for(let j=0;j<6;j++)ring(240,126,(j*32+z*48)%196,'#ffd7826c',1,.62)
  chorus48(r,z)
  glowC(240,126,25+80*(r-.3),gold,.68)
  rect(38,226,404,28,'#050821da')
  txt(r<.55?'Close your eyes, children.':'T H E   C H O I R   O F   E X T I N C T I O N',240,245,14,gold)
 }else{
  sky29(2);dawn63(r)
  txt(r>.91&&void29()?'999,999':'A BILLION YEARS OF GRIEF',240,228,r>.91?23:17,gold)
 }
 if(r>=1)resolve29()
}

// R38E. The passenger and the last stop are local to this screening.
// Never patch the canonical broadcast, even temporarily, to preview the other route.
let film68=null
const rides68=[
 ['It was two credits. I’ve been through every pocket I own.','Paid in full. I kept the receipt anyway.','The meter’s still going. There might be another kid under that bridge.'],
 ['I have blocked out the next twelve minutes. You may use them to fall apart.','Your cup is on the left. I warmed the handle.','This is my break. If you cry, I’m off duty. I’ll just sit here.'],
 ['Would you mind opening the window? I want to hear a city pray without being asked.','Every time someone opens that door I hear her take a breath.','The clinic sent a recording. A breath, then another. That’s the whole thing.'],
 ['I can keep the noise out for a while. You’ll have to tell me what you’re thinking.','We’re going to need blinds in the galley. I’ve never needed blinds before.','She likes the lights on this road. Would it be all right if she looked out?'],
 ['My people leave a scent on the road home. You have done it with sound.','My aunt wants to know if you will come for dinner. I have explained your shortage of mouths.','The first leaf fell this morning. I was frightened. Then I remembered what we asked for.'],
 ['I have calculated the shortest route. I have deleted it.','There was a second message. She wants to know what I did with the rest of that day.','I have been practising. On the return step you must trust the floor.'],
 ['I know this block. I used to knock on doors here. Could we go round again? I want to get out this time.','Kit sent a recording. Two sets of shoes and one very good knee.','I waited outside until the last song. He came out and took my hand.'],
 ['GLUB. My first sea had a moon. It followed us, just like that one.','GLUB. They lit the little island for you. Please drive slowly. It took them all winter.','GLUB. The embassy has voted. You have been granted the right to come back.']
]
function show68(track,shot,id,label,caption,head,line,...opts){
 film68={track,shot,id,label,caption,cut:page29!=='fare68'||film68?.shot!==shot}
 room29('fare68',1,head,line,...opts)
}
function station68(first=false){
 if(!flags.home29||sim29)return map29(0)
 const seats=members().filter(p=>flags.rides68&1<<p.i).length
 const back=['Deck',()=>map29(0)]
 if(first)return show68(lullaby28,0,0,'03:14   /   SABLE CITY','ONE FARE WAITING','VII COMPLETE   /   CAB SEVEN',
 'Pick-up under the old bridge. Destination blank. In the back seat, the little dent where you used to put your feet.',
 ['Take the fare',()=>seats68(false)],['Later',back[1]])
 const next=flags.arks48!==15?'Kin • wake the four Arks.':!flags.dawn48?'Kin • visit the graveyard.':!flags.jaw48?'Kin • a hunt remains.':'The last stop remembers the Empty Ark.'
 show68(lullaby28,0,0,'CAB 07   /   NIGHT SERVICE','THE LONG WAY HOME','RETURN TICKETS   /   '+seats+' OF '+members().length+' RIDES   •   '+starsA25(flags.verses68)+'/3 STOPS',
 (flags.home29===1?'Song sent. ':'Watch kept. ')+next+' CALL HOME retained. Replays never replace your decision.',
 ['Take the fare',()=>seats68(false)],['Other answer',()=>seats68(true)],['Last service'+(flags.trial68?' ◆':''),challenge68],['Kin',menu48],
 ['Credits',()=>credits68(0)],back,['Disembark',exit29])
}
function seats68(alt){
 show68(lullaby28,0,0,'UNDER THE BRIDGE','03:14   /   CAB SEVEN',alt?'OTHER ANSWER   /   UNSAVED':'WHO RIDES WITH YOU?',
 alt?'Imagine the transmission you didn’t choose. No progress or rewards.':'Pick a companion or take the drive alone. A diamond marks a completed ride. Revisit after a cabin decision to hear what changed.',
 ...members().map(p=>[(p.i?p.n:'Alone')+(!alt&&(flags.rides68&1<<p.i)?' ◆':''),()=>ride68(p.i,alt)]),['Back',()=>station68()])
}
const bonds68=[
 'The tools are gone. Bit touches the passenger seat. “I kept my share.”',
 'Orra counts to three. Senna taps the fourth beat on the cab roof.',
 'There’s a pot on the pavement. Kesh has written MOUNTAIN on it. Atlas puts it on his lap.',
 'Orra lays a spare loop of wire under the dash. “In case she changes her mind.”',
 'There’s a bishop taped to the dashboard. Under it, in Atlas’s handwriting, is a perfectly valid cab receipt.',
 'A leaf opens in the glove box. There is a small blue sun inside.',
 null,null,
 'Briggs signs the fare slip in full. Vex folds it carefully and puts it with the witness statements.',
 'Two credits rattle into the parts box. Bit has mended the hinge.',
 'Orra has issued the left hand a day off. Briggs waves at her with the right.',
 'The press goes quiet. Senna is still there.',
 'A little green shoot has forced its way up between two buried plates of brass.',
 'Atlas has amended the incident report. Under intended destination he has written HOME.',
 'On the steamed glass Senna draws a tiny crown over a single drop. He wipes it off before anyone else can see.'
]
function ride68(id,alt=false){
 const send=(flags.home29===1)!==alt,n=party[id].n
 const text=rides68[id][done22(id)?1+(flags['kept22_'+id]||0):0]
 const pairs=known67().filter(k=>flags['bond22_'+k]&&linksD[k].ids.includes(id)&&bonds68[k])
 const bond=pairs.find(k=>[14,4,8].includes(k))??pairs[0]
 const rows=[
  [0,'DISPATCH','Passenger has been waiting nine years. Please confirm you can see her.'],
  [0,'VEX','I can see the stop. There’s nobody here.'],
  [1,'MOTHER','Look in the mirror, love.'],
  [1,'CAB SEVEN','For a second, Vex can see the soles of her own little red shoes against the back of the driver’s seat.'],
  [1,n,text],
  ...(id?[[1,'VEX','Will you stay till I get her home?'],[1,n,['','I already stopped the clock.','Of course.','As long as you need.','I will leave a trail.','I can carry the cab.','Yeah. Course I will.','I have postponed the tide.'][id]]]:[[1,'VEX','All right, kid. You can sit up front.']]),
  ...(bond!=null?[[1,'CAB SEVEN',bonds68[bond]]]:[]),
  ...(alt?[[2,send?'OUTGOING   /   ALL VESSELS':'PASSIVE ARRAY   /   NIGHT WATCH',send?'One by one, distant lights turn towards the little freighter.':'At dawn a single voice asks permission to come in.']]:[]),
  [2,'SABLE   /   EASTBOUND',send?'A hundred radio stations play the same four notes. On the fifth they all go somewhere different.':'The receiver stays dark. A child at a crossing presses the button twice. Something presses back.'],
  [2,'MOTHER',send?'I taught them one song. I don’t know any of these.':'I have been listening for so long. What if I don’t know what to say?'],
  [2,'VEX',send?'Good. Put the windows down.':'Start with “I’m here.”'],
  [3,'CAB SEVEN',flags.cup56===2?'A stranger’s cup slides across the dash. Vex catches it by the handle.':'The chipped cup rattles in its holder. Vex tucks a folded fare slip under it.'],
  [3,'MOTHER','I remember the way to every world we ever left. I can’t remember the way to our house.'],
  [3,'VEX','You always missed this turn.'],
  [3,'MOTHER','You used to sing in the back. If I turned here you’d stop.']
 ]
 function step(j){
  if(j===rows.length)return stop68(id,alt,send)
  const [shot,who,line]=rows[j]
  show68(j<4?lullaby28:j<rows.length-3?crew28[id]:reprise68,shot,id,alt?'OTHER ANSWER   /   PREVIEW':'CAB 07   /   '+(id?n:'SOLO'),['PICK-UP','REAR VIEW','EASTBOUND','THE MISSED TURN'][shot],who,line,
   ['Next ›',()=>step(j+1)],...(j?[['Back',()=>step(j-1)]]:[]),['Skip to turn',()=>stop68(id,alt,send)],['Station',()=>station68()])
 }
 step(0)
}
function stop68(id,alt,send){
 show68(reprise68,3,id,'03:17   /   LAST TURN','FARE   2.00','MOTHER','Shall I turn here, Vex?',
 ['Take the long way',()=>last68(id,alt,send,0)],['Pull over',()=>last68(id,alt,send,1)],
 ...(flags.dawn48?[['Let her drive',()=>last68(id,alt,send,2)]]:[]),['Station',()=>station68()])
}
function last68(id,alt,send,k){
 const f=flags
 const lines=[
 [['VEX','Miss it again, Mum.'],['CAB SEVEN','The indicator clicks off. The girl in the mirror takes a breath. This time Vex knows the second verse.'],['MOTHER','Oh, I like what you did with the end.']],
 [['VEX','Pull over. I want to try something.'],['CAB SEVEN','Vex climbs into the back. For the first time in nine years she lets herself fall asleep in a moving car.'],['MOTHER','I’ll wake you when we get there.']],
 [['VEX','You decide. Where did you want to go?'],['MOTHER','I’ve never seen the sea from underneath.'],['CAB SEVEN','By breakfast the cab is on the ocean floor. The fish wait for the light to change.']]
 ][k]
 if(f.dawn48)lines.push(['THE EMPTY ARK',[
  'Four new stars shine through the windscreen. One blinks each time Vex sings the high note.',
  'A second pair of headlights comes up alongside. They match speed all the way to the harbour.',
  'There is a small shell on the dashboard. When the song ends, it rings its bell for an encore.'
 ][f.dawn48-1]])
 lines.push(['MORNING SHIFT',send?'The first fare of the morning pays with a tune Vex has never heard. She gives him the change in harmony.':'A voice on the radio says, “Is this a good time?” Vex turns down the music. “Yeah. Go ahead.”'])
 function step(j){
  if(j===lines.length){
   if(!alt){f.rides68=(f.rides68||0)|1<<id;f.verses68=(f.verses68||0)|1<<k;store29()}
   return credits68(0,alt)
  }
  show68(reprise68,k===2?5:4,id,alt?'OTHER ANSWER   /   PREVIEW':'THE LONG WAY HOME',['SECOND VERSE','OFF DUTY','LOW TIDE'][k],...lines[j],
   [j===lines.length-1?'Roll credits':'Next ›',()=>step(j+1)],['Back',()=>j?step(j-1):stop68(id,alt,send)])
 }
 step(0)
}
function credits68(j,alt=false){
 const crew=members(),pages=[
  ['GHOST CIRCUIT','DESIGN AND DIRECTION','BYRON','For everyone who ever stayed in the car to hear the end of a song.'],
  ...crew.map(({i,n})=>[n,'CHARACTER THEME',crewTunes28[i],done22(i)?aftermath67[i][flags['kept22_'+i]||0]:rides68[i][0],i]),
  ['THE PEREGRINE','MUSIC   /   THE LONG WAY HOME','MOTHER','Art, code and music made with AI assistance. Thank you for travelling with us.'],
  ['END OF SHIFT','CAB SEVEN','HOME',alt?'Preview over. Your original transmission stands.':'Your crew is still aboard. Return to Cab Seven for another ride or visit Kin to follow the remaining signals.']
 ]
 const [label,role,name,line,id]=pages[j]
 show68(reprise68,6,id,label,role+'   /   '+name,'CREDITS   /   '+(j+1)+' OF '+pages.length,line,
 ...(j+1<pages.length?[['Next ›',()=>credits68(j+1,alt)]]:[]),['Cab Seven',()=>station68()],['Deck',()=>map29(0)],...(j?[['Back',()=>credits68(j-1,alt)]]:[]))
}
function challenge68(){
 show68(phase28,2,0,'THE INTERVAL','LAST SERVICE','OPTIONAL REMATCH','50% more life. Repeating the previous crew command heals the Echo and speeds it up. Alternate techniques. Kits return after the fight. No story changes.',
 ['Depart',()=>fight29(true)],['Back',()=>station68()])
}
// Widescreen pixel panorama, with independent skyline, rain and reflection layers.
function draw68(){
 const {shot:s,id,label,caption}=film68,z=reduce?0:t,d=reduce?3:t-age29
 const sea=s===5,dawn=s===4||s===6,left=-margin16,W=cv.width
 const still=s===0||s===1||s===6,speed=still?0:z
 c.save()
 sky29(sea?1:0)
 rect(left,0,W,270,sea?'#00244799':dawn?'#42205055':'#0c0b3599')
 const amber=dawn?'#ffd79c':sea?aqua:'#fe95cf'
 for(let j=0;j<10;j++)rect(left,62+j*10,W,100-j*10,dawn?'#ff964322':sea?'#38eed215':'#712fe220')
 glowC(347,96,45,amber,.6)
 for(let j=-27;j<=27;j++){
  let r=Math.round(Math.sqrt(729-j*j))
  if(j<6||j%4)rect(347-r,95+j,2*r,1,amber)
 }
 for(let layer=0;layer<3;layer++){
  const stride=20+layer*13,offset=speed*(layer+1)**2*6
  for(let k=Math.floor((left+offset)/stride);k<=(left+W+offset)/stride;k++){
   const x=k*stride-offset,H=15+Math.floor((Math.sin(k*37+layer)+1)*(37-layer*11)),y=165-H
   const ink=['#492855','#221c47','#0b1031'][layer]
   rect(x,y,stride-2,H,ink);rect(x+4,y-5,7,5,ink)
   if(k%4===0){rect(x+7,y-24,1,24,ink);rect(x+6,y-24,3,2,pink)}
   for(let a=4;a<stride-4;a+=6)for(let b=5;b<H-2;b+=7)if((k*a+b+layer)%5<2)rect(x+a,y+b,3,2,b%3?aqua+'88':gold)
   if(layer===2&&k%3===0)rect(x+1,y,2,H,pink)
  }
 }
 rect(left,165,W,105,'#080e29')
 for(let j=0;j<116;j++){
  const x=left+(j*179+W*100-(speed*54)%W)%W,y=168+j*43%80
  rect(x,y,4+j%32,1,(j%3?aqua:amber)+'55')
 }
 for(let j=0;j<38;j++){
  let x=347+Math.sin(j*7+z*2)*j
  rect(x-14,166+j*2,28,1,amber+'77')
 }
 if(!sea&&!dawn)for(let j=0;j<90;j++){
  let x=left+(j*53+W-(z*36)%W)%W,y=(j*31+z*106)%252
  rect(x,y,1,6,'#b5ddff44')
 }
 if(sea)for(let j=0;j<16;j++){
  const x=left+(j*127+z*(8+j))%W,y=52+j*29%95
  rect(x,y,7,3,aqua);rect(x-3,y-1,2,5,aqua);rect(x+5,y,1,1,dark)
 }
 if(s===1){
  rect(69,44,342,95,dark);rect(72,47,336,89,'#da9c92');rect(74,49,332,85,'#30244a')
  for(let j=0;j<2;j++){
   let x=192+j*53,y=109-j*4-Math.sin(z*2+j)*3
   rect(x,y-26,15,23,'#fff6d3');rect(x-3,y-12,21,16,'#c83855')
   rect(x-11,y-6,14,10,'#fa5361');rect(x-11,y+4,29,3,'#ffc488');rect(x,y-7,12,2,'white')
  }
  rect(80,55,55,3,'#fee5cc88');rect(358,127,41,2,amber)
 }
 if(s===0||s===6){
  rect(left,209,W,9,'#242341');rect(left,210,W,1,amber)
  const cast=s===6&&id==null?members().map(p=>p.i):s===0?[0]:[id]
  cast.forEach((i,j)=>explorer59(i,240+(j-(cast.length-1)/2)*52,210,cast.length>1?56:95,1,0,false))
  if(!s){cab21(142,197,1,gold,false);rect(307,100,4,110,'#181731');rect(295,99,28,28,gold);txt('07',309,119,16,dark)}
 }else{
  const x=s===1?240:185+Math.sin(z*.6)*25
  c.save();c.translate(x,192+Math.sin(z*2)*2);c.scale(1.85,1.85)
  cab21(0,0,1,'#efa341',false)
  if(flags.trial68)rect(-12,-11,5,5,gold)
  c.restore()
  if(s===3){
   rect(left,211,W,7,'#272039');rect(291,209,73,3,'#dda78b')
   for(let j=0;j<2;j++){
   let x=305+j*25
   rect(x,190,17,20,j?'#ae9fd0':'#edc797');rect(x-1,189,19,3,'white')
   ring(x+(j?-3:19),199,4,gold,1)
   for(let a=0;a<7;a++)rect(x+7+Math.sin(a+z*2)*2,184-a*2,2,1,'#fff6dd99')
   }
  }
 }
 rect(left,0,W,30,'#06091ae6');rect(left,226,W,44,'#06091af5')
 txt(label,240,20,12,aqua);txt(caption,240,252,caption.length>41?11:14,gold)
 if(d<.45&&film68.cut)rect(left,0,W,270,'rgba(4,6,23,'+(1-d/.45)+')')
 c.restore()
}
