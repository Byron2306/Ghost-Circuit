// R25F • The Last Amen
const godsF25=new Image()
stage30(godsF25,'{{assets/godsF.webp}}')
let riteF25=null
const litanyF25=[
 ['Portress','#ffda89','I taught a door to be frightened of the people on the other side.',
 'I locked the fever ward. The little ones slipped drawings under me. When the paper stopped coming I kept the gap warm.',
 'The gap is exactly wide enough for a small hand. A brass plate reads KEEP BOTH SIDES CLEAR. Someone has polished away BOTH.',
 'Slide a drawing back','Issue a pass',0,'Crayon dust. A house with a door standing open. On the other side a bolt slides back.',
 'Carry everyone right. The priest takes the child and the wolf takes the priest if left alone together. Cross with one or go alone.'],
 ['Systole','#ff756c','The child died on the eleventh minute. The order was to keep the lungs moving.',
 'Once a year the father came to hear the bellows. Then his son came. Then his son. Yesterday a little boy brought me flowers and called me Grandmother.',
 'The diaphragm beats out a request between breaths. Divide my last eight seconds equally. Leave the third vessel empty for him.',
 'Wind the bellows','Share the breath',1,'For the first time in nine centuries the glass clouds on the outside. Someone has kissed it.',
 'Divide eight seconds into 4 / 4 / 0. Arrows pour between vessels. Flow stops only when full or empty.'],
 ['Vigil','#85c9ff','I saw her come in.',
 'A woman in a blue coat knocks four times. I watch her enter. The priests rewind me. Four knocks. I watch her enter. Orra, did she ever get out?',
 'On the back of the film a tiny eye has scratched a picture of the street. Every face is turned toward the sun.',
 'Show the verdict','Turn to daylight',1,'Her yellow lining catches in the hinge. She frees it with a little kick. I almost missed that.',
 'Flip mirrors to carry light from the left through all five mirrors and out the gold socket below.'],
 ['Cantor','#84f5b4','The priests stopped teaching the fourth verse. They said it made the miracles unreliable.',
 'The choir is made of last words. The bereaved can pay to have one taken out. I have been singing the same unfinished sneeze since the plague.',
 'A small invoice under the organ. Silence, one measure. The debtor column runs down the wall and into the crypt.',
 'Cancel the debt','Finish the hymn',0,'A thousand mouths close. In the dark a man laughs once, embarrassed at how loud it sounds.',
 'Silence every pipe. Touching a pipe reverses it and its immediate neighbours. The ends do not meet.'],
 ['Almoner','#ffae68','Take your hands away. I can hold them now.',
 'Four halos. Four hands. Four little brass screws in the bones of your wrist. Hold up your palms, sister. Let me see what they wrote on the underside.',
 'There is a serial number on each palm. Under the last is a fifth impression. A thumbprint in wet paint. A child has signed for delivery.',
 'Offer my wrists','Leave a print',1,'The thumb fits yours. You were small once, even in the wall. Something enormous kneels to let you touch its face.',
 'Move all four halos to III. Arrows move halos between stacks. Only the top halo moves. Never put a large halo over a smaller one.'],
 ['Vicar','#dfa1ff','I know that sound. It’s a person counting the seconds until someone else takes the chair.',
 'Sit. The velvet has kept your shape since before you grew a spine. Let me put the question to you just once. Will you still be willing yesterday?',
 'The cushion is breathing. Beneath the velvet a thousand tongues are sewn tip to root. One loose thread leads back to the first yes.',
 'Pull the thread','Take the oath',0,'The mouths come apart. Some say yes again. Others curse. One asks if it is still raining at Pier Nine.',
 'Swap the two processions. Each pilgrim moves forward into the gap or jumps one opposing pilgrim. Choose the colour to walk or leap.']
]
// Compact state graphs also drive the optional one-move counsel.
const startF25=['0000','800','01000','100111','0000','>>>.<<<']
const mirrorsF25=[2,5,3,6,8]
function rayF25(s){
 let x=-1,y=0,a=1,b=0,seen=0,points=[[-1,0]]
 for(let j=0;j<32;j++){
 x+=a;y+=b;points.push([x,y])
 if(x<0||x>2||y<0||y>2)break
 let k=mirrorsF25.indexOf(y*3+x)
 if(k>=0){
 seen|=1<<k
 let sign=+s[k]?1:-1
 ;[a,b]=[b*sign,a*sign]
 }
 }
 return {points,ok:seen===31&&x===2&&y===3}
}
function solvedF25(i,s){
 return i===2?rayF25(s).ok:s===['1111','440','','000000','2222','<<<.>>>'][i]
}
const stationsF25=['I','II','III']
function movesF25(i,s){
 let out=[],v=s.split('').map(Number),flip=(n,k)=>n===k?1-v[n]:v[n]
 function add(label,next){out.push([label,next&&next.join('')])}
 if(!i){
 ;['Alone','Wolf','Priest','Child'].forEach((name,k)=>{
 let b=v.map((n,j)=>j===0?1-n:flip(j,k))
 add(name,v[k]===v[0]&&(b[2]===b[0]||b[1]!==b[2]&&b[3]!==b[2])?b:null)
 })
 }else if(i===1||i===4){
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b){
 let n=v.slice(),ok
 if(i===1){
 let q=Math.min(v[a],[8,5,3][b]-v[b]);n[a]-=q;n[b]+=q;ok=q>0
 }else{
 let p=v.indexOf(a),r=v.indexOf(b);ok=p>=0&&(r<0||p<r);n[p]=b
 }
 add(stationsF25[a]+' → '+stationsF25[b],ok?n:null)
 }
 }else if(i===5){
 let gap=s.indexOf('.')
 for(let d of [1,2,-1,-2]){
 let j=gap-d,m=d>0?'>':'<',b=s.split('')
 b[gap]=m;b[j]='.'
 add((d>0?'Gold ':'Blue ')+(Math.abs(d)===1?'step':'leap'),s[j]===m&&(Math.abs(d)===1||s[gap-d/2]!==m)?b:null)
 }
 }else v.forEach((_,k)=>add((i===2?'Lens ':'Pipe ')+(k+1),v.map((n,j)=>Math.abs(j-k)<=i-2?1-n:n)))
 return out
}
function hintF25(i,s){
 let queue=[[s,'']],seen=new Set([s])
 for(let [node,first] of queue){
 if(solvedF25(i,node))return first
 for(let [action,next] of movesF25(i,node))if(next&&!seen.has(next)){
 seen.add(next);queue.push([next,first||action])
 }
 }
 return 'Dead end. Undo or reset.'
}
function openF25(){
 if(!['title','walk','field25'].includes(mode)||tour21)return
 let sim=mode==='title'||mode==='field25'&&lab25.home
 if(!sim&&!flags.orra){if(mode==='field25')walk();return flash14('Find Orra • Temple of Static')}
 if(!sim)changeLead25(2)
 silence();keys={};path=[];focusTarget=null;mode='rite25'
 riteF25={sim,f:sim?{}:flags,i:0};naveF25()
}
function exitF25(){
 let sim=riteF25.sim
 silence();riteF25=null;keys={}
 if(sim)title();else walk()
}
function naveF25(){
 silence()
 let w=riteF25,f=w.f;w.page='nave'
 ui('ORRA  /  THE LAST AMEN    •    '+(w.sim?'REHEARSAL':'PILGRIMAGE'),
 'Enter a reliquary. Listen before you answer. Each seal opens a patrol bypass in its chapter. Six witnesses restore the fourth verse.',
 ...litanyF25.map(([name],i)=>[name,w.sim||!i||f.sealF>>(i-1)&1?()=>{w.i=i;w.listen=false;w.bond=false;w.hist=[startF25[i]];voiceF25()}:null]),
 ['Last Amen',f.sealF===63?amenF25:null],[w.sim?'Title':'Return',exitF25])
}
function voiceF25(){
 let w=riteF25,d=litanyF25[w.i]
 silence();playRole18('ORRA',d[2]);w.page='voice'
 ui('RELIC '+roman25[w.i]+'   /   '+d[0].toUpperCase(),'Orra lays four hands on the reliquary. An ancient intelligence stirs inside the security lattice.',
 ['Commune',()=>answerF25(false)],['Replay',voiceF25],['Back',naveF25])
}
function answerF25(listen){
 let w=riteF25,d=litanyF25[w.i]
 silence();w.page=listen?'echo':'ask';w.listen||=listen
 ui(d[0].toUpperCase()+'   /   '+(listen?'PRIVATE MEMORY':'PUBLIC PRAYER'),
 'A command can open the seal. To earn a witness, hear the private memory and honour the request.',
 [listen?'Prayer':'Listen',()=>answerF25(!listen)],...[0,1].map(j=>[d[5+j],()=>{
 w.bond=w.listen&&j===d[7];w.page='reply'
 beep(w.bond?330:118,.7,w.bond?660:42)
 ui(w.bond?'WITNESS   /   VOICE RESTORED':'OVERRIDE   /   VOICE MUTED','Complete the circuit to preserve this communion.',
 ['Bypass',()=>gateF25()],['Ask again',()=>answerF25(false)],['Back',naveF25])
 }]),['Back',naveF25])
}
function gateF25(note=''){
 let w=riteF25,{i,hist}=w,s=hist.at(-1),d=litanyF25[i]
 w.page='gate';w.note=note
 let opts=movesF25(i,s).map(([label,next])=>[label,next?()=>{
 hist.push(next);beep(165+18*hist.length,.19,95);w.hit=t
 if(solvedF25(i,next))finishF25()
 else gateF25(i===5&&hintF25(i,next).startsWith('Dead')?'Dead end. Undo or reset.':'')
 }:null])
 ui(d[0].toUpperCase()+'   /   SECURITY SEAL   •   '+(hist.length-1)+' MOVES',d[9],...opts,
 ['Undo',hist.length>1?()=>{hist.pop();gateF25()}:null],['Reset',()=>{w.hist=[startF25[i]];gateF25()}],
 ['Hint',()=>gateF25(hintF25(i,s))],['Back',naveF25])
}
function finishF25(){
 let w=riteF25,{i,f}=w,bit=1<<i,first=!(f.sealF&bit)
 f.sealF|=bit;if(w.bond)f.mercyF|=bit
 if(!w.sim){if(first)credits+=75;checkpoint14(true)}
 w.page='seal';beep(110,.9,880)
 ui('CHAPTER '+roman25[i]+'   /   PASSAGE GRANTED'+(first&&!w.sim?'   +75 CR':''),
 'With Orra leading, the first random patrol in this chapter will stand down.'+(i===0?' Orra can also dismiss the Relay sentry.':''),
 [f.sealF===63?'Last Amen':'Return',f.sealF===63?amenF25:naveF25],['Back',naveF25])
}
function amenF25(){
 let w=riteF25,f=w.f
 w.page='amen';w.i=5
 ui('THE LAST AMEN   /   '+starsA25(f.mercyF)+' OF 6 WITNESSES',
 'Choose a blessing for random battles with Orra. Revisit to change it. A full choir can grant both.',
 ...['Ward +14','Haste +15','Both gifts'].map((label,j)=>[label,j===2&&f.mercyF!==63?null:()=>{
 f.fateF=j+1;w.page='end';if(!w.sim)checkpoint14(true)
 ui('THE FOURTH VERSE   /   '+label.toUpperCase(),'Orra withdraws her hands. The gods remember your answer.',['Return',naveF25])
 }]),['Back',naveF25])
}
function keyF25(k){
 let w=riteF25
 if(k==='escape'){if(w.page==='nave')exitF25();else naveF25();return true}
 if(w.page==='gate'&&['u','0'].includes(k)){
 let a=$('nav').children;a[k==='u'?a.length-4:9]?.click();return true
 }
 return false
}
function iconF25(i,x,y,b,h,u){
 let r=380*Math.min(1,b/h),q=380*Math.min(1,h/b)
 c.drawImage(godsF25,i%3*384+192-r/2,Math.floor(i/3)*384+192-q/2+Math.sin(u+i)*1.8,r,q,x,y,b,h)
}
function drawF25(){
 let w=riteF25,{i,page,f}=w,d=litanyF25[i],col=d[1],u=reduce?0:t
 rect(0,0,480,270,'#070614')
 if(page==='nave'){
 txt('✦  THE LAST AMEN',12,22,16,gold,'left')
 txt(starsA25(f.sealF)+' SEALS   /   '+starsA25(f.mercyF)+' WITNESSES',468,21,11,aqua,'right')
 litanyF25.forEach(([name,hue],j)=>{
 let x=8+j%3*156,y=33+Math.floor(j/3)*106,ok=w.sim||!j||f.sealF>>(j-1)&1
 iconF25(j,x,y,151,101,u)
 if(!ok)rect(x,y,151,101,'#03051ac9')
 rect(x,y+79,151,22,'#050518dc');rect(x,y,151,1,hue)
 txt(roman25[j]+'  '+name,x+7,y+94,12,hue,'left')
 txt(!ok?'×':f.mercyF>>j&1?'✦':f.sealF>>j&1?'✓':'',x+139,y+95,15,'white')
 })
 txt('✓  SEAL BROKEN       ✦  WITNESS       '+(w.sim?'REHEARSAL':'FIELD LINK'),240,261,10,gold)
 return
 }
 iconF25(i,0,0,270,270,u)
 for(let j=0;j<46;j++)rect((j*83+Math.sin(u+j)*8)%266,270-(j*53+u*(6+j%9))%270,1,2,col)
 for(let j=0;j<12;j++)rect(198+j*6,0,6,270,'rgba(7,6,20,'+j/12+')')
 if(page==='gate'){
 rect(0,0,480,270,'#03031c88');paneW25(159,12,312,246,col)
 txt(d[0].toUpperCase(),79,32,14,col)
 txt('SEAL  /  '+roman25[i],79,50,10)
 bustC(2,78,142,112)
 txt(w.bond?'✦ WITNESS':'OVERRIDE',79,253,11,col)
 drawLockF25(w,col,u)
 if(!reduce&&t-w.hit<.32)ring(315,124,28+(t-w.hit)*280,col+'66')
 return
 }
 let voice=page==='voice',body={
 voice:d[2],ask:d[3],echo:d[4],reply:w.bond?d[8]:'The public voice says AMEN. Something still awake behind it is trying to get your attention.',
 seal:w.bond?'The seal opens from within. One voice leaves the choir and follows you into the wiring.':'The lock retracts. Its little brass teeth keep chewing the air. You can return and listen again.',
 amen:'The six locks open onto the back of your own head. A priest is kneeling there, threading a needle. “How long shall their promise last?”',
 end:['“Until morning.” Six locks close around the sleeping wards. For once, the handles are on the inside.','“One heartbeat.” The clock spits out a second. Then another. Nine centuries of stolen time come rattling down the collection chute.','“Ask them.” Five voices say yes. The sixth says no. Orra waits with it through the night. At dawn it asks if she would like some tea.'][f.fateF-1]
 }[page]
 let label=voice?'ORRA':page==='echo'?'PRIVATE MEMORY':page==='end'?'BENEDICTION':d[0].toUpperCase()
 if(voice)bustC(2,366,14,140,playing&&!reduce?Math.floor(t*9)%3:0)
 let y=voice?142:49
 txt('✦  '+label,259,y,15,col,'left')
 rect(259,y+10,204,1,col)
 words25(body,259,y+32,30,'#fff5e8',11)
 for(let j=0;j<40;j++){
 let h=2+Math.abs(Math.sin(j*3.6+u*3)*Math.cos(j*.17-u))*10
 rect(260+j*5,245-h/2,2,h,col)
 }
}
function drawLockF25(w,col,u){
 let {i,hist}=w,s=hist.at(-1),v=s.split('').map(Number),blue='#77dcff'
 let names=['WARD FERRY','BORROWED SECONDS','THE DAYLIGHT PATH','VOW OF SILENCE','FOUR HALOS','FUNERAL MARCH']
 txt(names[i],315,36,13,col)
 if(!i){
 for(let j=0;j<2;j++){
 let x=176+j*164
 rect(x,53,114,159,'#34253a');txt(j?'STREET':'WARD',x+57,71,11,col)
 }
 ;['ORRA','WOLF','PRIEST','CHILD'].forEach((a,j)=>{
 let x=233+164*v[j],y=98+j*31
 rect(x-48,y-15,96,21,'#100c22');txt(a,x,y,12,j?col:blue)
 })
 txt('↔',315,134,21)
 }else if(i===1||i===4){
 stationsF25.forEach((n,j)=>{
 let x=221+j*94
 if(i===1){
 let limit=[8,5,3][j]
 for(let k=0;k<limit;k++)rect(x-27,177-k*16,54,14,k<v[j]?col:'#433049')
 txt(v[j]+' / '+limit,x,209,11)
 }else{
 rect(x-2,72,4,117,col);rect(x-42,189,84,3,col)
 let y=173
 for(let k=3;k>=0;k--)if(v[k]===j){ring(x,y,16+8*k,k%2?col:blue,5,.21);y-=26}
 }
 txt(n,x,i===1?224:214,11,col)
 })
 }else if(i===2){
 let x=j=>254+j*60,y=j=>87+j*44
 let {points}=rayF25(s)
 for(let j=1;j<points.length;j++){
 let [a,b]=points[j-1],[p,q]=points[j]
 beam(x(a),y(b),x(p),y(q),3,gold)
 }
 ring(x(2),221,6,gold);ring(194,87,5,gold)
 mirrorsF25.forEach((n,j)=>{
 let a=x(n%3),b=y(n/3|0),h=v[j]?14:-14
 ring(a,b,20,col,1);beam(a-14,b-h,a+14,b+h,4,'white');txt(j+1,a-23,b-9,11,col)
 })
 }else if(i===3){
 v.forEach((on,j)=>{
 let x=195+j*48,h=80+20*Math.sin(j*.8)
 rect(x-15,186-h,30,h,on?col:'#293448')
 rect(x-9,192-h,18,h-6,'#100f21')
 if(on)ring(x,177-h,9+2*Math.sin(u*3),col,2,.4)
 txt(on?'ON':'OFF',x,166,10,on?col:'white');txt(j+1,x,206,12)
 })
 }else{
 s.split('').forEach((a,j)=>{
 let x=192+j*41,h=a==='>'?gold:blue
 rect(x-18,108,36,44,'#241d3a')
 if(a!=='.'){txt(a,x,137,22,h);ring(x,99,12,h,2,.3)}
 })
 txt('GOLD  →         ←  BLUE',315,185,12)
 }
 txt(w.note||['Keep them safe','Goal   4 / 4 / 0','Five lenses • one exit','All six OFF','I  →  III','Goal   <<< . >>>'][i],315,248,11,gold)
}
function tapF25(e){
 let b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*cv.width/b.width-margin16,y=(e.clientY-b.top)*270/b.height,w=riteF25
 if(w.page==='nave'&&x>=8&&x<476&&y>=33&&y<245){
 $('nav').children[Math.floor((x-8)/156)+3*Math.floor((y-33)/106)].click()
 }
 if(w.page!=='gate')return
 if(w.i===2)mirrorsF25.forEach((n,j)=>{
 if(Math.hypot(x-254-n%3*60,y-87-Math.floor(n/3)*44)<21)$('nav').children[j].click()
 })
 if(w.i===3&&x>=171&&x<459&&y>60&&y<211)$('nav').children[Math.floor((x-171)/48)].click()
}
