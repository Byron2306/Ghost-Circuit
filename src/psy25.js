// The Third Voice. One body, two moving memories. Only the final suggestion writes to a save.
const dreamP25=new Image
stage30(dreamP25,'{{assets/dreamC.webp}}')
let psy25=null
const dreamsP25=[
 ['Ward Zero','Nurse Vale','#...##.#2E.SB.#A...#..1...#.#......','Mirrors left and right.',
 'Come in, please. I keep waking up in the bed I made for the last patient.',
 'The wristband on the empty pillow reads VALE. Its ink is still wet.',
 'I put my thumb to the scanner. The patient’s chart lights up. Mine.',
 'The discharge form needs a signature. Which name belongs in the box?',
 ['Dr Crown','Vale','Senna'],1,
 'Vale signs herself out. The beds stand up on their hind legs and follow her down the hall.',
 'You give her a morning off. She sleeps through the sound of the beds going home.',0],
 ['Dead Air','The announcer','...1....#.E.##.#.B.A##.....S....#2#','Moves opposite you.',
 'Will you listen inside my head? A voice tells me when to breathe. Last night it missed a beat.',
 'Studio log. The warning aired at 03:09. The clock runs forward.',
 'At 03:12 I drew breath to record it. Something had already used my lungs.',
 'How long did the broadcast precede the breath?',
 ['3 minutes','9 minutes','After it'],0,
 'He holds his breath. Three minutes later every radio in the city gasps.',
 'You leave him a metronome. Between the clicks a little voice is learning to count.',3],
 ['Vacancy','Tenant Nine','......#..#..#.#...#..#2.#A..#B.SE1.','Turns 90° clockwise.',
 'Look through my eyes. My reflection is packing a suitcase and I have no idea where we’re going.',
 'My double holds up a borrowed key. The number reads 9. A tiny arrow below it points down.',
 'The ledger matches a body to its key. The arrow should point up. Only 6 and 9 are occupied.',
 'With the key upright, which room is the body registered to?',
 ['Room 9','Both','Room 6'],2,
 'Nine opens Six. There is a room full of luggage. Every suitcase breathes in time with her.',
 'You picture a train ticket in her palm. Her reflection sits down and unpacks.',1],
 ['Windfalls','The graft','#...2.#...1.#B#....S..EA.#.#.....##','Repeats your last move. Starts north.',
 'Come under my bark. The fruit screams in my voice. I need to know which of us grew first.',
 'Growth bands. The fruit remembers twelve winters. The trunk remembers just four.',
 'KESH  /  One ring per winter. Neither lies. The young one grew from the older one.',
 'What did the Orchard plant first?',
 ['The tree','The fruit','Together'],1,
 'The trunk folds itself back into the seed. For eight winters the fruit had been screaming for company.',
 'You make the wind answer. Six thousand mouths shut at once. One keeps humming.',4],
 ['Tithe','Orra’s bell','#...##....S2.#..##.AB.1##....E.....','Turns 90° left.',
 'Priest, let your friend in. Every time I toll, one of the people in the pews goes missing.',
 'The choir register starts at 32. With each toll exactly half the remaining names disappear.',
 'I have rung three times. The congregation is empty. The last names in the register sing from inside the bronze.',
 'How many names remain in the register?',
 ['Four','Eight','None'],0,
 'Orra cuts the rope. Four small dents push outward from inside the metal. Knuckles.',
 'You give the choir the memory of an open door. The bell rings softly in its sleep.',5],
 ['Third Voice','The relief operator','.#..A.....B........1.S2.##.#####..E','Opposite, then right, then same as seals light.',
 'Senna? Come in alone. Someone has been answering the phone while we’re both asleep.',
 'The cab recorder holds two voices. Mine in the left ear. My copy in the right.',
 'We unplugged both receivers. The third voice kept talking. When you held your breath it stopped.',
 'Where is the third voice coming from?',
 ['The cab','The operator','The listener'],2,
 'You take the headset off. The voice says thank you. Your lips form the words a second later.',
 'You tell it the line is dead. Hours later Bit finds a warm tooth in the earphone.',2]
]
const inkP25=['#73f5e8','#f699ff','#9cdeff','#ff967b','#ffda86','#ff829a']
const dirP25=[-7,1,7,-1],arrowP25=['↑','→','↓','←']
function openP25(){
 if(!['title','walk','field25'].includes(mode)||tour21)return
 const sim=mode==='title'||mode==='field25'&&lab25.home
 if(!sim&&!flags.senn)return flashP25()
 if(!sim)changeLead25(3)
 silence();keys={};path=[];focusTarget=null;mode='psy25'
 psy25={sim,f:sim?{}:flags,i:sim?0:chapter25()}
 hubP25()
}
function flashP25(){
 if(mode==='field25')walk()
 flash14('Find Senna in Sable City • 36,33')
}
function leaveP25(){
 let sim=psy25.sim
 silence();psy25=null;keys={}
 if(sim)title();else walk()
}
function hubP25(){
 let w=psy25
 w.page='hub';silence()
 ui('SENNA  /  '+(w.sim?'REHEARSAL • NO SAVES':'THE THIRD VOICE'),
 'Each witness invites you in. Recover two memories and guide both minds home. Your final suggestion changes local ambushes.',
 ...dreamsP25.map((d,i)=>[(w.f.heardP>>i&1?'✓ ':roman25[i]+' ')+d[0],w.sim||i<=chapter25()?()=>beginP25(i):null]),
 ['Mind arts',artsP25],['Wake',leaveP25],['Suggestion',w.sim||!w.f.heardP?null:suggestP25])
}
function artsP25(){
 psy25.page='arts'
 ui('TWO MINDS  /  ONE STEP','Move with arrows, WASD or taps next to Senna. A wall holds one mind while the other moves. Minds cannot share a tile.',
 ['Back',hubP25])
}
function beginP25(i){
 let w=psy25,d=dreamsP25[i]
 Object.assign(w,{i,page:'invite',b:d[2],d,history:[],pin:false,wave:-2,wrong:0})
 speak14(d[12])
 ui(d[1].toUpperCase()+'  /  INVITATION',d[4],['Accept',resetP25],['Replay line',()=>speak14(d[12])],['Decline',hubP25])
}
function resetP25(){
 let w=psy25
 silence()
 w.state=[w.b.indexOf('S'),w.b.indexOf('E'),0,2,0];w.pin=false;w.history=[];w.wave=-2
 boardP25()
}
function echoP25(i,k,m,l){
 return [(4-k)%4,(k+2)%4,(k+1)%4,l,(k+3)%4,(k+2-(m&1)-(m>>1))%4][i]
}
// Shared by play and the shortest-path hint search. No stored solution strings.
function nextP25(w,state,k,pin){
 let [s,e,m,r,l]=state
 if(pin&&!r)return
 function slide(p,j){
 let n=p+dirP25[j]
 return w.b[n]&&w.b[n]!=='#'&&Math.abs(n%7-p%7)<2?n:p
 }
 let x=slide(s,k),y=pin?e:slide(e,echoP25(w.i,k,m,l))
 if(x===y||x===s&&y===e)return
 return [x,y,m|Number(w.b[x]==='1')|(w.b[y]==='2'?2:0),r-Number(pin),w.i===3?k:0]
}
const homeP25=(w,[s,e,m])=>m===3&&w.b[s]==='A'&&w.b[e]==='B'
function routeP25(w){
 let q=[[w.state,-1,0]],seen=new Set([w.state.join()])
 for(let n=0;n<q.length;n++){
 let [st,first,len]=q[n]
 for(let a=0;a<8;a++){
 let v=nextP25(w,st,a%4,a>=4)
 if(!v||seen.has(v.join()))continue
 let f=first<0?a:first
 if(homeP25(w,v))return [f,len+1]
 seen.add(v.join());q.push([v,f,len+1])
 }
 }
}
function hintP25(){
 let w=psy25,h=routeP25(w)
 boardP25(h?(h[0]>=4?w.pin?'Echo held. Move ':'Hold the echo, then ':w.pin?'Release the echo, then ':'Move together ')+arrowP25[h[0]%4]+'  /  '+h[1]+' steps to the doors.':'This memory is trapped. Undo a step or reset to regain both holds.')
}
function boardP25(msg){
 let w=psy25
 w.page='walk'
 ui(roman25[w.i]+'  /  '+w.d[0],msg||'Senna → 1 then A. Echo → 2 then B. Hold freezes the echo for one step. '+w.d[3],
 ...arrowP25.map((v,j)=>[v,()=>moveP25(j)]),
 [w.pin?'Release':'Hold · H',w.state[3]?holdP25:null],['Undo · U',w.history.length?undoP25:null],['Hint',hintP25],['Reset',resetP25],['Withdraw',hubP25])
}
function holdP25(){
 let w=psy25
 if(!w.state[3])return
 w.pin=!w.pin;beep(170,.14,w.pin?55:460)
 boardP25(w.pin?'Echo suspended. Only Senna moves on the next valid step.':null)
}
function undoP25(){
 let w=psy25
 if(w.history.length){w.state=w.history.pop();w.pin=false;w.wave=-2;boardP25()}
}
function moveP25(k){
 let w=psy25,old=w.state,v=nextP25(w,old,k,w.pin)
 if(!v){beep(95,.12,53);return boardP25('Blocked. Both minds must remain separate. Try another direction or Undo.')}
 w.history.push(old);w.state=v;w.pin=false;w.wave=t
 beep(183+k*38,.14,97);beep(93,.22,68)
 let found=v[2]^old[2]
 if(found){
 w.page='recall';w.found=found;beep(750,.65,90)
 ui('INTRUSION  /  '+(found===3?'BOTH':found===1?'SENNA':'ECHO'),[1,2].filter(n=>found&n).map(n=>w.d[n+4]).join(' '),['Continue',boardP25],['Undo',undoP25])
 }else if(homeP25(w,v))questionP25()
 else boardP25()
}
function questionP25(){
 let w=psy25,d=w.d
 w.page='question'
 ui('THE WITNESS  /  '+d[0],d[7],...d[8].map((s,i)=>[s,()=>{
 if(i===d[9])return knotsP25[w.i]?knotP25(true):choiceP25()
 w.wrong++;w.wave=t;beep(120,.7,34)
 w.page='false'
 ui('FALSE MEMORY  /  '+w.wrong,'For a moment every mouth in the room is yours. They repeat “'+s+'” until it sounds right.',['Check evidence',questionP25])
 }]),['Undo',undoP25])
}
function choiceP25(){
 let w=psy25
 w.page='choice';speak14(0)
 ui('SUGGESTION  /  '+w.d[1],'Keep the truth for +12 starting action per ally, or plant comfort for one Veil charge. Applies in local random fights. Repeat a walk to change the effect.',
 ['Keep truth',()=>endP25(false)],['Plant comfort',()=>endP25(true)],['Withdraw',hubP25])
}
function endP25(hush){
 let w=psy25,b=1<<w.i,f=w.f
 if(w.page!=='choice')return
 w.page='end';silence()
 f.heardP|=b;f.hushP=hush?(f.hushP|b):(f.hushP&~b)
 let done=f.heardP===63
 if(!w.sim)checkpoint14(true)
 ui(hush?'COMFORT  /  VEIL +1':'TRUTH  /  ACTION +12',w.d[hush?11:10],...(done?[['Third voice',codaP25]]:[]),['Memories',hubP25],['Wake',leaveP25])
}
function codaP25(){
 let w=psy25
 w.page='coda';speak14(2)
 let n=w.f.hushP.toString(2).split('1').length-1
 ui('THE SEVENTH CHAIR  /  '+n+' OF 6 SOOTHED',n===6?'Bit counts seven sleepers. Senna sits up. Across the table, the empty chair keeps dreaming.':n===0?'Six people call the ship. Each asks for Senna. The seventh call comes from the chair he just stood up from.':'Bit plays back six breaths. In the gaps, a seventh voice is practising how to say “I”.',['Memories',hubP25],['Wake',leaveP25])
}
function keyP25(k){
 let w=psy25
 if(k==='escape'){if(w.page==='hub')leaveP25();else hubP25();return true}
 if(w.page!=='walk')return false
 let j=['arrowup','arrowright','arrowdown','arrowleft'].indexOf(k)
 if(j<0&&k.length===1)j='wdsa'.indexOf(k)
 if(j>=0)moveP25(j)
 else if(k==='h')holdP25()
 else if(k==='u')undoP25()
 else return false
 return true
}
function tapP25(e){
 let w=psy25
 if(w.page!=='walk')return
 let b=cv.getBoundingClientRect(),x=Math.floor(((e.clientX-b.left)*cv.width/b.width-margin16-8)/40),y=Math.floor(((e.clientY-b.top)*270/b.height-39)/40)
 if(x<0||x>=7||y<0||y>=5)return
 let p=x+y*7,j=dirP25.indexOf(p-w.state[0])
 if(j>=0)moveP25(j)
 else if(p===w.state[1])holdP25()
}
function viewP25(i,x,y,width,height,u){
 const a=dreamP25.width/3,b=dreamP25.height/2
 c.drawImage(dreamP25,(i%3)*a+5+3*Math.sin(u*.38),Math.floor(i/3)*b+13,a-10,b-28,x,y,width,height)
}
function drawP25(){
 let w=psy25,i=w.i,d=w.d,u=reduce?0:t,ink=inkP25[i],page=w.page
 if(page==='hub'){
 rect(0,0,480,270,'#08071b')
 txt('S E N N A   /   THE THIRD VOICE',240,19,13,'#ebd9ff')
 dreamsP25.forEach(([name],j)=>{
 let x=6+j%3*157,y=30+Math.floor(j/3)*113,ok=w.sim||j<=chapter25()
 viewP25(j,x,y,152,104,u+j)
 rect(x,y+72,152,32,'#05081cda')
 if(!ok)rect(x,y,152,104,'#030319b0')
 txt(roman25[j]+'  '+name,x+76,y+85,11,inkP25[j])
 txt(!ok?'LOCKED':w.f.heardP>>j&1?w.f.hushP>>j&1?'COMFORT':'TRUTH':'ENTER',x+76,y+99,9)
 })
 txt('◆   '+(w.sim?'PRACTICE   /   NO SAVES':w.f.orderP?'SUGGESTION   /   HOSTILE '+w.f.orderP:'LIVE   /   SIX MEMORIES')+'   ◆',240,265,9,gold)
 return
 }
 viewP25(i,0,0,480,270,u)
 if(!reduce){
 for(let j=0;j<23;j++)rect((j*71+Math.sin(u+j)*7)%480,270-(j*43+u*(9+j%5))%270,2,2,ink+'9c')
 }
 if(page==='suggest'){
 paneW25(54,158,372,88,ink);txt('FALSE ALARM',240,185,16,ink);txt(w.f.orderP?'TARGET '+w.f.orderP:'SELECT A HOSTILE SLOT',240,219,12,gold);return
 }
 if(page==='arts'){
 paneW25(19,17,442,236,ink)
 txt('MIND ARTS',240,44,16,ink)
 ;['Senna collects 1. The rose echo collects 2.','Light both, then stand together on A and B.','Only Senna follows the arrow you choose.','The four pairs predict how the echo responds.','H holds the echo for one move. Two per walk.','U rewinds both minds. Hint finds a way out.','Pad • A hold   X undo   Y hint   B withdraw.','Touch • use arrows or tap beside Senna.'].forEach((s,j)=>txt(s,240,71+j*23,12,j%2?aqua:'white'))
 return
 }
 if(page==='walk')return mazeP25(w,u,ink)
 if(page==='knot')return renderKnotP25(w,u)
 if(page==='question'){
 rect(0,0,480,270,'#08071870')
 txt('WHICH MEMORY SURVIVES?',240,29,15,gold)
 for(let j=0;j<2;j++){
 let y=45+j*101
 paneW25(22,y,436,91,j?pink:aqua)
 txt(j?'02  ECHO':'01  SENNA',38,y+21,11,j?pink:aqua,'left')
 words25(d[5+j],38,y+42,53,'white',12)
 }
 return
 }
 let speaking=page==='invite'||page==='choice'||page==='coda'
 if(speaking){
 let pose=playing&&!reduce?Math.floor(u*10)%3:0
 c.save();c.globalAlpha=.5;c.translate(480,0);c.scale(-1,1);bustC(3,91,40+Math.sin(u)*3,191,pose);c.restore()
 bustC(3,94,39-Math.sin(u)*3,192,pose)
 paneW25(14,203,452,58,ink)
 words25('SENNA  /  '+speech14[page==='invite'?d[12]:page==='choice'?0:2][2],29,225,59,'white',12)
 return
 }
 if(page==='false'||page==='recall'){
 let dist=reduce?0:Math.max(0,1-(t-w.wave)*1.5)
 c.save();c.translate(240,125);c.rotate(Math.PI)
 c.globalAlpha=.7; bustC(3,0,-160,340,0);c.restore()
 for(let j=0;j<11;j++)rect(0,(j*29+u*7)%270,480,1+5*dist,'#a7094150')
 paneW25(14,166,452,94,pink)
 let msg=page==='false'?'THAT IS WHAT YOU SAID LAST TIME.': [1,2].filter(n=>w.found&n).map(n=>d[4+n]).join(' ')
 words25(msg,25,188,64,'white',11)
 }else{
 paneW25(12,177,456,82,ink)
 words25(d[w.f.hushP>>i&1?11:10],24,201,58,'white',12)
 }
}
function mazeP25(w,u,ink){
 let [s,e,m,r,l]=w.state
 rect(0,0,480,270,'#07031b62')
 paneW25(5,6,470,27,ink)
 txt(w.d[0].toUpperCase(),16,24,12,ink,'left')
 txt('HOLDS '+r+' / 2    STEPS '+w.history.length,463,24,11,gold,'right')
 let tween=reduce?1:Math.min(1,(t-w.wave)*6)
 for(let p=0;p<35;p++){
 let a=w.b[p],x=28+p%7*40,y=59+Math.floor(p/7)*40
 if(a==='#')continue
 let tint='1A'.includes(a)?aqua:'2B'.includes(a)?pink:ink
 rect(x-19,y-19,38,38,'#080f29e6')
 rect(x-19,y+17,38,2,tint+'99')
 if('12AB'.includes(a)){
 ring(x,y,15,tint,1)
 txt(a==='1'&&m&1||a==='2'&&m&2?'✓':a,x,y+5,16,tint)
 }
 }
 for(let j of [1,0]){
 let p=j?e:s,old=w.history[w.history.length-1]?.[j]??p
 let x=28+40*(old%7+(p%7-old%7)*tween),y=59+40*(Math.floor(old/7)+(Math.floor(p/7)-Math.floor(old/7))*tween)
 ring(x,y,17,j?pink:aqua,2)
 c.save()
 if(j){c.globalAlpha=.8;c.translate(x,y);c.scale(-1,-1);body16({i:3,x:0},0,16,38);c.restore();rect(x-15,y-16,30,32,'#f835703f')}
 else{body16({i:3,x:0},x,y+16,38);c.restore()}
 if('12AB'.includes(w.b[p]))txt(w.b[p],x+13,y+14,10,gold)
 }
 paneW25(296,39,179,199,ink)
 txt('SENNA   1 → A   '+(m&1?'✓':'·'),385,59,12,aqua)
 txt('ECHO    2 → B   '+(m&2?'✓':'·'),385,78,12,pink)
 words25(w.d[3],307,103,23,'white',11)
 txt('YOU ↓ THEIR MOVE',385,155,10,gold)
 for(let k=0;k<4;k++){
 let x=320+k*43
 txt(arrowP25[k],x,177,17,aqua)
 txt(w.pin?'■':arrowP25[echoP25(w.i,k,m,l)],x,201,17,pink)
 }
 txt(w.pin?'ECHO HELD':'TOP → BOTTOM',385,226,10,gold)
 rect(0,243,480,27,'#05061ae0')
 txt(w.pin?'Move Senna alone.':m===3?'Doors awake. Occupy A and B together.':'A wall stops one mind. The other can still move.',240,261,11,ink)
}
// Intrusive memories must be rearranged before the witness can accept a suggestion.
const knotsP25={
 1:['Backward tape','Rewind the broadcast. The mouth sings the last three sounds backwards. Make it sing RAIN, STEP, BELL.','Put BELL at the front of the tape, RAIN at the back. Swap neighbours.',['RAIN','BELL','STEP'],['Swap 1–2','Swap 2–3']],
 3:['Host and seed','Ferry all three into the new body. Without you, teeth eat fruit and fruit devours seed. Take one passenger or cross alone.','Carry the fruit first. Bring it back when the other bank becomes unsafe.',[0,0,0,0],['Teeth','Fruit','Seed','Alone']],
 5:['Crossed lines','Each voice must reach its own ear. The cab swaps the first two signals AFTER your switchboard. No repeated voice.', 'Feed the cab ECHO, SENNA, YOU. Dial each socket to cycle through the voices.',[2,2,1],['Dial left','Dial right','Dial room']]
}
function knotP25(clear=false,msg){
 let w=psy25,[name,rule,hint,seed,buttons]=knotsP25[w.i]
 if(clear){w.nodes=seed.slice();w.tip=false}
 w.page='knot'
 ui('INTRUSION  /  '+name,msg||(w.tip?hint:rule),...buttons.map((b,j)=>[b,()=>alterP25(j)]),
 ['Reset',()=>knotP25(true)], [w.tip?'Rules':'Hint',()=>{w.tip=!w.tip;knotP25()}],['Undo step',undoP25])
}
function alterP25(j){
 let w=psy25,a=w.nodes.slice(),solved=false
 beep(330-j*46,.25,88)
 if(w.i===1){
 ;[a[j],a[j+1]]=[a[j+1],a[j]]
 solved=a.join()==='BELL,STEP,RAIN'
 }else if(w.i===3){
 if(a[j]!==a[3])return knotP25(false,'That passenger is across the water. You can cross alone.')
 if(j!==3)a[j]^=1
 a[3]^=1
 if(a[1]!==a[3]&&(a[0]===a[1]||a[2]===a[1]))return knotP25(false,a[0]===a[1]?'Teeth close around the fruit. Time recoils.':'The fruit swallows its own seed. Time recoils.')
 solved=a.every(Boolean)
 }else{
 a[j]=(a[j]+1)%3
 solved=a.join()==='1,0,2'
 }
 w.nodes=a
 if(solved)return choiceP25()
 knotP25()
}
function renderKnotP25(w,u){
 let [name,rule,hint]=knotsP25[w.i],a=w.nodes
 paneW25(14,15,452,92,inkP25[w.i])
 txt(name.toUpperCase(),240,37,14,gold)
 words25(w.tip?hint:rule,28,59,58,'white',12)
 if(w.i===3){
 for(let j=0;j<2;j++){
 paneW25(23+j*273,118,160,141,j?pink:aqua)
 txt(j?'NEW BODY':'OLD BODY',103+j*273,139,12,j?pink:aqua)
 }
 ;['TEETH','FRUIT','SEED','SENNA'].forEach((n,j)=>txt(n,103+a[j]*273,164+j*26,12,j===3?gold:'white'))
 for(let j=0;j<10;j++)rect(187,140+j*12+Math.sin(j+u)*3,104,1,'#ec89a780')
 return
 }
 let tape=w.i===1,voices=['SENNA','ECHO','YOU']
 paneW25(14,121,452,135,pink)
 txt(tape?'TAPE   /   LEFT TO RIGHT':'INPUT   /   LEFT • RIGHT • ROOM',240,142,11,aqua)
 for(let j=0;j<3;j++){
 let x=96+j*144,k=(tape?[2,1,0]:[1,0,2])[j]
 txt(tape?a[j]:voices[a[j]],x,165,14,'white')
 beam(x,175,96+k*144,212,2,[aqua,pink,gold][j])
 txt(tape?a[k]:voices[a[k]],x,233,14,gold)
 }
}
function suggestP25(){
 let w=psy25
 w.page='suggest'
 ui('SUGGESTION   /   FALSE ALARM','Plant a false all-clear in the next roaming patrol. One hostile skips its opening action. Empty slots default to the first hostile. Bosses are immune.',
 ...[1,2,3,0].map(j=>[j?'Hostile '+j:'Clear',()=>{
 if(j)flags.orderP=j;else delete flags.orderP
 checkpoint14(true);hubP25()
 }]),['Back',hubP25])
}
