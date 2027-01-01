const orchard=()=>zone>=22&&zone<28, grove=()=>zone-22
const black12=new Image
stage30(black12,'data:image/png;base64,{{assets/35-media.webp}}')


let trees12,maw12
const dir12=['Ash Shore','Bell Thicket','Salt Womb','Ivory Choir','Still Nursery','The First Mouth']
const tint12=['#ff9159','#53ffee','#ef88bd','#dcbdff','#ffd26a','#ff5548']
const new12=[
['Widow Bloom','BITE','venom'],['Pupil Moth','FIXATE','delay'],['Glass Knell','ECHO','drain'],['Inverted Hart','RUT','rush'],
['Husk Crab','MOLT','guard'],['Honey Mask','STING','venom'],['Pale Fisher','HOOK','shot'],['Wailing Cap','SPORES','fire'],
['Star Snail','REWIND','delay'],['Sky Pitcher','SWALLOW','leech'],['Cortex Choir','DISSONANCE','drain'],['Halo Eel','LASH','rush'],
['Antler Saint','TITHE','heavy'],['Red Orbit','COIL','guard'],['Root Seraph','CENSER','fire'],['First Mouth','RECALL','heavy']]
new12.forEach(([n,skill,trait],i)=>roster.push({n:n.toUpperCase(),skill,trait,id:i+40,hp:i===15?1080:265+i*8,d:i===15?55:29+i%5*3,s:45+(i%6)*3}))
const mapData12=[
[[36,46,12,'tax','Cab 07'],[18,30,10,'west','Bell Thicket'],[54,30,3,'east','Salt Womb'],[36,17,8,'north','Ivory Choir'],[36,30,0,'stump','Black stump'],[11,12,13,'cradle','Nursery'],[59,13,2,'supply','The moult'],[52,42,5,'stone','Footprints']],
[[36,47,14,'exit','Shore'],[16,35,1,'lichen','Soft moss'],[54,35,5,'toll','Toll stone'],[36,13,10,'bell','Sunk bell'],[14,15,13,'petal1','Lullaby'],[58,17,6,'skull','Antlers'],[36,28,2,'cache1','Shell']],
[[36,47,14,'exit','Shore'],[17,33,3,'eggs','Egg field'],[55,35,9,'teeth','Milk teeth'],[36,11,6,'bone','Jawbone'],[55,14,13,'petal2','Lullaby'],[15,15,7,'pool','Tide pool'],[36,27,2,'cache2','Shell']],
[[36,47,14,'exit','Shore'],[12,34,4,'ribs','Rib arch'],[56,36,5,'baton','Conductor'],[36,12,8,'organ','Pipe organ'],[12,13,13,'petal3','Lullaby'],[58,15,0,'hymn','Pew'],[36,26,2,'cache3','Shell']],
[[36,47,14,'exit','Shore'],[36,15,3,'bed','Empty bed'],[16,27,7,'swing','Swing'],[55,27,13,'light','Night light']],
[[36,47,14,'exit','Shore'],[36,12,15,'heart','First Mouth'],[18,31,6,'sister','Small skull'],[54,31,12,'falseCab','Cab 07'],[36,25,4,'scar','Graft']]]
mapData12.forEach((ps,i)=>{
 names.push(dir12[i]);points.push(ps.map(([x,y,k,id,n])=>{labels['o_'+id]=n;return [x,y,80+k,'o_'+id]}))
 regions[22+i]=[[0,1,2],[0,1,2,3],[4,5,6,7],[8,9,10,11],[5,9,13],[12,13,14]][i].map(k=>k+40)})
const scars12=()=>['bell12','bone12','organ12'].filter(k=>flags[k]).length
const notes12=()=>[1,2,3].filter(i=>flags['o_petal'+i]).length
function hint12(){
 if(flags.ending12)return 'Ash Shore • Cathedral for Chapter V or Cab 07 for Glass Meridian.'
 if(!grove())return scars12()===3?'Touch the Black stump. Three lullabies also open the Nursery.':'Recover three memories in any order. Use Map to walk to each landmark.'
 if(grove()===4)return 'Visit the empty bed. The south passage leads home.'
 if(grove()===5)return 'Follow the pulse north to the First Mouth.'
 if(flags[['','bell12','bone12','organ12'][grove()]])return 'Memory recovered. Look for the Lullaby or return south.'
 return ['','Read the Toll stone, then ring the Sunk bell.','Examine the Egg field. Follow the teeth north to the Jawbone.','Question the Conductor, then reach the Pipe organ.'][grove()]}
function index12(){
 mode='map';let pts=visible()
 ui(names[zone]+'  /  '+scars12()+' memories • '+notes12()+' lullabies',hint12(),...pts.map(p=>[label(p),()=>go11(p[3])]),['Back',walk])}
function road12(i,j,g){
 if(i<5||i>67||j<6||j>50)return 9
 if(Math.abs(i-36)<=2||points[g+22].some(p=>Math.abs(j-p[1])<=1&&(i-p[0])*(i-36)<=8))return 6
 let a=i-36,b=j-27
 let k=[Math.sin(i*.41)+Math.cos(j*.47),Math.cos(i*.71+1.7*Math.sin(j*.3)),Math.cos(Math.hypot(a,b)*.62),Math.sin((j+.022*a*a)*.9),Math.cos(.38*a)*Math.cos(.48*b),Math.cos(Math.atan2(b,a)*9+.18*Math.hypot(a,b))][g]
 return k>.46?9:6}
function soil12(x,y,i,j,k,r){
 let g=grove(),h=tint12[g],u=x-12,v=y-12,f=reduce?0:t
 if(k===9){
 rect(u,v,24,24,'#06051a')
 if(i<5||i>67||j<6||j>50){if(r>.47)rect(u+r*19,v+random(j,i)*23,1,2,h);return}
 rect(u,v+4+5*Math.sin(i+f),24,1,h+'28');rect(u+r*9,v+15,12,1,h+'44')
 if((i+j)%3===0||r>.8)buildings.push([[0,1,3,4,7,9][g],x,y+16,42+Math.floor(38*r)])
 else if(r>.53)buildings.push([[5,10,6,8,13,15][g],x,y+12,34])
 return}
 rect(u,v,24,24,['#302237','#103345','#452143','#2b2047','#442737','#381425'][g])
 for(let m=0;m<8;m++){let l=random(i+m,j-m),d=random(j,i+m);rect(u+17*l,v+22*d,2+l*6,1+m%2,m%3?'#08081c55':h+'30')}
 for(let [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(road12(i+a,j+b,g)===9){
 let p=u+(a>0?21:0),q=v+(b>0?21:0);rect(p,q,a?3:24,b?3:24,h+'68');rect(p,q,a?1:24,b?1:24,h)}
 if(i===36||r>.85){for(let l=-12;l<12;l+=2){let w=Math.sin((j*24+l)*.14)*5
 rect(x+w,y+l,3,2,'#080b1d');rect(x+w+2,y+l,1,2,h+'98')}
 if(!reduce)rect(x+4*Math.sin(f*3),y+10-(f*12%20),2,2,h)}
 if(r>.96)buildings.push([g===5?15:13,x,y+6,19])}
function pollen12(){
 let h=tint12[grove()],f=reduce?0:t
 for(let j=0;j<55;j++){let x=(j*137+7*Math.sin(f+j))%cv.width-margin16,y=270-((j*77+f*(6+j%9))%270);rect(x,y,j%3===0?2:1,2,h+'af')}
 for(let i=0;i<5;i++){let n=5+i*7;rect(-margin16,i*7,cv.width,7,'#05041b27');rect(-margin16,270-n,cv.width,7,'#05041b2b')}
 if(mode==='walk'){
 rect(136,4,213,16,dark);txt(names[zone].toUpperCase()+'  /  '+scars12()+' • '+notes12(),242,16,10,h)
 if(grove()===5&&!flags.ending12&&Math.sin(f*.8)>.45){c.save();c.globalAlpha=.4;draw8(4,240-52*Math.cos(f*.75),139+32*Math.sin(f*.7),53);c.restore()}}}
function vista12(){
 c.drawImage(black12,0,0,480,270)
 if(!reduce)for(let i=0;i<68;i++){let y=260-(i*31+t*(7+i%7))%251;rect(i*119%479+Math.sin(i+t)*5,y,1,2,i%3?'#ffba69':'#afffff')}}
function quick12(){
 mode='orch';let has=!!newest14(3)
 ui('IV  /  THE BLACK ORCHARD','Separate save • level 8, six crew. Pick the outcome of the Glass Meridian hearing.',...['Shells','Network','Individual choice'].map((n,i)=>[n,()=>{start();xp=730;boost=7;credits=1250;kit=8;equip=party.map(()=>[2,2]);Object.assign(flags,{preview12:true,chapter2:true,rescued:true,boarded:true,finish10:true,landed11:true,done11:['shell','net','choice'][i],verdict:'names',kesh:true,atlas:true,senn:true,orra:true,chime10:true,teaDone:true,prayer9Done:true,bloom9Done:true,star9Done:true,brace9Done:true,order:[0,4,1,3]});cityDock(0);arrive12()}]),['Resume orchard',has?()=>loadGame(4):null],['Title',title])}
function jump12(g){distance=40+Math.random()*24;dock(22+g,36,g?44:40)}
function arrive12(){
 if(crossingNeeded56(3,arrive12))return
 silence();mode='orch'
 ui('THE BLACK ORCHARD  /  APPROACH','The planet disappears every eleven seconds. On the third pass, Bit realises it is blinking.', ['Land',()=>{
 jump12(0);if(flags.arr12)return;flags.arr12=true;checkpoint14(true)
 talk(['BIT|Surface temperature, thirty-seven degrees. Everywhere. Including the night side.','ATLAS|We have landed on a roof. Something below is knocking.','VEX|Kesh, tell them who we are.',quote(0,1),'UNDER THE GROUND|I am Kesh, keeper of the garden.','BIT|That reply was transmitted nine seconds before you spoke.',flags.done11==='shell'?'MAKER|The new hands we built in Meridian just pointed at your ship.':flags.done11==='net'?'KEEPER|I can see your landing lights through my kitchen sink.':'COPY|Eight million people just asked me to close the same window.','KESH|If you hear me asking to come aboard, please count how many of me are already there.','ASH SHORE|Take the three paths. Bring the memories back to the stump.'],walk)}],['Bell Gardens',()=>cityDock(0)])}
const dream12=(...s)=>talk(s,walk)
function offer12(key,msg,ids){mode='choice';ui('ORCHARD  /  '+names[zone],msg,['Engage',()=>conflict('root'+key,ids.map(i=>40+i))],['Back',walk])}
function memory12(k,lines){flags[k+'12']=true;dream12(...lines,'GROWTH RING  /  '+scars12()+' OF 3|'+(scars12()===3?'The Black stump is breathing. Return to Ash Shore.':'Find the other memories. The shore connects all three paths.'))}
function visit12(id){
 if(id.startsWith('deep'))return down45()
 if(id==='exit')return jump12(0)
 if(id==='tax')return arrive12()
 if(['west','east','north'].includes(id))return jump12(['','west','east','north'].indexOf(id))
 if(id==='supply')return shop(2)
 if(id==='stone')return dream12('VEX|Our footprints lead back to the cab.','BIT|Those are tomorrow’s. Look. You’ve got a different boot.')
 if(id.startsWith('cache')){flags['o_'+id]=true;kit+=2;credits+=120;return dream12('SHELL|Two medkits and 120 credits. The coins have tiny fingernails.')}
 if(id.startsWith('petal')){flags['o_'+id]=true;return dream12(['','FIRST VOICE|Close your eyes, my little coal.','SECOND VOICE|Keep a little of the night.','THIRD VOICE|So the sun can find its way back.'][grove()],'LULLABY  /  '+notes12()+' OF 3|'+(notes12()===3?'A cradle opens in the northwest of Ash Shore.':'One verse grows on each of the three paths.'))}
 if(id==='toll'){flags.code12=true;return dream12('TOLL STONE|At birth, ring low. At naming, ring high. At burial, ring low.','BIT|This entire graveyard has one birthday.')}
 if(id==='bell'){if(flags.bell12)return dream12('BELL|Something beneath the mud is quietly applauding.');return chime12('')}
 if(id==='lichen')return dream12('VEX|The moss keeps leaning into my hand.','KESH|It remembers being a dog.')
 if(id==='skull')return dream12('ATLAS|This stag has thirty-two radio aerials.','BIT|They’re all tuned to our emergency frequency.')
 if(id==='eggs'){flags.eggs12=true;return dream12('VEX|There are people in those shells. I know that coat.','BIT|Mara Vale. We left her on Glass Meridian.','KESH|The Orchard grows a body for every voice it hears.','VEX|What happens when the voice stops?','KESH|It keeps growing.')}
 if(id==='teeth')return dream12('BIT|One of these teeth is loose.','VEX|Leave it.','BIT|I would love to. It is following us.')
 if(id==='pool')return dream12('VEX|My reflection’s trying to tell me something.','REFLECTION|When we get home, check under the driver’s seat.')
 if(id==='bone'){if(flags.bone12)return dream12('JAWBONE|The jaw has closed around a single yellow thread.');if(!flags.eggs12)return dream12('KESH|Look in the Egg field first. West of the path.');return offer12('bone','A mouth the length of a street is trying to pronounce Vex. Break its teeth.',[4,6,7])}
 if(id==='ribs')return dream12('ATLAS|These ribs are moving.','KESH|Stay in the spaces where the lungs used to be.')
 if(id==='hymn')return dream12('PEW|A hymnal is open. Every line is the date of your next visit.')
 if(id==='baton'){flags.mute12=true;return dream12(flags.orra?'ORRA|This is the prayer we sing to wake a machine. Here the last note is missing.':'BIT|My service manual has the missing note. It’s the factory reset tone.','CONDUCTOR|When the choir takes a breath, will you give it back?')}
 if(id==='organ'){if(flags.organ12)return dream12('ORGAN|The pipes exhale once for every passenger.');if(!flags.mute12)return dream12('BIT|The Conductor is southeast.');return offer12('organ','The pipes sing in your own voices. The Cortex Choir drains energy on its second turn.',[8,10,11])}
 if(id==='cradle'){if(notes12()<3)return dream12('CRADLE|Three verses open the nursery. '+notes12()+' collected.');return jump12(4)}
 if(id==='light')return dream12('NIGHT LIGHT|Someone has painted the inside of the bulb black. A pinhole makes a single star.')
 if(id==='swing')return dream12('VEX|How long has that swing been moving?','ATLAS|I will stop it.','ATLAS|Something is sitting there.')
 if(id==='bed'){flags.bed12=true;return dream12('CHILD|When you come to get me, bring a spoon.','VEX|Why a spoon?','CHILD|Because I planted a door. We can dig it up together.','BIT|I have a teaspoon in the glove box.','NURSERY|You take a small white seed. Inside it, a handle turns.')}
 if(id==='stump')return truth12()
 if(id==='sister')return dream12('KESH|She lost a tooth here. I grew a whole new sister around it.','KESH|Neither one would speak to me after that.')
 if(id==='falseCab')return dream12('BIT|The other cab has my registration.','OTHER BIT|Please don’t make me drive them back again.')
 if(id==='scar')return dream12('VEX|Somebody already tried to cut this root.','KESH|Those are my teeth.')
 if(id==='heart')return heart12()}
function chime12(seq){
 mode='choice';ui('SUNK BELL  /  '+(seq||'·'),flags.code12?'Birth • low. Naming • high. Burial • low.':'Strike three notes. The Toll stone holds the order.',...['L','H'].map(n=>[n==='L'?'Low':'High',()=>{beep(n==='L'?155:670,.45,n==='L'?120:610);let v=seq+n
 if(v.length<3)return chime12(v)
 if(v!=='LHL')return dream12('BELL|Three sounds return. A fourth is trying to get out. Read the Toll stone.')
 offer12('bell','An antlered thing steps out of the echo. Its face is on the underside of its jaw.',[1,3,2])}]),['Leave',walk])}
function win12(k){
 if(k==='watch')return won45()
 if(k==='bell')return memory12(k,['CHILD|I am Kesh. I am seven rains old. When I grow up I will keep the garden.','VEX|Your voice was so small.','KESH|Listen to the second bell.','BURIAL REGISTER|Kesh. Seven rains. Interred under the first tree.','BIT|There is no eighth birthday.',...(flags.senn?['SENNA|Let me carry the noise.']:[])])
 if(k==='bone')return memory12(k,['BIT|I found a work order in the enamel. Six thousand two hundred and four bodies.','VEX|The passenger count.','ORDER|One cutting to be placed aboard the Peregrine. Harvest on arrival.','ATLAS|I signed for that crate. It asked me if I had eaten.','KESH|You said you had no mouth. I was so relieved.'])
 if(k==='organ')return memory12(k,['A RECORDING|If you can hear this, the fire has reached the nursery. Please send the boats.','VEX|That’s your voice.','KESH|Yes.','A RECORDING|All boats, come closer. Closer.','BIT|Forty ships answered. The roots grew through their engines before they could land.','KESH|I could feel every pilot trying to turn.'])
 flags.silenced12=true;decide12()}
function truth12(){
 if(scars12()<3)return dream12('STUMP|'+scars12()+' of three growth rings recovered. The missing voices are in '+['Bell Thicket','Salt Womb','Ivory Choir'].filter((n,i)=>!flags[['bell12','bone12','organ12'][i]]).join(' and ')+'.')
 if(flags.reveal12)return jump12(5)
 talk(['VEX|Show me where you buried him.','KESH|You’re standing on my tongue.','THE ORCHARD|The coast lifts. The sea drains between two rows of hills. For the first time in its life, the planet takes a breath.','KESH|His mother put him under my roots. She came back every evening to tell him about her day.','KESH|One evening I answered. She dropped her basket.','KESH|She came back with two cups.','VEX|You’re the tree.','KESH|All of it. This body is a cutting. I grew it small enough to get through an airlock.','VEX|And the rescue boats?','KESH|I called them. The fire hurt. I knew what would happen to them.','KESH|I used his voice because nobody comes when a forest screams.','BIT|Why did you ask us to bring you home?','KESH|I planted a root beneath every berth on the ark. Tonight they open. Every passenger will wake up inside me.','KESH|I want to stop myself.'],()=>{flags.reveal12=true;flags.bloom9Done=true
 talk(['KESH  /  GRAFT|Rend now heals every standing ally by 22. Kesh and Vex can use Root Circuit.','FIRST MOUTH|Take the north path. Put Kesh in Formation to use his new skill.'],()=>jump12(5))})}
function heart12(){
 if(flags.ending12)return dream12('KESH|It is the first time I have ever heard the wind from outside.')
 if(flags.silenced12)return decide12()
 talk(['FIRST MOUTH|Little branch. You’ve brought us a ship.','KESH|I’ve brought you a knife.','FIRST MOUTH|We remember your hand growing around it.'],()=>offer12('heart','Every second turn Recall drains the crew and heals the Mouth. Mark it with Breach or cut the link with Rend. Defeat its sentries to slow it.',[12,15,14]))}
function decide12(){
 mode='orch';ui('KESH  /  ONE ROOT LEFT','“I can sever the ark and lose the voices. Or carry them and never sleep. Vex, what would you do?”',['Sever the root',()=>end12('cut')],['Keep the voices',()=>end12('keep')],[flags.bed12?'Plant the door':'Locked • Nursery',flags.bed12?()=>end12('door'):null],['Return later',walk])}
function end12(k){
 flags.ending12=k
 let lines=k==='door'?['VEX|Bit, have you still got that spoon?','KESH|I dig a hole the size of a child’s fist. For the first time, I leave something on the other side of my skin.','CHILD|Do I have to stay?','KESH|No. You can come and go. All of you can.','THE ORCHARD|For nine minutes the stars disappear behind the departing lights.','BIT|Someone left two cups beside the door.']:k==='keep'?['VEX|You could carry them. But I can’t ask you to.','KESH|Then I will ask them.','THE ORCHARD|Forty ships turn on their running lights. One by one they go dark.','KESH|Some wanted to go. The others are here. I’ll take the night watch.']:['VEX|Let them go.','KESH|I have held his mother’s last morning for ten thousand years. She was going to the market.','KESH|I think I will let her get there.','THE ORCHARD|A single branch breaks. Every fruit falls at once.','KESH|I remember a basket. Was there something in it?']
 if(k==='cut')boost+=8;checkpoint14()
 talk(lines,()=>talk(['BIT|All passengers awake. No new roots.','VEX|What do you want me to call you?','KESH|Kesh. I would like to be eight.',flags.orra?'ORRA|That missing note just came back. The Machine Cathedral is answering us.':'BIT|An incoming signal. The Machine Cathedral is requesting a confession.','CHAPTER IV COMPLETE|'+({cut:'Ember • +8 crew attack.',keep:'Vigil • +20 crew HP.',door:'Threshold • one extra shielded hit per battle.'})[k]+' Save via Menu.'],()=>{mode='orch';ui('THE BLACK ORCHARD  /  EIGHT RAINS','Beneath the driver’s seat, something very small is practising the sound of a doorbell.',['Continue • V',approach13],['Ash Shore',()=>jump12(0)],['Glass Meridian',()=>cityDock(0)])}))}
function recall12(p,q){
 if(p.mark||p.pruned){p.mark=false;p.pruned=false;return act(q,0,'ROOT SEVERED')}
 let drained=0;for(let u of team)if(u.hp){let loss=Math.min(11,u.hp-1);u.hp-=loss;drained+=loss}
 p.hp=Math.min(p.max,p.hp+drained);return act(q,36,'RECALL')}
function dread12(){
 if(mission==='rootwatch')return iris45()
 if(mission!=='rootheart'||!foes[1]?.hp)return
 let f=foes[1],h=f.pruned||f.mark?aqua:pink
 ring(f.x,f.y-40,47,h,1)
 if(f.count%2||f.pruned||f.mark){rect(86,60,150,16,dark);txt(f.pruned||f.mark?'ROOT SEVERED':'RECALL • BREAK LINK',161,72,11,h)}
 if(!reduce&&anim?.name==='RECALL')for(let a of team)for(let j=0;j<16;j++){let u=(t*1.3+j/16)%1;rect(a.x+(f.x-a.x)*u,a.y-38+(f.y-a.y)*u+10*Math.sin(u*12),3,3,pink)}}
function creature12(i,x,y,w){
 const row=i>>2,col=i%4
 const b=[[0,310,615,930,1254],[0,310,622,922,1254],[0,313,622,945,1254],[0,312,604,913,1254]][row],a=[0,313,621,904,1254]
 let sx=b[col],sy=a[row],sw=b[col+1]-sx,sh=a[row+1]-sy
 if(i===14){sx=603;sw=307}
 if(i===6){sx=615;sw=308}
 if(i===3){sx=932;sw=322}
 c.drawImage(maw12,sx,sy,sw,sh,Math.round(x-w/2),Math.round(y-w),w,w)}
function echoArt12(){
 let f=reduce?0:t
 if(speaker==='THE ORCHARD'||speaker==='FIRST MOUTH'||speaker==='UNDER THE GROUND'){
 vista12()
 for(let j=0;j<5;j++)ring(240,111,22+(j*13+f*14)%65,'#ff7f4a55',1)
 if(speaker==='UNDER THE GROUND'){c.save();c.globalAlpha=.62;for(let j=0;j<6;j++)draw8(4,45+78*j,244+Math.sin(f*2+j)*6,83);c.restore()}
 rect(126,239,228,22,dark);txt(speaker,240,254,13,gold);return true}
 return false}

