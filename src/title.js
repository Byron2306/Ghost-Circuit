const cover=new Image
stage30(cover,'data:image/png;base64,{{assets/shift64.webp}}')
const dispatch7=audio20('data:audio/mpeg;base64,{{assets/23-media.mp3}}'),market7=audio20('data:audio/mpeg;base64,{{assets/24-media.mp3}}');const vex=audio20('data:audio/mpeg;base64,{{assets/mix39vex16.mp3}}')
let gallery=0
// Audio playback is scoped to one cue. A rejected play promise from an older
// line must never stop a newer line on the same HTMLAudioElement.
let watch23=null,ticket18=0,stopTimer18,volume18=.86
try{let v=Number(localStorage.getItem('gc-dialogue-level'));if(v>0&&v<=1)volume18=v}catch{}
const gain18=$('#gain18')
gain18.value=Math.round(volume18*100)
gain18.oninput=()=>{
 volume18=Number(gain18.value)/100
 if(playing)playing.volume=volume23()
 try{localStorage.setItem('gc-dialogue-level',volume18)}catch{}
}
function silence(){
 hiddenVoice70=null
 ++ticket18;clearTimeout(stopTimer18)
 if(playing){if(playing.cancel32)playing.cancel32();else playing.pause();playing=null}
 watch23=null
}
function clip7(a,s,e){
 silence()
 if(!audible16()||!a)return
 const ticket=ticket18
 playing=a;mixGain32=gain32(a,s);a.volume=volume23();a.playbackRate=1;a.preservesPitch=true
 a.stopAt=e
 let shot=mode==='talk'?shot17:mode==='introD'?shotD:null
 if(shot){shot.cueStart32=s;shot.hadAudio=true;setStatus23(shot,'LOADING')}
 balance23(1)
 const fail=()=>{if(ticket===ticket18){if(shot){shot.hadAudio=false;setStatus23(shot,'TEXT • RETRY')}silence()}}
 stopTimer18=setTimeout(fail,5500)
 function watch(){
  if(ticket!==ticket18||mix23.open||bridge31.open)return
  let left=e-a.currentTime
  if(a.ended||left<=.006){silence();return}
  stopTimer18=setTimeout(watch,Math.max(12,Math.min(250,left*1000)))
 }
 watch23=watch
 const begin=()=>{
  if(ticket!==ticket18)return
  if(!a.cue32)a.currentTime=Math.max(0,s)
  if(bridge31.open||mix23.open)return
  return a.play()
 }
 const ready=a.cue32?a.cue32(Math.max(0,s)):Promise.resolve()
 ready.then(begin).then(()=>{
  if(ticket!==ticket18||bridge31.open||mix23.open)return
  clearTimeout(stopTimer18)
  if(shot){shot.live39=t;setStatus23(shot,shot.reader39?'SHIP READER':'VOICE')}
  watch()
 }).catch(()=>{if(!mix23.open&&!bridge31.open)fail()})
}
function linkTone(){
if(!voices||!context())return
for(let i=0;i<3;i++){swoop(330+i*10,615+i*12,.48,.041,i*.032);swoop(620+i*7,237,.52,.034,.16+i*.018)}
}
function selectHero(i=0){
mode='gallery';gallery=(i+8)%8;silence();score()
let names=['VEX','BIT','ORRA','SENNA','KESH','ATLAS','BRIGGS','NÝR']
if(!gallery)vexLine(0);else if(gallery===1)say('BIT',0);else if(gallery===2)say('ORRA',0);else if(gallery===3)introVoice?intro():speak14(10);else if(gallery===6)callMetal(3);else if(gallery===7)voiceT(1);else voice8(gallery-4,gallery===4?1:0)
ui(names[gallery]+'  /  '+jobs[gallery],['“Name’s Vex. I fix things that don’t want to be fixed.”','“Good evening, passenger! Please fasten your organs.”','“You have her pulse. I can hear it through the steel.”',introVoice?'“I’m Senna. I used to take tickets on Pier Nine.”':'“Three moves ahead, Bit. Try to keep up.”','“I am Kesh, keeper of the garden.”','“Cargo unit Atlas reporting for duty.”','“Old rack and pinion. See that little brass pin? Pull it.”','“I have held ten trillion lives. I will not be sold by the litre.”'][gallery],...names.map((n,j)=>[n,()=>selectHero(j)]),...(gallery===0?[['Voice reel',()=>audition16()]]:[]),...(gallery===3?[['Voice reel',()=>reel14()],['Custom intro',addVoice]]:[]),['Back',title])
}
function galleryArt(){
let i=gallery,h=clr[i]
c.drawImage(cover,0,0,480,270);rect(0,0,480,270,'#040820eb')
for(let j=0;j<6;j++)ring(121,137,48+j*12+Math.sin(t+j)*3,h+'4a',1)
if(i>=4)draw8(i,118,223,184);else if(i===3)psi(3,118,226,193);else sprite(i,119,215,176)
txt('0'+(i+1)+'   /   CREW FILE',242,54,11,h,'left')
txt(['VEX','BIT','ORRA','SENNA','KESH','ATLAS','BRIGGS','NÝR'][i],240,106,42,'white','left')
rect(242,119,199,2,h)
txt(jobs[i],242,143,14,h,'left')
txt(['Katana   /   Breach','Cannon   /   Patch','Rune rod   /   Storm','Mind Spike   /   Veil','Claws   /   Rend','Cannons   /   Salvo','Pistons   /   Ram','Evolve   /   Devolve'][i],242,175,12,'white','left')
txt(['Starting crew','Starting crew','Recruit at the temple','Recruit in Sable City','Peregrine • Seed Vault','Peregrine • Hangar 12','Chapter II • Bay 13','Glass Meridian • Auction'][i],242,202,11,gold,'left')
txt('♫ '+crewTunes28[i],242,241,9,aqua,'left');if(i===3)txt(introVoice?'Local voice loaded':'Telepathic signal',242,221,10,h,'left')
}
function titleArt(){
c.drawImage(cover,0,0,480,270)
if(!reduce){
c.save();c.globalCompositeOperation='lighter'
for(let j=0;j<8;j++){
let [u,v]=[[96,89],[186,100],[15,153],[130,188],[451,90],[409,63],[250,40],[298,261]][j]
let z=Math.pow(Math.max(0,Math.sin(t*1.9+j*4)),10);c.globalAlpha=z;rect(u-6*z,v,12*z,1,'#ddfcff');rect(u,v-5*z,1,10*z,'white')}
c.restore()
if(Math.random()<.36)emit(Math.random()*480,267,Math.random()<.5?pink:aqua,1,1,true)
}
neon64();c.save();c.translate(25,full75()&&wide16.matches&&!matchMedia("(min-aspect-ratio:2/1)").matches?0:26);c.scale(.9,.9);themeBar();c.restore()
}
const motes=[],swatches=['#4cf9ff','#ffc562','#9e94ff','#ff80ff','#62ffab','#fa7541','#ffbf58','#55eeff']
function emit(x,y,col,n,power=1,up=false){
if(reduce)return
for(let i=0;i<n&&motes.length<118;i++){
let h=Math.random()*6.28,s=(19+Math.random()*84)*power,life=.21+Math.random()*.46
motes.push({x,y,vx:s*Math.cos(h),vy:up?-s:Math.sin(h)*s-36*power,g:up?-8:145*power,life,left:life,col:i%4?col:'white',size:i%3?1:2})}}
function dust(dt){
if(particleMode!==mode){motes.length=0;particleMode=mode}
if(reduce)return
if(mode==='battle'&&anim){
let a=anim,f=(t-a.time)/a.len
if(f>.08&&f<.38&&Math.random()<.6)emit(a.p.x,a.p.y-35,foes.includes(a.p)?pink:swatches[a.p.i],1,.5,true)}
if(mode==='walk'&&walking&&Math.random()<dt*11)emit(camera()[0]+X*T,camera()[1]+Y*T+6,zone===4?'#cc88ff':aqua,2,.29)
if(mode==='talk'&&Math.random()<dt*6)emit(240+Math.random()*140-70,210,swatches[['VEX','BIT','ORRA','SENNA','KESH','ATLAS','BRIGGS','NÝR'].indexOf(speaker)]||aqua,1,.6,true)
c.save();c.globalCompositeOperation='lighter'
for(let i=motes.length-1;i>=0;i--){let p=motes[i];p.left-=dt
if(p.left<=0){motes.splice(i,1);continue}
p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt
c.globalAlpha=Math.min(.84,1.5*p.left/p.life)
rect(p.x,p.y,p.size,p.size,p.col)
if(p.size===2)beam(p.x,p.y,p.x-p.vx*.034,p.y-p.vy*.034,1,p.col)}
c.restore()}
let particleMode='',reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
function updateDust(){motes.length=0;$('#dust').textContent=reduce?'Sparks OFF':'Sparks ON'}
$('#dust').onclick=()=>{reduce=!reduce;updateDust()};updateDust()
let mixer,bus70,level70=-1
function balanceFX70(){
 if(!bus70)return
 const gain=fx?opts23.effects*(playing ? .55 : 1):0
 if(level70===gain)return
 level70=gain
 bus70.gain.setTargetAtTime(gain,ac.currentTime,gain===0 ? .004 : .035)
}
function context(){
if(!window.AudioContext)return
if(!ac)ac=new AudioContext()
if(ac.state==='suspended')ac.resume().catch(()=>{})
if(!mixer){mixer=ac.createDynamicsCompressor();mixer.threshold.value=-15;mixer.ratio.value=5
 mixer.attack.value=.004;mixer.release.value=.14
 bus70=ac.createGain();bus70.gain.value=0
 mixer.connect(bus70);bus70.connect(ac.destination);balanceFX70()}
return ac}
function swoop(f,end,len,vol,delay=0,type='sine',out=mixer){
let o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+delay
o.type=type;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(end,s+len)
g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(vol,s+.006);g.gain.exponentialRampToValueAtTime(.0001,s+len)
o.connect(g).connect(out);o.start(s);o.stop(s+len+.01)}
let staticBuf
function air(f,end,len,vol,delay=0){
if(!staticBuf){staticBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);let a=staticBuf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
let o=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain(),s=ac.currentTime+delay
o.buffer=staticBuf;b.type='bandpass';b.Q.value=.95;b.frequency.setValueAtTime(f,s);b.frequency.exponentialRampToValueAtTime(end,s+len)
g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(vol,s+.016);g.gain.exponentialRampToValueAtTime(.0001,s+len)
o.connect(b).connect(g).connect(mixer);o.start(s,Math.random()*.1,len)}
function strikeSound(a,wind=false){
let hostile=foes.includes(a.p),type=a.name,heal=a.d<0,shade=heal?'#60ffb8':hostile?pink:swatches[a.p.i]
if(type==='INTERRUPTED'){
 if(fx&&wind&&context()){air(3800,160,.18,.23);swoop(860,100,.24,.067,.01,'triangle')}
 return
}
if(!wind)for(let [u] of a.hits||[[a.q]])emit(u.x,u.y-(foes.includes(u)&&foes.length===1?60:35),shade,a.hits?9:15,heal?.68:1,heal)
if(!fx||!context())return
if(!wind&&a.q&&Number.isFinite(a.q.x)&&ac.createStereoPanner){
 const pan=ac.createStereoPanner(),hit=ac.createOscillator(),env=ac.createGain(),at=ac.currentTime
 pan.pan.value=clamp((a.q.x-240)/320,-.65,.65)
 hit.type=heal?'sine':'triangle'
 hit.frequency.setValueAtTime(heal?460:hostile?106:164,at)
 hit.frequency.exponentialRampToValueAtTime(heal?810:42,at+.14)
 env.gain.setValueAtTime(.0001,at);env.gain.linearRampToValueAtTime(.095,at+.006)
 env.gain.exponentialRampToValueAtTime(.0001,at+.18)
 hit.connect(env).connect(pan).connect(mixer);hit.start(at);hit.stop(at+.19)
}
if(a.fare){
 if(wind){swoop(110,1320,.28,.085);swoop(1880,490,.14,.043,a.len*.24,'triangle')}
 else{air(5200,190,.31,.34);swoop(190,38,.42,.19);swoop(1140,260,.19,.054,.06,'triangle')}
 return}
if(wind){if(type==='STRIKE'&&!a.p.i)air(650,7500,.27,.36)
else if(hostile)air(190,880,.29,.23)
else swoop(150,760,.31,.056,0,'triangle');return}
if(heal||type==='VEIL'){air(2000,6400,.5,.09);for(let j=0;j<3;j++)swoop(490+j*262,925+j*301,.36,.07,j*.056);return}
if(hostile){let metal=!wild||['guard','shot'].includes(wild.trait)
air(metal?3800:930,120,.38,.5);swoop(156,32,.35,.24)
if(metal)swoop(1400,320,.14,.07,.04,'square');else swoop(102,45,.44,.1,.025,'sawtooth');return}
if(type==='BREACH'){for(let j=0;j<6;j++)swoop(1800-180*j,150+100*j,.086,.07,j*.034,'square');air(5000,850,.24,.2);return}
if(type==='STORM'||a.hits){let k=a.j??2
air(4700,260,.43,.42);swoop(85+14*k,30,.55,.2)
for(let j=0;j<5;j++){air(7100,620,.115,.22,j*.046);swoop(2500-104*k,118+50*k,.13,.044,j*.055,'sawtooth')}return}
if(a.p.i===4){air(7500,320,.32,.42);swoop(1700,180,.28,.12);return}if(a.p.i===5){swoop(172,25,.41,.22);air(2900,80,.38,.46);return}if(a.p.i===0){air(7200,440,.22,.52);swoop(2090,1300,.29,.11);swoop(3120,2440,.24,.05,.014);swoop(145,51,.21,.17)}
if(a.p.i===1)for(let j=0;j<3;j++){swoop(1100,65,.16,.12,j*.07,'triangle');air(3000,200,.13,.3,j*.07)}
if(a.p.i===2){air(470,3490,.31,.28);swoop(810,57,.39,.18);swoop(1630,345,.31,.07,.03,'triangle')}
if(a.p.i===3){for(let f of [225,231,452])swoop(f,66,.51,.107);swoop(230,2170,.36,.052,.02,'triangle')}}

