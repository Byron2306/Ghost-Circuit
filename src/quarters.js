// R22 • Ship visits leave the field position and formation intact.
const berths22=new Image
stage30(berths22,'{{assets/berths22.webp}}')
points[11].push([10,6,11,'quarters22']);labels.quarters22='Quarters'
let picking67=false,aboard22=false,preview22=false,room22=-1
const arcs22=[
 ['NIGHT DISPATCH','The Last Passenger','Cab radio',
 ['VEX|Mum kept one fare on the meter for nine years. Two credits. No destination.','BIT|Driver log says she picked up a little boy under the floodwall.','VEX|I know that stop. I was the little boy. Play the tape.'],
 'Rain on corrugated iron. Two low foghorns, then the chains of a rising bridge. Where did she take you?',
 ['Skyport','Canal lift','Hospital'],1,'Listen for the lock chains. There’s water on both sides.',
 'VEX|She drove in circles until the shooting stopped. Said the long way was cheaper.',
 'What should the meter print?',['Paid in full','Keep it open'],['VEX|Two credits. First thing I ever bought with my own money was a ride home.','VEX|Leave it running. There might be another kid under that bridge.']],
 ['GALLEY','A Cup for Nobody','Tea maker',
 ['BIT|Someone orders tea every night at 03:14. Nobody drinks it.','VEX|You could stop making it.','BIT|I tried. At 03:15 I asked myself why nobody came.'],
 'The order predates the crew. Its sender uses the same serial number as the kettle’s only repair technician. Bit signed every repair.',
 ['Bit','Vex','A stowaway'],0,'Read the technician’s signature again.',
 'BIT|I scheduled a visitor. I appear to have forgotten the visitor part.',
 'Choose a new standing order.',['Two cups','One long break'],['BIT|I warmed the handle on your side. See? I know which side that is now.','BIT|I have cancelled the tea. Please remain seated for the next twelve minutes.']],
 ['RELIQUARY','A Heretic’s Rest','Pipe organ',
 ['ORRA|The smallest pipe in this organ is made from a child’s breathing tube.','VEX|Who put it there?','ORRA|I did. We were told to turn every breath into worship.'],
 'The score repeats in fours. Three notes rise, then the air valve opens. The fourth mark has no pitch. Restore the missing beat.',
 ['High C','Low C','Rest'],2,'The valve opens to let the singer breathe.',
 'ORRA|All these years I made her sing through the part where she could have stopped.',
 'Give the pipe another purpose.',['Wind chime','Return it'],['ORRA|Now she sings when the door opens. Only then.','ORRA|A clinic on Selene still uses this fitting. I asked.']],
 ['OBSERVATORY','Someone Else’s Sky','Star glass',
 ['SENNA|There’s a memory in my head of watching two suns set. I miss the second one so much it hurts.','VEX|Which one is yours?','SENNA|That’s the trick. I’ve never seen a sunset.'],
 'A memory moves with its owner. Close the shutters. The amber star vanishes, the blue one stays behind your eyelids. Which is the memory?',
 ['Amber','Blue','Both'],1,'Glass can block light. It can’t block a thought.',
 'SENNA|It belongs to a dying navigator. She wants someone to remember the colour, just in case.',
 'Where will you keep the blue sun?',['In the dome','With Senna'],['SENNA|I put it over the breakfast table. Now we can all complain about the glare.','SENNA|She can stay. We agreed on visiting hours.']],
 ['NURSERY','Do Not Feed','Root tray',
 ['KESH|Do not let it learn your name.','VEX|It’s a cutting.','KESH|It is my mother’s last tooth. It has begun asking for supper.'],
 'Three trays. One turns to the grow lamp. One follows your pulse. One mouths the words a half second before you speak. Find the tooth that remembers tomorrow.',
 ['Lamp','Pulse','Echo'],2,'It knows the end of your sentence before you do.',
 'KESH|It says tomorrow I will feed it my hand. It has always confused prediction with permission.',
 'Feed it something without a future.',['A shed scale','A dead leaf'],['KESH|It tried to bite me with my own childhood. I think I have an aunt now.','KESH|It is dreaming of autumn. We never had that season.']],
 ['DRY DOCK','The Weight of One','Load cradle',
 ['ATLAS|I recovered a distress pulse inside my left knee.','VEX|How long has it been there?','ATLAS|Eleven years. I thought it was the sound of walking.'],
 'The pulse persists with motors off. It stops on the hoist and returns when weight touches the deck. Isolate the trigger.',
 ['Heel plate','Gyroscope','Motor'],0,'Take the weight off the foot. Listen again.',
 'ATLAS|A rescue beacon. The last engineer under my foot lived. She left her call sign in the tread.',
 'Choose Atlas’s first outgoing message.',['I remember','Still walking'],['ATLAS|She replied. “I know. You lifted your foot.”','ATLAS|She sent back coordinates. There is a dance hall there. I will need a stronger floor.']]
]
const pair22=[
 ['Small change','Mark the target.', ['VEX|You still owe me two credits.','BIT|I bought a small share of the taxi.','VEX|Which part?','BIT|The passenger seat. I would like to sit up front with you.','VEX|Move the tools. The seat’s yours.']],
 ['The fourth beat','Delay the target by 20.', ['ORRA|I can hear the prayer even with the pipes out.','SENNA|May I listen?','ORRA|Please.','SENNA|That’s your own voice, Orra. It’s counting you in.','ORRA|Then count with me. And on four, neither of us sings.']],
 ['Soft landing','Both partners gain at least 18 shield.', ['ATLAS|The roots have reached my feet.','KESH|They believe you are a mountain.','ATLAS|Will it hurt them when I leave?','KESH|For a moment.','ATLAS|Then give me a pot. A mountain can travel.']],
 ['Fault current','Both partners gain 1 energy.', ['ORRA|The gods would have condemned this wiring.','VEX|Which bit?','ORRA|The loop that lets a dying machine change its mind.','VEX|Cut it?','ORRA|Run another one. I want it to have a second chance.']],
 ['Illegal opening','Clear crew poison.',[]],
 ['Blue autumn','Heal each partner by 20 more.', ['KESH|Your blue sun has put my garden to sleep.','SENNA|Sorry. I can move it.','KESH|Wait. I have never seen what my people dream when they are not hungry.','SENNA|What do you see?','KESH|A table. There are six places. Nothing on it. Nobody is afraid.']]
]
const present22=i=>members().some(p=>p.i===i),done22=i=>flags['arc22_'+i]===3
const real22=()=>!preview22&&!drill20&&runE<0&&demoD<0&&demoC<0
function bonus22(k){return (k<6||k>=8)&&real22()&&flags['bond22_'+k]&&!flags['off22_'+k]?' ◆ '+pair22[k][1]:''}
function apply22(k,units,f,mend){
 if(k===0&&f.hp)f.mark=true
 if(k===1)f.g=Math.max(0,f.g-20)
 if(k===2)units.forEach(u=>u.shieldD=Math.max(18,u.shieldD))
 if(k===3)units.forEach(u=>u.mp=Math.min(3,u.mp+1))
 if(k===4)team.filter(u=>u.hp).forEach(u=>u.poison=0)
 if(k===14)units.forEach(u=>advance24(u,20))
 if(k>=8&&k<14)units.forEach(u=>ward24(u,20))
 if(k===5)units.forEach(u=>mend(u,20))
}
function set22(key,v){flags[key]=v;if(!preview22)checkpoint14(true)}
function open22(){
 if(tour21||!['title','walk'].includes(mode))return
 silence();keys={};path=[];aboard22=true
 if(mode==='title'){
  reset();party=makeParty14();Object.assign(flags,{senn:true,orra:true,atlas:true,kesh:true,briggs:true,rescued:true})
  zone=11;X=10;Y=8;aboard22=preview22=true;return chess22()
 }
 deck22()
}
$('#open22').onclick=open22
function leave22(){silence();aboard22=false;if(preview22){reset();title()}else walk()}
// Choose one invitation from actual crew state. Opening it grants nothing.
function invitation72(){
 const pending=known67().filter(k=>!flags['bond22_'+k])
 const ready=pending.find(ready22)
 if(ready!==undefined)return {name:pair22[ready][0],hint:linksD[ready].crew+' • A shared scene is ready.',open:()=>pairMenu22(ready)}
 const ids=members().map(p=>p.i).filter(i=>!done22(i))
 const next=ids.find(i=>flags['arc22_'+i])??ids.find(i=>pending.some(k=>linksD[k].ids.includes(i)&&linksD[k].ids.some(done22)))??ids[0]
 if(next===undefined)return null
 const arc=arcs22[next],step=flags['arc22_'+next]||0
 return {name:arc[1],hint:party[next].n+' • '+['Inspect the '+arc[2].toLowerCase()+'.','A puzzle is waiting.','A decision is waiting.'][step],open:()=>cabin22(next)}
}
function deck22(){
 picking67=true;mode='deck22';room22=-1
 const crew=members(),invite=invitation72()
 ui('THE PEREGRINE   /   '+(preview22?'PREVIEW • UNSAVED':'CREW QUARTERS'),crew.filter(u=>done22(u.i)).length+' / '+crew.length+' stories • '+(invite?invite.hint+' '+invite.name:'All available cabin stories and bonds complete.'),
 ...crew.map(({n,i})=>[n+(done22(i)?' ✓':flags['arc22_'+i]?' ◆':''),()=>cabin22(i)]),
 ...(flags.atlas?[['Chess',()=>chess22()]]:[]),...(invite?[['Visit',invite.open]]:[]),['Bonds',bonds22],...(flags.briggs?[['Bay 13',enter26]]:[]),[preview22?'Title':'Return',leave22])
}
function cabin22(i,hint=''){
 if(!present22(i))return deck22()
 picking67=false;mode='deck22';room22=i
 let a=arcs22[i],key='arc22_'+i,s=flags[key]||0,back=['Deck',deck22],head=party[i].n+'  /  '+a[1]
 function advance(n){set22(key,n);cabin22(i)}
 if(!s)return ui(head,'Inspect the '+a[2].toLowerCase()+' to start this crew story.',[a[2],()=>talk(a[3],()=>advance(1))],back)
 if(s===1)return ui(head,(hint?hint+' ':'')+a[4],...a[5].map((v,j)=>[v,()=>j===a[6]?talk([a[8]],()=>advance(2)):cabin22(i,a[7])]),back)
 if(s===2)return ui(head,a[9],...a[10].map((v,j)=>[v,()=>talk([a[11][j]],()=>{flags['kept22_'+i]=j;beep(450,.35,1350);advance(3)})]),back)
 ui(head+'  ✓',a[11][flags['kept22_'+i]].split('|')[1],['Afterward',()=>after67(i)],['Memory',()=>talk([...a[3],a[8],a[11][flags['kept22_'+i]]],()=>cabin22(i))],['Bonds',bonds22],back)
}
const order22=[4,0,1,2,3,5]
const known67=()=>order22.filter(k=>linksD[k].ids.every(present22))
const aftermath67=[
 ['A strip of receipt paper hangs over the meter. Someone has drawn two people walking away from a cab.','Every night the meter ticks over by one second. Vex leaves the change in the tray.'],
 ['The second cup has a little notch for a charging cable.','There is a handwritten sign on the kettle. BACK IN FIFTEEN. The five has been rubbed out twice.'],
 ['A paper label on the pipe reads BREATHE HERE.','Orra has left the bellows open. Air moves through the pipes when the ship turns.'],
 ['At breakfast, two shadows now fall across each plate.','Senna sleeps with the shutters open. Some nights the whole corridor turns blue.'],
 ['Someone has left a family tree on the fridge. It has teeth marks.','A single brown leaf turns slowly beneath the lamp. A second one has started to grow.'],
 ['A call sign is scratched into the new heel plate, facing out.','The deck has fresh reinforcement. Someone has numbered the steps in chalk.'],
 ['A parcel comes back empty. The packing slip has a tiny muddy footprint on it.','The spare ticket stays tucked inside the wrist housing, safe behind the grease seal.'],
 ['A causeway of pink stone reaches halfway across the bowl. The other half is under diplomatic review.','A flag the size of a thumbnail flies from the hull. The invoice lists it as a continent.']
]
function ready22(k){return linksD[k].ids.every(i=>present22(i)&&(k===4||done22(i)))}
function after67(i){
 const j=flags['kept22_'+i]||0,key='after67_'+i
 if(!flags[key])set22(key,true)
 const msg=aftermath67[i][j],play=()=>play69(cue69('D',msg))
 const close=fn=>()=>{silence();fn()}
 ui(arcs22[i][0]+'  /  AFTERWARD',msg,['Cabin',close(()=>cabin22(i))],['Bonds',close(bonds22)],['Deck',close(deck22)],['Replay',play])
 play()
}
function bonds22(){
 picking67=true;mode='deck22';room22=-2
 ui('THE PEREGRINE   /   BONDS','Select a pair to view the requirement, replay a scene or switch its Teamwork bonus on or off.',
 ...known67().map(k=>[linksD[k].name,()=>pairMenu22(k)]),['Deck',deck22])
}
function pairMenu22(k){
 if(!known67().includes(k))return bonds22()
 picking67=false;mode='deck22';room22=-2
 let l=linksD[k],on='bond22_'+k,off='off22_'+k,got=flags[on]
 let needs=l.ids.map(i=>!present22(i)?'Recruit '+party[i].n:k!==4&&!done22(i)?'Finish '+arcs22[i][1]:'').filter(Boolean)
 ui(l.crew+'   /   '+pair22[k][0],(needs.length?needs.join(' • ')+'. ':'')+l.name+' ◆ '+pair22[k][1],
 ...(!ready22(k)?l.ids.filter(i=>present22(i)&&!done22(i)).map(i=>[party[i].n+' • Cabin',()=>cabin22(i)]):[]),
 [got?'Replay':'Watch',ready22(k)?()=>k===4?chess22():talk(pair22[k][2],()=>{if(!got)set22(on,true);pairMenu22(k)}):null],
 ...(got?[[flags[off]?'Enable':'Disable',()=>{set22(off,!flags[off]);pairMenu22(k)}]]:[]),['Bonds',bonds22],['Deck',deck22])
}
function image22(i,x,y,w,h){
 if(i===7)return panelT(5,x,y,w,h)
 if(i===6)return c.drawImage(briggs25,x,y,w,h)
 let sy=[5,383,762][i>>1],sh=i<4?365:485
 c.drawImage(berths22,6+627*(i%2),sy,614,sh,x,y,w,h)
}
function drawDeck22(){
 let r=room22
 rect(0,0,480,270,'#080e21')
 if(r>=0){
  let col=swatches[r],a=arcs22[r],s=flags['arc22_'+r]||0
  image22(r,0,0,366,248)
  if(!reduce)for(let j=0;j<25;j++)rect((j*133+Math.sin(t+j)*8)%320,232-(17*j+t*10)%220,1,1,col)
  rect(326,0,154,270,'#090f20');rect(326,0,2,270,col)
  rect(330,7,146,116,'#202744');bustC(r,402,10+(reduce?0:Math.sin(t*2)),121,0)
  txt(party[r].n,403,140,15,col);txt(a[0],403,156,10)
  for(let j=0;j<3;j++)rect(342+42*j,171,38,3,s>j?col:'#344361')
  txt(['01  /  INSPECT','02  /  SOLVE','03  /  CHOOSE','◆  COMPLETE'][s],403,194,11,gold)
  txt(s===3?a[10][flags['kept22_'+r]]:a[2],403,212,10)
  txt('+8 initial ATB',403,251,11,s===3?aqua:'#a4aec9')
  rect(0,229,326,41,'#050914ed');txt(a[1].toUpperCase(),12,255,16,col,'left');return
 }
 txt('P E R E G R I N E',11,19,13,aqua,'left')
 txt((preview22?'PREVIEW   /   ':'')+(r===-1?'CREW QUARTERS':'PAIR BONDS'),468,19,11,gold,'right')
 const {ids,cols,w,h}=grid67()
 if(!ids.length)txt('Two stories have yet to meet.',240,132,13,aqua)
 ids.forEach((id,j)=>{
  const x=8+j%cols*w,y=30+Math.floor(j/cols)*h,crew=r===-1?[id]:linksD[id].ids
  const ready=r===-1||ready22(id),col=ready?swatches[crew[0]]:'#78849d'
  rect(x,y,w-4,h-4,col);image22(crew[0],x+1,y+1,w-6,h-6)
  rect(x+1,y+1,w-6,h-6,ready?'#090c2533':'#090c25bb')
  crew.forEach((u,n)=>{
   const span=(w-6)/crew.length
   c.save();c.beginPath();c.rect(x+1+span*n,y+1,span,h-32);c.clip()
   bustC(u,x+1+span*(n+.5),y+3,Math.min(90,h-24));c.restore()
  })
  rect(x+1,y+h-31,w-6,26,'#04081bee')
  const name=r===-1?party[id].n:linksD[id].crew,label=r===-1?arcs22[id][1]:pair22[id][0]
  txt(name,x+w/2-2,y+h-20,Math.min(10,(w-11)*1.5/name.length),col)
  txt(label,x+w/2-2,y+h-9,Math.min(10,(w-10)*1.45/label.length),'white')
  const tag=r===-1?done22(id)?'DONE':flags['arc22_'+id]?'ACTIVE':'NEW':flags['bond22_'+id]?flags['off22_'+id]?'OFF':'ON':ready?'READY':'LOCK'
  rect(x+2,y+2,40,12,dark);txt(tag,x+22,y+11,9,gold)
 })
}
function grid67(){
 const ids=room22===-1?members().map(p=>p.i):known67()
 const cols=ids.length>12?5:ids.length>6?4:Math.min(3,Math.max(2,ids.length))
 return {ids,cols,w:Math.floor(464/cols),h:Math.floor(230/Math.max(2,Math.ceil(ids.length/cols)))}
}
cv.addEventListener('pointerdown',e=>{
 if(!picking67||mode!=='deck22'||room22>=0||document.querySelector('dialog[open]'))return
 const {ids,cols,w,h}=grid67(),b=cv.getBoundingClientRect()
 const x=(e.clientX-b.left)*cv.width/b.width-margin16-8,y=(e.clientY-b.top)*270/b.height-30
 const j=Math.floor(x/w)+cols*Math.floor(y/h)
 if(x>=0&&x<cols*w&&y>=0&&x%w<w-4&&y%h<h-4&&j<ids.length)$('nav').children[j]?.click()
})
