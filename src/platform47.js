// The Passenger Who Stayed • six pairs of memories beneath Pier Nine
const halls47=stage30(new Image(),'{{assets/after47.webp}}')
const props47=stage30(new Image(),'{{assets/punch47.webp}}')
// Start at S, finish on X. Pick up the folded note on either journey.
const loops47=[
 [28,44,'Underpass',
 ['S..#....X','.#...##..','...#...#.','.#.##....','...B..#..'],
 ['S#...#..X','...#...#.','.#..##...','..#....#.','....#....'],
 'SENNA','My first day on the platform. A little girl was afraid of the tunnel. I took the dark out of it for her.',
 'OTHER SENNA','I remember the walk home. I could feel the tunnel stretching behind my eyes. Every time I blinked, another train went through.',
 'I kept her ticket. On the back she drew a man holding the night in his hands. He looks so pleased with himself.'],
 [22,26,'Punch Room',
 ['..#...#.X','.#..#...#','..B##.#..','.#....##.','S..##....'],
 ['....#...X','###...##.','..#.#....','.#..###..','S..#.....'],
 'FOREMAN','You can clock out as soon as the man taking over knows everything you know. Put your forehead against the brass.',
 'SENNA','My instructor said, “Leave out the things you do at home.” I didn’t understand. She made me practise forgetting my birthday.',
 'I got a card at work the next day. Inside, in my own handwriting, it said I hope they gave you the day off.'],
 [50,26,'Line Zero',
 ['X..#....S','##...##.#','...#..#..','.#..B..#.','...#.#...'],
 ['X#......S','.#.###.#.','...#...#.','##...##..','.........'],
 'CALLER','I’m the woman who taught you how to put a frightened passenger on hold. I need to know how to get off.',
 'BIT','This switchboard has no outgoing wires. All those calls go straight back into the little bones of his ear.',
 'I called my mother every Friday. She died on a Tuesday. The next Friday the woman on hold picked up and asked how my week had been.'],
 [22,20,'Back Seat',
 ['...#....S','.#.#.##.#','.#...#B..','..##.#.##','X....#...'],
 ['....#...S','##..#.#.#','......#..','..###.##.','X....#...'],
 'VEX','There’s a hole worn through the upholstery where I sat. You said I only made this journey once.',
 'OTHER SENNA','You did. After you left I sat in your seat. I wanted to see what I looked like when I told you it was all going to be fine.',
 'On the sixteenth try I believed him. I leaned forward to tell him he could stop. All I saw in the mirror was the back of my head.'],
 [50,12,'Dead Letter',
 ['....X....','.##.#.##.','..#.#..B.','.#..###..','...#S....'],
 ['....X....','.#.###.#.','.#....#..','..###.#.#','....S....'],
 'INSPECTOR','All unclaimed thoughts will be returned to their owners. Please stand behind the yellow line. This includes thoughts you have not had yet.',
 'SENNA','I found a thought in my pocket. “I wish he’d never come back.” I could have lived with it being his. I checked the label three times.',
 'Under my name there was a little box marked DELIVERED. I could see his thumbprint in it.'],
 [22,32,'Third Cup',
 ['S...#...X','.#..#.#.#','.#.##.#..','..B....#.','##..##...'],
 ['S#....#.X','.#.##.#..','...#..##.','##.#.#...','...#...#.'],
 'OTHER SENNA','When I couldn’t remember what tea tasted like I started making a third cup. I used to watch the milk spread through it.',
 'KETTLE','I have boiled for him 10,957 times. I have never once seen him lift a cup. He is waiting for the sound of a key.',
 'He made a key out of a spoon. For years, whenever I felt something turning in my chest, I thought it was guilt.']
]
loops47.forEach(([x,y,n],i)=>{
 points[35+i].unshift([x,y,164,'m'+i+'_booth'])
 labels['m'+i+'_booth']=n
})
const errands47=[
 [3,'The birthday shift','Underpass + Punch Room','Senna folds the girl’s drawing into a birthday card. For once he leaves the address blank.','Anchor +18 damage'],
 [12,'Please hold','Line Zero + Back Seat','Bit finds the woman a seat up front. She asks if the meter is running. “Madam, we are stealing this taxi from the very concept of time.”','3 mist + 200 CR'],
 [48,'A table for three','Dead Letter + Third Cup','A spoon turns in the lock. The thought sits down at the table. Nobody asks it to leave.','4 kits + 2 crew attack']
]
const replies47=[
 ['Give it back','SENNA','I hand him the night I took out of the tunnel. He folds it once, then again. He puts it in his pocket. “For the walk home,” he says.','+4 attack'],
 ['Let it go','VEX','The doors open. For a second every person on the train remembers being the same little girl. Then she gets off, and the train is empty.','6 kits + 400 CR'],
 ['Ask her','PASSENGER','I didn’t ask you to take the dark away. I asked if you would walk with me. You can put it down now. I know the way.','+4 attack + 6 kits']
]
const done47=(i,f=flags)=>!!(f.sync47&1<<i),paper47=(i,f=flags)=>!!(f.paper47&1<<i)
const pair47=(j,f=flags)=>(f.paper47&errands47[j][0])===errands47[j][0]
function valid47(f){
 if('trace47' in f&&(!Number.isInteger(f.trace47)||f.trace47<0||f.trace47>4095||loops47.some((_,i)=>trace47(i,f)&&!done47(i,f))))return false
 for(let k of ['sync47','paper47'])if(k in f&&(!Number.isInteger(f[k])||f[k]<0||f[k]>63))return false
 if(f.paper47&~f.sync47)return false
 if('reply47' in f&&(![1,2,3].includes(f.reply47)||f.sync47!==63||f.reply47===3&&f.paper47!==63))return false
 return !('punch47' in f)||f.punch47===true&&f.sync47===63
}
function notes47(card){
 card('People without shadows',pier15()?leads47():'After a sync, follow the Rain and Copper traces in that district.',loops47.filter((_,i)=>trace47(i)===3).length+'/6 REUNITED')
 card('The Passenger Who Stayed',flags.reply47?replies47[flags.reply47-1][2]:'Find a booth in each district. Match both exits on the same beat. Return to Underpass with all six. Six paper boats open a third reply.',starsA25(flags.sync47)+'/6 SYNCS')
 loops47.forEach(([x,y,n],i)=>card(n,districts15[i]+' • '+x+', '+y+' • '+(paper47(i)?loops47[i][9]:done47(i)?'Replay and take the gold boat in Rain.':'Record one side. Walk the other.'),paper47(i)?'FOUND':'PIER NINE'))
 errands47.forEach(([mask,n,l,s,b],j)=>card(n,pair47(j)?s+' '+b:'Collect both boats • '+l,pair47(j)?'RETURNED':'LOST PROPERTY'))
}
let echo47
const dirs47=[-9,1,9,-1,0]
function grid47(w,side){return loops47[w.i][3+side].join('')}
function room47(){
 let i=room15()
 mode='echo47';keys={};path=[];focusTarget=null
 echo47={i,page:true,side:+copper15(),line:[],walk:[],replay:false}
 noise47(2)
 if(!i&&flags.sync47===63)return platform47()
 hub47()
}
function noise47(j){
 if(!fx||!context())return
 swoop([440,650,122][j],j===2?20:80,j===2?1.4:.18,.045)
 if(j===2)swoop(132,23,1.7,.04,.11,'triangle')
}
function show47(n,msg,...opts){
 echo47.page=true
 ui(n,msg,...opts,['Booth',hub47])
}
function hub47(){
 let w=echo47,a=loops47[w.i]
 w.page=true
 ui(a[2]+' • '+(done47(w.i)?'Restored':'Broken tape'),'Record your route in one memory. Walk the other in exactly as many beats. The gold paper boat in Rain holds an optional letter.',
 ['Rain',()=>listen47(0)],['Copper',()=>listen47(1)],['Record',()=>begin47(w.side)],['Lost property',()=>jobs47(0)],['Traces',()=>show47('People without shadows',leads47(),['Surface',walk])],
 ['Letter',paper47(w.i)?()=>show47('SENNA',a[9]):null],['Third Voice',()=>{walk();openP25()}],...(!w.i&&flags.sync47===63?[['Last train',platform47]]:[]),['Surface',walk])
}
function listen47(side){
 let a=loops47[echo47.i]
 echo47.side=side
 show47(a[5+side*2]+' • '+(side?'COPPER':'RAIN'),a[6+side*2],['Other ear',()=>listen47(1-side)],['Record here',()=>begin47(side)])
}
function jobs47(j){
 let [,n,l,s,b]=errands47[j]
 show47(n+' • '+(j+1)+'/3',(pair47(j)?s:'Bring both boats to the exit. '+l)+' • '+b,['Next',()=>jobs47((j+1)%3)])
}
function begin47(side){
 let w=echo47
 Object.assign(w,{side,line:[grid47(w,side).indexOf('S')],walk:[],replay:false})
 play47()
}
function run47(){
 let w=echo47
 w.walk=[grid47(w,1-w.side).indexOf('S')];w.replay=true;play47()
}
function finish47(w){
 let i=w.i,boat=(w.side?w.walk:w.line).includes(grid47(w,0).indexOf('B')),fresh=!done47(i),prev=flags.paper47||0
 flags.sync47|=1<<i
 if(boat)flags.paper47|=1<<i
 if(fresh)credits+=90
 let j=errands47.findIndex(([mask])=>(prev&mask)!==mask&&(flags.paper47&mask)===mask)
 if(j===1){smoke+=3;credits+=200}
 if(j===2){kit+=4;boost+=2}
 noise47(1);checkpoint14(true)
 show47('Sync '+starsA25(flags.sync47)+'/6'+(fresh?' • +90 CR':''),boat?loops47[i][9]:'Two doors click. Replay with the boat in Rain for a letter. Follow Senna’s pulse outside to find a passenger.',
 ...(j>=0?[['Returned',()=>jobs47(j)]]:[]),['Traces',()=>show47('People without shadows',leads47(),['Surface',walk])],['Other ear',()=>listen47(1-w.side)],...(flags.sync47===63?[['Last train',()=>i?show47('Last train','Return to Underpass on Platform Zero.'):platform47()]]:[]))
}
function advance47(d){
 let w=echo47,z=w.replay?1-w.side:w.side,a=w.replay?w.walk:w.line,g=grid47(w,z),p=a.at(-1),q=p+dirs47[d]
 if(!g[q]||g[q]==='#'||Math.abs(q%9-p%9)>1)return play47('A wall. No beat spent.')
 if(!w.replay&&a.length>=41)return play47('Tape full. Undo a few beats or record again.')
 a.push(q);noise47(d===4?1:0)
 if(w.replay&&a.length===w.line.length){
  if(g[q]==='X')return finish47(w)
  noise47(2)
  return show47('Out of step','The other door closes. Something walks the last few steps in your shoes. Wait on the exit if you arrive early. Record a longer route if you need more time.',
   ['Retry walk',run47],['Record again',()=>begin47(w.side)],['Extend tape',()=>{w.replay=false;play47()}])
 }
 play47()
}
function play47(msg){
 let w=echo47,a=w.replay?w.walk:w.line,z=w.replay?1-w.side:w.side,ready=grid47(w,z)[a.at(-1)]==='X'
 w.page=false
 ui((w.replay?'PLAY • ':'REC • ')+(z?'Copper':'Rain')+' • '+(a.length-1)+(w.replay?' / '+(w.line.length-1):' / 40'),
 msg||(w.replay?'Meet your recording at X on the final beat. Wait on X if early.':'Reach X. Add waits to give your other self time, then press Play. Tap a direction or use WASD.'),
 ['Wait',()=>advance47(4)],[w.replay?'Retry walk':'Play',w.replay?run47:ready?run47:null],
 ['Undo',a.length>1?()=>{a.pop();play47()}:null],['Record again',()=>begin47(w.side)],['Hint',hint47],['Booth',hub47])
}
function hint47(){
 let w=echo47
 show47('Senna • two sets of keys','You control the bright figure. Gold is the letter. White is the exit. Record extra waits at X so your second walk fits. You can also start in the other memory.',
 ['Resume',()=>play47()],['Other side',()=>begin47(1-w.side)])
}
function key47(k){
 let w=echo47
 if(k==='escape'){if(w.page)walk();else hub47();return true}
 if(w.page)return false
 let d=['arrowup','arrowright','arrowdown','arrowleft','w','d','s','a'].indexOf(k)
 if(d>=0)advance47(d%4)
 else if(k===' ')advance47(4)
 else if(k==='e'||k==='enter')$('nav').children[1].click()
 else if(k==='z')$('nav').children[2].click()
 else return false
 return true
}
function tap47(e){
 let w=echo47
 if(w.page)return
 let b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*cv.width/b.width-margin16,y=(e.clientY-b.top)*270/b.height
 let a=w.replay?w.walk:w.line,p=a.at(-1),z=w.replay?1-w.side:w.side
 let dx=Math.round((x-36-z*231)/22)-p%9,dy=Math.round((y-101)/25)-Math.floor(p/9)
 if(x<25+z*231||x>223+z*231||y<82||y>218)return
 advance47(!dx&&!dy?4:Math.abs(dx)>Math.abs(dy)?dx>0?1:3:dy>0?2:0)
}
function platform47(){
 let n=flags.reply47,more=[['Night school',school47],...(!flags.punch47?[['Hunt',hunt47]]:[]),['Surface',walk]]
 if(n){
  let [title,who,line,b]=replies47[n-1]
  return show47(who+' • '+title,line+' '+b,...more)
 }
 show47('Last train • choose once','What should become of the fear Senna took? Give back (+4 attack), release (6 kits, 400 CR), or ask the passenger (all boats, +4 attack and 6 kits).',
 ...replies47.map(([s],i)=>[s,i===2&&flags.paper47!==63?null:()=>{
  if(flags.reply47)return
  flags.reply47=i+1
  if(i!==1)boost+=4
  if(i)kit+=6
  if(i===1)credits+=400
  checkpoint14(true);noise47(2);platform47()
 }]),...more)
}
function school47(){
 let n=0,lines=[
 ['VEX','Who taught you to go inside somebody’s head?'],
 ['SENNA','The man who punched tickets. He put a penny under one of three cups. I had to tell him which one.'],
 ['SENNA','After a week I could tell him where he thought it was. After a month I could make him think it was under any cup I liked.'],
 ['VEX','And the penny?'],
 ['SENNA','There never was one. That was the exam.'],
 ['OTHER SENNA','There was. You swallowed it. He made you forget the taste so you could keep working.'],
 ['BIT','Senna, look at me. How many fingers am I holding up?'],
 ['SENNA','Three.'],
 ['BIT','I have two. On this hand I have two.'],
 ['SENNA',({rain:'We close our eyes together. When we open them again, Bit has two fingers. We miss the third.',stay:'The operator on duty answers on the first ring. I ask him to check his mouth.',both:'Eleven takes my hand. He turns it over. There is a copper penny in each of our palms.'})[flags.end15]||'I run my tongue along the back of my teeth. It tastes like hot pennies.']
 ]
 function next(){
  let [s,l]=lines[n++];noise47(s==='SENNA'?0:1)
  show47(s+'  /  Night school',l,n<lines.length?['Next',next]:['Last train',platform47])
 }
 next()
}
function hunt47(){
 show47('The Inspector • optional hunt','He memorises his health. Every second turn he rewinds the damage and your gauges. Use Anchor to erase the snapshot or destroy both ticket moths. Reward • +3 attack.',
 ['Show tickets',()=>{noise47(2);conflict('mindFare',[75,80,75])}],['Last train',platform47])
}
function inspector47(){
 foes.forEach((f,i)=>{
  f.n=i===1?'INSPECTOR':'FARE '+(i===0?'A':'B')
  f.kind={...f.kind,n:f.n}
  if(i===1)Object.assign(f.kind,{skill:'PUNCH OUT',d:46})
 })
}
function punch47(p,q){
 let live=foes[0].hp||foes[2].hp
 if(p.anchored){p.anchored=false;p.last47=0;return act(q,0,'LOST TICKET')}
 if(live){
  p.hp=Math.max(p.hp,p.last47||p.hp)
  for(let u of team)if(u.hp)u.g=Math.max(0,u.g-45)
 }
 p.last47=0;noise47(2)
 act(q,live?41:29,'PUNCH OUT')
}
function receipt47(){
 mode='echo47'
 if(!flags.punch47){flags.punch47=true;boost+=3;checkpoint14(true)}
 show47('Inspection complete • +3 attack','The punch drops out of his sleeve. Senna picks it up. Every hole it makes is the exact shape of a little boy standing perfectly still.',['Last train',platform47])
}
function prop47(k,x,y,h){
 let w=Math.round(h*.75)
 c.drawImage(props47,k%4*384+2,(k>>2)*512+3,380,506,Math.round(x-w/2),Math.round(y-h),w,h)
}
function scene47(i){
 c.drawImage(halls47,i%2*768+3,Math.floor(i/2)*1024/3+3,762,335,-margin16,0,cv.width,270)
}
function field47(ox,oy){
 let i=room15(),[u,v]=loops47[i],x=ox+u*T,y=oy+v*T,h=hue15(),f=reduce?0:t
 if(lead25()===3&&(!done47(i)||!seek47(i)[3])){
  let [tx,ty]=done47(i)?seek47(i):[u,v],dx=tx-X,dy=ty-Y,d=Math.hypot(dx,dy)
  if(d>2)for(let j=0;j<5;j++){
   let r=22+7*j+f*10%7
   rect(240+dx*r/d,135+dy*r/d,2,2,h)
  }
 }
 if(x< -100-margin16||x>580+margin16||y< -50||y>390)return
 for(let j of [-1,1]){
  c.save();c.globalAlpha=j===(copper15()?1:-1)?.85:.35
  prop47(j===1?1:0,x+52*j,y+10,50);c.restore()
 }
 if(done47(i))prop47(paper47(i)?7:6,x+29,y+8+2*Math.sin(f*3),26)
 ring(x,y+5,29+Math.sin(f*3)*3,h,1,.24)
}
function draw47(){
 let w=echo47,{i,side,line,replay,page}=w,a=loops47[i],f=reduce?0:t,last=!i&&flags.sync47===63
 scene47(last&&page?4:i)
 rect(-margin16,0,cv.width,270,page?'#06091a36':'#03061985')
 for(let j=0;j<52;j++)rect((j*53+5*Math.sin(f+j)+5)%cv.width-margin16,(j*71+f*(36+j%8))%270,1,j%3?2:5,'#d8eaff60')
 rect(-margin16,0,cv.width,23,'#070c20ee')
 txt(a[2].toUpperCase(),9,16,12,hue15(),'left')
 txt('SYNC '+starsA25(flags.sync47)+'/6    BOATS '+starsA25(flags.paper47)+'/6',470,16,10,gold,'right')
 if(page){
  let b=reduce?0:Math.sin(f*2)*2
  prop47(0,84,255+b,159)
  c.save();c.globalAlpha=.75+.18*Math.sin(f*2)
  prop47(last?2:1,393,249-b,last?189:159)
  c.restore()
  if(!reduce&&Math.sin(f*2.1)>.91)for(let j=0;j<9;j++)rect(319+Math.sin(j+f)*13,122+j*9,135,2,'#fa695849')
  prop47(paper47(i)?7:i===2?5:6,239,249,56)
  return
 }
 let phase=replay?1-side:side,beat=(replay?w.walk:line).length-1
 for(let z=0;z<2;z++){
  let g=grid47(w,z),h=z?'#ff9e72':'#89faff',pl=z===phase,seq=z===side?line:w.walk,pos=seq[beat]??g.indexOf('S')
  let x0=36+z*231
  rect(x0-15,54,207,165,pl?h:'#49566f')
  rect(x0-13,56,203,161,'#050a1bf5')
  txt((z?'COPPER':'RAIN')+'  /  '+(pl?'YOU':replay?'ECHO':'PREVIEW'),x0+88,74,11,pl?h:'white')
  for(let p=0;p<45;p++){
   let x=x0+p%9*22,y=101+Math.floor(p/9)*25
   if(g[p]==='#'){rect(x-10,y-12,20,23,'#141326');rect(x-10,y-11,20,3,'#30304a');continue}
   rect(x-10,y-12,20,23,z?'#41242b':'#132e47')
   if(seq.slice(0,beat+1).includes(p))rect(x-2,y-2,4,4,h)
   if(g[p]==='X'){ring(x,y,9,'white',1);txt('X',x,y+4,11,'white')}
   if(g[p]==='B')prop47(7,x,y+13,26)
  }
  let px=x0+pos%9*22,py=101+Math.floor(pos/9)*25
  ring(px,py+5,10,pl?'white':h,2,.5)
  prop47(pl?0:1,px,py+9,30)
 }
 rect(55,229,370,23,dark)
 txt(replay?'PLAYBACK   '+beat+' / '+(line.length-1)+'   •   '+(line.length-1-beat)+' LEFT':'RECORD   '+beat+' / 40    •    SPACE TO WAIT',240,244,11,gold)
}
// Rain keeps the witness. Copper keeps the shadow. Either can be found first.
const ghosts47=[
 [[22,12],[50,32],'The porter','Every night I take an empty suitcase home. Every morning I wake up inside it.','I carry his dreams to work. I keep the little ones in the side pocket.','He opens the case. A whole summer comes out. For a moment you can smell cut grass under the platform.'],
 [[14,20],[57,44],'The apprentice','My father said never put my hand inside a moving clock. I was trying to get his out.','I can see the platform through the gaps in the gears. He has his father’s hands now.','They shake hands. For eleven minutes, every clock in the city shows two entirely reasonable times.'],
 [[22,44],[56,20],'The night nurse','I left the phone off the hook so he could hear us breathing. He said it helped.','I played the breathing back to the ward when it got quiet. None of us knew whose lungs we were using.','Somebody takes a breath without waiting for the click. The rest of the ward follows.'],
 [[50,44],[14,20],'The passenger','I got out here yesterday. The driver didn’t see me. He’s still looking for somewhere safe to stop.','I saw her get out. I just wanted to hear her say goodbye again.','She leans down to the window. “See you tomorrow.” The driver puts the cab in gear.'],
 [[22,26],[50,44],'The cleaner','I’ve been mopping around a pair of shoes since the last train left. There is a man above them if you look in the bucket.','If she pours away the water, I think I’ll go with it.','She tips the bucket carefully into his shoes. A wet man walks home in his socks.'],
 [[50,26],[14,44],'The relief cook','I kept his supper warm for the first ten years. After that I started setting a place for the hunger.','He used to thank me for the soup. I wish I’d known there was somebody on the other side of the hatch.','Two hands reach through the hatch at once. They stay like that until the soup gets cold.']
]
const trace47=(i,f=flags)=>((f.trace47||0)>>(2*i))&3
function seek47(i=room15()){
 let z=+copper15(),[x,y]=ghosts47[i][z]
 return [x,y,z,!!(trace47(i)&1<<z)]
}
function shadows47(ps){
 let i=room15()
 if(tour21||!done47(i))return
 let [x,y,z,seen]=seek47()
 if(seen||dist(here(),[x,y])<=(lead25()===3?6:2)){
  let id='m'+i+'_stray'
  labels[id]=trace47(i)===3?'Reunited':z?'Shadow':'Witness'
  ps.push([x,y,165,id])
 }
}
function leads47(){
 let i=room15(),[x,y,z,seen]=seek47(),[u,v]=ghosts47[i][1-z]
 return !done47(i)?'Synchronise the booth here to hear a passenger.':trace47(i)===3?ghosts47[i][5]:seen?'Shift to '+(z?'Rain':'Copper')+' with R, then search near '+u+', '+v+'.':'Follow the pulse in '+(z?'Copper':'Rain')+' to '+x+', '+y+'. Senna senses a passenger six tiles away.'
}
function find47(){
 let i=room15(),z=+copper15(),g=ghosts47[i],old=trace47(i)
 flags.trace47|=1<<(i*2+z)
 let both=trace47(i)===3
 if(old!==3&&both){kit++;if(flags.trace47===4095)boost+=4}
 checkpoint14(true);noise47(2)
 mode='echo47';echo47={i,page:true,side:z,line:[],walk:[],replay:false}
 show47(g[2]+' • '+(z?'Copper':'Rain'),g[3+z],[both?'Reunion':'Trace',()=>show47(g[2],leads47()+(both?(flags.trace47===4095?' • All six found. +4 attack.':' • +1 kit.'):' '),['Surface',walk])],['Surface',walk])
}
