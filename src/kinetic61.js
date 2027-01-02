// R37D • Strike and recoil plates follow the original slot order.
const poses61=[
 stage30(new Image(),'{{assets/poses61-0.webp}}'),
 stage30(new Image(),'{{assets/poses61-1.webp}}'),
 stage30(new Image(),'{{assets/poses61-2.webp}}'),
 stage30(new Image(),'{{assets/poses61-3.webp}}'),
 stage30(new Image(),'{{assets/poses61-4.webp}}'),
 stage30(new Image(),'{{assets/poses61-5.webp}}'),
 stage30(new Image(),'{{assets/poses61-6.webp}}'),
 stage30(new Image(),'{{assets/poses61-7.webp}}'),
 stage30(new Image(),'{{assets/poses61-8.webp}}'),
 stage30(new Image(),'{{assets/poses61-9.webp}}'),
 stage30(new Image(),'{{assets/poses61-10.webp}}'),
]
const side61={rootwatch:0,tithe46:1,mindFare:2,kinJaw:3}
function exposure61(img,n,cols,x,y,w,h=w){
 c.drawImage(img,n%cols*144,Math.floor(n/cols)*144,144,144,Math.round(x-w/2),Math.round(y-h),Math.round(w),Math.round(h))
}
function sidePose61(p,x,y,w,k){
 const core=p===foes[1],idx=side61[mission],z=reduce?0:Math.sin(t*3+p.x)
 const size=w*(core?1.19:.84)
 exposure61(poses61[core?9:10],idx+(k===3?8:k===2?4:0),4,x,y-3*z,size,size*(k===1?.91:1))
}
function wound61(a,p){
 return !!a&&((a.q===p&&a.d>0)||a.hits?.some(([q,d])=>q===p&&d>0))
}
// A single reusable snapshot bridges changes in canvas width and camera origin.
const still61=document.createElement('canvas')
let cut61=null
function shutter61(to){
 cut61=null
 if(reduce||!cv.width||!cv.height)return
 const win=to==='win'
 if(still61.width!==cv.width)still61.width=cv.width
 if(still61.height!==cv.height)still61.height=cv.height
 const g=still61.getContext('2d')
 g.clearRect(0,0,cv.width,cv.height);g.drawImage(cv,0,0)
 cut61={to,at:t,len:(win?.36:.46)*(fastC?.62:1),win}
}
function splice61(){
 const a=cut61
 if(!a)return
 const u=clamp((t-a.at)/a.len,0,1)
 if(mode!==a.to||reduce||u>=1||mode==='battle'&&(active||anim)){cut61=null;return}
 const col=a.win?gold:hunt24?.r?.[4]||hue60[duel54?.i]||aqua
 c.save()
 c.setTransform(1,0,0,1,0,0)
 const W=cv.width,H=cv.height,pad=Math.round((W-still61.width)/2)
 for(let j=0;j<18;j++){
  let y=j*15,sign=j%2?1:-1
  let k=clamp(u*1.38-Math.abs(j-8.5)*.035,0,1)
  if(k===1)continue
  let dx=Math.round(sign*W*k*k)
  c.globalAlpha=1-k*.66
  rect(dx,y,W,15,'#080c21')
  c.drawImage(still61,0,y,still61.width,15,pad+dx,y,still61.width,15)
  let edge=dx+(sign<0?W:0)
  rect(edge-2,y,4,15,col)
  rect(edge-sign*14,y+4,12,1,'white')
 }
 c.globalAlpha=Math.sin(Math.PI*u)*.65
 let mid=W*.5
 for(let j=0;j<18;j++){
  let dx=(j%2?1:-1)*u*u*W*.47
  rect(mid+dx,55+j*10,dx*.18,1,j%3?col:'white')
 }
 c.restore()
}
// Effects run behind the command overlays. No wall timers or combat RNG.
function lens61(a){
 if(reduce||!a?.p||!a.q||a.d<=0||a.huntRise||a.huntEnd||a.negatedE||a.endE)return
 const r=(t-a.time)/a.len
 if(r<.12||r>.77)return
 const foe=foes.includes(a.p),h=foe?tell59[a.p.kind?.trait]||pink:swatches[a.p.i]||aqua
 const tension=Math.sin(Math.PI*(r-.12)/.65)
 const W=cv.width,m=margin16
 c.save()
 c.beginPath();c.rect(-m,65,W,179);c.clip()
 c.globalAlpha=tension*(a.castE?.75:.38)
 rect(-m,65,W,179,'#06051b')
 for(let i=0;i<26;i++){
  const k=(r*2.7+i*.381)%1,side=i%2?1:-1
  let x=240+side*W*(.23+.33*k),y=145+((i*37%141)-70)*(.55+k)
  beam(x,y,x+side*k*42,y+(y-145)*.15,i%5?1:2,i%4?h:'white')
 }
 c.restore()
}
function burst61(a){
 if(!a?.p||reduce||a.endE||a.negatedE||a.huntEnd||a.huntRise)return
 const u=((t-a.time)/a.len-.44)/.39
 if(u<0||u>1)return
 const hostile=foes.includes(a.p),col=hostile?tell59[a.p.kind?.trait]||pink:swatches[a.p.i]||aqua
 c.save()
 c.beginPath();c.rect(-margin16,65,cv.width,178);c.clip()
 for(let [p,d] of a.hits||[[a.q,a.d]]){
  if(!p||!(d>0))continue
  let x=p.x,y=p.y-(hostile||foes.length>1?34:55),fatal=!p.hp
  let scale=fatal?1.35:1
  c.globalAlpha=(1-u)**2
  if(u<.33){
   let size=scale*(1-3*u)
   for(let j=0;j<8;j++){
    let b=j*Math.PI/4+.23,l=(j%2?20:38)*size
    beam(x,y,x+l*Math.cos(b),y+l*Math.sin(b),3*size,j%2?col:'white')
   }
  }
  for(let k=0;k<(fatal?20:10);k++){
   let angle=k*2.4+x,dist=(10+Math.sqrt(u)*(21+k%5*8))*scale
   let X=x+Math.cos(angle)*dist,Y=y+Math.sin(angle)*dist*.76+26*u*u
   rect(X,Y,k%3+1,2,k%2?col:'white')
  }
  if(fatal){
   c.globalAlpha=.75*Math.sin(Math.PI*u)
   for(let k=0;k<9;k++)rect(x-26+Math.sin(k*9)*24*u,y+7*k-28,52*(1-u),2,k%3?col:'white')
  }
 }
 c.restore()
}
