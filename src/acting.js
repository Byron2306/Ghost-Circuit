// Portrait-space effects use the unmirrored 276px atlas coordinates.
// Keep listening beats separate from the speaking actor's amplitude.
function act32(k,w,h,s,lead,level,blink){
 if(reduce||k>5&&k!==15)return
 const age=Math.max(0,t-s.born),a=lead?level/9:0,ink=tones17[k]
 c.save();c.translate(-w/2,-h);c.scale(w/276,w/276)
 const pulse=(x,y,r,color)=>{
  ring(x,y,r+2,color+'48',3);ring(x,y,r,color+'bb',1)
  rect(x-1,y-1,3,3,'#ffffff')
 }
 if(k===0){
  // Vex's implant spools up in three steps before it sweeps the room.
  for(let j=0;j<3;j++){
   let y=70+9*j,r=age*6-j
   if(r>0)beam(153+j*4,y+7,153+j*4+22*Math.min(1,r),y+7-9*Math.min(1,r),2,lead?'#bbffff':'#409cae')
  }
  if(!blink&&lead&&age<1.25){
   let x=134-62*age,y=121
   beam(133,y,x,y,1,'#63faff88');rect(x,y-5,1,11,aqua)
  }
 }else if(k===1){
  const x=239,y=107
  pulse(x,y,8+4*a,gold)
  for(let j=0;j<6;j++){
   let u=t*.95+j*Math.PI/3,r=22+5*a
   let X=x+r*Math.cos(u),Y=y+r*Math.sin(u)
   beam(X,Y,X+5*Math.cos(u),Y+5*Math.sin(u),2,gold)
   rect(X-1,Y-1,3,3,'#fffadb')
  }
 }else if(k===2){
  // A constellation closes around the palm when Senna speaks.
  let x=231,y=158,r=38+4*Math.sin(t*2)-a*6
  for(let j=0;j<5;j++){
   let u=t*.52+j*1.257,v=u+2.514,X=x+Math.cos(u)*r,Y=y+Math.sin(u)*r
   beam(X,Y,x+Math.cos(v)*r,y+Math.sin(v)*r,1,'#f6caff77')
   rect(X-2,Y-2,4,4,'#fff4ff')
  }
  if(!blink)pulse(177,58,6+4*a,ink)
 }else if(k===3){
  pulse(181,20,8+a*6,gold)
  // The visor shutters actually occlude the eyes. Look sideways at the inspector.
  if(!blink){
   let shock=s.beat==='alarm'||s.name==='INSPECTOR'
   let suspicious=s.beat==='ask'||/charged|passenger|city/i.test(s.msg)
   if(shock||suspicious||s.beat==='quiet'){
    c.save();c.translate(176,126);c.rotate(.20)
    c.fillStyle='#040619';c.beginPath();c.ellipse(0,0,45,23,0,0,Math.PI*2);c.fill()
    for(let j of [-1,1]){
     let x=j*22
     rect(x-14,-18,28,36,'#040619')
     if(shock){
      ring(x,0,13+a*3,aqua,4,1.15);rect(x-2,-3,6,7,'#fff')
     }else{
      let y=suspicious?j*4:5
      beam(x-10,y-2*j,x+10,y+2*j,7,aqua)
      beam(x-9,y-2*j,x+9,y+2*j,2,'#fff')
     }
    }
    c.restore()
   }
  }
 }else if(k===4){
  for(let j=0;j<12;j++){
   let u=(j*.373+t*.38)%1
   rect(93+61*Math.cos(j*9+u),189-u*120,2+j%3,2+j%3,ink+(u>.8?'47':'bc'))
  }
  if(!blink)pulse(196,106,5+a*5,'#ffad31')
 }else if(k===5){
  const u=(Math.sin(t*2.6)+1)*.5
  if(!blink)beam(164+u*41,86+u*10,171+u*41,88+u*10,4,'#ecffff')
  pulse(108,26,6+4*a,aqua)
  for(let j=0;j<4;j++)rect(222+j*5,197+j,3,-4-(j%3+1)*a*4,aqua)
 }else if(k===15){
  for(let j=0;j<9;j++){
   let u=(age*.82+j*.11)%1
   let x=36+Math.sin(j+u*4)*13,y=205-u*69
   beam(x,y,x-2,y-5,2,u<.4?gold:'#a0ddff66')
  }
 }
 c.restore()
}
function blocking32(s,k,lead,d){
 if(reduce)return
 const u=Math.max(0,t-s.born)
 const beat=(delay,duration)=>Math.sin(Math.PI*Math.min(1,Math.max(0,(u-delay)/duration)))**2
 let jump=0,tilt=0
 if(k===3){
  if(s.beat==='alarm'){
   jump=13*beat(.04,.45)+8*beat(.72,.6)+13*beat(2.65,.65)
   tilt=.09*Math.sin(u*17)*Math.min(1,jump/8)
  }else if(/city|inspector|charged/i.test(s.msg)){
   tilt=.11*beat(.35,1.95);jump=7*beat(.5,1.6)
  }
 }else if(k===5){
  tilt=(lead?-.028:.045)*beat(.32,1.5)
  if(!lead&&s.beat==='alarm')jump=-5*beat(.55,1.15)
 }else if(k===16){
  tilt=.055*Math.sin(4*u)*Math.exp(-u*.6)
 }else if(!lead){
  tilt=(s.beat==='quiet'?-.05:.035)*beat(.42,1.08)
  jump=-4*beat(.49,.86)
 }
 c.translate(0,-jump);c.rotate(d*tilt)
}
// The meter is a prop, timed from actual speech when available.
function meter32(s){
 const u=reduce?4:playing?Math.max(0,playing.currentTime-(s.cueStart32||0)):t-s.born
 let p=Math.min(1,Math.max(0,(u-.28)/1.35)),x=240
 c.save();c.translate(x,32)
 rect(-47,-1,94,32,'#04091bea');rect(-47,-1,94,1,gold)
 if(s.index===11){
  txt('2 CR',0,18,14,gold)
 }else if(s.index===10){
  txt('IMPOUNDED',0,18,11,pink)
 }else{
  for(let j=0;j<8;j++)rect(-40+j*10,19,10,6,j%2?'#476280':'#213353')
  let v=-35+70*(s.index===1?p:1)
  rect(v-9,11,18,6,gold);rect(v-6,7,12,4,gold)
  for(let j of [-5,5])rect(v+j-2,16,4,4,'#c1faff')
  piece22(v,6,1,true)
  if(s.index>4)txt('2 CR',-16,13,10,gold)
 }
 c.restore()
}

const reels32=[
 ['Illegal Opening',-2,dispute32],
 ['The Sovereign Tide',7,[...arcs22[7][3],arcs22[7][8],arcs22[7][11][0]]],
 ['A Cup for Nobody',1,[...arcs22[1][3],arcs22[1][8],arcs22[1][11][0]]],
 ['The Fourth Beat',2,pair22[1][2]],
 ['Soft Landing',4,pair22[2][2]],
 ['Blue Autumn',3,pair22[5][2]],
 ['Cold Start',5,opsA25[0].lines],
 ['Fault Current',2,pair22[3][2]],

 ['Briggs aboard',6,arcs22[6][3]],
 ['The Last Passenger',0,arcs22[0][3]]
]
function screen32(room,lines){
 if(mode!=='title')return
 quietNight()
 preview22=aboard22=true;room22=room
 talk(lines,exitReel32,true)
}
function exitReel32(){
 silence();shot17=null;auto17=false
 preview22=aboard22=false;room22=-1
 title();trim30(1);bridgeOpen31()
}
banks32.set(cast33,mix33)
banks32.set(cast34,mix34)
banks32.set(cast36,mix36)
banks32.set(cast37,mix37)
