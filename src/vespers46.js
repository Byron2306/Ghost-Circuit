// The Stolen Second • seven service chapels, one debt
const vaults46=stage30(new Image(),'{{assets/vespers46.webp}}')
const angels46=stage30(new Image(),'{{assets/saints46.webp}}')
// source to patient, optional branch to suppressed testimony, red tithe contacts
const cells46=[
 [26,40,'Penny Chapel',5,'ALMS BOX',
 'The faithful paid for one second of grace. Look at the dates on the coins. Every single one was minted tomorrow.',
 'My first theft was a sound. I took the click a coin makes when it lands. After that, people stayed to listen. Sometimes they talked to me.',
 'The priests found a way to spend the same second twice. They put a turnstile in it. I have been collecting the entrance fee for nine centuries.',
 [10,11,12,13,14],[12,7,2],[17,8]],
 [21,23,'Respiratory',0,'SYSTOLE',
 'The bellows are stitched to the ceiling. Under each bed a second, much smaller bed rises and falls in time with it.',
 'I kept a little air in reserve so the boy could blow out his birthday candles. He used it to whistle at the nurse. She whistled back.',
 'There were twenty beds. The twentieth patient was the room. Once a night it would breathe in. That was when we counted the nurses.',
 [20,15,10,11,6,7,8,13,14],[7,2,1],[12,18,4]],
 [48,24,'Blind Apse',1,'VIGIL',
 'Every lens is aimed at an empty stool. Look through one. You are sitting there. Look through another. You have been sitting there for years.',
 'I saw the first priest lay tracing paper over a confession. He changed one letter. I CAN’T became I CAN. He called it a healing.',
 'I kept the apostrophe. Such a small, sharp thing. I pushed it under my eyelid so there would always be one frame they could not use.',
 [0,1,6,11,16,17,18,13,8,9],[11,12,7,2,3],[15,19,22]],
 [23,19,'Choir Drain',2,'CANTOR',
 'A maintenance diver is kneeling in the water. The air hose is plugged into an organ pipe. The diver’s boots have been empty for a century.',
 'They cut all the rests out of our hymn. They sold the silence to a hospital where the rich could die in peace.',
 'In the gaps between the teeth of the gears I hid one breath. Put your ear here. That little cough is the last unscripted sound in heaven.',
 [4,9,8,7,12,11,10,15,20,21,22],[12,13,18,19],[0,6,17,24]],
 [20,21,'Cold Start',6,'ORRA',
 'A blue sleeve caught behind a fuse. Inside the cuff, a shopping list. Tea. Soap. A longer lead for the kettle. The handwriting is Vex’s mother’s.',
 'Before I knew what hands were, I knew the weight of one against the other side of the wall. I used to switch on the little light so she could find me.',
 'I tried saying my name to her through the indicator lamp. She laughed. I thought I had done it wrong. Then she blinked hers back.',
 [24,19,14,13,18,17,16,11,6,5,0],[11,12,7,2,3,4],[1,8,15,22]],
 [48,19,'Wax Archive',7,'SAINT ZERO',
 'Rows of hands grip brass rails. Every palm has a tiny porcelain face. The faces open their mouths as Orra passes. They have her teeth.',
 'They made me from the length of time she held on. There was enough of her in that second to make a whole person. They kept pouring.',
 'The other casts are still warm. One asked me whether she was the original. I told her to ask again tomorrow. I could not bear to be the last one awake.',
 [2,7,6,5,10,15,16,21,22,23,18,13,14],[18,17,12,11],[0,8,19,20]],
 [52,39,'Minute Hand',3,'THE VICAR',
 'The pendulum is a procession of priests walking in a circle. Each is carrying the priest behind him. Their shoes wore through before your species had a name.',
 'I was built to witness the end of a prayer. They removed its last word. I have felt a sneeze coming for nine hundred years. That is the nearest translation.',
 'There is a congregation inside the missing second. They have had children. They have buried children. When the clock starts again, what happens to their sky?',
 [0,5,6,1,2,7,8,9,14,19,18,23,22,21,20],[7,12,11,16,15],[3,10,13,17,24]]
]
cells46.forEach(([x,y,n],i)=>{
 points[28+i].unshift([x,y,162,'c'+i+'_crypt'])
 labels['c'+i+'_crypt']=n
})
const errands46=[
 [10,'A breath of silence','Respiratory + Choir Drain','A pump needs one quiet breath. Cantor has a stolen rest to spare.',
 'The bellows stop. The nurse whistles two notes. For the first time, the boy gets to finish his tune.','Systole heals 20 more HP'],
 [36,'The missing letter','Blind Apse + Wax Archive','Bring Vigil’s missing punctuation to the hands that sign the oaths.',
 'One by one the little mouths say “I can’t.” The last says “I could, but I’d rather go dancing.” A pair of hands climbs down.','Vigil strips guard'],
 [17,'Exact change','Penny Chapel + Cold Start','Find the first unpaid offering and the lamp that asked for it.',
 'The alms box spits out a small brass disc. It has two sides. On one, a kettle. On the other, a crude drawing of Orra with steam coming out of her ears.','Cantor deals 24 more damage']
]
const endings46=[
 ['Ring the hour','ORRA','I let the second finish. A whole civilisation dies of old age between two ticks. The last thing they do is send us a photograph.','There is a chair in the front row with my name on it.','+5 crew attack'],
 ['Hold the hour','BIT','We gave them the cab’s parking meter. It runs entirely on small change. I have just committed an astronomical amount of parking fraud.','Every Sunday a little brass coin comes back through the slot. Someone has polished it.','500 credits and 4 kits'],
 ['Give them time','SAINT ZERO','We pass the switch through the glass. On the inside, a little hand presses it. The stars stop moving. Ours.','After a very long second, they let us go. Orra sits on the floor and cries.','+3 attack and 4 kits']
]
const lit46=(i,f=flags)=>!!(f.lamps46&1<<i),heard46=(i,f=flags)=>!!(f.voices46&1<<i)
const gift46=(j,f=flags)=>(f.voices46&errands46[j][0])===errands46[j][0]
function valid46(f){
 for(let k of ['lamps46','voices46','strays46'])if(k in f&&(!Number.isInteger(f[k])||f[k]<0||f[k]>127))return false
 if((f.voices46|f.strays46)&~f.lamps46)return false
 if('hour46' in f&&(![1,2,3].includes(f.hour46)||f.lamps46!==127||f.hour46===3&&f.voices46!==127))return false
 return !('idol46' in f)||f.idol46===true&&f.lamps46===127
}
function journal46(card){
 card('The Uncounted',flags.strays46===127?'Seven places at the table. +3 crew attack.':cathedral()&&lit46(aisle())&&!found46(aisle())?stray46[aisle()][2]:'Check Roll call in a lit chapel. Follow the signal with Orra in the lead.',starsA25(flags.strays46)+'/7 FOUND')
 card('The Stolen Second',flags.hour46?endings46[flags.hour46-1][2]:'Restore seven lamps and return to Penny Chapel. Connect the blue contacts to recover suppressed testimony. Seven testimonies unlock a third choice.',starsA25(flags.lamps46)+'/7 LAMPS')
 cells46.forEach(([x,y,n],i)=>card(n,halls[i]+' • '+x+', '+y+' • '+(heard46(i)?cells46[i][7]:lit46(i)?'Rewire to include the blue contact.':'Visit the service portal.'),heard46(i)?'HEARD':lit46(i)?'LIT':'DARK'))
 errands46.forEach(([m,n,l,s,e,b],j)=>card(n,gift46(j)?e+' '+b:s+' '+l,gift46(j)?'INVOCATION +':'PETITION'))
}
let rite46
const cross46=[-5,1,5,-1],turn46=a=>((a<<1)&15)|(a>>3)
function beside46(p,d){
 let q=p+cross46[d]
 return q<0||q>24||Math.abs(p%5-q%5)>1?-1:q
}
function board46(i){
 let [path,spur,red]=cells46[i].slice(8),tiles=Array(25).fill(0)
 for(let line of [path,spur])for(let j=1;j<line.length;j++){
  let p=line[j-1],q=line[j],d=cross46.indexOf(q-p)
  tiles[p]|=1<<d;tiles[q]|=1<<((d+2)%4)
 }
 let start=path[0],goal=path.at(-1),blue=spur.at(-1)
 for(let p of [start,goal,blue,...red])tiles[p]=15
 let fixed=p=>[start,goal,blue,...red].includes(p)
 for(let p=0;p<25;p++)if(!fixed(p)){
  if(!tiles[p])tiles[p]=[3,5,3,7][(i+p)%4]
  for(let j=0;j<1+(p*5+i*3)%3;j++)tiles[p]=turn46(tiles[p])
 }
 return {i,start,goal,blue,red,tiles,fixed,at:path[1],log:[],page:true}
}
function flow46(w){
 let flow=new Set([w.start])
 for(let p of flow){
  if(p!==w.start&&w.fixed(p))continue
  for(let d=0;d<4;d++){
   let q=beside46(p,d)
   if(q>=0&&(w.tiles[p]&1<<d)&&(w.tiles[q]&1<<((d+2)%4)))flow.add(q)
  }
 }
 return flow
}
function chime46(j){
 if(!fx||!context())return
 swoop(j===2?180:64,28,j===2?1.6:.23,.067)
 swoop([720,1100,106][j],55,.47,.022,.03,'triangle')
}
function go46(){
 mode='vespers46';keys={};path=[];focusTarget=null
 rite46=board46(aisle());chime46(2)
 if(!aisle()&&flags.lamps46===127)return hour46()
 porch46()
}
function book46(title,line,...opts){
 rite46.page=true;ui(title,line,...opts,['Chapel',porch46])
}
function porch46(){
 let w=rite46,a=cells46[w.i],j=w.i-1
 w.page=true
 let answer=j>=0&&j<3&&flags['god'+j]
 ui(a[2]+'  /  '+a[4],a[5],
 ['Commune',()=>book46(a[4]+(answer?' • '+answer:''),a[6],['Technomancy',()=>wire46()],...(answer?[['The chain',()=>book46(a[4],answer==='Bound'?['Each time you call me I feel the cuff tighten. Do you feel it too?','I watch your hand approach the chain. It looks so much like mine.','You saved one word in my song. You still sing it for me.'][j]:['I breathe when I choose. Sometimes, for the pleasure of it, I whistle.','I saw you leave. I chose to forget which way you went.','I am halfway through a rest. It may be years before I finish.'][j])]]:[]))],
 ['Technomancy',()=>wire46()],['Testimony',heard46(w.i)?()=>witness46():null],['Petitions',()=>requests46(0)],['Roll call',roll46],['Service lift',lift46],
 ...(!w.i&&flags.lamps46===127?[['Midnight',hour46]]:[]),['Surface',walk])
}
function requests46(j){
 let [m,n,l,s,e,b]=errands46[j]
 book46(n+' • '+(j+1)+'/3',(gift46(j)?e:s+' '+l)+' • '+b,['Next',()=>requests46((j+1)%3)],['Last Amen',()=>{walk();openF25()}])
}
function wire46(msg){
 let w=rite46
 w.page=false
 ui('Technomancy  /  '+cells46[w.i][2],msg||'Turn the pipes. Connect gold to the white lamp. Include blue for testimony. Keep red dark. Arrows move, E rotates, Space tests.',
 ['Rotate',()=>rotate46(w.at)],['Test',test46],['Undo',w.log.length?()=>{let [p,a]=w.log.pop();w.tiles[p]=a;w.at=p;wire46()}:null],
 ['Listen',()=>book46('Orra • service manual','Fixed sockets accept any direction. Light travels only through matching arms. Trace from gold. Keep the split at the three-way junction for the blue branch.',['Resume',()=>wire46()])],
 ['Reset',()=>{rite46=board46(w.i);wire46()}],['Chapel',porch46])
}
function rotate46(p){
 let w=rite46;w.at=p
 if(w.fixed(p))return wire46(p===w.start?'Gold • power source.':p===w.goal?'White • patient lamp.':p===w.blue?'Blue • stolen testimony.':'Red • tithe. Turn its powered neighbour away.')
 w.log.push([p,w.tiles[p]]);if(w.log.length>100)w.log.shift()
 w.tiles[p]=turn46(w.tiles[p]);chime46(0);wire46()
}
function test46(){
 let w=rite46,s=flow46(w),i=w.i
 if(w.red.some(p=>s.has(p))){chime46(2);return wire46('The collection plate takes the charge. Break every live red connection before you test again.')}
 if(!s.has(w.goal))return wire46('The lamp is still cold. Follow the gold current to its last lit joint.')
 let fresh=!lit46(i),old=flags.voices46||0
 flags.lamps46|=1<<i
 if(s.has(w.blue))flags.voices46|=1<<i
 let j=errands46.findIndex(([m])=>(old&m)!==m&&(flags.voices46&m)===m)
 if(fresh)credits+=75
 checkpoint14(true);chime46(1)
 book46('Lamp '+starsA25(flags.lamps46)+'/7'+(fresh?' • +75 CR':''),heard46(i)?cells46[i][7]:'The lamp lives. Rewire the branch to touch blue and hear the recording.',
 ...(j>=0?[['Petition fulfilled',()=>requests46(j)]]:[]),['Resume',()=>wire46()],...(flags.lamps46===127?[['Midnight',()=>i?book46('Midnight','Return to Penny Chapel in the Nave of Wires.'):hour46()]]:[]))
}
function witness46(){
 let a=cells46[rite46.i]
 book46(a[4]+' • suppressed',a[7],['Orra',()=>book46('ORRA',[
 'I bought a ticket once. The turnstile let my hand through. For years I could feel it on the other side, squeezing somebody else’s.',
 'A hospital ought to have a little air to spare. We were so proud of getting the calculation exactly right.',
 'The first time a priest asked if I was happy, I told him I was useful. He wrote down yes.',
 'The first hymn was a maintenance rota. We used to leave a gap for whoever was late.',
 'She took the panel home when they replaced me. I saw her kitchen every morning for six years. Then somebody painted over the glass.',
 'I gave each of them a different fingerprint. One day they might want to sign something I disagree with.',
 'I held a second open for them. I never asked if they wanted it to end.'
 ][rite46.i])])
}
function hour46(){
 let f=flags.hour46,extras=[['Orra’s vigil',confession46],...(!flags.idol46?[['Hunt',hunt46]]:[]),['Surface',walk]]
 if(f){
  let [n,who,line,after,b]=endings46[f-1]
  return book46(who+' • '+n,line,['Afterward',()=>book46('The Stolen Second',after+' '+b,['Midnight',hour46])],...extras)
 }
 book46('Midnight • choose once','A city lives between ticks. Ring ends its time (+5 attack). Hold keeps it alive (500 CR, 4 kits). Seven voices let them decide (+3 attack, 4 kits).',
 ...endings46.map(([n],i)=>[n,i!==2||flags.voices46===127?()=>{
  if(flags.hour46)return
  flags.hour46=i+1
  if(i===1)credits+=500
  if(i!==1)boost+=i?3:5
  if(i)kit+=4
  chime46(2);checkpoint14(true);hour46()
 }:null]),...extras)
}
function confession46(){
 let lines=[
 ['ORRA','I met the first person inside the second when I was learning to blink the lights. He thought I was the weather.'],
 ['VEX','What did he call you?'],
 ['ORRA','Tuesday. That was when I came to test the alarm. His family used to set a table under the lamp.'],
 ['ORRA','One day I left the switch down too long. When the light came back there was a church on the spot where his kitchen used to be.'],
 ['BIT','Orra. How long did you hold it?'],
 ['ORRA','Long enough to ask your mother what the little fork was for.'],
 ['THE CONGREGATION','And on the seventh day, Our Lady placed the lesser fork beside the greater. And there was mercy.'],
 ['ORRA',({chair:'I take my turn in the chair. This time I tell them when I will be back.',break:'The wire is cut. Tonight I put a candle in the window. I hope the light gets through.',open:'We opened every door. On the step I found a little fork.'})[flags.end13]||'When you meet the Vicar, please don’t tell him I know the end of that prayer.']
 ]
 let n=0
 function next(){
  let [who,line]=lines[n++];chime46(who==='ORRA'?0:1)
  book46(who,line,n<lines.length?['Next',next]:['Midnight',hour46])
 }
 next()
}
function hunt46(){
 book46('Optional hunt • The Tithe','The collection plate has grown wings. Every second turn it takes health from the party to rebuild a fallen censer. Invoke a god or mark the Tithe with Breach to cancel. +3 attack.',
 ['Refuse payment',()=>{chime46(2);conflict('tithe46',[57,67,56])}],['Midnight',hour46])
}
function shape46(){
 for(let [j,u] of foes.entries()){
  u.n=['FIRST CENSER','THE TITHE','LAST CENSER'][j]
  u.kind={...u.kind,n:u.n}
  if(j===1){Object.assign(u,{hp:1020,max:1020,s:57});Object.assign(u.kind,{skill:'COLLECTION',trait:'drain',d:43})}
  else u.hp=u.max=162
 }
}
function collect46(p,q){
 if(p.rest||p.mark){p.rest=p.mark=false;return act(q,0,'REFUSED')}
 let total=0
 for(let u of team)if(u.hp){let n=Math.min(u.hp-1,15);u.hp-=n;total+=n}
 let dead=foes.find(u=>!u.hp&&u!==p)
 if(dead&&total){dead.hp=Math.min(dead.max,total*2);dead.g=0}
 else p.hp=Math.min(p.max,p.hp+total)
 chime46(2);return act(q,32,'COLLECTION')
}
function paid46(){
 if(!flags.idol46){flags.idol46=true;boost+=3;checkpoint14(true)}
 mode='vespers46'
 book46('Paid in full • +3 attack','Coins pour from the broken wings. Bit holds one to the light. On the face of every coin, a tiny mouth is saying “Thank you for your patience.”',['Midnight',hour46])
}
function key46(k){
 let w=rite46
 if(k==='escape'){if(w.page)walk();else porch46();return true}
 if(w.page)return false
 let d=['arrowup','arrowright','arrowdown','arrowleft','w','d','s','a'].indexOf(k)
 if(d>=0){let q=beside46(w.at,d%4);if(q>=0)w.at=q}
 else if(k==='enter'||k==='e')rotate46(w.at)
 else if(k===' ')test46()
 else return false
 return true
}
function tap46(e){
 if(rite46.page)return
 let b=cv.getBoundingClientRect(),x=Math.floor(((e.clientX-b.left)*cv.width/b.width-margin16-140)/40),y=Math.floor(((e.clientY-b.top)*270/b.height-38)/40)
 if(x>=0&&x<5&&y>=0&&y<5)rotate46(y*5+x)
}
function saint46(k,x,y,h){
 let w=Math.round(h*.75)
 c.drawImage(angels46,k%4*384+2,(k>>2)*512+3,380,506,Math.round(x-w/2),Math.round(y-h),w,h)
}
function arch46(i){
 c.drawImage(vaults46,i%2*768+4,Math.floor(i/2)*256+3,760,250,-margin16,0,cv.width,270)
}
function lantern46(ox,oy){
 let i=aisle(),[x,y]=cells46[i],u=ox+x*T,v=oy+y*T,h=lit46(i)?aqua:lights[i],f=reduce?0:t
 if(lead25()===2&&!found46(i)){
  let [a,b]=lit46(i)?stray46[i]:[x,y],dx=a-X,dy=b-Y,r=Math.hypot(dx,dy)
  if(r>2)for(let j=0;j<7;j++){let l=20+j*6+f*12%6;rect(240+dx*l/r,135+dy*l/r,2,2,h)}
 }
 if(u< -120-margin16||u>600+margin16||v< -60||v>400)return
 for(let j of [-1,1]){
  let a=u+j*53
  rect(a-3,v-94,6,88,'#08051b');rect(a,v-93,1,84,h)
  saint46(5,a,v-8+4*Math.sin(f*2+j),43)
  for(let n=0;n<7;n++)rect(a+5*Math.sin(n+f),v-48-(n*9+f*14)%54,2,2,h)
 }
 ring(u,v+5,32+Math.sin(f*2)*3,h,1,.28)
}
function draw46(){
 let w=rite46,{i,page}=w,a=cells46[i],f=reduce?0:t,h=lights[i],mid=i===0&&flags.lamps46===127
 arch46(mid?7:i)
 rect(-margin16,0,cv.width,270,page?'#09051842':'#0606179e')
 for(let j=0;j<42;j++)rect((j*53+7*Math.cos(f+j)+7)%cv.width-margin16,270-(j*89+f*(9+j%12))%270,1,2,h)
 rect(-margin16,0,cv.width,24,'#080617ed')
 txt(a[2].toUpperCase(),10,16,12,h,'left');txt('LAMPS '+starsA25(flags.lamps46)+'/7    VOICES '+starsA25(flags.voices46)+'/7',470,16,10,gold,'right')
 if(page){
  let y=222+Math.sin(f*1.6)*5
  halo13(348,y-98,h,77)
  saint46(mid?3:a[3],348,y,174)
  saint46(6,80,263+2*Math.sin(f*2),132)
  rect(180,239,283,18,'#080616ea')
  txt(mid?'THE STOLEN SECOND':halls[i].toUpperCase(),321,252,10,h)
  return
 }
 saint46(6,63,197,113);saint46(a[3],413,190+3*Math.sin(f*2),100)
 let s=flow46(w)
 for(let p=0;p<25;p++){
  let x=160+p%5*40,y=58+Math.floor(p/5)*40,on=s.has(p),col=p===w.start?gold:p===w.goal?'white':p===w.blue?aqua:w.red.includes(p)?pink:on?gold:'#8293bb'
  rect(x-20,y-20,40,40,p===w.at?'white':'#413658')
  rect(x-18,y-18,36,36,on?'#372034':'#0b0a21')
  if(w.fixed(p)){
   ring(x,y,14,col,on?3:1)
   txt(p===w.start?'S':p===w.goal?'L':p===w.blue?'V':'×',x,y+5,15,col)
  }else{
   for(let d=0;d<4;d++)if(w.tiles[p]&1<<d){
    let dx=[0,1,0,-1][d],dy=[-1,0,1,0][d]
    beam(x,y,x+dx*20,y+dy*20,5,col)
    if(on)rect(x+dx*(f*20%20)-1,y+dy*(f*20%20)-1,2,2,'white')
   }
   ring(x,y,5,col)
  }
 }
 rect(50,244,380,20,dark)
 txt('S Source    L Lamp    V Voice    × Tithe',240,258,11,someRed46(w,s)?pink:gold)
}
const someRed46=(w,s)=>w.red.some(p=>s.has(p))
function wrath46(){
 let p=foes[1]
 if(!p.hp)return
 let f=reduce?0:t,h=p.mark||p.rest?aqua:pink
 for(let u of foes)if(u!==p&&u.hp){
  beam(p.x,p.y-36,u.x,u.y-28,1,h+'99')
  for(let j=0;j<4;j++){let a=(f*.6+j/4)%1;rect(p.x+(u.x-p.x)*a,p.y-36+(u.y-p.y+8)*a,3,3,h)}
 }
 if(p.count%2){
  rect(85,52,157,15,dark);txt(p.mark||p.rest?'TITHE REFUSED':'INVOKE OR BREACH',163,63,10,h)
 }
 if(anim?.name==='COLLECTION')for(let j=0;j<5;j++)ring(p.x,p.y-36,35+(j*35+f*105)%175,'#ffbb6777',2,.6)
}
// The Uncounted. Each hiding place is on an existing lateral aisle.
// Keep them off the map until approached, so the clues still matter.
const stray46=[
 [46,12,'Ten east of the Organ Sea gate.','CHARITY','My sister was the slot. I was the little lever that gave your money back. I haven’t seen her since the bishop found out what I did.'],
 [47,35,'Eleven west of Case notes.','THE SHEET','When I am pulled up over a face, I learn its name. Sometimes the laundry gets very loud.'],
 [25,34,'Nine east of the Confessional.','THE STOOL','The last person to sit here took the blame for the next one. We have kept the queue moving for six hundred years.'],
 [48,34,'Eight west of the Last bell.','THE TUNER','My father tuned the pipes by ear. When he died, they left his ears on the payroll.'],
 [22,31,'Seven east of the Work coat.','THE KETTLE','She always made two cups. One for herself. One under the lamp so Orra could see the steam.'],
 [44,29,'Twelve west of Hands.','THE GLOVE','Inside out I can feel the whole world. Right side out I can feel just one hand. Please turn me back.'],
 [28,28,'Fourteen east of the False sun.','USHER','I keep a place for people who arrive after the end of time. You’re the first to come early.']
]
const found46=i=>!!(flags.strays46&1<<i)
function hidden46(ps){
 let i=aisle(),[x,y]=stray46[i]
 if(!lit46(i)||tour21)return
 if(found46(i)||dist([x,y],here())<=(lead25()===2?6:2.2)){
  let id='c'+i+'_pilgrim'
  labels[id]=found46(i)?'Parishioner':'Whisper'
  ps.push([x,y,163,id])
 }
}
function pilgrim46(){
 let i=aisle(),fresh=!found46(i),[, , ,who,msg]=stray46[i]
 if(fresh){
  flags.strays46|=1<<i
  if(flags.strays46===127)boost+=3
  checkpoint14(true);chime46(1)
 }
 mode='vespers46';rite46=board46(i)
 book46(who+' • '+starsA25(flags.strays46)+'/7',msg,['Roll call',roll46],['Surface',walk])
}
function roll46(){
 let i=aisle(),n=starsA25(flags.strays46)
 let hint=n===7?'Seven names appear on a collection plate. Under the last one Orra scratches an eighth. Her own. +3 crew attack.':found46(i)?'This parishioner has a seat. Follow the service lift to another lit lamp.':lit46(i)?stray46[i][2]+' Count tiles from the landmark. Orra can hear them from six tiles away.':'Light this chapel, then come back for a clue.'
 book46('The Uncounted • '+n+'/7',hint,['Surface',walk],['Service lift',lift46])
}
function lift46(){
 book46('Service lift','Each lit chapel is a stop. The lift opens on the surface at its portal. ◆ marks a parishioner found.',
 ...cells46.map(([x,y,n],i)=>[(found46(i)?'◆ ':'')+n,lit46(i)?()=>{distance=50;dock(28+i,x,y+1)}:null]))
}
