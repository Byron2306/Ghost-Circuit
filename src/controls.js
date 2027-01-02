// Materialize each media element on its first actual playback or seek.
// Pausing a whole bank and reading idle status must not allocate decoders.
const pool30=new Map()
let group30,street30
const sheets30=[]
function stage30(im,url){
 im.decoding='async'
 sheets30.push({im,url})
 return im
}
function load74({im,url}){
 return new Promise((resolve,reject)=>{
  function finish(ok){
   clearTimeout(timer)
   im.onload=im.onerror=null
   if(ok)resolve()
   else{im.removeAttribute('src');reject(Error('Image unavailable'))}
  }
  const timer=setTimeout(()=>finish(false),30000)
  im.onload=()=>finish(true)
  im.onerror=()=>finish(false)
  im.src=url
 })
}
function trim30(limit=8){
 for(const [track,release] of pool30){
  if(pool30.size<=limit)break
  if(track.paused){pool30.delete(track);release()}
 }
}
function audio20(url){
 let media=null,cursor=0,blob32=null,fetch32=null,loading32=null
 // A server without byte ranges can silently reset a nonzero voice seek to zero.
 // Only dialogue banks use this path. Release their URLs with the audio LRU.
 async function cue32(s){
  // A released bank can retain a later playhead while its new URL loads.
  cursor=s
  if(s>0&&url.startsWith('assets/')&&location.protocol!=='file:'&&!blob32){
   fetch32=new AbortController()
   const signal=fetch32.signal
   const r=await fetch(url,{signal})
   if(!r.ok)throw Error('Voice unavailable')
   const data=await r.blob()
   if(signal.aborted)return
   blob32=URL.createObjectURL(data)
   cursor=0
   if(media)media.src=blob32
   fetch32=null
  }
  open().currentTime=s
 }
 function release(){
  cursor=media.ended?0:media.currentTime
  media.removeAttribute('src');media.load();media=null
  if(blob32){URL.revokeObjectURL(blob32);blob32=null}
 }
 const settings={loop:false,volume:1,muted:false,playbackRate:1,preservesPitch:true}
 function open(){
  if(!media){
   media=new Audio();media.preload='none';Object.assign(media,settings);media.src=blob32||url
   if(cursor)media.currentTime=cursor
  }
  pool30.delete(track);trim30(7);pool30.set(track,release)
  return media
 }
 const track={
  cue32(s){return loading32=cue32(s)},
  async play(){
   const pending=loading32
   if(pending){await pending;if(pending!==loading32)return;loading32=null}
   return open().play()
  },
  pause(){media?.pause()},
  cancel32(){fetch32?.abort();fetch32=null;loading32=null;media?.pause()},
  get paused(){return !media||media.paused},get error(){return media?.error},
  get ended(){return media?.ended||false},get duration(){return media?.duration||0},
  get currentTime(){return media?.currentTime??cursor},
  set currentTime(v){cursor=v;if(media||v)open().currentTime=v}
 }
 for(let key of Object.keys(settings))Object.defineProperty(track,key,{
  get(){return settings[key]},set(v){settings[key]=v;if(media)media[key]=v}
 })
 return track
}
const $=q=>document.querySelector(q),cv=$('canvas');let c=cv.getContext('2d');const bg=new Image,pink='#ff639a',gold='#ffda76',aqua='#62fff0',dark='#080c23'
let mode='boot',t=0,x=60,dest=60,dir=1,stage=0,route='',loot=false,kit=2,party=[],enemy,active,anim,fx=true,ac,keys={},finish,notice='',boost=0
function beep(f=560,d=.08,end=f/2){if(!fx||!window.AudioContext)return;context();let o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,ac.currentTime+d);g.gain.value=.036;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(g).connect(mixer);o.start();o.stop(ac.currentTime+d)}
$('#sound').onclick=e=>{fx=!fx;balanceFX70();e.target.textContent=fx?'FX ON':'FX OFF';beep()}
// Keep the interaction, destination and crew in reach. Secondary actions
// retain their existing callbacks and hotkeys. Rebuild on a change of location.
function fieldBar72(title,msg,actions,expanded=false){
 const primary=[],extra=[]
 actions.forEach((a,i)=>{
  if(i&&['Formation','Night Post','Jobs','Notes','Crown · R','Saves'].includes(a[0]))extra.push(a)
  else primary.push(a)
 })
 const more=[expanded?'Less':'More',()=>fieldBar72(title,msg,actions,!expanded)]
 const rows=expanded?[...primary,more,...extra]:[...primary,more]
 ui(title,msg,...rows)
 const berth=primary.findIndex(a=>a[0]==='Quarters')
 if(berth>=0&&known67().some(k=>ready22(k)&&!flags['bond22_'+k])){
  const button=$('nav').children[berth]
  button.classList.add('dispatch64')
  button.title='A new crew scene is ready'
  button.setAttribute('aria-label','Quarters • New crew scene ready')
 }
 const toggle=$('nav').children[primary.length]
 toggle.setAttribute('aria-expanded',String(expanded))
 toggle.title=extra.map(a=>a[0]).join(' • ')
 if(expanded)$('nav').scrollTop=$('nav').scrollHeight
}
function ui(title,msg,...opts){$('b').style.color='';document.body.dataset.screen=mode;document.body.dataset.mother=flags.mother29&&!inTitle()?'yes':'no';
 if(mode==='title'||mode==='walk'){
  $('#open25').style.visibility=mode==='walk'&&tour21?'hidden':'visible'
  $('#open25').textContent=mode==='title'?'◆ FIELD FILES · V':names24[lead25()]+' · Q  /  FIELD · V'
 }
 $('#assist31').textContent=mode==='title'?'Simulations · ?':'Assist · ?'
 $('#keys').textContent=mode==='battle'?'← → Target   /   L Log':mode==='talk'?'Enter Next   /   I History':mode==='walk'&&first64()?'Move • WASD   Interact • E   Map • M':mode==='walk'?'Q Lead   M Map   V Field   K Skills':mode==='title'?'R40B.2   /   NIGHT WATCH':'GHOST CIRCUIT   /   07'
 $('#deck31').hidden=!!tour21
 $('b').textContent=title;$('p').textContent=msg;$('nav').replaceChildren();layoutButtons16(opts);opts.forEach(([label,fn],i)=>{let b=document.createElement('button');b.textContent=(mode==='title'&&i===9?'':i<10?((i+1)%10)+' ':'')+label;if(String(label).includes('CALL HOME')||label==='Chapter VII')b.className='home29';if(label==='Dispatch'||label.startsWith('Track '))b.className='dispatch64';b.disabled=!fn;b.onclick=()=>{
  if(!(mode==='ark29'&&['story','fare68','remember'].includes(page29)))beep()
  fn()
 };$('nav').append(b)})}
onkeydown=e=>{
 if(!document.querySelector('dialog[open]')){
  if(mode==='title'&&e.key==='Escape'&&screen64!=='home'){e.preventDefault();title();return}
  if(mode==='title'&&e.target.matches('button:focus-visible')&&['Enter',' '].includes(e.key))return
  if(mode==='walk'&&first64()&&!e.repeat&&e.key.toLowerCase()==='g'&&e.shiftKey){e.preventDefault();dispatch64();return}
  if(mode==='map'&&first64()&&e.key==='Escape'){e.preventDefault();walk();return}
 }
 if(!document.querySelector('dialog[open]')){
  if(on48()&& (e.repeat||key48(e.key.toLowerCase()))){e.preventDefault();return}
  if(mode==='echo47'&&(e.repeat||key47(e.key.toLowerCase()))){e.preventDefault();return}
  if(mode==='vespers46'&&(e.repeat||key46(e.key.toLowerCase()))){e.preventDefault();return}
  if(mode==='burrow45'&&(e.repeat||key45(e.key.toLowerCase()))){e.preventDefault();return}
  if(mode==='civic44'&& (e.repeat||key44(e.key.toLowerCase()))){e.preventDefault();return}
  if(mode==='coach43'&&(e.repeat||steer43(e.key.toLowerCase()))){e.preventDefault();return}
  if(mode==='archive43'&&e.key==='Escape'){walk();return}
 }
 if(aboard291()&&steer291(e))return
 if(mode==='call29'||mode==='ark29'){
  if(!e.repeat){
   let k=e.key.toLowerCase()
   if(k==='enter'||k===' '||k==='e'||+k){e.preventDefault();$('nav').children[+k?+k-1:0]?.click()}
   if(k==='escape'&&mode==='ark29'&&page29==='map')map29()
  }
  return
 }
 if(forge24.open){
  if(!e.repeat&&e.key.toLowerCase()==='g')forge24.close()
  return
 }
 if(tree24.open){
  if(!e.repeat&&e.key.toLowerCase()==='g')return armory24(hero24)
  if(e.key.toLowerCase()==='k'&&!e.repeat)tree24.close()
  return
 }
 if(!document.querySelector('dialog[open]')&&!e.repeat){
  if(mode==='crown27'&&key27(e)){e.preventDefault();return}
  if(!e.shiftKey&&e.key.toLowerCase()==='r'&&!e.repeat&&(mode==='title'||mode==='walk'&&metro())&&!tour21){e.preventDefault();return open27()}
  if(e.shiftKey&&e.key.toLowerCase()==='b'&&['title','walk','field25','crew'].includes(mode)&&!tour21){e.preventDefault();return enter26()}
  if(mode==='bay26'&&key26(e.key.toLowerCase())){e.preventDefault();return}
  if(e.shiftKey&&e.key.toLowerCase()==='m'&&['title','walk','field25'].includes(mode)&&!tour21){e.preventDefault();return openG25()}
  if(mode==='med25'&&keyG25(e.key.toLowerCase())){e.preventDefault();return}
  if(e.shiftKey&&e.key.toLowerCase()==='r'&&['title','walk','field25'].includes(mode)&&!tour21){e.preventDefault();return openF25()}
  if(mode==='rite25'&&keyF25(e.key.toLowerCase())){e.preventDefault();return}
  if(e.key.toLowerCase()==='o'&&['title','walk','field25'].includes(mode)&&!tour21)return openK25()
  if(mode==='hive25'&&keyK25(e.key.toLowerCase())){e.preventDefault();return}
  if(e.key.toLowerCase()==='x'&&['title','walk','field25'].includes(mode)&&!tour21)return openA25()
  if(mode==='siege25'&&keyA25(e.key.toLowerCase())){e.preventDefault();return}
  if(e.key.toLowerCase()==='z'&&['title','walk','field25'].includes(mode)&&!tour21)return openP25()
  if(mode==='psy25'&&keyP25(e.key.toLowerCase())){e.preventDefault();return}
  if(e.key.toLowerCase()==='b'&&['title','walk','field25'].includes(mode)&&!tour21)return openW25()
  if(mode==='wire25'&&keyW25(e.key.toLowerCase())){e.preventDefault();return}
  if(e.key.toLowerCase()==='v'&&['title','walk'].includes(mode)&&!tour21)return open25()
  if(e.key.toLowerCase()==='q'&&mode==='walk'&&!tour21)return cycle25()
  if(mode==='field25'&&['Escape','v'].includes(e.key))return lab25.home?title():walk()
  if(e.key.toLowerCase()==='y'&&['title','walk','crew'].includes(mode))return huntsH()
  if(e.key==='Escape'&&mode==='introD')return endD(false)
  if(e.key==='Escape'&&['hunts','lairH','briefH','lostH','wonH'].includes(mode))return mode==='hunts'?closeH():boardH()
  if(e.key.toLowerCase()==='g'&&['title','walk'].includes(mode))return armory24()
  if(e.key.toLowerCase()==='k'&&['title','walk','crew'].includes(mode))return open24(mode==='crew'&&tab==='Crew'?members()[sel].i:0)
  if(lab24&&e.key==='Escape'&&!casting)return exit24()
 }
 if(mix23.open){if(e.key.toLowerCase()==='i'&&!e.repeat)mix23.close();return}
 if(e.key.toLowerCase()==='i'&&!e.repeat&&!document.querySelector('dialog[open]'))return openMix23()
 if(!e.repeat&&!document.querySelector('dialog[open]')){
  if(e.key.toLowerCase()==='p'&&['title','walk'].includes(mode)&&!tour21)return open22()
  if(e.key==='Escape'&&['deck22','chess22'].includes(mode))return mode==='deck22'&&room22===-1?leave22():deck22()
 }
 if(notes21.open){if(e.key.toLowerCase()==='n'&&!e.repeat)close21();return}
 if(!document.querySelector('dialog[open]')&&!e.repeat&&e.key.toLowerCase()==='n'){
  if(mode==='title')return tourStart21()
  if(mode==='walk')return log21()
 }
 if(tour21&&mode==='walk'&&['c','m','r','escape'].includes(e.key.toLowerCase())){if(!e.repeat)log21();return}

 if(ringE.open){
  if(/^[1-6]$/.test(e.key)&&!e.repeat){e.preventDefault();enterE(+e.key-1)}
  return
 }
 if(mode==='title'&&!document.querySelector('dialog[open]')&&e.key.toLowerCase()==='h'&&!e.repeat){labE();return}
 if(screenD.open){
  if(e.repeat){e.preventDefault();return}
  if(/^[1-8]$/.test(e.key)){e.preventDefault();$('#listD').children[+e.key-1].click()}
  else if(e.key==='Enter'&&offerD&&!e.target.matches('#backD,.speedC')){e.preventDefault();fireD()}
  return
 }
 if(!document.querySelector('dialog[open]')&&e.key.toLowerCase()==='j'&&!e.repeat){menuD();return}
 if(sigPanel.open||sigLab.open){
  if(e.repeat){e.preventDefault();return}
  if(sigLab.open&&/^[1-8]$/.test(e.key)){e.preventDefault();playC(+e.key-1)}
  else if(sigPanel.open&&e.key==='Enter'&&planC&&!e.target.matches('.speedC,#sigBack')){e.preventDefault();confirmC()}
  return
 }
 if(!log20.open&&!farePanel.open&&e.key.toLowerCase()==='u'&&!e.repeat){if(mode==='title')labC();else previewC();return}
 if(farePanel.open){
 if(e.repeat){e.preventDefault();return}
 if(e.key==='Enter'&&offerB&&e.target!==$('#backB')){e.preventDefault();confirmB()}
 return}
 if(!log20.open&&mode==='battle'&&firstB&&e.key.toLowerCase()==='b'){if(!e.repeat)previewB();return}
 if(log20.open){if(e.key.toLowerCase()==='l'&&!e.repeat)log20.close();return}
if(!e.repeat&&e.key.toLowerCase()==='l'&&(mode==='battle'||mode==='walk'&&events20.length)){open20();return}
if(mode==='title'&&!e.repeat&&e.key==='0'){practice20();return}if(e.target===gain18&&e.key.startsWith('Arrow'))return;let k=e.key.toLowerCase();if(mode==='opening'&&['escape',' ','p'].includes(k)){e.preventDefault();if(!e.repeat)k==='escape'?finish19():pause19();return}if(e.target===expand16&&(k===' '||k==='enter')&&e.target.matches(':focus-visible'))return;if(k==='r'&&mode==='walk'&&pier15()){if(!e.repeat)shift15();return}if(['enter',' ','arrowleft','arrowright','arrowup','arrowdown'].includes(k))e.preventDefault();if(mode==='gallery'&&k==='t'){if(!e.repeat)$('#music').click();return}if(inTitle()&&k==='t'){if(!e.repeat)toggleNight();return}if(mode==='gallery'&&['arrowright','arrowleft','escape'].includes(k)){if(!e.repeat)k==='escape'?title():selectHero(gallery+(k==='arrowright'?1:-1));return}
if(mode==='battle'&&active&&['arrowleft','arrowright','t'].includes(k)){if(!e.repeat)cycle(k==='arrowleft'?-1:1);return}if(!e.repeat&&k==='c'&&mode==='walk'){crew();return}
if((mode==='vista33'||mode==='fare49')&&k==='escape')return walk()
if(mode==='battle'&&active&&k==='escape'){commands(active);return}
if(k==='0'&&mode==='walk'&&!e.repeat){$('nav').children[9]?.click();return}if(k==='0'&&mode==='vault'){$('nav').children[9]?.click();return}if(k==='0'&&mode==='transit'){$('nav').children[9]?.click();return}if(k==='0'&&mode==='battle'){$('nav').children[9]?.click();return}
if(mode==='vault'&&k==='escape'){home14?title():walk();return}if(mode==='module'&&k==='escape'){openMenu('Gear',sel);return}if(mode==='crew'&&tab==='Gear'&&k==='g'){if(!e.repeat)tune14();return}if(mode==='crew'){
if(k==='escape'||k==='c'){if(!e.repeat)walk();return}
if(k==='arrowleft'||k==='arrowright'){openMenu(tab,sel+(k==='arrowright'?1:-1));return}
if(k==='arrowup'||k==='arrowdown'){openMenu(tabs[(tabs.indexOf(tab)+(k==='arrowup'?5:1))%6]);return}
if(k==='0'){$('nav').children[9]?.click();return}}
keys[k]=true;if(k==='m'&&!e.repeat){if(mode==='map')walk();else if(mode==='walk')showMap()}if(e.repeat)return;if(k==='enter'||k===' '||k==='e'){if(mode==='walk')interact();else $('nav button')?.click()}else if(+k)$('nav').children[+k-1]?.click()}
onkeyup=e=>keys[e.key.toLowerCase()]=false;onblur=()=>keys={}
function title(){silence();stopScore70();trim30(2);clearFrames30();current=-1;mode='title';playNight();home64()}
