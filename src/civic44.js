// Glass Meridian • The Night Census
const venues44=stage30(new Image(),'{{assets/venues44.webp}}')
const civic44=stage30(new Image(),'{{assets/civic44.webp}}')
const blocs44=['Root Choir','Iron Union','Free Echoes','Crown'],inks44=['#88ffc0','#ffbf67','#c6acff','#ff677b']
// Door, house, case, witness, two exhibits, console, responses, solution, aftermath.
const cases44=[
 [30,40,'Bellhouse','A little dirt','Ilex • Root Choir','Crown charges rent per living thing. They counted the soil. At midnight the beds go into the furnace.',
 'Seed ledger','Every bulb has a lease except the last three, marked DECEASED. One of them just sneezed.',
 'Brass chimes','Nursery rhyme scratched into the bell. “One for the fire, two for the rain, three for the cart to take us away.”',
 'Which bell sends the bulbs off the premises alive?',['One','Two','Three'],2,'A hearse rolls out full of soil. A little green hand waves through the back window.'],
 [48,30,'Court Nine','The absent jury','Nell • Free Echoes','I was twelve when I went into the jury box. My body died at eighty. They keep extending deliberations.',
 'Bailiff log','The first juror signed in at 09. Then the judge. Then the last juror at noon. Nobody signed out.',
 'Bench seal','Court time advances one hour per signature. Only the judge may skip an hour. His watch has stopped at eleven.',
 'Strike the skipped hour from the record.',['10','11','12'],0,'Sixty-eight years of back pay hit Nell’s account. She spends the first six seconds in absolute silence.'],
 [36,15,'Hand Mill','Second shift','Dara • Iron Union','The mill casts replacement hands. Crown bought the moulds. Now the hands walk back here while the owners sleep.',
 'Punch cards','Five moulds numbered 1 to 5. Release the odd mould beside the cracked one. The first mould is empty.',
 'Casting line','Number 2 has a hairline split. Number 4 has a tiny wedding band stuck in the cooling jacket.',
 'Which mould holds the return command?',['5','1','3'],2,'Across Halo, a thousand fists unclench. Dara picks up her cup with both hands for the first time in years.'],
 [24,40,'Deep Gauge','Salt in the wires','Tern • Iron Union','They lease the air above the floodline. Three families are wedged under the ceiling of a sinking lift.',
 'Diver slate','Lift depth 18 metres. Drain below 8 to open. Below 5 the counterweight falls through the roof.',
 'Pump panel','Each stroke drops the water four metres. The little red handprint on the gauge is on the inside.',
 'Set the number of pump strokes.',['Two','Three','Four'],1,'The doors peel apart. A wet dog comes out first. Then a second. Apparently all three families have dogs.'],
 [36,25,'Mint of Names','Bearer bonds','Scrip • Free Echoes','Every night Crown auctions the citizens who missed a payment. I got my own left eye back yesterday.',
 'Mint plate','A person is listed twice. Once as a debt and once as an asset. Two entries with equal value cancel.',
 'Sale sheet','Eyes 70. Voice 90. Skin 30. A clerk has pencilled “Debt of citizen Scrip, 100” beneath the lots.',
 'Recover the two lots that wipe the debt.',['Voice + skin','Eyes + skin','Eyes + voice'],1,'An iris blossoms on a blank wall. Scrip blinks in stereo. The mint unlocks its public gallery.'],
 [12,30,'Life Arcade','Insert childhood','Pip • Free Echoes','My brother put a coin in a cabinet. A grown man came out. His childhood is still in the high scores.',
 'Prize wheel','Four lights clockwise from the top. Moon, fish, star, crown. The fish has little milk teeth.',
 'Service note','Start at the star. Turn three clicks clockwise and one back. Do not let him see his adult face.',
 'Where does the wheel stop?',['Moon','Fish','Crown'],0,'A boy tears out of the coin slot and runs straight into his older self. Both of them have grass stains.'],
 [36,44,'Radio Below','The drowned hour','Reed • Root Choir','We read the missing names over the water. Crown repeats them a beat late with the word FOUND. Families stop looking.',
 'Tape deck','Direct signal at 6. Echo at 9. The jamming frequency is exactly twice the delay.',
 'Flood chart','Frequency labels are reversed. Dial 2 sends 8. Dial 3 sends 7. Each pair adds to ten.',
 'Which dial silences the false returns?',['Three','Six','Four'],2,'Under the last false echo, a woman gives her address. Reed sends a boat before she finishes speaking.'],
 [32,30,'Last Dispatch','Dead mileage','Rue • Iron Union','Cabs take paying fares all the way home. Unregistered ghosts get driven round the block until they wear out.',
 'Fare clock','First trip starts at 22. Each lap takes two hours. No cab stops at midnight.',
 'Rear-view mirror','On lap three a woman mouths HELP in the condensation. The emergency latch works at the END of that lap.',
 'When do you throw the latch?',['02:00','04:00','06:00'],1,'Seventeen fares climb out of a two-seater. The meter keeps ticking. Rue gives it a thoroughly professional kick.'],
 [48,30,'Red Lantern','Table for none','An • Root Choir','My kitchen feeds bodies and projections. One Crown inspector is posing as a hungry ghost. Help me serve him his warrant.',
 'Steam glass','A living breath fogs the glass. Only seats one and three have misted over.',
 'Order slips','One guest brought a service animal. Seat one ordered broth for a dog. Crown officers have to leave pets at the gate.',
 'Which guest gets the warrant?',['Seat three','Seat two','Seat one'],0,'The inspector bolts. His noodles keep eating themselves. An sets out another bowl, just in case.']
]
cases44.forEach(([x,y,n],z)=>{points[13+z].unshift([x,y,160,'ward44_'+z]);labels['ward44_'+z]=n})
const owner44=z=>(flags['seat44_'+z]||4)-1,liberated44=z=>owner44(z)<3
const votes44=(f=flags)=>[1,2,3].map(n=>wards.filter((_,i)=>f['seat44_'+i]===n).length)
const tally44=()=>votes44().join(' / '),count44=()=>votes44().reduce((a,b)=>a+b,0)
const charters44=['Caretaker','Common Ground','Open Circuit','Nine Voices']
let room44
function cards44(card){
 card('The Night Census • '+count44()+'/9',blocs44.slice(0,3).map((n,i)=>n+' '+votes44()[i]).join(' • ')+'. '+(flags.law44?charters44[flags.law44-1]:'Resolve all nine, then visit the Mint of Names. Three seats each unlock Nine Voices.'),'MERIDIAN')
 cases44.forEach((a,i)=>card(wards[i]+' • '+a[3],a[2]+' / '+(liberated44(i)?a[13]:'Interview the witness and examine both exhibits. '+[0,1,2].filter(j=>flags.notes44&1<<(3*i+j)).length+'/3'),blocs44[owner44(i)]))
}
function prop44(i,x,y,h){
 if(!civic44.naturalWidth)return
 let w=civic44.width/4,d=civic44.height/2,r=Math.round(h*w/d)
 c.drawImage(civic44,i%4*w,Math.floor(i/4)*d,w,d,Math.round(x-r/2),Math.round(y-h),r,h)
}
function street44(ox,oy){
 let z=district(),n=owner44(z),col=inks44[n],[u,v]=cases44[z],phase=reduce?0:t
 for(let [i,j] of [[u,v],[36,30],[12,40],[48,10],[60,20],[24,30]]){
  let x=ox+i*T,y=oy+j*T
  if(x< -150-margin16||x>630+margin16||y< -40||y>390)continue
  let s=Math.sin(phase*1.3+i)
  rect(x-80,y-69,55,13,'#080b20');rect(x-80,y-70,55,2,col)
  txt(['GROW','STRIKE','ON AIR','CURFEW'][n],x-52,y-59,8,col)
  prop44(n,x-65+s*8,y+9,41)
  if(n===3){
   prop44(6,x+68,y+13,51)
   let b=x+62+s*32
   c.fillStyle='#ff344618';c.beginPath();c.moveTo(b,y-51);c.lineTo(b-19,y+9);c.lineTo(b+19,y+9);c.fill()
   prop44(5,b,y-35+4*s,37)
  }else{
   prop44(n,x+70,y+10,37);prop44(7,x+46,y+11,36)
   for(let l=0;l<7;l++)rect(x+45+Math.sin(phase+l)*14,y-20-(phase*18+l*9)%48,2,2,col)
  }
 }
}
function enter44(){
 room44={z:district(),x:4,y:3,page:false}
 mode='civic44';path=[];floor44()
}
const offset44=i=>[102,54,102,54,-11][i]
const pos44=[[1,1],[4,0],[7,1],[4,2],[4,3]]
const near44=()=>pos44.findIndex(([x,y])=>room44.x===x&&room44.y===y)
function draw44(){
 let {z,x,y}=room44,a=cases44[z],n=owner44(z),w=venues44.width/3,h=venues44.height/3
 rect(-margin16,0,480+2*margin16,270,'#050922')
 if(venues44.naturalWidth)c.drawImage(venues44,z%3*w,Math.floor(z/3)*h,w,h,0,0,480,270)
 rect(0,0,480,24,'#080d24ed');txt(a[2],10,16,12,hues[z],'left');txt(blocs44[n]+'  /  '+heatText27(flags),470,16,10,inks44[n],'right')
 let phase=reduce?0:t
 for(let i=0;i<27;i++)rect((i*83+Math.sin(phase+i)*8+8)%480,242-(i*37+phase*(7+i%5))%212,2,1,hues[z])
 prop44([0,2,1,1,2,2,0,1,0][z],59,164,80)
 prop44(7,438,166,63)
 if(n===3)prop44(5,360+Math.sin(phase)*48,85,55)
 pos44.forEach(([u,v],i)=>{
  let px=40+u*50,py=139+v*36,active=i===near44(),s=['Witness',a[6],a[8],z===4&&count44()===9?'Assembly':'Relay','Street'][i]
  let col=active?gold:i<3&&flags.notes44&1<<(3*z+i)?aqua:'white'
  ring(px,py-1,active?11:6,col,1)
  let yy=py-offset44(i)
  rect(px-49,yy-10,98,14,'#060b20ed');txt(s,px,yy,10,col)
 })
 fieldLead25(40+x*50,139+y*36,43)
}
function floor44(){
 let r=room44,a=cases44[r.z],k=near44()
 r.page=false
 ui(a[3], 'Tap a labelled spot to visit it, or move with arrows / WASD and inspect with E. '+(liberated44(r.z)?'Held by '+blocs44[owner44(r.z)]: 'Gather three accounts, then use the relay.'),
 ['Inspect',k<0?null:()=>read44(k)],['Witness',()=>visit44(0)],[a[6],()=>visit44(1)],[a[8],()=>visit44(2)],['Relay',()=>visit44(3)],['Street',walk])
}
function visit44(i){[room44.x,room44.y]=pos44[i];read44(i)}
function key44(k){
 if(room44.page){if(k==='escape'){floor44();return true}return false}
 let r=room44
 if(k==='escape')walk()
 else if(['e','enter',' '].includes(k)){if(near44()>=0)read44(near44())}
 else{
  let d=['arrowup','arrowright','arrowdown','arrowleft','w','d','s','a'].indexOf(k)
  if(d<0)return false
  r.x=clamp(r.x+[0,1,0,-1][d%4],0,8);r.y=clamp(r.y+[-1,0,1,0][d%4],0,3);floor44()
 }
 return true
}
function tap44(e){
 let r=room44,b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*cv.width/b.width-margin16,y=(e.clientY-b.top)*270/b.height
 if(r.page)return
 let i=pos44.findIndex(([u,v],j)=>Math.abs(x-40-50*u)<49&&Math.abs(y-139-36*v+offset44(j))<10)
 if(i>=0)return visit44(i)
 r.x=clamp(Math.round((x-40)/50),0,8);r.y=clamp(Math.round((y-139)/36),0,3)
 if(near44()>=0)read44(near44());else floor44()
}
function page44(title,msg,...buttons){
 room44.page=true
 ui(title,msg,...buttons,['Back',floor44])
}
const evidence44=(z,f=flags)=>((f.notes44||0)>>(3*z))&7
function read44(k){
 let z=room44.z,a=cases44[z]
 if(k===4)return walk()
 if(k<3){
  let bit=1<<(3*z+k)
  if(!(flags.notes44&bit)){flags.notes44|=bit;checkpoint14(true)}
  return page44(a[4+2*k],k===0&&liberated44(z)?a[13]:a[5+2*k],['Relay',()=>visit44(3)])
 }
 if(liberated44(z)){
  if(z===4&&count44()===9)return assembly44()
  return page44(blocs44[owner44(z)]+' • '+wards[z],a[13]+' '+(count44()===9?'Return to the Mint of Names.':'Patrols dispersed.'))
 }
 if(evidence44(z)!==7)return page44('Crown • sealed testimony','Find the missing records before you challenge the night census.',...[0,1,2].filter(i=>!(evidence44(z)&1<<i)).map(i=>[a[4+i*2],()=>visit44(i)]))
 let clear=sites27.some((s,i)=>s[1]===z&&done27(flags,i))
 page44(a[3],a[10]+(clear?' Stolen clearance masks errors.':' Errors add 1 heat.'),...a[11].map((s,i)=>[s,()=>{
  if(i===a[12])return elect44()
  if(!clear){alert27(flags,1);checkpoint14(true)}
  page44('Claim denied',clear?'Crown accepted your cover ID.':'Crown recorded your face. '+heatText27(flags),['Retry',()=>read44(3)])
 }]))
}
function elect44(){
 page44('Who holds '+wards[room44.z]+'?', 'Permanent seat • patrols leave. Choir sends 2 kits. Union pays 180 credits and raises heat by 1. Echoes cut heat by 2. Three each opens a joint charter.',
 ...votes44().map((v,i)=>[blocs44[i]+' · '+v,()=>{
  let z=room44.z
  if(liberated44(z))return
  flags['seat44_'+z]=i+1
  if(i===0)kit+=2
  if(i===1)credits+=180
  if(i)alert27(flags,i===1?1:-2)
  checkpoint14(true)
  page44('Seat '+count44()+' / 9 • '+blocs44[i],cases44[z][13]+(count44()===9?' Call the assembly at the Mint.':''),['Street',walk])
 }]))
}
const laws44=[
 ['Free beds','No eviction for want of flesh. A row of empty beds is laid out under the bells. One by one the pillows dent.','+6 kits'],
 ['Worker title','The workers buy the mint for a single stolen hand. Its first act as owner is to give everyone Sunday off.','+600 credits'],
 ['Right to vanish','The cameras go blind for a minute. When they wake, the city has forgotten how to spell your name.','Clear heat + 3 smoke'],
 ['Nine Voices','The city holds a minute of silence for the missing. Halfway through, someone on the other side asks for a minute too.','All three rewards']
]
function assembly44(){
 let v=votes44(),j=flags.law44-1
 if(j>=0)return page44(charters44[j]+' • '+laws44[j][0],laws44[j][1]+' '+laws44[j][2])
 page44('Assembly • '+tally44(),'Largest bloc proposes the charter. Break ties yourself. With three seats each the whole city can sign. Choose once.',
 ...laws44.map(([s,_,b],i)=>[s+' · '+b,(i===3?Math.min(...v)===3:v[i]===Math.max(...v))?()=>{
  if(flags.law44)return
  flags.law44=i+1
  if(i===0||i===3)kit+=6
  if(i===1||i===3)credits+=600
  if(i>=2){smoke+=3;alert27(flags,-5)}
  checkpoint14(true);assembly44()
 }:null]))
}
function broadcast44(z){
 let n=owner44(z)
 return blocs44[n]+'  /  '+(flags.law44?laws44[flags.law44-1][0]:[
  'The hearses are blooming. Bring a spade.','The jury is out. Please keep the door open.',
  'Night shift cancelled. Go hold somebody.','Lift clear. Three dogs need towels.',
  'The mint is open. Bring your own name.','Lost childhoods at the prize counter.',
  'The boat is back. She made it.','Meter broken. Everybody rides free.',
  'Tonight we serve the inspectors first.'
 ][z])
}
function census44(){
 mode='transit'
 ui('Night Census  /  '+count44()+' of 9',blocs44.slice(0,3).map((n,i)=>n+' '+votes44()[i]).join(' • ')+'. '+(flags.law44?laws44[flags.law44-1][0]:count44()===9?'Return to Mint of Names for the vote.':'Pick a venue to take the tram and walk there. Three seats each unlock a joint charter.'),
 ...cases44.map((a,i)=>[(liberated44(i)?'✓ ':'')+a[2],()=>{if(district()!==i)cityDock(i);go11('ward44_'+i)}]),['Close',walk])
}
