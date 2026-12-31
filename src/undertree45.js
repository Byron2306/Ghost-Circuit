// The Forty • six roots under the existing Orchard routes
const below45=stage30(new Image(),'{{assets/undertree45.webp}}')
const skins45=stage30(new Image(),'{{assets/shed45.webp}}')
// Surface, chamber, port recording, starboard recording, lock, notes, answer, memory.
const roots45=[
 [25,40,'Cinder Reef',
 'A nameplate in volcanic glass. MERCY OF SMALL THINGS. A brass arrow points from the anchor to the flame.',
 'The anchor chain runs through the keel. A bell is welded to its end. Ring only after ignition.',
 'Rebuild the launch order.',['Flame','Bell','Anchor'],'201',
 'KESH  /  I know the taste of that ship. They used to let me listen to the onions hitting the pan. I thought that was the sound of people getting warm.'],
 [23,22,'Diving Bells',
 'A diver scratched her descent on the inside of a lung. Begin at the surface. Sound the thin bell at two fathoms. The cracked one hangs four deeper.',
 'The drowned bell is eight fathoms down. Air bubbles descend in long strings. Each contains the same tiny screaming star.',
 'Retrace the bells from deepest to shallowest.',['Cracked','Thin','Drowned'],'201',
 'DIVER  /  Rescue Control, the ground is repeating our distress call. I stopped transmitting six minutes ago. The last sentence was something I was only thinking.'],
 [50,23,'Molting Sea',
 'Three husks float in brine. The pilot hatched before the cook. The medic was still sealed when the cook cut the lights.',
 'Emergency recall packs the youngest first. The medic’s empty shell has a pulse. Bit quietly turns his own pulse off.',
 'Load the shells in recall order.',['Cook','Medic','Pilot'],'102',
 'KESH  /  The medic asked me how many bodies I could make. I asked how many she wanted. She said, “One. Mine. Please stop making the others.”'],
 [18,22,'Larynx Array',
 'A rescue beacon sends LIGHT, ASH, BONE. The reflected signal comes back in reverse order.',
 'On the return trip light turns to bone. Bone turns to ash. Ash turns to light. The signal is older than its source by nine billion years.',
 'Play the reflected signal. Reverse first, then change each sign.',['Ash','Bone','Light'],'021',
 'CAPTAIN  /  All boats, cut engines. It is a trap. Mercy will stay on approach. There’s somebody down there trying to warn us between the words.'],
 [50,37,'Second Cradle',
 'Five cup rings around an empty bed. The first cup held tea. Each following cup alternates milk and tea.',
 'Someone drank cups two and four. On the underside of the bed, a note. “Please set those two again, then pour the last cup.”',
 'Refill cups two, four and five. Repeats allowed.',['Water','Tea','Milk'],'221',
 'KESH  /  She came every evening. Once, she spoke to the earth beside me instead. I was so jealous I grew a little further sideways.'],
 [23,18,'Far Palate',
 'The observation port shows three stars going out. White first. Then blue. Then red. The glass feels soft against your forehead.',
 'The pupil on the far side closes in reverse. The middle star never opens again. Touch the first survivor twice, then the other.',
 'Follow the closing pupil. Skip the blind star.',['Red','White','Blue'],'001',
 'KESH  /  I made the warning with the muscles that were trying to eat them. One pilot heard it. She flew closer so I could whisper. I swallowed the microphone.']
]
// Five rows. Dots are open, + and - admit opposite phases. The eater patrols row three.
const floors45=[
 ['..-.....+..','.#.#...#.#.','...-.+.-...','.#..#.#..#.','..-..S..+..'],
 ['...#...#...','.#-..+..-#.','.+..#.#..+.','##.#...#.##','...-.S.+...'],
 ['..-..+..-..','.#.#.#.#.#.','..+.....+..','#..#.-.#..#','..#..S..#..'],
 ['.#.......#.','...##-##...','#+...+...-#','...##.##...','.#.-.S.+.#.'],
 ['..+.....-..','#..#.#.#...','.-..#+#..+.','..##...##..','....-S+....'],
 ['...-.+.-...','.#.#####.#.','.#..-..+.#.','..+##.##-..','.#...S...#.']
]
roots45.forEach(([x,y,n],i)=>{
 points[22+i].unshift([x,y,161,'o_deep'+i])
 labels['o_deep'+i]=n
})
const seals45=(i,f=flags)=>(f.reels45||0)>>(i*2)&3
const saved45=(i,f=flags)=>!!(f.mercy45&1<<i)
const brood45=(i,f=flags)=>!!(f.young45&1<<i)
const spoils45=[
 [9,'Last supper','Cinder Reef + Larynx Array','The missing cook leaves a hot pan on the step. The onions are still hissing.','3 medkits'],
 [6,'Pressure suit','Diving Bells + Molting Sea','The diver’s suit walks down the beach. Something gets out at the waterline. The suit walks on.','2 smoke'],
 [48,'A place at tea','Second Cradle + Far Palate','A third cup appears. The surface of the tea curves inward, as if someone in a very deep well is drinking it.','350 credits']
]
const choice45=[
 ['Send the tape','The forty crews hear the warning at last. For eleven seconds the entire sky fills with reversing lights. One stays.','KESH  /  She knew. I wanted that to make it easier.','+4 crew attack'],
 ['Keep vigil','You sit beside the receiver until its terrible breathing slows. The last voice asks if the onions are ready.','KESH  /  I tell her they need another minute. We give her as many minutes as we can.','+5 medkits and 3 smoke'],
 ['Turn it over','Six hatchlings lift the recorder. Underneath, a window. On the other side a forest of upside-down ships is trying to put down roots.','CAPTAIN  /  Permission to come aboard? We’ve been keeping your side of the sky dark so it wouldn’t see you.','+4 crew attack and 5 medkits']
]
let dive45
function check45(f){
 if('watch45' in f&&(f.watch45!==true||f.mercy45!==63))return false
 for(let [k,m] of [['reels45',4095],['mercy45',63],['young45',63],['wake45',3]]){
  if(k in f&&(!Number.isInteger(f[k])||f[k]<0||f[k]>m))return false
 }
 for(let i=0;i<6;i++)if(saved45(i,f)&&seals45(i,f)!==3)return false
 return !('wake45' in f)||f.wake45>0&&f.mercy45===63&&(f.wake45!==3||f.young45===63)
}
function log45(card){
 card('Mercy of Small Things',flags.wake45?choice45[flags.wake45-1][1]:'Find two recordings per root and play the three signs at the altar. Return to Cinder Reef with six memories. Rescue all six young for another choice.','THE FORTY')
 roots45.forEach(([x,y,n],i)=>card(n,dir12[i]+' • '+x+', '+y+' • '+(saved45(i)?roots45[i][8]:starsA25(seals45(i))+'/2 tapes'),brood45(i)?'RESCUED':'HATCHLING'))
 for(let [mask,n,l,s] of spoils45)card(n,(flags.mercy45&mask)===mask?s:l,(flags.mercy45&mask)===mask?'DONE':'SALVAGE')
}
function sound45(a=0){
 if(!fx||!context())return
 if(a===3){swoop(145,23,1.2,.08);swoop(157,27,1.5,.05,.08,'triangle');return}
 swoop(78+a*48,41+a*28,.58,.06);swoop(310+a*192,308+a*188,.39,.018,.06)
}
function down45(){
 let i=grove()
 mode='burrow45';keys={};path=[];focusTarget=null
 dive45={i,x:5,y:4,beat:0,scan:false,seq:'',cargo:false,page:false}
 sound45(3)
 if(i===0&&flags.mercy45===63)return wake45()
 den45('Tap a direction or use WASD. Find both shells and the altar above. Bring the gold grub to the gate below. Wait to switch colours. Avoid the hunter.')
}
const beast45=w=>1+Math.abs(8-w.beat%16)
function cell45(i,x,y){
 if(x===5&&y===4)return 'Gate'
 if(x===5&&y===0)return 'Altar'
 if(y===0&&(x===0||x===10))return x?'Right shell':'Left shell'
 if(y===1&&x===(i%2?0:10))return 'Young'
 return ''
}
function den45(msg){
 let w=dive45,k=cell45(w.i,w.x,w.y)
 w.page=false
 ui(roots45[w.i][2]+'  /  '+(w.cargo?'Carrying young':starsA25(seals45(w.i))+'/2 shells')+'  •  '+(w.beat%2?'Violet':'Amber'),
 msg||'Move one step or wait to flip the tide. Cross a gate in its shown colour. Avoid the hunter and its next red mark. Sense reveals the trail.',
 [k||'Inspect',k?touch45:null],['Wait',()=>step45(4)],['Sense',sense45],['Records',records45],['Surface',walk])
}
function leaf45(n,msg,...opts){
 dive45.page=true
 ui(n,msg,...opts,['Back',()=>den45()])
}
function sense45(){
 let w=dive45
 w.scan=!w.scan;sound45(1)
 den45(w.scan?'Kesh smells the next three hunter positions. It hunts through walls. A cross marks a closed tide gate. The gold bundle needs a ride home.':'The smell of hot onions fades.')
}
function step45(d){
 let w=dive45,{i,x,y}=w,u=x+[0,1,0,-1,0][d],v=y+[-1,0,1,0,0][d],a=floors45[i][v]?.[u]
 if(!a||a==='#')return den45('Solid chitin. Follow the threads between cells.')
 if(d!==4&&(a==='+'&&w.beat%2||a==='-'&&!(w.beat%2)))return den45('Closed. Wait one beat to change the tide.')
 let last=beast45(w)
 w.beat++;w.x=u;w.y=v
 if(v===2&&(u===beast45(w)||u===last)){
  sound45(3);w.x=5;w.y=4;w.cargo=false
  return den45('It spits you up at the gate. The young returned to its nest. Your recordings are safe.')
 }
 let k=cell45(i,u,v)
 if(k)return touch45()
 den45()
}
function touch45(){
 let w=dive45,{i,x,y}=w,a=roots45[i],k=cell45(i,x,y)
 if(k==='Gate'){
  if(w.cargo){
   flags.young45|=1<<i;w.cargo=false;kit++;checkpoint14(true);sound45(2)
   return leaf45('A sixth sense • '+starsA25(flags.young45)+'/6','The hatchling climbs into Bit’s empty medkit. Bit labels it “Absolutely bloody not sterile.” +1 medkit.')
  }
  if(!i&&flags.mercy45===63)return wake45()
  return den45('Gate • Surface returns to the grove. Carry a hatchling here to rescue it.')
 }
 if(k==='Young'){
  if(brood45(i)||w.cargo)return den45('An empty shell. You can hear the ocean practising your name.')
  w.cargo=true;sound45(1);return den45('A small warm weight on your back. Get it to the bottom gate without touching the hunter. Surfacing leaves it here.')
 }
 if(k==='Altar'){
  if(saved45(i))return leaf45(a[2],a[8],...(flags.mercy45===63&&!i?[['Receiver',wake45]]:[]))
  if(seals45(i)!==3)return den45('Touch the two spiral shells at the top corners first.')
  w.seq='';return lock45()
 }
 if(!k)return
 let j=x?1:0
 if(!(seals45(i)&1<<j)){flags.reels45|=1<<(2*i+j);checkpoint14(true)}
 sound45(j)
 leaf45('MERCY  /  '+(j?'STARBOARD':'PORT'),a[3+j])
}
function records45(){
 let {i}=dive45,a=roots45[i]
 leaf45('Rescue log • '+starsA25(flags.mercy45||0)+'/6 roots','Retrieve both shell recordings and reach the top altar. Carry each young to the bottom gate. Six roots open the receiver at Cinder Reef.',
 ...[0,1].map(j=>[j?'Starboard':'Port',seals45(i)&1<<j?()=>leaf45(a[2],a[3+j],[ 'Log',records45]):null]),
 ['Memory',saved45(i)?()=>leaf45(a[2],a[8]):null],['Hollow Brood',flags.kesh?()=>{walk();openK25()}:null])
}
function lock45(){
 let w=dive45,a=roots45[w.i]
 leaf45('Altar  /  '+([...w.seq].map(k=>a[6][k]).join(' • ')||'— — —'),a[5],
 ...a[6].map((n,j)=>[n,()=>{
  sound45(j);w.seq+=j
  if(w.seq.length<3)return lock45()
  if(w.seq!==a[7]){w.seq='';sound45(3);return leaf45('A voice through your teeth','“That was how we died the first time.” Check the recordings, then try again.',['Retry',lock45])}
  recover45()
 }]),...[3,4].map(j=>[j===3?'Port':'Starboard',()=>leaf45(a[2],a[j],['Resume',lock45])]),['Clear',()=>{w.seq='';lock45()}])
}
function recover45(){
 let i=dive45.i
 if(saved45(i))return den45()
 flags.mercy45|=1<<i
 let [mask,n,,s,b]=spoils45.find(([mask])=>mask&1<<i),pair=(flags.mercy45&mask)===mask
 if(pair){if(mask===9)kit+=3;else if(mask===6)smoke+=2;else credits+=350}
 checkpoint14(true)
 leaf45('Memory '+starsA25(flags.mercy45)+' / 6',roots45[i][8],...(pair?[['Salvage • '+b,()=>leaf45(n,s+' '+b)]]:[]),...(flags.mercy45===63?[['Receiver',()=>i?leaf45('Carrier found','Return to Ash Shore and enter Cinder Reef.'):wake45()]]:[]))
}
function wake45(){
 let extras=[['Channel 40',answer45],...(!flags.watch45?[['Hunt',listener45]]:[])]
 if(flags.wake45){
  let [n,s,line,b]=choice45[flags.wake45-1]
  return leaf45(n,s,['Last words',()=>leaf45(n,line+' '+b)],...extras,['Surface',walk])
 }
 leaf45('Mercy • final transmission','“I heard you tell me to turn back. But who was coming for you?” Choose once. Send grants +4 attack. Vigil grants supplies. Six young unlock both attack and kits.',
 ...choice45.map(([n],i)=>[n,i===2&&flags.young45!==63?null:()=>{
  if(flags.wake45)return
  flags.wake45=i+1
  if(i!==1)boost+=4
  if(i)kit+=5
  if(i===1)smoke+=3
  checkpoint14(true);sound45(3);wake45()
 }]),...extras)
}
function prop45(k,x,y,h){
 let w=Math.round(h*.75)
 c.drawImage(skins45,k%4*384+2,(k>>2)*512+3,380,506,Math.round(x-w/2),Math.round(y-h),w,h)
}
function skin45(ox,oy){
 let i=grove(),[u,v]=roots45[i],h=tint12[i],f=reduce?0:t
 for(let a of [-1,1]){
  for(let j=0;j<4;j++){
   let x=ox+(u+a*(2+j))*T,y=oy+v*T+12+Math.sin(j+f)*4
   if(x< -70-margin16||x>550+margin16||y<0||y>345)continue
   prop45([5,5,1,7,1,3][i],x,y,32+j*8)
  }
 }
 if(!saved45(i)){
  let dx=u-X,dy=v-Y,d=Math.hypot(dx,dy)
  if(d>2&&(d<9||lead25()===4))for(let j=0;j<6;j++){
   let r=19+j*6+f*9%6
   rect(240+dx*r/d,135+dy*r/d,2,2,h)
  }
 }
}
function key45(k){
 let w=dive45
 if(k==='escape'){if(w.page)den45();else walk();return true}
 if(w.page)return false
 let d=['arrowup','arrowright','arrowdown','arrowleft','w','d','s','a'].indexOf(k)
 if(d>=0)step45(d%4)
 else if(k===' ')step45(4)
 else if(k==='q')sense45()
 else if(k==='e'||k==='enter')touch45()
 else return false
 return true
}
function tap45(e){
 if(dive45.page)return
 let b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*cv.width/b.width-margin16,y=(e.clientY-b.top)*270/b.height
 let dx=Math.round((x-35)/41)-dive45.x,dy=Math.round((y-96)/37)-dive45.y
 if(!dx&&!dy)return touch45()
 step45(Math.abs(dx)>Math.abs(dy)?dx>0?1:3:dy>0?2:0)
}
function draw45(){
 let w=dive45,{i,x,y,beat,page}=w,h=tint12[i],f=reduce?0:t
 let ink=beat%2?'#d4a2ff':'#ffbf53'
 rect(-margin16,0,cv.width,270,dark)
 c.drawImage(below45,i%2*768+3,Math.floor(i/2)*1024/3+3,762,335,-margin16,0,cv.width,270)
 for(let n=0;n<45;n++)rect((n*47+Math.sin(n+f)*5+5)%cv.width-margin16,270-(n*83+f*(9+n%8))%270,2,2,h+'b0')
 rect(-margin16,0,cv.width,23,'#060617df')
 txt(roots45[i][2].toUpperCase(),9,16,12,h,'left')
 txt('MEMORY '+starsA25(flags.mercy45)+'/6   YOUNG '+starsA25(flags.young45)+'/6',470,16,10,gold,'right')
 if(page){
  let final=!i&&flags.mercy45===63
  let px=final?240:376,py=230+3*Math.cos(f)
  if(final||i===5){
   for(let j=0;j<4;j++)ring(px,137,48+(f*18+24*j)%96,'#ff9e9855',1,.8)
  }
  c.save();c.globalAlpha=.94
  prop45(final?3:[4,5,1,7,6,3][i],px,py,final?208:161);c.restore()
  prop45(0,78,264+2*Math.sin(f*2),130)
  rect(152,242,323,19,'#08081ad9');txt(saved45(i)?'MERCY OF SMALL THINGS   /   SIGNAL HELD':'RECORDER   /   '+dir12[i].toUpperCase(),313,255,10,h)
  return
 }
 rect(-margin16,72,cv.width,198,'#05051ab0')
 txt((beat%2?'VIOLET':'AMBER')+'  /  '+(w.cargo?'RETURN TO GATE':'SPACE • WAIT     Q • SENSE'),240,37,10,ink)
 let grid=floors45[i]
 for(let v=0;v<5;v++)for(let u=0;u<11;u++){
  let a=grid[v][u],px=35+41*u,py=96+37*v
  if(a==='#'){if(v===2)txt('·',px,py,11,pink);continue}
  for(let [dx,dy] of [[1,0],[0,1]])if(grid[v+dy]?.[u+dx]&&grid[v+dy][u+dx]!=='#'){
   beam(px,py,px+41*dx,py+37*dy,5,'#121127')
   beam(px,py,px+41*dx,py+37*dy,2,h+'b0')
  }
  let k=cell45(i,u,v),gate=a==='+'||a==='-',col=a==='+'?'#ffbf53':a==='-'?'#d4a2ff':h
  rect(px-12,py-9,24,18,'#0b0c20');ring(px,py,13,col,2,.72)
  if(gate)txt(col===ink?'◆':'×',px,py+5,15,col)
  if(k){
   let image=k==='Young'?1:k==='Gate'?4:k==='Altar'?7:6
   let done=image===1?brood45(i)||w.cargo:image===6?seals45(i)&(u?2:1):image===7&&saved45(i)
   if(!done)prop45(image,px,py+(v===1?12:5),v===1?32:36)
   else txt('✓',px,py+4,13,aqua)
   let yy=py+(v?19:-40)
   if(v!==1){rect(px-34,yy-10,68,13,dark);txt(k,px,yy,9,done?aqua:gold)}
  }
 }
 for(let j=w.scan?3:1;j>0;j--){
  let px=35+41*beast45({beat:beat+j})
  ring(px,170,16,pink,2,.82);txt(j===1?'!':String(j),px,175,13,pink)
 }
 prop45(2,35+41*beast45(w),184+Math.sin(f*4),43)
 let px=35+41*x,py=96+37*y
 ring(px,py,16,'white',2,.7)
 fieldLead25(px,py+6,37)
 if(w.cargo)prop45(1,px+13,py-8,20)
}
// Optional battle. Keep the same creature IDs for combat affinity, override only this formation.
function listener45(){
 leaf45('The Listener • optional hunt','The silence around the tape has teeth. Every second turn the eye steals 1 energy per ally and feeds on its escorts. Breach or Rend the eye to stop it. Reward • +2 attack.',
 ['Call it down',()=>{sound45(3);conflict('rootwatch',[41,53,46])}])
}
function build45(){
 let eye=foes[1]
 Object.assign(eye,{hp:815,max:815,s:56})
 for(let [j,f] of foes.entries()){
  f.n=['DEAF PILOT','LISTENER','BLIND PILOT'][j]
  f.kind={...f.kind,n:f.n}
  if(j===1)Object.assign(f.kind,{skill:'EAVESDROP',trait:'drain',d:44})
 }
}
function listen45(p,q){
 if(p.mark||p.pruned){p.mark=p.pruned=false;return act(q,0,'DEAD AIR')}
 let lives=foes.filter(f=>f!==p&&f.hp).length
 for(let u of team)if(u.hp)u.mp=Math.max(0,u.mp-1)
 p.hp=Math.min(p.max,p.hp+35*lives)
 sound45(3);act(q,24+9*lives,'EAVESDROP')
}
function iris45(){
 let f=foes[1],u=reduce?0:t
 if(!f.hp)return
 let h=f.pruned||f.mark?aqua:pink
 for(let p of foes)if(p!==f&&p.hp){
  beam(p.x,p.y-36,f.x,f.y-36,1,h+'66')
  for(let j=0;j<4;j++){
   let a=(j/4+u*.6)%1
   rect(p.x+(f.x-p.x)*a,p.y+(f.y-p.y)*a-36,2,2,h)
  }
 }
 if(f.count%2){
  rect(78,54,160,15,dark);txt(f.pruned||f.mark?'DEAD AIR':'EAVESDROP • MARK EYE',158,65,10,h)
 }
 if(anim?.name==='EAVESDROP')for(let j=0;j<6;j++)ring(f.x,f.y-36,30+(u*120+j*29)%176,'#ff637680',1,.63)
}
function won45(){
 if(!flags.watch45){flags.watch45=true;boost+=2;checkpoint14(true)}
 mode='burrow45'
 leaf45('Dead air • +2 crew attack','The eye folds shut. In the dark behind it, two pilots take off their headsets. One puts the kettle on.',['Receiver',wake45])
}
function answer45(){
 let lines=[
  ['CAPTAIN','Why did you keep calling after the last ship went down?'],
  ['KESH','For a while I thought if I said the words in exactly the same way, we might arrive at the same moment again.'],
  ['CAPTAIN','And then?'],
  ['KESH','I would change one word.'],
  ['CAPTAIN','Go on. We’re listening.'],
  ['KESH','All boats. Go further. Further.'],
  ['BIT','The tape ran out twenty minutes ago. Who the hell are we talking to?']
 ]
 if(flags.ending12)lines.push(['KESH',({door:'Leave the porch light on. Someone is coming through the door with a pan.',keep:'I get up to take the night watch. For once, someone offers to take it with me.',cut:'I cannot remember her voice. I can remember what I wanted her to hear.'})[flags.ending12]])
 let n=0
 function next(){
  let [who,line]=lines[n++]
  sound45(who==='KESH'?0:1)
  leaf45(who+'   /   Channel 40',line,n<lines.length?['Listen',next]:['Receiver',wake45])
 }
 next()
}
