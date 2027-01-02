// R23 • retain dialogue only for the current session, never in a campaign record.
const mix23=$('#mix23'),history23=[]
const opts23={reader:true,music:.78,calls:.86,effects:.78,duck:.19,size:1,pace:1,voices:true,fx:true,enabled:true}
try{
 let saved=JSON.parse(localStorage.getItem('gc-mix23')||'{}')
 for(let k in opts23)if(typeof saved[k]===typeof opts23[k]){
  if(typeof saved[k]==='boolean')opts23[k]=saved[k]
  else opts23[k]=Math.min(k==='size'?1.5:k==='pace'?1.6:1,Math.max(k==='size'?1:k==='pace'?.75:0,saved[k]))
 }
}catch{}
function save23(){try{localStorage.setItem('gc-mix23',JSON.stringify(opts23))}catch{}}
function volume23(){
 return Math.min(1,(mode==='battle'||mode==='win'?opts23.calls:volume18)*mixGain32)
}
function applyMix23(){
 balanceFX70()
 document.documentElement.style.setProperty('--scale23',opts23.size)
 if(playing)playing.volume=volume23()
 if(mode==='opening')theme19.volume=opts23.music*.67
}
function balance23(dt){
 const duck=playing?opts23.duck:humming28?.24:1
 const level=opts23.music*.5*duck
 const next=songs[current]
 if(next){
  const target=level*trim71(current)
  if(dt<1&&!next.paused&&next.currentTime>0)fade70=Math.min(1,fade70+dt/(current===meter71 ? 1.45 : tail70 ? .72 : .32))
  const goal=target*Math.sin(fade70*Math.PI/2)
  const speed=goal<next.volume?24:7
  next.volume=clamp(next.volume+(goal-next.volume)*Math.min(1,dt*speed),0,1)
  if(tail70){
   const a=tail70.track
   a.volume=Math.min(tail70.volume,level*trim71(songs.indexOf(a)))*Math.cos(fade70*Math.PI/2)
   if(fade70===1||a.paused){a.pause();tail70=null}
  }
 }
 balanceFX70()
}
function prefs23(){
 opts23.enabled=music;opts23.voices=voices;opts23.fx=fx;save23()
}
voices=opts23.voices;fx=opts23.fx;music=opts23.enabled
for(let [id,on,label] of [['#voices',voices,'Voice'],['#music',music,'Music'],['#sound',fx,'FX']]){
 $(id).textContent=label+(on?' ON':' OFF');$(id).addEventListener('click',prefs23)
}
function setStatus23(s,status){
 if(!s)return
 s.status=status
 if(s.entry)s.entry.status=status
}
function startLine23(s){
 let entry={name:s.name,msg:s.msg,status:'TEXT',location:aboard22?'PEREGRINE':names[zone]||'CAB SEVEN'}
 s.entry=entry;history23.push(entry)
 if(history23.length>80)history23.shift()
}
function controls23(){
 let g=$('#sliders23');g.replaceChildren()
 for(let [k,label,min,max,step] of [
 ['voice','Dialogue',5,100,1],['calls','Battle calls',0,100,1],['effects','Effects',0,100,1],['music','Music',0,100,1],['duck','Music under speech',0,100,1],['size','Subtitle size',100,150,5],['pace','Reading time',75,160,5]]){
  let box=document.createElement('label'),v=document.createElement('output'),bar=document.createElement('input')
  Object.assign(bar,{type:'range',min,max,step,value:Math.round(100*(k==='voice'?volume18:opts23[k]))})
  v.textContent=bar.value+'%'
  bar.oninput=()=>{
   v.textContent=bar.value+'%'
   if(k==='voice'){gain18.value=bar.value;gain18.oninput()}
   else opts23[k]=bar.value/100
   applyMix23();save23()
   if(k==='size')$('#example23').style.fontSize=opts23.size+'em'
   if(k==='music'||k==='duck')balance23(1)
  }
  box.append(label,bar,v);g.append(box)
 }
 shipReader39()
 $('#example23').style.fontSize=opts23.size+'em'
}
function logMix23(){
 const list=$('#past23');list.replaceChildren()
 if(!history23.length)list.textContent='Your last 80 lines will appear here during play.'
 for(let e of [...history23].reverse()){
  let line=document.createElement('div'),who=document.createElement('strong')
  who.textContent=e.name+'  /  '+e.location+'  ·  '+e.status
  line.append(who,document.createTextNode(e.msg));list.append(line)
 }
 list.scrollTop=0
}
let paused23=null
function openMix23(){
 if(document.querySelector('dialog[open]')||['boot','opening'].includes(mode))return
 keys={};paused23=playing
 if(paused23){paused23.pause();clearTimeout(stopTimer18)}
 controls23();logMix23();mix23.showModal()
}
$('#audio23').onclick=openMix23
$('#resume23').onclick=()=>mix23.close()
$('#default23').onclick=()=>{
 Object.assign(opts23,{music:.78,calls:.86,effects:.78,duck:.19,size:1,pace:1});gain18.value=86;gain18.oninput()
 controls23();applyMix23();save23();balance23(1)
}
mix23.onclose=()=>{
 let p=paused23;paused23=null;keys={}
 if(p&&p===playing){
  let tok=ticket18
  p.play().then(()=>{if(ticket18===tok){if(mode==='talk')setStatus23(shot17,'VOICE');watch23?.()}}).catch(()=>{if(ticket18===tok){if(mode==='talk')setStatus23(shot17,'TEXT • RETRY');silence()}})
 }
}
applyMix23()

