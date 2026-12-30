const songs=['{{assets/03-songs.mp3}}','{{assets/04-qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo.mp3}}','{{assets/05-VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU.mp3}}','{{assets/06-qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo.mp3}}','{{assets/07-qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo.mp3}}','{{assets/08-VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU.mp3}}','{{assets/09-qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo.mp3}}','{{assets/piernine.mp3}}'].map(s=>{let a=audio20(s);a.loop=true;a.volume=.45;return a})
let music=true,current=-1
const night=audio20('data:audio/mpeg;base64,{{assets/10-media.mp3}}')
night.loop=true;night.volume=.46
const inTitle=()=>mode==='title'||mode==='gallery'||(mode==='vault'&&home14)
let nightHold=false,playTicket=0,trying=false
function playNight(){
 if(!music||nightHold||!inTitle()||trying||!night.paused)return
 let ticket=++playTicket;trying=true;night.volume=opts23.music*(playing?.paused===false?opts23.duck*.52:.52)
 night.play().then(()=>{if(playTicket===ticket)trying=false}).catch(()=>{if(playTicket===ticket)trying=false})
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
 const running=!night.paused&&music,f=night.currentTime/(night.duration||80)
 rect(12,219,202,39,'#06091cef');rect(12,219,3,39,aqua)
 if(running){rect(25,229,3,13,aqua);rect(31,229,3,13,aqua)}else for(let j=0;j<7;j++)rect(25+j,229+j,1,13-2*j,aqua)
 txt(running?'NIGHT SHIFT':nightHold?'RESUME THEME':'PLAY TITLE THEME',45,234,11,'white','left')
 txt(running?'TITLE THEME   /   T TO PAUSE':'TAP ART  /  PRESS T',45,247,8,'#b4cce6','left')
 rect(45,251,156,2,'#293354');rect(45,251,156*f,2,pink)
 for(let j=0;j<7;j++){
 let amplitude=running&&!reduce?levels13[Math.floor(night.currentTime*10)%levels13.length]:.24
 let h=running?2+Math.abs(Math.sin((reduce?0:night.currentTime*7)+j*1.7))*18*amplitude:2
 rect(176+j*4,239-h,2,h,j>4?pink:aqua)}
}
const levels13=[0.53, 0.72, 0.68, 0.65, 0.63, 0.64, 0.63, 0.64, 0.62, 0.72, 0.64, 0.64, 0.6, 0.59, 0.64, 0.59, 0.62, 0.63, 0.54, 0.57, 0.55, 0.51, 0.55, 0.51, 0.51, 0.48, 0.48, 0.49, 0.55, 0.55, 0.62, 0.52, 0.53, 0.5, 0.49, 0.48, 0.47, 0.55, 0.62, 0.55, 0.66, 0.52, 0.6, 0.49, 0.54, 0.55, 0.49, 0.53, 0.52, 0.7, 0.98, 0.8, 0.82, 0.71, 0.74, 0.65, 0.61, 0.6, 0.56, 0.56, 0.59, 0.57, 0.53, 0.52, 0.5, 0.47, 0.46, 0.45, 0.43, 0.44, 0.44, 0.44, 0.43, 0.44, 0.42, 0.41, 0.39, 0.4, 0.39, 0.38, 0.39, 0.38, 0.37, 0.37, 0.38, 0.37, 0.36, 0.36, 0.36, 0.34, 0.35, 0.37, 0.36, 0.36, 0.37, 0.37, 0.37, 0.38, 0.38, 0.55, 0.88, 0.76, 0.71, 0.67, 0.66, 0.64, 0.59, 0.61, 0.59, 0.68, 0.6, 0.56, 0.54, 0.53, 0.54, 0.54, 0.6, 0.57, 0.5, 0.52, 0.56, 0.6, 0.49, 0.53, 0.46, 0.52, 0.47, 0.46, 0.48, 0.44, 0.41, 0.43, 0.47, 0.46, 0.43, 0.43, 0.44, 0.44, 0.42, 0.46, 0.44, 0.41, 0.52, 0.43, 0.47, 0.49, 0.45, 0.43, 0.47, 0.54, 0.82, 0.67, 0.62, 0.61, 0.61, 0.6, 0.59, 0.61, 0.57, 0.57, 0.55, 0.53, 0.52, 0.5, 0.51, 0.5, 0.49, 0.5, 0.5, 0.51, 0.51, 0.51, 0.51, 0.5, 0.49, 0.49, 0.47, 0.47, 0.46, 0.46, 0.45, 0.46, 0.45, 0.46, 0.45, 0.43, 0.44, 0.44, 0.54, 0.58, 0.75, 0.67, 0.47, 0.56, 0.58, 0.52, 0.55, 0.59, 0.69, 0.77, 0.99, 0.79, 0.78, 0.83, 0.77, 0.74, 0.8, 0.74, 0.7, 0.75, 0.74, 0.66, 0.77, 0.63, 0.68, 0.65, 0.6, 0.62, 0.68, 0.64, 0.71, 0.67, 0.69, 0.72, 0.77, 0.69, 0.61, 0.64, 0.65, 0.63, 0.64, 0.66, 0.63, 0.66, 0.65, 0.71, 0.71, 0.78, 0.62, 0.71, 0.64, 0.63, 0.69, 0.63, 0.61, 0.73, 0.7, 0.61, 0.69, 0.8, 1.0, 0.97, 0.91, 0.86, 0.84, 0.86, 0.88, 0.89, 0.82, 0.77, 0.78, 0.83, 0.87, 0.78, 0.71, 0.77, 0.81, 0.84, 0.78, 0.76, 0.73, 0.74, 0.85, 0.8, 0.75, 0.88, 0.82, 0.76, 0.75, 0.82, 0.85, 0.77, 0.77, 0.69, 0.68, 0.68, 0.68, 0.82, 0.83, 0.75, 0.72, 0.75, 0.8, 0.76, 0.73, 0.76, 0.75, 0.81, 0.8, 0.79, 0.95, 0.99, 0.89, 0.92, 0.94, 0.89, 0.91, 0.87, 0.88, 0.79, 0.72, 0.72, 0.87, 0.72, 0.79, 0.68, 0.72, 0.79, 0.76, 0.66, 0.79, 0.75, 0.77, 0.71, 0.78, 0.76, 0.73, 0.73, 0.69, 0.73, 0.75, 0.76, 0.76, 0.74, 0.64, 0.73, 0.74, 0.89, 0.73, 0.78, 0.67, 0.7, 0.71, 0.72, 0.7, 0.79, 0.69, 0.73, 0.72, 0.81, 1.0, 0.88, 0.81, 0.87, 0.85, 0.84, 0.84, 0.84, 0.82, 0.78, 0.8, 0.76, 0.87, 0.77, 0.77, 0.68, 0.63, 0.61, 0.68, 0.7, 0.75, 0.72, 0.69, 0.74, 0.82, 0.75, 0.7, 0.7, 0.64, 0.61, 0.63, 0.69, 0.68, 0.7, 0.69, 0.7, 0.72, 0.8, 0.67, 0.67, 0.64, 0.68, 0.63, 0.65, 0.65, 0.7, 0.73, 0.66, 0.7, 0.84, 1.0, 0.91, 0.9, 0.95, 0.99, 0.96, 0.94, 1.0, 1.0, 1.0, 0.99, 0.97, 0.97, 0.83, 0.92, 0.92, 0.81, 0.69, 0.88, 1.0, 1.0, 0.96, 0.95, 0.89, 0.9, 0.81, 0.82, 0.81, 0.81, 0.74, 0.71, 0.75, 0.72, 0.74, 0.8, 0.89, 0.83, 0.93, 0.84, 0.79, 0.77, 0.82, 0.78, 0.73, 0.8, 0.86, 0.78, 0.75, 0.81, 0.86, 1.0, 1.0, 1.0, 0.99, 0.99, 0.97, 0.97, 0.97, 0.89, 0.84, 0.87, 0.87, 0.98, 0.96, 0.84, 0.83, 0.84, 0.81, 0.83, 0.92, 0.86, 0.76, 0.83, 0.89, 0.86, 1.0, 0.99, 0.84, 0.78, 0.96, 1.0, 0.97, 0.84, 0.74, 0.83, 0.95, 0.96, 1.0, 0.99, 0.86, 0.75, 0.79, 0.79, 0.79, 0.9, 0.92, 0.87, 0.83, 0.82, 0.92, 1.0, 1.0, 0.95, 0.91, 0.97, 0.89, 0.88, 0.89, 0.9, 0.92, 0.9, 0.87, 0.95, 0.8, 0.9, 0.8, 0.76, 0.83, 0.8, 0.75, 0.85, 0.82, 0.84, 0.81, 0.82, 0.83, 0.81, 0.78, 0.78, 0.82, 0.82, 0.84, 0.82, 0.83, 0.69, 0.76, 0.79, 0.93, 0.82, 0.9, 0.78, 0.81, 0.81, 0.77, 0.83, 0.82, 0.72, 0.79, 0.83, 0.86, 1.0, 0.95, 0.91, 0.91, 0.89, 0.91, 0.87, 0.86, 0.9, 0.88, 0.85, 0.81, 0.92, 0.87, 0.8, 0.75, 0.7, 0.69, 0.77, 0.72, 0.71, 0.73, 0.73, 0.79, 0.9, 0.77, 0.77, 0.76, 0.71, 0.76, 0.7, 0.74, 0.73, 0.75, 0.72, 0.74, 0.8, 0.89, 0.78, 0.75, 0.71, 0.75, 0.69, 0.72, 0.7, 0.74, 0.76, 0.71, 0.75, 0.88, 1.0, 1.0, 1.0, 0.96, 0.93, 0.88, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 0.99, 1.0, 0.86, 0.82, 0.83, 0.97, 0.98, 1.0, 0.93, 0.87, 0.74, 0.84, 0.78, 0.87, 0.81, 0.76, 0.86, 0.76, 0.8, 0.72, 0.77, 0.87, 0.81, 0.89, 0.95, 0.87, 0.79, 0.74, 0.79, 0.85, 0.87, 0.88, 0.88, 0.76, 0.79, 0.78, 0.89, 1.0, 1.0, 1.0, 0.99, 1.0, 1.0, 1.0, 0.94, 0.88, 0.78, 0.86, 0.87, 0.99, 0.82, 0.8, 0.8, 0.76, 0.8, 0.95, 1.0, 0.86, 0.78, 0.68, 0.69, 0.84, 1.0, 0.97, 0.96, 0.91, 0.91, 0.85, 1.0, 0.85, 0.7, 0.69, 0.8, 0.82, 1.0, 0.96, 0.94, 0.77, 0.75, 0.7, 0.76, 0.84, 0.85, 0.84, 0.87, 0.81, 0.92, 1.0, 1.0, 0.96, 0.96, 0.91, 0.92, 0.95, 0.86, 0.9, 0.77, 0.79, 0.83, 1.0, 0.89, 0.96, 0.87, 0.88, 0.87, 0.86, 0.87, 0.87, 0.81, 0.84, 0.76, 0.87, 0.94, 0.93, 0.89, 0.77, 0.86, 0.82, 0.81, 0.83, 0.94, 0.8, 0.81, 0.8, 0.95, 0.81, 0.9, 0.78, 0.81, 0.8, 0.77, 0.82, 0.82, 0.73, 0.78, 0.75, 0.82, 1.0, 0.99, 0.87, 0.91, 1.0, 0.89, 0.97, 0.9, 0.87, 0.87, 0.85, 0.86, 0.94, 0.88, 0.82, 0.74, 0.77, 0.8, 0.77, 0.78, 0.79, 0.72, 0.76, 0.81, 0.88, 0.92, 0.79, 0.79, 0.74, 0.79, 0.7, 0.8, 0.78, 0.79, 0.75, 0.76, 0.83, 0.88, 0.81, 0.76, 0.76, 0.73, 0.85, 0.77, 0.86, 0.81, 0.85, 0.89, 0.86, 0.88]
cv.addEventListener('click',()=>{if(mode==='title')toggleNight()})

function score(){if(mode==='opening')return;if(inTitle()){playNight();return}let i=mode==='bay26'?bay26.page==='duel'?1:2:mode==='med25'?3:mode==='rite25'?6:mode==='hive25'?5:mode==='siege25'?siege25.page==='field'?1:5:mode==='psy25'?7:mode==='wire25'?4:hunt24?4:['introD','lairH','briefH','hunts','wonH','lostH'].includes(mode)?[3,4,7,5,6,7][dossiers24[entryH][5]]:mode==='memory'||pier15()&&mode!=='battle'?7:mission.startsWith('mind')?4:mode==='cathedral'||cathedral()&&mode!=='battle'?6:mission.startsWith('cat')?4:mode==='orch'||orchard()&&mode!=='battle'?5:mission==='rootheart'?4:mode==='battle'?(!wild&&enemy.i===3?4:1):metro()||mode==='glass'?2:inArk()||mode==='approach'?3:zone===1||zone>=6?2:zone===3||zone===4||zone===5||mode==='talk'&&speaker==='SENNA'?3:0
if(!music||current===i)return;current=i;songs.forEach((s,j)=>{if(j!==i)s.pause()});balance23(1);songs[i].play().catch(()=>{if(current===i)current=-1})}
$('#music').onclick=e=>{music=!music;theme19.muted=!music;e.target.textContent=music?'Music ON':'Music OFF';if(music){nightHold=false;score()}else{quietNight();songs.forEach(s=>s.pause());current=-1}}
function effect(k){if(!fx||!ac)return
let len=[.24,.45,.38,.5,.3][k],buf=ac.createBuffer(1,Math.ceil(ac.sampleRate*len),ac.sampleRate),d=buf.getChannelData(0),low=0
for(let i=0;i<d.length;i++){let r=i/d.length,n=Math.random()*2-1,a=i/ac.sampleRate;low=low*.89+n*.11;d[i]=[n*.16*Math.sin(r*3)+.11*Math.sin(6100*a*(1-r*.45)),n*.23*(Math.sin(a*58)>.2?1:.18)+.08*Math.sign(Math.sin(3100*a)),low*.85+.21*Math.sin(a*510/(1+r*2)),.1*Math.sin(a*4400*(1+r))+.08*Math.sin(a*6600),low*.55+.09*Math.sin(a*1450*(1+r))][k]*(1-r)**1.6}
let src=ac.createBufferSource();src.buffer=buf;src.connect(ac.destination);src.start()}
