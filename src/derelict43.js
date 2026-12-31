// Beyond the Atmosphere. The Ark can be investigated before and after the bridge rescue.
labels.shadow43='Shadow'
const decks43=stage30(new Image(),'{{assets/decks43.webp}}')
const relics43=stage30(new Image(),'{{assets/hollow43.webp}}')
const areas43=[
 [8,30,44,0,'Suit 17','The suit is zipped up. A wet handprint appears inside the visor. Then a second, smaller one. A union card reads N. Vale, night welder.'],
 [8,54,42,1,'Triage','All the straps were buckled under the mattress. The patient asked to be strapped to the underside. “It checks the beds from above.”'],
 [8,17,15,3,'Punch clock','The night welder clocked out thirty years ago. Her suit has clocked in every night since. The register wants a trade, a shift and a locker number.'],
 [8,41,25,4,'Car Seven','A brass tram door welded into a pressure hull. The track ends in open space. The departure board says SABLE. There is no arrival board.'],
 [9,49,39,2,'Glass lung','A lung-shaped orchid inhales when you exhale. Inside its glass, a nurse has scratched “Draw the air out BEFORE you open the water.”'],
 [9,15,35,5,'Lullaby','A stuffed bear plays three notes of a tune Vex knows. A fourth note answers from the soil. “No music until the roots are wet.”'],
 [9,33,13,2,'Incubator','A forest in a bottle. Its label reads LUNG REPLACEMENT, ONE CITY. Kesh has been keeping it dormant by breathing very slowly.'],
 [9,59,27,1,'Empty cot','The paper sheet rises and falls. The monitor registers a pulse only when you look away. A green tag is caught between the rails.'],
 [10,16,37,3,'Flight spool','A camera points through the observation glass. One hand clings to the outside. Every time the frame advances, one finger grows another joint.'],
 [10,56,37,0,'Vacuum lock','The pressure log shows someone knocking from vacuum. The inner door never opened. The knocking is now coming from the crew lockers.'],
 [10,36,10,3,'Dead channel','One call from Car Seven never ended. The crew tried to jam it. The caller simply began speaking in the gaps between their words.'],
 [10,58,18,5,'Lost property','A yellow cab key, warm from somebody’s pocket. Your cab is downstairs. The other key is in your hand.']
]
areas43.forEach(([z,a,b,k,name],i)=>{
 const id='ark43_'+i
 labels[id]=name;points[z].push([a,b,150+k,id])
})
const seen43=i=>!!(flags.find43&1<<i)
const ready43=()=>[0,4,8].every(seen43)
const original43=()=>zone>=8&&zone<=10
const shade43=['#ff9955','#6bffd0','#c59aff','#ff636c']
let view43=0,entered43=0,car43=null,nextSound43=0
function preview43(){
 start();silence();shot17=null;xp=315;kit=5;credits=760
 Object.assign(flags,{preview10:true,chapter2:true,boarded:true,senn:true,orra:true})
 dock(8,36,46)
}
function noise43(kind){
 if(!fx||!context())return
 if(kind===1){for(let j=0;j<3;j++)swoop(166,49,.16,.083,[0,.24,.73][j],'triangle');return}
 if(kind===2){air(290,2700,.65,.105);swoop(96,28,1.2,.08);return}
 if(kind===3){swoop(780,142,.27,.034);air(1700,180,.44,.045);return}
 air(440,110,.78,.065);swoop(57,36,1.7,.052)
}
function journal43(card){
 const list=ids=>ids.map(i=>(seen43(i)?'◆ ':'◇ ')+areas43[i][4]+' '+areas43[i][1]+','+areas43[i][2]).join('  /  ')
 card('Punch Out',list([0,1,2]),flags.shift43?'OFF DUTY':'HANGAR 12')
 card('One City of Air',list([4,5,6,7]),flags.lung43?'BLOOMING':'SEED VAULT')
 card('Dead Air',list([8,9,10,11]),flags.channel43?'LINE CUT':'COMMAND SPIRE')
 card('The Extra Passenger',flags.end43?['','The passenger has a seat.','The door has been welded shut.'][flags.end43]:list([0,4,8])+' → Car Seven 41,25 in Hangar 12. Find the three brass tags.',flags.end43?'CLOSED':'CAR SEVEN')
 if(flags.end43&&flags.verdict)card('After the last stop','Read the return signal at the Choir’s shadow receiver, '+(36+side10()*19)+', 33.',flags.echo43?'RECEIVED':'THE CHOIR')
}
function scene43(title,msg,...opts){
 mode='archive43';entered43=t;path=[];focusTarget=null
 ui(title,msg,...opts,['Return',walk])
}
function payout43(key,cr,supplies,cover){
 if(flags[key])return
 flags[key]=true;credits+=cr;kit+=supplies;ward+=cover;checkpoint14(true)
}
function visit43(i){
 const [z,,,k,name,desc]=areas43[i]
 if(z!==zone)return
 view43=i===3?3:z-8
 const fresh=!seen43(i)
 flags.find43=(flags.find43||0)|1<<i
 if(fresh){checkpoint14(true);noise43(i%3)}
 let extra='',opts=[]
 const need=(a,b)=>[a,b].filter(j=>!seen43(j)).map(j=>areas43[j][4]+' '+areas43[j][1]+','+areas43[j][2]).join('  /  ')
 if([0,4,8].includes(i))extra=' Brass tag '+['I','II','III'][i/4]+' • Car Seven, Hangar 41,25.'
 if(i===0&&flags.shift43)return scene43('SUIT 17','Both handprints are gone. The suit has folded itself neatly over the back of a chair.')
 if(i===1)extra=' Locker 17. Trade badge in the west bay.'
 if(i===2){
  if(flags.shift43)return scene43('PUNCH OUT','For the first time in thirty years the night rota has an empty line.')
  if(need(0,1))extra=' Check '+need(0,1)+'.'
  else opts=[['Clock out',()=>code43(0)]]
 }
 if(i===3){
  if(flags.end43)return ending43()
  extra=ready43()?' Three tags fit the lock.': ' Tags at Suit 17, Glass lung and Flight spool.'
  if(ready43())opts=[['Open carriage',startCar43]]
 }
 if(i===6){
  if(flags.lung43)return scene43('ONE CITY OF AIR','The first leaf grew a fingerprint. The second grew the same print. The third grew yours.')
  if(need(4,5))extra=' Check '+need(4,5)+'.'
  else opts=[['Wake the lung',()=>code43(1)]]
 }
 if(i===7&&!flags.cot43)opts=[['Turn away',()=>{payout43('cot43',0,1,0);noise43(1);scene43('UNDER THE SHEET','The bed is empty. Your hand is holding a sealed medkit. You do not remember reaching for it. +1 kit.')}]]
 if(i===9)extra=' The genuine call began BEFORE decompression.'
 if(i===10){
  if(flags.channel43)return scene43('DEAD AIR','A steady carrier. Under it, the sound of somebody quietly counting your footsteps.')
  if(need(8,9))extra=' Check '+need(8,9)+'.'
  else opts=[['Compare calls',()=>code43(2)]]
 }
 if(i===11&&flags.fare33)return scene43('PAID IN ADVANCE','The stamp on the spare key matches the transfer your mother bought in Sable. On the other side somebody has written “Don’t let it learn the route.”')
 scene43(names[z].toUpperCase()+'   /   '+name,desc+extra,...opts)
}
const tasks43=[
 ['PUNCH OUT','Match Vale’s record. She worked nights. Check her trade and locker.',
 ['Welder · day · 17','Welder · night · 17','Welder · night · 71'],[1],'shift43',125,2,0,'The roof jack drops a fraction. A woman’s voice sighs through the steel. “Tell my boy I’m coming.”'],
 ['ONE CITY OF AIR','Remove the air before water. The song comes after rain.',
 ['Water','Song','Vent'],[2,0,1],'lung43',100,0,190,'The walls stop panting. Somewhere in Sable a thousand people take a deep breath at once.'],
 ['DEAD AIR','Hull breach at 03.12. The first distress call came through the glass before the breach. Cut the imitation.',
 ['03.14 • inside','03.09 • outside'],[0],'channel43',160,1,0,'You cut the interior microphone. The hand outside the glass waves goodbye. Your reflection waves back.']
]
function code43(i,n=0){
 const [title,hint,choices,key,flag,cr,kits,mist,story]=tasks43[i]
 if(flags[flag])return walk()
 scene43(title+'   /   '+(n+1)+' OF '+key.length,hint,...choices.map((s,j)=>[s,()=>{
  if(flags[flag])return walk()
  if(key[n]!==j){
   noise43(2)
   return scene43(title,['The clock prints your name instead. Shift length 262,800 hours.','The bottle fogs. A small mouth opens on the wrong side of the glass.','The reply is in your own voice. It gives the date of your death.'][i],['Try again',()=>code43(i)])
  }
  noise43(3)
  if(n+1<key.length)return code43(i,n+1)
  payout43(flag,cr,kits,mist)
  scene43(title+'   /   COMPLETE',story+' +'+cr+' CR'+(kits?' and '+kits+' kits.':' and '+mist+' steps of Mist.'))
 }]))
}
function ending43(){
 view43=3
 scene43('THE EXTRA PASSENGER   /   '+(flags.end43===1?'AISLE SEAT':'SEALED'),flags.end43===1?'The seat folds under an invisible weight. The ticket reads VEX, AGE SIX. On the back, in your mother’s handwriting, “One of you had to stay.”':'The automatic welder seals the seam. From the far side comes the sound of a little girl practising your laugh. She gets it right on the third try.')
}
function echo43(){
 view43=3
 const paid=!!flags.echo43;if(!paid)payout43('echo43',90,0,0)
 scene43(paid?'THE CHOIR  /  REPLAY':'THE CHOIR  /  RECEIPT • 90 CR',(public10()?'The families hear it too. ':'Your private feed opens by itself. ')+(flags.end43===1?'A child asks whether the woman driving the cab will recognise her when she grows up.':'The welder calls from inside the carriage. She wants to know who sealed the door.'))
}
// The porter takes one step every second footfall, following the last sound.
// Routing both actors on the same grid keeps seats solid and the steps deterministic.
const coach43=['###############','#..A...#...B..#','#.###..#..###.#','#...L.....L...#','#.###..#..###.#','#.............#','#######X#######']
const vectors43=[[0,-1],[1,0],[0,1],[-1,0]]
function startCar43(){
 if(!ready43()||!seen43(3)||flags.end43)return walk()
 car43={x:6,y:5,hx:8,hy:1,step:0,bells:2,power:0,lure:0}
 mode='coach43';noise43(0);tell43('Trip A and B, then reach X. The porter moves every second step. Ring to lure it here for five steps. Leave resets this chase.')
}
function tell43(msg){
 ui('CAR SEVEN  /  '+(car43.power&1?'◆':'◇')+' A    '+(car43.power&2?'◆':'◇')+' B   /   BELLS '+car43.bells,msg,
 ['North',()=>step43(0)],['East',()=>step43(1)],['South',()=>step43(2)],['West',()=>step43(3)],['Ring',bell43],['Leave',walk])
}
function bell43(){
 const s=car43
 if(mode!=='coach43'||!s.bells)return
 s.bells--;s.lure=5;s.lx=s.x;s.ly=s.y
 if(fx&&context()){swoop(830,800,.65,.05);swoop(1220,1210,.72,.03)}
 tell43('The bell will hold its attention here for five footsteps. Move away.')
}
function chase43(s){
 const queue=[[s.hx,s.hy]],visited=new Set()
 const a=s.lure?s.lx:s.x,b=s.lure?s.ly:s.y
 for(let n=0;n<queue.length;n++){
  const [x,y,first]=queue[n],k=x+16*y
  if(visited.has(k))continue
  visited.add(k)
  if(x===a&&y===b){if(first)[s.hx,s.hy]=first;return}
  for(const [dx,dy] of vectors43){
   const u=x+dx,v=y+dy
   if(coach43[v]?.[u]&&coach43[v][u]!=='#')queue.push([u,v,first||[u,v]])
  }
 }
}
function step43(d){
 if(mode!=='coach43')return
 const s=car43,[dx,dy]=vectors43[d],x=s.x+dx,y=s.y+dy,k=coach43[y]?.[x]
 if(!k||k==='#')return
 if(k==='X'&&s.power!==3)return tell43('Two locks. Find A and B in the front row.')
 s.x=x;s.y=y;s.step++
 const hit=()=>s.x===s.hx&&s.y===s.hy
 if(!hit()&&s.step%2===0)chase43(s)
 if(s.lure)s.lure--
 if(hit()){
  noise43(2);view43=3
  return scene43('TICKET INSPECTION','It puts two fingers into the air just above your head and pulls out a memory. You can no longer picture the front door of your childhood home.',['Retry',startCar43])
 }
 if(k==='X'){
  view43=3;noise43(1)
  return scene43('ONE SEAT LEFT','The porter is empty. Something small inside its helmet asks to ride home. It knows what your mother called you before you had a name.',...['Offer a seat • Mist','Seal the car • Kits'].map((v,j)=>[v,()=>{
   if(!flags.end43){flags.end43=j+1;credits+=240;if(j)kit+=3;else ward+=200;checkpoint14(true)}
   ending43()
  }]))
 }
 let msg='Both breakers are in the front row. The red figure follows your footsteps.'
 if(k==='A'||k==='B'){
  s.power|=k==='A'?1:2;noise43(3);msg='Power restored. The seat beside you is warm.'
 }else if(k==='L')msg='A brass bell is screwed to the floor. Your two portable chimes work anywhere.'
 if(s.power===3)msg='The exit is open at X. Get back to the south aisle.'
 if(Math.hypot(x-s.hx,y-s.hy)<=2)noise43(1)
 tell43(msg)
}
function steer43(k){
 if(mode!=='coach43')return false
 const d=['arrowup','arrowright','arrowdown','arrowleft','w','d','s','a'].indexOf(k)
 if(d>=0)step43(d%4)
 else if(k===' '||k==='e')bell43()
 else if(k==='escape')walk()
 else return false
 return true
}
function prop43(k,x,y,h){
 const w=h*.75
 c.drawImage(relics43,k%4*384+2,Math.floor(k/4)*512+2,380,508,Math.round(x-w/2),Math.round(y-h),Math.round(w),h)
}
function coachArt43(){
 const s=car43
 rect(-margin16,0,cv.width,270,dark)
 panel33(decks43,3,-margin16,0,cv.width,270)
 rect(-margin16,0,cv.width,270,'#070918ac')
 rect(21,31,438,208,'#030615')
 for(let j=0;j<7;j++)for(let i=0;i<15;i++){
  const x=37+i*29,y=47+j*29,k=coach43[j][i]
  if(k==='#'){
   rect(x-13,y-12,26,24,'#401b34');rect(x-11,y-10,22,17,'#65253a')
   rect(x-10,y-9,20,2,'#ad565a');rect(x-12,y+6,24,3,'#260f24')
  }else{
   rect(x-14,y-14,28,28,'#192339');rect(x-11,y+10,22,1,'#385066')
   if(k!=='.')txt(k==='L'?'♪':k,x,y+5,16,(k==='A'&&s.power&1||k==='B'&&s.power&2||k==='X'&&s.power===3)?aqua:gold)
  }
 }
 if(s.lure)ring(37+s.lx*29,47+s.ly*29,12,aqua,2)
 const hx=37+s.hx*29,hy=47+s.hy*29
 glowC(hx,hy,35,pink,.65);prop43(6+(reduce?0:s.step%2),hx,hy+15,49)
 ring(37+s.x*29,47+s.y*29,13,aqua,2)
 fieldLead25(37+s.x*29,60+s.y*29,34)
 txt('CAR 07   /   '+(s.step%2?'PORTER MOVES NEXT':'PORTER LISTENS')+'   /   '+(s.lure?'LURE '+s.lure:'BELLS '+s.bells),240,20,12,s.step%2?pink:aqua)
 txt('ARROWS / WASD   •   E RING   •   ESC LEAVE',240,258,11,gold)
}
function archiveArt43(){
 const u=reduce?0:t-entered43,col=shade43[view43]
 rect(-margin16,0,cv.width,270,dark)
 panel33(decks43,view43,-margin16,0,cv.width,270)
 if(!reduce)for(let j=0;j<38;j++){
  const x=(j*143+u*10)%cv.width-margin16,y=(j*87+u*8)%270
  rect(x,y,1,2,col+'87')
 }
 if(view43===3&&$('b').textContent==='TICKET INSPECTION'){
  const f=reduce?1:Math.min(1,u*1.7)
  rect(-margin16,0,cv.width,270,'#06031599')
  prop43(7,240,274,90+185*f)
 }
 rect(-margin16,0,cv.width,270,'#04031222')
 rect(-margin16,0,cv.width,22,'#06091be8')
 txt(['PEREGRINE  •  BAY 12','PEREGRINE  •  SEED VAULT','PEREGRINE  •  SPACEDOCK CAMERA','SERVICE LINE  •  07'][view43],240,15,11,col)
 rect(-margin16,249,cv.width,21,'#06091be8')
 txt('CABIN PRESSURE   /   '+(view43===2?'ZERO     •     AUDIO DETECTED':'NORMAL     •     OCCUPANCY +1'),240,263,10,'#fff0cf')
}
function shadows43(ox,oy){
 const i=zone-8,col=shade43[i],u=reduce?0:t
 for(let j=0;j<28;j++){
  const a=10+(j*17)%52,b=12+j*13%35,x=ox+a*24,y=oy+b*24
  if(x< -60-margin16||x>540+margin16||y<0||y>340)continue
  if(tile(a,b)!==9||!i&&(a%2===0||tile(a,b+1)!==9))continue
  if(!i)rect(x-1,y-74,2,35,'#738598')
  prop43(i===1?2:i===2?3:1,x,y+8,49)
 }
 for(const [z,a,b,k] of areas43){
  if(z!==zone)continue
  const x=ox+a*T,y=oy+b*T
  if(x< -60-margin16||x>540+margin16||y<0||y>333)continue
  glowC(x,y-8,51,col,.21+.05*Math.sin(u*2))
  if(i===1)for(let h=0;h<8;h++)rect(x+Math.sin(h+u)*21,y-(h*13+u*8)%54,2,2,aqua)
 }
 if(mode!=='walk')return
 if(!reduce&&walking&&t>nextSound43){noise43(i===2?1:0);nextSound43=t+12}
 // The suit at the edge of the lamp follows only while no one is looking.
 if(flags.find43&&!flags.end43&&Math.abs(Y-30)<3.5){
  const x=face===2?91:389
  c.save();c.globalAlpha=.46;prop43(6+i%2,x,140,74);c.restore()
 }
}
function cabinLight43(){
 if(mode!=='walk')return
 const g=c.createRadialGradient(240,135,66,240,135,277+margin16)
 g.addColorStop(0,'#05081a00');g.addColorStop(.65,'#07081a33');g.addColorStop(1,'#030311aa')
 c.fillStyle=g;c.fillRect(-margin16,0,cv.width,270)
 const col=shade43[zone-8]
 rect(151,245,178,18,'#030718df')
 txt('CAR 7   '+[0,4,8].map(i=>seen43(i)?'◆':'◇').join(' ')+'   '+(flags.end43?'CLOSED':ready43()?'41,25':'TAGS'),240,258,11,col)
}
// Illuminated bulkheads, viewports and pressure lines follow the collision grid.
function bulkhead43(x,y,i,j,k,r){
 const deck=zone-8,tick=reduce?0:t,col=shade43[deck],l=x-12,v=y-12
 if(k===9){
  if(i<8||i>64||j<7||j>51||Math.abs(i-36)+Math.abs(j-29)>43)return
  if(deck===2){
   rect(l,v,24,24,'#050c21')
   rect(l+r*19,v+random(j,i)*21,1,1,'#ffffff')
   rect(l,v+15,24,8,'#4a3867')
   rect(l,v+14,24,2,'#ffafb3')
   rect(l,v,2,24,'#8076a2')
   if(j%3===0)rect(l,v,24,3,'#181d36')
  }else if(deck===1){
   rect(l,v,24,24,'#061c23cc')
   for(let n=0;n<3;n++){
    const a=x-8+n*7,b=y+Math.sin(i+j+n+tick)*3
    rect(a,b-6,2,15,'#337365');rect(a-2,b-6,6,7,'#399982')
    rect(a,b-5,2,3,'#9effc6')
   }
  }else{
   rect(l,v,24,24,'#16111ecc')
   rect(l,v,24,3,'#655062');rect(l,v+3,24,2,'#120d18')
   for(let m=0;m<3;m++)rect(l+2+m*8,v+5,2,17,'#473343')
   if(!reduce&&r>.94)rect(l+3,v+5,13,2,col)
  }
  if(tile(i,j+1)!==9){
   rect(l,v+19,24,5,'#141328');rect(l,v+19,24,1,col)
   if(i%2===0){
    if(deck===0)rect(x-1,y-57,2,31,'#908382')
    prop43(deck===0?0:deck===1?2:3,x,y+8,deck===2?35:51)
   }
  }
  return
 }
 rect(l,v,24,24,['#140c1c60','#04232a68','#17093169'][deck])
 if(i===34||i===38){
  const off=i===34?0:20
  rect(l+off,v,4,24,'#070818')
  rect(l+off+1,v+1,2,18,col+'88')
  if(!reduce)rect(l+off,v+(24-(tick*11)%24),4,2,col)
 }
 if(j%10===0&&i%3!==0){
  rect(l,v+17,24,4,'#080b18')
  for(let m=0;m<3;m++)rect(l+8*m,v+18,4,2,col+'cc')
 }
 if(deck===1&&r>.78)for(let m=0;m<7;m++)rect(x+5*Math.sin(i+m*.6),v+3*m,3,4,'#49ab8a77')
 if(deck===0&&i===36&&j%10===5&&Math.hypot(i-X,j-Y)>2){
  rect(x-35,y-8,70,17,'#080a19cc')
  txt('BAY  12',x,y+4,12,gold)
 }
}
