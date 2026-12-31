// Rendering reads the committed hits. All variations derive from phase, never from combat RNG.
const turnC=Math.PI*2,unitC=x=>clamp(x,0,1),easeC=x=>1-(1-unitC(x))**3
const auxC=['#fc4988','#55ffe3','#fff097','#5feaff','#ff6279','#ffdf73','#ff622b','#a070fa']
function polygonC(points,col){
 c.beginPath();for(let [x,y] of points)c.lineTo(Math.round(x),Math.round(y))
 c.closePath();c.fillStyle=col;c.fill()
}
function glowC(x,y,r,col,alpha=.5){
 if(r<=0||alpha<=0)return
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=alpha
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(.45,col+'68');g.addColorStop(1,col+'00')
 rect(x-r,y-r,2*r,2*r,g);c.restore()
}
function flashC(x,y,r,col){
 polygonC([[x-r,y],[x-3,y-2],[x,y-r*.6],[x+3,y-2],[x+r,y],[x+3,y+2],[x,y+r*.6],[x-3,y+2]],col)
}
function haloC(x,y,r,n,col,spin,wide=1){
 ring(x,y,r,col,1,wide)
 for(let j=0;j<n;j++){
  const u=turnC*j/n+spin,dx=Math.cos(u),dy=wide*Math.sin(u),d=r+(j%3?4:10)
  beam(x+r*dx,y+r*dy,x+d*dx,y+d*dy,j%3?1:2,col)
 }
}
function surgeC(x,y,X,Y,col,w=2){
 beam(x,y,X,Y,w*4,col+'36');beam(x,y,X,Y,w*2,col);beam(x,y,X,Y,w,'#fff8ef')
}
function boltC(x,y,X,Y,k,col,w=2){
 const len=Math.max(1,Math.hypot(X-x,Y-y)),n=Math.ceil(len/9),dx=(y-Y)/len,dy=(X-x)/len
 let a=x,b=y
 for(let j=1;j<=n;j++){
  let d=j===n?0:Math.sin(j*24.9+k)*10+Math.cos(j*2.71-k)*4
  let u=x+(X-x)*j/n+d*dx,v=y+(Y-y)*j/n+d*dy
  surgeC(a,b,u,v,col,w)
  if(j%5===2)beam(u,v,u+dx*d*2+5,v+dy*d*2+12,1,col)
  a=u;b=v
 }
}
function bustC(i,x,y,size,pose=0){
 if(i===7)return bowlT(x,y+size*.95,size,pose)
 if(i===6)return c.drawImage(metal26,384*pose,0,384,384,x-size/2,y,size,size)
 const k=[0,3,1,2,4,5][i],top=[14,431,850,26,431,863][k],bottom=[395,815,1232,384,801,1219][k]
 c.save();c.translate(x,y);if(!k)c.scale(-1,1)
 c.drawImage(faces17[k<3?0:1],(pose*418+2)*2/3,top*2/3,276,(bottom-top)*2/3,-size/2,0,size,size*(bottom-top)/414);c.restore()
}
function bannerC(a,r){
 const i=a.p.i,col=swatches[i],edge=auxC[i],m=margin16
 const enter=easeC(r/.08),leave=unitC((r-.245)/.095)**2
 let slide=1-enter+leave
 c.save();c.globalAlpha=1-leave
 rect(-m,0,cv.width,270,'#030719b5')
 c.beginPath();c.moveTo(-m,74+slide*72);c.lineTo(480+m,32+slide*72);c.lineTo(480+m,198-slide*72);c.lineTo(-m,240-slide*72);c.closePath();c.clip()
 rect(-m,0,cv.width,270,'#080d28')
 glowC(129,124,209,col,.76)
 for(let j=0;j<58;j++){
  const v=(j*91)%197+34,x=((j*137+r*1234)%(cv.width+160))-m-100
  beam(x,v,x+16+j%8*11,v-6,j%5===0?3:1,j%2?col+'79':edge+'58')
 }
 const bx=118-slide*140
 haloC(bx,140,98,42,col,r*3)
 bustC(i,bx,38-r*65,262+50*r,r>.135&&r<.22?1:0)
 polygonC([[233,20],[520+m,20],[520+m,250],[183,250]],'#060b20e8')
 beam(233,20,183,250,3,col)
 const x=244+slide*205
 txt('0'+(i+1)+'    /    '+a.p.n+'    ◆    LIMIT',x,96,12,col,'left')
 const lines=[['BLACKOUT','PROTOCOL'],['EMERGENCY','FARE'],['HYMN OF THE','FIRST SPARK'],['BORROWED','TOMORROW'],['GARDEN OF','TEETH'],['ORBITAL','FOUNDRY'],['INDUSTRIAL','REVOLUTION'],['FOUR BILLION','YEARS']][i]
 for(let j=0;j<2;j++){
  let y=131+j*33,x0=x-j*7
  txt(lines[j],x0+2,y+2,29,edge,'left');txt(lines[j],x0,y,29,j?col:'#ffffff','left')
 }
 for(let j=0;j<29;j++)rect(x+j*6-13,178,2+j%3,3+(j*7)%8,j%3?col:edge)
 c.restore()
 for(let [y,Y] of [[73+slide*72,31+slide*72],[241-slide*72,199-slide*72]])beam(-m,y,480+m,Y,2,col)
}
function darkNetC(s,x,y,X,Y,col,other){
 let k=easeC(s*3),z=unitC((s-.38)*3),phase=Math.floor(s*30)
 for(let j=0;j<17;j++){
  let h=18+j*14,base=(j*31+phase*5)%70
  rect(x-103+base,h,90,1,col+'52')
  txt(((phase*7+j*17)&255).toString(16).padStart(2,'0'),x-86+base,h,8,col)
 }
 for(let j=0;j<6;j++){
  let yy=y+(j-2.5)*14,l=X-36-j*9,u=Y+4*j-10,end=X+(x-X)*k
  beam(X,u,l,u,1,col);beam(l,u,l-29,yy,1,col);beam(l-29,yy,end,yy,1,col)
  rect(end-3,yy-2,7,4,other)
 }
 for(let j=0;j<3;j++)haloC(x,y,30+j*12+(1-k)*60,24,j===1?other:col,s*(j%2?-2:2))
 if(s>.34){
  for(let j=0;j<15;j++){
   let h=y-50+7*j,off=Math.sin(phase+j*2.7)*18*(1-z)
   rect(x-54+off,h,76+j*2,3,j%2?col+'b5':other+'a5')
  }
  surgeC(x-64,y-54+108*z,x+64,y-54+108*z,other,2)
  rect(x-42,y-12,84,21,dark);txt('OFFLINE',x,y+3,14,col)
 }
}
function ambulanceC(a,s,x,y,X,Y,col,other){
 let k=easeC(s*2.3),u=X+(x-X)*k,v=Y+(y-Y)*k-71*Math.sin(k*Math.PI)
 for(let p of team){
  const h=p.y-86
  rect(p.x-23,h,46,86,other+'23')
  for(let j=0;j<3;j++)ring(p.x,p.y-((s*111+27*j)%82),26,other,1,.24)
  for(let j=0;j<4;j++){
   let xx=p.x+Math.sin(j*4.12)*21-2,yy=p.y-((s*133+23*j)%94)
   rect(xx-4,yy,11,3,j%2?col:other);rect(xx,yy-4,3,11,j%2?col:other)
  }
  if(p===a.revived)txt('REVIVE',p.x,h-8,11,'white')
 }
 // Cab Seven, built from pixel panels. Headlights and twin engine plumes track the dive.
 c.save();c.translate(u,v);c.rotate(.43*Math.cos(k*Math.PI))
 for(let j=0;j<3;j++)surgeC(22,j*5,83+15*Math.sin(j*3+s*55),j*5,other,1.8)
 rect(-37,-6,70,19,dark);rect(-32,-10,56,21,col)
 rect(-18,-21,31,15,dark);rect(-14,-18,23,11,other)
 rect(-4,-23,11,4,col);rect(-4,-18,3,12,dark);rect(-36,-3,10,5,'#fff')
 rect(-29,8,13,6,dark);rect(9,8,13,6,dark)
 for(let j=0;j<8;j++)rect(-15+4*j,j%2*3,4,3,dark)
 rect(-39,-1,7,2,'white');glowC(-35,0,26,col);c.restore()
 if(k===1)haloC(x,y,40+12*Math.sin(s*9),18,col,s*4)
}
function hymnC(a,s,x,y,X,Y,col,other){
 let phase=Math.floor(s*29)
 for(let j=0;j<13;j++){
  let dx=X+(j-6)*11,top=Y-44-Math.abs(j-6)*8
  rect(dx-3,top,7,Y-top,col+'55');rect(dx-2,top,2,Y-top,other);rect(dx-4,top,9,3,'white')
 }
 haloC(X,Y-52,40,30,other,s*2)
 let ox=X,oy=Y-52
 for(let [index,[f]] of a.hits.entries()){
  if(s<index*.087)continue
  let u=f.x,v=f.y-43
  haloC(u,v,27+index*4,12,col,-s*3)
  boltC(ox,oy,u,v,phase+index,col,1.5)
  if(s>.26+index*.055){
   boltC(u+32*Math.sin(index*3),0,u,v,phase*2,other,2.7)
   glowC(u,v,70,col,.73);flashC(u,v,41,other)
  }
  ox=u;oy=v
 }
}
function timeC(a,s,x,y,X,Y,col,other){
 let R=62+24*Math.sin(Math.PI*s)
 glowC(x,y,R*1.6,col)
 for(let j=0;j<3;j++)haloC(x,y,R+j*5,j===0?60:12,j===1?other:col,s*(j-1)*2)
 for(let j=0;j<12;j++){
  let k=j*turnC/12;txt(j||12,x+Math.sin(k)*(R-11),y-Math.cos(k)*(R-11)+4,10,'#faecff')
 }
 for(let j=0;j<2;j++){
  const z=-(j?3:11)*s-1,r=R*(j?.4:.76)
  surgeC(x,y,x+Math.cos(z)*r,y+Math.sin(z)*r,j?other:col,1.8)
 }
 let p=a.victim
 for(let j=0;j<3;j++)ring(p.x,p.y-40,37+j*4,j%2?col:other,1,1.32)
 for(let j=0;j<21;j++){
  let u=(j*13+s*100)%200/200
  rect(x+(p.x-x)*u,y+(p.y-40-y)*u+25*Math.sin(u*13+s*5),3,3,col)
 }
 if(s>.31){flashC(x,y,46,'white');txt('TIME SHIELD',p.x,p.y-102,10,other)}
}
function teethC(s,x,y,X,Y,col,other){
 for(let j=0;j<9;j++){
  let px=x+(j-4)*18,py=269
  for(let k=1;k<=19;k++){
   let r=k/19,tendril=unitC(s*3.8-j*.052)
   let xx=x+(j-4)*16*(1-r)+Math.sin(r*9+s*6+j)*25,yy=269-(284-y)*r*tendril
   beam(px,py,xx,yy,9-r*7,'#104338');beam(px-1,py,xx-1,yy,2,col)
   if(k%4===0)polygonC([[xx,yy],[xx+Math.sin(j+1)*13,yy-12],[xx+2,yy+5]],col)
   px=xx;py=yy
  }
 }
 let R=34+Math.abs(unitC((s-.13)*3)-.72)*63
 for(let j=0;j<22;j++){
  let u=j*turnC/22+s*.55
  c.save();c.translate(x+R*Math.cos(u),y+R*.85*Math.sin(u));c.rotate(u)
  polygonC([[10,-11],[-9,-6],[-24,3],[11,10]],other)
  polygonC([[5,-6],[-18,1],[2,5]],'#fff9c4');c.restore()
 }
 for(let j=0;j<18;j++){
  let u=(s*1.6+j/18)%1
  let xx=x+(X-x)*u,yy=y+(Y-y)*u-Math.sin(u*Math.PI)*(41+j%5*12)
  rect(xx,yy,4,4,col);if(j%3===0)glowC(xx,yy,14,col)
 }
}
function forgeC(a,s,x,y,X,Y,col,other){
 for(let [f] of a.hits){
  const x=f.x,y=f.y-29
  haloC(x,f.y,36,16,col,s*3,.31)
  for(let j of [-1,1]){
   rect(x+j*41,y-42,2,85,other)
   beam(x+j*41,y-42,x+j*29,y-42,2,other)
  }
  let v=easeC((s-.14)*3.6)
  let o=x+54
  beam(o,3,x,y,1,col)
  for(let j=-2;j<=2;j++){
   rect(o+j*10-4,0,8,28-Math.abs(j)*6,'#343652')
   rect(o+j*10-3,0,2,28-Math.abs(j)*6,other)
  }
  if(v>0&&s<.79){
   let w=v<.94?3:3+8*Math.sin(Math.PI*unitC((s-.38)*2.5))
   surgeC(o,22,o+(x-o)*v,22+(y-22)*v,col,w)
   if(v>.95){glowC(x,y,83,col);flashC(x,y,45,other)}
  }
 }
 for(let j=0;j<7;j++){
  let u=j*turnC/7+s,R=25+j%2*14
  rect(X+Math.cos(u)*R-5,Y+Math.sin(u)*R-5,10,10,other)
 }
}
function drawSigC(a){
 if(a.link?.k===14||!a.link&&a.p.i===7)return limitT(a)
 if(a.link?a.link.k>=8:a.p.i===6)return metalFX26(a)
 const r=unitC((t-a.time)/a.len),i=a.p.i,col=swatches[i],other=auxC[i],m=margin16
 const s=unitC((r-.275)/.69),h=unitC((r-.56)/.37),shock=h>0?Math.sin(h*Math.PI):0
 let x=a.q.x,y=a.q.y-(foes.length>1?41:62),X=a.p.x,Y=a.p.y-38
 c.save()
 if(!reduce){
  let zoom=.045*Math.sin(s*Math.PI)
  c.translate(240,135);c.scale(1+zoom,1+zoom);c.translate(-240,-135)
 }
 rect(-m-10,0,cv.width+20,270,reduce?'#07082144':'#04042499')
 if(!reduce){
  glowC(X,Y,119,col,.46)
  for(let j=0;j<38;j++){
   let u=j*turnC/38,z=36+(j*17+s*150)%260
   let dx=Math.cos(u),dy=Math.sin(u)
   beam(x+z*dx,y+z*dy,x+(z+15)*dx,y+(z+15)*dy,1,col+'57')
  }
 }
 for(const f of foes){
  let found=a.hits.some(([q])=>q===f)
  if(!f.hp&&!found)continue
  c.save()
  if(!f.hp&&h>.5)c.globalAlpha=1-(h-.5)*1.7
  const mag=found&&!reduce?shock:0
  contact16(f)
  body16(f,f.x-9*mag,f.y-8*mag,foes.length>1?79:144,-1,true)
  c.restore()
 }
 for(const u of team){
  let lead=a.units?a.units.includes(u):u===a.p
  c.save()
  if(!u.hp||u===a.revived&&r<.56)c.globalAlpha=.24
  else if(!lead)c.globalAlpha=.68
  let lift=lead&&!reduce?Math.sin(Math.PI*s):0
  contact16(u)
  body16(u,u.x-18*lift,u.y-13*lift,lead?(u.i===1?78:99):u.i===1?58:71,lead&&!reduce?(s<.09?0:s<.27?1:s<.66?2:3):-1)
  c.restore()
 }
 if(!reduce&&s>0&&s<1){
  c.save();c.globalAlpha=unitC(s*10)*unitC((1-s)*4.5)
  if(a.link)sceneD(a,s,x,y)
  else{if(i===0)darkNetC(s,x,y,X,Y,col,other)
  if(i===1)ambulanceC(a,s,x,y,X,Y,col,other)
  if(i===2)hymnC(a,s,x,y,X,Y,col,other)
  if(i===3)timeC(a,s,x,y,X,Y,col,other)
  if(i===4)teethC(s,x,y,X,Y,col,other)
  if(i===5)forgeC(a,s,x,y,X,Y,col,other)}
  c.restore()
 }
 if(!reduce&&h>0&&h<1){
  c.save();c.globalAlpha=1-h;c.globalCompositeOperation='lighter'
  for(let [u,d] of a.hits){
   if(d<=0)continue
   let Y=u.y-(foes.length===1?60:38)
   ring(u.x,Y,82*easeC(h),col,3*(1-h)+.5)
   for(let j=0;j<32;j++){
    let phi=j*2.4,dx=Math.cos(phi),dy=Math.sin(phi),n=(41+(j*31)%74)*easeC(h),v=h*h*42
    beam(u.x+dx*n,Y+dy*n+v,u.x+dx*(n+9),Y+dy*(n+9)+v,j%3+1,j%2?col:other)
   }
  }
  c.restore()
 }
 c.restore()
 if(reduce||r>.32){
  rect(-m,0,cv.width,25,'#06091ef2');rect(-m,24,cv.width,1,col)
  txt((a.link?.crew||a.p.n)+'   /   '+a.name,240,17,12,col)
 }
 if(r>=.56||reduce){
  for(const [q,d] of a.hits){
   const yy=Math.max(43,q.y-(foes.length===1&&foes.includes(q)?79:50)-(reduce?0:16*h)),ink=d<0?'#8affc0':'#fff4dc'
   if(reduce)ring(q.x,q.y-36,32,col,2)
   let n=(d<0?'+':'')+Math.abs(d)
   rect(q.x-23,yy-15,46,21,'#070920df')
   txt(n,q.x,yy+1,16,ink)
  }
 }
 if(!reduce&&r<.34)a.link?bannerD(a.link,r):bannerC(a,r)
}
function soundTickC(a){
 const r=(t-a.time)/a.len,i=a.p.i
 for(let k=0;k<3;k++){
  if(r<[0,.285,.56][k]||a['sound'+k])continue
  a['sound'+k]=true
  if(!fx||!context())continue
  let F=[180,490,720,290,110,72,85,115][i],len=Math.min(1,a.len/2.4)
  if(!k){air(170,3600,.45*len,.17);swoop(F*.4,F*2,.44*len,.097,0,'triangle');continue}
  if(k===1){
   if(i===0)for(let j=0;j<7;j++)swoop(340+j*190,110,.06,.043,j*.056*len,'square')
   if(i===1){swoop(260,1340,.47*len,.088);swoop(2130,395,.32*len,.063,.23*len)}
   if(i===2)for(let j=0;j<4;j++)air(6600,620,.18*len,.2,j*.1*len)
   if(i===3)for(let j=0;j<6;j++)swoop(2000,50,.075,.1,.085*j*len)
   if(i===4){air(135,970,.52*len,.34);swoop(68,310,.47*len,.076,0,'sawtooth')}
   if(i===5){air(128,6200,.55*len,.27);swoop(1200,85,.62*len,.1)}
   continue
  }
  air([5400,3100,7200,2700,820,3500,4900,2420][i],100,.54*len,.32)
  swoop(135+i*19,32,.54*len,.2)
  if(i===1||i===3)for(let j=0;j<3;j++)swoop(F*2,F*4,.29*len,.046,j*.088*len)
  else for(let j=0;j<4;j++)air(i===4?880:5600,170,.17*len,.16,j*.078*len)
 }
}
