// The Peregrine. Coordinates are floor tiles. The actor's origin is at her feet.
const mural291=new Image()
stage30(mural291,'{{assets/rooms291.webp}}')
const deck291=[[13,26],[13,9],[41,26],[13,43],[41,9],[69,26],[41,43]]
const hues291=['#ffc171','#53efff','#fe83ca','#ff925a','#c691ff','#ff4869','#59eaff']
const sample291=['I am afraid.','They woke in shifts. I had four suns and seven hundred thousand mornings to arrange.','All of you.','I have forgotten how.','She taught it to me. She said you hated the last verse. It meant she was leaving the room.','I thought I had lost you.','It does. I always answer.']
let helm291,ops291,route291=[],target291
const aboard291=()=>mode==='ark29'&&page29==='deck'
function embark291(n=0){
 let [x,y]=deck291[n]
 helm291={x,y:y+2,face:3,step:0,lead:0}
 route291=[];target291=null
}
const tiles30=Uint8Array.from({length:80*49},(_,i)=>+tile291(i%80,Math.floor(i/80)))
function floor291(x,y){return x>=0&&x<80&&y>=0&&y<49&&!!tiles30[y*80+x]}
function tile291(x,y){
 for(let [u,v] of deck291){
  let a=Math.abs(x-u),b=y-v
  if(a<=10&&b>=-3&&b<=5)return !(a===7&&(b===-2||b===3))&&!(a===0&&b===-2)
  if(a<=14&&Math.abs(b)<=1&&x>=13&&x<=69&& (x<=41||v===26))return true
  if(a<=1&&u<=41&&y>=9&&y<=43&&Math.abs(b)<=9)return true
 }
 return false
}
function nearest291(x,y){
 return deck291.map(([u,v],i)=>[Math.hypot(x-u,y-v),i]).sort((a,b)=>a[0]-b[0])[0][1]
}
function cam291(){
 return [Math.round(helm291.x*20)-240,Math.round(helm291.y*20)-199]
}
function walkTo291(x,y,action=null){
 const q=[[Math.round(helm291.x),Math.round(helm291.y),null]],seen=new Set()
 route291=[];target291=null
 for(let j=0;j<q.length;j++){
  let p=q[j],[u,v]=p
  if(u===x&&v===y){
   while(p){route291.unshift(p);p=p[2]}
   target291=action;return
  }
  for(let [a,b] of [[u+1,v],[u-1,v],[u,v+1],[u,v-1]]){
   let k=a+100*b
   if(!seen.has(k)&&floor291(a,b)){seen.add(k);q.push([a,b,p])}
  }
 }
}
function inspect291(){
 if(flags.mother29){let i=near48();if(i>=0)return enter48(i)}
 route291=[];target291=null
 const [u,v]=deck291[cell29]
 if(Math.hypot(helm291.x-u,helm291.y-v+2)>2.45)return walkTo291(u,v-1,inspect291)
 if(ops291)return ops291()
 let line=flags.mother29?sample291[cell29]:['I am afraid.',sample291[1],sample291[2],'I have forgotten how.',sample291[4],'Were we going somewhere?',sample291[6]][cell29]
 story29([[3,lines291[line]?'PEREGRINE':'DECK LOG',line]],()=>map29())
}
function course72(){
 if(flags.home29)return sim29?'Kin follows the other Arks.':'Cab Seven is waiting. Kin follows the other Arks.'
 if(flags.mother29)return 'The far side • Confront the Interval. Kin can wait.'
 const missing=['Nursery','Last orchard','Voiceprint'].filter((_,i)=>!bit29(i))
 return missing.length?'Memories left • '+missing.join(' / '):'The mess • Open the new door.'
}
function chart291(){
 route291=[];target291=null
 room29('map',3,'PEREGRINE  /  '+places29[cell29].toUpperCase(),course72()+' Select a stop to walk there.',
 ['Back',()=>map29()],...places29.map((name,i)=>[name,()=>{map29();walkTo291(...deck291[i])}]),
 ...(flags.mother29?[['Family album',()=>album48(0,chart291)]]:[]))
}
function switch291(){
 const crew=members()
 helm291.lead=crew[(crew.findIndex(p=>p.i===helm291.lead)+1)%crew.length].i
 beep(390,.12,700)
}
function steer291(e){
 let k=e.key.toLowerCase()
 if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(k)){
  e.preventDefault();keys[k]=true;return true
 }
 if(!e.repeat&&['q','m','escape'].includes(k)){
  e.preventDefault();if(k==='q')switch291();else if(k==='m')chart291();else exit29()
  return true
 }
 return false
}
cv.addEventListener('pointerdown',e=>{
 if(mode!=='ark29')return
 const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)*480/r.width,py=(e.clientY-r.top)*270/r.height
 if(on48())return tap48(px,py)
 if(page29==='map'){
  const i=coords29.findIndex(([x,y])=>Math.abs(px-x)<37&&py>=y-16&&py<=y+29)
  if(i>=0){map29();walkTo291(...deck291[i])}
  return
 }
 if(!aboard291())return
 if(px>=375&&py<=71)return chart291()
 const [a,b]=cam291()
 let x=Math.round((px+a)/20),y=Math.round((py+b)/20)
 if(flags.mother29){let i=kin48.findIndex(({port:[u,v]})=>Math.abs(u-x)<=1&&y>=v-3&&y<=v);if(i>=0)return route48(i)}
 let [u,v]=deck291[cell29]
 if(Math.abs(x-u)<=1&&Math.abs(y-v+2)<=2)return walkTo291(u,v-1,inspect291)
 if(!floor291(x,y))return
 walkTo291(x,y)
})
function move291(dt){
 let p=helm291,dx=Number(!!(keys.d||keys.arrowright))-Number(!!(keys.a||keys.arrowleft))||axis21[0],
 dy=Number(!!(keys.s||keys.arrowdown))-Number(!!(keys.w||keys.arrowup))||axis21[1]
 if(dx||dy){route291=[];target291=null}
 else if(route291.length){
  let [a,b]=route291[0];dx=a-p.x;dy=b-p.y
  if(Math.hypot(dx,dy)<.03){
   p.x=a;p.y=b;route291.shift()
   if(!route291.length&&target291){let fn=target291;target291=null;fn()}
   return
  }
 }
 let d=Math.hypot(dx,dy)
 if(!d){p.step=0;return}
 const oldX=p.x,oldY=p.y
 let rate=Math.min(1,dt*(keys.shift||route291.length?10:6.4)/d)
 p.face=Math.abs(dx)>Math.abs(dy)?dx>0?2:1:dy>0?0:3
 if(floor291(Math.round(p.x+dx*rate),Math.round(p.y)))p.x+=dx*rate
 if(floor291(Math.round(p.x),Math.round(p.y+dy*rate)))p.y+=dy*rate
 travel51(Math.hypot(p.x-oldX,p.y-oldY))
 p.step+=dt*10
 let n=nearest291(p.x,p.y)
 if(n!==cell29){let held=keys;map29(n);keys=held}
}
function drawShip291(){
 let [a,b]=cam291(),p=helm291,z=reduce?0:t,col=flags.mother29?gold:hues291[cell29]
 rect(0,0,480,270,'#04051a')
 for(let j=0;j<140;j++)rect(((j*71-a*.23)%480+480)%480,((j*j*13-b*.17)%270+270)%270,1,1,j%3?'#546599':'#eefaff')
 c.save();c.translate(-a,-b)
 for(let i=0;i<7;i++){
  let [u,v]=deck291[i],x=u*20,y=v*20
  if(x<a-220||x>a+700||y<b-115||y>b+465)continue
  let tone=flags.mother29&&i===0?gold:hues291[i],m=i===0&&flags.mother29?7:i
  rect(x-213,y-188,426,117,'#151531')
  if(mural291.naturalWidth)c.drawImage(mural291,(m%2)*627+4,(m>>1)*313.5+34,618,208,x-209,y-184,418,112)
  for(let side of [-1,1])for(let k=0;k<4;k++){
   let cx=x+side*(206-k*4)
   rect(cx,y-186,4,116,k%2?'#17132b':'#484064')
   if(k===1)rect(cx,y-154,2,46,tone)
  }
  rect(x-210,y-73,420,3,tone)
 }
 for(let v=Math.floor(b/20);v<=Math.ceil((b+270)/20);v++)for(let u=Math.floor(a/20);u<=Math.ceil((a+480)/20);u++){
  if(!floor291(u,v))continue
  let x=u*20-10,y=v*20-10
  rect(x,y,20,20,'#10142c');rect(x+1,y+1,19,19,(u+v)%2?'#212847':'#1e2340')
  if((u*17+v*13)%11===0)for(let k=0;k<4;k++)rect(x+4,y+5+k*3,12,2,"#0c1025")
  rect(x+2,y+1,17,1,'#45476b');rect(x+3,y+4,2,2,'#131832')
  for(let [h,k] of [[1,0],[-1,0],[0,1],[0,-1]])if(!floor291(u+h,v+k)){
   let bx=x+(h>0?17:0),by=y+(k>0?17:0)
   rect(bx,by,h?3:20,k?3:20,'#615982')
   rect(bx,by,h?1:16,k?1:16,col)
  }
  if(u===13||u===41||v===26||v===9&&u<41||v===43&&u<41){
   let f=.45+.35*Math.sin(u+v-z*3)
   c.globalAlpha=f;rect(x+8,y+8,4,4,col);c.globalAlpha=1
  }
 }
 for(let [u,v] of route291)rect(u*20-1,v*20-1,3,3,gold)
 for(let i=0;i<7;i++){
  let [u,v]=deck291[i],x=u*20,y=v*20
  if(x<a-220||x>a+700||y<b-115||y>b+465)continue
  let tone=hues291[i],q=[1,2,4].indexOf(i),ready=q>=0&&!bit29(q)||!i&&solved29()&&!flags.mother29
  deckArt58(i,x,y,flags.mother29&&i===0?gold:tone,z)
  for(let h of [-140,140])for(let k of [-40,60]){
   rect(x+h-10,y+k-20,20,29,'#080c22');rect(x+h-8,y+k-17,16,24,'#3b3959')
   rect(x+h-6,y+k-16,12,3,tone);ring(x+h,y+k-20,10,tone,1,.32)
   glowC(x+h,y+k-23,9,tone,.7)
  }
  for(let j=0;j<28;j++)rect(x-182+j*53%365,y-76-((j*23+z*8)%96),1,2,tone)
  for(let j=0;j<7;j++)rect(x-16+j*5,y-49,3,Math.sin(j+z*3)*5-10,tone)
  rect(x-14,y-49,28,16,'#0a1129');rect(x-12,y-46,24,4,tone)
  ring(x,y-36,20+Math.sin(z*3),ready?gold:tone,1,.32)
  let label=['Mess','Cradle','Ferry','Actuator','Recorder','Interval','Bell'][i]
  txt((ready?'◆ ':'')+label,x,y-73,10,ready?gold:'white')
  let mate=[1,5,4,6,3,2,7][i]
  if(mate!==p.lead&&members().some(n=>n.i===mate))explorer59(mate,x+84,y+35,38,p.x*20>x+84?2:1,0,false)
 }
 if(flags.mother29)ports48(z)
 let x=Math.round(p.x*20),y=Math.round(p.y*20)
 ring(x,y,11,col,1,.28)
 explorer59(p.lead,x,y,37,p.face,p.step,!!p.step)
 c.restore()
 rect(5,5,148,18,'#060820e8');txt(places29[cell29].toUpperCase(),12,18,11,col,'left')
 rect(375,4,100,67,'#04081def')
 deck291.forEach(([u,v],i)=>{
  const X=391+u,Y=11+v
  trails29[i].forEach(j=>{if(i<j)beam(X,Y,391+deck291[j][0],11+deck291[j][1],1,'#79759a')})
  let q=[1,2,4].indexOf(i)
  rect(X-3,Y-3,7,7,q>=0&&!bit29(q)?gold:i===5?pink:hues291[i])
 })
 ring(391+p.x,11+p.y,5,'white',1)
 txt('M  •  DECK PLAN',425,67,9)
 rect(0,250,480,20,'#060720eb')
 txt('WASD / TAP   •   SHIFT RUN   •   E INSPECT   •   Q '+party[p.lead].n,240,264,10,aqua)
}

const calls291=['Peregrine. We need you.','Please.','Ancient mother. Awaken.','You’re not alone.','We remember.','REQUESTING ORBITAL SUPPORT.','Give ’em hell, sweetheart.','Glub. Demonstrate our superiority.']
const url291='{{assets/arkSpeech.mp3}}',speech291=new Audio()
let voiceReady30
async function preload291(){
 let src=url291
 if(src.startsWith('assets/')&&location.protocol!=='file:'){
  try{const r=await fetch(src);if(r.ok)src=URL.createObjectURL(await r.blob())}catch{}
 }
 speech291.preload='metadata';speech291.src=src
}
const lines291={"I am afraid.": [0.34, 2.64, "M"], "They woke in shifts. I had four suns and seven hundred thousand mornings to arrange.": [3.02, 10.59, "M"], "I have forgotten how.": [10.97, 13.73, "M"], "It does. I always answer.": [14.11, 17.29, "M"], "I don’t remember.": [17.67, 20.0, "M"], "All of you.": [20.38, 22.71, "M"], "She taught it to me. She said you hated the last verse. It meant she was leaving the room.": [23.09, 32.37, "M"], "I can shield you, or I can help you hear one another. Which would you like?": [32.75, 40.41, "M"], "I know what hurts. I cannot find the medicine.": [40.79, 45.74, "M"], "Vex? I am having difficulty remembering your face.": [46.12, 50.7, "M"], "Were we going somewhere?": [51.08, 53.94, "M"], "Oh. There you are.": [54.32, 57.13, "M"], "You have called for me so many times. This time, I came on my own.": [57.51, 64.98, "M"], "I thought I had lost you.": [65.36, 68.89, "M"], "There are so many…": [69.27, 71.97, "M"], "Specimen fourteen, your wheels need oil.": [72.35, 75.91, "M"], "Tea is ready. I counted twice.": [76.29, 79.95, "M"], "Close your eyes, children.": [80.33, 83.19, "M"], "Show me the manifest.": [83.57, 86.05, "V"], "That tune. Mum used to sing it when I was scared.": [86.43, 91.81, "V"], "VEX  /  Home. You were taking us home.": [92.19, 95.47, "V"], "You never left the room.": [95.85, 98.71, "V"], "The last passenger. Two credits. Mum kept that fare open for nine years.": [99.09, 105.48, "V"], "Cab Seven. Six thousand, two hundred and four passengers. Bring my daughter.": [105.86, 111.77, "V"], "Yeah, Mum. We grew up.": [112.15, 115.12, "V"], "Peregrine. We need you.": [115.5, 118.07, "V"], "I hear somebody counting us in her sleep. She starts over every time I move.": [118.45, 124.87, "S"], "She thought the archive died. Look at the branches. Every species out there is her family.": [125.25, 131.74, "S"], "How long have you been alone?": [132.12, 134.99, "S"], "What do you remember?": [135.37, 137.66, "S"], "Two tickets. Enough time to finish the tea.": [138.04, 141.75, "S"], "The relief operator who stayed behind.": [142.13, 145.05, "S"], "Two men who chose to share the rain.": [145.43, 149.15, "S"], "Listen.": [149.53, 150.39, "S"], "You’re not alone.": [150.77, 152.69, "S"], "Vex? I just did a head count. The ship says we have one more passenger than we have people.": [153.07, 159.89, "B"], "These aren’t hospital beds. They’re incubators. This one has an entire atmosphere.": [160.27, 165.01, "B"], "He thinks that button calls the admiralty.": [165.39, 168.3, "B"], "The tea ticket. You kept the kettle warm.": [168.68, 171.92, "B"], "The cab that asked me to fasten my organs.": [172.3, 175.77, "B"], "Please.": [176.15, 177.737, "B"], "If something happens to me, will you look after her?": [178.117, 183.207, "R"], "So had I. Then one night she cried and I got up. Start there.": [183.587, 189.007, "R"], "NYR: Glub. I demand that you sort this catalogue by importance.": [189.387, 194.607, "N"], "The admiralty. One bell. One answer.": [194.987, 198.617, "N"], "A whole ocean asking us to take the castle out of his bowl.": [198.997, 205.357, "N"], "Glub. Demonstrate our superiority.": [205.737, 208.597, "N"], "The woman who stayed in the chair.": [208.977, 210.847, "O"], "A priest who taught a machine to say no.": [211.227, 213.707, "O"], "Ancient mother. Awaken.": [214.087, 216.257, "O"], "The orchard became a door.": [216.637, 219.297, "K"], "A garden that remembered the dead.": [219.677, 222.837, "K"], "We remember.": [223.217, 225.407, "K"], "The chess match. Bit swore the bishop had always moved like that.": [225.787, 231.677, "A"], "A siege engine that chose to guard the garden.": [232.057, 235.377, "A"], "REQUESTING ORBITAL SUPPORT.": [235.757, 238.147, "A"], "The worn joint. You kept the old pin in your pocket.": [238.527, 244.187, "G"], "A man who asked what the repairs would cost before he asked if he would live.": [244.567, 249.107, "G"], "Give ’em hell, sweetheart.": [249.487, 252.057, "G"], "Three minutes after the last train, every screen aboard the Peregrine displays the same departure time. Eleven billion years ago.": [252.437, 261.857, "D"], "Your position has been confirmed. Resume evacuation. They have crossed the void.": [262.237, 268.217, "D"], "A drop of sea water. Someone drew a tiny crown on the label.": [268.597, 274.897, "D"], "A worn brass joint flexes inside the wall. Replace it for an extra shield charge, or let the ship grow it back for starting resonance.": [275.277, 286.807, "D"], "Two wheels. One patch. Adhesive eyes, assorted. One bell, audible from the bridge.": [287.187, 293.587, "D"], "Mnemonic Organic Transgalactic Habitat for Evolutionary Renewal. Primary function restored. Nurture.": [293.967, 302.647, "D"], "In Glass Meridian a stranger hums into a disconnected phone. In the Orchard, a billion wings pick up the next note.": [303.027, 312.907, "D"], "There are other Arks out there. Broadcasting will reveal us. Listening will leave them to choose.": [313.287, 321.057, "D"], "One by one, distant lights turn towards the little freighter.": [321.437, 326.597, "D"], "At dawn a single voice asks permission to come in.": [326.977, 332.067, "D"], "You carry a dead galaxy. Why will you not put it down?": [332.447, 338.957, "I"]}
function narrate291(text){
 const [a,b,role]=lines291[text]
 if(role==='A')return playRole18('ATLAS',text)
 if(role==='S')return playRole18('SENNA',text)
 if(role==='N'&&voices)glubT()
 if(speech291.src)return clip7(speech291,a,b)
 silence()
 const ticket=ticket18
 voiceReady30??=preload291()
 voiceReady30.then(()=>{if(ticket===ticket18)clip7(speech291,a,b)})
}
