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
 chorus72=-1;silence();keys={};mode='ark29';age29=t;page29=page;art29=img
 ui(head,text,...buttons)
 const local=cue69(head,text)
 const cue=cueIndex18.get(key18(head,text))
 if(page==='fare68'&&(!head.startsWith('CREDITS')||local))record32(head,text,'CAB SEVEN',!!local||!!lines291[text])
 if(local){
  play69(local)
  return replay69(buttons,()=>play69(local))
 }
 if(storyCue76(cue)||lines291[text]){
  const play=()=>storyCue76(cue)?clip7(...cue):narrate291(text)
  play()
  replay69(buttons,play)
 }
}
let chorus72=-1,chorusStart72=0
function story29(rows,after,i=0,chorus=false){
 if(i>=rows.length)return after()
 let [pic,who,line]=rows[i]
 record32(who,line,'PEREGRINE  /  VII',!!lines291[line]||!!cue69(who,line)||storyCue76(cueIndex18.get(key18(who,line))))
 const show=j=>story29(rows,after,j,chorus)
 room29('story',pic,who,line,['Next ›',()=>show(i+1)],['Skip scene',after],...(i?[['Back',()=>show(i-1)]]:[]))
 if(chorus){
  chorus72=i
  if(i<=3)chorusStart72=t
 }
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
 let task=[solved29()&&!flags.mother29?'The mess has grown another door. Open it.':course72(),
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
  const msg=calls291[u.i],cue=cueIndex18.get(key18(u.n,msg))
  const [,a,b]=cue||[null,...lines291[msg]]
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
  const firstClear=win&&!flags.trial68
  if(firstClear)flags.trial68=1
  room29('end',1,win?'LAST SERVICE   /   CLEAR':'LAST SERVICE   /   RETRY',win?'The last train makes it across. A gold light now burns in the cab window.':'Avoid repeating the last crew command. Mark before UNNAME. Your kits have been returned.', ['Cab Seven',()=>station68()],['Retry',()=>fight29(true)],['Deck',()=>map29(0)])
  // deck30 serialises the ship only after leaving combat.
  if(firstClear)store29()
  return
 }
 if(!win){
  kit=savedKit
  return room29('story',2,'SIGNAL LOST','You can still hear her counting. Mark before UNNAME. Patch, revive and alternate attacks to charge CALL HOME.',['Retry',fight29],['Deck',()=>map29(0)])
 }
 answered29=true
 return reunion72()
}
function reunion72(){
 story29([[2,'THE INTERVAL','You carry a dead galaxy. Why will you not put it down?'],[0,'MOTHER','I thought I had lost you.'],[3,'SENNA','Listen.'],[1,'THE FIRST LULLABY','In Glass Meridian a stranger hums into a disconnected phone. In the Orchard, a billion wings pick up the next note.'],[1,'MOTHER','There are so many…'],[3,'VEX','Yeah, Mum. We grew up.']],
 ()=>room29('story',1,'CONTINUITY   /   THE LAST INSTRUCTION','There are other Arks out there. Broadcasting will reveal us. Listening will leave them to choose.',
 ...(flags.home29?[[ 'Recall decision',()=>end29(flags.home29)]]:['Send our song','Keep watch'].map((n,i)=>[n,()=>end29(i+1)])),['Revisit scene',reunion72]),0,true)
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
// The voices reach the ship from outside. Each family of lights answers
// in its own colour. Keep the centre clear for the ship's waveform.
function answer72(z){
 const age=reduce?6:Math.max(t-chorusStart72,(chorus72-3)*1.4)
 const palette=['#7efaf3','#ffd184','#ff96ca','#c4b3ff']
 rect(0,0,480,224,'#08082088')
 for(let j=0;j<32;j++){
  const a=j*2.39996,r=83+(j*47%94)
  const x=240+Math.cos(a)*r*1.26,y=112+Math.sin(a)*r*.55
  const dt=age-j*.105,col=palette[j%4]
  if(dt<0)continue
  const pulse=Math.max(0,1-dt/1.2)
  glowC(x,y,10+pulse*17,col,.48)
  if(pulse)ring(x,y,3+18*(1-pulse),col+'99',1)
  for(let k=0;k<12;k++){
   if(dt<k*.044)break
   const phase=a+k*2.4+z*.12,d=k*1.8
   rect(x+d*Math.cos(phase),y+d*.6*Math.sin(phase),k?2:3,k?1:3,k?col:'white')
  }
 }
}
function draw29(){
 if(page29==='fare68'&&mode==='ark29')return draw68()
 if(on48())return draw48()
 if(mode==='call29')return cinema29()
 if(page29==='deck')return drawShip291()
 const z=reduce?0:t
 sky29(art29)
 if(page29==='story'&&art29===1){
  if(chorus72>=3)answer72(z)
  else for(let j=0;j<4;j++){
   const a=j*Math.PI/2+z*.12
   glowC(240+124*Math.cos(a),116+74*Math.sin(a),13,gold,.8)
  }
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
   let b=[1,2,4].indexOf(i)
   const goal=solved29()?i===(flags.mother29?5:0)&&!flags.home29:b>=0&&!bit29(b)
   let col=i===cell29?'#ffffff':goal?gold:aqua
   if(goal)ring(x,y,17,gold,1)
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
  rect(-margin16,182,cv.width,88,'#06051cd9');body16({...p,x:62},62,262,72)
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
 ['Take the fare',()=>seats68(false)],['Later',back[1]],['Family album',()=>album48(0,()=>station68(true))])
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
  show68(meter71,k===2?5:4,id,alt?'OTHER ANSWER   /   PREVIEW':'THE LONG WAY HOME',['SECOND VERSE','OFF DUTY','LOW TIDE'][k],...lines[j],
   [j===lines.length-1?'Roll credits':'Next ›',()=>step(j+1)],['Back',()=>j?step(j-1):stop68(id,alt,send)])
 }
 step(0)
}
function credits68(j,alt=false){
 const crew=members(),pages=[
  ['GHOST CIRCUIT','DESIGN AND DIRECTION','BYRON','For everyone who ever stayed in the car to hear the end of a song.'],
  ...crew.map(({i,n})=>[n,'CHARACTER THEME',crewTunes28[i],done22(i)?aftermath67[i][flags['kept22_'+i]||0]:rides68[i][0],i]),
  ['THE PEREGRINE','ENDING THEME','LEAVE THE METER RUNNING','Art, code and music made with AI assistance. Thank you for travelling with us.'],
  ['END OF SHIFT','CAB SEVEN','HOME',alt?'Preview over. Your original transmission stands.':'Your crew is still aboard. Return to Cab Seven for another ride or visit Kin to follow the remaining signals.']
 ]
 const [label,role,name,line,id]=pages[j]
 show68(meter71,6,id,label,role+'   /   '+name,'CREDITS   /   '+(j+1)+' OF '+pages.length,line,
 ...(j+1<pages.length?[['Next ›',()=>credits68(j+1,alt)]]:[]),['Cab Seven',()=>station68()],['Deck',()=>map29(0)],['Replay score',replayScore71],...(j?[['Back',()=>credits68(j-1,alt)]]:[]))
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
 for(let j=0;j<Math.ceil(116*W/480);j++){
  const x=left+(j*179+W*100-(speed*54)%W)%W,y=168+j*43%80
  rect(x,y,4+j%32,1,(j%3?aqua:amber)+'55')
 }
 for(let j=0;j<38;j++){
  let x=347+Math.sin(j*7+z*2)*j
  rect(x-14,166+j*2,28,1,amber+'77')
 }
 if(!sea&&!dawn)for(let j=0;j<Math.ceil(90*W/480);j++){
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
 if((playing===homeBank69||castBanks78.has(playing))&&!reduce){
  const amp=level32()
  for(let i=0;i<15;i++){
   const h=1+Math.abs(Math.sin(i*1.3+t*6))*Math.min(8,amp)
   rect(420+i*3,15-h,2,h*2,film68.track===reprise68?gold:aqua)
  }
 }
 txt(label,240,20,12,aqua);txt(caption,240,252,caption.length>41?11:14,gold)
 if(s===6&&music&&current===meter71){
  const elapsed=songs[meter71].currentTime
  rect(50,262,380,1,'#39415d');rect(50,262,380*clamp(elapsed/150,0,1),1,amber)
  txt('LEAVE THE METER RUNNING',15,19,8,gold,'left')
 }
 if(d<.45&&film68.cut)rect(left,0,W,270,'rgba(4,6,23,'+(1-d/.45)+')')
 c.restore()
}

// The last ride and the Far Bank use the same player and lip sync clock as the crew.
const homeBank69=audio20('{{assets/home69.mp3}}')
const homeLines69=[["VEX", "Let them hear the other half, Mum. I’ll take the high part.", 0.04, 5.54], ["VEX", "I can see the stop. There’s nobody here.", 5.63, 9.64], ["VEX", "It was two credits. I’ve been through every pocket I own.", 9.73, 14.84], ["VEX", "All right, kid. You can sit up front.", 14.93, 18.96], ["VEX", "Good. Put the windows down.", 19.05, 22.05], ["VEX", "You always missed this turn.", 22.14, 24.99], ["VEX", "Miss it again, Mum.", 25.08, 27.53], ["VEX", "Pull over. I want to try something.", 27.62, 31.17], ["VEX", "You decide. Where did you want to go?", 31.26, 35.26], ["VEX", "We can wait up together this time.", 35.35, 38.66], ["VEX", "Start with “I’m here.”", 38.75, 41.08], ["VEX", "Will you stay till I get her home?", 41.17, 45.0], ["VEX", "Paid in full. I kept the receipt anyway.", 45.09, 49.16], ["VEX", "The meter’s still going. There might be another kid under that bridge.", 49.25, 55.3], ["MOTHER", "Look in the mirror, love.", 55.39, 58.0], ["MOTHER", "I taught them one song. I don’t know any of these.", 58.09, 63.24], ["MOTHER", "I remember the way to every world we ever left. I can’t remember the way to our house.", 63.33, 71.11], ["MOTHER", "You used to sing in the back. If I turned here you’d stop.", 71.2, 77.19], ["MOTHER", "Shall I turn here, Vex?", 77.28, 80.25], ["MOTHER", "Oh, I like what you did with the end.", 80.34, 84.83], ["MOTHER", "I’ll wake you when we get there.", 84.92, 88.35], ["MOTHER", "I’ve never seen the sea from underneath.", 88.44, 92.26], ["MOTHER", "I gave back the last key. Someone slipped it under my door with a note. “You live here too.”", 92.35, 100.56], ["MOTHER", "I have been listening for so long. What if I don’t know what to say?", 100.65, 107.29], ["BIT", "I have blocked out the next twelve minutes. You may use them to fall apart.", 107.38, 114.05], ["BIT", "I already stopped the clock.", 114.14, 117.07], ["BIT", "Your cup is on the left. I warmed the handle.", 117.16, 122.01], ["BIT", "This is my break. If you cry, I’m off duty. I’ll just sit here.", 122.1, 128.61], ["ORRA", "Would you mind opening the window? I want to hear a city pray without being asked.", 128.7, 135.69], ["ORRA", "Of course.", 135.78, 137.04], ["ORRA", "Every time someone opens that door I hear her take a breath.", 137.13, 142.7], ["ORRA", "The clinic sent a recording. A breath, then another. That’s the whole thing.", 142.79, 149.67], ["SENNA", "As long as you need.", 149.76, 152.53], ["SENNA", "We’re going to need blinds in the galley. I’ve never needed blinds before.", 152.62, 158.94], ["SENNA", "There are voices in your bowl.", 159.03, 162.2], ["SENNA", "One of them is asking if you got home safely.", 162.29, 166.99], ["SENNA", "She calls you Little Drop.", 167.08, 169.86], ["SENNA", "What do I tell her?", 169.95, 172.9], ["SENNA", "And the wheels?", 172.99, 174.95], ["KESH", "My people leave a scent on the road home. You have done it with sound.", 175.04, 181.73], ["KESH", "I will leave a trail.", 181.82, 184.7], ["KESH", "My aunt wants to know if you will come for dinner. I have explained your shortage of mouths.", 184.79, 192.58], ["KESH", "The first leaf fell this morning. I was frightened. Then I remembered what we asked for.", 192.67, 200.29], ["ATLAS", "I have calculated the shortest route. I have deleted it.", 200.38, 205.31], ["ATLAS", "I can carry the cab.", 205.4, 208.1], ["ATLAS", "There was a second message. She wants to know what I did with the rest of that day.", 208.19, 215.67], ["ATLAS", "I have been practising. On the return step you must trust the floor.", 215.76, 221.62], ["BRIGGS", "I know this block. I used to knock on doors here. Could we go round again? I want to get out this time.", 221.71, 231.54], ["BRIGGS", "Yeah. Course I will.", 231.63, 234.2], ["BRIGGS", "Kit sent a recording. Two sets of shoes and one very good knee.", 234.29, 240.2], ["BRIGGS", "I waited outside until the last song. He came out and took my hand.", 240.29, 246.5], ["NÝR", "GLUB. My first sea had a moon. It followed us, just like that one.", 246.59, 253.14], ["NÝR", "I have postponed the tide.", 253.23, 256.19], ["NÝR", "GLUB. They lit the little island for you. Please drive slowly. It took them all winter.", 256.28, 263.86], ["NÝR", "GLUB. The embassy has voted. You have been granted the right to come back.", 263.95, 270.32], ["NÝR", "Naturally. I contain the entire history of a civilisation.", 270.41, 275.63], ["NÝR", "Which one?", 275.72, 277.39], ["NÝR", "You will tell no one.", 277.48, 280.34], ["NÝR", "Tell her I have a castle. Tell her I have staff.", 280.43, 285.39], ["NÝR", "Tell her I get out quite a lot.", 285.48, 289.36], ["MOTHER", "I have moved your seat back three inches. You have grown since the last time I drove you home.", 289.45, 297.56], ["MOTHER", "Every time somebody misses the last train, a little yellow cab pulls up. The meter is always broken.", 297.65, 305.93], ["MOTHER", "We kept the lamp on. In the morning there were two wet umbrellas in the hall. I have no record of rain.", 306.02, 315.3], ["MOTHER", "The song came back as the sound of keys in locks. Each door opened on a different morning.", 315.39, 323.12], ["MOTHER", "The light went out with the song. Something on the far side of the gulf has just drawn a moth on my window.", 323.21, 332.75], ["D", "In the dark, two handles touch.", 332.84, 336.11], ["D", "Passenger has been waiting nine years. Please confirm you can see her.", 336.2, 342.38], ["D", "For a second, Vex can see the soles of her own little red shoes against the back of the driver’s seat.", 342.47, 351.27], ["D", "A hundred radio stations play the same four notes. On the fifth they all go somewhere different.", 351.36, 359.44], ["D", "The chipped cup rattles in its holder. Vex tucks a folded fare slip under it.", 359.53, 366.2], ["D", "The indicator clicks off. The girl in the mirror takes a breath. This time Vex knows the second verse.", 366.29, 374.72], ["D", "Four new stars shine through the windscreen. One blinks each time Vex sings the high note.", 374.81, 382.23], ["D", "The first fare of the morning pays with a tune Vex has never heard. She gives him the change in harmony.", 382.32, 391.07], ["D", "Vex climbs into the back. For the first time in nine years she lets herself fall asleep in a moving car.", 391.16, 399.92], ["D", "By breakfast the cab is on the ocean floor. The fish wait for the light to change.", 400.01, 407.34], ["D", "The receiver stays dark. A child at a crossing presses the button twice. Something presses back.", 407.43, 415.47], ["D", "A stranger’s cup slides across the dash. Vex catches it by the handle.", 415.56, 421.66], ["D", "A voice on the radio says, “Is this a good time?” Vex turns down the music. “Yeah. Go ahead.”", 421.75, 430.14], ["D", "A second pair of headlights comes up alongside. They match speed all the way to the harbour.", 430.23, 437.83], ["D", "There is a small shell on the dashboard. When the song ends, it rings its bell for an encore.", 437.92, 446.0], ["D", "The tools are gone. Bit touches the passenger seat. “I kept my share.”", 446.09, 452.35], ["D", "Orra counts to three. Senna taps the fourth beat on the cab roof.", 452.44, 458.36], ["D", "There’s a pot on the pavement. Kesh has written MOUNTAIN on it. Atlas puts it on his lap.", 458.45, 466.32], ["D", "Orra lays a spare loop of wire under the dash. “In case she changes her mind.”", 466.41, 473.5], ["D", "There’s a bishop taped to the dashboard. Under it, in Atlas’s handwriting, is a perfectly valid cab receipt.", 473.59, 482.43], ["D", "A leaf opens in the glove box. There is a small blue sun inside.", 482.52, 488.88], ["D", "Briggs signs the fare slip in full. Vex folds it carefully and puts it with the witness statements.", 488.97, 497.15], ["D", "Two credits rattle into the parts box. Bit has mended the hinge.", 497.24, 502.93], ["D", "Orra has issued the left hand a day off. Briggs waves at her with the right.", 503.02, 510.06], ["D", "The press goes quiet. Senna is still there.", 510.15, 514.37], ["D", "A little green shoot has forced its way up between two buried plates of brass.", 514.46, 521.04], ["D", "Atlas has amended the incident report. Under intended destination he has written HOME.", 521.13, 528.4], ["D", "On the steamed glass Senna draws a tiny crown over a single drop. He wipes it off before anyone else can see.", 528.49, 537.74], ["D", "A strip of receipt paper hangs over the meter. Someone has drawn two people walking away from a cab.", 537.83, 546.08], ["D", "Every night the meter ticks over by one second. Vex leaves the change in the tray.", 546.17, 553.23], ["D", "The second cup has a little notch for a charging cable.", 553.32, 558.33], ["D", "There is a handwritten sign on the kettle. BACK IN FIFTEEN. The five has been rubbed out twice.", 558.42, 566.42], ["D", "A paper label on the pipe reads BREATHE HERE.", 566.51, 570.79], ["D", "Orra has left the bellows open. Air moves through the pipes when the ship turns.", 570.88, 577.54], ["D", "At breakfast, two shadows now fall across each plate.", 577.63, 582.45], ["D", "Senna sleeps with the shutters open. Some nights the whole corridor turns blue.", 582.54, 590.39], ["D", "Someone has left a family tree on the fridge. It has teeth marks.", 590.48, 596.46], ["D", "A single brown leaf turns slowly beneath the lamp. A second one has started to grow.", 596.55, 603.52], ["D", "A call sign is scratched into the new heel plate, facing out.", 603.61, 609.12], ["D", "The deck has fresh reinforcement. Someone has numbered the steps in chalk.", 609.21, 615.52], ["D", "A parcel comes back empty. The packing slip has a tiny muddy footprint on it.", 615.61, 622.38], ["D", "The spare ticket stays tucked inside the wrist housing, safe behind the grease seal.", 622.47, 629.39], ["D", "A causeway of pink stone reaches halfway across the bowl. The other half is under diplomatic review.", 629.48, 637.72], ["D", "A flag the size of a thumbnail flies from the hull. The invoice lists it as a continent.", 637.81, 645.58], ["D", "Pick-up under the old bridge. Destination blank. In the back seat, the little dent where you used to put your feet.", 645.67, 655.04], ["D", "For everyone who ever stayed in the car to hear the end of a song.", 655.13, 661.92]]
levels17.set(homeBank69,'000005777005977777788998840666667774776667777500366666654400000000000005662457772107764577773057777640011000000000000788378868678877854538888870100000000000000677666778847777754566666654200000000000078877866076777705287777750144400000000067750038877526777737776377703489804777777557777776542000000000000678888888703677788865400000000000000000088763665333666660013676665533100000000000069876633200000000000006760377778887777650666665532000000000000677789888887777655777755333067644104477766554410000000000007888776777740587776641000000007777766500000000000024788778888755667652000000004678788866145478877766776406666540000000000004678857767777777777430000000000000006777777655777678888646744878887764000000000000667534887778866107888200057630687768875776455566667677750000000000025676888742000677432007887752887776652000000000001778777766776178778876400000000005687778875427876567766467888787741000000000000377766687770078999887640000000000056425770006667655666667776666666666520000000000006788777676555377888757877777677630000000000000587768876007767777777622366774400000000078788577677760056776525500000000000002566788344787557655577777778775688887640000000000000004587774537888826755698855566688877644410000000000068786788742788868885666766214655555553444200000000000005876676588567377658887764466788731366665778887887662466668872664788720000100000000000000003887243888873576577746737747887754678887745888853233221000000000000468877657876553574433788765555456347887300410000000000000056688835546888875547777876400000255555660898885100200000000000003446888788761052488887662577778874067673003444432000000000000466776666666665666665100089987667898775210888536652577753266016656666665554444100000000000049888765578776144677766654777666666665326788710237777777641000000000000689887536788888677566666666667645567776662258877776667667776652000000000000000589883888874208888241677678774343357766665300000000025788589855554678204764877677677754777777665666666777652242000000000000000067776777425777715366666543100000000000048988688620777555775467577655167666568888765577888874444000000000000000000798558728887478865377776457761056555668777665543000000000000078768872024888820288875005657883332478987624775620022200000000000000000365557776534665564327766433255400688886750298776200000000000000078764006888777655344406887400000000660357876100000000000000036788504499700000000664788447667875000000000000000000178775346777877542116765776534532000000000000021587346437886257887013100000045135544378898875300000000677578820047764531000000000000000000089887525632002234660034443200000000000078888888886677765000000079837777666688776644331000000000000000007887887523875788766578466612777544420000057688640166655666543332110000000000008757798776666530000000000006996588667887654554000036898776565687557776577730588754444200000000000666538887646554366455266644322100000000000078565998654210000468975777726776444433000000000000576389974211010000000027766678864444300000000000000687617636654776661177654330000000000001444432244667888877777887555788888877765332210000000000003676457788777747777775357788888767756666651167775444442000000000000000000089857789978777767742678776555215640166666500000000000015666665666666346777744776457767777888874288888776553200000000000055677988867766668888677757888864436766676135667756887267887755433337777630046665442000000000000024666201218888777536777776776765446788888776400000000000034577888300007777888887600117777776746666666564200000000000005777888777773787677777776554200000000000078998479824676430000006777487778887523077666667776644666542100000000000000000000000067898878755776543044000273667776644320000000000000028888887653100000777667766543533758988877766521100000000000078876778886477777778878776654200000007658888762878766543674677676300000000000000000008788768828777655442000007876668846751054100077256888742045420000000000000576658887656777522102488787677876776655410000000000000287788844886566655220000000000000001789878888767766777540000000067557767888775338888843100000000000189888605799527777647741177566887455546776650200000000000000000007776567637876665335534430100000000008888855677653788777655300000000020764477777522000000000088888676558747765676445430221000000000000000001466787778986517878888876654310000000568987788774387765232003565007766887544054136766006666521000000000005987873887644886034445520000000000000005887798985478876655267602000000000002466677440447763330005422577666410000000000078888878855478641140000000000000000000000001777777557777477778888873335432110000000000000000000000000000004776769988777786887777500000000000000000000000000000567774758877776354434433212200000000000007888776520000000000000000025888677666554300000000000058992366875778755677754410000000000000000004887768870577555787765434100000667768777775488878855888577776532100000000000077899858888866678876555546667777765556877543000000000000000000000008857887777654110000000000066557736777666654311000000000000011556555303310000000000588721787621234665444200001556656642223310000000000055211988875666333200000000775589834998468853300000000000006888886488887300267544408877655306623676543222110000000000000015678755430331000000000007877679633475756660399988765316554243320000000000367766632787776333577667656100000000000200781388657776646665325442000000000000035788655021000000000065378768447663764379637862000000000000044477307755389986376200665898603300000005656875488751031000000000000378724366455510000000000002787476644888776667776543889887751885537777888844478788887688566773300000000000024665544335889873222332000000000000067888888874457777776500566667876667666433333310000000000000388646665540000005885887454998744454421000000000000028876577887500003885588444308887664400000000000005886634555444220000000000687088558788640220000000024887365688850032000000000000578864898704567777503788756768864307988412201567777765554776533441000000000000165538885105688887666554566634076689986440488767776368776615654588776542210000000000008883788247998755557754766655774455436668888544236776655333000000000785862676588877723389982002666654677600140000000057768881577767668877667753047765025523200000000000007770349880221778888541787765222000000000000000002776575888877755588777605577766588854775578886665675566477776665200000000000000002788448880557776468861577665566631577766555431000000000000775568988844347876468987412477426554898876466201277776655676558886100233200000000000000057763440788887767876056654477666137731565430677765665332000000000000055578986500100677542588864000440443368876653330000000000000000445686305775885661158899874438888765500540788876400000000000066410577542226788777655557888500676457775456655556665554100000000000077778838888760020000000028757776557875566576677873066630000000000003599856555577653576657666887766668888756666677666787200000000000032887768757763388887544400006775778887766577776200000000000002888866688136655510000000005478880255660000004766777776676776887666556078488768776665578765546887266677665555577100000765886564185088883021673773688873676677665500620000000000005985598657733887765775665765666655566500000028876566666766760288887687863177740000000000001997675208873000000000028763788875577566677667887267306764065000000000000088278787006444897021478887765666177762735766577763000000000000000002449880477625980566710777778311777875656750886567764065100000000000077657777155776760577056788877010000000000000177778887666767777788755466366628888300000000000000000000038868669987647874156778876554663007777774661387774456765000000000000126888866665666788887774541366688875536667647766654776554400000000000000568986656687651566600465577659886657884066667655664875887556653055000000000000388429886554188888868447767787765550000004677766682766777665555200000247987076668667887864788877630000000000000000577746885666767663777766665555610004777689876666554000000000000445887035543488888755444555567388888710200000000000007777107886544458887656655888865556677765444000000366658874567554787500088887666555676400146665555555444888877651000000000000799733788003654452300000066445888877140555788755677566666125777776410000000000018743777767650003677750252000676776888502654766666555556520000000000007678677666577756647766655888761020000000000000774778888776556765457888665655124875655556638871555642887535766000000000003788850565525886655553888740020000000000007877757886657767546987000657588886153448986536657777752566500000000000558884156534884545567508887666436667577652000000000000998378876678866747765567757777776566000000000007765776774776263688886542000000000000004888056346786565777755556666666602000000000000588887500000088877388765000000000000008877688026720588887033771588750560448866688810657888755677887755320000000000000007776678724556607666554420000008888772767777654466488876156640000000000000887776667676798886465688876788756668887450666676520000000000000000008886665668887653677776665550000000067604787666566460888886550066776888765446677766000000000000087467777667770888887753300000000008981005885456560605888756655666676665054000000000000000078704881025887566777766410000000000008888677602377730442541567776655200000000003678887777600000688840541600788860007765422676760378886156765530000000000000007886670369987555460377760666610000000000000003588655465556773555500005688850355678876665020000000000000888544765333100027835655778875455568888760000000000000008888888765877666777776787886377650010873568988666544776664772888774566520000000000000067764448874677777638677777777577768887765554300000000000008887584887767701063776055076487888866620767765400000000000099867666611000000077658884465666663777757876456555000000007778603588607507776488886652054688882466777666166000000000000188865777422188831655446457777457887300887600466500000000000027777757767775688887650777776668878876553666677787776542000000000000088876425674266789987545628310888856766770330776652388776530000000000000056589804676188775567305448961566666377653688156770067207778726777771776167652676200000000000086888556885650563588875543455655733588835408888306666100000000000775988133477645787557648854777766657760000000000003888888883268763357766766477588701337776775566764777777887500100000000000000000000000788753456346887763467762367762077408758876304100000000000088045887345518876562479887556220000000000000566887776502666676888658777763000000000000888658888630788666677767660530000008867528886566773645888653886000077063776666675776648877644203278742257743078887773556600000000000008883677555885777788556773065577566677646860458873040000000000000088678857776656887674088643575887666765520000078885568855666479887664420000000000008887777776677777536688887546650000356788678446888875646648876554456877765540777477767676667745688887010000000000000000776698735667888862006316770577666678677767746668876666650000000000000887766588704487587776766004677067763467776666607875877666676775400000000000000467888678763576534688887545737773477727765589930556676788875156674468888774000000000000028876777788764040000003877777777077736788875775788655787666788606654540000000000000065799705554576667677177777777676777667788777653000000000000187767887066503388860000000168757757777676888830564000000000000278887154788644543566567764000000000000388887785357876646546666688887567656033777766400000000000000088873145410773305666666541000000000000000007813898887640455366556887368876004108875345554000000000000586247746776877678877885650359865000000034776554377200000058877771016777774000000000000088888772555556885003107627887787565677607665530000000000000000000688888766777576267777047886106645666666686035377776555565000000000000088600787300776665410000000077776666788766655557887004888886723388866505506402687743140000000000000577898677476487546657706666688776554577426665300000000000000000000477899667876506650884688873527887765677555477766606776666520000000000000000000000000000000000577998667753313777678885134741787756664664766664887562228876636650000000000000000686688746077763256877622666300000000000088766877888427888865667766132064888866666578875665776666500386677766410000000000000008867883464347875544776676887563066367887766300000000000029807589987354776644302767767888730552405777766577677664377776035776640410000000001587777677887750630000000000004884588860200488562378856536667650778866666652610000000000000000577998666764576677886687458666788603666665768887601100000000000019803498756660548755488812566506665510000000000000000088059985055447767750100048856275488766666678866501885004776577777666063000000000000587774198885567707735781887777575984002007776668887336647756548887656766550000000000000256698750000794288766363667765666676677762000000000000980648998633676660034665456678776656776457765788820076675477887453663877677660000000000000000000087888477336777400000186887677377607767877760567746676655400000000000049334798885206634888764777600098865565666540013888875445177557448887765200000000000000000000077668876477765644578754255675128856446888536555540730000000000004498089700077767666657777532787776245300000000000328983537777756677647777665030000000000000000000000888773988702346655000000000028877777427887545204676666578664703764872377650420000000000000459881078868888887777877874658878776555187877877772757776766665210010688622287777777576766677777778767775566687645455421100000000000')

const sennaBank71=audio20('{{assets/senna71.mp3}}')
const sennaLines71=[["SENNA", "I can keep the noise out for a while. You’ll have to tell me what you’re thinking.", 0.04, 6.67], ["SENNA", "She likes the lights on this road. Would it be all right if she looked out?", 6.76, 13.51]]
levels17.set(sennaBank71,'0000067727761266522887888777654078886332267888776888877555540000000000000000057776787135626888767766554576016676612777367554433000000000000245665456765036654000028766887614457765666435656888776543220000000000000000000000000067786279998889987138756666576454756750330000000')
const homeText69=new Map()
for(const [name,line,start,end] of [...homeLines69,...sennaLines71]){
 const cue=[sennaLines71.some(r=>r[1]===line)?sennaBank71:homeBank69,start,end]
 homeText69.set(line,{name,cue})
 if(name!=='D')cueIndex18.set(key18(name,line),cue)
}
function cue69(name,line){
 const found=homeText69.get(line)
 if(!found)return null
 if(found.name==='D'||name===found.name||name.startsWith('CREDITS'))return found
 return null
}
function play69(row){
 silence()
 if(!row||!voices||row.name==='D'&&!opts23.reader)return
 if(row.name==='NÝR')glubT()
 clip7(...row.cue)
}
function replay69(buttons,play){
 const b=document.createElement('button')
 b.textContent='↻ Replay';b.onclick=play;$('nav').append(b)
 layoutButtons16([...buttons,['Replay']])
}

const crossBank70=audio20('{{assets/cross70.mp3}}')
const crossLines70=[["VEX", "Then you read the street names. I’ll steer.", 0.04, 4.11], ["VEX", "You can put the meter back on when we’re out of sight.", 4.2, 7.65], ["VEX", "Mum’s cup. Look at that chip. I bit it when I was four.", 7.74, 13.6], ["VEX", "When she worked nights she’d put it out with mine. Handles touching. So I’d know she’d come in while I was asleep.", 13.69, 22.76], ["VEX", "We’re in free fall. Everything moves.", 22.85, 26.53], ["VEX", "Sorry. I didn’t know you could see out of the fare display.", 26.62, 31.99], ["VEX", "We’ve got a spare seat.", 32.08, 34.85], ["VEX", "I kept Mum’s place. I didn’t think there’d be two of you.", 34.94, 40.27], ["VEX", "I left a seat for whoever got here first. It’s yours.", 40.36, 45.39], ["VEX", "What would you do with it?", 45.48, 48.56], ["VEX", "A woman on her day off.", 48.65, 51.76], ["VEX", "Bit. Kill the sound.", 51.85, 54.47], ["VEX", "I heard seven.", 54.56, 56.54], ["VEX", "Give me your hand.", 56.63, 59.06], ["VEX", "On three. One. Two.", 59.15, 61.94], ["VEX", "I used to ring Mum at work. I’d hang up as soon as I heard her breathe.", 62.03, 69.24], ["VEX", "She’d call straight back and hang up on me.", 69.33, 73.63], ["VEX", "What happens if I tap back?", 73.72, 76.65], ["VEX", "Put him through.", 76.74, 78.81], ["VEX", "What have you got in your hand?", 78.9, 82.2], ["VEX", "I owe you a cup of tea.", 82.29, 85.69], ["VEX", "I was six.", 85.78, 87.68], ["VEX", "Read it.", 87.77, 89.05], ["VEX", "Mum used to sing the other half.", 89.14, 92.45], ["VEX", "I know. Put your hand on the wall.", 92.54, 96.52], ["VEX", "Leave it there. She’ll know I waited up.", 96.61, 100.62], ["VEX", "Whoever gets here first. That’s how a taxi works.", 100.71, 105.24], ["VEX", "Flash ours back.", 105.33, 107.41]]
levels17.set(crossBank70,'0000078888888757777588555477754666666654320000000000000388887743333566655543000000000000565676539740787777777737888168888865566656777776565676650120000000000006678887755345777400000000000000000005883854887056687850210000000000000003888638878875056677766441067677664200000000000067776677768870477787764640000000045776068886888688477887776554000000000000057777787654588144776663000000000024788888577888845765035887776666400000004776788776566455676540100000000000077777863488771278876440000000000000000000017858858777777776544310000000000014489988766542000000000000000399867776467777886530000056376777776665657777461077887566540566666541000000000000678777773068888720066655078887765446666550342000000000000788634785037788877433268876655540000000000000008987677776400577665300000378853764557778734666664000000000000179886888106655566653000000676576688778568885367700788754443300000000000026605568877755443100000000000044789870040000000786588860577777657873020467650044200000000000047766788777776520000000078877547755487776778876310000000000000008777504300000000000033787758865688887655320000000000002789987636777774444667646656520000000000008988753246666666677788775125666666665300000000000068886606677776530000000003688887765055677766420000000000008898777754686577666788866367636777630121000000000000000000000000006888854367776788750100000677565588777605775788764577755577446666666200000000000145775136888835558887400788885002100000077765467776637885000077887665666666500000000000045898534899017655542000477277775343677200016776520000000000004689855502667766651045677776664000000000000579984300068767664578887510005667666778764245666666665420000000000007898871078887764566777646760345677002000777510054566655552000000000000888876788656676677650045543100000000000368877788862004300000000000067789887775103567775056566787666647662688578875457777763000000000000388866677777650000000000000000058860578755677776667788767855788877764000000000000456757607777752000000000000000000000000000045777778888876777665677500200000000000037788857774887354887700577774440300000000000089975467777765577725466656665502554100000000000007899855440666666664405666543010000000')

for(const [n,m,a,b] of crossLines70)cueIndex18.set(key18(n,m),[crossBank70,a,b])
