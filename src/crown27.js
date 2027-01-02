// R27 • Crown Meridian. Campaign saves hold district consequences, never rehearsal state.
const art27=new Image()
stage30(art27,'{{assets/crown27.webp}}')
const red27='#ff6862',mint27='#68ffce',navy27='#07101d'
const sites27=[
 ['Bell Gardens',0,'The Seed Register','Silt','Crown owns every seed that takes root here. My son sprouted on a public bench. They sent me a harvest date.','Release the nursery','Hide the roots','My son has a name now. I picked one the wind can carry.','The gardeners left a gap in the hedge. Every night another family crawls through.','Silt’s map • fewer cameras'],
 ['Halo Foundry',2,'Shift Zero','Inez','My lungs count as company equipment. At midnight my shift ends. So does the air. Get the foreman’s clock.','Strike the clock','Forge a night shift','The whole line stopped for eleven minutes. We spent ten of them laughing.','I’m officially working forever. The union gets my overtime.','Union kit • extra protection'],
 ['High Court',1,'The Empty Jury','Echo Nine','I am twelve witnesses projected through one lamp. The court plans to replace us with a single yes.','Air the testimony','Seal the names','We disagreed on air. It was magnificent.','Twelve voices walked out through twelve different radios.','Writ • cheaper cover']
]
const teams27=[
 ['Ghost key','Rewrite the pass. Cameras go dark.','ACCESS OVERRIDE','I gave the building a promotion. It works for us now.'],
 ['Code blue','Medical cover absorbs two scans.','EMERGENCY TRANSFER','Please clear the corridor. This patient is critically underinsured.'],
 ['Sanctuary','Turn the drone into a moving sanctuary.','SANCTUARY GRANTED','It remembers being a door. It wants to be held open.'],
 ['Suggestion','Send patrols away. Freeze their sweep.','FALSE MEMORY','They remember us leaving. Let’s make that true.'],
 ['Scent trail','Cross living ducts through walls.','VENTS OPEN','Follow the warm air. Something is breathing for them.'],
 ['Breach','Punch through walls. Gain one wanted level.','STRUCTURE UNSOUND','The door is now a much larger door.'],
 ['Old badge','Flash the badge to fool patrols and checkpoints.','INSPECTOR ON DUTY','They revoked my pension. Forgot to revoke my parking.']
]
const maps27=[
 ['#############','#...#.......#','#.#...##.##.#','#...#....#..#','###...#.....#','#...#...###.#','#.#...#.....#','#...#...#...#','#############'],
 ['#############','#....#...#..#','#.##...#....#','#...#..#.##.#','##.....#....#','#..##....##.#','#.....##....#','#..#.....#..#','#############'],
 ['#############','#..#....#...#','#....##...#.#','##.#........#','#....##...#.#','#.##....#...#','#....##.....#','#..#....#...#','#############']
]
const proof27=[
 'POLLEN LICENCE • The nursery bills a parent for every breath a seed takes. The first invoice predates germination by nine months.',
 'SERVICE BULLETIN • Crown tested the elbow bushes to a million strokes. A second drawing adds a groove that makes them split at forty thousand. D. Briggs signed the delivery slip.',
 'COURT RECORD • All twelve votes came from the same address. The judge filed a dissent. Her name now appears in the inventory under furniture.'
]
const news27=['YOUR BREATH. OUR INVESTMENT.','LOYALTY EARNS A SECOND TOMORROW.','REPORT UNLICENSED MEMORIES.','CROWN OWNS THE MORNING.','A GOOD CITIZEN IS A PAID RECEIPT.','SMILE. YOUR FACE IS ON FILE.','DEBT OUTLIVES THE DEBTOR.','YOUR CHILDREN ARE OUR FUTURE ASSETS.','OWN NOTHING. OWE EVERYTHING.']
const levels27=['Clear','Tagged','Tracked','Pursuit','Lockdown','Manhunt']
let op27=null,street27=null
const heat27=f=>f.heat27||0,done27=(f,i)=>f['case27_'+i]||0
const heatText27=f=>'W'+heat27(f)+' '+levels27[heat27(f)]
function alert27(f,n){
 f.heat27=clamp(heat27(f)+n,0,5)
 if(n>0)beep(160,.24,680)
}
function valid27(k,v){
 if(k==='heat27')return Number.isInteger(v)&&v>=0&&v<=5
 if(/^case27_/.test(k))return /^case27_[012]$/.test(k)&&[1,2].includes(v)
 if(/^route27_/.test(k))return /^route27_[012]$/.test(k)&&Number.isInteger(v)&&v>=1&&v<=7
 if(['pass27','coat27','proof27'].includes(k))return Number.isInteger(v)&&v>=0&&v<=(k==='proof27'?7:1)
 return true
}
function local27(){
 if(tour21||!metro())return null
 const i=sites27.findIndex(a=>a[1]===district())
 if(i<0&&district()!==6)return null
 return {kind:'gate27',i,pos:[36,36],name:i<0?'Safehouse':sites27[i][3]}
}
function streetArt27(ox,oy){
 if(!metro()||tour21)return
 const z=district(),h=heat27(flags),safe=safe11(z)||liberated44(z)||sites27.some((a,i)=>a[1]===z&&done27(flags,i))
 const now=here().map(Math.round),last=street27
 if(!last||last.z!==zone||last.f!==flags)street27={z:zone,f:flags,pos:now,steps:0,cool:0}
 const s=street27,moved=now.join()!==s.pos.join()
 if(moved){s.steps++;s.pos=now;s.cool=Math.max(0,s.cool-1)}
 const gate=local27()
 if(gate){
  const a=ox+36*T,b=oy+36*T,col=gate.i<0||done27(flags,gate.i)?mint27:gold
  rect(a-22,b-39,44,46,navy27);rect(a-21,b-38,42,3,col)
  image27(gate.i<0?4:gate.i+3,a-19,b-34,38)
  rect(a-38,b-53,76,14,navy27);txt(gate.name,a,b-43,10,col)
 }
 let lit=false
 for(const [x,y] of [[30,30],[42,30],[36,22],[36,39],[19,20],[54,40]]){
  let a=ox+x*T,b=oy+y*T
  if(liberated44(z))continue
  if(a< -160-margin16||a>640+margin16||b< -150||b>420)continue
  const dir=x===36?(y===22?1:3):x<36?0:2,dx=[1,0,-1,0][dir],dy=[0,1,0,-1][dir]
  const range=safe?0:2+(h>=2?1:0)+(h>=4?1:0)
  for(let j=1;j<=range;j++){
   const px=x+j*dx,py=y+j*dy
   if(road11(px,py,z)===9)break
   const hit=px===now[0]&&py===now[1]
   rect(ox+px*T-11,oy+py*T-11,22,22,hit?'#ff442266':'#ff58302c')
   if(hit)lit=true
  }
  rect(a-2,b-37,4,39,'#10162b');rect(a-9,b-40,18,10,'#283b52')
  rect(a-6,b-38,12,2,safe?mint27:red27);rect(a-8,b-27,16,10,navy27);txt('♛',a,b-19,10,gold)
  let step=reduce?0:Math.floor(clock21*1.3)%8
  drone27(a+dx*(step<4?step:7-step)*14,b-48+dy*(step<4?step:7-step)*14,safe?mint27:red27)
 }
 if(!safe&&h>=2){
  const x=32+Math.abs(s.steps%16-8),y=30,u=ox+x*T,v=oy+y*T
  walker21({id:3,step:s.steps,flip:s.steps%16<8?-1:1},u,v+8)
  rect(u-11,v-33,22,3,red27)
  if(Math.hypot(x-now[0],y-now[1])<=1)lit=true
 }
 if(moved&&lit&&!s.cool&&!ward){
  s.cool=12
  if(flags.coat27){flags.coat27=0;flash14('COVER BURNED')}
  else{alert27(flags,1);flash14('SCAN • '+heatText27(flags))}
  checkpoint14(true)
 }
 const x=4-margin16
 rect(x,41,119,17,navy27);txt('♛ '+heatText27(flags)+' · R',x+59,53,10,h?red27:gold)
 if(Math.floor(clock21)%14<4){
  rect(64,248,352,17,'#090e1bf5');txt(liberated44(z)?broadcast44(z):'CROWN   /   '+(safe?'PASSIVE SCAN   ◆   ':'')+news27[z],240,260,10,gold)
 }
}
function open27(){
 if(tour21||!(mode==='title'||mode==='walk'&&metro()))return
 const sim=mode==='title'
 silence();keys={};path=[];focusTarget=null;mode='crown27'
 op27={sim,f:sim?{}:flags,cash:300,i:Math.max(0,sites27.findIndex(a=>a[1]===district()))}
 board27()
}
function save27(){if(!op27.sim)checkpoint14(true)}
function close27(){
 const sim=op27.sim;op27=null;keys={}
 if(sim)title();else walk()
}
function cash27(n=0){if(op27.sim)return op27.cash+=n;return credits+=n}
function board27(){
 op27.second=false
 let w=op27,f=w.f;w.page='board'
 ui('CROWN MERIDIAN   /   '+(w.sim?'REHEARSAL':heatText27(f)),w.sim?'All seven leads available. Progress stays in this rehearsal.':'Tram to a contact. Red street scans raise heat. Mist hides you. Cleared districts stop reporting.',
 ...sites27.map(([name,z],i)=>[(done27(f,i)?'✓ ':'')+name,()=>{
  if(!w.sim&&district()!==z){cityDock(z);mode='crown27'}
  w.i=i;contact27()
 }]),['Undertow',den27],['Intel',intel27],[w.sim?'Title':'Streets',close27],[f.nyr?'Nýr • Replay':'Nýr • Auction',()=>sceneT(0)])
}
function contact27(){
 let w=op27,[z,,name,n,msg,,,a,b]=sites27[w.i],d=done27(w.f,w.i)
 w.page='contact'
 ui(n.toUpperCase()+'   /   '+z,d?d===1?a:b:msg,
 [d?'Report':'Checkpoint',d?intel27:()=>select27(false)],['Safehouse',den27],['Districts',board27],['Leave',close27])
}
function intel27(){
 let w=op27,f=w.f;w.page='intel'
 ui('RESISTANCE   /   WANTED LEVELS','W1 tagged. W2 adds a patrol. W3 extends the drone scan. W4 adds a camera. W5 sends a hunter. A clean run sheds one level.',['Districts',board27],['Safehouse',den27],...sites27.map((a,i)=>['File '+(i+1),f.proof27>>i&1?()=>file27(i):null]))
}
function file27(i){
 const w=op27;w.page='file';w.file=i
 ui(sites27[i][2].toUpperCase()+'   /   EVIDENCE',proof27[i],['Intel',intel27],['Districts',board27])
}
function den27(note=''){
 let w=op27,f=w.f,price=done27(f,2)?25:50;w.page='den'
 const buy=(k,c)=>()=>{cash27(-c);f[k]=1;save27();den27('Purchased. One use.')}
 ui('UNDERTOW   /   '+cash27()+' CR   •   '+heatText27(f),note||'Free shelter removes two levels. A forged pass clears a checkpoint. A coat absorbs a scan. Both work once.',
 ['Lie low',heat27(f)?()=>{alert27(f,-2);save27();den27('The neighbours swap your door number. Heat −2.')}:null],
 ['Pass '+price,!f.pass27&&cash27()>=price?buy('pass27',price):null],['Coat '+price,!f.coat27&&cash27()>=price?buy('coat27',price):null],['Districts',board27],['Return',close27])
}
function select27(second){
 let w=op27;w.page='pick';w.second=second
 ui(second?'RELAY   /   SECOND OPERATOR':'CHECKPOINT   /   '+sites27[w.i][2],second?'Bring in another crew member to copy evidence and add their ability.':'Choose a lead. A forged pass skips the first test. Only recruited crew can deploy.',
 ...teams27.map((a,j)=>[names24[j],(!second||j!==w.lead)&&(w.sim||members().some(p=>p.i===j))?()=>challenge27(j):null]),
 [second?'Return':'Back',second?floor27:contact27])
}
// Challenges use different tools and rules. Every lock can be reset without consuming gear.
function challenge27(j){
 const w=op27
 w.j=j;w.page='lock';w.round=0;w.seq=[];w.shift=(w.i+Number(w.second))%3
 resetLock27()
}
const pattern27=[[0,2,1],[1,0,2],[2,1,0]]
function resetLock27(){
 let w=op27
 w.seq=[];w.v=[[0,1,4][w.shift],7,2,0,0,100,0][w.j]
 w.goal=pattern27[w.shift]
 lock27()
}
function lock27(note=''){
 let w=op27,j=w.j,k=w.seq.length,g=w.goal,opts,clue
 if(j===0){
  opts=['Left pair','Right pair','Centre']
  clue='Light all three relays. Each switch flips the named lamps. Current • '+[1,2,4].map(b=>w.v&b?'ON':'off').join(' / ')
 }else if(j===1){
  opts=['Port','Lift','Ward'];clue='Dispatch one team per turn. Treat the shortest clock first. No clock may fall to zero.'
 }else if(j===2){
  opts=['Bell','Breath','Silence'];clue='The machine prays in reverse. Answer last to first • '+g.map(a=>opts[a]).join(' → ')
 }else if(j===3){
  opts=['Mother','Key','Home'];clue='Build a memory. '+opts[g[1]]+' follows '+opts[g[0]]+'. '+opts[g[2]]+' is the last thing he forgot.'
 }else if(j===4){
  opts=['Moss','Spore','Bile'];clue='Track the living trail. Choose the only warm duct with a pulse on each fork.'
 }else if(j===5){
  opts=['80 T door','45 T strut','20 T latch'];clue='Each lift halves capacity. Release every support. Safe load • '+w.v+' T.'
 }else{
  opts=['Clerk','Marshal','Auditor'];clue='Follow the signatories. Begin at '+opts[g[0]]+'. Read the forwarding slips. No self-approval.'
 }
 w.opts=opts;w.clue=clue
 const pass=!w.second&&w.f.pass27
 ui(names24[j]+'   /   '+teams27[j][0],note||clue,
 ...opts.map((a,i)=>[a,j!==0&&j!==4&&w.seq.includes(i)?null:()=>answer27(i)]),
 ['Reset',resetLock27],['Change',()=>select27(w.second)],...(pass?[['Use pass',()=>{w.f.pass27=0;save27();admit27()}]]:[]))
}
function answer27(i){
 const w=op27,k=w.seq.length,j=w.j,g=w.goal
 let ok=true
 if(j===0)w.v^=[3,6,2][i]
 else if(j===5){ok=w.v>=[80,45,20][i];if(ok)w.v/=2}
 else if(j===4)ok=i===(g[k]+2*k)%3
 else ok=i===g[j===2?2-k:k]
 if(!ok){
  alert27(w.f,1);save27();resetLock27();return lock27('Crown logged a mismatch. Heat +1. Review the rule above and retry.')
 }
 w.seq.push(i);beep(280+110*k)
 if(j===0?w.v===7:k===2)return admit27()
 lock27()
}
function admit27(){
 let w=op27,j=w.j
 if(!w.second){
  Object.assign(w,{lead:j,team:0,x:1,y:7,turn:0,loot:false,proof:false,cover:0,scans:0,guard:done27(w.f,1)?1:0,holes:new Set(),hunter:[11,1]})
 }else w.proof=true
 w.team|=1<<j
 if(j===5){alert27(w.f,1);save27()}
 if(j===1)w.cover+=2
 if(!w.second&&!w.sim&&fare49(1,w.f)===2)w.guard++
 if(j===6&&heat27(w.f))w.guard++
 floor27(teams27[j][3])
}
const has27=j=>!!(op27.team&1<<j)
const delta27=[[0,-1],[1,0],[0,1],[-1,0],[0,0]]
function wall27(x,y){
 let w=op27
 return x<=0||y<=0||x>=12||y>=8||maps27[w.i][y][x]==='#'&&!w.holes.has(x+13*y)
}
function vents27(x,y){return [[4,1],[4,5],[8,5],[9,3],[5,4],[8,1],[7,2],[6,6],[2,3],[3,3],[3,7],[9,5]].some(([a,b])=>x===a&&y===b)}
function security27(future=false){
 const w=op27,n=w.turn+Number(future),h=heat27(w.f),rays=new Set(),eyes=[],friendly=new Set()
 function watch(x,y,d,len,kind,off=false){
  if(wall27(x,y))return
  eyes.push({x,y,d,kind,off})
  const [dx,dy]=delta27[d]
  for(let j=0;j<=len;j++){
   const a=x+dx*j,b=y+dy*j
   if(wall27(a,b))break
   if(!off)rays.add(a+13*b)
   if(kind===2&&off)friendly.add(a+13*b)
  }
 }
 const turn=(Math.floor(n/2)+w.i)%4
 if(!done27(w.f,0))watch(3,1,turn,5,0,has27(0))
 watch(10,4,(turn+2)%4,5,0,has27(0))
 if(h>=4)watch(6,3,turn,5,0,has27(0))
 function patrol(path,offset,kind){
  const count=path.length,a=((kind===1&&has27(3)?0:n)+offset)%(2*count-2),i=a<count?a:2*count-2-a
  const [x,y]=path[i],q=path[i+(a<count-1?1:-1)]
  watch(x,y,q[0]>x?1:q[0]<x?3:q[1]>y?2:0,kind===2&&h>=3?5:3,kind,kind===2?has27(2):has27(3)||has27(6))
 }
 patrol([[[1,5],[2,5],[3,5],[3,4]],[[3,4],[4,4],[5,4],[6,4]],[[1,4],[2,4],[3,4],[4,4]]][w.i],0,1)
 patrol([[[7,3],[8,3],[8,4],[9,4]],[[8,4],[9,4],[10,4],[11,4]],[[7,4],[8,4],[9,4],[9,5]]][w.i],2,2)
 if(h>=2)patrol([[8,6],[9,6],[10,6],[11,6]],1,1)
 if(h>=5)watch(...(future&&n%2===0?(hunt27()||w.hunter):w.hunter),turn,1,3)
 for(let p of friendly)rays.delete(p)
 rays.delete(92)
 return {rays,eyes,friendly}
}
function hunt27(){
 let w=op27,q=[[...w.hunter,null]],seen=new Set()
 for(let [x,y,step] of q){
  if(seen.has(x+13*y)||wall27(x,y))continue
  seen.add(x+13*y)
  if(x===w.x&&y===w.y){return step||w.hunter}
  for(let [a,b] of delta27.slice(0,4))q.push([x+a,y+b,step||[x+a,y+b]])
 }
}
function step27(j){
 let w=op27
 if(w.page!=='floor')return
 let [dx,dy]=delta27[j],x=w.x+dx,y=w.y+dy,msg=''
 if(wall27(x,y)){
  if(x<1||y<1||x>11||y>7)return
  if(has27(4)&&vents27(x,y))msg='Kesh slips through the membrane.'
  else if(has27(5)){w.holes.add(x+13*y);msg='Atlas tears out a bulkhead.';beep(110,.19,33)}
  else return floor27('Blocked. Kesh can cross green grates. Atlas can break inner walls.')
 }
 w.x=x;w.y=y;w.turn++
 if(heat27(w.f)===5&&w.turn%2===0)w.hunter=hunt27()||w.hunter
 if(security27().rays.has(x+13*y)){
  if(w.cover){w.cover--;msg='Bit waves the ambulance through.'}
  else if(w.guard){w.guard--;msg='Your credentials block the scan.'}
  else if(w.f.coat27){w.f.coat27=0;save27();msg='Disguise burned.'}
  else{
   w.scans++;alert27(w.f,1);save27();msg='Spotted! '+(3-w.scans)+' strikes left.'
   if(w.scans>=3){
    w.page='caught'
    return ui('CROWN   /   EXTRACTION FAILED','A response team sealed the block. Your contact got you out. No payment or evidence lost from previous jobs.',
    ['Retry',()=>select27(false)],['Safehouse',den27],['Withdraw',board27])
   }
  }
 }
 if(x===11&&y===1&&!w.loot){w.loot=true;msg='Target secured. Return to the green exit.';beep(520,.25,1100)}
 if(x===1&&y===7&&w.loot)return verdict27()
 floor27(msg)
}
function floor27(note=''){
 let w=op27;w.page='floor'
 const relay=w.x===6&&w.y===3&&!w.proof
 ui(sites27[w.i][2].toUpperCase()+'   /   '+heatText27(w.f),note||(relay?'Relay reached. Choose a second specialist to copy the evidence.':'Arrows or taps move. Red is watched. Amber outlines show the next sweep. Three strikes force retreat.'),
 ...['Up','Right','Down','Left','Wait'].map((s,i)=>[s,()=>step27(i)]),['Relay',relay?()=>select27(true):null],['Abort',board27])
}
function verdict27(){
 let w=op27,a=sites27[w.i];w.page='verdict'
 ui('EXTRACT   /   '+a[3],(w.proof?'Evidence copied • +80 CR. ':'')+'Go public for +100 CR and two heat, or go quiet for two kits and lower heat. Both end local scans.',
 [a[5],()=>finish27(1)],[a[6],()=>finish27(2)])
}
function finish27(d){
 let w=op27,i=w.i,f=w.f,a=sites27[i]
 if(w.page!=='verdict'||done27(f,i))return
 f['case27_'+i]=d;f['route27_'+i]=w.lead+1
 if(w.proof)f.proof27=(f.proof27||0)|1<<i
 const pay=100+(w.proof?80:0)+(d===1?100:0)
 cash27(pay);if(!w.sim&&d===2)kit+=2
 alert27(f,(d===1?2:-2)-(w.scans?0:1));save27()
 w.page='result';beep(440,.38,1320)
 ui(a[3].toUpperCase()+'   /   +'+pay+' CR'+(d===2?'   +2 KITS':''),a[d+6]+' '+a[9]+'.',['Next job',board27],['Return',close27],...(w.proof?[['Read copy',()=>file27(i)]]:[]))
}
function image27(i,x,y,size){
 if(!art27.naturalWidth)return
 let s=art27.naturalWidth/3
 c.drawImage(art27,i%3*s+4,Math.floor(i/3)*s+4,s-8,s-8,x,y,size,size)
}
function drone27(x,y,col){
 y+=reduce?0:Math.sin(t*4+x)*2
 rect(x-10,y-2,20,3,'#8297ae')
 for(let d of [-9,9]){rect(x+d-3,y-4,6,6,navy27);rect(x+d-3,y-5,6,2,col)}
 rect(x-5,y-5,10,11,navy27);rect(x-3,y-3,6,5,col);rect(x-1,y-2,2,2,'white')
}
function draw27(){
 if(op27.page==="tide")return drawT()
 const w=op27,{page:p,f,i}=w,a=sites27[i],h=heat27(f),ink=[mint27,'#ff994e','#c194ff'][i]
 rect(0,0,480,270,navy27)
 function bar(){
  rect(0,0,480,25,'#0f2030')
  txt('♛   CROWN   /   '+(w.sim?'SIM':'MERIDIAN'),11,17,12,gold,'left')
  txt(heatText27(f).toUpperCase(),389,17,11,h?red27:mint27,'right')
  for(let j=0;j<5;j++)rect(398+15*j,8,12,10,j<h?red27:'#384357')
 }
 if(p==='floor'){
  const s=security27()
  const next=security27(true)
  for(let y=0;y<9;y++)for(let x=0;x<13;x++){
   let u=5+26*x,v=30+26*y,b=x+13*y,wall=wall27(x,y)
   rect(u,v,25,25,wall?'#2b394e':'#142137')
   if(wall){
    rect(u,v,25,3,'#53657f');rect(u,v+19,25,6,'#10142a')
    rect(u+3,v+7,15,2,'#1d293a')
    if(vents27(x,y))for(let n=0;n<3;n++)rect(u+5,v+6+4*n,15,2,mint27)
    else if((x*3+y*7)%5===0)rect(u+4,v+17,10,2,ink)
   }else{
    if(s.rays.has(b))rect(u,v,25,25,'#872b3d')
    if(s.friendly.has(b))rect(u,v,25,25,'#145954')
    if(next.rays.has(b)){c.strokeStyle=gold;c.lineWidth=1;c.strokeRect(u+1.5,v+1.5,22,22)}
    rect(u+11,v+11,2,2,'#7894ae')
   }
  }
  for(let [x,y,s,col] of [[1,7,'OUT',mint27],[11,1,w.loot?'✓':'◆',gold],[6,3,w.proof?'✓':'R',aqua]]){
   const u=17+x*26,v=42+y*26
   rect(u-11,v-10,23,21,navy27);txt(s,u,v+5,s==='OUT'?10:16,col)
  }
  for(let {x,y,d,kind,off} of s.eyes){
   const u=17+x*26,v=42+y*26,col=off?mint27:red27
   if(kind===2)drone27(u,v,col)
   else if(!kind){rect(u-7,v-6,14,12,navy27);ring(u,v,4,col,3)}
   else{
    rect(u-6,v-9,12,18,navy27);rect(u-8,v-3,16,8,kind===3?gold:'#7c8699');rect(u-4,v-6,8,3,col)
    for(let q of [-5,2])rect(u+q,v+5,4,6,'#020817')
   }
   txt('▲▶▼◀'[d],u+delta27[d][0]*10,v+delta27[d][1]*10+3,9,col)
  }
  let px=17+w.x*26,py=42+w.y*26
  ring(px,py,12,mint27,2);body16({i:w.lead},px,py+11,28)
  image27(i+6,348,30,127)
  rect(348,126,127,31,'#070d20ec');txt(a[2],411,145,11,ink)
  txt('TURN '+w.turn+'  /  '+w.scans+' of 3',411,172,11,w.scans?red27:'white')
  txt(w.loot?'◀ RETURN TO OUT':'◆ TAKE TARGET',411,191,11,gold)
  txt(w.proof?'✓ COPY SECURED':'R • OPTIONAL COPY',411,210,10,aqua)
  txt('COVER ×'+(w.cover+w.guard+(f.coat27||0)),411,228,10,mint27)
  txt(names24[w.lead]+(w.proof?' + '+names24[w.j]:''),411,252,11,ink)
  bar();return
 }
 if(p==='pick'){
  for(let j=0;j<7;j++){
   let x=10+j%4*116,y=32+(j>>2)*116,ok=!$('nav').children[j].disabled
   rect(x,y,110,110,ok?swatches[j]:'#384256');rect(x+1,y+1,108,108,navy27)
   bustC(j,x+55,y+2,57)
   txt(names24[j],x+55,y+68,11,swatches[j])
   words25(teams27[j][1],x+5,y+81,18,'white',9)
   if(!ok){rect(x,y,110,110,'#020514bb');txt('UNAVAILABLE',x+55,y+50,11,gold)}
  }
  image27(1,358,148,110);bar();return
 }
 if(p==='lock'){
  const j=w.j,g=w.goal,k=w.seq.length
  image27(6+i,0,25,245);rect(0,25,245,245,'#060d2280');bustC(j,121,56,193)
  rect(0,223,245,47,'#060e22ed');txt(names24[j],121,241,13,ink);txt(teams27[j][0].toUpperCase(),121,257,11,'white')
  words25(w.clue,256,49,31,'white',11)
  w.opts.forEach((o,b)=>{
   let z=119+b*42,u=g.indexOf(b),str=j===1?'T−'+(u+1-k):j===4?b===(g[k]+2*k)%3?'WARM ♥':b===(g[k]+2*k+1)%3?'COLD ♥':'WARM —':j===6?u===2?'→ EXIT':'→ '+w.opts[g[u+1]]:j===0?w.v>>b&1?'ON':'OFF':''
   let used=j!==0&&j!==4&&w.seq.includes(b)
   rect(255,z,214,35,used?'#102132':'#17344a');rect(255,z,3,35,used?mint27:ink)
   txt(b+1+'  '+o,264,z+22,11,'white','left');txt(used?'✓':str,460,z+22,11,mint27,'right')
  })
  bar();return
 }
 const idx={file:6+w.file,board:0,contact:i+3,den:4,intel:2,caught:1,verdict:i+6,result:i+3}[p]
 image27(idx,0,25,245)
 if(!reduce)rect(0,25+(t*35)%244,245,2,'#98ffff31')
 if(p==='board'||p==='intel'){
  sites27.forEach(([z,,n],j)=>{
   let y=33+j*70,done=done27(f,j)
   image27(j+6,251,y,62)
   txt(z.toUpperCase(),321,y+14,11,gold,'left');txt(n,321,y+31,11,'white','left')
   txt(done?names24[f['route27_'+j]-1]+' / '+(done===1?'PUBLIC':'SEALED'):'● OCCUPIED',321,y+49,10,done?mint27:red27,'left')
  })
  txt('EVIDENCE   '+starsA25(f.proof27)+'/3',360,258,11,aqua)
 }else{
  txt(({file:'EVIDENCE 0'+(w.file+1),den:'BLACK MARKET',caught:'INTERCEPTED',verdict:'THE DECISION',result:'AFTERMATH'})[p]||a[3].toUpperCase(),258,52,16,ink,'left')
  words25($('p').textContent,258,81,29,'white',11)
  if(p==='contact')txt(a[9],258,229,10,ink,'left')
  if(p==='den')txt('PASS ×'+(f.pass27||0)+'   COAT ×'+(f.coat27||0),258,229,12,gold,'left')
 }
 bar()
}
function key27(e){
 let k=e.key.toLowerCase(),w=op27
 if(w.page==='tide'&&k==='escape'){silence();board27();return true}
 if(k==='r'&&w.page==='floor'){if(!e.repeat)$('nav').children[5].click();return true}
 if(k==='escape'){if(w.page==='verdict')return true;if(w.page==='board')close27();else if(w.second&&['pick','lock'].includes(w.page))floor27();else board27();return true}
 if(w.page!=='floor')return false
 let j=['arrowup','arrowright','arrowdown','arrowleft',' '].indexOf(k)
 if(j<0&&k.length===1)j='wdsa'.indexOf(k)
 if(j<0)return false
 if(!e.repeat)step27(j)
 return true
}
function tap27(e){
 let b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*cv.width/b.width-margin16,y=(e.clientY-b.top)*270/b.height,w=op27
 if(w.page==='floor'){
  let dx=x-17-w.x*26,dy=y-42-w.y*26
  if(x<344)step27(Math.hypot(dx,dy)<12?4:Math.abs(dx)>Math.abs(dy)?dx>0?1:3:dy>0?2:0)
 }else if(w.page==='pick'&&x>=10&&y>=32)$('nav').children[Math.floor((x-10)/116)+4*Math.floor((y-32)/116)]?.click()
 else if(w.page==='board'&&x>=250&&y>=33&&y<243)$('nav').children[Math.floor((y-33)/70)]?.click()
}
