// Crew plates: two casts of four rows per action, four exposures per row.
const crew62=[
 stage30(new Image(),'{{assets/crew62-0.webp}}'),
 stage30(new Image(),'{{assets/crew62-1.webp}}'),
 stage30(new Image(),'{{assets/crew62-2.webp}}'),
 stage30(new Image(),'{{assets/crew62-3.webp}}'),
 stage30(new Image(),'{{assets/crew62-4.webp}}'),
 stage30(new Image(),'{{assets/crew62-5.webp}}')
]
function cel62(i,action,k,x,y,w){
 const sheet=crew62[action*2+(i>>2)]
 w=Math.round(w)
 c.drawImage(sheet,k*160,(i%4)*160,160,160,Math.round(x-w/2),Math.round(y)-w,w,w)
}
function close62(a){return ['STRIKE','REND','PISTON RAM','PILE DRIVER'].includes(a.name)}
function crewMotion62(p,x,y,w){
 if(reduce||mode!=='battle'||!anim||!team.includes(p))return false
 const a=anim,r=unitC((t-a.time)/a.len),i=p.i
 if(a.endE||a.name==='INTERRUPTED')return false
 if(wound61(a,p)&&r>=.44&&r<.89){
  const u=(r-.44)/.45
  cel62(i,2,u<.13?0:u<.34?1:u<.67?2:3,x,y-(i===1?8:0),w)
  return true
 }
 if(!p.hp||!(a.fare?i<2:a.units?a.units.includes(p):a.p===p||a.partner===p))return false
 if(a.sig||a.fare||a.partner){
  limitPose62(i,r,x,y,w)
  return true
 }
 const cast=!close62(a)
 const k=r<.18?0:r<.37?1:r<.65?2:3
 const col=swatches[i],v=Math.sin(Math.PI*r),lift=i===1?8:0
 y-=lift
 c.save()
 if(cast){
  let d=w*(.24+v*.24)
  glowC(x,y-w*.48,d,col,.52*v)
  haloC(x,y-3,d,12,col,r*4,.22)
  for(let j=0;j<7;j++){
   let a=j*turnC/7+r*4,b=(r*1.7+j/7)%1
   rect(x+Math.cos(a)*d*(1-b*.6),y-b*w,2,3,j%2?col:'white')
  }
 }else if(k===2){
  for(let j=2;j>0;j--){
   c.globalAlpha=.16/j
   cel62(i,0,k,x+j*12,y,w)
  }
 }
 c.restore()
 cel62(i,+cast,k,x,y,w)
 return true
}
function limitPose62(i,r,x,y,w){
 const charge=r<.47,k=charge?(r<.24?0:r<.34?1:r<.41?2:3):(r<.5?0:r<.54?1:r<.74?2:3)
 cel62(i,charge?1:0,k,x,y,w)
}
// Signature motifs are local to a clipped lane. The same grammar follows each
// participant into a duet or trio. No random draws or wall-clock callbacks.
function motif62(i,x,y,u){
 const A=swatches[i],B=auxC[i]
 c.save();c.translate(x,y)
 for(let n=0;n<12;n++){
  let k=(n/12+u)%1,d=k*130,v=n*turnC/12+u*3,s=Math.sin(v),h=Math.cos(v)
  if(i===0){
   // Vex — broken scanlines.
   rect(98-d*1.6,n*8-45,6+n%4*8,2,n%3?A:B)
   if(n%3===0)rect(88-d*1.6,n*8-45,4,2,'white')
  }else if(i===1){
   let X=h*80,Y=s*35
   rect(X-5,Y-1,11,3,A);rect(X-1,Y-5,3,11,A)
  }else if(i===2){
   beam(h*37,s*37,h*(n%2?48:78),s*(n%2?48:78),2,B)
   if(n%3===0)ring(h*46,s*46,5,A,1)
  }else if(i===3){
   let X=h*75,Y=s*38
   polygonC([[X,Y-10],[X+5,Y],[X,Y+10],[X-5,Y]],n%2?A:B)
  }else if(i===4){
   polygonC([[h*80,s*54],[h*46,s*30],[Math.cos(v+.19)*72,Math.sin(v+.19)*47]],n%2?A:B)
  }else if(i===5){
   beam(d-60,-55,d-90,-12,3,A);beam(d-60,56,d-30,12,2,B)
  }else if(i===6){
   for(let z of [-1,1])beam(d-65,z*49,d-53,z*34,7,n%2?A:'#211525')
  }else{
   let X=n*13-71,Y=22*Math.sin(v*2)
   beam(X,Y,X,-Y,1,'#97d8ff');ring(X,Y,3,A,2);ring(X,-Y,3,B,2)
  }
 }
 c.restore()
}
function crescendo62(a){
 if(reduce)return
 const r=unitC((t-a.time)/a.len),ids=a.link?.ids||[a.p.i],N=ids.length
 // Leave the illustrated Atlas launch and the original opening portraits intact.
 seal62(a,r)
 let start=a.link?.k===13?.475:(a.link?a.link.k>=8:a.p.i>=6)?.21:.30
 let end=a.link?.k===13?.59:.55
 if(r<=start||r>=end)return
 const u=(r-start)/(end-start),W=cv.width,L=-margin16
 const H=184/N,open=unitC(u*7)*unitC((1-u)*7)
 c.save();c.globalAlpha=open;rect(L,35,W,190,"#06071c");c.restore()
 for(let j=0;j<N;j++){
  const i=ids[j],A=swatches[i],B=auxC[i],Y=134+(j-(N-1)/2)*H
  const v=unitC(u*1.25-j*.09),shift=(1-easeC(v*2))*W-easeC((v-.84)*6)*W
  const X=240+shift+(j%2?-1:1)*(N===1?0:57)-v*26
  c.save()
  c.beginPath();c.rect(L,Y-open*H*.5,W,H*open);c.clip()
  rect(L,Y-H/2,W,H,'#06071cf5')
  glowC(X,Y,H*1.23,A,.62)
  for(let h=0;h<24;h++){
   let x=L+W*((h*.618+2-v*1.55)%1),y=Y+H*((h*17%24)/24-.5)
   beam(x,y,x+30+h*3,y-5,h%4?1:2,(h%3?A:B)+'80')
  }
  motif62(i,X-82,Y,v);motif62(i,X+82,Y,v)
  let w=N===1?172:N===2?88:58
  cel62(i,v<.48?1:0,v<.22?1:v<.48?2:v<.6?1:2,X,Y+w*.5,w)
  rect(L,Y-open*H*.5,W,2,A);rect(L,Y+open*H*.5-2,W,2,B)
  c.restore()
 }
}
// Coloured fragments converge at the committed contact, then fan back out.
// The inner gap protects the target and heal/damage numbers.
function seal62(a,r){
 if(reduce||r<.55||r>.88)return
 const ids=a.link?.ids||[a.p.i],u=(r-.55)/.33
 c.save()
 c.beginPath();c.rect(-margin16,35,cv.width,186);c.clip()
 c.globalAlpha=Math.sin(Math.PI*Math.sqrt(u))*.88
 for(let [q,d] of a.hits){
  if(!d)continue
  let x=q.x,y=q.y-34
  for(let n=0;n<18;n++){
   const id=ids[n%ids.length],col=d<0?'#83ffbe':swatches[id]
   const b=n*turnC/18+u*(id%2?-1:1),dx=Math.cos(b),dy=Math.sin(b)
   const radius=28+(n%3*7+36)*easeC(u)
   let X=x+dx*radius,Y=y+dy*radius*.64
   if(d<0){rect(X-3,Y,7,1,col);rect(X,Y-3,1,7,col)}
   else if(id===7)ring(X,Y,1+n%4,col,1)
   else if(id===0)rect(X,Y,4+n%8,2,col)
   else if(id===3||id===2)flashC(X,Y,n%2?6:4,col)
   else beam(X,Y,X+dx*11,Y+dy*7,id===6?4:2,col)
  }
 }
 c.restore()
}
