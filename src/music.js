const songs=['{{assets/03-songs.mp3}}','{{assets/04-qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo.mp3}}','{{assets/05-VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU.mp3}}','{{assets/06-qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo.mp3}}','{{assets/07-qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo.mp3}}','{{assets/08-VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU.mp3}}','{{assets/09-qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo.mp3}}','{{assets/piernine.mp3}}'].map(s=>{let a=audio20(s);a.loop=true;a.volume=.45;return a})
let music=true,current=-1,tail70=null,fade70=1,change70=0
const titleSrc68='data:audio/mpeg;base64,{{assets/arkTitle.mp3}}'
const night=audio20(titleSrc68)
night.loop=true;night.volume=.46
const inTitle=()=>mode==='title'||(mode==='vault'&&home14)
let nightHold=false,playTicket=0,trying=false
let blocked30=false
for(const name of ['pointerdown','keydown'])addEventListener(name,e=>{
 blocked30=false
 if(e.target===cv||e.key?.toLowerCase()==='t'||e.target===$('#music'))return
 if(inTitle())playNight()
},{capture:true})
function playNight(){
 if(inTitle()&&(current!==-1||tail70))stopScore70()
 if(blocked30||document.hidden||!music||nightHold||!inTitle()||trying||!night.paused)return
 let ticket=++playTicket;trying=true;night.volume=opts23.music*(playing?.paused===false?opts23.duck*.52:.52)
 night.play().then(()=>{if(playTicket===ticket)trying=false}).catch(()=>{if(playTicket===ticket){trying=false;blocked30=true}})
}
function quietNight(){
 ++playTicket;trying=false;night.pause()
}
function toggleNight(){
 if(!inTitle())return
 if(!music){music=true;$('#music').textContent='Music ON'}
 nightHold=!night.paused
 if(nightHold)quietNight();else playNight()
}
function blendNight(dt){
 if(night.paused)return
 let goal=!music||!inTitle()?0:opts23.music*(playing&&!playing.paused?opts23.duck*.52:.52)
 night.volume=clamp(night.volume+clamp(goal-night.volume,-dt*1.45,dt*.8),0,1)
 if((!music||!inTitle())&&night.volume===0){quietNight();night.currentTime=0}
}
function themeBar(){
 c.save();c.translate(109,56);c.scale(.76,.76)
 const running=!night.paused&&music,f=night.currentTime/(night.duration||180)
 rect(12,219,202,39,'#06091cef');rect(12,219,3,39,aqua)
 if(running){rect(25,229,3,13,aqua);rect(31,229,3,13,aqua)}else for(let j=0;j<7;j++)rect(25+j,229+j,1,13-2*j,aqua)
 txt(running?'THE LONG WAY HOME':nightHold?'RESUME THEME':'PLAY TITLE THEME',45,234,11,'white','left')
 txt(running?'TITLE THEME   /   T TO PAUSE':'TAP ART  /  PRESS T',45,247,8,'#b4cce6','left')
 rect(45,251,156,2,'#293354');rect(45,251,156*f,2,pink)
 for(let j=0;j<7;j++){
 let amplitude=running&&!reduce?levels13[Math.floor(night.currentTime*10)%levels13.length]:.24
 let h=running?2+Math.abs(Math.sin((reduce?0:night.currentTime*7)+j*1.7))*18*amplitude:2
 rect(176+j*4,239-h,2,h,j>4?pink:aqua)}
 c.restore()
}
const levels13=[0.53, 0.72, 0.68, 0.65, 0.63, 0.64, 0.63, 0.64, 0.62, 0.72, 0.64, 0.64, 0.6, 0.59, 0.64, 0.59, 0.62, 0.63, 0.54, 0.57, 0.55, 0.51, 0.55, 0.51, 0.51, 0.48, 0.48, 0.49, 0.55, 0.55, 0.62, 0.52, 0.53, 0.5, 0.49, 0.48, 0.47, 0.55, 0.62, 0.55, 0.66, 0.52, 0.6, 0.49, 0.54, 0.55, 0.49, 0.53, 0.52, 0.7, 0.98, 0.8, 0.82, 0.71, 0.74, 0.65, 0.61, 0.6, 0.56, 0.56, 0.59, 0.57, 0.53, 0.52, 0.5, 0.47, 0.46, 0.45, 0.43, 0.44, 0.44, 0.44, 0.43, 0.44, 0.42, 0.41, 0.39, 0.4, 0.39, 0.38, 0.39, 0.38, 0.37, 0.37, 0.38, 0.37, 0.36, 0.36, 0.36, 0.34, 0.35, 0.37, 0.36, 0.36, 0.37, 0.37, 0.37, 0.38, 0.38, 0.55, 0.88, 0.76, 0.71, 0.67, 0.66, 0.64, 0.59, 0.61, 0.59, 0.68, 0.6, 0.56, 0.54, 0.53, 0.54, 0.54, 0.6, 0.57, 0.5, 0.52, 0.56, 0.6, 0.49, 0.53, 0.46, 0.52, 0.47, 0.46, 0.48, 0.44, 0.41, 0.43, 0.47, 0.46, 0.43, 0.43, 0.44, 0.44, 0.42, 0.46, 0.44, 0.41, 0.52, 0.43, 0.47, 0.49, 0.45, 0.43, 0.47, 0.54, 0.82, 0.67, 0.62, 0.61, 0.61, 0.6, 0.59, 0.61, 0.57, 0.57, 0.55, 0.53, 0.52, 0.5, 0.51, 0.5, 0.49, 0.5, 0.5, 0.51, 0.51, 0.51, 0.51, 0.5, 0.49, 0.49, 0.47, 0.47, 0.46, 0.46, 0.45, 0.46, 0.45, 0.46, 0.45, 0.43, 0.44, 0.44, 0.54, 0.58, 0.75, 0.67, 0.47, 0.56, 0.58, 0.52, 0.55, 0.59, 0.69, 0.77, 0.99, 0.79, 0.78, 0.83, 0.77, 0.74, 0.8, 0.74, 0.7, 0.75, 0.74, 0.66, 0.77, 0.63, 0.68, 0.65, 0.6, 0.62, 0.68, 0.64, 0.71, 0.67, 0.69, 0.72, 0.77, 0.69, 0.61, 0.64, 0.65, 0.63, 0.64, 0.66, 0.63, 0.66, 0.65, 0.71, 0.71, 0.78, 0.62, 0.71, 0.64, 0.63, 0.69, 0.63, 0.61, 0.73, 0.7, 0.61, 0.69, 0.8, 1.0, 0.97, 0.91, 0.86, 0.84, 0.86, 0.88, 0.89, 0.82, 0.77, 0.78, 0.83, 0.87, 0.78, 0.71, 0.77, 0.81, 0.84, 0.78, 0.76, 0.73, 0.74, 0.85, 0.8, 0.75, 0.88, 0.82, 0.76, 0.75, 0.82, 0.85, 0.77, 0.77, 0.69, 0.68, 0.68, 0.68, 0.82, 0.83, 0.75, 0.72, 0.75, 0.8, 0.76, 0.73, 0.76, 0.75, 0.81, 0.8, 0.79, 0.95, 0.99, 0.89, 0.92, 0.94, 0.89, 0.91, 0.87, 0.88, 0.79, 0.72, 0.72, 0.87, 0.72, 0.79, 0.68, 0.72, 0.79, 0.76, 0.66, 0.79, 0.75, 0.77, 0.71, 0.78, 0.76, 0.73, 0.73, 0.69, 0.73, 0.75, 0.76, 0.76, 0.74, 0.64, 0.73, 0.74, 0.89, 0.73, 0.78, 0.67, 0.7, 0.71, 0.72, 0.7, 0.79, 0.69, 0.73, 0.72, 0.81, 1.0, 0.88, 0.81, 0.87, 0.85, 0.84, 0.84, 0.84, 0.82, 0.78, 0.8, 0.76, 0.87, 0.77, 0.77, 0.68, 0.63, 0.61, 0.68, 0.7, 0.75, 0.72, 0.69, 0.74, 0.82, 0.75, 0.7, 0.7, 0.64, 0.61, 0.63, 0.69, 0.68, 0.7, 0.69, 0.7, 0.72, 0.8, 0.67, 0.67, 0.64, 0.68, 0.63, 0.65, 0.65, 0.7, 0.73, 0.66, 0.7, 0.84, 1.0, 0.91, 0.9, 0.95, 0.99, 0.96, 0.94, 1.0, 1.0, 1.0, 0.99, 0.97, 0.97, 0.83, 0.92, 0.92, 0.81, 0.69, 0.88, 1.0, 1.0, 0.96, 0.95, 0.89, 0.9, 0.81, 0.82, 0.81, 0.81, 0.74, 0.71, 0.75, 0.72, 0.74, 0.8, 0.89, 0.83, 0.93, 0.84, 0.79, 0.77, 0.82, 0.78, 0.73, 0.8, 0.86, 0.78, 0.75, 0.81, 0.86, 1.0, 1.0, 1.0, 0.99, 0.99, 0.97, 0.97, 0.97, 0.89, 0.84, 0.87, 0.87, 0.98, 0.96, 0.84, 0.83, 0.84, 0.81, 0.83, 0.92, 0.86, 0.76, 0.83, 0.89, 0.86, 1.0, 0.99, 0.84, 0.78, 0.96, 1.0, 0.97, 0.84, 0.74, 0.83, 0.95, 0.96, 1.0, 0.99, 0.86, 0.75, 0.79, 0.79, 0.79, 0.9, 0.92, 0.87, 0.83, 0.82, 0.92, 1.0, 1.0, 0.95, 0.91, 0.97, 0.89, 0.88, 0.89, 0.9, 0.92, 0.9, 0.87, 0.95, 0.8, 0.9, 0.8, 0.76, 0.83, 0.8, 0.75, 0.85, 0.82, 0.84, 0.81, 0.82, 0.83, 0.81, 0.78, 0.78, 0.82, 0.82, 0.84, 0.82, 0.83, 0.69, 0.76, 0.79, 0.93, 0.82, 0.9, 0.78, 0.81, 0.81, 0.77, 0.83, 0.82, 0.72, 0.79, 0.83, 0.86, 1.0, 0.95, 0.91, 0.91, 0.89, 0.91, 0.87, 0.86, 0.9, 0.88, 0.85, 0.81, 0.92, 0.87, 0.8, 0.75, 0.7, 0.69, 0.77, 0.72, 0.71, 0.73, 0.73, 0.79, 0.9, 0.77, 0.77, 0.76, 0.71, 0.76, 0.7, 0.74, 0.73, 0.75, 0.72, 0.74, 0.8, 0.89, 0.78, 0.75, 0.71, 0.75, 0.69, 0.72, 0.7, 0.74, 0.76, 0.71, 0.75, 0.88, 1.0, 1.0, 1.0, 0.96, 0.93, 0.88, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 0.99, 1.0, 0.86, 0.82, 0.83, 0.97, 0.98, 1.0, 0.93, 0.87, 0.74, 0.84, 0.78, 0.87, 0.81, 0.76, 0.86, 0.76, 0.8, 0.72, 0.77, 0.87, 0.81, 0.89, 0.95, 0.87, 0.79, 0.74, 0.79, 0.85, 0.87, 0.88, 0.88, 0.76, 0.79, 0.78, 0.89, 1.0, 1.0, 1.0, 0.99, 1.0, 1.0, 1.0, 0.94, 0.88, 0.78, 0.86, 0.87, 0.99, 0.82, 0.8, 0.8, 0.76, 0.8, 0.95, 1.0, 0.86, 0.78, 0.68, 0.69, 0.84, 1.0, 0.97, 0.96, 0.91, 0.91, 0.85, 1.0, 0.85, 0.7, 0.69, 0.8, 0.82, 1.0, 0.96, 0.94, 0.77, 0.75, 0.7, 0.76, 0.84, 0.85, 0.84, 0.87, 0.81, 0.92, 1.0, 1.0, 0.96, 0.96, 0.91, 0.92, 0.95, 0.86, 0.9, 0.77, 0.79, 0.83, 1.0, 0.89, 0.96, 0.87, 0.88, 0.87, 0.86, 0.87, 0.87, 0.81, 0.84, 0.76, 0.87, 0.94, 0.93, 0.89, 0.77, 0.86, 0.82, 0.81, 0.83, 0.94, 0.8, 0.81, 0.8, 0.95, 0.81, 0.9, 0.78, 0.81, 0.8, 0.77, 0.82, 0.82, 0.73, 0.78, 0.75, 0.82, 1.0, 0.99, 0.87, 0.91, 1.0, 0.89, 0.97, 0.9, 0.87, 0.87, 0.85, 0.86, 0.94, 0.88, 0.82, 0.74, 0.77, 0.8, 0.77, 0.78, 0.79, 0.72, 0.76, 0.81, 0.88, 0.92, 0.79, 0.79, 0.74, 0.79, 0.7, 0.8, 0.78, 0.79, 0.75, 0.76, 0.83, 0.88, 0.81, 0.76, 0.76, 0.73, 0.85, 0.77, 0.86, 0.81, 0.85, 0.89, 0.86, 0.88]
cv.addEventListener('click',()=>{if(mode==='title')toggleNight()})

function score(){if(mode==='opening')return;if(inTitle()){playNight();return}let i=mode==='bay26'?bay26.page==='duel'?1:2:mode==='med25'?3:mode==='rite25'?6:mode==='hive25'?5:mode==='siege25'?siege25.page==='field'?1:5:mode==='psy25'?7:mode==='wire25'?4:hunt24?4:['introD','lairH','briefH','hunts','wonH','lostH'].includes(mode)?[3,4,7,5,6,7][dossiers24[entryH][5]]:mode==='memory'||pier15()&&mode!=='battle'?7:mission.startsWith('mind')?4:mode==='cathedral'||cathedral()&&mode!=='battle'?6:mission.startsWith('cat')?4:mode==='orch'||orchard()&&mode!=='battle'?5:mission==='rootheart'||mission==='rootwatch'||mission==='tithe46'||mission==='kinJaw'?4:mode==='battle'?(!wild&&enemy.i===3?4:1):metro()||mode==='glass'?2:inArk()||mode==='approach'?3:zone===1||zone>=6?2:zone===3||zone===4||zone===5||mode==='talk'&&speaker==='SENNA'?3:0
route28(i)}
$('#music').onclick=e=>{music=!music;stopHum28();theme19.muted=!music;e.target.textContent=music?'Music ON':'Music OFF';if(music){nightHold=false;score()}else{quietNight();pauseScore71()}}
function effect(k){if(!fx||!ac)return
let len=[.24,.45,.38,.5,.3][k],buf=ac.createBuffer(1,Math.ceil(ac.sampleRate*len),ac.sampleRate),d=buf.getChannelData(0),low=0
for(let i=0;i<d.length;i++){let r=i/d.length,n=Math.random()*2-1,a=i/ac.sampleRate;low=low*.89+n*.11;d[i]=[n*.16*Math.sin(r*3)+.11*Math.sin(6100*a*(1-r*.45)),n*.23*(Math.sin(a*58)>.2?1:.18)+.08*Math.sign(Math.sin(3100*a)),low*.85+.21*Math.sin(a*510/(1+r*2)),.1*Math.sin(a*4400*(1+r))+.08*Math.sin(a*6600),low*.55+.09*Math.sin(a*1450*(1+r))][k]*(1-r)**1.6}
let src=ac.createBufferSource();src.buffer=buf;src.connect(mixer);src.start()}

// R28 • All media uses audio20 (preload none). Keep the original area score as fallback.
const crewTunes28=['Cut the Power, Keep the Lights','Warranty Void If Hugged','A Prayer for Broken Things','Someone Else Woke Up','What the Hive Forgot','The Weight of Orders','Some Assembly Regretted','Before the First Shore']
const base28=songs.length
const [fight28,boss28,final28,phase28,remember28,lullaby28,...crew28]=[
 '{{assets/arkFight.mp3}}','{{assets/arkBoss.mp3}}','{{assets/arkFinal.mp3}}',
 '{{assets/arkPhase.mp3}}','{{assets/arkRemember.mp3}}','{{assets/arkLullaby.mp3}}',
 '{{assets/arkVex.mp3}}','{{assets/arkBit.mp3}}','{{assets/arkOrra.mp3}}','{{assets/arkSenna.mp3}}',
 '{{assets/arkKesh.mp3}}','{{assets/arkAtlas.mp3}}','{{assets/arkBriggs.mp3}}','{{assets/arkNyr.mp3}}'
].map(src=>{let a=audio20(src);a.loop=true;return songs.push(a)-1})
const reprise68=songs.push(audio20(titleSrc68))-1
songs[reprise68].loop=true
// One performance from the chosen stop through the last credit, then silence.
const meter71=songs.push(audio20('{{assets/meter71.mp3}}'))-1
let resumeMeter71=null
function pauseScore71(){
 // A second pause (e.g. hiding a muted tab) must preserve the first bookmark.
 if(current===meter71){
  const song=songs[current]
  resumeMeter71=song.ended||resumeMeter71===-1?-1:song.currentTime
 }
 stopScore70()
}
function replayScore71(){
 if(!music)$('#music').click()
 if(current!==meter71)return
 const song=songs[meter71]
 resumeMeter71=null
 song.currentTime=0
 if(song.paused)song.play().catch(()=>{if(current===meter71)stopScore70()})
}
// Measured integrated loudness. Preserve the quieter pulse and lullaby.
function trim71(i){
 if(i<base28)return [1.48,1.05,1.18,1.19,1.17,1.45,1.42,1.18][i]??1
 if(i===meter71)return 1.19
 if(i===phase28)return .79
 if(i===lullaby28)return 1
 return .9
}
const hums28=['{{assets/ark1.mp3}}','{{assets/ark2.mp3}}','{{assets/ark3.mp3}}','{{assets/ark4.mp3}}'].map(audio20)
let humming28=null,quiet28=0,wait28=32+Math.random()*30,lastHum28=-1,stamp28=0
function stopHum28(){
 if(humming28){humming28.pause();humming28=null}
}
function humTick28(ms){
 const dt=Math.min(.1,(ms-stamp28)/1000);stamp28=ms
 const free=mode==='walk'&&(zone===11||zone===0||metro()&&safe11(district()))||mode==='deck22'&&!preview22&&room22===-1
 if(!free||!music||!voices||playing||!opts23.music||!volume18||document.hidden||document.querySelector('dialog[open]')){
  quiet28=0;stopHum28();return
 }
 if(humming28){if(humming28.ended)stopHum28();return}
 quiet28+=dt;wait28-=dt
 if(wait28>0||quiet28<5)return
 const count=flags.end15?4:3
 lastHum28=lastHum28<0?0:(lastHum28+1+Math.floor(Math.random()*(count-1)))%count
 const a=humming28=hums28[lastHum28]
 wait28=145+Math.random()*145
 a.volume=.55*volume18*Math.min(1,opts23.music/.6);a.currentTime=0
 a.play().catch(()=>{if(a===humming28)stopHum28()})
}
const domains28={wire25:0,med25:1,rite25:2,psy25:3,hive25:4,siege25:5,bay26:6}
let stage28=0,retry28=0
function pick28(i){
 if(mode==='call29')return remember28
 if(mode==='ark29'){
  if(page29==='fare68')return film68.track
  if(page29==='story'&&answered29&&!void29()&&(chorus72<0||chorus72>=3))return lullaby28
  if(page29==='erase'||page29==='remember'||void29()&&split29||answered29&&page29!=='map'&&page29!=='deck')return remember28
  return art29===2?phase28:lullaby28
 }
 if(mode==='battle'&&void29())return split29?remember28:phase28
 if(mode==='gallery')return crew28[gallery]
 if(mode==='crew'&&(tab==='Crew'||tab==='Gear'))return crew28[members()[sel]?.i]??i
 if((mode==='deck22'||mode==='talk'&&aboard22)&&room22>=0)return crew28[room22]??i
 if(mode==='crown27'&&op27.page==='tide')return crew28[7]
 if(mode==='wire25'&&w25.page==='duel')return w25.boss?boss28:fight28
 if(mode==='bay26'&&bay26.page==='duel'||mode==='siege25'&&siege25.page==='field')return fight28
 if(Object.hasOwn(domains28,mode))return crew28[domains28[mode]]
 if(mode==='battle'||mode==='talk'&&mission==='mind4'&&foes?.[1]?.split15){
  if(hunt24)return boss28
  if(mission==='mind4'){
   if(foes[1]?.split15){
    // Continue without cutting the first movement when already near the collapse.
    if(current===final28&&songs[final28].currentTime>=55&&stage28===0)stage28=3
    else if(stage28!==3)stage28=2
   }
   else if(stage28===0&&current===final28&&songs[final28].currentTime>=62)stage28=1
   return [final28,phase28,remember28,final28][stage28]
  }
  return indexE>=0?boss28:fight28
 }
 if(mode==='win'&&indexE===5&&!briefE)return stage28===3?final28:remember28
 if((mode==='memory'||mode==='talk'&&pier15())&&flags?.end15)return lullaby28
 if(mode==='deck22'&&room22===-1&&!preview22&&flags.arc22_0===3)return lullaby28
 return i
}

// Keep only the current cue and its outgoing tail. Never start a fade
// until the incoming decoder advances, including a slow first network play.
function stopScore70(){
 change70++;songs.forEach(s=>s.pause());current=-1;tail70=null;fade70=1;retry28=0
}
function route28(normal){
 let i=pick28(normal)
 if(i!==meter71)resumeMeter71=null
 if(!music||document.hidden)return
 if(songs[i].error)i=i===meter71?reprise68:normal
 if(current===i||performance.now()<retry28)return
 const next=songs[i],old=songs[current],token=++change70
 const reverse=tail70?.track===next
 if(tail70&&!reverse&&old&&!old.paused&&old.volume>.02){
  tail70.track.pause();tail70=null
 }
 if(reverse)tail70=null
 if(old){
  if(!tail70&&!old.paused)tail70={track:old,volume:old.volume}
  else old.pause()
 }
 current=i;fade70=0
 if(!reverse){
  next.volume=0
  if(i===meter71&&resumeMeter71!==null){
   if(resumeMeter71<0)return
   next.currentTime=resumeMeter71;resumeMeter71=null
  }else if(i>=base28)next.currentTime=i===remember28&&mode==='call29'?40:0
 }else fade70=Math.min(.9,next.volume/Math.max(.01,opts23.music*.5))
 next.play().catch(()=>{
  if(token!==change70||current!==i)return
  current=tail70?songs.indexOf(tail70.track):-1
  tail70=null;fade70=1;retry28=performance.now()+1500
 })
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  pauseScore71();stopHum28()
  if(playing&&!playing.paused){playing.pause();clearTimeout(stopTimer18);hiddenVoice70=playing}
 }else{
  const a=hiddenVoice70;hiddenVoice70=null
  if(a&&playing===a&&voices&&!mix23.open&&!bridge31.open){
   const token=ticket18
   a.play().then(()=>{if(token===ticket18)watch23?.()}).catch(()=>{if(token===ticket18)silence()})
  }
 }
})
let hiddenVoice70=null
