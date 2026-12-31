// R25G • No Charge. All equipment and vital clocks belong to the fictional Crown rigs.
const wardG25=new Image()
stage30(wardG25,'{{assets/wardG.webp}}')
let medG25=null
const callsG25=[
 ['Last fare','Nia','Sol','Pip','Found a medkit! I checked the expiry date and chose optimism.',
 'Crown sealed the cab rank for unpaid air. Nia held the doors apart with her shoulder until the last two drivers crawled through.',
 'NIA','Am I going to lose the arm?',
 'Absolutely. I am keeping it as evidence. Look, you can already punch me with it.',
 'Nia opens her fist. Three air tokens. She had enough for herself. She puts all three back in the meter for the next shift.'],
 ['Hull breach','Nine','Ebb','Lux','My insurance only covers emotional damage.',
 'A tug pilot welded its own hull across a breach in the Choir. Two divers are still attached. All three share one failing power rail.',
 'ATLAS','The pilot has swallowed a chess piece. Explain.',
 'A rook is a perfectly legitimate emergency plug. Besides, you said I had to get it out of check.',
 'Nine prints a new licence. Under next of kin it has typed the names of both divers. Under allergies it has typed CASTLING.'],
 ['Ghost limb','Lio','Uma','Ren','The landing fee is calculated per heartbeat. I have entered a very reasonable zero.',
 'Three tenants, one rented nervous system. The eviction hit during breakfast. Lio can still feel a spoon in the hand Crown took away.',
 'VEX','Why have you billed Crown for a replacement body and forty-seven arses?',
 'They wanted an itemised list of every executive responsible. I have been very conservative.',
 'The spoon clatters to the floor. Lio picks it up twice, once with each hand, laughing until the projection breaks into stars.'],
 ['Open season','Sii','Aru','Koi','I have reconsidered.',
 'Three orchard singers arrive folded inside a single flower. Their distress call translates as PLEASE DO NOT WATER US.',
 'KESH','The small one thinks you are its mother.',
 'Fine. But the first time it asks where babies come from, I am giving it your address.',
 'Sii lays a pearl against the glass. Bit adds a dependent to his insurance. Before he can close the form, the pearl hatches into six.'],
 ['Bad faith','Venn','Tor','Ash','An incoming signal. The Machine Cathedral is requesting a confession.',
 'The collection plate took a year from each worshipper. Venn reached inside to give it back. The plate kept his hands.',
 'ORRA','The abbot wants to know if you performed a miracle.',
 'I will happily say yes if it makes my parts tax deductible. Otherwise it was a very expensive Tuesday.',
 'Venn makes a fist. The congregation flinches. Then he opens it and a little girl gets her ninth birthday back.'],
 ['The twelfth','Kit','Bo','Dee','I can hear the rain on the left. The right microphone is in somebody’s mouth.',
 'A former Crown recovery agent holds a tram off three mechanics. His left piston is shedding bronze. Kit wears a pink paper band.',
 'BRIGGS','You can put my arm down as a business expense.',
 'I have put you down as a forklift with anxiety. Hold still. I am trying to save the person underneath you.',
 'Kit turns the pink band inside out. Eleven names in pencil. Hers is the twelfth. She takes the pencil from Briggs and adds a thirteenth.']
]
// Each action services one socket. After service, the unattended clocks tick.
// The bypass is free to attach once, then stays on the same bed for two turns.
const shiftsG25=[
 [['12','21','11'],[3,4,6],0],
 [['212','11','22'],[6,2,5],0],
 [['21','112','22'],[5,6,3],2],
 [['121','212','11'],[7,6,3],4],
 [['211','12','122'],[6,3,7],3],
 [['212','121','221'],[7,6,4],6]
]
const toolsG25=['Arc','Gel']
function initialG25(i){
 let [work,hp]=shiftsG25[i]
 return {work:work.slice(),hp:hp.slice(),turn:0,bed:-1,left:0}
}
function serveG25(i,s,bed,tool){
 let r={...s,work:s.work.slice(),hp:s.hp.slice()}
 if(!tool){r.bed=bed;r.left=2;return r}
 r.turn++
 if(+r.work[bed][0]===tool)r.work[bed]=r.work[bed].slice(1)
 for(let j=0;j<3;j++)if(r.work[j]&&!(r.left&&r.bed===j))
 r.hp[j]=Math.max(0,r.hp[j]-(r.turn===shiftsG25[i][2]?2:1))
 if(r.left)r.left--
 return r
}
function aidG25(i,s){
 if(s.hp.includes(0))return null
 if(s.work.every(v=>!v))return []
 for(let j=0;j<3;j++)if(s.work[j]){
 for(let k of [+s.work[j][0],0]){
 if(!k&&s.bed>=0)continue
 let path=aidG25(i,serveG25(i,s,j,k))
 if(path)return [[j,k],...path]
 }
 }
 return null
}
// S = probe, X = exit, # = scar, digits = stitches in order.
// A thread cannot cross itself. Entering a switch reverses the two valve banks.
const graftsG25=[
 ["..#..","##.S.","..2#.","3X1.."],
 ["321..","...X.","..##.","..#.S"],
 ["b!3.#",".a.2.","..1..","X.S#."],
 ["..SXa","!2.b.","1...3","#..#."],
 [".3.b.","a!#2.",".1!b.","X.S.."],
 ["bS!Xa","2.1.3","b..a!","....."]
]
function pathG25(i,trail,flip=0,next=1){
 let map=graftsG25[i].join(''),p=trail.at(-1)
 if(map[p]==='X')return next===4?[]:null
 let best=null
 for(let [k,d] of [-5,1,5,-1].entries()){
 let q=p+d,v=map[q]
 if(!v||trail.includes(q)||Math.abs(p%5-q%5)>1||v==='#'||v===(flip?'a':'b')||(+v&&+v!==next))continue
 let path=pathG25(i,[...trail,q],flip^(v==='!'),next+(+v?1:0))
 if(path&&(!best||path.length+1<best.length))best=[k,...path]
 }
 return best
}
function patchG25(){return 34+starsA25(flags.savedG)+(fare49(0)===2?5:0)+(fare49(3)===1?3:0)}
function openG25(){
 if(!['title','walk','field25'].includes(mode)||tour21)return
 let sim=mode==='title'||mode==='field25'&&lab25.home
 if(!sim)changeLead25(1)
 keys={};path=[];focusTarget=null;mode='med25'
 medG25={sim,f:sim?{}:flags,i:0};deskG25()
}
function leaveG25(){
 let sim=medG25.sim
 silence();keys={};medG25=null
 if(sim)title();else walk()
}
function deskG25(){
 silence()
 let w=medG25,f=w.f;w.page='desk'
 ui('BIT  /  NO CHARGE   •   '+(w.sim?'REHEARSAL':'FIELD CLINIC'),
 'Save three and repair the implant. Each call adds one rig part. '+rating26(f)+'.',
 ...callsG25.map(([title],j)=>[title,w.sim||!j||f.savedG>>(j-1)&1?()=>briefG25(j):null]),
 ['Briggs',f.savedG===63?()=>briggsG25(0):null],[w.sim?'Title':'Return',leaveG25],['Rig parts',()=>bench26(f,deskG25)])
}
function briefG25(i){
 let w=medG25,d=callsG25[i];w.i=i;w.page='brief'
 silence()
 if(!playRole18('BIT',d[4])){
 let [a,rows]=reels17.BIT,row=rows.find(r=>r[2]===d[4])
 if(row)clip7(a,row[0]-.23,row[1]+.25)
 }
 ui('DISTRESS CALL   /   '+roman25[i]+'   •   '+d[0].toUpperCase(),d[5]+' • '+parts26[i]+(w.f.savedG>>i&1?' ✓':' +5% retention'),
 ['Triage',()=>startG25(true)],['Replay',()=>briefG25(i)],['Back',deskG25])
}
function startG25(clean){
 silence()
 let w=medG25
 Object.assign(w,{clean,trail:null,hist:[initialG25(w.i)],j:0,page:'bay'})
 bayG25('Select a bed. Match the leftmost socket.')
}
function bayG25(msg){
 let w=medG25,{i,j,hist}=w,d=callsG25[i],s=hist.at(-1)
 w.note=msg;w.page='bay'
 ui('TRIAGE   /   '+d[1+j].toUpperCase()+'   •   TURN '+(s.turn+1),
 'Arc or Gel costs one turn. Each unfinished bed loses one tick, two on surge. Zero is fatal. One free bypass freezes a bed for two turns.',
 ...s.work.map((v,k)=>[d[1+k],v?()=>{w.j=k;bayG25('Match the first socket on the selected bed.')}:null]),
 ...['Arc','Gel','Bypass'].map((name,k)=>[name,k===2&&s.bed!==-1?null:()=>treatG25(k===2?0:k+1)]),
 ['Undo',hist.length>1?undoG25:null],['Hint',()=>{
 w.clean=false;let p=aidG25(i,s)
 bayG25(p?d[1+p[0][0]]+'  /  '+(['Bypass',...toolsG25][p[0][1]]):'Too late. Undo or restart.')
 }],['Restart',()=>startG25(true)],['Back',deskG25])
}
function treatG25(k){
 let w=medG25,{i,j,hist}=w,s=hist.at(-1),r=serveG25(i,s,j,k)
 hist.push(r);w.hit=t
 if(r.hp.includes(0))return lostG25(callsG25[i][1+r.hp.indexOf(0)]+' lost signal on turn '+r.turn+'.')
 if(r.work.every(v=>!v))return theatreG25()
 if(!r.work[j])w.j=r.work.findIndex(Boolean)
 let bad=k&&r.work[j]===s.work[j]
 if(bad)w.clean=false
 beep(bad?140:520,.18,bad?53:730)
 bayG25(!k?'Bypass live for two turns.':bad?'Wrong socket. Lost a turn.':!r.work[j]?'Stable. Next bed selected.':'Contact sealed.')
}
function lostG25(msg){
 let w=medG25;w.page='lost';w.clean=false
 beep(410,.82,65)
 ui('SIGNAL LOST   /   '+callsG25[w.i][0].toUpperCase(),msg+' Rewind the last intervention or restart this call. No campaign progress lost.',
 ['Rewind',undoG25],['Restart',()=>startG25(true)],['Back',deskG25])
}
function undoG25(){
 let w=medG25
 w.clean=false
 if(w.trail&&['lost','op'].includes(w.page)&&w.trail.length>1){
 w.trail.pop();return surgeryG25('Thread withdrawn.')
 }
 if(w.hist.length>1)w.hist.pop()
 w.j=w.hist.at(-1).work.findIndex(Boolean);bayG25('Clock rewound.')
}
function theatreG25(){
 let w=medG25,d=callsG25[w.i]
 w.page='banter';w.trail=null
 ui('THREE STABLE   /   ONE IMPLANT FAILING',d[1]+' needs a new pulse thread. Route it through the numbered contacts in order, then close the circuit at X.',
 ['Operate',()=>{
 w.map=graftsG25[w.i].join('');w.trail=[w.map.indexOf('S')]
 w.limit=pathG25(w.i,w.trail).length+(w.i<2?2:0)
 surgeryG25('Route 1 → 2 → 3 → X')
 }],['Back',deskG25])
}
const dirG25=['Up','Right','Down','Left']
function stateG25(w){
 let next=1,flip=0
 for(let p of w.trail){
 let v=w.map[p]
 if(v==='!')flip^=1
 if(+v)next++
 }
 return {next,flip}
}
function stepG25(w,k){
 let p=w.trail.at(-1),q=p+[-5,1,5,-1][k],v=w.map[q],{next,flip}=stateG25(w)
 if(!v||Math.abs(q%5-p%5)>1||w.trail.includes(q)||v==='#'||v===(flip?'a':'b')||(+v&&+v!==next)||v==='X'&&next!==4)return -1
 return q
}
function surgeryG25(msg){
 let w=medG25
 w.page='op';w.note=msg
 ui('FIELD SURGERY   /   '+callsG25[w.i][1].toUpperCase(),
 'One step per charge. No crossing your stitches.'+(w.i>1?' ! swaps open and closed valves. Only lit valves pass.':' Use arrows or tap adjacent squares.'),
 ...dirG25.map((name,k)=>[name,stepG25(w,k)<0?null:()=>stitchG25(k)]),
 ['Undo',w.trail.length>1?undoG25:null],['Hint',()=>{
 w.clean=false;let {flip,next}=stateG25(w),p=pathG25(w.i,w.trail,flip,next)
 surgeryG25(p&&p.length<=w.limit-w.trail.length+1?'Move '+dirG25[p[0]]:'No safe route. Undo a stitch.')
 }],['Rewire',()=>{w.clean=false;w.trail.length=1;surgeryG25('Fresh thread.')}],['Back',deskG25])
}
function stitchG25(k){
 let w=medG25,q=stepG25(w,k)
 if(q<0)return
 w.trail.push(q);w.hit=t
 if(w.map[q]==='X')return winG25()
 if(w.trail.length>w.limit)return lostG25('Thread depleted. Implant offline.')
 beep(360,.12,w.map[q]==='!'?140:630)
 surgeryG25(dirG25.every((_,j)=>stepG25(w,j)<0)?'Trapped. Undo a stitch.':w.map[q]==='!'?'Valves reversed.':'Thread intact.')
}
function winG25(){
 let w=medG25,{i,f}=w,b=1<<i,first=!(f.savedG&b)
 f.savedG|=b;if(w.clean)f.goldG|=b
 if(!w.sim){if(first)kit++;checkpoint14(true)}
 w.page='win';beep(310,.55,920)
 ui('ALL THREE HOME   /   '+(w.clean?'GOLD':'STABLE')+(first&&!w.sim?'   +1 KIT   +1 PATCH':''),
 (first&&!w.sim?parts26[i]+(f.briggs?' fitted':' stored')+' • '+rating26(f)+'. ':'')+callsG25[i][9],[f.savedG===63?'Briggs':'Return',f.savedG===63?()=>briggsG25(0):deskG25],['Back',deskG25])
}
const radioG25=[
 ['BRIGGS','That band was my route. Twelve addresses. I used to get a bonus if I brought the parts back clean.'],
 ['BIT','You’re number thirteen. Kit says you need a doctor. I have checked the vicinity. Regrettably, it’s me.'],
 ['BRIGGS','Every time I push this rig past the red, it halves what I can lift. My old shop still has the dies. Crown owns the street.'],
 ['BIT','Call the ark on the emergency band. Please declare both elbows as checked luggage.'],
 ['BRIGGS','Listen for three short taps and three long ones. I want you to see who paid me.']
]
function briggsG25(n){
 let w=medG25;w.page='radio';w.line=n
 ui('DARIUS BRIGGS   /   AFTER HOURS','Private channel • Crown Recovery, Bay 13',
 [n===4?'Return':'Next',n===4?deskG25:()=>briggsG25(n+1)],['Back',deskG25],...(n===4?[['Bay 13',enter26]]:[]))
}
function keyG25(k){
 let w=medG25
 if(k==='escape'){if(w.page==='desk')leaveG25();else deskG25();return true}
 if(k==='0'&&w.page==='bay'){deskG25();return true}
 if(k==='u'){
 if(w.page==='lost'||w.page==='bay'&&w.hist.length>1||w.page==='op'&&w.trail.length>1)undoG25()
 return true
 }
 if(w.page!=='op')return false
 let j=['arrowup','arrowright','arrowdown','arrowleft'].indexOf(k)
 if(j<0&&k.length===1)j='wdsa'.indexOf(k)
 if(j<0)return false
 stitchG25(j);return true
}
function tapG25(e){
 let w=medG25,b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*cv.width/b.width-margin16,y=(e.clientY-b.top)*270/b.height
 if(w.page==='desk'&&x>=6&&x<474&&y>=36&&y<244)$('nav').children[Math.floor((x-6)/156)+3*Math.floor((y-36)/104)].click()
 if(w.page==='bay'&&x>9&&x<471&&y>=42&&y<222)$('nav').children[Math.floor((y-42)/60)].click()
 if(w.page==='op'&&x>=209&&x<444&&y>=31&&y<219){
 let q=Math.floor((x-209)/47)+5*Math.floor((y-31)/47)
 let k=dirG25.findIndex((_,j)=>stepG25(w,j)===q)
 if(k>=0)stitchG25(k)
 }
}
function faceG25(i,x,y,size){
 c.drawImage(wardG25,i%3*384+3,Math.floor(i/3)*384+3,378,378,x,y,size,size)
}
function traceG25(x,y,len,col,u,flat=false){
 let last=y
 for(let k=0;k<len;k+=2){
 let a=(k+96-u*44%96)%96,h=flat?0:a<5?2*a:a<10?10-(a-5)*6:a<16?-20+(a-10)*4:a<24?4-(a-16)/2:Math.sin(a*.2)
 beam(x+k,y+h,x+k-2,last,1.5,col);last=y+h
 }
}
function drawG25(){
 let w=medG25,{i,page,f}=w,d=callsG25[i],u=reduce?0:t
 rect(0,0,480,270,'#050f1d')
 for(let k=0;k<480;k+=15){rect(k,0,1,270,'#0d2130');rect(0,k,480,1,'#0d2130')}
 if(page==='parts')return servicePanel26(f)
 if(page==='desk'){
 txt('✚  BIT   /   NO CHARGE',10,23,15,aqua,'left')
 txt(3*starsA25(f.savedG)+' / 18 SAFE    PATCH +'+(34+starsA25(f.savedG)),470,22,11,gold,'right')
 callsG25.forEach((a,j)=>{
 let x=6+j%3*156,y=36+Math.floor(j/3)*104,ok=w.sim||!j||f.savedG>>(j-1)&1
 paneW25(x,y,151,99,ok?aqua:'#526e80')
 faceG25(j,x+1,y+1,96)
 rect(x,y+75,151,24,'#041020e0')
 txt(a[0],x+6,y+91,12,'white','left')
 txt(roman25[j],x+124,y+23,14,aqua)
 traceG25(x+100,y+55,48,f.savedG>>j&1?aqua:pink,u+j)
 if(!ok)rect(x,y,151,99,'#050a1bc0')
 txt(!ok?'×':f.goldG>>j&1?'★':f.savedG>>j&1?'✓':'',x+137,y+92,15,gold)
 })
 txt('✓ RESCUED     ★ CLEAN     /     '+(w.sim?'REHEARSAL':'RIG  '+starsA25(f.savedG)+'/6   •   '+cycles26(f)+' PULLS'),240,260,10,aqua);return
 }
 if(page==='bay'){
 let s=w.hist.at(-1),surge=shiftsG25[i][2]
 txt('✚  '+d[0].toUpperCase(),12,23,14,aqua,'left')
 txt(surge>s.turn?'DOUBLE LOSS • TURN '+surge:'TURN '+(s.turn+1),469,23,12,surge===s.turn+1?pink:gold,'right')
 s.work.forEach((work,j)=>{
 let y=42+j*60,held=s.bed===j&&s.left,col=!work||held?aqua:s.hp[j]<3?pink:gold
 paneW25(10,y,460,55,j===w.j?gold:'#245069')
 if(j===w.j)rect(10,y,5,55,gold)
 txt(d[j+1],24,y+24,14,'white','left')
 txt(!work?'STABLE':held?'HOLD '+held:s.hp[j]+' LEFT',24,y+42,11,col,'left')
 for(let k=0;k<7;k++)rect(91+k*12,y+12,9,8,s.hp[j]>k?col:'#243556')
 traceG25(93,y+41,80,col,u+j)
 if(!work)txt('✓  SAFE',319,y+34,14,aqua)
 work.split('').forEach((n,k)=>{
 let x=204+k*81,ink=n==='1'?'#83daff':'#fc99db'
 rect(x,y+10,72,34,k?'#162444':ink)
 txt(toolsG25[n-1],x+36,y+32,14,k?ink:'#041020')
 })
 })
 txt(w.note,240,247,12,aqua);return
 }
 if(page==='op'){
 let {next,flip}=stateG25(w),pos=q=>[232+q%5*47,54+Math.floor(q/5)*47]
 faceG25(i,13,14,125);rect(13,111,125,28,'#020819ce')
 txt(d[1],75,130,13)
 txt('CHARGE  '+(w.limit-w.trail.length+1),76,162,14,gold)
 txt('NEXT  '+(next===4?'X':next),76,186,13,aqua)
 if(i>1)txt((flip?'B':'A')+'  OPEN',76,210,12,'white')
 txt(w.note,240,251,12,aqua)
 w.map.split('').forEach((v,q)=>{
 let [x,y]=pos(q),locked=v===(flip?'a':'b'),ink=v==='!'?gold:v==='.'?'#536080':locked?'#6e5474':v==='X'||+v===next?aqua:'white'
 if(v==='#')return
 rect(x-21,y-21,42,42,locked?'#341732':'#123349')
 txt(v==='.'?'·':v.toUpperCase(),x,y+6,18,ink)
 if(locked)beam(x-16,y+15,x+16,y-15,2,pink)
 })
 w.trail.forEach((p,j)=>{
 let [x,y]=pos(p)
 if(j)beam(...pos(w.trail[j-1]),x,y,4,aqua)
 if(j===w.trail.length-1)ring(x,y,13+Math.sin(u*5)*2,gold)
 })
 return
 }
 if(page==='radio'){
 c.drawImage(briggs25,0,0,480,320)
 rect(0,0,235,270,'#030920e6')
 let [who,msg]=(f.briggs?[
 ['BIT','Hold your hand out. Slowly.'],
 ['BRIGGS','That’s Kit’s stamp on the collar.'],
 ['BIT','She sent the dies. You can replace the bearing yourself now.'],
 ['BRIGGS','Last time I saw this hand open without a wrench, I was twenty-nine.'],
 ['BIT','Seven pulls. No lease. Now please release my head.']
 ]:radioG25)[w.line]
 txt(who,17,35,15,gold,'left');words25(msg,17,66,27,'white',12)
 if(who==='BIT')bustC(1,175,180,93,reduce?0:Math.floor(t*7)%3)
 traceG25(18,236,97,aqua,u);return
 }
 faceG25(i,0,0,252)
 rect(0,217,252,53,'#04091ada')
 txt(d[1].toUpperCase(),14,241,16,gold,'left')
 traceG25(105,242,136,page==='lost'?pink:aqua,u,page==='lost')
 paneW25(252,0,228,270,page==='lost'?pink:aqua)
 if(page==='banter'){
 txt(d[6],266,22,12,gold,'left');words25(d[7],266,42,30,'white',11)
 bustC(1,418,74,79,reduce?0:Math.floor(u*7)%3)
 txt('BIT',266,132,13,aqua,'left');words25(d[8],266,164,30,'white',11)
 }else{
 bustC(1,366,10,126,playing&&!reduce?Math.floor(t*9)%3:0)
 txt('BIT  /  '+(page==='brief'?'ON CALL':page==='lost'?'SIGNAL LOST':'DISCHARGE'),266,146,13,aqua,'left')
 words25(page==='brief'?d[4]:page==='lost'?'No. Stay with me. Vex, kill the meter. I need every last volt.':[
 'I prescribed six weeks off work. Crown countered with a long lunch. I have prescribed Crown a brick.',
 'Atlas would like his rook back. Please ignore the enormous magnet outside your window.',
 'Phantom limb resolved. Phantom invoice still giving me the finger.',
 'I have six children and one charging socket. I need a union.',
 'Your hands are yours again. Please use both when telling the bishop where to go.',
 'Thirteen names. Twelve paid for in full. The big bastard is on the house.'
 ][i],266,170,30,'white',11)
 }
}
