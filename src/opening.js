// Thirty years of silence. Music time drives the edit, even while muted.
const art19=new Image,mark19=new Image,theme19=audio20('{{assets/score19.mp3}}')
stage30(art19,'{{assets/film19.webp}}')
stage30(mark19,'{{assets/logo19.webp}}')
const cuts19=[0,6.9,13.85,20.8,28.35,29.72,36]
const captions19=[
 ['SELENE    /    THIRTY YEARS AGO','The last ship left Pier Nine.'],
 ['EVACUATION    /    GATE 09','6,204 passengers were still waiting.'],
 ['FLIGHT RECORDER    /    SIGNAL LOST','For thirty years, nobody heard a thing.'],
 ['CAB SEVEN    /    TONIGHT','Then every one of them called the same taxi.']
]
let film19=null
function begin19(after){
 silence();quietNight();stopScore70()
 mode='opening';film19={after,stamp:performance.now(),time:0,stall:0,free:false,paused:false}
 theme19.currentTime=0;theme19.volume=.67*opts23.music;theme19.muted=!music
 resume19()
 ui('PIER NINE   /   PROLOGUE','',['Skip',finish19],['Pause',pause19])
}
function resume19(){
 const f=film19
 f.stamp=performance.now()
 if(!f.free)theme19.play().catch(()=>{if(f===film19&&!f.paused)f.free=true})
}
function pause19(){
 const f=film19
 if(!f)return
 f.paused=!f.paused
 if(f.paused)theme19.pause();else resume19()
 $('nav').lastChild.textContent=f.paused?'2 Resume':'2 Pause'
}
function finish19(){
 if(!film19)return
 const next=film19.after;film19=null;theme19.pause();theme19.currentTime=0;next()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&film19&&!film19.paused)pause19()})
$('#cinema19').onclick=e=>{e.currentTarget.blur();if(mode==='title')begin19(title)}
function reel19(){
 const f=film19,now=performance.now()
 if(!f.paused){
  if(f.free)f.time+=(now-f.stamp)/1000
  else{
   const nowTime=theme19.currentTime
   f.stall=nowTime>f.time?0:f.stall+Math.min(.1,(now-f.stamp)/1000)
   f.time=nowTime
   if(f.stall>3){theme19.pause();f.free=true}
  }
  f.stamp=now
 }
 if(f.time>=35.98||theme19.ended){finish19();return}
 paint19(f.time)
}
function paint19(s){
 s=clamp(s,0,35.999)
 let seg=cuts19.findIndex(a=>a>s)-1
 let u=s-cuts19[seg],q=u/(cuts19[seg+1]-cuts19[seg]),r=reduce?0:s
 const fade=x=>clamp(x,0,1),smooth=x=>x*x*(3-2*x)
 c.save();rect(-margin16,0,cv.width,270,'#010314')
 if(seg<4){
  const f=reduce?.5:smooth(q),w=cv.width+2+Math.round((seg%2?1-f:f)*52),h=Math.ceil(w*9/16)
  let x=-margin16+Math.round((cv.width-w)*[.66,.27,.5,.57][seg]),y=Math.round((270-h)*[.32,.68,.17,.44][seg])
  c.imageSmoothingEnabled=true
  c.drawImage(art19,seg%2*836+4,Math.floor(seg/2)*470+4,828,462,x,y,w,h)
  c.imageSmoothingEnabled=false
  function light(a,b,size,col){
   let px=x+a*w,py=y+b*h
   const g=c.createRadialGradient(px,py,0,px,py,size)
   g.addColorStop(0,col);g.addColorStop(1,'#00000000')
   c.save();c.globalCompositeOperation='lighter';rect(px-size,py-size,size*2,size*2,g);c.restore()
  }
  if(seg===0){
   light(.66,.31,43+9*Math.sin(r*2),'#ff924b89')
   for(let i=0;i<58;i++)rect((i*79+r*(i%3+1))%cv.width-margin16,(i*37)%137,1,1,i%2?'#ecffffab':'#87ebff88')
   if(!reduce)for(let i=0;i<3;i++){let a=(u*105+173*i)%770-90,b=120-i*32-a*.12;rect(a,b,3,1,'#ffffff');rect(a-14,b,14,1,'#98faff66')}
  }
  if(seg===1||seg===3){
   if(seg===1)for(let [a,b] of [[.087,.17],[.42,.38],[.97,.24]])light(a,b,20+10*Math.sin(r*4),'#ff5316bc')
   if(!reduce)for(let i=0;i<128;i++){
    let j=(i*47+r*(125+i%9*24))%270,l=(i*71+540-j*.14)%cv.width-margin16
    if(seg===1||l<86&&j<160)rect(l,j,1,3+i%7,'#acebff72')
   }
   if(seg===3)light(.865,.39,13+5*Math.cos(r*12),'#4feaff77')
  }
  if(seg===2){
   let cx=x+w*.503,cy=y+h*.13
   light(.503,.13,43+18*Math.sin(r*4),'#ff164fb2')
   for(let i=0;i<4;i++){let a=(r*.42+i*.25)%1;ring(cx,cy,12+a*a*408,'rgba(82,241,255,'+(.52*(1-a))+')',1,.37)}
  }
  const g=c.createLinearGradient(0,155,0,260)
  g.addColorStop(0,'#03071a00');g.addColorStop(1,'#010416fa');rect(-margin16,155,cv.width,115,g)
  c.globalAlpha=fade((u-.4)*2)*fade((1-q)*6)
  txt(captions19[seg][0],240,208,9,aqua)
  txt(captions19[seg][1],240,229,14,'#ffffff')
  c.globalAlpha=1;rect(-margin16,0,cv.width,270,'rgba(1,3,16,'+(1-Math.min(fade(u*1.6),fade((1-q)*10)))+')')
 }else{
  let age=s-29.72
  if(!reduce)for(let i=0;i<156;i++){
   let a=i*2.4,d=12+(i*17+r*(4+i%9))%265+Math.max(0,1-Math.abs(age)*1.25)*50
   let x=240+Math.cos(a)*d,y=135+Math.sin(a)*d*.65
   rect(x,y,1+i%2,1,i%3?'#7afeff9e':'#ff568ca0')
  }
  if(age<0){
   const width=5+450*smooth(q)
   rect(240-width/2,135,width,1,aqua);rect(239,135-18*q,2,36*q,'#fff')
  }else{
   let v=reduce?0:(1-fade(age*2.8))**3
   let width=410+Math.round(v*58),height=Math.round(width*.563)
   c.save();c.translate(240,133);c.globalCompositeOperation='lighter';c.imageSmoothingEnabled=true
   c.drawImage(mark19,-width/2,-height/2,width,height)
   if(!reduce){
    let sx=-230+age*175
    for(let j=0;j<7;j++){
     let a=sx+j*4,b=9*Math.sin(j*Math.PI/7)
     rect(a-b,0,2*b,1,'#e1ffff99');rect(a,-b,1,b*2,'#e2fcff99')
    }
    rect(-240-margin16,-135,cv.width,270,'rgba(166,238,255,'+(v*.8)+')')
    for(let i=0;i<4;i++)ring(0,0,(age*240+i*34)%900,'rgba(64,201,255,'+(.4*fade(1-age))+')',2,.66)
   }
   c.restore()
   rect(-margin16,0,cv.width,270,'rgba(1,3,16,'+fade((s-35)*1.12)+')')
  }
 }
 rect(-margin16,0,cv.width,10,'#01030c');rect(-margin16,258,cv.width,12,'#01030c')
 rect(-margin16,269,s*cv.width/36,1,'#53dedb')
 c.restore()
}
