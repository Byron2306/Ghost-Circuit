const spells=[
['Arc Net',2,0,1,'All enemies • 16 damage and −8 charge.'],
['Mend',1,0,2,'Restores 50 HP to the most injured standing ally.'],
['Breakwater',2,0,3,'All enemies • 32 damage. Removes guard.'],
['Starfall',3,0,5,'All enemies • 54 damage.'],
['Frost Wire',1,60,0,'One enemy • 23 damage. Resets charge to zero.'],
['Second Wind',2,110,0,'Revive a fallen ally with 75 HP.'],
['Static Bloom',2,140,0,'All enemies • 26 damage. Marks each target.'],
['Oblivion',3,190,0,'One enemy • 80 damage, plus 34 on a mark.'],
['Chorus',2,0,99,'All allies • heal 40 HP and clear poison.']]
function knows(j){return !!flags['spell'+j]||spells[j][3]>0&&level()>=spells[j][3]&&j!==8}
function spellInfo(j){let [s,m,c,l,d]=spells[j];return s+' • '+m+' energy • '+d+' '+(knows(j)?'Learned.':j===8?'Complete the letter quest.':c?'Sable City • '+c+' CR.':'Learn at level '+l+'.')}
function academy(j=4){mode='shop';store58=zone===18?7:3;buyer58=j;let [s,m,c]=spells[j];ui('LUMEN  /  SPELLS     '+credits+' CR',spellInfo(j),...spells.slice(4,8).map(([n],i)=>[n,()=>academy(i+4)]),[knows(j)?'Owned':'Learn '+c,!knows(j)&&credits>=c?()=>{credits-=c;flags['spell'+j]=true;effect(3);academy(j)}:null],['Leave',walk])}
let foes=[],pending=[],chosen,casting=false,bookPage=0
function formation(){
let list=pending;pending=[]
if(!wild||!list.length){foes=[enemy];enemy.kind=wild;chosen=enemy;return}
foes=list.map((m,j)=>{let hp=Math.round(m.hp*(list.length===3?.48:.64))
let [x,y]=(list.length===2?[[66,142],[152,231]]:[[55,134],[158,176],[65,243]])[j]
return {...enemy,x,y,n:m.n,kind:m,hp,max:hp,s:m.s*(list.length===3?.58:.72),g:j*13,slot:j}})
if(mission.startsWith('mind')){let f=foes[1];f.hp=f.max=f.kind.hp;f.s=f.kind.s;for(let a of [foes[0],foes[2]])a.hp=a.max=mission==='mind4'?260:205}if(mission.startsWith('cat')){let f=foes[1];Object.assign(f,{hp:f.kind.hp,max:f.kind.hp,s:f.kind.s});for(let u of [foes[0],foes[2]])u.hp=u.max=205}
if(mission==='kinJaw')shape48()
if(mission==='mindFare')inspector47()
if(mission==='tithe46')shape46()
if(mission==='rootwatch')build45()
if(mission==='rootheart'){Object.assign(foes[1],{hp:1080,max:1080,s:65});for(let u of [foes[0],foes[2]])u.hp=u.max=210}
if(mission==='gmcourt'){Object.assign(foes[1],{hp:820,max:820,s:52});for(let u of [foes[0],foes[2]])u.hp=u.max=175}
if(mission==='erase10'){
 let f=foes[1];Object.assign(f,{n:'REDACTOR',hp:540,max:540,s:51,kind:{...f.kind,n:'REDACTOR',d:45,skill:'ERASE',trait:'heavy'}})
 for(let u of [foes[0],foes[2]])u.hp=u.max=113
 if(flags.live10)pulse=3}
if(mission==='audit'){let boss=foes[1];Object.assign(boss,{n:'COLLECTOR',hp:395,max:395,s:43});for(let u of [foes[0],foes[2]])u.hp=u.max=136}
choose(foes[0])}
function choose(p){enemy=chosen=p;wild=p.kind}
const alive=()=>foes.filter(f=>f.hp>0)
function switchTo(p){if(!p||!active||!p.hp)return;choose(p);beep();if(casting)book(bookPage);else commands(active)}
function cycle(step=1){let v=alive();switchTo(v[(v.indexOf(chosen)+step+v.length)%v.length])}
function book(j=0){casting=true;bookPage=j
let list=spells.map((s,k)=>k).filter(knows),p=active
if(!list.includes(j))j=0
let [s,m]=spells[j]
ui(p.n+'  /  '+p.mp+' ENERGY   •   '+enemy.n,spellInfo(j),...list.map(k=>[spells[k][0],()=>book(k)]),['Cast '+s,p.mp>=m&&(j!==5||team.some(u=>!u.hp))?()=>castSpell(j):null],['Back',()=>commands(p)])}
function castSpell(j){if([1,5,8].includes(j))callout(j===1?2:3);let p=active,[s,cost]=spells[j];p.mp-=cost;casting=false
let damage=[16,-50,32,54,23,-75,26,80,-40][j],targets=[0,2,3,6].includes(j)?alive():[enemy]
if(j===7&&enemy.mark){damage+=34;enemy.mark=false}
if(damage<0){
targets=team.filter(u=>j===5?!u.hp:u.hp).sort((a,b)=>a.hp-b.hp)
if(j!==8)targets=targets.slice(0,1)
}
let hits=[]
for(let q of targets){
if(j===0&&!q.cut20&&!q.recoverB)q.g=Math.max(0,q.g-8)
if(j===2)q.guard=false
if(j===4&&!q.cut20&&!q.recoverB)q.g=0
if(j===6)q.mark=true
if(j===8)q.poison=0
let d=damage>0?damage+Math.round(power(p.i)*(targets.length>1?.45:1)):damage
if(q.guard&&d>0){d=Math.ceil(d/2);q.guard=false}
d=shield9(q,tune55(p,q,s.toUpperCase(),d));let before=q.hp;q.hp=clamp(q.hp-d,0,d>0?q.max:maxLife(q.i));hits.push([q,before-q.hp])}
p.g=0;active=null;anim={p,q:targets[0],d:damage,name:s.toUpperCase(),hits,j,time:t,len:1.05}
ui(p.n+'  /  '+s,hits.map(([q,d])=>q.n+' '+(d<0?'+':'−')+Math.abs(d)).join('  •  '))}
function spellFx(a,r){
let col=[aqua,'#8effbc','#58adff',gold,'#78ddff',gold,'#e277ff',pink,aqua][a.j]
for(let [q,d] of a.hits){
let x=q.x,y=q.y-(foes.includes(q)&&foes.length===1?56:33)
c.save();c.globalCompositeOperation='lighter'
for(let l=0;l<3;l++){let f=(r+l*.12)%1;ring(x,y,5+f*42,col,1,.52+f*.4)}
for(let i=0;i<10;i++){let angle=i*.628+r*4,dx=Math.cos(angle)*37,dy=Math.sin(angle)*35
if(a.j===3||a.j===7){let h=(r*2+i*.12)%1;beam(x+dx+48*(1-h),y-110*(1-h),x+dx+36*(1-h),y-80*(1-h),3,col)}
else if(d<=0)txt('+',x+dx,y+dy+25-r*50,15,col)
else beam(x+dx,y+dy,x+dx*.45,y+dy*.45,2,col)}
c.restore();if(r>.38)txt((d<0?'+':'')+Math.abs(d),x,y+8-r*27,19,col)}}
function groupBars(){
for(let p of foes){if(!p.hp)continue
let x=p.x-34,y=p.y+2
rect(x,y,68,14,dark);rect(x+2,y+2,64*p.hp/p.max,4,pink);rect(x+2,y+8,64*p.g/100,3,gold)
if(p===chosen){rect(x,y+12,68,2,aqua);txt('▼',p.x,p.y-70,14,aqua)}
if(forecast20(p).stopped)txt('✓',p.x+28,p.y-53,13,aqua);else if(p.mark||p.count%2)txt((p.mark?'◆ ':'')+(p.count%2?'!':''),p.x+28,p.y-53,13,gold)}}
function pack(){
let count=zone===0&&level()===1?2:Math.random()<.45?3:2
let pool=regions[zone].filter(i=>i!==wild.id);pending=[wild]
while(pending.length<count)pending.push(roster[pool.splice(Math.floor(Math.random()*pool.length),1)[0]])}
const bit6=audio20('data:audio/mpeg;base64,{{assets/18-media.mp3}}')
const medic38=["Multiple fares detected.", "Please form an orderly queue.", "Medical assistance arriving.", "Everyone back on your feet!", "My battery is not a charity.", "No extra charge."]
function callout(j){if(playRole18('BIT',medic38[j]))return;let at=[1.72,5.57,9.56,13.7,17.6,21.7][j];clip7(bit6,at,at+1.94)}
const stage6=new Image;stage30(stage6,'data:image/png;base64,{{assets/19-media.webp}}');const floor6=new Image
stage30(floor6,'data:image/png;base64,{{assets/20-media.webp}}')

let art6
function ground6(a,b,i,j,k,r){
let ix=Math.floor(i/3),iy=Math.floor(j/3),u=((i%3)+3)%3,v=((j%3)+3)%3
let row=zone===5?1:zone===6?0:zone===7?1:zone?zone-1:2
let col=zone===1&&ix===12?1:zone===3&&ix===12?2:Math.floor(random(ix+13,iy+2)*4)
if(!zone)col=0
let size=floor6.width/4
c.drawImage(floor6,col*size+4+u*(size-8)/3,row*size+4+v*(size-8)/3,(size-8)/3,(size-8)/3,a-12,b-12,24,24)
if(k===9){rect(a-12,b-12,24,24,'#04082099')
if(zone===4||zone===3){buildings.push([zone===4?(r>.86?13:r>.68?14:12):9,a,b+15,zone===4?40:53]);return}
if(i%3===0&&j%3===0&&(zone!==2||r>.38))buildings.push([zone===1?Math.floor(r*3):zone===2?r>.45?4:5:6+Math.floor(r*2),a,b+35,78])}
}
function air6(){
for(let i=0;i<45;i++){
let x=(i*101+Math.sin(i+t*.5)*13+480)%480,y=((i*479+(zone===1?210:-12)*t)%270+270)%270
if(zone===1)beam(x,y,x-2,y+7,.8,'#8cddff6a')
else rect(x,y,2,2,[aqua,pink,gold,aqua,'#f595ff',gold][zone]+'88')}}
Object.assign(labels,{school:'Lumen',ira:'Ira',post:'Post Office',chime:'Bell',tower:'Uplink'})
points[1].push([30,39,40,'school'],[42,39,41,'ira'])
points[4].push([26,30,42,'post'])
points[3].push([42,23,43,'chime'])
points[2].push([36,29,44,'tower'])
const ira=['You’re the cab from the old photograph.','My brother was on that pier.','He sent me a postcard this morning.','The stamp is thirty years old.','Follow the bells into the Hollow.','I know that voice.','Welcome home, little brother.'].map(x=>'IRA|'+x)
const sol=['This is the last post office on the moon.','I have one letter left to deliver.','The address just says, my sister.','I kept the lights on for her.','I was afraid she might forget me.','I can see her now.','Thank you for waiting.'].map(x=>'SOL|'+x)
function postHint(){return flags.spell8?'Last Post complete • Chorus learned.':!flags.started?'Meet Ira east of the item shop in Sable City.':!flags.mail?'Search the Hollow for the post office at 26, 30.':!flags.bell?'Ring the Bell at 42, 23 in the temple.':!flags.sent?'Restore the Uplink at 36, 29 in Relay Station.':'Return to Ira at 42, 39 in Sable City.'}
function postStory(id){
let remind=()=>talk(['BIT|'+postHint()],walk)
if(id==='school')return academy()
if(id==='ira'){
if(!flags.started){flags.started=true;return talk([ira[0],ira[1],ira[2],ira[3],'VEX|There’s a hole in the card. Like somebody punched a ticket.','IRA|He always did that so I could read the stars through it.',ira[4],'LAST POST|Find the post office in the Hollow at 26, 30. Track this case in Menu → Log.'],walk)}
if(!flags.sent||flags.spell8)return remind()
talk(['BIT|Incoming call. Caller has been on hold for thirty years.',sol[5],ira[5],'IRA|Sol? What was the name of the dog we stole?','SOL|We never stole a dog. We stole the fence.',ira[6],sol[6]],()=>{mode='choice';ui('LAST POST  /  RETURN ADDRESS','The post office can project Sol at the market, or keep his voice on the air for other families.', ['Market',()=>postEnd(true)],['Broadcast',()=>postEnd(false)])});return}
if(id==='post'){
if(!flags.started)return talk(['TERMINAL|Registered mail only. Bring the card from Ira in Sable City.'],walk)
if(flags.mail)return remind()
return talk([sol[0],sol[1],sol[2],'VEX|Ira sent us. What’s in the envelope?','SOL|My last shift. I fed it to the sorting machine before the air went. Now it thinks I’m a parcel.',sol[3],'BIT|I have a surprising amount of professional experience with this.'],()=>{flags.mail=true;talk(['VEX|The stamp sings when I touch it. Let’s try the temple bell.'],walk)})}
if(id==='chime'){
if(!flags.mail||flags.bell)return remind()
return talk(['BELL|A chord rises from the floor. Each note has a different return address.',flags.senn?'SENNA|He can hear us. Let him speak first.':'VEX|Sol? You can speak now.',sol[4],'VEX|She’s kept your room for thirty years. I think you’re safe.'],()=>{flags.bell=true;talk(['BIT|Address decoded. The uplink at Relay Station can transmit him.'],walk)})}
if(!flags.bell||flags.sent)return remind()
mode='choice';ui('SORTING OFFICE  /  DEBT DUE','Three collection drones have seized the uplink. Clear them to send Sol’s letter.', ['Fight',()=>{postal=true;pending=[roster[12],roster[14],roster[15]];wild=pending[0];battle(5)}],['Leave',walk])}
function postEnd(market){flags.spell8=true;flags.market=market;credits+=125;talk([market?'IRA|He’s already correcting my prices. I missed that.':'SOL|If you have a name, I have a line. Go ahead. I’m listening.','CHORUS LEARNED|125 credits. Chorus heals 40 HP and removes poison from all standing allies.'],walk)}
let postal=false

