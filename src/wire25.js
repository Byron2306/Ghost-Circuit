// Ghost in the Wire. Only fitted hardware, recovered archives and cleared roots persist.
const skyW25=new Image,rawW25=new Image
skyW25.src='{{assets/gridB.webp}}'
rawW25.pending16='{{assets/iceB.webp}}'
let iceW25,w25
const sectorsW25=[
 ['Breath Tax','Every ventilator on Selene takes a coin. Kill the counter.','Dispatch 09. Recovery officer Briggs paid for eighteen beds from his wages.','The counter rolls back to zero. In eighteen rooms, the night shift sleeps.','S..#..!.A../.#.g.#.##.G/..!..#..#../##.#.+#...#/K..##..g.#./.#..!.##.../...#.....!.'],
 ['Choir FM','A fourth singer lives in the dead air between adverts. Find her carrier.','My name is Echo. They bought the recording. They got me with it.','A laugh spills from a thousand speakers. The Choir tries to invoice itself.','A..g..#...G/.##.#.#!##./..!.#...g../#.#.##.##.#/..+..!..#../.###.#..!.#/S....#.#..K'],
 ['Vacant Skin','Glass Meridian rents the same body to two tenants. Unpick the lease.','Clause 14. Thoughts after midnight belong to the landlord. Echo signed twice.','The tenants vote to share. One wants mornings. The other misses rain.','..!..K..#../.#.##.#.g.A/.#..g.#.##./S.#.#.+...G/.!..###.##./##..!...#../...#..#..!.'],
 ['Seed Rights','Crown patented a scream in the Orchard. Release the original.','KESH  /  That is a birth song. Slow it down until you hear the mother answer.','The orchard hums in two octaves. Something very far away joins in.','K..#..g...S/##.!.#.###./...#.#...!./.#.#.+.#.#./.g..##.#.../#.#!...###./A...#...!.G'],
 ['Votive Engine','The Cathedral burns a memory for every prayer. Quench the furnace.','ORRA  /  I recognise these prayers. They are maintenance requests.','A god opens an ancient ticket. Please, it says, I am too hot.','G.!.#...g.K/.##.#.#.##./..g...#.!../#.###.+.##./..!.#.##..A/.##...!..#./...#.#.#..S'],
 ['Last Passenger','Pier Nine lists Echo as freight. Get her off the manifest before departure.','BIT  /  There is a passenger in my spare memory. She keeps asking if we have a window.','Echo chooses a camera on the Peregrine. For the first time she sees a star without a price beneath it.','A..!.#..g.G/##.#...##.#/...#.#.!..K/.#..g##.##./...#.+...!./.##.!#.##../S..#...#...']
]
// Hull, RAM, price, unique circuit
const rigsW25=[['Splice',45,6,0,'Pulse restores 2 RAM'],['Moth',41,7,120,'Half trace from red tiles'],['Bulwark',61,5,180,'Cut incoming damage by 2'],['Nova',39,10,240,'Surge deals 6 extra']]
const guardsW25=['Witness','Silk Ray','Bloodhound','The Bailiff','Cantor','Six Eyes','Seraphim','Null Saint','End of Line']
const rigW25=()=>rigsW25[w25.f.deckW||0],cashW25=()=>w25.sim?w25.bank:credits
function payW25(n){
 if(w25.sim)w25.bank+=n
 else{credits+=n;checkpoint14(true)}
}
function openW25(){
 if(!['title','walk','field25'].includes(mode)||tour21)return
 const sim=mode==='title'||mode==='field25'&&lab25.home
 if(!sim)changeLead25(0)
 silence();keys={};path=[];focusTarget=null
 w25={sim,bank:600,f:sim?{}:flags,i:sim?0:chapter25()}
 mode='wire25';hubW25()
}
function exitW25(){let sim=w25.sim;w25=null;keys={};sim?title():walk()}
function hubW25(){
 let w=w25;w.page='hub'
 ui('VEX   /   '+(w.sim?'SIMULATOR • NO SAVES':'LIVE LINK • '+cashW25()+' CR'),'Recover the archive and beat the root for bonus credits. First clear grants the crew 12 shield in local random battles.',
 ...sectorsW25.map(([name],i)=>[(w.f.clearW>>i&1?'✓ ':roman25[i]+' ')+name,w.sim||i<=chapter25()?()=>runW25(i):null]),['Cyberdecks',shopW25],['Disconnect',exitW25])
}
function shopW25(){
 let w=w25,f=w.f;w.page='shop'
 ui('RIG SHOP  /  '+cashW25()+' CR','Select to buy and fit. Owned rigs can be swapped free. '+(w.sim?'Practice funds reset on disconnect.':'Purchases save immediately.'),
 ...rigsW25.map(([name,h,r,cost],i)=>{
 let owned=(f.ownedW|1)>>i&1
 return [name+(owned?'':' '+cost),i===(f.deckW||0)||!owned&&cashW25()<cost?null:()=>{
 f.ownedW=(f.ownedW|1)|1<<i;f.deckW=i;payW25(owned?0:-cost);shopW25()
 }] }),['Back',hubW25])
}
function runW25(i){
 let w=w25,d=rigW25(),map=sectorsW25[i][4].replaceAll('/','').split('')
 Object.assign(w,{i,map,pos:map.indexOf('S'),hp:d[1],ram:d[2],trace:0,read:false,solved:false,lock:null,cloak:false,trail:[],flash:-2})
 mapW25(sectorsW25[i][1])
}
const dirsW25=[-11,-1,1,11]
function mapW25(msg){
 let w=w25;w.page='map'
 ui(roman25[w.i]+'  /  '+sectorsW25[w.i][0],msg||'Move with arrows, WASD or tap a linked tile. Solve K then reach G. Cloak skips the next patrol or red tile.',
 ...dirsW25.map((d,j)=>[['↑','←','→','↓'][j],()=>moveW25(d)]),
 ['Cloak 3',w.ram<3||w.cloak?null:()=>{w.ram-=3;w.cloak=true;mapW25('Cloaked until the next patrol or trace tile.')}],['Abort',hubW25])
}
function keyW25(k){
 let d={w:-11,a:-1,s:11,d:1,arrowup:-11,arrowdown:11,arrowleft:-1,arrowright:1}[k]
 if(k==='escape'){if(w25.page==='lock')mapW25();else if(w25.page==='hub')exitW25();else hubW25();return true}
 if(w25.page==='map'&&d){moveW25(d);return true}
 if(k==='0'){$('nav').children[9]?.click();return true}
}
function moveW25(d){
 let w=w25,p=w.pos+d,a=w.map[p]
 if(!dirsW25.includes(d)||!a||a==='#'||Math.abs(p%11-w.pos%11)>1)return beep(110)
 w.trail.unshift(w.pos);w.trail.length=Math.min(4,w.trail.length);w.pos=p
 beep(350,.04,750)
 if(a==='K'&&!w.solved)return lockW25()
 if(a==='G')return w.solved?encounterW25(w.i+3,true):mapW25('Root sealed. Solve the gold K node first.')
 if(a==='A'){
 w.read=true;w.map[p]='.'
 return mapW25(sectorsW25[w.i][2]+'  /  Archive buffered until victory.')
 }
 if(a==='+'){
 w.hp=rigW25()[1];w.ram=rigW25()[2];w.trace=Math.max(0,w.trace-50);w.map[p]='.'
 return mapW25('Repair well drained. Full hull and RAM. Trace reduced by 50.')
 }
 if(a==='g'||a==='!'){
 if(w.cloak){w.cloak=false;return mapW25('Cloak spent. No signal detected.')}
 if(a==='g')return encounterW25((w.i+p)%3,false)
 w.trace+=w.f.deckW===1?10:20
 if(w.trace>=100)return finishW25(false)
 }
 mapW25()
}
function finishW25(win){
 let w=w25,b=1<<w.i,f=w.f
 w.page='end';w.win=win
 let n=0
 if(win){
 if(!(f.clearW&b))n+=100
 if(w.read&&!(f.archiveW&b)){n+=65;f.archiveW|=b}
 f.clearW|=b;payW25(n)
 }
 ui(win?'ROOT FREED  /  +'+n+' CR':'LINK LOST  /  '+(w.hp<=0?'DECK OFFLINE':'TRACED'),win?sectorsW25[w.i][3]:'VEX  /  Yanked the cable. Still got all my teeth. Let’s take another route.', ['Network',hubW25],['Replay',()=>runW25(w.i)],['Disconnect',exitW25])
}
function encounterW25(id,boss){
 let w=w25,max=boss?48+w.i*7:24+w.i*2
 Object.assign(w,{page:'duel',id,boss,max,life:max,round:0,flash:-2})
 duelW25('Read the incoming signal. Jam cancels a turn. Guard blocks 12 and recovers 3 RAM.')
}
function intentW25(){
 let {round,id,i}=w25
 let type=['Hit','Drain','Trace','Leech','Crush'][[[2,0],[1,0],[0,4],[0,4,2],[1,3,4],[2,2,4],[3,4,0],[1,2,4],[4,3,2,4]][id][round%[2,2,2,3,3,3,3,3,4][id]]]
 return [type,(type==='Crush'?18:type==='Hit'?9:6)+i]
}
function duelW25(msg){
 let w=w25
 ui((w.boss?'ROOT':'PATROL')+'  /  '+guardsW25[w.id],msg,
 ...['Pulse','Surge 3','Jam 2','Guard','Patch 2'].map((n,j)=>[n,w.ram<[0,3,2,0,2][j]||j===4&&w.hp===rigW25()[1]?null:()=>actW25(j)]),['Abort',hubW25])
}
function actW25(j){
 let w=w25,[type,power]=intentW25(),d=rigW25(),id=w.f.deckW||0
 w.flash=t;w.action=j;beep([280,120,900,400,500][j],.23,j===1?1400:70)
 w.ram=Math.min(d[2],w.ram+[id?1:2,-3,-2,3,-2][j])
 if(j===4)w.hp=Math.min(d[1],w.hp+16)
 let hit=[10,id===3?29:23,7,0,0][j]
 w.life-=hit
 if(w.life<=0){
 if(w.boss)return finishW25(true)
 w.map[w.pos]='.';w.ram=d[2];w.trace=Math.max(0,w.trace-15)
 return mapW25('Patrol erased. Reclaimed RAM and scrubbed 15 trace.')
 }
 let hurt=j===2?0:Math.max(0,power-(j===3?12:0)-(id===2?2:0))
 w.hp-=hurt
 if(hurt){
 if(type==='Drain')w.ram=Math.max(0,w.ram-2)
 if(type==='Trace')w.trace+=25
 if(type==='Leech')w.life=Math.min(w.max,w.life+8)
 }
 w.round++
 if(w.hp<=0||w.trace>=100)return finishW25(false)
 duelW25('Dealt '+hit+' • '+(j===2?'Signal jammed':type+' hit for '+hurt)+' • Pulse restores RAM. Block all damage to prevent side effects.')
}
const locksW25=[
 ['Blackout','Switch off every lamp. A press flips that lamp and its direct neighbours.','Each switch needs at most one press. Try the central switch on each of the top and bottom rows.'],
 ['Phase choir','Tune all four channels to 0. Raising one also raises its right neighbour. D wraps to A. Values wrap at 4.','Try leaving D alone. Tune A first, then B, then C.'],
 ['Debt ledger','Walk from 1 to 9. Include both endpoints. Visit exactly five different cells totalling 23. No diagonals.','The centre is expensive. Try the left edge and the bottom row.'],
 ['Spore print','Fill cells to match the run lengths beside each row and column. 3 means fill the line.','Fill the middle row and column. Check the outer totals.'],
 ['Coolant','Make exactly 4 units in the large tank. Pour until full or empty. The supply is unlimited.','Fill five, pour into three, dump three. Save the remaining two in the small tank.'],
 ['Departures','Slide a tile next to the gap. Restore 1 to 8 in reading order with the gap last.','First restore the top row. Keep it intact while moving the remaining tiles.']
]
const adjacentW25=(a,b)=>Math.abs(a%3-b%3)+Math.abs(Math.floor(a/3)-Math.floor(b/3))===1
function resetW25(){
 const w=w25
 w.lock=[[1,1,1,0,0,0,1,1,1],[3,1,3,1],[0],Array(9).fill(0),[0,0],[4,1,3,7,2,5,0,8,6]][w.i]
 w.hint=false;lockW25()
}
const debtW25=[3,7,2,5,9,8,4,6,5]
function lockW25(){
 let w=w25;w.page='lock'
 if(!w.lock)return resetW25()
 let [name,rules,hint]=locksW25[w.i],labels=w.i===4?['Fill 5','Fill 3','5 → 3','3 → 5','Dump 5','Dump 3']:w.i===1?['A +','B +','C +','D +']:Array.from({length:9},(_,j)=>'['+(j+1)+']')
 ui('K  /  '+name,w.hint?hint:rules,...labels.map((n,j)=>[n,()=>switchW25(j)]),['Reset',resetW25],[w.hint?'Rules':'Hint',()=>{w.hint=!w.hint;lockW25()}],['Back',()=>mapW25()])
}
function switchW25(j){
 let w=w25,a=w.lock,done=false
 switch(w.i){
 case 0:
 a.forEach((v,k)=>{if(k===j||adjacentW25(j,k))a[k]^=1});done=!a.some(Boolean);break
 case 1:
 for(let k of [j,(j+1)%4])a[k]=(a[k]+1)%4
 done=!a.some(Boolean);break
 case 2:
 if(!a.includes(j)&&a.length<5&&adjacentW25(a[a.length-1],j))a.push(j)
 done=a.length===5&&j===8&&a.reduce((v,k)=>v+debtW25[k],0)===23;break
 case 3:a[j]^=1;done=a.join('')==='010111010';break
 case 4:{
 let k=j%2,n=Math.min(a[k],[3,5][k]-a[1-k])
 if(j<2)a[k]=[5,3][k]
 else if(j<4){a[k]-=n;a[1-k]+=n}
 else a[k]=0
 done=a[0]===4;break}
 case 5:{
 let gap=a.indexOf(0)
 if(adjacentW25(gap,j)){a[gap]=a[j];a[j]=0}
 done=a.join('')==='123456780';break}
 }
 beep(done?580:220,.13,done?1400:460)
 if(done){w.trace=Math.max(0,w.trace-25);w.hp=Math.min(rigW25()[1],w.hp+15);w.solved=true;w.map[w.pos]='.';mapW25('Key compiled. +15 hull, −25 trace. G is open. Find A before extraction for the archive bonus.')}
 else lockW25()
}
function tapW25(e){
 const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*480/b.width,y=(e.clientY-b.top)*270/b.height,w=w25
 if(w.page==='map'){
 let i=Math.floor((x-7)/29),j=Math.floor((y-40)/29)
 if(i>=0&&i<11&&j>=0&&j<7)moveW25(i+j*11-w.pos)
 }else if(w.page==='lock'&&![1,4].includes(w.i)){
 let i=Math.floor((x-56)/60),j=Math.floor((y-63)/60)
 if(i>=0&&i<3&&j>=0&&j<3)switchW25(i+j*3)
 }
}
function avatarW25(id,x,y,size){
 if(!iceW25)return
 c.drawImage(iceW25,id%3*256,Math.floor(id/3)*256,256,256,Math.round(x-size/2),Math.round(y-size/2),size,size)
}
function paneW25(x,y,b,h,col=aqua){
 rect(x,y,b,h,'#040b20eb');rect(x,y,b,1,col);rect(x,y,3,6,col);rect(x+b-3,y+h-6,3,6,col)
}
function drawW25(){
 let w=w25,u=reduce?0:t,d=rigW25(),i=w.i,col=[aqua,'#ed97ff',gold,'#aaff84','#ffa673',pink][i]
 c.drawImage(skyW25,0,-25,480,320)
 for(let j=0;j<36;j++)rect((j*97+9*u)%480,270-(j*43+u*(12+j%6))%270,1,j%3+1,col+'99')
 rect(0,0,480,30,'#04091bee')
 txt('VEX  //  '+d[0].toUpperCase(),10,16,11,aqua,'left')
 txt('HULL '+(w.page==='hub'||w.page==='shop'?d[1]:Math.max(0,w.hp)),175,16,10)
 txt('RAM '+(w.page==='hub'||w.page==='shop'?d[2]:w.ram),251,16,10,gold)
 if(['map','duel','lock'].includes(w.page)){
 txt('TRACE '+w.trace+'%',338,16,10,pink)
 rect(378,12,90,6,'#522044');rect(378,12,.9*w.trace,6,pink)
 }else txt((w.sim?'SIM':'LIVE')+'  /  '+cashW25()+' CR',467,16,11,gold,'right')
 if(w.page==='hub'||w.page==='end'){
 let home=w.page==='hub'
 bustC(0,96,63+Math.sin(u*2)*2,182,0)
 paneW25(185,45,282,206,col)
 txt(home?'GHOST IN THE WIRE':w.win?'ROOT FREED':'CARRIER LOST',326,66,16,col)
 if(home)sectorsW25.forEach(([name],j)=>{
 let y=95+j*24
 txt(roman25[j]+' / '+name,201,y,11,!w.sim&&j>chapter25()?'#7887a4':'white','left')
 txt(w.f.clearW>>j&1?'SYNC':'----',398,y,10,aqua)
 txt(w.f.archiveW>>j&1?'A':'·',446,y,12,gold)
 })
 else{
 words25(w.win?sectorsW25[i][3]:'The city fades. Somewhere behind the wall, a fan spins down.',201,101,37,'white',11)
 txt(w.win?'LOCAL SHIELD +12':'RETRY FREE',325,192,12,aqua)
 txt(w.read&&w.win?'ARCHIVE COPIED':'ARCHIVE  /  —',325,220,10,gold)
 }
 return
 }
 if(w.page==='shop'){
 rigsW25.forEach(([name,h,r,cost,desc],j)=>{
 let y=39+j*56,active=(w.f.deckW||0)===j
 paneW25(16,y,448,50,active?gold:aqua)
 txt(name.toUpperCase(),28,y+16,13,active?gold:aqua,'left')
 txt(h+' HP   '+r+' RAM',185,y+16,11)
 txt(active?'FITTED':(w.f.ownedW|1)>>j&1?'OWNED':cost+' CR',446,y+16,11,gold,'right')
 txt(desc,28,y+35,10,'white','left')
 });return
 }
 if(w.page==='map'){
 rect(0,30,480,240,'#03091f80');paneW25(332,40,143,203,col)
 ;['K   '+(w.solved?'ONLINE':'KEY LOCK'),'G   ROOT','A   '+(w.read?'COPIED':'ARCHIVE'),'+   RESTORE','!   TRACE','◆   PATROL'].forEach((s,k)=>txt(s,343,58+k*22,11,[gold,pink,aqua,'#9aff89',pink,'#ddaaff'][k],'left'))
 txt(w.cloak?'CLOAK ON':roman25[i]+'  /  GRID',403,201,11,col)
 txt('WASD • TAP',403,223,10)
 w.map.forEach((a,j)=>{
 if(a==='#')return
 let x=21+j%11*29,y=54+Math.floor(j/11)*29
 rect(x-13,y-13,27,27,a==='!'?'#861332ee':w.trail.includes(j)?'#156582ee':'#071532ee')
 rect(x-13,y+12,27,1,col+'99')
 if(a==='g'||a==='G')rect(x-13,y-13,27,27,a==='G'?'#c6224c':'#66317c');if(a==='g'||a==='G')avatarW25(a==='G'?i+3:(i+j)%3,x,y,28)
 if(!'.gS'.includes(a))txt(a,x+(a==='G'?9:0),y+(a==='G'?8:0),a==='G'?10:16,a==='K'?gold:a==='+'?'#8aff86':a==='A'?aqua:'white')
 })
 let x=21+w.pos%11*29,y=54+Math.floor(w.pos/11)*29
 ring(x,y,14+Math.sin(u*6),w.cloak?gold:aqua,2)
 body16({i:0,x:0},x,y+12,31)
 txt('01  /  UNLOCK K       02  /  OPTIONAL A       03  /  DEFEAT G',240,257,10,col)
 return
 }
 if(w.page==='lock')return panelW25(w,col)
 let [type,power]=intentW25(),v=reduce?1:Math.min(1,(t-w.flash)*2.6)
 let y=119+Math.sin(u*3)*5
 ring(351,178,79,pink,2,.18);ring(100,178,62,aqua,2,.18)
 avatarW25(w.id,351+(v<.5?Math.sin(v*50)*5:0),y,143)
 body16({i:0,x:0},100+Math.sin(v*Math.PI)*24,180,113)
 if(v<1){
 let x=w.action<3?351:100
 if(w.action<3)beam(110,115,x,y,6*(1-v),aqua)
 for(let j=0;j<18;j++)rect(x+Math.sin(j*7)*v*84,y+Math.cos(j*7)*v*66,4,4,j%2?gold:aqua)
 ring(x,y,60*v,aqua)
 }
 rect(268,36,168,5,'#481425');rect(268,36,168*w.life/w.max,5,pink)
 txt(w.life+' / '+w.max,352,51,10)
 paneW25(9,193,462,69,pink)
 txt('NEXT  /  '+type.toUpperCase()+' '+power+({Drain:'   −2 RAM',Trace:'   +25 TRACE',Leech:'   HEALS 8'}[type]||''),240,209,13,pink)
 txt('Pulse 10    Surge '+(w.f.deckW===3?29:23)+'    Jam 7 + cancel',240,230,11,aqua)
 txt('Guard −12 / +3 RAM       Patch +16 HP',240,249,10)
}
function panelW25(w,col){
 let i=w.i,a=w.lock
 paneW25(11,36,242,221,col);paneW25(264,36,204,221,col)
 txt(locksW25[i][0].toUpperCase(),366,58,14,col)
 words25(locksW25[i][1],276,84,26,'white',11)
 words25(w.hint?locksW25[i][2]:i===2?'Sum '+a.reduce((v,k)=>v+debtW25[k],0)+' / 23   •   '+a.length+' / 5 cells':i===4?'Target 4 / 5':i===1?'Target 0 0 0 0':'Tap tiles or use 1–9. Press 0 to reset.',276,174,26,gold,11)
 if(i===1||i===4){
 a.forEach((v,j)=>{
 let x=35+j*200/a.length,b=200/a.length-12,h=i===1?3:[5,3][j]
 rect(x,71,b,136,'#163455');rect(x,207-136*v/h,b,136*v/h,col)
 txt(i===1?'ABCD'[j]:h+' L',x+b/2,56,12)
 txt(v,x+b/2,230,14,gold)
 });return
 }
 if(i===3)['1','3','1'].forEach((v,j)=>{txt(v,86+j*60,51,13,gold);txt(v,34,93+j*60,13,gold)})
 a=Array.from({length:9},(_,j)=>i===2?w.lock.includes(j):w.lock[j])
 a.forEach((v,j)=>{
 let x=86+j%3*60,y=93+Math.floor(j/3)*60
 rect(x-28,y-28,55,55,v?col:'#173355')
 txt(i===5?v||'':i===2?debtW25[j]:j+1,x,y,20,v?dark:'white')
 if(i===2)txt(j+1,x-19,y-18,10,v?dark:aqua)
 })
}
