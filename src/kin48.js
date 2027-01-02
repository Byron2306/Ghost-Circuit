// VII • The Empty Cradle. The entrances are part of the existing walkable ship.
const abyss48=stage30(new Image(),'{{assets/abyss48.webp}}')
const fleet48=stage30(new Image(),'{{assets/fleet48.webp}}')
const kin48=[
 {name:'Nacre',port:[6,10],h:'#7cffff',world:'Inverted Sea',life:'Tide calf',
  call:'My sister carried an ocean above her head. She was always afraid the children would fall out. One day the water began to fall up.',
  left:'A tide gauge made of children’s teeth. Each mark is twice as high as the last. The tide touched the second mark at dawn and the fourth at noon.',
  right:'Noon depth, 24 metres. The calf is calling from the dawn shoreline. On the other side of the water a diver is hammering on the sky.',
  ask:'At what depth did the calf hear its mother at dawn?',opts:['12 m','6 m','8 m'],key:1,
  wake:'The sea folds down around you. For an instant, every whale in it takes a breath through your mouth.',
  rescue:'The calf is a blue drop with a coastline inside. Bit prints a wristband, waits for it to develop wrists, then very gently puts it on.'},
 {name:'Vesper',port:[49,27],h:'#ff9ac9',world:'Sunseed Wood',life:'Last pollinator',
  call:'He wanted to grow a star small enough to keep on a windowsill. When he stopped answering, I kept the sill warm.',
  left:'An inscription inside the bark. “The red sun flowered before the white. The blue flowered after the white.” Something behind the wood finishes reading aloud with you.',
  right:'The gardeners stored the suns in reverse flowering order. The final drawer is empty. The label is still hot.',
  ask:'Which sun belongs in the final drawer?',opts:['White','Blue','Red'],key:2,
  wake:'A star the size of a pea rolls into Vex’s palm. At home on the Peregrine, a little square of light appears on the kitchen floor.',
  rescue:'Kesh opens his hand. The moth lands on a claw and dies. A minute later the claw flowers. He will not let anybody cut it off.'},
 {name:'Anvil',port:[20,44],h:'#ffaf67',world:'Broken Orbit',life:'Smith No. 8',
  call:'She built the first hull that could feel pain. She said a ship ought to know when somebody was trying to get out.',
  left:'Eight chains keep the two halves of the planet apart. The even chains carry the cities. The odd chains carry the weight of the dead.',
  right:'The smith moves along the odd chains, skipping none. She left chain seven, passed one joint and stopped at the next. The chain numbers descend.',
  ask:'Which chain can you lower to reach the smith?',opts:['Three','Five','Four'],key:0,
  wake:'Two hemispheres turn slowly in their chains. Between them, in the place where a core should be, a vast tongue tests a loose tooth.',
  rescue:'A little welding torch asks to be put in the toolbox beside the other tools. “I can’t sleep unless I can hear them moving about.”'},
 {name:'Threnody',port:[34,10],h:'#d0a6ff',world:'Glass Choir',life:'Unfinished word',
  call:'We used to speak across the dark by bending light. One evening my brother sent a word so long that the galaxy ended before he got to the verb.',
  left:'The organ translates each flash into its opposite. Long becomes short. Short becomes long. The last pipe sends the result backwards.',
  right:'The distress signal scratched into the glass is LONG • SHORT • SHORT. You see your reflection pause to listen after you have already turned away.',
  ask:'What comes out of the last pipe?',opts:['Short long long','Long long short','Long short short'],key:1,
  wake:'The windows begin to sing with the voices of people who have yet to be born. One asks you to stop listening. You do.',
  rescue:'Senna carries the last syllable under his tongue. It takes him three tries to say it without weeping. The word was “arrived”.'}
]
const decks48=[
 ['...A..#....R.','.#.##.~.##.#.','...#..#....#.','G..+..#.~...C','.##.#...##.#.','....#.###..+.','..B...~......'],
 ['.A...#..~...C','###..+.#.###.','..#..#.#...#.','G.~..#...#.+.','.#.###.#.#.#.','.#...+.#.~.#.','...R.#...#.B.'],
 ['...#..R#...B.','.#.+.#.#.#.#.','.#.#.~...#.~.','G#...###.#.#C','.#.#...#...#.','.+.###.+.###.','...A...#.....'],
 ['R.#....~....B','..#.#.###.#.#','.#..#...#.#..','G..##.+.#.##C','.#..#.#...#..','..#.~.###.+.#','A.#...#...#..']
]
const linked48=(i,f=flags)=>!!(f.arks48&1<<i),safe48=(i,f=flags)=>!!(f.cargo48&1<<i)
const heard48=(i,f=flags)=>(f.scan48||0)>>(2*i)&3
const rewards48=[
 [3,'A window seat','Nacre + Vesper','The calf swims in orbit around a pollen grain. For the first time in a billion years a planet goes round a sun it chose.','Start with +10 resonance'],
 [12,'The last syllable','Anvil + Threnody','The little torch writes ARRIVED on the inside of the hull. MOTHER grows a door around it.','CALL HOME blocks one more hit']
]
const boon48=(i,f=flags)=>(f.cargo48&rewards48[i][0])===rewards48[i][0]
const fates48=[
 ['Give her a sky','MOTHER','I turn the nursery outwards. Four new constellations appear above Sable. The youngest stars crowd together for warmth.','+4 attack'],
 ['Stay alongside','VEX','We park beside her. Bit complains about the cost of running the meter for the next two billion years. Then he takes the batteries out.','600 CR and 6 kits'],
 ['Let her choose','THE EMPTY ARK','I would like to be small.','+4 attack and 6 kits']
]
function valid48(f){
 for(let [k,max] of [['arks48',15],['scan48',255],['cargo48',15]])if(k in f&&(!f.mother29||!Number.isInteger(f[k])||f[k]<0||f[k]>max))return false
 for(let i=0;i<4;i++)if(linked48(i,f)&&heard48(i,f)!==3)return false
 if(f.cargo48&~f.arks48)return false
 if('dawn48' in f&&(![1,2,3].includes(f.dawn48)||!f.home29||f.arks48!==15||f.dawn48===3&&f.cargo48!==15))return false
 return !('jaw48' in f)||f.jaw48===true&&f.arks48===15&&!!f.home29
}
let ark48
function log48(card){
 card('The Empty Cradle',flags.dawn48?fates48[flags.dawn48-1][2]:'Awaken MOTHER. Follow the four beacons. After the Interval, visit the graveyard through Kin on deck.',starsA25(flags.arks48)+'/4 ARKS')
 kin48.forEach((a,i)=>card(a.name+' • '+a.world,places29[i+1]+' • '+starsA25(heard48(i))+'/2 records • '+a.life,safe48(i)?'ABOARD':linked48(i)?'AWAKE':'ASLEEP'))
 rewards48.forEach(([,n,l,s,b],i)=>card(n,boon48(i)?s+' '+b:l,boon48(i)?'COMPLETE':'RESCUE'))
}
function tone48(n){
 if(!fx||!context())return
 swoop(n?151:80,24,n?1.7:.35,.065)
 swoop(n?155:372,n?21:164,n?1.9:.56,.03,.06,'triangle')
}
function page48(i,n,line,...opts){
 ark48.pic=i;ark48.field=false
 room29('kin48',0,n,line,...opts)
}
function menu48(){
 route291=[];target291=null;ark48={i:-1}
 let awake=flags.arks48===15
 page48(0,'MOTHER  /  '+starsA25(flags.arks48)+'/4 ARKS   •   '+starsA25(flags.cargo48)+'/4 RESCUES',
 awake?flags.home29?'The graveyard is answering. One of the dead ships has begun to count down.':'The four Arks are listening. Confront the Interval on the far side, then come back.':'Choose a signal. I will take you to its door. On the other side, find both recordings and wake the heart.',
 ...kin48.map(({name},i)=>[(safe48(i)?'◆ ':linked48(i)?'✓ ':'')+name,()=>route48(i)]),
 ['Petitions',()=>petition48(0)],['Family album',()=>album48(0)],['Graveyard',awake&&flags.home29?grave48:null],['Deck',()=>map29()])
}
function route48(i){
 map29()
 walkTo291(...kin48[i].port,()=>enter48(i))
}
function enter48(i){
 route291=[];target291=null
 ark48={i,p:decks48[i].join('').indexOf('G'),tide:0}
 tone48(1)
 page48(i+1,'MOTHER   /   '+kin48[i].name.toUpperCase(),kin48[i].call,['Cross',()=>free48()],['Kin',menu48],['Deck',()=>map29()])
}
function petition48(j){
 let [,n,l,s,b]=rewards48[j]
 page48(6,n+'  /  '+l,boon48(j)?s+' '+b:'Bring both survivors through their gates. '+b+'. Link the heart before touching the gold shell.',
 ['Next',()=>petition48(1-j)],['Kin',menu48])
}
function album48(j,back=null){
 // This is a memory, separate from the rescue board and its counters.
 ark48={i:-1,wall:j,back}
 let lines=[
 ['MOTHER','Before I had a name I was a room. My first memory is of somebody drawing a line on the wall to see how much taller her son had grown.'],
 ['MOTHER','The last thing my builders asked of me was to save the wall. I carried it across the dark between galaxies.'],
 ['VEX','Where did you put it?'],
 ['MOTHER','Behind your kitchen table. You have been adding to it since you were four.'],
 ['VEX','Those marks go all the way up to the ceiling.'],
 ['MOTHER','They go through it.'],
 ['MOTHER',flags.mother29===1?'You asked me to shelter you. My first children asked me to leave the door open. I am trying to do both.':'You asked me to listen. There is a little scratching above us. Somebody is still growing.']
 ]
 let [who,line]=lines[j]
 page48(j<4?0:7,who+'   /   The wall',line,...(j+1<lines.length?[['Next',()=>album48(j+1,back)]]:[]),
 ...(j?[['Previous',()=>album48(j-1,back)]]:[]),...(back?[['Return',back]]:[]),['Kin',menu48])
}
const on48=()=>mode==='ark29'&&page29==='kin48'
const tile48=(p,w=ark48)=>decks48[w.i].join('')[p]
function free48(msg){
 let w=ark48,a=kin48[w.i]
 page48(w.i+1,a.world+'   /   '+(w.tide?'FLOOD':'EBB')+'   •   '+starsA25(heard48(w.i))+'/2',
 msg||'Move with WASD or tap a direction. Shift the tide to open matching bridges. A + B are records. C is the heart. Gold marks the survivor. G returns home.',
 ['Inspect',inspect48],['Shift',shift48],['Records',records48],['Kin',menu48],['Deck',()=>map29()])
 w.field=true
}
function records48(){
 let i=ark48.i,a=kin48[i]
 page48(i+1,a.name+' • '+a.life,'Read both memories before waking the heart. Find the survivor afterward. The gate can take you home at any time.',
 ...['A','B'].map((n,j)=>[n,heard48(i)&1<<j?()=>page48(i+1,n,a[j?'right':'left'],['Back',records48]):null]),['Return',()=>free48()])
}
function shift48(){
 if('+~'.includes(tile48(ark48.p)))return free48('Step off the bridge first.')
 ark48.tide^=1;tone48(0);free48()
}
function move48(d){
 let w=ark48,q=w.p+[-13,1,13,-1][d],k=tile48(q)
 if(!k||k==='#'||Math.abs(q%13-w.p%13)>1)return free48('Hull tissue. Follow the open cells.')
 if(k===(w.tide?'+':'~'))return free48('Shift on solid ground. Amber bridges open at ebb, blue at flood.')
 w.dir59=[3,2,0,1][d];w.at59=t;w.p=q
 if('ABCR'.includes(k))return inspect48()
 free48()
}
function inspect48(){
 let w=ark48,i=w.i,k=tile48(w.p),a=kin48[i]
 if(k==='G')return map29()
 if(k==='A'||k==='B'){
  flags.scan48|=1<<(2*i+(k==='B'?1:0));tone48(0);store29()
  return page48(i+1,a.name+'   /   '+k,k==='A'?a.left:a.right,['Return',()=>free48()])
 }
 if(k==='R'){
  if(!linked48(i))return free48('A pulse inside a shell. Wake the heart at C, then return here.')
  let fresh=!safe48(i)
  flags.cargo48|=1<<i
  if(fresh){kit++;store29();tone48(1)}
  return page48(i+1,a.life+(fresh?' • +1 kit':''),a.rescue,['Return',()=>free48()],['Kin',menu48])
 }
 if(k!=='C')return free48('Listen for two records, then touch the heart.')
 if(heard48(i)!==3)return free48('The heart needs both records. Find A and B first.')
 if(linked48(i))return page48(i+1,a.name,a.wake,['Return',()=>free48()])
 page48(i+1,'Heart   /   '+a.name,a.ask,...a.opts.map((n,j)=>[n,()=>{
  if(a.key!==j){tone48(1);return free48('Wrong frequency. The sound comes back in your own voice. Review Records and inspect C again.')}
  flags.arks48|=1<<i;credits+=140;store29();tone48(1)
  page48(i+1,a.name+' • +140 CR',a.wake+' Find the gold shell.',['Return',()=>free48()])
 }]),['Records',records48],['Return',()=>free48()])
}
function grave48(){
 let more=[['First crossing',()=>crossing48(0)],...(!flags.jaw48?[['Hunt',hunt48]]:[]),['Kin',menu48]]
 if(flags.dawn48){
  let [n,who,line,b]=fates48[flags.dawn48-1]
  return page48(7,who+' • '+n,line+' '+b,['Afterward',()=>page48(0,'MOTHER',[
   'On clear nights I can see the nursery from the kitchen. They have left the light on for me.',
   'At dawn a second ship parks beside us. Then a third. None of us moves for a very long time.',
   'She chose a shell. Bit has glued a little bell to it. Sometimes, in the small hours, the two of them race down the length of my spine.'
  ][flags.dawn48-1],['Graveyard',grave48])],['Cab Seven',()=>station68()],...more)
 }
 page48(6,'The Empty Cradle • choose once',flags.home29===1?'Our song woke a ship with no passengers. She asks for a purpose. Sky gives +4 attack. Stay gives supplies. Four rescues let her choose.':'A ship slipped out of the dark while we kept watch. She asks permission to retire. Sky gives +4 attack. Stay gives supplies. Four rescues let her choose.',
 ...fates48.map(([n],i)=>[n,i===2&&flags.cargo48!==15?null:()=>{
  if(flags.dawn48)return
  flags.dawn48=i+1
  if(i!==1)boost+=4
  if(i)kit+=6
  if(i===1)credits+=600
  store29();tone48(1);grave48()
 }]),...more)
}
function crossing48(j){
 let lines=[
 [6,'MOTHER','There were eight of us when we left. Count the shadows on the ice.'],
 [6,'VEX','Nine.'],
 [5,'MOTHER','We stopped sending pictures home after the first million years. There was always a ninth shadow. It was getting nearer.'],
 [1,'SENNA','I can feel it thinking. Every thought ends with the same question.'],
 [5,'THE NINTH SHADOW','Are we there yet?'],
 [6,'MOTHER','I said that once. My first day awake. The thing spent the whole crossing learning to sound like me.'],
 [5,'BIT','That question just came through on the internal intercom. I unplugged the bloody thing yesterday.'],
 [0,'MOTHER','It knows my voice. It knows the song. But look at the mark above the kitchen door.'],
 [7,'VEX','It grew another inch.'],
 [7,'MOTHER','It was a child when we ran from it. So was I.']
 ]
 let [i,n,line]=lines[j]
 tone48(i===5?1:0)
 page48(i,n+'  /  The first crossing',line,...(j<lines.length-1?[['Next',()=>crossing48(j+1)]]:[]),['Graveyard',grave48])
}
function hunt48(){
 page48(5,'Optional hunt • The Ninth Shadow','Every second turn it feeds on resonance. Breach its mouth to break the feed. Below half health it sheds its borrowed voice and starts eating the crew’s energy.',
 ['Answer it',()=>{answered29=false;conflict('kinJaw',[73,79,72])}],['Graveyard',grave48])
}
function shape48(){
 foes.forEach((p,i)=>{
  p.n=['LEFT ECHO','NINTH SHADOW','RIGHT ECHO'][i]
  p.kind={...p.kind,n:p.n}
  if(i===1){Object.assign(p,{hp:1450,max:1450,s:60});Object.assign(p.kind,{skill:'INHERIT',trait:'drain',d:49})}
  else p.hp=p.max=205
 })
}
function devour48(p,q){
 if(p.mark){p.mark=false;return act(q,0,'VOICE BROKEN')}
 let n=0
 if(p.hp*2<=p.max){
  for(let a of team)if(a.hp&&a.mp){a.mp--;n+=6}
 }else{n=Math.min(20,res29);res29-=n}
 p.hp=Math.min(p.max,p.hp+n*3)
 tone48(1);act(q,32+n,'INHERIT')
}
function finish48(win){
 active=anim=wild=null;mission='';pending=[];silence()
 if(!win){
  kit=savedKit
  return page48(5,'A very good imitation','Vex asks Bit for another try. The real Vex has not opened her mouth.',['Retry',hunt48],['Deck',()=>map29()])
 }
 if(!flags.jaw48){flags.jaw48=true;boost+=3}
 page48(7,'The first word • +3 attack','It sheds the enormous jaw. Something small enough to hold climbs into MOTHER’s open airlock. Its first word in its own voice is “Again.”',['Graveyard',grave48],['Deck',()=>map29()])
 store29()
}
function key48(k){
 if(k==='escape'){if(ark48.back)ark48.back();else map29();return true}
 if(!ark48.field)return false
 let d=['arrowup','arrowright','arrowdown','arrowleft','w','d','s','a'].indexOf(k)
 if(d>=0)move48(d%4)
 else if(k==='r'||k===' ')shift48()
 else return false
 return true
}
function tap48(x,y){
 if(!ark48.field)return
 let dx=Math.round((x-60)/30)-ark48.p%13,dy=Math.round((y-65)/27)-Math.floor(ark48.p/13)
 if(!dx&&!dy)return inspect48()
 move48(Math.abs(dx)>Math.abs(dy)?dx>0?1:3:dy>0?2:0)
}
function sky48(i){
 c.drawImage(abyss48,i%2*768+3,Math.floor(i/2)*256+3,762,250,-margin16,0,cv.width,270)
}
function ship48(i,x,y,h){
 let w=Math.round(h*.75)
 c.drawImage(fleet48,i%4*384+2,(i>>2)*512+3,380,506,Math.round(x-w/2),Math.round(y-h),w,h)
}
function ports48(z){
 kin48.forEach(({port:[u,v],h,name},i)=>{
  let x=u*20,y=v*20
  ring(x,y,25+Math.cos(z*3)*3,h,1,.28)
  ship48(6,x,y+3+2*Math.sin(z),60)
  rect(x-38,y-75,76,14,dark);txt((safe48(i)?'◆ ':'')+name,x,y-65,10,h)
 })
}
function wall72(j){
 const u=reduce?1:clamp((t-age29)*.8,0,1)
 // Two generations of height marks share the same doorframe.
 rect(0,0,480,270,'#100d23a8')
 glowC(231,163,158,'#ffaa55',.35)
 for(let i=0;i<6;i++){
  const x=115+i*42
  rect(x,48,41,222,i%2?'#482b37':'#54333d')
  rect(x,48,1,222,'#c38259')
  for(let a=0;a<13;a++)rect(x+3+(a*13+i*9)%36,50+(a*47)%202,1,11+a%7,'#230f2544')
 }
 // Brass fittings catch the light from the old galley.
 for(let x of [106,357]){
  rect(x,44,18,226,'#241828');rect(x+3,45,11,224,'#754139')
  rect(x+5,45,2,225,'#ca7750')
  for(let y of [65,184]){
   rect(x-2,y,22,9,'#351f29');rect(x-1,y,20,6,'#995442')
   rect(x,y,18,1,gold);rect(x+8,y+2,2,2,gold)
  }
 }
 rect(100,39,282,5,'#482937')
 rect(102,42,278,2,'#f7bd76')
 rect(110,43,262,5,'#d39361')
 rect(110,48,262,6,'#29182a')
 rect(227,48,26,222,'#241a2a')
 rect(229,48,22,222,'#83503c')
 for(let i=0;i<16;i++){
  rect(124,54+i*2,233,2,'rgba(15,6,26,'+(.54-i*.032)+')')
  rect(124,219-i*2,233,2,'rgba(15,6,26,'+(.54-i*.032)+')')
 }
 glowC(179,166,109,'#ff993e',.39)
 glowC(320,66,102,'#a680ff',.21)
 for(let i=0;i<27;i++){
  const x=127+i*53%218,y=66+(i*71+(reduce?0:t*3))%145
  rect(x,y,1,1,'#ffdfa88a')
 }
 const rows=[207,194,173,159,147,129,106,85,74,60,45,30,16,4]
 const n=[1,6,6,7,10,14,14][j],prev=[0,1,6,6,7,10,14][j]
 for(let i=0;i<n;i++){
  const y=rows[i],col=i===6?aqua:i<6?'#f8be78':'#fff4bd'
  const k=i<prev?1:clamp(u*(n-prev)-(i-prev),0,1)
  if(k===0)continue
  rect(225-i%3,y,Math.round((27+i%3*4)*k),2,col)
  if(i===6&&k===1)txt('VEX   4',262,y+4,10,col,'left')
  if(i>=10)glowC(240,y,12,col,.55)
 }
 if(j<3)return
 for(let i=0;i<18;i++)rect(61-i*3,221+i,358+i*6,1,i%4?'#8f503c':'#b86c43')
 rect(9,239,462,31,'#271728');rect(10,239,460,2,'#f4ab64');rect(11,243,458,4,'#583041')
 for(const x of [169,306]){
  const d=x===169?1:-1,ink=d>0?'#d58b56':'#57989c'
  rect(x-19,226,41,3,'#34172cbb')
  ring(x+d*13,216,6,ink,3)
  rect(x-10,205,21,20,ink);rect(x-8,225,17,2,ink)
  rect(x+6,207,5,18,'#35193466');rect(x-7,208,2,15,'#fff6bd99')
  rect(x-11,204,23,4,'#ffe4ac');rect(x-9,205,19,2,'#45202a')
  if(d>0)rect(x-5,204,3,3,'#612d25')
  for(let i=0;i<14;i++)rect(x+3*Math.sin(i*.48+(reduce?0:t*2)),202-i*1.4,2,2,'#ffeac544')
 }

}
function draw48(){
 let {i,p,pic,field,tide}=ark48,f=reduce?0:t
 sky48(pic)
 if(ark48.wall!==undefined)return wall72(ark48.wall)
 rect(-margin16,0,cv.width,270,field?'#06081995':'#05091939')
 for(let j=0;j<58;j++)rect((j*79+f*(5+j%7))%cv.width-margin16,(j*37+Math.sin(j+f)*6+6)%270,2,1,'#ffffffaa')
 rect(-margin16,0,cv.width,24,'#060918ed')
 txt('ARK VII  /  '+(field?kin48[i].name.toUpperCase():'PEREGRINE'),8,16,11,gold,'left')
 txt(starsA25(flags.arks48)+'/4 AWAKE   '+starsA25(flags.cargo48)+'/4 RESCUED',473,16,10,aqua,'right')
 if(!field){
  if(pic>=1&&pic<=4)ship48(pic-1,335,229+5*Math.sin(f),192)
  else if(pic===5){
   for(let j=0;j<5;j++)ring(240,132,25+(f*20+j*27)%132,'#fc5e8766',1,.65)
   ship48(4,240,237+3*Math.sin(f*3),206)
  }else if(pic===6){
   for(let j=0;j<4;j++)ship48(j,78+106*j,197+19*Math.sin(j+f),92)
  }else{
   if(pic===0)ship48(7,353,221+3*Math.sin(f),175)
   for(let j=0;j<4;j++)if(linked48(j))ship48(j,42+54*j,244+5*Math.sin(j+f),59)
  }
  return
 }
 let h=kin48[i].h
 for(let k=0;k<91;k++){
  let a=tile48(k),x=60+30*(k%13),y=65+27*Math.floor(k/13)
  if(a==='#')continue
  let bridge='+~'.includes(a),col=bridge?a==='+'?gold:aqua:h,closed=a===(tide?'+':'~')
  rect(x-14,y-12,28,25,'#080c22dc')
  rect(x-13,y+10,26,2,col)
  if(bridge)txt(closed?'×':'◆',x,y+5,13,col)
  if(a==='R'&&!safe48(i))ship48(5,x,y+13,28)
  if('GABC'.includes(a)){
   let lit=a==='C'?linked48(i):a==='A'?heard48(i)&1:heard48(i)&2
   ring(x,y,10,a==='G'?'white':lit?aqua:gold,1)
   txt(a,x,y+4,12,'white')
  }
 }
 let x=60+30*(p%13),y=65+27*Math.floor(p/13)
 let dir=ark48.dir59??1,u=reduce?1:clamp((t-(ark48.at59??-1))/.14,0,1)
 x-=[0,-30,30,0][dir]*(1-u);y-=[27,0,0,-27][dir]*(1-u)
 ring(x,y+6,13,'white',1,.55)
 explorer59(helm291.lead,x,y+8,29,dir,u*4,u<1)
 rect(28,244,424,19,dark);txt('G Gate    A+B Records    C Heart    R Shift    '+(tide?'FLOOD':'EBB'),240,257,10,tide?aqua:gold)
}
function chorus48(r,z){
 if(!flags.arks48)return
 for(let i=0;i<4;i++)if(linked48(i)){
  let a=i*Math.PI/2+z*.5,u=reduce?1:clamp((r-.3)*6,0,1)
  ship48(i,240+160*Math.cos(a)*u,163+66*Math.sin(a)*u,74)
 }
}
function near48(){
 return kin48.findIndex(({port:[x,y]})=>Math.hypot(helm291.x-x,helm291.y-y)<1.8)
}
