// The Hollow Brood. The Hive follows scent, never a real-time clock.
const broodK25=new Image
stage30(broodK25,'{{assets/hiveK.webp}}')
let hiveK25
const chambersK25=[
 {name:'The moult',ink:'#75ffac',beast:3,voice:'Do not let it learn your name.',
  sign:'Something knocked on the hull from inside a sealed sample jar. I broke the seal. A whole coastline fell out.',
  echo:'ATLAS counted the footprints on the beach. All eighty-four tonnes of him left no mark. Something his size had already walked the route, backwards.',
  scar:'The beach is a cast of my skin. The ocean fills the lines in my palm. Down there, a ship is trying to signal us.',
  rule:'The hive answers a scent backwards. Exchange sap and ash. Salt stays salt. Sing all five notes.',
  help:'Start at the right edge of the parent trail. The first answer is SAP.',
  patrol:[2,3,7,6],nodes:'S..H.P..!.BG',bridges:[[5,6],[2,6],[7,11]]},
 {name:'Borrowed eggs',ink:'#ffcb61',beast:4,voice:'The Orchard grows a body for every voice it hears.',
  sign:'The eggs in this room have windows. Behind each, a family is eating supper. They pass the same bowl from window to window.',
  echo:'A shell opens. Inside is a tiny kitchen with six empty chairs. On the table, an egg with a window. Something taps the glass from our side.',
  scar:'We leave the clutch warm. A hundred little voices say goodnight in perfect unison. One waits until we turn away to say it again.',
  rule:'Share nine drops. The middle egg needs twice the left. The right needs one more than the left. Empty the sac.',
  help:'Try two drops on the left. You can reset the whole clutch for free.',
  patrol:[4,5,9,8],nodes:'S.!B...H.P.G',bridges:[[1,2],[6,7],[8,9]]},
 {name:'The drowned choir',ink:'#74dfff',beast:2,voice:'Every voice I carry just held its breath.',
  sign:'We are under a sea with no surface. Sound arrives before it is made. I hear Vex say goodbye. She is asleep on the ship.',
  echo:'A glass animal drifts past. Its bell contains the Peregrine. Bit blinks the landing lights. Above us, two stars blink back.',
  scar:'The water falls upwards. For one second I hear the thing outside the hive trying to whistle through the holes between galaxies.',
  rule:'Mute every active beat. Each gill flips the beats marked below it. Combine gills until the choir falls silent.',
  help:'Only the first gill touches beat 1. Work from the left, one beat at a time.',
  patrol:[1,2,6,5],nodes:'S..P!B...H.G',bridges:[[1,5],[6,10],[2,3]]},
 {name:'Marrow span',ink:'#ff8285',beast:11,voice:'Stay in the spaces where the lungs used to be.',
  sign:'The arch above us bears the serial of a Crown gun. Bone has grown around the breech. The weapon is still warm.',
  echo:'In the marrow a blind creature tends a garden of spent shells. It plants each one point down. It is waiting for the soldiers to grow back.',
  scar:'The ribs turn towards us. The whole bridge is a feeler. Beyond it, a second bridge rises from another world to touch the first.',
  rule:'Carry one pulse along every nerve exactly once. Start at A. Revisit joints freely. Spent nerves go dark.',
  help:'Finish at D. Circle through B and C before taking the long way around the outside.',
  patrol:[6,7,11,10],nodes:'S.H..!.B.P.G',bridges:[[0,4],[5,9],[2,6]]},
 {name:'Choir of shells',ink:'#ffedba',beast:12,voice:'It is dreaming of autumn. We never had that season.',
  sign:'The empty suits stand in rows. Each contains the last breath of a soldier. I can smell which ones believed they were going home.',
  echo:'An empty shell offers me a cup. Another holds out a basket. I have never told this hive about the woman who came to my roots.',
  scar:'I peel off the false face. Beneath it is the night sky as seen from the far side. Our sun has a little hook through it.',
  rule:'One shell is occupied. Only that shell lies. Test the four claims, then isolate the impostor.',
  help:'Assume each shell is occupied in turn. Its claim must be false and all three others true.',
  patrol:[5,6,10,9],nodes:'S.P..B.!H..G',bridges:[[0,1],[5,6],[10,11]]},
 {name:'The outer lid',ink:'#dc98ff',beast:15,voice:'If you hear me asking to come aboard, please count how many of me are already there.',
  sign:'The stars close for a moment. Now I understand why none of our astronomers ever found the edge of the hive.',
  echo:'Somewhere outside, a face bends over a microscope. A pin descends through the dark. Every compass on the Peregrine points up.',
  scar:'It sees us. We are the coloured part of its eye. When it looks at another star, a million of my people call the movement spring.',
  rule:'Seal three pupils together at 0. Each lid turns two pupils in opposite directions. The rings wrap after 5.',
  help:'Turn the outer lid twice, then work on the middle. Watch the inner pupil move in reverse.',
  patrol:[2,6,5,1],nodes:'S..H.PB!...G',bridges:[[4,5],[2,3],[9,10]]}
]
const sitesK25=[[36,77],[151,61],[287,83],[436,60],[66,146],[192,133],[314,153],[405,127],[38,212],[158,203],[274,214],[437,207]]
const linksK25=[]
for(let p=0;p<12;p++){
 if(p%4!==3)linksK25.push([p,p+1])
 if(p<8)linksK25.push([p,p+4])
}
const countK25=n=>starsA25(n)
// Scar tissue blocks a different set of links in each chamber.
const scarsK25=[
 [[0,4],[4,8],[6,10]],
 [[0,1],[4,5],[2,6],[9,10]],
 [[0,4],[1,2],[5,9],[7,11]],
 [[1,5],[4,5],[6,7],[9,10]],
 [[1,2],[4,8],[6,10],[7,11]],
 [[1,5],[3,7],[5,9],[6,10]]
]
const reachableK25=(w,p,q)=>!scarsK25[w.i].some(([a,b])=>a===Math.min(p,q)&&b===Math.max(p,q))
const revealedK25=(w,p,q)=>reachableK25(w,p,q)&&(w.scanned||!w.d.bridges.some(([a,b])=>a===Math.min(p,q)&&b===Math.max(p,q)))
const hunterK25=w=>w.d.patrol[w.s.tick%4]
const nextHunterK25=w=>w.d.patrol[(w.s.tick+1)%4]
function openK25(){
 if(!['title','walk','field25'].includes(mode)||tour21)return
 const sim=mode==='title'||mode==='field25'&&lab25.home
 if(!sim&&!flags.kesh){
 if(mode==='field25')walk()
 return flash14('Find Kesh in the Seed Vault')
 }
 if(!sim)changeLead25(4)
 silence();keys={};path=[];focusTarget=null;mode='hive25'
 hiveK25={sim,f:sim?{}:flags,i:0}
 denK25()
}
function exitK25(){
 let sim=hiveK25.sim
 silence();hiveK25=null;keys={}
 if(sim)title();else walk()
}
function denK25(){
 let w=hiveK25;w.page='den';silence()
 ui('KESH   /   '+(w.sim?'DREAM • NO SAVES':'THE HOLLOW BROOD'),'Follow a cutting into the hive. Carry each husk through its gate for 60 credits. Recover all six for another ending.',
 ...chambersK25.map((d,i)=>[(w.f.huskK>>i&1?'◆ ':w.f.bloomK>>i&1?'✓ ':roman25[i]+' ')+d.name,w.sim||!i||w.f.bloomK>>(i-1)&1?()=>enterK25(i):null]),
 ['Biosense',manualK25],['Wake',exitK25],['The eye',w.f.bloomK===63?eyeK25:null])
}
function manualK25(){
 hiveK25.page='guide'
 ui('HIVE INSTINCT  /  BIOSENSE','Use Biosense to expose hidden paths, the organ and false shelters. The hunter advances once per step. Shedding skin freezes it for the next two steps.', ['Back',denK25])
}
function enterK25(i){
 let w=hiveK25
 Object.assign(w,{i,d:chambersK25[i],page:'story',s:{p:0,hp:3,tick:0,frozen:0,moult:2,solved:false,husk:false,ate:false},scanned:false,forecast:false,log:[],flash:-3,lock:null})
 silence();playRole18('KESH',w.d.voice)
 ui(roman25[i]+'  /  '+w.d.name,w.d.sign,['Descend',()=>{silence();walkK25()}],['Replay',()=>playRole18('KESH',w.d.voice)],['Leave',denK25])
}
function walkK25(msg){
 let w=hiveK25,s=w.s;w.page='walk'
 ui(w.d.name.toUpperCase()+'  /  '+(w.scanned?'BIOSENSE':'SURFACE'),msg||(!w.scanned?'Press B to read the living trails. Travel along one thread at a time.':'P organ • H husk • + heal • ! mimic • G gate. Avoid the hunter and its next red ring.'),
 ...['↑','→','↓','←'].map((k,j)=>[k,()=>stepK25(j)]),
 [w.scanned?w.forecast?'Trail · B':'Pulse · B':'Sense · B',senseK25],['Shed · Q',s.moult&&!s.frozen?shedK25:null],['Undo · U',w.log.length?undoK25:null],['Intel',()=>{w.page='guide';ui('KESH  /  HIVE INSTINCT','Sense before moving. A red ring warns of the next strike. The hunter can also bite if you step onto it.', ['Resume',()=>walkK25()])}],['Leave',denK25])
}
function senseK25(){
 let w=hiveK25
 if(w.scanned)w.forecast=!w.forecast
 w.scanned=true;w.flash=t;beep(110,.45,690);heartK25()
 walkK25(w.forecast?'Pulse shows the next three steps. The hunter bites on departure and arrival. B returns to scent.':null)
}
function shedK25(){
 let w=hiveK25,s=w.s
 if(!s.moult||s.frozen)return
 w.log.push({...s});s.moult--;s.frozen=2;beep(560,.3,68)
 walkK25('A shell in your shape keeps breathing. The hunter waits for two steps.')
}
function undoK25(){
 let w=hiveK25
 if(!w.log.length)return
 w.s=w.log.pop();w.flash=-3;walkK25()
}
function stepK25(j){
 let w=hiveK25,s=w.s,p=s.p,n=p+[-4,1,4,-1][j]
 if(n<0||n>11||Math.abs(p%4-n%4)>1||!revealedK25(w,p,n))return walkK25('No visible thread. Press B for Biosense or try a different direction.')
 let tile=w.d.nodes[n]
 if(tile==='G'&&!s.solved)return walkK25('The lid will not open. Solve the organ P first.')
 if((tile==='P'||tile==='H')&&!w.scanned)return walkK25('You smell something buried here. Use Biosense first.')
 w.log.push({...s})
 let bite=n===hunterK25(w)
 if(s.frozen)s.frozen--
 else s.tick++
 s.p=n
 let hurt=bite||n===hunterK25(w)||tile==='!'
 if(hurt){s.hp--;beep(160,.38,38);heartK25(true);w.flash=t}
 else beep(260+j*38,.12,96)
 if(!s.hp){
 w.page='lost'
 return ui('THE HIVE WEARS YOU','The others see you walk back onto the ship. You are still down here, watching from inside its eye.',['Undo',undoK25],['Regrow',()=>enterK25(w.i)],['Leave',denK25])
 }
 if(tile==='P'&&!s.solved)return puzzleK25(!w.lock)
 if(tile==='H'&&!s.husk){
 s.husk=true;w.page='husk'
 let echo=w.d.echo
 if(w.i===3&&w.f.recordA)echo=w.f.recordA===1?'ATLAS is still on the open channel. Every shell in the marrow answers him with a different dead soldier’s voice.':'The shells recite the names ATLAS sealed away. The hive heard them through the soles of his feet.'
 return ui('MEMORY HUSK   /   '+roman25[w.i],echo,['Carry',()=>walkK25()],['Undo',undoK25])
 }
 if(tile==='G')return harvestK25()
 if(tile==='B'&&!s.ate){s.hp=3;s.ate=true;return walkK25('The nectar tastes like something you once hoped for. All three hearts restored.')}
 walkK25(hurt?'One heart lost. It has learned the shape of your footsteps.':'')
}
function harvestK25(){
 let w=hiveK25,b=1<<w.i,f=w.f
 w.page='won'
 let paid=w.s.husk&&!(f.huskK&b)
 f.bloomK|=b
 if(w.s.husk)f.huskK|=b
 if(!w.sim){if(paid)credits+=60;checkpoint14(true)}
 ui('CHAMBER OPEN  /  '+(paid&&!w.sim?'60 CR':w.s.husk?'HUSK SAFE':'NO HUSK'),w.d.scar,
 ...(w.i<5?[['Deeper',()=>enterK25(w.i+1)]]:f.bloomK===63?[['The eye',eyeK25]]:[]),['Hive',denK25],['Wake',exitK25])
}
function eyeK25(){
 let w=hiveK25
 w.page='eye'
 ui('THE EYE  /  WHAT DO WE SHOW IT?','With Kesh deployed, closing the lid grants 8 shield per ally. Looking back gives +6 initiative. Six husks mark the first enemy and unlock both effects together.',
 ['Close lid',()=>fateK25(1)],['Look back',()=>fateK25(2)],['Blink twice',w.f.huskK===63?()=>fateK25(3):null],['Hive',denK25])
}
function fateK25(n){
 let w=hiveK25;w.page='end';w.f.fateK=n
 if(!w.sim)checkpoint14(true)
 let answer=({cut:'The severed root is quiet.',keep:'The passengers hold their breath.',door:'Someone opens the little door.'})[w.f.ending12]||'The seed vault goes quiet.'
 ui('KESH   /   '+['','DARK ADAPTATION','PARALLAX','ANSWERED'][n],answer+' '+['','I close the lid. For one night every species in the sky dreams of the same dark room.','I look up. A thing older than distance lifts its head from the lens. It is afraid of us.','I blink twice. For a thousand years nothing happens. Then every star blinks twice. The next blink comes from inside the ship.'][n],['Hive',denK25],['Wake',exitK25])
}
// In the campaign Kesh can track unread field clues by scent.
function trailKesh25(){
 if(tour21||!flags.kesh||lead25()!==4||zone!==file25().z)return
 let target=file25().sites.filter((v,j)=>!(study25()>>j&1)).sort((a,b)=>dist(a,here())-dist(b,here()))[0]
 if(!target||dist(target,here())<=1.65)return
 let [ox,oy]=camera(),dx=target[0]-X,dy=target[1]-Y,len=Math.hypot(dx,dy)
 for(let j=0;j<6;j++){
 let r=22+j*8+(reduce?0:t*15%8)
 if(r>=len*T)break
 let x=ox+X*T+dx*r/len,y=oy+Y*T+dy*r/len
 ring(x,y,1+j*.3,'#8dffb8',1)
 }
}
const nervesK25=['AB','BC','CA','AD','DC','CE','ED']
const scentsK25=['Sap','Ash','Salt'],trailK25=[0,2,1,0,1]
const gillsK25=[3,6,12,8]
function puzzleK25(reset=false,msg){
 let w=hiveK25,i=w.i
 if(reset){w.lock=[[],[0,0,0],[1,0,1,1],['A'],[],[4,5,3]][i];w.hint=false;w.past=[]}
 w.page='organ'
 let labels=[scentsK25,['Left','Middle','Right'],['Gill A','Gill B','Gill C','Gill D'],['A','B','C','D','E'],['A','B','C','D'],['Outer','Middle','Inner']][i]
 ui('ORGAN  /  '+w.d.name,msg||(w.hint?w.d.help:w.d.rule),
 ...labels.map((n,j)=>[n,()=>alterK25(j)]),['Undo',w.past.length?()=>{w.lock=w.past.pop();puzzleK25()}:null],['Reset',()=>puzzleK25(true)],[w.hint?'Rules':'Hint',()=>{w.hint=!w.hint;puzzleK25()}],['Retreat',undoK25])
}
function alterK25(j){
 let w=hiveK25,a=w.lock.slice(),pass=false
 let bad=msg=>{beep(116,.2,38);puzzleK25(false,msg)}
 switch(w.i){
 case 0:
 a.push(j)
 if(a.length===5){
 pass=a.every((v,k)=>v===[1,0,2][trailK25[4-k]])
 if(!pass)return bad('The hive rejects the trail. Check the first four notes or reset.')
 }break
 case 1:
 a[j]++
 if(a[0]+a[1]+a[2]===9){
 pass=a[1]===2*a[0]&&a[2]===a[0]+1
 if(!pass)return bad('One shell starves. Last drop returned. Undo or reset to redistribute.')
 }break
 case 2:
 a.forEach((x,k)=>a[k]^=gillsK25[j]>>k&1);pass=!a.some(Boolean);break
 case 3:{
 let dest='ABCDE'[j],edge=a[a.length-1]+dest
 if(!nervesK25.some(n=>sameK25(n,edge))||usedK25(a,edge))return bad('That nerve is absent or spent. Undo a junction.')
 a.push(dest);pass=a.length===nervesK25.length+1;break}
 case 4:
 pass=[j===2,j!==0,j===3,j!==1].every((v,k)=>v===(j!==k))
 if(!pass)return bad('The claims contradict that choice. The false face turns to follow you.')
 break
 case 5:
 a[j]=(a[j]+1)%6;a[(j+1)%3]=(a[(j+1)%3]+5)%6;pass=!a.some(Boolean);break
 }
 w.past.push(w.lock);w.lock=a
 beep(225+j*93,.25,pass?946:108)
 if(!pass)return puzzleK25()
 w.s.solved=true;w.lock=null;w.flash=t
 walkK25('The gate G opens. Your old skin whispers the name you had before you were born.')
}
function sameK25(a,b){return a===b||a===b[1]+b[0]}
function usedK25(path,e){return path.some((n,j)=>j&&sameK25(path[j-1]+n,e))}
function keyK25(k){
 let w=hiveK25
 if(k==='escape'){
 if(w.page==='den')exitK25()
 else if(w.page==='organ')undoK25()
 else denK25()
 return true
 }
 if(w.page==='organ'&&k==='u'){$('nav').children[$('nav').children.length-4].click();return true}
 if(w.page!=='walk')return false
 let j=['arrowup','arrowright','arrowdown','arrowleft'].indexOf(k)
 if(j<0&&k.length===1)j='wdsa'.indexOf(k)
 if(j>=0)stepK25(j)
 else if(k==='b')senseK25()
 else if(k==='q')shedK25()
 else if(k==='u')undoK25()
 else return false
 return true
}
function tapK25(e){
 let w=hiveK25,b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*cv.width/b.width-margin16,y=(e.clientY-b.top)*270/b.height
 if(w.page==='den'&&x>=0&&x<480&&y>=35&&y<243){let i=Math.floor(x/160)+3*Math.floor((y-35)/104);$('nav').children[i]?.click();return}
 if(w.page!=='walk')return
 let n=sitesK25.findIndex(([a,b])=>Math.hypot(x-a,y-b)<26),p=w.s.p
 if(n===p)return senseK25()
 let j=[-4,1,4,-1].indexOf(n-p)
 if(n>=0&&j>=0)stepK25(j)
}
function viewK25(i,x,y,width,height,u){
 let b=broodK25.width/3,h=broodK25.height/2
 c.drawImage(broodK25,i%3*b+5+Math.sin(u*.45)*3,Math.floor(i/3)*h+14+Math.sin(u*.8)*3,b-10,h-28,x,y,width,height)
}
function drawK25(){
 let w=hiveK25,i=w.i,d=chambersK25[i],u=reduce?0:t,col=d.ink,f=w.f
 if(w.page==='den'){
 rect(0,0,480,270,'#06091b')
 txt('KESH   /   THE HOLLOW BROOD',12,22,14,'#a3ffad','left')
 txt(countK25(f.huskK)+' / 6 HUSKS',466,22,11,gold,'right')
 chambersK25.forEach((a,j)=>{
 let x=5+j%3*158,y=35+Math.floor(j/3)*104,ok=w.sim||!j||f.bloomK>>(j-1)&1
 viewK25(j,x,y,153,99,u+j)
 rect(x,y+70,153,29,'#060a18df')
 if(!ok)rect(x,y,153,99,'#080b20b0')
 txt((f.huskK>>j&1?'◆ ':f.bloomK>>j&1?'✓ ':roman25[j]+' ')+a.name,x+76,y+88,11,ok?a.ink:'#a4afbb')
 })
 txt(w.sim?'REHEARSAL   •   NO SAVES':f.fateK?['','DARK ADAPTATION','PARALLAX','ANSWERED'][f.fateK]:'THE CUTTING IS AWAKE',240,258,10,'#b0fac5')
 return
 }
 if(['eye','end'].includes(w.page))i=5
 viewK25(i,0,0,480,270,u)
 if(i===w.i)driftK25(w,u)
 if(!reduce)for(let j=0;j<38;j++){
 let x=(j*79+Math.sin(j+u)*8+15)%480,y=270-(j*43+u*(9+j%12))%270
 rect(x,y,1+j%2,2,col+'ba')
 }
 if(w.page==='walk')return mapK25(w,u,col)
 if(w.page==='organ')return organK25(w,u,col)
 if(w.page==='guide'){
 paneW25(16,16,448,238,col)
 txt('KESH   /   BIOSENSE',240,43,15,col)
 ;['WASD or tap a connected sac to move.','B  Reveal trails. Press again to read the pulse.','P  Solve the organ to open the gate G.','H  Bring a memory husk to G for a reward.','+  Nectar heals once.  !  A mimic bites.','The hunter bites at its old AND new positions.','Q  Shed twice. Each freezes it for two steps.','U  Undo a step.  Pad A sense, X shed, Y undo.'].forEach((s,j)=>txt(s,34,71+j*23,12,j===5?pink:'white','left'))
 return
 }
 if(w.page==='story'){
 rect(0,0,480,270,'#05061944')
 body16({i:4,x:0},109,210,182,playing&&!reduce?1:0)
 paneW25(9,194,462,68,col)
 txt('KESH   /   '+d.name.toUpperCase(),21,213,11,col,'left')
 words25(d.voice,21,235,60,'white',12)
 return
 }
 if(w.page==='husk'||w.page==='lost'){
 rect(0,0,480,270,'#0506166b')
 creature12(d.beast,240,188+Math.sin(u*2)*4,174)
 }
 if(i===5&&w.page!=='husk'){
 let blink=reduce?0:Math.max(0,1-Math.abs(u%5-2.5)*4)
 if(blink){rect(0,0,480,137*blink,dark);rect(0,270-137*blink,480,137*blink,dark)}
 }
 paneW25(10,176,460,87,col)
 words25($('p').textContent,22,199,59,'white',12)
}
function mapK25(w,u,col){
 let s=w.s,a=hunterK25(w),b=s.frozen?a:nextHunterK25(w)
 rect(0,0,480,270,'#03061291')
 paneW25(4,3,472,29,col)
 txt('♥'.repeat(s.hp)+'·'.repeat(3-s.hp),15,23,16,pink,'left')
 txt('SHEDS '+s.moult,108,22,11,gold)
 txt(s.frozen?'HELD '+s.frozen:'HUNTER',205,22,11,s.frozen?aqua:pink)
 txt(s.husk?'◆ HUSK':'◇ HUSK',305,22,11,gold)
 txt(s.solved?'G OPEN':'G SEALED',416,22,11,s.solved?aqua:'white')
 for(let [p,n] of linksK25){
 if(!revealedK25(w,p,n))continue
 let [x,y]=sitesK25[p],[ex,ey]=sitesK25[n],near=p===s.p||n===s.p
 beam(x,y,ex,ey,6,'#070919')
 beam(x,y,ex,ey,near?3:2,near?col:'#9ca1ad')
 let k=(u*.52+p*.13)%1
 rect(x+(ex-x)*k-2,y+(ey-y)*k-2,4,4,col)
 }
 sitesK25.forEach(([x,y],p)=>{
 let v=w.d.nodes[p],mark=v==='G'?'G':v==='S'?'S':!w.scanned?'?':v==='B'?s.ate?'·':'+':v==='P'&&s.solved?'✓':v==='H'&&s.husk?'·':v==='.'?'·':v
 let ink=mark==='!'?pink:mark==='H'?gold:mark==='G'&&!s.solved?'#ac9fb8':col
 c.beginPath();c.arc(x,y,17,0,Math.PI*2);c.fillStyle='#0a1023';c.fill()
 ring(x,y,16+Math.sin(u*2+p),ink,2)
 if(p===b)ring(x,y,23+2*Math.sin(u*5),s.frozen?aqua:pink,2)
 if(p===a&&p===s.p)creature12(w.d.beast,x-18,y+14,29)
 else if(p===a)creature12(w.d.beast,x,y+18,38)
 if(p===s.p)body16({i:4,x:0},x,y+20,43)
 if(p===a||p===s.p){rect(x+11,y-23,16,16,dark);txt(mark,x+19,y-10,13,ink)}
 else txt(mark,x,y+5,16,ink)
 })
 if(w.forecast){
 for(let j=1;j<=3;j++){
 let n=w.d.patrol[(s.tick+j)%4],[x,y]=sitesK25[n]
 rect(x-28,y-19,16,15,'#530e2c')
 txt(j+s.frozen,x-20,y-7,11,'white')
 }
 }
 if(!reduce&&t-w.flash<.65)ring(...sitesK25[s.p],10+(t-w.flash)*520,col,2)
 rect(0,242,480,28,'#060b1eee')
 txt(w.forecast?'PULSE   /   NUMBERS = STEPS UNTIL ARRIVAL':w.scanned?'P ORGAN   H HUSK   + NECTAR   ! BITE   G EXIT':'B   /   FEEL THE THREADS UNDER THE SKIN',240,260,11,col)
}
function organK25(w,u,col){
 let i=w.i,a=w.lock
 paneW25(10,16,262,237,col);paneW25(283,16,187,237,col)
 txt(['SCENT MIRROR','NURSE SAC','GILL SONG','ONE PULSE','HOLLOW SHELL','ECLIPSE'][i],376,44,14,col)
 words25(w.d.rule,295,68,23,'white',11)
 words25(w.hint?w.d.help:'Use Hint for a clue. Undo or reset freely.',295,172,23,gold,11)
 if(i===0){
 for(let row=0;row<2;row++){
 txt(row?'ANSWER':'PARENT',142,65+row*96,12,col)
 for(let j=0;j<5;j++){
 let v=(row?a:trailK25)[j],x=46+j*48,y=101+row*96
 ring(x,y,20,[aqua,pink,gold][v]||'#728596',2)
 txt(scentsK25[v]||'·',x,y+4,11)
 }
 }
 }else if(i===1){
 txt((9-a.reduce((v,k)=>v+k,0))+' DROPS LEFT',141,53,13,gold)
 a.forEach((v,j)=>{
 let x=65+76*j
 ring(x,139,32,col,2,1.44)
 for(let k=0;k<v;k++)rect(x-11,176-k*9,22,6,gold)
 txt(['L','M','R'][j]+'  '+v,x,220,12)
 })
 }else if(i===2){
 for(let j=0;j<4;j++){
 let x=52+j*59
 ring(x,64,19,a[j]?gold:'#465968',2)
 if(a[j])ring(x,64,9+Math.sin(u*4)*2,col,6)
 txt(j+1,x,69,12)
 txt('ABCD'[j]+'  →  '+[ '12','23','34','4'][j],141,116+j*31,14,col)
 }
 }else if(i===3){
 let points=[[50,129],[104,54],[142,128],[156,215],[230,90]]
 for(let e of nervesK25){
 let [x,y]=points['ABCDE'.indexOf(e[0])],[ex,ey]=points['ABCDE'.indexOf(e[1])]
 beam(x,y,ex,ey,3,usedK25(a,e)?'#393549':col)
 }
 points.forEach(([x,y],j)=>{
 let n='ABCDE'[j]
 ring(x,y,15,n===a[a.length-1]?gold:col,3)
 txt(n,x,y+5,15)
 })
 }else if(i===4){
 ;['A • C is occupied','B • A is empty','C • D is occupied','D • B is empty'].forEach((s,j)=>txt(s,27,71+j*42,13,'white','left'))
 }else{
 a.forEach((v,j)=>{
 let r=96-29*j,h=[pink,gold,aqua][j]
 ring(140,134,r,h,2)
 for(let k=0;k<6;k++)txt(k,140+Math.sin(k*Math.PI/3)*r,139-Math.cos(k*Math.PI/3)*r,11,k===v?'white':h)
 ring(140+Math.sin(v*Math.PI/3)*r,134-Math.cos(v*Math.PI/3)*r,10,h,3)
 })
 txt('SELECTED +1   NEXT −1',140,244,10)
 }
}
// A short double pulse on each scan or bite. No repeating audio timers.
function heartK25(danger=false){
 if(!fx||!ac)return
 for(let i=0;i<2;i++){
 let at=ac.currentTime+i*.17,osc=ac.createOscillator(),gain=ac.createGain()
 osc.type='sine'
 osc.frequency.setValueAtTime((danger?172:112)-i*14,at)
 osc.frequency.exponentialRampToValueAtTime(38,at+.23)
 gain.gain.setValueAtTime(.001,at)
 gain.gain.exponentialRampToValueAtTime(.135,at+.018)
 gain.gain.exponentialRampToValueAtTime(.001,at+.25)
 osc.connect(gain);gain.connect(mixer);osc.start(at);osc.stop(at+.26)
 }
}
function driftK25(w,u){
 if(reduce)return
 let col=chambersK25[w.i].ink
 c.save()
 c.globalAlpha=.48
 for(let j=0;j<9;j++){
 let q=u*.8+j*11,x=(j*97+15*Math.sin(q)+30)%480,y=270-(j*59+u*14)%270
 switch(w.i){
 case 0:
 case 4:
 c.beginPath();c.moveTo(x,270);c.quadraticCurveTo(x+18*Math.sin(q),253,x+7*Math.cos(q),235+10*Math.sin(q));c.strokeStyle=col;c.lineWidth=2;c.stroke()
 break
 case 1:ring(x,41+Math.sin(q)*7,3+Math.sin(q)*2,col,1,1.6);break
 case 2:ring(x,y,2+j%4,col,1);break
 case 3:rect(x,270-y,2,4+j%5,col);break
 case 5:rect(240+Math.cos(q*.3)*(95+j*15),130+Math.sin(q*.3)*(35+j*9),3,3,col);break
 }
 }
 c.restore()
}
