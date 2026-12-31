// R22 • Ship visits leave the field position and formation intact.
const berths22=new Image
stage30(berths22,'{{assets/berths22.webp}}')
points[11].push([10,6,11,'quarters22']);labels.quarters22='Quarters'
let aboard22=false,preview22=false,room22=-1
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
 if(k>=8)units.forEach(u=>ward24(u,20))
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
function deck22(){
 mode='deck22';room22=-1
 ui('THE PEREGRINE   /   '+(preview22?'PREVIEW • UNSAVED':'CREW QUARTERS'),'Choose a cabin. Finish both personal quests to unlock a pair scene. Bit and Atlas will play chess as soon as both are aboard.',
 ...arcs22.slice(0,6).map((a,i)=>[party[i].n+(done22(i)?' ✓':''),present22(i)?()=>cabin22(i):null]),['Chess',present22(5)?()=>chess22():null],['Bonds',bonds22],[preview22?'Title':'Return',leave22],...(flags.nyr?[['Nýr',()=>cabin22(7)]]:[]),...(flags.briggs?[['Briggs',()=>cabin22(6)],['Bay 13',enter26]]:[]))
}
function cabin22(i,hint=''){
 if(!present22(i))return deck22()
 mode='deck22';room22=i
 let a=arcs22[i],key='arc22_'+i,s=flags[key]||0,back=['Deck',deck22],head=party[i].n+'  /  '+a[1]
 function advance(n){set22(key,n);cabin22(i)}
 if(!s)return ui(head,'Inspect the '+a[2].toLowerCase()+' to start this crew story.',[a[2],()=>talk(a[3],()=>advance(1))],back)
 if(s===1)return ui(head,(hint?hint+' ':'')+a[4],...a[5].map((v,j)=>[v,()=>j===a[6]?talk([a[8]],()=>advance(2)):cabin22(i,a[7])]),back)
 if(s===2)return ui(head,a[9],...a[10].map((v,j)=>[v,()=>talk([a[11][j]],()=>{flags['kept22_'+i]=j;beep(450,.35,1350);advance(3)})]),back)
 ui(head+'  ✓',a[11][flags['kept22_'+i]].split('|')[1],['Memory',()=>talk([...a[3],a[8],a[11][flags['kept22_'+i]]],()=>cabin22(i))],['Bonds',bonds22],back)
}
const order22=[4,0,1,2,3,5]
function ready22(k){return linksD[k].ids.every(i=>present22(i)&&(k===4||done22(i)))}
function bonds22(){
 mode='deck22';room22=-2
 ui('THE PEREGRINE   /   BONDS','Select a pair to view the requirement, replay a scene or switch its Teamwork bonus on or off.',
 ...order22.filter(k=>k<6||flags.briggs).map(k=>[linksD[k].name,()=>pairMenu22(k)]),['Deck',deck22])
}
function pairMenu22(k){
 mode='deck22';room22=-2
 let l=linksD[k],on='bond22_'+k,off='off22_'+k,got=flags[on]
 let needs=l.ids.map(i=>!present22(i)?'Recruit '+party[i].n:k!==4&&!done22(i)?'Finish '+arcs22[i][1]:'').filter(Boolean)
 ui(l.crew+'   /   '+pair22[k][0],(needs.length?needs.join(' • ')+'. ':'')+l.name+' ◆ '+pair22[k][1],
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
 if(flags.briggs||flags.nyr&&r===-1){
  const cabin=r===-1,h=cabin?115:76
  for(let j=0;j<(cabin?(flags.nyr?8:7):12);j++){
   const x=9+j%4*117,y=30+Math.floor(j/4)*h,k=order22[j],l=linksD[k],i=cabin?j:6
   const ok=cabin?present22(j):ready22(k),col=ok?swatches[cabin?i:l.ids[1]]:'#7988a0'
   rect(x,y,113,h-4,col);image22(cabin?i:l.ids[0],x+1,y+1,111,h-6)
   rect(x+1,y+1,111,h-6,ok?'#090c2533':'#090c25dd')
   if(ok)(cabin?[i]:l.ids).forEach((v,n)=>bustC(v,x+(cabin?57:29+n*55),y+2,h-22))
   rect(x+1,y+h-34,111,29,'#04081bee')
   txt(cabin?party[i].n:l.crew,x+56,y+h-23,10,col)
   const label=cabin?arcs22[i][1]:l.name
   txt(label,x+56,y+h-10,Math.min(10,165/label.length),'white')
   rect(x+2,y+2,33,12,dark)
   txt(!ok?'LOCK':cabin?done22(i)?'DONE':'0'+(i+1):flags['bond22_'+k]?flags['off22_'+k]?'OFF':'ON':'NEW',x+18,y+11,8,gold)
  }
  return
 }
 for(let j=0;j<6;j++){
  let x=9+j%3*156,y=30+Math.floor(j/3)*115,k=order22[j],l=linksD[k],ok=r===-1?present22(j):ready22(k),i=r===-1?j:l.ids[0],col=ok?swatches[i]:'#71819f'
  rect(x,y,150,109,col);image22(i,x+1,y+1,148,85)
  rect(x+1,y+1,148,85,ok?'#07061e32':'#060921db')
  if(ok){if(r===-1)bustC(i,x+106,y+9,85);else l.ids.forEach((v,n)=>bustC(v,x+40+n*70,y+13,76))}
  let s=r===-1?party[i].n:l.crew
  rect(x+1,y+66,148,42,'#070d21ee');txt(s,x+7,y+81,11,col,'left')
  txt(r===-1?arcs22[i][1]:l.name,x+7,y+100,10,'#fff','left')
  let tag=r===-1?!ok?'AWAY':done22(i)?'DONE':flags['arc22_'+i]?'ACTIVE':'0'+(i+1):flags['bond22_'+k]?flags['off22_'+k]?'OFF':'ON':ok?'READY':'LOCK'
  rect(x+3,y+3,42,14,dark);txt(tag,x+24,y+13,9,gold)
 }
}
cv.addEventListener('pointerdown',e=>{
 if(mode!=='deck22'||room22>=0)return
 let b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*480/b.width-9,y=(e.clientY-b.top)*270/b.height-30
 if(flags.briggs){
  const h=room22===-1?115:76,j=Math.floor(x/117)+4*Math.floor(y/h)
  if(x>=0&&x<468&&y>=0&&j<(room22===-1?7:12)&&$('nav').children.length>6)$('nav').children[room22===-1&&j===6?9:j]?.click()
  return
 }
 if(x>=0&&y>=0&&x<468&&y<230&&x%156<150&&y%115<109)$('nav').children[Math.floor(x/156)+3*Math.floor(y/115)]?.click()
})
