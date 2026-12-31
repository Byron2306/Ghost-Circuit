// Walking lanes reserve a clear ring around every permanent destination.
// Actors are decorative or conversational. They never enter the collision or path grid.
const coats21=['#fb6789','#67fff5','#ffc64e','#ac89ff','#4de597','#ff9558']
const people21=['Toma','Nyx','Pebble','Rue','Mara','Oni','Pip','Jax','Dot','Ada','Lux','Cai']
function lanes21(){
 if(local21===zone)return
 local21=zone;actors21=[]
 if(!city21())return
 let keep=points[zone].slice(),i=index21()
 if(i>=0)keep.push(box21(i),drop21(i))
 let safe=(x,y)=>pass(x,y)&&keep.every(p=>Math.abs(p[0]-x)>2||Math.abs(p[1]-y)>2)
 let id=0
 function lane(x,y,dx,dy,n){
  let v=id++,q=(v*17+zone*3)%n
  actors21.push({x:x+dx*q,y:y+dy*q,x0:x,y0:y,dx,dy,n,id:v,talk:true,name:v>0&&v%12===0?'Scout':people21[v%12],hue:coats21[(v+zone)%6],flip:1,step:0})
 }
 function scan(x,y,dx,dy,len){
  let from=0
  for(let j=0;j<=len;j++){
   if(j<len&&safe(x+j*dx,y+j*dy))continue
   if(j-from>=6){
    for(let a=from;a<=j-6;a+=14)lane(x+dx*a,y+dy*a,dx,dy,Math.min(j-1-a,12))
   }
   from=j+1
  }
 }
 if(zone===1){
  scan(27,42,1,0,20)
  scan(31,49,1,0,13)
  scan(26,47,1,0,6)
  scan(37,47,1,0,11)
 }else scan(30,31,1,0,18)
 for(let y of (zone===1?[8,18,28,38,48]:[9,19,29,39,49]))scan(2,y,1,0,69)
 for(let x of [11,23,35,47,59,70])scan(x,3,0,1,48)
}
function live21(dt){
 if(mode!=='walk')return
 lanes21()
 clock21=(clock21+dt)%90
 if(!actors21.length)return
 let phase=phase21()
 for(let a of actors21){
  if(focusTarget?.[4]?.actor===a||dist([a.x,a.y],here())<1.25)continue
  let shift=(phase+a.id)%3
  let speed=[1.08,1.48,.83][shift],rest=[4,1,7][shift]
  let d=a.n/speed,w=d+rest,u=(clock21%30+a.id*4.31)%(2*w)
  // Advance toward the current shift's destination without teleporting at a changeover.
  let goal=Math.min(a.n,(u<w?u:2*w-u)*speed)
  if(zone===1&&a.id===0)goal=[0,Math.floor(a.n/2),a.n][phase]
  let at=(a.x-a.x0)*a.dx+(a.y-a.y0)*a.dy
  let step=clamp(goal-at,-dt*1.65,dt*1.65)
  if(Math.abs(step)>.001){a.flip=Math.sign(step);a.step+=Math.abs(step)*5}
  a.x=a.x0+(at+step)*a.dx;a.y=a.y0+(at+step)*a.dy
 }
}
const peopleSheet22=new Image,feet22=[]
peopleSheet22.pending16='{{assets/street22.webp}}'
function slice22(src=peopleSheet22){
 for(let i=0;i<16;i++){
  let s=document.createElement('canvas');s.width=s.height=128
  let g=s.getContext('2d');g.imageSmoothingQuality='high'
  g.drawImage(src,i%4*313.5,(i>>2)*313.5,313.5,313.5,0,0,128,128)
  let im=g.getImageData(0,0,128,128),d=im.data,b=0
  for(let j=0;j<d.length;j+=4){
   let m=Math.max(d[j],d[j+2])
   if(d[j+1]>m+32)d[j+3]=0
   else{d[j+1]=Math.min(m+8,d[j+1]);b=j>>9}
  }
  for(let v=0;v<3;v++){
   let a=document.createElement('canvas');a.width=a.height=128
   let pix=new ImageData(d.slice(),128),p=pix.data
   if(v)for(let j=0;j<p.length;j+=4){
    let [r,h,l]=p.subarray(j,j+3)
    if(Math.max(r,h,l)-Math.min(r,h,l)>65&&!(i<4&&r>215&&l>115))p.set(v===1?[l,r,h]:[h,l,r],j)
   }
   a.getContext('2d').putImageData(pix,0,0);feet22[i+v*16]=[a,b]
  }
 }
}
function walker21(a,x,y){
 let row=a.id%4,f=reduce?1:Math.floor(a.step*1.55)%4,img=feet22[row*4+f+16*(Math.floor(a.id/4)%3)]
 if(!img)return
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(a.flip,1)
 c.fillStyle='#05081d99';c.beginPath();c.ellipse(0,0,11,3,0,0,Math.PI*2);c.fill()
 let w=row===2?36:40,lift=row===2?5+(reduce?0:Math.round(Math.sin(clock21*3+a.id)*2)):0
 c.imageSmoothingEnabled=false;c.drawImage(img[0],-w/2,-Math.round(img[1]*w/128)-lift,w,w);c.restore()
}
function cab21(x,y,flip,col,tram){
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(flip,1)
 let n=tram?55:28
 rect(-n,11,2*n,6,'#04041899')
 polygonC([[n,0],[n+50,-4],[n+50,9],[n,6]],'#fffdb32c')
 for(let i=0;i<2;i++)rect(-n-19-i*7,i*6,23+i*7,2,i?col+'aa':'#ffd69988')
 rect(-n,-6,n*2,13,'#050a21');rect(-n+3,-9,n*2-8,14,col)
 rect(-n+9,-14,n*2-23,9,'#11152e');rect(-n+12,-15,n*2-30,2,'#ffe0b9')
 for(let i=-n+10;i<n-17;i+=9){rect(i,-12,7,6,'#166585');rect(i,-12,5,2,aqua)}
 rect(-n+3,1,n*2-5,3,'#44235b');rect(n-6,-3,6,3,'#ffffcc');rect(-n,-3,3,4,pink)
 for(let u of [-n+5,n-15]){rect(u,5,10,4,'#080c1b');rect(u+1,7,8,2,aqua)}
 if(!tram){rect(-6,-19,12,5,gold);for(let i=-16;i<12;i+=6)rect(i,-3,3,3,dark)}
 c.restore()
}
function lifeArt21(ox,oy){
 let i=index21(),p=phase21()
 if(city21()){
  if(zone===1){
   for(let j=0;j<3;j++){
    let x=ox+[33,35,38][j]*T,y=oy+41*T+8
    if(x< -margin16-35||x>515+margin16||y< -14||y>340)continue
    let col=tone21[j],on=p===j
    rect(x-22,y+2,44,6,'#0b061cac')
    rect(x-21,y-22,42,24,'#171431');rect(x-19,y-21,38,4,col)
    for(let h=-15;h<=15;h+=10){rect(x+h-2,y-28,5,7,'#ffebba');rect(x+h-2,y-26,5,2,col)}
    rect(x-23,y-51,46,12,'#10142b')
    txt(['SOUP','PARTS','TEA'][j],x,y-42,10,on?col:'#b4b0ce')
    for(let k=0;k<6;k++)rect(x-21+7*k,y-38,7,6,k%2?'#242146':on?col:'#675574')
    rect(x-20,y-34,2,14,col);rect(x+18,y-34,2,14,col)
    if(on){glowC(x,y-19,38,col,.32)
     if(!reduce)for(let h=0;h<7;h++)rect(x-12+3*Math.sin(h+t*3),y-26-(t*14+h*3)%18,3,3,'#ffffdd88')
    }
   }
  }
  let col=zone===1?tone21[p]:hues[district()]
  rect(-margin16,0,cv.width,270,['#ff93650d','#23ebff08','#20104f30'][p])
  if(!reduce)for(let j=0;j<5;j++){
   let y=oy+(j*10+(zone===1?9:10))*T
   if(y< -20||y>304)continue
   let sign=j%2?-1:1,span=(clock21*(p===1?183:135)+j*337+zone*133)%658
   for(let k=-1;k<=4;k++){
    let x=ox+sign*span+658*k
    if(x< -margin16-100||x>580+margin16)continue
    if(Math.abs(x-(ox+X*T))<76&&Math.abs(y-(oy+Y*T))<32)c.globalAlpha=.34
    cab21(x,y,sign,j%2?col:gold,metro()&&j%2===0);c.globalAlpha=1
   }
  }
  for(let a of actors21){
   let x=ox+a.x*T,y=oy+a.y*T+10
   if(x< -margin16-18||x>498+margin16||y<0||y>312)continue
   walker21(a,x,y)
   if(zone===1&&!a.id&&spot21?.actor!==a){rect(x-22,y-51,44,12,dark);txt('TOMA',x,y-42,10,gold)}
   if(spot21?.actor===a){rect(x-25,y-55,50,13,dark);txt(a.name,x,y-45,10,aqua)}
  }
 }
 if(i<0)return
 let [bx,by]=box21(i),x=ox+bx*T,y=oy+by*T+9,ink='#110f29',col=read21(i)?aqua:gold
 if(x> -margin16-45&&x<cv.width-margin16+45&&y>0&&y<336){
  glowC(x,y-22,37,col,.37)
  rect(x-12,y-4,24,5,ink);rect(x-5,y-33,10,30,ink);rect(x-11,y-35,22,23,ink)
  rect(x-9,y-33,18,18,col);rect(x-7,y-30,14,9,ink)
  beam(x-6,y-29,x,y-24,1,col);beam(x+6,y-29,x,y-24,1,col)
  rect(x-5,y-19,10,2,ink);rect(x-34,y-53,68,14,ink);txt('NIGHT POST',x,y-42,10,col)
 }
 if(read21(i))return
 let q=drop21(i),d=dist(q,here())
 if(d>4.25)return
 x=ox+q[0]*T;y=oy+q[1]*T
 let h=reduce?0:Math.sin(t*5)*3
 ring(x,y+5,14+h,gold,2,.32);glowC(x,y-9,31,gold,.62);flashC(x,y-11+h,14,'#fffeae')
 if(!reduce)for(let k=0;k<7;k++)rect(x+12*Math.sin(k*4),y-((t*22+k*5)%34),2,2,gold)
}
function radar21(x,y,s){
 let i=index21();if(i<0)return
 let [u,v]=box21(i),a=x+u*s,b=y+v*s
 rect(a-3,b-3,7,7,dark);rect(a-2,b-2,5,5,read21(i)?aqua:gold)
}

function shiftHud21(){
 if(!city21())return
 let p=phase21(),x=4-margin16
 rect(x,22,119,15,'#060e23fa')
 rect(x,37,119*(clock21%30)/30,2,tone21[p])
 txt(period21[p].toUpperCase(),x+59,33,10,tone21[p])
}
