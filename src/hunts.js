// Title hunts use a disposable crew. Field hunts never replace the campaign map.
const titans24=new Image(),lairs24=new Image(),tilesC24=new Image()
stage30(titans24,'{{assets/titans.webp}}')
stage30(lairs24,'{{assets/lairs.webp}}')
stage30(tilesC24,'{{assets/tilesC.webp}}')
const dossiers24=[
// name, location, power, affinity, colour, tiles, story, counter, aftermath, awakening
 ['Vesper','Red Rain Roofs','Last Cut','BIO','#ff6477',0,
 'A contract written in Vex’s own hand names tomorrow’s passenger. The killer waiting on the roof wears his old coat.',
 'Mark Vesper before Last Cut or the blade doubles its damage.',
 'Under the mask is an empty seat. Vex strikes his name off the contract and leaves the meter running.',
 'Ghost Cut refunds one energy on a surviving target.'],
 ['The Switchboard','Chapel of Calls','Disconnect','MECH','#63caff',2,
 'Every call that went unanswered has grown a leg. The oldest recording is Vex asking his mother to pick up.',
 'Disconnect empties the crew’s energy. A mark grounds the surge.',
 'One last dial tone. This time Vex stays on the line until the frightened child hangs up first.',
 'Null Route also drains 25 turn from every foe.'],
 ['Collector 07','Terminus Zero','Compound Due','MECH','#ffcf53',0,
 'Bit finds a platform of passengers charged for every minute they spent dead. The conductor is still taking fares.',
 'Compound Due steals life for each wounded crew member. Heal before it lands.',
 'Bit refunds nine million fares and charges the conductor a small processing fee. The fee is nine million fares.',
 'Hot Swap revives one fallen ally at 30 HP.'],
 ['Roadkill Rex','Mile Minus One','Pileup','MECH','#ff834f',0,
 'The motorway loops through the same burning minute. A rescue truck has spent forty years trying to tow the sun.',
 'Pileup hits the whole crew and accelerates Rex. Mark him to reset his engine.',
 'Bit puts the fire out. For the first time, the truck rolls backwards. “Parallel parking. Beautiful.”',
 'Road Rage restores 18 turn per target struck.'],
 ['Saint Nobody','Basilica of Dust','Tithe','MECH','#ffda91',4,
 'Orra recognises the saint whose face was removed from every manual. Its halo is made of discarded patient bracelets.',
 'Tithe converts shared Veil charges to healing. Mark the saint to invert the tithe.',
 'One bracelet bears Orra’s serial number. She pockets it before the others can see.',
 'Sanctum restores one energy to every other survivor.'],
 ['The Unmaker','Coil of Origin','Overload','MECH','#cd84ff',1,
 'The smith who forged the first machine god has come to dismantle its descendants. Orra is first on the list.',
 'Overload scales with the smith’s guard. Break the guard with any attack first.',
 'Orra finds a tiny human thumbprint beneath the forging die. The gods began as a child’s repair project.',
 'Arc Flash strips guard and hits other foes for 24 extra damage.'],
 ['Mother Brine','Reservoir of Names','Drowning','PSI','#65eeff',5,
 'Senna hears a lullaby from beneath the reservoir. Every bubble contains a name that someone paid to forget.',
 'Drowning poisons the crew. A shared Veil charge purifies everyone instead.',
 'Senna opens the sluice. For one evening every orphan in the city remembers a song.',
 'Recall heals 24 more HP and clears enemy marks into shield.'],
 ['The Sleepless','Room 000','Sleep Debt','PSI','#ff6dce',5,
 'The door opens into Senna’s childhood room. Something under the bed is counting every night he stayed awake.',
 'Sleep Debt freezes turn gauges. Use a mark to trap the dreamer instead.',
 'The thing was keeping watch. Senna tucks it in, switches off the light and shuts the door gently.',
 'Night Terror adds one shared Veil charge and drains 20 more turn.'],
 ['Crown of Larvae','The Wax Parliament','Hatch','BIO','#ffb44b',3,
 'Kesh returns to a chamber where every heir ate the sibling beside them. One egg has never opened.',
 'Hatch breeds a growing attack bonus. Mark the queen to destroy her brood.',
 'Kesh opens the egg with a careful claw. A small, furious thing demands breakfast. Fruit will do.',
 'Pounce heals Kesh by 32 and gains 20 turn.'],
 ['The First Mouth','Garden of Teeth','Take Root','BIO','#ff648b',3,
 'Six graves stand open in an orchard that knows the crew by taste. The roots spell out Kesh’s birth name.',
 'Take Root drains poisoned survivors. Cleanse poison or keep the Mouth marked.',
 'Kesh feeds the roots a memory of hunger. The garden spends the rest of the night weeping.',
 'Life Tap heals all survivors by another 16 and removes poison.'],
 ['The White Rook','Castle Endgame','Checkmate','MECH','#d1dcff',2,
 'Atlas recognises the fortress from his first training board. The pawns are real. They have been waiting for permission to move.',
 'Checkmate targets the weakest survivor. Give them a shield or activate Veil.',
 'Atlas resigns a won game. The pawns walk home. Bit files a formal complaint about sportsmanship.',
 'Bulwark gives every survivor 18 turn and cleanses poison.'],
 ['Aphelion','Last Orbit','Planetfall','MECH','#ff9962',4,
 'An orbital gun tracks a city that no longer exists. Atlas discovers his own voice on the authorisation tape.',
 'Planetfall burns the entire crew. Mark the dragon or use Veil to weaken the blast.',
 'Atlas transmits a new order. The cannon points into space and fires six small lights into the dark.',
 'Railgun echoes for 35 damage and removes enemy guard.']
]
let hunt24=null,practiceH=false,bookH=0,entryH=0,mazeH=null
const awakeH=id=>!!flags['awaken24_'+id],weaponH=id=>itemB24(id>>1,id%2)
const atlasH=[],texturesH=[]
function prepareH(){
 if(atlasH.length)return
 const im=cut(titans24,1024)
 for(let i=0;i<12;i++){
  const tile=document.createElement('canvas');tile.width=tile.height=256
  tile.getContext('2d').drawImage(im,256*(i%4),256*(i>>2),256,256,0,0,256,256)
  atlasH.push(tile)
 }
 for(let i=0;i<2;i++){
  let tile=document.createElement('canvas');tile.width=tile.height=256
  tile.getContext('2d').drawImage(hunters60,i*160,480,160,160,0,0,256,256);atlasH.push(tile)
 }
 for(let i=0;i<36;i++){
  const s=document.createElement('canvas'),g=s.getContext('2d'),w=tilesC24.width/6
  s.width=s.height=24;g.imageSmoothingQuality='high'
  g.drawImage(tilesC24,w*(i%6)+3,w*Math.floor(i/6)+3,w-6,w-6,0,0,24,24)
  texturesH.push(s)
 }
}
function skyH(id){
 if(id>=12){plant26();if(id===13)rect(-margin16,0,cv.width,270,"#123fa878");return}
 const w=lairs24.width/4,h=lairs24.height/3
 c.drawImage(lairs24,w*(id%4)+3,h*Math.floor(id/4)+3,w-6,h-6,-margin16,0,cv.width,270)
 if(reduce)return
 for(let j=0;j<33;j++){
  let x=(37*j+5*Math.sin(t+j))%cv.width-margin16,y=(j*29+t*(id===0?115:13))%270
  rect(x,id===0?y:270-y,1,id===0?6:2,dossiers24[id][4]+'ae')
 }
}
function titanH(id,x,y,w){
 prepareH()
 c.drawImage(atlasH[id],Math.round(x-w*.5),Math.round(y-w),w,w)
}
function huntsH(){
 if(tour21||!['walk','title','crew'].includes(mode)||document.querySelector('dialog[open]'))return
 practiceH=mode==='title';keys={};path=[]
 if(practiceH){reset();party=makeParty14();flags={orra:true,senn:true,kesh:true,atlas:true,briggs:true};xp=1500;boost=12;kit=5;equip=party.map(()=>[2,2]);route=''}
 boardH(0)
}
function boardH(page=bookH){
 bookH=(page+4)%4;mode='hunts';hunt24=null;keys={};anim=active=null;wild=null;pending=[];mission='';casting=false
 ui('LEGENDARY HUNTS   /   '+(practiceH?'PRACTICE':dossiers24.filter((_,i)=>awakeH(i)).length+' OF 14')+'   /   '+(bookH+1)+' • 4',
 practiceH?'Simulated crew and equipment. No prizes or save changes.':'Bring the weapon’s owner in your fighting four. A first victory unlocks and awakens their weapon.',
 ...dossiers24.slice(bookH*4,bookH*4+4).map((r,j)=>[r[0]+(awakeH(bookH*4+j)?' ★':''),()=>briefH(bookH*4+j)]),
 ['◀ Previous',()=>boardH(bookH-1)],['Next ▶',()=>boardH(bookH+1)],[practiceH?'Title':'Return',closeH])
}
function closeH(){
 hunt24=null;keys={};mission='';wild=active=anim=null;pending=[];casting=false
 if(practiceH){practiceH=false;reset();title()}else walk()
}
function briefH(id){
 if(!dossiers24[id])return
 entryH=id;bookH=id>>2;mode='briefH'
 const r=dossiers24[id],owner=id>>1,allowed=practiceH||squad().slice(0,4).some(p=>p.i===owner)
 ui(r[1].toUpperCase()+'  /  '+names24[owner]+' • '+weaponH(id),allowed?r[6]:'Recruit '+names24[owner]+' and put them in the front four using Formation.',
 ['Enter lair',allowed?()=>enterH(id):null],['Intel',()=>ui(r[2]+'  /  '+r[3],r[7]+' ★ '+r[9],['Back',()=>briefH(id)])],['Hunts',()=>boardH()],...(practiceH?[['Watch intro',()=>introD(true)]]:[]))
}
function paintBoardH(){
 if(mode==='hunts'){
  if(bookH===3){plant26();rect(0,0,480,270,'#02081899')}
  for(let j=0;j<(bookH===3?2:4);j++){
   const id=bookH*4+j,r=dossiers24[id],x=j*119+3+(bookH===3?119:0)
   c.save();c.beginPath();c.rect(x,0,117,270);c.clip();c.translate(x-180,0);skyH(id);c.restore()
   rect(x,0,117,270,'#04071c56');rect(x,0,117,3,r[4])
   rect(x,8,117,41,'#070919df');txt(String(id+1).padStart(2,'0')+' / '+names24[id>>1],x+58,23,10,r[4])
   txt(r[0],x+58,40,10)
   titanH(id,x+58,186+(reduce?0:Math.sin(2*t+j)*3),114)
   rect(x,204,117,64,'#060b21e8');txt(weaponH(id),x+58,223,11,r[4])
   txt(awakeH(id)?'★ AWAKENED':'LV '+(10+(id>>1))+'  •  '+r[3],x+58,242,10,gold)
   txt('['+(j+1)+']',x+58,260,11)
  }
  return
 }
 const i=entryH,r=dossiers24[i],won=mode==='wonH'
 skyH(i);rect(0,0,480,270,'#05061a52')
 if(!won)titanH(i,126,242+(reduce?0:Math.sin(2*t)*3),218)
 else{
  const z=reduce?0:Math.sin(t*3)*4
  ring(116,133,88+z,r[4]);ring(116,133,93-z,gold)
  if(i>=12)c.drawImage(gearArt26,(i%2)*224,0,224,224,53,70+z,126,126);else c.drawImage(relicArt,(i>>1)*relicArt.width/6,(i%2)*relicArt.height/4,relicArt.width/6,relicArt.height/4,53,70+z,126,126)
 }
 rect(240,21,230,227,'#05091fed');rect(240,21,3,227,r[4])
 txt(won?'★ '+weaponH(i):r[0],355,53,16,r[4])
 txt(r[1],355,75,12);txt(won?'AWAKENING':r[2].toUpperCase()+' • '+r[3],355,105,11,gold)
 let line='',y=132
 for(const w of (won?r[9]:r[7]).split(' ')){
  if((line+w).length>29){txt(line,355,y,11);line='';y+=15}
  line+=w+' '
 }
 txt(line,355,y,11)
 txt(practiceH?'SIMULATION':won?'PERSISTENT':'RECOMMENDED LV '+(10+(i>>1)),355,228,11,r[4])
}
// A corridor connects the four corners, with cross passages and a different seal order per contract.
function enterH(id){
 const seals=[[2,2],[16,2],[2,8],[16,8]],order=[id%4,(id%4+1+Math.floor(id/4)%3)%4]
 order.push([0,1,2,3].find(v=>!order.includes(v)))
 const walls=new Set()
 for(let y=1;y<10;y++)for(let x=1;x<18;x++){
  if([2,9,16].includes(x)||[2,8].includes(y))continue
  if((x*7+y*3+id)%5===0||x===4+id%4&&y<7||x===14-id%3&&y>3||y===4+id%3&&(x+id)%4)walls.add(y*19+x)
 }
 mazeH={x:9,y:8,walls,order,seals,n:0,next:0,path:[]}
 mode='lairH';keys={};lairUI()
}
function lairUI(note=''){
 const a=mazeH,r=dossiers24[entryH]
 ui(r[1].toUpperCase()+'  /  '+a.n+' OF 3',note||(a.n===3?'Seal broken. The boss starts at 80% HP.':'Touch 1 → 2 → 3 for a weaker boss, or go straight to the skull. Tap a tile or use WASD.'),
 ['Challenge',()=>introD()],['Intel',()=>lairUI(r[7])],['Hunts',()=>boardH()])
}
const openTileH=(x,y)=>x>=1&&x<=17&&y>=1&&y<=9&&!mazeH.walls.has(y*19+x)
function travelH(event){
 const b=cv.getBoundingClientRect(),x=Math.floor(((event.clientX-b.left)*cv.width/b.width-margin16-12)/24),y=Math.floor(((event.clientY-b.top)*270/b.height-3)/24)
 const a=mazeH,q=[[a.x,a.y,[]]],seen=new Set()
 for(let [i,j,path] of q){
  const k=j*19+i
  if(seen.has(k)||i===9&&j===2&&(x!==9||y!==2))continue
  seen.add(k)
  if(i===x&&j===y){a.path=path;return}
  for(let [u,v] of [[i-1,j],[i+1,j],[i,j-1],[i,j+1]])if(openTileH(u,v))q.push([u,v,[...path,[u,v]]])
 }
}
function stepH(x,y){
 const a=mazeH
 if(!openTileH(x,y))return
 a.x=x;a.y=y
 if(x===9&&y===2)return introD()
 const s=a.order.findIndex(k=>a.seals[k][0]===x&&a.seals[k][1]===y)
 if(s===a.n){a.n++;beep(420+a.n*100,.25,1100);lairUI(echoesH[entryH][s]+(a.n===3?' ◆ Boss HP −20%.':''))}
 else if(s>a.n)lairUI('Seal dormant. Find '+(a.n+1)+' first.')
}
function drawLairH(){
 prepareH()
 const a=mazeH,id=entryH,r=dossiers24[id],h=r[4],row=r[5]
 skyH(id);rect(-margin16,0,cv.width,270,'#0608218a')
 for(let j=1;j<10;j++)for(let i=1;i<18;i++){
  const u=i*24+12,v=j*24+3,wall=!openTileH(i,j)
  c.drawImage(texturesH[row*6+(wall?((i+j)%4?3:4):(i*j+id)%7?0:1)],u,v)
  if(wall)rect(u,v,24,2,h)
  else rect(u,v,24,24,'#08091955')
 }
 a.order.forEach((k,j)=>{
  const [x,y]=a.seals[k],u=x*24+24,v=y*24+15,col=j<a.n?aqua:j===a.n?gold:'#95a6c4'
  ring(u,v,12+(j===a.n&&!reduce?Math.sin(t*5)*2:0),col)
  rect(u-8,v-8,16,16,dark);txt(j<a.n?'✓':j+1,u,v+5,14,col)
 })
 for(const [x,y] of a.path)rect(x*24+23,y*24+14,3,3,gold)
 titanH(id,240,81,65);txt('◆ BOSS',240,13,11,h)
 fieldLead25(a.x*24+24,a.y*24+26,38)
 txt(a.n===3?'SEAL OPEN  •  −20% HP':'SEALS  '+a.n+'/3  •  OPTIONAL',240,261,11,h)
 if(t<a.next)return
 const dx=+!!(keys.d||keys.arrowright)-+!!(keys.a||keys.arrowleft),dy=+!!(keys.s||keys.arrowdown)-+!!(keys.w||keys.arrowup)
 if(dx||dy){a.path=[];stepH(a.x+dx,a.y+(dx?0:dy))}
 else if(a.path.length)stepH(...a.path.shift())
 a.next=t+.115
}
function startH(){
 const id=entryH,r=dossiers24[id],i=id>>1
 if(!practiceH&&!squad().slice(0,4).some(p=>p.i===i))return briefH(id)
 if(practiceH){
  flags.order=[...new Set([i,0,1,3,2,4,5])];kit=5
  for(let j=0;j<7;j++){
   const side=j===i?id%2:0
   flags[key24(j)]=47|(side<<6);flags[slotB24(j)]=13+side
  }
 }
 const hp=Math.round((1820+i*230+(id%2)*110)*(mazeH.n===3?.8:1))
 hunt24={id,r,phase:1,brood:0,started:t}
 keys={};pending=[];mission='legend';postal=false
 wild={n:r[0].toUpperCase(),hp,s:63+2*i,d:55+3*i,trait:['rush','delay','leech','heavy','drain','heavy','venom','delay','rush','leech','heavy','shot','rush','heavy'][id],skill:r[2].toUpperCase(),id:100+id}
 battle(5);enemy.hp=enemy.max=hp;enemy.force14=1;enemy.g=33
 enemy.typeB=r[3];enemy.guard=id===5
 ui(wild.n+'  /  PHASE I',r[7])
}
function finishH(win){
 const id=entryH,r=dossiers24[id],first=!awakeH(id)
 hunt24=null;mission='';wild=active=anim=null;keys={};kit=savedKit;casting=false
 mode=win?'wonH':'lostH'
 if(win&&!practiceH&&first){
  flags['awaken24_'+id]=true
  checkpoint14(true)
 }
 ui((win?practiceH?'PRACTICE CLEAR':first?'AWAKENED':'REMATCH CLEAR':'SIGNAL LOST')+'  /  '+(win?weaponH(id):r[0]),win?r[8]:r[7],
 [win?'Hunts':'Retry',win?()=>boardH():startH],['Combat log',open20],['Return',closeH])
}
function forecastH(f){
 const a=hunt24,id=a.id,big=f.count%2===1,live=living24(),weak=live.slice().sort((u,v)=>u.hp-v.hp)[0]
 const q=big&&[0,10].includes(id)?weak:live[f.count%live.length]
 const stopped=f.cut20||big&&(f.muteD||f.reverseD&&drainD(f)||f.anchored)
 return {q,big,stopped,open:false,move:stopped?'BLOCKED':big?f.kind.skill:'STRIKE',target:stopped?'SAFE':(q?.n||'—')+(big&&[1,3,6,7,9,11].includes(id)?' + ALL':'')}
}
function attackH(p,q,big,d){
 const a=hunt24,id=a.id,mark=p.mark,live=living24(),name=big?p.kind.skill:'STRIKE'
 const splash=n=>{for(const u of live)if(u!==q)u.hp=Math.max(1,u.hp-n)}
 const mend=n=>p.hp=Math.min(p.max,p.hp+n)
 let force=d+(a.phase===2?13:0)+a.brood
 if(!big){
  if(id===5||id===10)p.guard=true
  if(id===9)q.poison=3
  if(id===1||id===7)advance24(q,-20)
  if(id===11||id===3)splash(11)
 }else{
  force+=24
  if(id===12){if(mark)force=40;else a.brood+=a.phase*14}
  if(id===13){if(q.shieldD||pulse||q.wardC)force=42;else{mend(145);if(a.phase===2)live.forEach(u=>advance24(u,-25))}}
  switch(id){
   case 0:force=mark?40:force*2;break
   case 1:if(!mark)live.forEach(u=>u.mp=0);else force=36;break
   case 2:{const n=live.filter(u=>u.hp<maxLife(u.i)*.75).length;mend(70*n);force+=12*n;break}
   case 3:splash(mark?10:34);p.s=mark?58:Math.min(110,p.s+16);break
   case 4:if(mark){p.hp=Math.max(1,p.hp-90);force=36}else{mend(90*pulse);force+=pulse*12;pulse=0}break
   case 5:force=p.guard?force*2:Math.floor(force*.68);p.guard=false;break
   case 6:live.forEach(u=>u.poison=pulse?0:4);splash(pulse?7:21);break
   case 7:if(!mark)live.forEach(u=>u.g=0);else force=32;break
   case 8:a.brood=mark?0:a.brood+22;force+=a.brood;break
   case 9:for(const u of live)if(u.poison&&!mark){u.hp=Math.max(1,u.hp-35);mend(90)}break
   case 10:force=q.shieldD||q.wardC||pulse?60:200;break
   case 11:splash(mark||pulse?19:62);force=mark||pulse?72:160;break
  }
  if(a.phase===2)switch(id){
   case 0:if(!mark)advance24(q,-24);break
   case 1:if(!mark)splash(25);break
   case 2:mend(live.filter(u=>u.hp<maxLife(u.i)*.75).length*70);break
   case 3:if(!mark)q.poison=3;break
   case 4:if(!mark)p.guard=true;break
   case 5:splash(22);break
   case 6:if(!pulse)live.forEach(u=>u.poison=7);break
   case 7:if(mark)p.hp=Math.max(1,p.hp-85);break
   case 8:if(!mark)a.brood+=10;break
   case 9:if(!mark)live.forEach(u=>u.poison=2);break
   case 10:p.guard=true;break
   case 11:if(!mark&&!pulse)live.forEach(u=>advance24(u,-22));break
  }
  p.mark=false
 }
 act(q,force,name);anim.huntCast=big;anim.len=reduce?.7:big?1.65:.86
 if(big)beep(145+id*17,.8,40)
}
function transitionH(){
 const a=hunt24
 if(anim.huntEnd){finishH(true);return true}
 if(!enemy.hp){
  anim={p:enemy,q:enemy,time:t,huntEnd:true,wind:true,sounded:true,len:reduce?.7:2.15,name:'FRACTURE',d:0}
  beep(900,1.6,35);ui('SIGNAL FRACTURE',a.r[0]+' falls.');return true
 }
 if(!living24().length){finishH(false);return true}
 if(a.phase===1&&enemy.hp<=enemy.max*.5){
  a.phase=2;enemy.s+=20;enemy.g=65;enemy.guard=true
  anim={p:enemy,q:enemy,time:t,huntRise:true,wind:true,sounded:true,len:reduce?.6:1.4,name:'ASCEND',d:0}
  beep(100,.9,760);ui('PHASE II  /  '+a.r[0],phaseH[a.id]+' • '+a.r[7]);return true
 }
 return false
}
function awakenH(id,p,e,hit,targets){
 if(!awakeH(id)||armB24(p)!==id%2)return false
 const live=living24()
 switch(id){
 case 12:p.load26=100;break
 case 13:{let down=team.find(u=>!u.hp);if(down)down.hp=45;break}
 case 0:if(e.hp)p.mp=Math.min(3,p.mp+1);break
 case 1:alive().forEach(u=>advance24(u,-25));break
 case 2:{const u=team.find(v=>!v.hp);if(u)u.hp=30;break}
 case 3:advance24(p,18*targets);break
 case 4:live.forEach(u=>{if(u!==p)u.mp=Math.min(3,u.mp+1)});break
 case 5:for(const u of alive())if(u!==e)hit(u,24,true,true);break
 case 6:live.forEach(u=>{heal24(u,24);if(e.mark)ward24(u,15)});e.mark=false;break
 case 7:pulse=Math.min(4,pulse+1);advance24(e,-20);break
 case 8:heal24(p,32);advance24(p,20);break
 case 9:live.forEach(u=>{heal24(u,16);u.poison=0});break
 case 10:live.forEach(u=>{advance24(u,18);u.poison=0});break
 case 11:if(e.hp)hit(e,35,true,true);break
 }
 return true
}
// Cache navigation edges only. Preserve scripted props, alternate realities and authored terrain.
let edgeMapH=new Map(),edgeKeyH=''
function dungeonH(x,y,i,j,k,r){
 prepareH()
 const row=zone>=35?5:zone>=28?4:zone>=22||zone===4?3:zone>=13||zone===1?2:zone>=8||zone===3?1:0
 const key=zone+'-'+(zone>=35?copper15():0)+'-'+(zone===12?public10():0)
 if(edgeKeyH!==key){edgeKeyH=key;edgeMapH.clear()}
 const u=x-12,v=y-12,h=['#45e8ff','#cd87ff','#59ffe7','#ff6388','#ffc44e','#a997ff'][row]
 const wall=k===9
 if(i<1||j<1||i>71||j>53||zone>=22&&(i<5||i>67||j<6||j>50))return
 if(wall&&zone>=8&&zone<=10&&(i<8||i>64||j<7||j>51||Math.abs(i-36)+Math.abs(j-29)>43))return
 const idx=j*80+i
 let edge=edgeMapH.get(idx)
 if(edge==null){
  edge=0
  for(let n=0;n<4;n++)if((tile(i+[0,1,0,-1][n],j+[1,0,-1,0][n])===9)!==wall)edge|=1<<n
  edgeMapH.set(idx,edge)
 }
 const hazard=wall&&[4,16,19,23,29,36,39].includes(zone)
 const variant=wall?hazard?5:edge&1?(r>.73?4:3):r>.9?4:2:(i+zone)%7===0&&j%3===0||r>.935?1:0
 c.globalAlpha=wall?(hazard?.72:.85):variant?.67:.48
 c.drawImage(texturesH[row*6+variant],u,v);c.globalAlpha=1
 if(wall){
  if(!edge)rect(u,v,24,24,'#03041c68')
  if(edge&1){rect(u,v+22,24,2,'#050814');rect(u,v+21,24,1,h)}
  if(edge&2)rect(u+23,v,1,24,h+'97')
  if(edge&8)rect(u,v,1,24,h+'97')
  if(edge&4)rect(u,v,24,1,h+'80')
  if(!reduce&&r>.78)rect(u+8,v+6,8,1,'rgba(255,255,255,'+(.5+.45*Math.sin(t*3+i))+')')
 }else{
  if(edge&4)rect(u,v,24,6,'#03051e92')
  if(edge&8)rect(u,v,4,24,'#02051d68')
  if((i===34||i===38)&&j%3===1){rect(u+9,v+2,6,1,h);rect(u+10,v+3,4,1,h)}
  if(r>.97&&!reduce)rect(u+9,v+12-7*Math.sin(t*2+j),2,2,h)
 }
}
function huntFX(){
 if(hunt24)prepareH()
 const {id,r,phase}=hunt24,h=r[4],a=anim
 if(!a){
  if(phase===2){rect(125,251,230,17,dark);txt(phaseH[id],240,263,11,h)}
  rect(4-margin16,50,194,16,dark)
  txt((phase===1?'I':'II')+' • '+r[3]+' / '+(forecastH(enemy).big?r[2]:'Strike'),101-margin16,62,11,h)
  return
 }
 const z=clamp((t-a.time)/a.len,0,1),f=Math.sin(z*Math.PI),x=a.q.x,y=a.q.y-32
 if(!a.huntCast&&!a.huntRise&&!a.huntEnd)return
 c.save()
 if(a.huntRise||a.huntEnd){
  skyH(id);for(const u of team)if(u.hp)body16(u,u.x,u.y,76)
  const span=166
  if(a.huntEnd&&!reduce){
   for(let j=0;j<16;j++)for(let i=0;i<16;i++){
    const l=clamp(z*1.6-random(i,j)*.55,0,1)
    c.globalAlpha=1-l
    c.drawImage(atlasH[id],16*i,16*j,16,16,26+i*span/16+(i-8)*l*13,61+j*span/16-125*l+165*l*l+(j-8)*l*10,11,11)
   }
  }else{c.globalAlpha=a.huntEnd?1-z:1;titanH(id,109,225,span)}
  c.globalAlpha=f;ring(109,143,30+100*z,h,4)
  rect(125,106,230,37,dark);txt(a.huntEnd?'◆ WEAPON MEMORY ◆':'PHASE II  /  '+r[0],240,130,14,h)
 }else{
  c.globalAlpha=.3+.7*f
  rect(142,51,196,19,dark);txt(r[2].toUpperCase(),240,65,12,h)
  ring(x,y,reduce?33:50-28*z,h,2)
  if(!reduce){
   c.globalCompositeOperation='lighter'
   for(let j=0;j<16;j++){
    const ang=j*Math.PI/8+z*4,dx=Math.cos(ang),dy=Math.sin(ang),m=22+z*55
    const u=116+(x-116)*z,v=145+(y-145)*z
    switch(id){
     case 0:if(j<5)beam(x-70+z*70,y+60-j*10,x+66,y-60+j*10,3,h);break
     case 1:beam(120,110+j*3,u,v+Math.sin(z*20+j)*22,1,h);rect(u,v+j*2,7,2,'white');break
     case 2:ring(x+dx*m,y+dy*m,6,gold,2,.6);break
     case 3:rect(20+(z*620+j*47)%480,85+j*10,45,4,h);break
     case 4:beam(x+dx*m,y+dy*m,x+dx*100,y+dy*100,2,h);break
     case 5:beam(x+Math.sin(j*2+z*15)*16,j*y/16,x+Math.sin((j+1)*2+z*15)*16,(j+1)*y/16,4,h);break
     case 6:ring(210+j*17,251-(z*196+j*35)%180,4+j%6,h,1);break
     case 7:if(j<6)ring(x,y,14+j*10,h,2,.2+f*.42);break
     case 8:beam(u+dx*m,v+dy*m,u+dx*(m-15),v+dy*(m-15),3,h);break
     case 9:beam(x+dx*50,250,x+dx*(1-z)*55,y+dy*40,2,h);break
     case 10:if((j+Math.floor(z*6))%2)rect(x-60+j%4*30,y-60+Math.floor(j/4)*30,29,29,h+'6a');break
     case 11:if(j<4)beam(100,134,team[j%team.length].x,team[j%team.length].y-20,2+f*7,h);break
     case 12:beam(x+dx*m,y+dy*m,x+dx*(m+13)-dy*10,y+dy*(m+13)+dx*10,2,h);break
     case 13:if(j<7)rect(x-38+12*j,y-36,3+j%3,12+52*f,h);break
    }
   }
  }
 }
 c.restore()
}
const echoesH=[
 ['The lift has no button for this floor.','A wet coat hangs on an invisible hook.','The contract changes. The target is now the killer.'],
 ['The first receiver is warm.','A child keeps breathing on the line.','Vex whispers his address. The wires recoil.'],
 ['The ticket machine prints a birth certificate.','Two coins fall out. They have Bit’s face.','Bit finds a rounding error worth a city.'],
 ['The skid marks run both ways.','Bit recognises the siren of a rescue vehicle.','Someone has finally cleared the road.'],
 ['Orra hears a ventilator keeping time.','A patient bracelet is caught in the gears.','The last recital ends in a flat tone.'],
 ['The blueprint has a margin full of doodles.','Small hands have worn the handles smooth.','A child signed the order to build a god.'],
 ['Senna can feel someone braiding his hair.','A hundred tiny voices sing the same note.','A name rises to the surface. It is his.'],
 ['The bedside clock has no hands.','There are claw marks on the inside of the door.','All the scratches point away from the bed.'],
 ['The wax remembers a heartbeat.','One egg is still warm.','Kesh sings the breakfast call. Something answers.'],
 ['The first grave is lined with teeth.','The roots repeat a name Kesh will not translate.','Six flowers turn to face the crew.'],
 ['A pawn has scratched a map into its base.','Every square leads back to the barracks.','Atlas opens the gate on the eighth rank.'],
 ['Something has deleted the target coordinates.','The barrel is still warm after a century.','Atlas hears his own countdown begin.']
]
const phaseH=['Blade steals 24 turn','Extra group shock','Life theft doubles','Burning wheels','Unmarked saint guards','Arc hits all','Deeper poison','Marked hits recoil','Brood grows faster','Spreads spores','Rook fortifies','Orbital aftershock']
