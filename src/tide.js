// R27T • The Sovereign Tide
const artT=new Image(),bankT=audio20('{{assets/tide.mp3}}')
stage30(artT,'{{assets/tide.webp}}')
const scriptT=["How unfortunate that your authority is so evolutionarily recent.","I have held ten trillion lives. I will not be sold by the litre.","I possess a face. It is the surface of the sea.","I shall accompany you. On one condition.","Remove the castle.","Behold, the magnificence of creation.","Absolutely not.","Before your gods learned to speak, I taught life to breathe.","I require assistance.","That is a sentient civilisation!"],cutsT=[0,6,13,18,23,26,30,33,40,43,47]
scriptT.forEach((msg,i)=>cueIndex18.set(key18('NÝR',msg),[bankT,cutsT[i],cutsT[i+1]-.05]))
function voiceT(i){playRole18('NÝR',scriptT[i])}
function glubT(){
 if(!fx||!context())return
 for(let j=0;j<2;j++)swoop(140+j*45,490+j*170,.14,.072,.19*j,'sine')
}
function bellT(){
 if(fx&&context())for(let j=0;j<2;j++)swoop(1740,1710,.42,.06,.18*j,'sine')
}
function panelT(i,x,y,w,h){
 const a=artT.width/2,b=artT.height/3
 if(a&&b)c.drawImage(artT,i%2*a+3,Math.floor(i/2)*b+3,a-6,b-6,x,y,w,h)
}
const sovereign38=stage30(new Image(),'{{assets/sovereign.webp}}')
function bowlT(x,y,w,k=0,stage=3){
 if(stage<3)return fitting38(x,y,w,k,stage)
 const u=reduce?0:t,voice=reduce?0:k===2?Math.max(.4,level32()/9):0
 c.save()
 c.translate(Math.round(x),Math.round(y))
 c.scale(w/380,w/380);c.translate(-190,-379)
 // Wheel hubs stay planted while the suspension absorbs the tank's motion.
 const bob=reduce?0:Math.round((2+4*voice)*Math.sin(u*4))
 c.drawImage(sovereign38,0,314,380,65,0,314,380,65)
 c.drawImage(sovereign38,0,0,380,314,0,bob,380,314)
 if(bob<0)c.drawImage(sovereign38,0,313,380,1,0,314+bob,380,-bob)
 if(!reduce&&w>38){
  for(let x of [99,265]){
   for(let j=0;j<5;j++){
    const a=u*1.4+j*1.257
    beam(x,347,x+16*Math.cos(a),347+16*Math.sin(a),1.7,'#c2faff88')
   }
  }
  c.translate(0,bob)
  for(let j=0;j<14;j++){
   const a=(u*(.18+voice*.07)+j*.381)%1
   let x=188+Math.cos(j*5+u)*32+(j%2?1:-1)*75,y=264-a*193
   if(y<191&&y>83)continue
   ring(x,y,2+j%4,'#8fffffd9',1.8)
  }
  for(let j=0;j<3;j++){
   const a=u*1.4+2.094*j,x=186+29*Math.cos(a),y=132+13*Math.sin(a)-10*Math.cos(a)
   rect(x-5,y,11,2,'#adffff');rect(x,y-5,2,11,'#fff')
  }
  // Floating pupils lag behind each other. Preserve the asymmetric taped rims.
  for(let [x,y,dx,dy] of [[111,140,-15,16],[256,121,0,-16]]){
   const dot=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,6.284);c.fillStyle=col;c.fill()}
   dot(x,y,33,'#efe4ff')
   const g=Math.sin(u*3+x)*voice*6+Math.sin(u*1.8)*3
   x+=dx*.73+g;y+=dy*.8+Math.cos(u*4+x)*voice*5
   dot(x,y,15+voice*1.8,'#100e20');dot(x-6,y-7,4,'#fff')
  }
  if(voice)ring(307,272,16+8*Math.sin(u*8),gold+'ac',2)
 }
 c.restore()
}
function fitting38(x,y,w,k=0,stage=3){
 const u=reduce?0:t,bob=Math.sin(u*4),tilt=k===2?4:1
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(w/80,w/80)
 function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 if(stage>=2){
  for(const j of [-21,21]){
   dot(j,-8,8,'#050819');ring(j,-8,6,'#acbdca',1)
   for(let v=0;v<3;v++){let a=u*2+v*1.047;beam(j-6*Math.cos(a),-8-6*Math.sin(a),j+6*Math.cos(a),-8+6*Math.sin(a),1,'#a9bdcf')}
   dot(j,-8,2,gold)
  }
  rect(-35,-21,70,6,'#944223');rect(-35,-21,70,3,'#ffbe46')
  dot(31,-24,4,gold);rect(26,-23,11,2,'#7f4315')
 }
 c.translate(0,bob*.75)
 dot(0,-46,28,'#08224b');dot(0,-46,26,'#0873ad');dot(2,-44,23,'#09347a')
 for(let j=0;j<54;j++){
  let a=j*.44+u,r=2+j*.37
  rect(Math.cos(a)*r-1,-46+Math.sin(a)*r*.55,2,2,j%3?aqua:'#e4ffff')
 }
 for(let j=-21;j<22;j++)rect(j,-61+Math.sin(u*4+j*.17)*tilt,1,2,aqua)
 if(stage>=3)for(let j=-1;j<2;j++){rect(-8+j*5,-31+Math.abs(j)*3,5,8,'#c055a8');rect(-9+j*5,-33+Math.abs(j)*3,6,3,'#ff9cdf')}
 for(let j=0;j<9;j++)ring(Math.sin(j*7+u)*18,-30-(j*11+u*12*tilt)%32,1+j%2,'#98faff',.8)
 ring(0,-46,27,'#a8faff',2);rect(-18,-69,36,3,'#b0ffff');rect(-24,-56,3,10,'#fff')
 if(stage>=1)for(let j of [-1,1]){
  let X=j*14,Y=-47+j*5+bob*tilt
  dot(X,Y,9,'#afa5bd');dot(X,Y,8,'#fff6ff')
  dot(X+2*Math.cos(u*tilt+j),Y+3+bob,4,'#181329')
  rect(X-6,-11+Y,10,4,'#c6ddf1bd')
 }
 c.restore()
}
const directorT=audio20('{{assets/director.mp3}}')
const auctionT=[
 ['CROWN • LOT 08','Last ocean of Pelagos. Sold in 250 ml portions. Includes mineral rights.',4],
 ['DIRECTOR','You are addressing the most powerful man in thirteen inhabited systems.',0],
 ['NÝR',scriptT[1],4,1],
 ['DIRECTOR','Fine. Bottle it in pints.',0],
 ['NÝR',scriptT[0],1,0],
 ['DIRECTOR • AUSTRALOPITHECUS','What is happening to my trousers? UGHHHH! AGHHHH!',2],
 ['BRIGGS','Honestly, he’s making more sense now.',2],
 ['BIT','His employee satisfaction rating has increased.',2],
 ['SENNA','I can hear every ancestor he ever had. One more turn?',1],
 ['SENNA','I have witnessed the origins of his suffering.',3],
 ['BIT','Can we keep him?',3],
 ['NÝR',scriptT[6],4,6],
 ['BIT','You’ve got room.',3],
 ['BIT','Right. Hold still. I’m giving you a face.',4],
 ['NÝR',scriptT[2],4,2],
 ['BIT','There. Now you’re approachable. Try the bell.',4],
 ['NÝR',scriptT[3],4,3],
 ['NÝR',scriptT[4],4,4],
 ['BIT','There’s a little green patch on the drawbridge.',4],
 ['NÝR',scriptT[9],5,9],
 ['BRIGGS','Fuck me. Can you do that with my hairline?',4],
 ['NÝR','I have decided to keep the castle.',4],
 ['PEREGRINE • BOARDING RAMP','The lift is out of order. Please use the stairs.',4],
 ['NÝR',scriptT[8],4,8]
]
function sceneT(n){
 const w=op27
 silence()
 if(n===auctionT.length){
  if(!w.sim&&!w.f.nyr){
   flags.nyr=true
   flags.order=[7,...squad().map(p=>p.i).filter(i=>i!==7)]
   save27()
  }
  w.page='tide';w.n=n;w.at=t
  return ui(w.sim?'REHEARSAL COMPLETE':'NÝR   /   GENETIC ARCHITECT',w.sim?'Recruit in Glass Meridian with R → Nýr • Auction. No progress saved.':'Nýr joined. Crew → DNA for mutations. Formation changes the front four.',
   ['Crown',board27],[w.sim?'Title':'Streets',close27],['Replay',()=>sceneT(0)])
 }
 if(!w.sim&&((n===6||n===20)&&!flags.briggs||n===8&&!flags.senn))return sceneT(n+1)
 w.page='tide';w.n=n;w.at=t
 let [name,msg,,id]=auctionT[n];if(n===9&&!w.sim&&!flags.senn){name='BIT';msg='His new job title is fish.'}
 if([0,1,3,5].includes(n)){let j=[0,1,3,5].indexOf(n);clip7(directorT,[0,7,13,16][j],[6.9,12.9,15.9,23.95][j])}
 else if(id!=null)voiceT(id)
 else if(!playRole18(name,msg))read39(name,msg)
 record32(name,msg,'Glass Meridian • Auction',!!playing)
 if(n===15)bellT()
 if(n===13)beep(1450,.19,470)
 if(n===5||n===9){glubT();beep(900,.55,68)}
 ui(name,msg,[n===4?'Devolve':n===8?'Generational Trauma':n===23?w.sim?'Finish demo':w.f.nyr?'Finish':'Bring aboard':'Next ›',()=>sceneT(n+1)],['Replay line',()=>sceneT(n)],['Leave',()=>{silence();board27()}])
}
function drawT(){
 let {n,at,sim}=op27,age=t-at,r=reduce?1:Math.min(1,age*1.6)
 let [name,msg,i]=auctionT[n]||['NÝR  /  THE SOVEREIGN TIDE',sim?'End of rehearsal.':'The last ocean of Pelagos has joined your crew.',5]
 if(n===9&&!sim&&!flags.senn){name='BIT';msg='His new job title is fish.'}
 rect(-margin16,0,cv.width,270,'#040c21')
 panelT(i,0,23,480,210)
 if(n===5||n===9||n===4){
  c.save();c.globalAlpha=1-r;panelT(n===4?0:1,0,23,480,210);c.restore()
  for(let j=0;j<27;j++){
   let x=240+Math.sin(j*.26+age*6)*(56+120*r)
   rect(x,26+j*6,3,3,j%2?aqua:gold)
  }
 }
 if(i>=4){
  let stage=n<14?0:n<15?1:n<17?2:3
  const talk=name==='NÝR'
  if(talk)glowC(240,115,115,aqua,.24)
  bowlT(240,196,talk?172:147,talk?2:0,stage)

  if(n===15)txt('♪ DING DING',365,104,13,gold)
  if(talk)txt('° glub glub',363,148,12,aqua)
 }
 if(['SENNA','BRIGGS','BIT'].includes(name)){
  const s={name,msg,born:at,beat:beat32(msg),partner:false}
  c.save();c.translate(76-240*.51,65);c.scale(.51,.51)
  face17(name,0,true,s,level32());c.restore()
 }
 rect(0,198,480,72,'#070e22f5');rect(0,198,480,2,aqua)
 txt('CROWN MERIDIAN   /   HOSTILE TAKEOVER',12,16,10,aqua,'left')
 txt(sim?'REHEARSAL':'LOT 08',467,16,10,gold,'right')
 txt(name,15,216,12,gold,'left')
 let words=msg.split(' '),line='',y=237
 for(const word of words){if((line+' '+word).length>52){txt(line,15,y,13,'white','left');line='';y+=17}line+=(line?' ':'')+word}
 txt(line,15,y,13,'white','left')
}
wares[0].push(['Brine jet','Tidal crown','Moon pull'])
wares[1].push(['Double glazing','Pearl shell','Abyssal glass'])
paths24.push(
 ['Plague Sovereign','#6affc9','Red Tide|Hit all for 34 and seed two colonies.','Spores|Strike seeds a colony.','Culture|Start with one extra stage.','Undertow|Red Tide gains 10 power.','Drag|Red Tide drains 18 turn.','Bloom|Seed three colonies instead.'],
 ['First Garden','#9adfff','First Rain|Restore 26 HP and cleanse poison across the line.','Sprout|Strike heals weakest ally by 12.','Lagoon|Start with 15 shield.','Monsoon|First Rain restores 40.','Reef|First Rain adds 16 shield.','Sanctuary|First Rain adds one Veil.'])
coloursB24.push(aqua)
relics.push({set:'Continental Shelf',helm:'Glass Halo',body:'Pressure Hull',tag:'A world in a bowl.',pair:'Basic actions grant 10 shield.',arms:[['Last Current','Strike gains 10 power.','Red Tide marks survivors.'],['Nursery','Strike heals weakest ally by 12.','First Rain gives allies 16 turn.']]})
arcs22.push(['LOW TIDE','The Drawbridge','Pink castle',
 ['BIT|Oh shit. There’s algae in your castle.','NÝR|'+scriptT[9],'BIT|That little green patch?','VEX|Bit. They’ve put a light on.'],
 'A green lamp flashes at dusk. At dawn the bridge comes down. How do you ask permission to visit?',
 ['Lift the roof','Wait for dawn','Knock twice'],1,'Watch the bridge.',
 'VEX|There’s a plaque on the gate. It’s got the names of every sea they lost.',
 'They offer you a speck of pink stone. Where should it go?',['In the bowl','On the hull'],
 ['BIT|There. Now you have an island.','VEX|First embassy on the Peregrine. Bit’s knitting a flag.']])
function geneT(i=0){
 const crew=members().filter(p=>[0,2,3,4,6].includes(p.i)),p=crew[i],key='geneT'+p.i
 const set=j=>{flags[key]=j;checkpoint14(true);glubT();geneT(i)}
 ui('NÝR   /   '+p.n+'   •   '+['Unaltered','Chitin','Reflex','Marrow'][flags[key]||0],
 'One reversible trait per organic ally. Chitin blocks 4 but costs 15 initial turn. Reflex adds 22 initial turn. Marrow heals 6 on Strike.',
 ...crew.map((u,j)=>[u.n,()=>geneT(j)]),...['Reset','Chitin','Reflex','Marrow'].map((n,j)=>[n,()=>set(j)]),['Crew',crewMenuT])
}
function crewMenuT(){openMenu('Crew',members().findIndex(p=>p.i===7))}
function beginT(){
 for(const p of team){
  p.geneT=real22()&&flags.nyr?flags['geneT'+p.i]||0:0
  if(p.geneT)advance24(p,[0,-15,22,0][p.geneT])
  if(p.i===7){p.evoT=has24(p,14,4)?1:0;if(has24(p,15,4))ward24(p,15)}
 }
}
const humanT=u=>[5,11].includes(u.kind?.id)||/DIRECTOR|AGENT|OFFICER|WARDEN|CLERK|ENFORCER/.test(u.n)
const lifeT=u=>humanT(u)||traitD(u)!=='MECH'
function seedT(u,n=1){if(lifeT(u))u.colonyT=Math.min(4,(u.colonyT||0)+n)}
function rewindT(u,n){
 if(!lifeT(u)||hunt24||mission||!u.kind||u.kind.id>=68){advance24(u,-50);return}
 u.rewindT=Math.min(2,(u.rewindT||0)+n);u.turnsT=2;u.guard=false
}
function adaptT(p,q,d){
 if(d>0&&team.includes(q)&&q.geneT===1)return Math.max(1,d-4)
 return d
}
function resolveT(a){
 let p=a.p
 if(foes.includes(p)){
  if(p.rewindT&&!--p.turnsT)p.rewindT=0
  if(p.hp&&p.colonyT){p.hp=Math.max(1,p.hp-shield9(p,6*p.colonyT));p.colonyT--}
 }else if(a.name==='STRIKE'||a.name==='MIND SPIKE'){
  if(p.geneT===3)heal24(p,6)
  if(has24(p,14,2))seedT(a.q)
  if(has24(p,15,2))heal24(weakB24(),12)
 }
}
const hintT=p=>p.i===7?'Evolution '+p.evoT+'/5 • one stage per turn. Strike restores energy.':''
function evolveT(p){
 const f=enemy,n=f.colonyT||0,bio=lifeT(f),boss=hunt24||mission||!f.kind||f.kind.id>=68
 function fire(j){
  p.mp--;glubT()
  if(j===0){seedT(f,2);act(f,24+boost,'PRIMORDIAL SOUP')}
  if(j===1){rewindT(f,1);act(f,20+boost,boss?'ANCESTRAL ECHO':'DEVOLUTION')}
  if(j===2){let d=22+n*14+p.evoT*9;p.evoT=f.colonyT=0;act(f,d+boost,'CELLULAR BANKRUPTCY')}
  if(j===3){for(const u of living24())heal24(u,12+p.evoT*4);p.evoT=0;act(p,0,'SYMBIOSIS');ui('SYMBIOSIS','The crew regenerates. Evolution resets.')}
 }
 ui('EVOLUTION '+p.evoT+'/5   •   '+f.n+'   /   '+n+' COLONIES',
 (bio?(boss?'Protected • Echo drains 50 turn.':'Devolve twice to a fish. Forms last two actions.'):'Machine • immune to biology.')+' Soup adds 2 colonies. Each deals 6 per turn, then one fades. Burst and Heal reset growth.',
 ['Soup',p.mp&&bio?()=>fire(0):null],[boss?'Echo':'Devolve',p.mp&&bio?()=>fire(1):null],['Burst '+(22+n*14+p.evoT*9),p.mp?()=>fire(2):null],['Heal '+(12+p.evoT*4),p.mp?()=>fire(3):null],['Back',()=>commands(p)])
}
function formT(p,x,y,w){
 let fish=p.rewindT===2,h=fish?35:Math.min(82,w*.81)
 c.save();c.translate(x,y);c.scale(h/40,h/40)
 if(fish){
  if(!reduce)c.rotate(.18*Math.sin(t*13))
  polygonC([[-11,-10],[-31,-19],[-31,-1]],gold)
  rect(-16,-17,32,14,'#ff8040');rect(-9,-21,18,5,gold);rect(-8,-17,5,14,'white');rect(8,-15,5,5,dark)
 }else if(humanT(p)){
  rect(-12,-26,24,21,'#773c29');rect(-9,-39,19,16,'#442335');rect(-6,-34,16,10,'#ee9d65')
  for(const j of [-1,1]){rect(j*14-4,-23,8,21,'#502035');rect(j*7-5,-8,10,8,'#c47963');rect(j*4,-33,3,3,dark)}
  rect(0,-24,4,13,'#ff3250');rect(-14,-26,11,5,'#e6daae')
 }else{
  for(let j=0;j<6;j++)rect(-17+j*6,-15,4,13+Math.sin(t*6+j)*2,'#af62ea')
  rect(-19,-29,38,17,'#713eb8');rect(-12,-34,24,8,'#c07afa');rect(-5,-25,10,10,aqua);rect(-2,-23,5,6,dark)
 }
 c.restore()
 txt((fish?'FISH':humanT(p)?'AUSTRALOPITHECUS':'LARVA')+' ×'+p.turnsT,x,y-h-4,9,gold)
}
function effectsT(a){
 for(let f of alive())if(f.colonyT)txt('◆ '+f.colonyT,f.x+22,f.y-8,11,'#6affbf')
 if(!a||a.p.i!==7||!team.includes(a.p))return
 let r=unitC((t-a.time)/a.len),x=a.q.x,y=a.q.y-36
 c.save();c.globalAlpha=Math.sin(r*Math.PI)
 for(let j=0;j<18;j++){
  let z=j*.38+r*5,b=reduce?18:r*48
  let X=x+Math.sin(z)*b,Y=y+Math.cos(z)*b
  ring(X,Y,2+j%4,j%2?aqua:'#97ff86',1)
  if(j%3===0)beam(x,y,X,Y,1,aqua)
 }
 c.restore()
}
function limitT(a){
 let r=unitC((t-a.time)/a.len),z=reduce?0:Math.sin(Math.PI*r)*32
 panelT(a.link?(r<.33?1:r<.65?2:3):5,-margin16-z,-z,480+2*margin16+2*z,270+z*2)
 if(a.link)bustC(3,413,85,140,1)
 if(!reduce)for(let j=0;j<68;j++){
  let y=270-(j*57+r*420)%270,x=j*83%480
  ring(x,y,1+j%5,'#86faff99',1)
 }
 if(reduce)bowlT(75,226,116,2);else limitPose62(7,r,75,226,116)
 rect(0,0,480,34,'#040f23ed');txt(a.name,240,22,16,aqua)
 rect(0,231,480,39,'#040f23ed')
 txt(a.link?'BIT   /   Can we keep him?':r<.65?'Before your gods learned to speak…':'I taught life to breathe.',240,254,13,gold)
}

// A small voice on the far bank. Generational Trauma keeps its original effect.
pair22[14]=['The far bank','Both gain 20 initiative.',[
 'SENNA|There are voices in your bowl.',
 'NÝR|Naturally. I contain the entire history of a civilisation.',
 'SENNA|One of them is asking if you got home safely.',
 'NÝR|Which one?',
 'SENNA|She calls you Little Drop.',
 'NÝR|You will tell no one.',
 'SENNA|What do I tell her?',
 'NÝR|Tell her I have a castle. Tell her I have staff.',
 'SENNA|And the wheels?',
 'NÝR|Tell her I get out quite a lot.'
]]
order22.push(14)
