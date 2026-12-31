// Directors' beat sheet. Jobs are assigned from the subtitle and speaker so
// the same performance survives replay, translated punctuation and skipped lines.
function score39(s){
 const line=s.msg||''
 if(/impound|taxi|rook|parking inspector|two credits|passenger seat/i.test(line)&&s.chess)return 'chess'
 if(/\bcups?\b|\btea\b|kettle|visitor|03:1/i.test(line))return 'tea'
 if(/stamp|star on|ink|ticket|pier nine|eleven minutes|my turn|yellow star/i.test(line))return 'pier'
 if(/knee|distress|hatching rhythm|knocking|salvo|nurser|ammunition|gate shut|twelve thousand|my platoon|lifted your foot/i.test(line))return 'war'
 if(/prayer|organ|wiring|worship|gods|circuit|confession/i.test(line))return 'rite'
 if(/my mother|mum|my daughter|porch light|home|alone|family/i.test(line))return 'home'
 if(/garden|plant|roots|orchard|seed|autumn|bloom/i.test(line))return 'seed'
 return ''
}
function ease39(v){let u=clamp(v,0,1);return u*u*(3-2*u)}
function age39(s){
 if(reduce)return 3
 if(s.status==='LOADING')return 0
 return Math.max(0,t-(s.live39??s.born))
}
function cue39(s){
 const u=age39(s)
 if(reduce)return 0
 return ease39((u-.28)/.63)*(1-ease39((u-2.4)/1.4))
}
function act39(k,s,lead,d){
 if(reduce)return
 const beat=s.direction39||score39(s)
 const u=age39(s),v=cue39(s),delay=lead?0:.42
 const arc=(at,len)=>Math.sin(Math.PI*clamp((u-at-delay)/len,0,1))**2
 if(beat==='war'){
  if(k===5){
   const j=arc(.15,.27)+.65*arc(.54,.27)+.38*arc(.93,.27)
   c.translate(d*2*j,4*j+6*arc(1.18,2));c.rotate(-d*.044*arc(1.12,2))
  }else if(k===4){c.translate(-d*8*arc(.3,2),-3*arc(.6,.9));c.rotate(d*.065*arc(.65,1.7))}
 }else if(beat==='pier'&&k===2){
  c.translate(-d*9*v,7*arc(.2,1.6));c.rotate(-d*.05*arc(.38,1.64))
 }else if(beat==='home'||beat==='tea'){
  let bow=arc(.27,1.6)
  c.translate(-d*(lead?4:11)*v,k===3?10*bow:5*bow)
  c.rotate(d*(k===3?.105:.045)*bow)
 }else if(beat==='rite'&&k===1){
  c.translate(0,-7*v);c.rotate(d*.038*arc(.25,2))
 }else if(beat==='seed'&&k===4){
  c.translate(-d*6*v,6*arc(.28,1.25))
 }else if(k===15){
  let click=arc(.12,.32)+arc(.52,.28)
  c.translate(3*d*click,3*click)
 }
}
function token39(s){
 if(!s.partner||!s.direction39||s.chess)return
 const u=age39(s),r=reduce?1:ease39((u-.18)/.56),v=reduce?0:cue39(s)
 if(!r)return
 const beat=s.direction39,ink=beat==='war'?pink:beat==='rite'?gold:aqua
 c.save();c.translate(240,Math.round(90+8*(1-r)-4*v))
 c.globalAlpha*=r*.94
 const panel=()=>{rect(-35,-20,70,40,'#05091be6');rect(-35,-21,70,1,ink);rect(-35,20,70,1,ink)}
 if(beat==='pier'){
  c.rotate(-.13+.18*v)
  rect(-26,-15,52,30,'#402348');rect(-24,-13,48,26,'#ffe2a0')
  for(let j=0;j<8;j++)rect(7+j*2,-10,1,j%2?16:20,dark)
  txt('09',-10,6,16,dark)
  if(u>.94){
   c.rotate(.28)
   ring(-5,0,15,'#c63367',2)
   txt('★',-5,5,14,'#c63367')
  }
 }else if(beat==='war'){
  panel()
  let time=reduce?1.15:u%3.4
  for(let i=0;i<3;i++){
   const j=clamp((time-i*.39)/.38,0,1)
   rect(-19+i*16,-6,6,12,j>0?gold:'#515471')
   if(j>0&&j<1)ring(-16+i*16,0,4+j*12,'#ffb56b',1)
  }
  beam(-25,13,25,13,1,ink)
 }else if(beat==='tea'){
  panel()
  for(let j=0;j<2;j++){
   let x=j?13:-13
   const col=j&&u<1.55?'#566080':gold
   ring(x+7,4,4,col,2);rect(x-6,-1,13,11,col);rect(x-9,12,19,1,aqua)
   if(col===gold)for(let z=0;z<3;z++)rect(x+Math.sin(3*u+z)*3,-4-(z*4+u*5)%12,2,3,'#efffffad')
  }
 }else if(beat==='home'){
  panel()
  for(let i=-3;i<=3;i++){
   let h=5+(i*19+42)%12
   rect(i*8-3,13-h,7,h,'#3c4672')
   for(let j=0;j<3;j++)if((j+i)%2)rect(i*8-1,10-j*3,2,1,'#97cfff')
  }
  if(u>.77){glowC(0,4,14,gold,.65);rect(-2,2,4,7,gold)}
 }else if(beat==='rite'){
  for(let j=0;j<4;j++){
   const a=u*.46+j*Math.PI/2
   beam(Math.sin(a)*12,Math.cos(a)*12,Math.sin(a)*26,Math.cos(a)*26,2,gold)
  }
  ring(0,0,18,gold,1);ring(0,0,12,aqua,1);rect(-2,-2,5,5,'white')
 }else if(beat==='seed'){
  const h=29*ease39(u/1.8)
  beam(0,17,0,17-h,2,'#b5ff9a')
  for(let j of [-1,1])for(let i=0;i<6;i++){
   let w=clamp(h-i*3,0,6)
   rect(j*i*2-w/2,12-h*.4-i*2,w,w,'#84efaa')
  }
  if(h>20)ring(0,17-h,3,'#ffdb84',2)
 }
 c.restore()
}

// A single ship reader for otherwise silent transcripts. The reader never
// takes a role's existing cue. Disable it separately from cast dialogue.
const relay39=new Map()
function register39(bank,rows,gains,levels){
 masters38.set(bank,gains)
 levels17.set(bank,levels)
 for(const [n,m,a,b] of rows){
  const key=key18(n,m)
  if(!cueIndex18.has(key)&&!repliesD.has(n+'|'+m))relay39.set(key,[bank,a,b])
 }
}
function read39(name,msg){
 const cue=relay39.get(key18(name,msg))
 if(!voices||!cue||!opts23.reader)return false
 if(mode==='talk'&&shot17)shot17.reader39=true
 clip7(...cue)
 return true
}
function shipReader39(){
 const b=document.createElement('button')
 const paint=()=>{b.textContent='Ship reader  '+(opts23.reader?'ON':'OFF');b.setAttribute('aria-pressed',String(opts23.reader))}
 b.onclick=()=>{
  opts23.reader=!opts23.reader;save23();paint()
  if(mode==='talk'&&shot17?.reader39&&!opts23.reader){
   silence();paused23=null;shot17.hadAudio=false;setStatus23(shot17,'TEXT')
  }
 }
 paint();$('#sliders23').append(b)
}
// The press is in the room with them. Act out the exchange before the rescue.
function bayShot39(w){
 const s=w.performance39
 if(!s)return
 const age=age39(s),u=reduce?0:t
 const steel=s.name==='CROWN',kit=s.name==='KIT',right=s.name==='BRIGGS'
 const x=right?349:132,other=right?122:354
 const col=steel?pink:kit?gold:tones17[id17(s.name)]||aqua
 rect(0,0,480,270,'#01041891')
 for(let j=0;j<3;j++){
  const px=194+j*39,y=reduce?58:40+Math.round(13*Math.sin(u*1.4+j))
  rect(px,0,11,y,'#748094');rect(px+2,0,3,y,'#d6ebf3')
  rect(px-9,y,29,11,'#391f29')
  for(let g=0;g<3;g++)beam(px-8+g*9,y+9,px-3+g*9,y+1,4,amber26)
 }
 if(!reduce)for(let j=0;j<17;j++){
  const a=(j*.37+u*.57)%1,xx=223+Math.cos(j)*a*47,yy=64+a*a*152
  beam(xx,yy,xx+1,yy+3,a>.8?1:2,j%2?gold:amber26)
 }
 function player(name,x,lead){
  c.save()
  if(!lead)c.globalAlpha=.65
  if(name==='KIT'){
   const y=75+Math.round(Math.sin(u*2)*2)
   rect(x-79,y-3,158,158,'#050a19')
   faceG25(5,x-76,y,152)
   rect(x-76,y,152,2,amber26);rect(x-76,y+150,152,2,amber26)
   traceG25(x-68,y+127,136,aqua,u,false)
  }else if(name==='CROWN'){
   rect(x-97,85,194,100,'#170d20')
   txt('CROWN',x,128,23,pink)
   for(let j=-11;j<=11;j++){
    let h=4+(lead?level32():1)*Math.abs(Math.sin(u*10+j*.9))
    rect(x+j*6,153-h,3,h*2,pink)
   }
  }else{
   const side=x>240?1:0
   c.translate(x-240*.84,24);c.scale(.84,.85)
   face17(name,side,lead,s,lead?level32():0)
  }
  c.restore()
  txt(name,x,258,12,lead?col:'#acbada')
 }
 rect(0,237,480,33,'#070c20')
 player(s.listener,other,false);player(s.name,x,true)
 rect(0,0,480,23,'#070c20')
 txt('BAY 13   /   RECOVERY PRESS',11,15,10,gold,'left')
 txt((s.reader39?'SHIP READER   ':'')+s.index+' / '+s.total,467,15,10,col,'right')
 if(!reduce&&age<.36)rect(0,23,480,214,'rgba(3,9,24,'+(.5*(1-age/.36))+')')
}
function arkMemory39(){
 const msg=$('p').textContent
 if(!/alone|remember|last verse|sing it|woman who stayed|scared|All of you/i.test(msg))return
 const age=reduce?4:Math.max(0,t-age29),v=reduce?0:t
 const x=lines291[msg]?.[2]==='V'?379:102
 c.save()
 c.globalAlpha=ease39(age/.72)*.9
 const fade=msg.includes('leaving')?1-ease39((age-3)/1.7):1
 rect(x-23,81,46,78,'#13152a');rect(x-21,83,42,76,'#070817')
 glowC(x,117,48,gold,.24*fade)
 rect(x-18,88,Math.max(2,36*fade),69,'#faba6977')
 rect(x-20,157,40,2,gold)
 for(let j=0;j<8;j++){
  let a=j*Math.PI/4+v*.12
  let dx=Math.cos(a)*49,dy=Math.sin(a)*53
  if(age>j*.18)ring(x+dx,120+dy,2+j%2,gold,1)
 }
 c.restore()
}
