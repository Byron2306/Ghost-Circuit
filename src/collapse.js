// Coordinates and debris come from animation phase only. No gameplay RNG or damage here.
function hudE(){
 if(!coreE?.hp||anim)return
 let u=coreE,a=forecast20(u),col=finaleE[indexE][5]
 let h=briefE?'':finaleE[indexE][4]
 if(indexE===2&&!foes[0].hp&&!foes[2].hp)h='Wings down • Quorum slowed'
 if(indexE===3&&!foes[0].hp&&!foes[2].hp)h='Sentries down • Mark the Mouth to stop Recall'
 if(indexE===5&&u.split15)h='SECOND SHIFT • Anchor stops Start Again'
 let s=a.stopped?'COUNTERED':a.big?'! '+a.move+'  /  '+a.target:'NEXT  /  '+a.move
 rect(-margin16,247,cv.width,23,'#04091ced')
 rect(-margin16,247,cv.width*u.hp/u.max,2,col)
 if(h&&active)txt(h,240,263,11,col)
 else txt(u.n+'   '+u.hp+' / '+u.max+'    '+s,240,263,11,col)
 if(a.big&&!a.stopped&&a.q){
  let r=reduce?22:22+3*Math.sin(t*7)
  for(let p of a.target.includes('+ ALL')?team:[a.q])if(p.hp){
   ring(p.x,p.y-2,r,'#ff6582',2,.23)
   txt('!',p.x+19,p.y-56,14,'#ffbd75')
  }
 }
}
function summaryE(){
 let win=!alive().length,b=finaleE[runE],col=b[5]
 rect(-margin16,0,cv.width,270,'#05081dcc')
 haloC(240,131,102,48,col,reduce?0:t*.2)
 rect(-margin16,80,cv.width,108,'#08091ef2')
 txt('0'+(runE+1)+'   /   '+b[0],240,108,15,col)
 txt(win?b[6]:'SIGNAL LOST',240,145,25,win?'#ffffff':pink)
 txt(win?'TRAINING COMPLETE':'REGROUP  /  TRY AGAIN',240,171,11,col)
}
function clockE(x,y,r,z,A){
 haloC(x,y,r,60,A,0)
 for(let j=1;j<=12;j++){
  let u=j*turnC/12
  txt(''+j,x+Math.sin(u)*(r-15),y-Math.cos(u)*(r-15)+4,11,A)
 }
 for(let i of [1,2])surgeC(x,y,x+Math.cos(z*i)*(r-22)/i,y+Math.sin(z*i)*(r-22)/i,A,1.4)
}
function motifE(i,s,x,y,A,B,out){
 const pi=Math.PI,T=turnC,v=Math.floor(s*45)
 glowC(x,y,124,A,.41)
 if(i===0){
  for(let j=0;j<3;j++)haloC(x,y,65+j*13,16,j%2?B:A,(j%2?-1:1)*s*3)
  for(let j=0;j<6;j++){
   let u=j*T/6+s*1.7,X=x+Math.cos(u)*88,Y=y+Math.sin(u)*88
   rect(X-10,Y-7,20,14,'#341525');rect(X-8,Y-4,16,8,A);rect(X-5,Y-2,10,4,'#fff4c4')
  }
 }else if(i===1){
  for(let j=0;j<14;j++){
   let X=(s*129+j*91)%300-56,Y=44+14*j
   rect(X,Y,77,12,'#061529');txt((v+j*7).toString(2).padStart(8,'0'),X+31,Y+10,10,A)
   rect(X+61,Y,24+(j*23+v)%42,10,B)
  }
  for(let j of [-1,1])beam(x+j*82,y-91,x+j*82,y+91,2,A)
 }else if(i===2){
  for(let j=0;j<12;j++){
   let h=j*T/12+s*.7,u=x+Math.cos(h)*81,v=y+Math.sin(h)*81
   polygonC([[u,v-26],[u+10,v],[u,v+22],[u-9,v]],j%2?A+'cc':B+'aa')
   beam(u,v-26,u+8,v,2,'#fffaff')
  }
  ring(x,y,79,A,1)
 }else if(i===3){
  for(let j=0;j<12;j++){
   let a=j*T/12,prev=[x,y]
   for(let k=1;k<=18;k++){
    let u=a+Math.sin(k*.34+s*8)*.22,r=32+k*(4+Math.sin(s*9+j))
    let X=x+Math.cos(u)*r,Y=y+Math.sin(u)*r
    beam(...prev,X,Y,10-k*.48,j%2?A:B)
    if(k%4===0)polygonC([[X,Y],[X+Math.sin(u)*13,Y-Math.cos(u)*13],[X-6,Y+5]],'#fff9bc')
    prev=[X,Y]
   }
  }
 }else if(i===4){
  for(let j=-6;j<=6;j++){
   let X=x+18*j,h=28+Math.abs(j)*11+Math.sin(s*7+j)*12
   rect(X-6,h,12,233-h,'#592138');rect(X-5,h,3,233-h,A)
   polygonC([[X-7,h],[X,h-20],[X+7,h]],B)
   rect(X-7,210,14,7,A)
  }
  for(let r of [62,80])haloC(x,y-17,r,32,A,s*2)
  surgeC(x,12,x,244,A,1.5);surgeC(x-80,84,x+80,84,A,1.5)
 }else{
  clockE(x,y,101,-s*10,A)
  for(let j=0;j<4;j++){
   let X=x-75+j*48,Y=48+((j*47+180*s)%177)
   rect(X-22,Y-11,46,15,'#10092cdc');txt('00:11',X,Y,12,j%2?B:A)
  }
 }
}
function volleyE(i,r,x,y,q,A,B){
 const z=unitC((r-.22)*4.25),X=q.x,Y=q.y-37,k=Math.floor(r*45)
 if(!z)return
 c.save();c.globalAlpha=unitC((.87-r)*5)
 if(i===0){
  for(let j=-2;j<=2;j++){
   let u=unitC(z*1.35-Math.abs(j)*.17),U=x+(X-x)*u,V=y+(Y-y)*u+j*39*Math.sin(Math.PI*u)
   surgeC(U-39,V-5,U,V,A,2.3);flashC(U,V,14,B)
  }
  haloC(X,Y,33+30*(1-z),12,B,r*3)
 }else if(i===1){
  for(let j=-3;j<=3;j++){
   let h=Y+j*12,u=x+(X+45-x)*z
   rect(x,h,u-x,9,j%2?'#02020d':'#c12d61');rect(u-4,h,4,9,A)
   if(z>.8)txt('REDACTED',X,h+8,9,j%2?A:'#fff')
  }
 }else if(i===2){
  for(let j=-2;j<=2;j++){
   let u=X+j*23,v=-80+(Y+99)*unitC(z*1.2-Math.abs(j)*.1)
   surgeC(u-44,v-143,u,v,A,2);polygonC([[u-17,v-26],[u+4,v-31],[u+6,v+13]],B)
  }
 }else if(i===3){
  for(let u of team){
   let prev=[x,y]
   for(let j=1;j<=26;j++){
    let f=z*j/26,U=x+(u.x-x)*f,V=y+(u.y-40-y)*f+Math.sin(f*8+r*14)*19*Math.sin(Math.PI*f)
    beam(...prev,U,V,4,u.i%2?A:B)
    if((j+k)%6===0)flashC(U,V,9,'#fff7ae')
    prev=[U,V]
   }
  }
 }else if(i===4){
  for(let u of team){
   let V=(u.y+36)*z-36
   surgeC(u.x,0,u.x,V,A,5);ring(u.x,V,29,B,3,.35)
   surgeC(u.x-21,V-46,u.x+21,V-46,B,1.8)
  }
 }else{
  for(let u of team){
   let X=u.x,Y=u.y-38
   clockE(X,Y,42+18*(1-z),-r*17,B)
   if(z>.66)boltC(x,y,X,Y,k+u.i,A,1)
  }
 }
 c.restore()
}
function scatterE(a,i,x,y,z,A,B){
 // Sample the keyed combat art in tiles. Keep particle paths invariant across frame rates.
 if(!a.sheet){
  let s=document.createElement('canvas'),g=s.getContext('2d'),main=c
  s.width=s.height=180;g.imageSmoothingEnabled=false
  try{c=g;body16(a.p,90,161,141,-1,true)}finally{c=main}
  a.sheet=s
 }
 let s=a.sheet,h=easeC(z)
 for(let j=0;j<18;j++)for(let k=0;k<18;k++){
  let u=k*10-85,v=j*10-88,theta=(k*31+j*97)*.71,d=40+(k*29+j*7)%118
  let X=x+u,Y=y+v
  switch(i){
   case 0:X+=Math.cos(theta)*h*d;Y+=Math.sin(theta)*h*d+z*z*167;break
   case 1:X+=(j%2?-1:1)*h*h*d*3;Y+=Math.sin(theta)*h*7;break
   case 2:X+=Math.cos(theta)*h*76;Y+=z*z*212-h*d*.49;break
   case 3:X=x+u*(1-h)+Math.sin(theta)*z*12;Y=y+v*(1-h);break
   case 4:X+=Math.sin(theta)*h*30;Y-=z*z*d*1.8;break
   case 5:X=x+Math.cos(z*6)*u-Math.sin(z*6)*v+z*u;Y=y+Math.sin(z*6)*u+Math.cos(z*6)*v+z*v;break
  }
  c.drawImage(s,k*10,j*10,10,10,Math.round(X-5),Math.round(Y-5),10,10)
  if(z>.04&&(j+k*3)%7===0)rect(X,Y,3,3,j%2?A:B)
 }
}
function drawE(a){
 let r=unitC((t-a.time)/a.len),i=Math.max(0,indexE),A=finaleE[i][5],B=['#ff3762','#ff487e','#79faff','#ff6590','#ff7955','#6deaff'][i]
 let x=a.endE?240:130,y=141,m=margin16,z=unitC((r-.27)/.59),impact=unitC((r-.44)/.43)
 c.save()
 rect(-m,0,cv.width,270,'#04061ac5')
 if(a.loss){
  for(let [j,u] of team.entries()){
   let X=240+(j-(team.length-1)/2)*86
   c.globalAlpha=reduce?.5:1-r*.8
   body16(u,X,165+(reduce?0:34*r),90,-1)
   if(!reduce)for(let k=0;k<16;k++)rect(X-36,195-(r*180+k*9)%125,73,2,'#06071b')
  }
  c.globalAlpha=1;txt('S I G N A L   L O S T',240,56,20,pink)
  txt('CREW TELEMETRY  /  OFFLINE',240,235,12,'#ffc3ca')
  c.restore();return
 }
 if(!reduce){
  if(r>.43&&r<.55)c.translate(Math.sin(r*222)*3,Math.cos(r*161)*2)
  c.save();c.globalAlpha=a.endE?1-z:.85;motifE(i,r,x,y,A,B,a.endE);c.restore()
 }
 if(a.endE){
  if(!reduce){
   c.save();c.globalAlpha=unitC((1-z)*2);scatterE(a,i,x,y,z,A,B);c.restore()
   if(z>0){
    glowC(x,y,140,A,Math.sin(z*Math.PI)*.82)
    for(let j=0;j<60;j++){
     let u=turnC*j/60,d=easeC(z)*(52+j*71%120),dx=Math.cos(u),dy=Math.sin(u)
     c.globalAlpha=1-z;beam(x+dx*d,y+dy*d,x+dx*(d+13),y+dy*(d+13),j%3+1,j%2?A:B)
    }
    c.globalAlpha=1;ring(x,y,176*z,A,2);flashC(x,y,51*(1-z),'#ffffff')
   }
  }else body16(a.p,x,202,136,-1,true)
  if(reduce||r>.65){
   let Y=reduce?231:142
   rect(-m,Y-25,cv.width,43,'#060b22ee');txt(briefE?'CHANNEL CLOSED':finaleE[i][6],240,Y+4,21,A)
  }
 }else{
  lens61(a)
  body16(a.p,x+(reduce?0:12*Math.sin(r*Math.PI)),207,138,-1,true)
  for(let u of team){
   if(!u.hp&&u!==a.q)continue
   let kick=reduce||u!==a.q||a.negatedE?0:Math.sin(impact*Math.PI)
   body16(u,u.x+12*kick,u.y-9*kick,u.i===1?62:75,-1)
  }
  if(a.negatedE){
   for(let k of [-1,1])surgeC(x-44,y-44*k,x+44,y+44*k,aqua,2)
  }else if(!reduce)volleyE(i,r,x,y,a.q,A,B)
  contactFX60(a);burst61(a)
  if(reduce||r>.45){
   let u=a.q
   rect(u.x-23,u.y-78,46,21,dark);txt(a.d?String(a.d):'SAFE',u.x,u.y-62,15,a.d?'#fff':aqua)
  }
  rect(-m,244,cv.width,26,'#03061df5')
  txt(a.name+'  /  '+(a.negatedE?'BLOCKED':a.q.n),240,262,13,a.negatedE?aqua:B)
 }
 rect(-m,0,cv.width,31,'#04081bf7');rect(-m,30,cv.width,1,A)
 txt(a.p.n+'    /    '+(a.endE?'DEFEATED':'0'+(i+1)),240,21,15,A)
 c.restore()
}
function soundE(a){
 let s=(t-a.time)/a.len,i=Math.max(0,indexE),f=[79,1050,580,114,330,480][i],z=Math.min(1,a.len/1.95)
 for(let [j,at] of [0,a.endE?.27:.44,.69].entries()){
  if(s<at||a['fxE'+j])continue
  a['fxE'+j]=true
  if(!fx||!context())continue
  if(a.loss||a.negatedE){if(!j)swoop(a.loss?312:91,a.loss?32:1220,.48*z,.14);continue}
  if(!j){air(150,2500,.53*z,.17);swoop(f*.5,f*2,.65*z,.11,0,'triangle')}
  if(j===1){
   air(4900,83,.65*z,.44);swoop(156,31,.64*z,.25)
   for(let k=0;k<6;k++)swoop(f*(1+k*.32),[38,151,1900,41,93,2200][i],.23*z,.056,k*.054*z,i===1?'square':'triangle')
  }
  if(j===2&&a.endE){air(3900,140,.52*z,.23);swoop(f,46,.54*z,.13)}
 }
}
