// Aurora • effects sample combat time only. Coordinates inside each pattern
// are relative to a target chest, including the large solo boss anchor.
const ark63=stage30(new Image(),'{{assets/aurora63.webp}}')
const inks63=['#52ffff','#71ffbf','#52afff','#ffbd55','#72dfff','#ffdf75','#ee78ff','#ff5494','#52ffd7']
function facet63(x,y,d,h,col){
 polygonC([[x-d,y],[x,y-h],[x+d,y],[x,y+h]],col)
 beam(x,y-h,x,y+h*.55,1,'white')
}
function cross63(x,y,n,k){
 rect(x-n,y-1,n*2,3,k);rect(x-1,y-n,3,n*2,k)
}
function shield63(k,u,n=6){
 const d=28+5*u
 for(let j=0;j<n;j++){
  let a=turnC*(j/n+.01),b=a+turnC*.145
  let x=d*Math.cos(a),y=d*Math.sin(a)
  beam(x,y,d*Math.cos(b),d*Math.sin(b),3,k)
  facet63(x,y,2,4,'#fff8de')
 }
}
function pattern63(id,k,r,sourceX,sourceY){
 const u=easeC((r-.14)/.36),v=unitC((r-.44)/.55),z=Math.floor(r*15),T=turnC
 const wave=Math.sin(r*Math.PI),R=8+25*u+13*v
 glowC(0,0,42,k,.32*wave)
 switch(id){
 case 0: // Arc Net
  for(let j=-1;j<=1;j++){
   let d=j*R*.58
   beam(-R,d-R*.42,R,d+R*.42,1,k)
   beam(d+R*.42,-R,d-R*.42,R,1,k)
  }
  boltC(-R,-R,R,R,z,k,1);break
 case 1:case 11:case 15:case 8: // Mend, Hot Swap, Recall, Chorus
  if(id===11)shield63(k,u)
  if(id===15)for(let j=0;j<3;j++)ring(0,25-j*20,R-j*3,k,2,.28)
  if(id===8)for(let j=0;j<5;j++){
   let x=j*14-28,y=25-(j*17+r*92)%63
   ring(x,y,4,k,2,.66);beam(x+3,y,x+3,y-13,2,k);beam(x+3,y-13,x+9,y-9,2,k)
  }
  for(let j=0;j<8;j++){
   let f=(r*1.3+j*.37)%1,x=Math.sin(j*2.4+f*3)*23,y=33-f*68
   if(id===15)facet63(x,y,3,8,k)
   else cross63(x,y,3+j%3,j%2?k:'white')
  }
  break
 case 2: // Breakwater
  for(let j=0;j<4;j++){
   let x=54-103*u+j*13
   for(let l=0;l<11;l++){
    let a=l*.26
    beam(x+Math.cos(a)*23,25-Math.sin(a)*52,x+Math.cos(a+.26)*23,25-Math.sin(a+.26)*52,4,j%2?k:'#b5ffff')
   }
  }
  break
 case 3:case 12: // Starfall and Road Rage
  for(let j=0;j<5;j++){
   let f=unitC((r-.12-j*.074)*4),x=(j-2)*13+(1-f)*(id===3?51:145),y=(j%3-1)*14-(1-f)*(id===3?126:10)
   if(f<1)surgeC(x,y,x+(id===3?16:39),y-(id===3?38:3),k,2)
   else flashC(x,y,13*(1-v),j%2?k:'#fff7c3')
  }
  break
 case 4:
  for(let j=0;j<8;j++){
   let x=j*9-32,h=(13+22*Math.sin(j*.45))*u
   facet63(x,22-h*.51,6,h,k)
  }
  for(let j=0;j<3;j++)ring(0,16-j*11,36-v*11,'#e5ffff',1,.25)
  break
 case 5: // Second Wind
  for(let side of [-1,1])for(let j=0;j<8;j++){
   let x=side*(12+j*5)*u,y=13-j*5-18*v
   polygonC([[0,14],[x,y+12],[x+side*6,y-8]],j%2?k:'#fff5c6')
  }
  ring(0,5-u*48,16,k,3,.27);break
 case 6:case 23:
  for(let j=0;j<9;j++){
   let a=j*T/9+r*3,x=R*Math.cos(a),y=R*Math.sin(a)
   if(id===6){beam(0,0,x,y,2,k);facet63(x,y,5,8,k)}
   else{ring(x,y,5+j%5,j%2?k:'#ff6183',2);rect(x-1,y-1,3,3,'white')}
  }
  break
 case 7:case 16: // Oblivion / Night Terror
  c.fillStyle='#09051c';c.beginPath();c.ellipse(0,0,28*wave,24*wave,0,0,T);c.fill()
  if(id===7){
   for(let j=0;j<4;j++){c.rotate(.37);ring(0,0,9+R-j*3,k,2,.32)}
  }else{
   polygonC([[-40,0],[0,-16*u],[40,0],[0,16*u]],k)
   facet63(0,0,6,17*u,'#130b30')
  }
  break
 case 9:case 17:
  for(let j=-1;j<=1;j++){
   let x=j*13
   if(id===17)x*=1-v
   surgeC(x+41-82*u,38-76*u,x+41,38,k,2)
   if(id===9)beam(-40,31+j*5,40,-31+j*5,1,'white')
  }
  break
 case 10:
  for(let j=0;j<10;j++){
   let y=j*8-40,x=Math.sin(j*31+z)*18
   rect(x-25,y,50,3,k);rect(-x,y+4,8,1,'white')
  }
  break
 case 13:
  haloC(0,-40,23,16,k,r*3,.34)
  for(let j=-2;j<=2;j++)beam(j*11,-38,j*15,32,2,k)
  ring(0,26,R,k,2,.25);break
 case 14:
  for(let j=-1;j<=1;j++)boltC(j*31,-111,0,15,z+j,k,1.4)
  flashC(0,0,24*wave,'white');break
 case 18:
  for(let j=0;j<8;j++){
   let a=T*j/8+r,dx=Math.cos(a),dy=Math.sin(a)
   beam(dx*R,dy*R,dx*8,dy*8,2,k)
   ring(dx*R,dy*R,4,k,2)
  }
  break
 case 19:shield63(k,u);shield63('#d8ffff',u-1);break
 case 20:
  for(let j of [-1,1])beam(-48,j*7,sourceX,sourceY+j*7,1,k)
  surgeC(sourceX,sourceY,-36,0,k,2.3*wave+.2)
  for(let j=0;j<3;j++)ring(j*sourceX/4,j*sourceY/4,10,k,1,1.3)
  break
 case 21:case 22:
  for(let s of [-1,1]){
   let x=s*(id===21?67-u*53:29)
   rect(x-5,-32,10,64,'#38283a');rect(x-3,-32,6,64,k)
   for(let j=-3;j<4;j++)beam(x-5,j*9,x+5,j*9-5,3,'#171528')
   if(id===22)beam(x,26,0,-18,4,k)
  }
  if(id===21)flashC(0,0,24*u,'white')
  break
 case 24:
  for(let j=0;j<14;j++){
   let x=(j*23%69)-34,y=(j*31+128*r)%84-54
   beam(x,y,x+3,y-12,2,k)
  }
  for(let j=0;j<3;j++)ring(0,25,3+((r+j/3)%1)*31,k,1,.23)
 }
}
// Combine multiple weapon echoes for display without mutating the hit log.
function weave63(a,r,numbers=false){
 const spec=a.specFX!=null
 const id=spec?9+a.specFX:a.home29?25:a.name==='SALVO'?26:a.partner?27:a.j
 const k=spec?paths24[a.specFX][1]:a.home29?gold:inks63[a.j]||aqua
 const hits=new Map()
 for(let [p,d] of a.hits)hits.set(p,(hits.get(p)||0)+d)
 if(spec){
  if(!hits.size)for(let p of living24())hits.set(p,0)
  for(let [p,h,s] of a.gains63||[])if(h||s)hits.set(p,-h)
 }
 c.save();c.globalCompositeOperation='source-over'
 const w=reduce?1:unitC(r*7)*unitC((1-r)*4)
 if(!numbers){
 c.save();c.beginPath();c.rect(-margin16,63,cv.width,183);c.clip()
 c.globalAlpha=w
 let last=a.p
 for(let [p,d] of hits){
  const x=p.x,y=p.y-(foes.includes(p)&&foes.length===1?55:33)
  let col=d<0?'#8affc6':k
  c.save()
  if(!reduce&&r<.54&&last!==p){
   let f=easeC((r-.05)/.38),X=last.x,Y=last.y-33
   if(id===0||id===14)boltC(X,Y,X+(x-X)*f,Y+(y-Y)*f,Math.floor(r*18),col,1)
   else{
    for(let j=0;j<6;j++){
     let v=unitC(f-j*.045)
     rect(X+(x-X)*v,Y+(y-Y)*v-28*Math.sin(v*Math.PI),5-j*.6,3,col)
    }
   }
  }
  if(id===0)last=p
  c.translate(x,y)
  if(reduce)ring(0,0,26,col,2)
  else if(id===25){
   surgeC(0,-200,0,29,gold,5*Math.sin(r*Math.PI)+.2)
   ring(0,17,5+49*r,aqua,2,.31)
  }else if(id===26||id===27)pattern63(id===26?12:14,col,r)
  else pattern63(d<0&&id===18?1:id,col,r,a.p.x-x-34,a.p.y-y-42)
  c.restore()
 }
 c.restore()
 }else if(r>=.44||reduce)for(let [p,d] of hits){
  const s=a.gains63?.find(row=>row[0]===p)?.[2]||0
  const msg=(d?(d<0?'+':'')+Math.abs(d):'')+(s?(d?'  ':'')+'◆'+s:'')
  if(!msg)continue
  let x=p.x,y=Math.max(99,p.y-50-(reduce?0:16*r)),size=msg.length>5?11:15
  rect(x-30,y-13,60,18,'#07081bdf');txt(msg,x,y,size,d<0?'#91ffc6':s?aqua:'white')
 }
 c.restore()
}
function relic63(a){
 if(!a?.p||!team.includes(a.p))return
 const i=a.p.i,slot=armB24(a.p)
 if(slot<0||slot>1)return
 const r=unitC((t-a.time)/a.len),id=i*2+slot,k=paths24[id][1]
 const awake=!!a.relicName?.startsWith('★'),linked=!!a.relicName
 if(!linked&&a.name!=='STRIKE'&&a.name!=='MIND SPIKE'&&a.specFX==null)return
 c.save()
 if(!reduce){
  c.globalAlpha=Math.sin(r*Math.PI)*.92
  c.beginPath();c.rect(-margin16,64,cv.width,178);c.clip()
  const x=a.p.x,y=a.p.y-34
  c.save();c.translate(x,y)
  if(linked)haloC(0,0,32+8*Math.sin(r*Math.PI),16,k,r*3,.85)
  for(let j=0;j<(awake?14:linked?8:4);j++){
   let b=j*2.4+r*(slot?-5:5),d=19+((r+j*.23)%1)*24
   let X=d*Math.cos(b),Y=d*Math.sin(b)
   switch(i){
   case 0:rect(X,Y,slot?11:2,slot?2:9,k);break
   case 1:if(slot)beam(X,Y,X+7,Y-5,3,k);else cross63(X,Y,4,k);break
   case 2:ring(X,Y,4,k,1,slot?1.6:.45);break
   case 3:facet63(X,Y,slot?4:2,slot?4:8,k);break
   case 4:beam(X,Y,X*.74,Y*.74,slot?1:3,k);if(slot)ring(X,Y,3,k,1);break
   case 5:rect(X,Y,slot?14:6,slot?1:6,k);break
   case 6:beam(X,Y,X+5,Y+(slot?6:-6),4,k);break
   case 7:ring(X,Y,slot?5:2,k,2);break
   }
  }
  c.restore()
  if(awake){
   glowC(x,y,78,gold,.5)
   for(let u of new Set(a.hits.length?a.hits.map(h=>h[0]):living24())){
    let Y=u.y-32
    haloC(u.x,Y,37+13*r,12,gold,-r*4,.72)
    for(let j=-1;j<=1;j++)flashC(u.x+j*21,Y+24-6*Math.abs(j),6,gold)
   }
  }
 }
 c.restore()
 if(linked){
  rect(139,69,202,15,dark);txt('◆ '+a.relicName.toUpperCase()+' ◆',240,80,10,awake?gold:k)
 }
}
// Fit the full composition even on ultrawide screens. Extend the wings of
// the frame with a dim backdrop instead of stretching the central artwork.
function plate63(n,fade=1){
 if(fade<=0)return
 let x=n%2*768+4,y=(n>>1)*432+4
 c.save();c.globalAlpha=unitC(fade)
 c.drawImage(ark63,x,y,760,424,0,0,480,270)
 if(margin16>0)for(let side of [-1,1]){
  c.save();c.translate(side===1?480:0,0);c.scale(-1,1)
  c.drawImage(ark63,x+(side===1?600:0),y,160,424,side===1?-margin16:0,0,margin16,270)
  rect(side===1?-margin16:0,0,margin16,270,'#03091cbb')
  c.restore()
  let edge=side===1?480:0,fade=c.createLinearGradient(edge-side*14,0,edge+side*65,0)
  fade.addColorStop(0,'#050a2000');fade.addColorStop(.2,'#040619');fade.addColorStop(1,'#050a2000')
  rect(edge-side*14,0,side*79,270,fade)
 }
 c.restore()
}
function song63(crew,index,r){
 if(r>.11)plate63(0,reduce?1:unitC((r-.11)*10))
 const z=reduce?0:r*19
 for(let j=0;j<crew.length;j++){
  let a=turnC*j/crew.length-Math.PI/2,x=240+150*Math.cos(a),y=91+70*Math.sin(a)
  const k=swatches[crew[j].i]
  if(j<=index){
   beam(x,y,240,98,1,k+'88')
   glowC(x,y,j===index?28:13,k,.8)
   flashC(x,y,j===index?13:7,k)
  }else ring(x,y,3,'#c0dfff',1)
 }
 for(let j=0;j<32;j++){
  let h=25+j*4,s=Math.cos(j*.45+z)*22
  beam(240-s,h,240+s,h,1,'#fff2b977')
  rect(238-s,h,4,3,gold);rect(238+s,h,4,3,aqua)
 }
}
function choir63(r){
 plate63(1,reduce?1:unitC((r-.3)*18))
 const z=reduce?.5:unitC((r-.3)/.43)
 for(let j=0;j<3;j++)haloC(240,104,29+j*19+z*28,32,j===1?aqua:gold,(j%2?-1:1)*z*3,.97)
 glowC(240,104,20+54*z,gold,.7)
}
function dawn63(r){
 const f=unitC((r-.73)/.17)
 if(r<.92){
  plate63(2,reduce?1:unitC(f*5))
  if(!reduce){
   surgeC(367,73,367-284*easeC(f*2),73+110*easeC(f*2),gold,.5+f*4)
   for(let j=0;j<4;j++){
    let v=(f+j/4)%1
    c.save();c.globalAlpha=1-v;ring(84,183,6+v*171,gold,3,.66);c.restore()
   }
   glowC(84,183,25+350*f**4,'#fff1b0',.84)
  }
 }
 if(r>.88){
  plate63(3,reduce?1:unitC((r-.88)*25))
  if(!reduce)for(let j=0;j<54;j++){
   let x=315+Math.sin(j*2.4+r*6)*(j%14)*13,y=(j*31-r*250+540)%265
   rect(x,y,2,2,gold)
  }
 }
 rect(63,204,354,34,'#050821d9')
}
