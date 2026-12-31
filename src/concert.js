// Teamwork cut-ins. All geometry and particles are driven by playback phase.
function bannerD(l,r){
 if(l.k>=8)return metalBanner26(l)
 const fade=unitC(r/.055)*unitC((.34-r)/.075),n=l.cost,m=margin16
 c.save();c.globalAlpha=fade
 rect(-m,0,cv.width,270,'#020319e8')
 for(let j=0;j<n;j++){
  let i=l.ids[j],col=swatches[i],w=480/n,x=j*w,X=x+w/2,v=easeC((r-j*.023)/.102)
  c.save();c.translate(0,(j%2?-1:1)*180*(1-v))
  c.beginPath();c.moveTo(x+20,38);c.lineTo(x+w+19,38);c.lineTo(x+w-20,191);c.lineTo(x-19,191);c.closePath();c.clip()
  rect(x-24,38,w+48,157,'#101533')
  glowC(X,121,142,col,.8)
  for(let a=0;a<32;a++){
   let h=(a*43)%157+37,u=x+((a*73+r*860)%w)
   beam(u-60,h+12,u,h,1+a%3,col+'86')
  }
  haloC(X,124,84,32,col,r*5)
  bustC(i,X+3,24-28*r,(n===3?195:223)+r*64,r>.14&&r<.23?1:0)
  for(let h=38;h<190;h+=4)rect(x-22,h,w+44,1,'#13132330')
  beam(x+20,38,x-19,191,6,col);beam(x+w+19,38,x+w-20,191,6,col)
  rect(X-40,168,80,19,'#060924ed');txt(makeParty14()[i].n,X,182,13,col)
  c.restore()
 }
 const col=swatches[l.ids[0]],other=swatches[l.ids[n-1]]
 surgeC(-m,37,480+m,37,col,1);surgeC(-m,193,480+m,193,other,1)
 txt(l.name.toUpperCase(),240,229,28,'#ffffff')
 txt(n===3?'T R I P L E   /   L I M I T':'D U A L   /   L I M I T',240,251,11,other)
 for(let j=0;j<2;j++)flashC(240+(j?-1:1)*easeC(r*7)*196,218,14,col)
 c.restore()
}
function sceneD(a,s,x,y){
 let {k,ids}=a.link,[A,B,C]=ids.map(i=>swatches[i]),n=ids.length,pi=Math.PI,T=turnC
 const L=easeC(s*2.6),R=easeC((s-.36)*1.9),b=unitC(s*3),w=Math.sin(pi*s),step=Math.floor(s*35)
 const ox=233,oy=135
 const orb=(u,v,d,col)=>{glowC(u,v,d*3,col,.72);ring(u,v,d,col,2);flashC(u,v,d,'#ffffff')}
 const hex=(u,v,d,col,angle=0)=>{
  let pts=Array.from({length:6},(_,i)=>[u+d*Math.cos(angle+i*T/6),v+d*Math.sin(angle+i*T/6)])
  polygonC(pts,col+'29')
  pts.forEach(([X,Y],i)=>beam(X,Y,...pts[(i+1)%6],1.6,col))
 }
 // The participants launch converging energy trails in their own colours.
 a.units.forEach((u,j)=>{
  let h=swatches[u.i],X=u.x-15*w,Y=u.y-43-13*w
  glowC(X,Y,63,h,.48);ring(X,Y+32,25,h,1,.27)
  if(s<.46){
   for(let z=0;z<9;z++){
    let e=unitC(s*3.5-z*.023),f=Math.sin(pi*e)*(j%2?45:-45)
    rect(X+(ox-X)*e-3,Y+(oy-Y)*e+f-3,7-z*.6,7-z*.6,h)
   }
  }
 })
 if(k===0){
  let gate=222
  for(let j=0;j<3;j++)haloC(gate,y,(14+5*j)*b,20,j===1?B:A,s*5+j,2.25)
  let u=s<.27?s/.27:1-unitC((s-.27)/.19),v=x+(gate-x)*u
  surgeC(v,y,v+(s<.27?-1:1)*Math.min(51,Math.abs(gate-x)*.42),y,s<.27?'#ff3769':B,s<.27?2:5)
  orb(v,y,s<.27?8:17,B)
  if(s>.32)for(let j=-2;j<=2;j++)surgeC(gate,y+j*19,gate+(x-gate)*easeC((s-.32)*6),y+j*4,j%2?A:B,1.5)
 }else if(k===1){
  haloC(x,y,68*L,36,B,-s*3);haloC(x,y,55*L,12,A,s*5)
  for(let j=0;j<44;j++){
   let v=x-106+5*j,h=(4+Math.abs(Math.sin(j*.43+s*11))*46)*(1-R)
   beam(v,y-h,v,y+h,3,j%3?A:B)
  }
  for(let j=0;j<6;j++){let h=T*j/6+s*2;hex(x+66*L*Math.cos(h),y+66*L*Math.sin(h),10,B,h)}
  if(s>.28){surgeC(x-39,y+39,x+39,y-39,B,3);ring(x,y,46,'#fff8fd',3)}
 }else if(k===2){
  for(let j=-1;j<=1;j+=2){
   let u=x+j*(122-83*L)
   ring(u,232,28,B,3,.3)
   for(let z=0;z<14;z++){
    let h=z/13,v=230-(230-y+38)*h*L,X=u+Math.sin(h*6+s*8)*11+j*(21-42*h)
    hex(X,v,10-h*6,z%2?A:B,h*pi)
    if(z%3===0)polygonC([[X,v],[X-j*21,v-18],[X-j*7,v+7]],B)
   }
   let X=x+j*64,Y=-60+(y+18)*L
   surgeC(X,Y-120,X,Y,A,5)
   polygonC([[X-11,Y-19],[X+11,Y-19],[X,Y+25]],'#fff3ba')
   if(s>.31)boltC(X,Y,x,y,step,B,1)
  }
  for(let j=0;j<4;j++)ring(x,y-39+26*j,(89-44*L),j%2?A:B,2,.29)
 }else if(k===3){
  for(let [j,[u]] of a.hits.entries()){
   let X=u.x,Y=u.y-39,g=easeC((s-.055*j)*3)
   let xx=ox+(X-ox)*g,yy=oy+(Y-oy)*g
   boltC(ox,oy,xx,yy,step+7*j,j%2?A:B,1.3)
   hex(X,Y,47*g,A,s*3);hex(X,Y,33*g,B,-s*4)
   for(let h=-1;h<=1;h+=2)surgeC(X-14*g,Y+h*14*g,X+14*g,Y-h*14*g,A,1.4)
  }
  orb(ox,oy,15,B)
 }else if(k===4||k===6){
  let wall=k===6,base=wall?207:232
  if(wall){
   for(let j=0;j<11;j++){
    let u=(s*1.9+j*.17)%1,v=80+j*9,h=base-120+120*u
    surgeC(h-17,v,h,v,'#ff495f',2)
    if(u>.78)flashC(base,v,16*(1-u)*5,'#ffffff')
   }
   for(let [u] of a.hits)if(s>.29)surgeC(base,139,u.x,u.y-39,C,2)
  }else{
   boltC(base,oy,x,y,step,A,1.5)
   for(let u of team){let Y=u.y-67-((s*75+u.i*9)%40);rect(u.x-7,Y,14,4,A);rect(u.x-2,Y-5,4,14,A)}
  }
  for(let j=0;j<5;j++)for(let h=0;h<2;h++){
   let v=68+j*35+h*17,X=base+h*30
   hex(X,v,20*L,h?B:A)
   if((j+h+step)%5===0)glowC(X,v,24,A)
  }
  for(let u of team){ring(u.x,u.y-37,31*L,wall?C:B,2,1.44);glowC(u.x,u.y-38,37,A,.35)}
 }else if(k===5){
  for(let j=0;j<3;j++){
   let prev
   for(let h=0;h<=42;h++){
    let g=h/42,u=x+(357-x)*g,v=y+(157-y)*g+Math.sin(g*7+j*T/3+s*8)*44
    let color=g<.4?'#ff4277':B
    if(prev)beam(...prev,u,v,2,color)
    if((h-step)%8===0)orb(u,v,5,color)
    prev=[u,v]
   }
  }
  haloC(215,145,48,28,A,-s*6,.95);glowC(215,145,60,A)
  for(let u of team)ring(u.x,u.y-40,24+R*13,B,2,1.3)
 }else{
  let X=133,Y=121,d=58*L*(1-.85*R)
  for(let j=0;j<3;j++){
   let h=j*T/3+s*3,col=[A,B,C][j]
   haloC(X,Y,d+16+j*8,21,col,h)
   boltC(X+Math.cos(h)*176,Y+Math.sin(h)*176,X,Y,step+j,col,1.4)
  }
  glowC(X,Y,d*2.6,B,.95)
  c.beginPath();c.arc(X,Y,d,0,T);c.fillStyle='#09051c';c.fill()
  ring(X,Y,d,'#fff8ea',3);ring(X,Y,1.52*d,C,2,.28)
  if(s>.36){
   surgeC(X-255*R,Y,X+315*R,Y,B,5*(1-R)+1)
   for(let [u] of a.hits)boltC(X,Y,u.x,u.y-40,step,A,2)
   ring(X,Y,158*R,C,3)
  }
 }
}
function soundD(a){
 if(a.link.k===14)return soundTickC(a)
 if(a.link.k>=8)return metalSound26(a)
 const r=(t-a.time)/a.len,k=a.link.k,z=a.len/(a.link.cost===3?3.4:2.8)
 for(let [j,at] of [0,.12,.285,.44,.56,.68].entries()){
  if(r<at||a['cue'+j])continue
  a['cue'+j]=true;if(!fx||!context())continue
  let f=[420,860,84,1200,510,190,97,310][k]
  if(j<2){air(250,3400,.27*z,.17);swoop(f*.5,f*(j+1),.29*z,.09,0,'triangle')}
  if(j===2){
   for(let u=0;u<5;u++)swoop(f*(1+u*.3),[90,36,42,2600,1100,800,48,55][k],.26*z,.055,u*.064*z,k===3?'square':'triangle')
   air(k===2?130:3800,k===2?940:120,.48*z,.23)
  }
  if(j===3)for(let u=0;u<a.units.length;u++)swoop(80+a.units[u].i*47,1800,.29*z,.07,u*.031*z)
  if(j===4){air(5400,68,.75*z,.46);swoop(155,26,.76*z,.25);swoop(f*3,63,.33*z,.11)}
  if(j===5)for(let u=0;u<5;u++){air(6000,420,.22*z,.16,u*.045*z);swoop(f*(2+u),f*.5,.24*z,.035,u*.052*z)}
 }
}
