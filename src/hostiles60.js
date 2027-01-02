// The four 5x4 plates follow bestiary order, skipping the eight animated R37B strips.
// Last four cells are alternate illustrations for the loader, Redactor and Interval.
const hunters60=stage30(new Image(),'{{assets/hunters60.webp}}')
const plates60=[
 stage30(new Image(),'{{assets/hostiles60-0.webp}}'),
 stage30(new Image(),'{{assets/hostiles60-1.webp}}'),
 stage30(new Image(),'{{assets/hostiles60-2.webp}}'),
 stage30(new Image(),'{{assets/hostiles60-3.webp}}')
]
const rulers60=[
 stage30(new Image(),'{{assets/sovereigns60-0.webp}}'),
 stage30(new Image(),'{{assets/sovereigns60-1.webp}}')
]
const slot60=new Map()
for(let n=0;n<84;n++)if(monster59[n]===undefined)slot60.set(n,slot60.size)
const flying60=new Set([3,6,10,14,16,19,23,29,30,35,38,41,42,50,51,53,54,57,61,68,69,75,77,83])
const wings60=new Set([6,16,29,38,41,45,54,61,69,75])
const coils60=new Set([3,7,10,19,25,33,35,51,57,72,81])
const hue60=['#ffad48','#69faff','#b491ff','#fb5b86','#ffdb79','#98daff','#db7dff','#ffdf84']
function ruler60(p){
 if(!p.kind&&p.i===3)return 0
 if(p.kind?.id===129)return split29||duel54?.f===p&&duel54.phase===3?7:6
 if(p.n==='REDACTOR'||p.n==='THE REDACTOR')return 1
 return ({39:2,55:3,71:4,83:5})[p.kind?.id]
}
function cell60(sheet,n,x,y,w,h=w,cols=5){
 w=Math.round(w);h=Math.round(h)
 c.drawImage(sheet,n%cols*160,Math.floor(n/cols)*160,160,160,Math.round(x-w/2),Math.round(y)-h,w,h)
}
function diadem60(i,x,y,w,phase,z,casting){
 const col=hue60[i],r=w*(.44+.02*phase),cy=y-w*.43
 c.save()
 c.globalAlpha*=casting?.85:.48
 for(let k=0;k<6+phase*2;k++){
  let a=k*Math.PI/(3+phase)+z*(i===5?-1:1),u=Math.cos(a),v=Math.sin(a)
  let X=x+u*r,Y=cy+v*r
  switch(i){
   case 0: rect(X-3,Y,6,2,k%2?gold:col);break
   case 1: rect(X-8,Y,16,3,'#080518');rect(X-8,Y,4,1,pink);break
   case 2: beam(X,Y,X,cy+v*r*.68,1,col);rect(X-1,Y,3,3,gold);break
   case 3: ring(X,Y,2+Math.sin(a*3+z),col,1);break
   case 4: rect(X-2,Y,5,1,col);rect(X,Y-2,1,6,col);break
   case 5: beam(X,Y,X-u*6,Y-v*6,1,col);break
   default: beam(X,Y,X-v*7-u*3,Y+u*7-v*3,2,col)
  }
 }
 if(i===5||i>5)ring(x,cy,r,col,1)
 if(phase>1)ring(x,y,r*.86,col,1,.18)
 c.restore()
}
function sovereign60(p,i,x,y,w,frame){
 const state=duel54?.f===p?duel54:null,phase=state?.phase||1
 let z=reduce?0:t*(.75+phase*.22),lift=i>=5?w*.045+(reduce?0:Math.sin(z*3)*2):0
 let size=w*(w<90?1.06:1),h=size
 if(!reduce&&!frame)h+=Math.sin(z*3)*2
 if(!reduce&&anim?.endE&&anim.p===p)frame=3
 if(foes.includes(p)&&mode==='battle'&&!anim?.endE){
  diadem60(i,x,y,w,phase,z,frame===1)
  if(!reduce&&state&&t>=state.flash&&t-state.flash<.64){
   const u=(t-state.flash)/.64
   c.save();c.globalAlpha*=.45*(1-u)
   cell60(rulers60[i>>2],i%4*4+3,x,y,size*(1+u),size*(1+u),4)
   c.restore()
  }
 }
 // Low stances keep their feet on the same baseline, even in boss cut-ins.
 cell60(rulers60[i>>2],i%4*4+frame,x,y-lift,size,h,4)
}
function hostile60(p,x,y,w,frame){
 const hunt=p.kind?.id>=100&&p.kind.id<114?p.kind.id-100:!p.kind&&p.i>=4&&p.i<=5?p.i+10:-1
 if(hunt>=0&&frame===3){exposure61(poses61[8],hunt,4,x,y-(hunt===15?10:0),w);return true}
 if(hunt>=0&&frame===2){
  cell60(hunters60,hunt,x,y-(hunt===15?10:0),w,w,4)
  if(hunt===13)ring(x+w*.28,y-w*.32,w*.17,gold,2,.65)
  if(hunt===12)for(let d of [-1,1])beam(x+d*w*.28,y-4,x+d*w*.37,y-12,2,gold)
  return true
 }
 const boss=ruler60(p)
 if(boss!==undefined){sovereign60(p,boss,x,y,w,frame);return true}
 let id=p.kind?.id,n=slot60.get(id)
 if(n===undefined)return false
 const img=plates60[Math.floor(n/20)],air=flying60.has(id),wing=wings60.has(id)
 const z=reduce?0:t*(2.8+id%5*.46)+id+(p.slot||0),s=reduce?0:Math.sin(z)
 let size=Math.round(w*(w<90?.86:.83))
 let h=size*(1+s*.019+[0,-.105,.025,-.045][frame])
 let width=size*(1+[0,.04,.07,-.03][frame]+(wing&&!reduce?.065*Math.sin(z*2):0))
 y-=air?size*.085+s*3:0
 if(frame===2||frame===3){
  const plate=Math.floor(n/20)+(frame===3?4:0)
  const reach=frame===2?1.13:1.02
  exposure61(poses61[plate],n%20,5,x,y,size*reach)
  return true
 }
 c.save()
 c.translate(Math.round(x),Math.round(y))
 let lean=[0,.08,-.105,.14][frame]
 if(lean)c.transform(1,0,lean,1,0,0)
 if(!reduce&&coils60.has(id)){
  let u=n%5*160,v=Math.floor(n%20/5)*160
  for(let k=0;k<10;k++){
   let a=Math.round(h*k/10),b=Math.round(h*(k+1)/10)
   let dx=Math.sin(z*1.65+k*.7)*size*.032*(1-k/10)
   c.drawImage(img,u,v+k*16,160,16,Math.round(-width/2+dx),a-Math.round(h),Math.round(width),b-a)
  }
 }else cell60(img,n%20,0,0,width,h)
 c.restore()
 return true
}
// Keep particles transient. Their positions are a pure function of the current strike.
function contactFX60(a){
 if(!a?.p||!a.q||a.endE||a.loss||a.negatedE||a.name==='INTERRUPTED'||a.huntEnd||a.huntRise||reduce)return
 let r=(t-a.time)/a.len
 if(r<.14||r>.84)return
 let foe=foes.includes(a.p),trait=foe?a.p.kind?.trait||'heavy':''
 let col=foe?tell59[trait]||pink:swatches[a.p.i]||aqua
 c.save()
 c.beginPath();c.rect(-margin16,64,cv.width,181);c.clip()
 for(let [q,d] of a.hits||[[a.q,a.d]]){
  if(!q||!Number.isFinite(q.x)||!d)continue
  let x=q.x,y=q.y-33,u=clamp((r-.44)/.4,0,1)
  let X=a.castE?130:a.p.x,Y=a.castE?143:a.p.y-38
  if(r<.44){
   if(!foe||!['shot','fire','drain','delay','venom'].includes(trait))continue
   let k=(r-.14)/.3
   for(let j=0;j<6;j++){
    let f=Math.max(0,k-j*.028),v=trait==='venom'?Math.sin(f*Math.PI)*36:0
    rect(X+(x-X)*f,Y+(y-Y)*f-v,6-j,5-j*.55,j?col:'white')
   }
   continue
  }
  c.globalAlpha*=1-u
  if(d<0){
   for(let j=0;j<5;j++){
    let px=x+Math.cos(j*4)*20,py=y+18-u*41-j*5
    rect(px-3,py,7,1,'#67ffb1');rect(px,py-3,1,7,'#67ffb1')
   }
  }else if(trait==='drain'||trait==='leech'){
   for(let j=0;j<6;j++){
    let f=Math.max(0,u*1.3-j*.06)
    rect(x+(X-x)*f,y+(Y-y)*f+Math.sin(f*7+j)*9,3,3,col)
   }
  }else if(trait==='heavy'||trait==='guard'||a.p.i===5&&!foe){
   for(let j=-4;j<=4;j++){
    let h=25*Math.abs(Math.sin(j*7+1))*Math.sin(u*Math.PI)
    rect(x+j*10*u,q.y-h,4,h,col)
   }
   ring(x,q.y,8+u*46,col,2,.23)
  }else if(trait==='fire'||trait==='venom'||trait==='delay'){
   for(let j=0;j<9;j++){
    let a=j*2.4+u*3,px=x+Math.cos(a)*(10+21*u),py=y+Math.sin(a)*17-u*18
    if(trait==='venom')ring(px,py,1+j%4,col,1)
    else rect(px,py,2,trait==='fire'?7:2,col)
   }
  }else{
   for(let k=-1;k<=1;k++){
    let b=x+k*9-14+u*24
    beam(b,y+17,b+26*(1-u),y-19+u*36,k?1:3,k?col:'white')
   }
  }
  c.globalAlpha=1
 }
 c.restore()
}
