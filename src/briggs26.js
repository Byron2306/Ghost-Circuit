// Bay 13 • a seventh crew post outside the four front-line slots.
const bayArt26=new Image(),rigArt26=new Image()
bayArt26.src='{{assets/bay26.webp}}'
rigArt26.src='{{assets/rig26.webp}}'
let bay26=null,post26=null
const amber26='#ffc05c'
const story26=[
 ['VEX','The plant’s still running. You said they closed it.'],
 ['BRIGGS','They closed payroll. Look up. Every one of those hands is still clocking in.'],
 ['KIT','Dee and Bo went in for the ledger. Security dropped a press on them. My leg’s under the third one.'],
 ['BIT','Oh good. My first three repeat customers. A tremendous day for patient retention.'],
 ['BRIGGS','Kit. I know you. You used to turn the brass bushes for these arms.'],
 ['KIT','I made the left one. You used it to take my brother’s knee.'],
 ['BRIGGS','I remember. He put his trousers over the back of a chair. Asked if I could leave him the screws.'],
 ['KIT','You can start with getting that thing off Bo.']
]
const warrant26=[
 ['CROWN','Recovery agent Briggs. Your employment ended at 06:00. Your limbs remained on shift. Please stand clear of them.'],
 ['BIT','Darius, your elbows have just accepted a meeting on your behalf.'],
 ['BRIGGS','Old rack and pinion. See that little brass pin? Pull it.'],
 ['VEX','What does that do?'],
 ['BRIGGS','Cancels the meeting.']
]
const confession26=[
 ['KIT','Here’s your ledger. Every order carries a supervisor’s stamp. Except twelve.'],
 ['BRIGGS','Those were mine. Voluntary overtime. I wanted the better hands.'],
 ['VEX','And you want us to tell them you’ve changed?'],
 ['BRIGGS','I want a seat on that cab. I know where the parts went. I can put some of them back.'],
 ['KIT','I’m keeping the book. You put your name on what you did. I’ll decide who gets to read it.']
]
const quarters26=[
 ['BIT','I’ve allocated you a bunk. It used to be a tool cupboard.'],
 ['BRIGGS','It still is.'],
 ['BIT','Yes. I’ve moved the tools to your bunk.'],
 ['BRIGGS','Leave the little vice. Kit sent me a bag of screws. I’m sorting them by thread.']
]
function enter26(){
 if(tour21||!['title','walk','field25','med25','crew','deck22'].includes(mode))return
 let home=mode,sim=home==='title'||home==='field25'&&lab25.home||home==='med25'&&medG25.sim||home==='deck22'&&preview22
 let f=home==='med25'?medG25.f:sim?{}:flags
 silence();keys={};path=[];focusTarget=null;mode='bay26'
 bay26={sim,f,home,sel,step:0,phase:f.briggs?3:f.bayStage||0}
 hub26()
}
function leave26(){
 let {home,sel}=bay26
 bay26=null;keys={}
 if(home==='title')title()
 else if(home==='field25')backField26()
 else if(home==='med25'){mode='med25';deskG25()}
 else if(home==='deck22')deck22()
 else if(home==='crew')openMenu('Crew',sel)
 else walk()
}
function backField26(){mode='field25';back25()}
function hub26(){
 let w=bay26,{f,phase,sim}=w;w.page='hub'
 let ready=sim||f.savedG===63
 ui('BAY 13   /   '+(sim?'REHEARSAL':phase===3?'CREW • SUPPORT':'CROWN RECOVERY'),
 phase===3?'Use Formation to fight up front, or call Briggs from reserve. One ally action between reserve calls.':ready?'Get the workers out. Find the original orders. Bring the man who signed them.':'Finish Bit’s six rescue calls to reach the plant. '+starsA25(f.savedG)+' / 6 complete.',
 ...(phase===3?[['Bunk',()=>scene26(quarters26,hub26)],['Rig manual',manual26],['Drill',()=>duel26(true)]]:
 [[['Enter plant','Face Crown','Testify'][phase],ready?()=>[()=>scene26(story26,rescue26),()=>scene26(warrant26,()=>duel26(false)),testify26][phase]():null],
 [ready?'Dossier':'Clinic',ready?()=>scene26([['BRIGGS',testimony25[1]],['BRIGGS',testimony25[2]]],hub26):()=>{if(w.home==='med25')return leave26();let sim=w.sim;aboard22=false;bay26=null;mode='med25';medG25={sim,f,i:0};deskG25()}]]),['Back',leave26])
}
function manual26(){
 bay26.page='manual'
 ui('BRIGGS   /   MK II INDUSTRIAL YOKE','Each intervention replaces the current ally’s move and preserves their energy. Safe load resets each fight.',
 ['Back',hub26])
}
function scene26(lines,end,n=0){
 let w=bay26;w.page='scene';w.line=lines[n];silence();if(w.line[0]==="BRIGGS")playRole18("BRIGGS",w.line[1])
 ui('BAY 13   /   '+w.line[0],w.line[1],
 [n+1===lines.length?'Continue':'Next',()=>n+1===lines.length?end():scene26(lines,end,n+1)],['Back',hub26])
}
function save26(stage){
 let w=bay26;w.phase=stage;w.f.bayStage=stage
 if(!w.sim)checkpoint14(true)
}
function testify26(){
 scene26(confession26,()=>{
 bay26.page='oath'
 ui('THE LEDGER   /   SIGN HERE','Kit keeps the original. Choose where Briggs gives testimony. His first repair work follows that choice.',
 ['Union hall',()=>sign26(1)],['Open channel',()=>sign26(2)],['Back',hub26])
 })
}
function sign26(k){
 let w=bay26
 w.f.briggs=true;w.f.writ26=k;save26(3)
 w.page='joined'
 ui('DARIUS BRIGGS   /   CREW SIGNED ON'+(w.sim?' • REHEARSAL':''),
 k===1?'The union opens a parts bank. Brace gives 6 extra shield per survivor.':'Crown’s debtor list airs on every shift radio. Ram strips guard and hits 12 harder.',
 ['Rig manual',manual26],['Bunk',()=>scene26(quarters26,hub26)],['Return',hub26])
}
// Every move or lift advances the gantry. Workers are lifted from adjacent squares.
const floor26=['..#...K','B...#..','.#..#..','...D..S']
const traps26=[7,24,6],tons26=[80,45,22]
const arrows26=['Up','Right','Down','Left']
function rescue26(){
 let w=bay26
 w.hist=[{p:27,mask:0,load:100,n:0}];floorUI26()
}
const near26=(p,q)=>Math.abs(p%7-q%7)+Math.abs(Math.floor(p/7)-Math.floor(q/7))===1
function choices26(s){
 let opts=[],grid=floor26.join('')
 for(let [j,d] of [-7,1,7,-1].entries()){
 let p=s.p+d,k=traps26.indexOf(p)
 if(near26(s.p,p)&&grid[p]&&grid[p]!=='#'&&(k<0||s.mask>>k&1))opts.push([j,{...s,p,n:s.n+1}])
 }
 for(let [j,p] of traps26.entries())if(near26(s.p,p)&&!(s.mask>>j&1)&&s.load>=tons26[j])
 opts.push([4+j,{...s,mask:s.mask|1<<j,load:s.load/2,n:s.n+1}])
 return opts
}
function guide26(s){
 let queue=[[s,null]],seen=new Set()
 for(let [node,start] of queue){
 if(node.mask===7)return [start,node.n]
 let key=node.p+':'+node.mask
 if(seen.has(key))continue
 seen.add(key)
 for(let [k,next] of choices26(node))queue.push([next,start??k])
 }
 return null
}
const deadline26=21
function floorUI26(note=''){
 let w=bay26,s=w.hist.at(-1),labels=[...arrows26,'Lift Bo','Lift Dee','Lift Kit']
 w.page='floor';w.note=note
 let opts=choices26(s)
 ui('PRESS HALL   /   '+(deadline26-s.n)+' TURNS   •   '+s.load+' T',
 'Stand beside a worker to lift. Each lift halves safe load. Each step or lift costs one turn. Free all three before lockdown.',
 ...labels.map((label,j)=>[label,opts.some(([k])=>k===j)?()=>move26(j):null]),
 ['Undo',w.hist.length>1?undo26:null],['Hint',()=>{
 let g=guide26(s)
 floorUI26(g&&g[1]<=deadline26?'Next • '+labels[g[0]]:'Undo. No safe route remains.')
 }],['Back',hub26])
}
function undo26(){if(bay26.hist.length>1)bay26.hist.pop();floorUI26()}
function move26(j){
 let w=bay26,s=w.hist.at(-1),next=choices26(s).find(([k])=>k===j)?.[1]
 if(!next)return
 w.hist.push(next);w.hit=t
 beep(j<4?130:340,.15,60)
 if(next.mask===7){
 save26(1);w.page='clear'
 ui('LINE CLEAR   /   THREE SURVIVORS','Kit slides the ledger out from under the press. A familiar voice comes over the factory speakers.',
 ['Continue',()=>scene26(warrant26,()=>duel26(false))],['Back',hub26])
 }else if(next.n>=deadline26){
 w.page='lock'
 ui('LOCKDOWN','The press is descending. Rewind or try a new route.',['Undo',undo26],['Restart',rescue26],['Back',hub26])
 }else floorUI26(j>=4?'Secured. Remaining load '+next.load+' T.':'')
}
const cycle26=['Clamp','Writ','Vent','Sweep','Clamp','Vent']
function duel26(drill){
 let w=bay26
 Object.assign(w,{page:'duel',drill,load:100,hp:100,armour:180,turn:0,pose:0,note:'Watch the telegraph.'})
 pressUI26()
}
function pressUI26(){
 let w=bay26,m=cycle26[w.turn%6]
 ui('CROWN   /   RECOVERY PRESS   •   '+m.toUpperCase(),
 {Clamp:'Clamp • 45 damage. Brace counters for 20, spending half the load.',Writ:'Writ • drains all load. Pull pin to cancel and deal 25.',Vent:'Vent • exposed. Ram for your current tonnage. No incoming damage.',Sweep:'Sweep • 15 damage. A chance to rebuild to 100 T.'}[m],
 ['Ram',w.load>=25?()=>press26(0):null],['Brace',w.load>=25?()=>press26(1):null],['Pull pin',()=>press26(2)],['Rebuild',()=>press26(3)],['Back',hub26])
}
function press26(k){
 let w=bay26,m=cycle26[w.turn++%6],hit=0,harm=0
 if(k===0)hit=m==='Vent'?w.load:Math.floor(w.load/4)
 if(k===3)w.load=100
 if(k<2)w.load/=2
 if(m==='Clamp'){if(k===1)hit=20;else harm=45}
 if(m==='Sweep'&&k!==1)harm=15
 if(m==='Writ'){if(k===2)hit=25;else w.load=0}
 w.armour=Math.max(0,w.armour-hit);w.hp=Math.max(0,w.hp-harm)
 w.pose=[2,3,1,4][k];w.hit=t;w.note='Press −'+hit+'   /   Rig −'+harm
 beep(hit?280:120,.24,48)
 if(!w.armour||!w.hp){
 let won=!w.armour&&w.hp
 if(won&&!w.drill)save26(2)
 w.page='result'
 ui(won?'THE PRESS FALLS':'YOKE FRACTURE',won?'The production line goes quiet. An old punch clock spits out twelve cards.':'BIT  /  On the bright side, you now qualify for compact parking.',
 [won?'Continue':'Retry',won?w.drill?hub26:testify26:()=>duel26(w.drill)],['Back',hub26])
 }else pressUI26()
}
function key26(k){
 let w=bay26
 if(k==='escape'){if(w.page==='hub')leave26();else hub26();return true}
 if(w.page!=='floor')return false
 if(k==='0'){hub26();return true}
 if(k==='u'){undo26();return true}
 let j=['arrowup','arrowright','arrowdown','arrowleft'].indexOf(k)
 if(j<0&&k.length===1)j='wdsa'.indexOf(k)
 if(j<0)return false
 move26(j);return true
}
function tap26(e){
 if(bay26.page!=='floor')return
 let b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*cv.width/b.width-margin16,y=(e.clientY-b.top)*270/b.height
 if(x<9||x>=338||y<40||y>=228)return
 let p=Math.floor((y-40)/47)*7+Math.floor((x-9)/47)
 for(let [k,s] of choices26(bay26.hist.at(-1)))if((k>=4?traps26[k-4]:s.p)===p)return move26(k)
}
function rig26(x,y,size,k=0){
 c.save();c.translate(x,y);if(k===1||k===2)c.scale(-1,1)
 c.drawImage(rigArt26,k%3*256,Math.floor(k/3)*256,256,256,-size/2,-size*[.93,.93,.93,.95,.98,.98][k],size,size);c.restore()
}
function plant26(){
 c.drawImage(bayArt26,0,0,480,320)
 rect(0,0,480,270,'#03092249')
 if(!reduce)for(let j=0;j<45;j++)rect((j*83+12*Math.sin(j+t))%480,270-(j*37+t*(10+j%18))%270,2,1,amber26)
}
function draw26(){
 let w=bay26,p=w.page,s=w.hist?.at(-1),u=reduce?0:t
 plant26()
 if(p==='hub'||p==='manual'||p==='scene'||p==='joined'||p==='oath'){
 c.drawImage(briggs25,0,0,480,320)
 let grad=c.createLinearGradient(48,0,280,0)
 grad.addColorStop(0,'#030b19');grad.addColorStop(.7,'#030b19ed');grad.addColorStop(1,'#030b1900')
 c.fillStyle=grad;c.fillRect(0,0,280,270)
 let who=p==='scene'?w.line[0]:'DARIUS BRIGGS'
 txt('CROWN   /   BAY 13',14,24,11,amber26,'left')
 txt(who,14,52,18,'white','left')
 rect(14,61,184,2,amber26)
 if(p==='scene'){
 words25(w.line[1],14,86,26,'white',12)
 if(who==='BRIGGS')bustC(6,65,168,90,playing&&!reduce?Math.floor(t*9)%3:0)
 if(who==='KIT')faceG25(5,15,171,88)
 if(who==='BIT'||who==='VEX')bustC(who==='BIT'?1:0,72,165,108,reduce?0:Math.floor(u*6)%3)
 }else if(p==='manual'){
 words25('RAM • damage scales with safe load. BRACE • shields every standing ally. Both halve capacity. Below 25 T the rig locks. REBUILD restores 100 T.',14,84,28,'white',11)
 txt(w.f.writ26===1?'UNION  /  +6 SHIELD':'BROADCAST  /  +12 RAM',14,242,12,aqua,'left')
 }else{
 txt(['RECOVERY AGENT','THREE LIVES CLEAR','LEDGER RECOVERED','CREW   /   HEAVY SUPPORT'][w.phase],14,86,11,aqua,'left')
 words25(p==='oath'?'Twelve signatures. Mine goes underneath. No badge number this time.':w.phase===3?'“Never had a job where the first thing they gave me was a key to the front door.”':'“It takes nine minutes to put a thumb back. I used to get a bonus for taking it off in three.”',14,112,26,'white',12)
 txt(w.sim?'REHEARSAL   /   UNSAVED':'MK II   •   100 T',14,253,11,amber26,'left')
 }
 return
 }
 if(p==='floor'||p==='lock'||p==='clear'){
 paneW25(5,6,339,258,amber26)
 txt('PRESS HALL  /  '+(deadline26-s.n)+' LEFT',17,27,13,amber26,'left')
 txt(s.load+' T',330,27,13,aqua,'right')
 floor26.join('').split('').forEach((v,k)=>{
 let x=10+k%7*47,y=41+Math.floor(k/7)*47,j=traps26.indexOf(k)
 rect(x,y,44,44,v==='#'?'#624337':'#173144')
 if(v==='#'){for(let n=0;n<4;n++)beam(x+3,y+10+n*9,x+12,y+1+n*9,4,amber26)}
 else if(s.p===k)rig26(x+22,y+43,43)
 else if(j>=0&&!(s.mask>>j&1)){
 rect(x,y,44,44,'#662339');txt(['BO','DEE','KIT'][j],x+22,y+18,11)
 txt(tons26[j]+'T',x+22,y+34,12,amber26)
 }else if(j>=0)txt('✓',x+22,y+30,20,aqua)
 })
 txt(w.note||'Heavy lifts first. Avoid the walls.',174,248,11,aqua)
 rig26(411,230,131,s.mask?5:0);return
 }
 let pose=reduce||t-w.hit<.65?w.pose:0
 paneW25(9,8,462,46,amber26)
 txt('PRESS  '+w.armour,22,27,13,pink,'left');txt('BRIGGS  '+w.hp,456,27,13,aqua,'right')
 rect(22,37,w.armour,6,pink);rect(456-w.hp*1.8,37,w.hp*1.8,6,aqua)
 let y=69+(!reduce&&w.turn&&t-w.hit<.4?Math.sin((t-w.hit)*7)*35:0)
 for(let x of [54,123])rect(x,52,18,y+35,'#728596')
 rect(38,y+21,119,55,'#281f2c');rect(38,y+66,119,10,amber26)
 for(let j=0;j<7;j++)beam(42+j*16,y+75,50+j*16,y+66,6,dark)
 txt('CROWN',98,y+52,18,pink)
 rig26(pose===2?209:355,233,146,pose)
 if(p==='duel')txt(cycle26[w.turn%6].toUpperCase(),98,206,16,pink)
 paneW25(9,233,462,31,amber26)
 txt(w.note,18,254,12,'white','left');txt(w.load+' T',454,254,13,amber26,'right')
}
// Support occupies the caller's action, never a roster index or a signature slot.
function begin26(){
 post26=flags.briggs&&!team.some(u=>u.i===6)&&real22()&&!tour21&&!lab24&&!practiceH?{load:100,wait:false}:null
}
function options26(){
 return post26?[['Briggs '+post26.load+'t',post26.wait?null:order26]]:[]
}
function order26(){
 if(!active||!post26||post26.wait||anim)return
 let load=post26.load,ready=load>=25
 let ram=load+gain14()*2+(flags.writ26===2?12:0),brace=10+load*.16+(flags.writ26===1?6:0)
 ui('BRIGGS   /   '+load+' T   •   '+enemy.n,'Spend '+active.n+'’s turn. Ram or Brace halves capacity. Another crew action must pass before the next call.',
 ['Ram '+ram,ready?()=>support26(0,ram):null],['Brace '+brace,ready?()=>support26(1,brace):null],
 ['Rebuild',load<100?()=>support26(2,0):null],['Back',()=>commands(active)])
}
function support26(k,value){
 let caller=active,q=k===0?enemy:caller
 if(!caller||anim||!post26||post26.wait)return
 post26.load=k===2?100:post26.load/2;post26.wait=true
 let d=0
 if(!k){
 if(q.guard){if(flags.writ26!==2)value=Math.ceil(value/2);q.guard=false}
 d=shield9(q,value);q.hp=Math.max(0,q.hp-d)
 }else if(k===1)for(let u of team)if(u.hp)ward24(u,value)
 caller.g=0;active=null
 let name=['PISTON RAM','SHORING','REBUILD'][k]
 anim={p:{n:'BRIGGS',i:5,x:366,y:202},q,d,name,rig:k,time:t,len:reduce?.52:1.12,logged20:true}
 record20(anim)
 ui('BRIGGS   /   '+name,[q.n+' takes '+d+' damage.','Standing crew gain up to '+value+' shield.','Fresh bush fitted. Safe load restored.'][k])
}
function supportFX26(a){
 let r=clamp((t-a.time)/a.len,0,1),u=reduce?.5:r,k=a.rig
 let x=k?228:362-(362-a.q.x-53)*Math.sin(Math.min(1,u*1.16)*Math.PI)**2,y=k?235:a.q.y
 rig26(x,y,100,k===2?4:k===1?3:u<.27?1:u<.7?2:0)
 if(k===1)for(let p of team)if(p.hp)ring(p.x,p.y-36,32+u*8,amber26,2,1.2)
 if(!k&&u>.35)ring(a.q.x,a.q.y-36,(u-.34)*98,amber26,3)
 if(!reduce)for(let j=0;j<16;j++)rect(x-26+Math.sin(j*4)*u*58,y-38+Math.cos(j*3)*u*42,3,2,amber26)
 if(r>.4)txt(k===2?'100 T':k?'BRACED':'−'+a.d,x,y-101,14,amber26)
}
