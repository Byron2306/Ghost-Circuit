// Battle frames are keyed once and measured at the actual pixel scale.
// The last substantial opaque row is the point of contact, regardless of atlas padding.
const frames16=new Map()
let pixels30=0
function clearFrames30(limit=0){
 while(frames16.size&&(frames16.size>96||pixels30>limit)){
  const [key,{s}]=frames16.entries().next().value
  pixels30-=s.width*s.height;frames16.delete(key);s.width=0
 }
}
function body16(p,x,y,w,pose=-1,foe=false){
 if(!foe&&pose<0)stance59(p,x,y,w)
 let action=foe?acting59(p,x,y,w):0
 if(foe&&mission==='kinJaw'&&foes.includes(p)){let core=p===foes[1];return ship48(core?4:5,x,y+(reduce?0:4*Math.sin(t*3)),core?Math.round(w*1.55):w)}
 if(foe&&mission==='mindFare'&&foes.includes(p)){let core=p===foes[1];return prop47(core?2:3,x,y+(reduce||core?0:Math.sin(t*5)*5),core?Math.round(w*1.45):w)}
 if(foe&&mission==='tithe46'&&foes.includes(p)){let core=p===foes[1];return saint46(core?3:5,x,y+(reduce?0:Math.sin(t*3)*3),core?Math.round(w*1.45):w)}
 if(foe&&mission==='rootwatch'&&foes.includes(p)){let core=p===foes[1];return prop45(core?3:2,x,y,core?Math.round(w*1.35)+(reduce?0:Math.round(Math.sin(t*4)*4)):w)}
 if(!foe&&p.i===7)return bowlT(x,y,w,pose)
 if(foe&&p.rewindT)return formT(p,x,y,w)
 if(foe&&hostile60(p,x,y,w,action))return
 if(foe&&enemy59(p,x,y,w,action))return
 let kind=foe?p.kind:null
 let key=[foe,kind?.id??p.i,w,pose].join(':')
 let f=frames16.get(key)
 if(f){frames16.delete(key);frames16.set(key,f)}else{
 let s=document.createElement('canvas'),base=w+26
 s.width=w+8;s.height=w+36
 let ctx=s.getContext('2d',{willReadFrequently:true}),center=Math.floor(s.width/2),main=c
 ctx.imageSmoothingEnabled=false
 try{
 c=ctx
 if(kind)enemyArt(kind.id,center,base,w)
 else if(!foe&&p.i>=4)draw8(p.i,center,base,w,Math.max(0,pose))
 else if(!foe&&p.i===3)psi(Math.max(0,pose),center,base,w)
 else if(!foe&&pose>=0)icon(p.i*4+pose,center,base,w,poses)
 else c.drawImage(group30,p.i%3*256,Math.floor(p.i/3)*256,256,256,center-Math.floor(w/2),base-w,w,w)
 }finally{c=main}
 let data=ctx.getImageData(0,0,s.width,s.height).data,top=s.height,bottom=0
 for(let j=0;j<s.height;j++){
 let n=0
 for(let i=0;i<s.width;i++)if(data[(s.width*j+i)*4+3]>150)n++
 if(n>=Math.max(2,w*.032)){bottom=j+1;top=Math.min(top,j)}
 }
 if(bottom<=top){top=0;bottom=s.height}
 f={s,center,top,bottom};frames16.set(key,f);pixels30+=s.width*s.height;clearFrames30(2097152)
 }
 let hover=foe&&!kind&&p.i===5||!foe&&p.i===1||kind&&[75,79].includes(kind.id),phase=t*3.4+(p.x||0)
 let lift=hover?8+(reduce?0:Math.sin(phase)*2):0
 let h=f.bottom-f.top,breath=pose<0&&!reduce?Math.sin(phase)*h*.013:0
 let height=Math.round(h+breath)
 if(action){
  c.save();c.translate(Math.round(x),Math.round(y))
  c.transform(1,0,[0,.055,-.09,.12][action],[1,.94,1.035,.96][action],0,0)
  c.translate(-Math.round(x),-Math.round(y))
 }
 let xx=Math.round(x-f.center),yy=Math.round(y-lift-height)
 if(hover&&!reduce){for(let i=-1;i<=1;i++){let glow=foe?pink:aqua;rect(x+6*i-1,y-lift+1,2,2+2*Math.sin(t*19+i),glow);rect(x+6*i-3,y,7,1,glow+"85")}}
 c.drawImage(f.s,0,f.top,f.s.width,h,xx,yy,f.s.width,height)
 if(action)c.restore()
}
function arrange16(){
 let a=team.length===4?[[266,157],[326,186],[382,214],[440,242]]:team.length===3?[[282,167],[354,201],[428,237]]:[[310,176],[403,229]]
 team.forEach((p,i)=>{[p.x,p.y]=a[i]})
 let b=foes.length===3?[[54,145],[155,191],[64,242]]:foes.length===2?[[64,157],[157,227]]:[[109,225]]
 foes.forEach((p,i)=>{[p.x,p.y]=b[i]})
}
const deck16=document.createElement('canvas')
let deckKey16='',deckTone16
function buildDeck16(){
 let bg16=pier15()?station15:cathedral()?rose13:orchard()?black12:metro()?cityBG:zone===12?choir10:inArk()?ark:bg
 const W=cv.width,m=margin16
 deck16.width=W;deck16.height=270
 let ctx=deck16.getContext('2d')
 ctx.imageSmoothingEnabled=false
 let n=zone===0?0:zone-1
 if(zone<5&&zone!==1){
 let u=stage6.width/2,v=stage6.height/2
 ctx.drawImage(stage6,n%2*u+3,Math.floor(n/2)*v+3,u-6,v-6,0,0,W,Math.round(W*9/16))
 }else ctx.drawImage(bg16,0,0,W,Math.round(W*9/16))
 let h=deckTone16=pier15()?hue15():cathedral()?lights[aisle()]:orchard()?tint12[grove()]:metro()?hues[district()]:inArk()?'#6bd9ff':zone===4?'#bb8eff':zone===5?'#fc709c':'#72dac8'
 let wood=orchard()||zone===4,metal=!wood&&(inArk()||zone===2||zone===5)
 const r=(x,y,w,b,v)=>{ctx.fillStyle=v;ctx.fillRect(Math.round(x),Math.round(y),w,b)}
 const line=(x,y,X,Y,v,w=1)=>{ctx.strokeStyle=v;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()}
 let shade=ctx.createLinearGradient(0,0,0,270)
 for(let [s,v] of [[0,'#05071496'],[.31,'#040a2044'],[.5,'#090d2285'],[1,'#07081ac9']])shade.addColorStop(s,v)
 r(0,0,W,270,shade)
 // Broad contact plane with a vanishing point shared by the whole formation.
 let floor=ctx.createLinearGradient(0,116,0,270)
 floor.addColorStop(0,'#11122ade');floor.addColorStop(.42,'#15182aea');floor.addColorStop(1,'#070c1cfc')
 r(0,116,W,154,floor)
 r(0,116,W,152,h+'16')
 let seed=zone+718,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 if(metal){
 r(0,112,W,5,'#080d1e');r(0,112,W,1,h+'ae')
 for(let x=0;x<W;x+=38){r(x,114,17,2,h+'99');r(x+20,113,2,4,'#405074')}
 for(let i=-18;i<=18;i++){
 line(W/2+i*23,117,W/2+i*93,270,'#030616a6',2)
 line(W/2+i*23+1,117,W/2+i*93+3,270,h+'2d')
 }
 for(let j of [122,131,144,162,186,218,261]){
 r(0,j,W,2,'#06091aac');r(0,j+2,W,1,h+'42')
 for(let x=0;x<W;x+=48){r(x,j+4,4,1,h+'6a');r(x+6,j+4,2,1,h+'35')}
 }
 for(let x=0;x<W;x+=74){
 for(let j=0;j<5;j++)r(x+j*4,252,2,6,h+'67')
 r(x,226,41,2,h+'44')
 }
 }else{
 for(let j=0;j<1100;j++){
 let y=116+rand()*154,x=rand()*W
 r(x,y,Math.ceil(rand()*14),rand()>.8?2:1,rand()>.45?'#06051272':h+'19')
 }
 for(let j=0;j<45;j++){
 let x=rand()*W,y=116+rand()*150
 line(x,y,x+20,y+3,h+'35');line(x+20,y+3,x+29,y+11,'#040715b0')
 }
 if(wood)for(let i=0;i<15;i++){
 let x=rand()*W
 for(let j=0;j<45;j++){let X=x+Math.sin(j*.16+i)*7+j*1.7,Y=112+j*3;r(X,Y,4,4,'#0b051585');r(X,Y,1,3,h+'35')}
 }
 }
 for(let i=0;i<72;i++){let x=rand()*W;for(let j=0;j<10;j++)r(x+rand()*5,119+j*rand()*7,Math.ceil(rand()*8),1,h+'20')}
 let edge=ctx.createLinearGradient(0,0,W,0)
 edge.addColorStop(0,'#05061aa0');edge.addColorStop(.2,'#04061100');edge.addColorStop(.8,'#04061100');edge.addColorStop(1,'#05061aa0')
 r(0,0,W,270,edge)
}
function arena16(){
 if(mission==='kinJaw'){sky48(5);rect(-margin16,0,cv.width,270,'#08051988');return}
 if(mission==='mindFare'){scene47(4);rect(-margin16,0,cv.width,270,'#08051988');return}
 if(mission==='tithe46'){arch46(7);rect(-margin16,0,cv.width,270,'#08051988');return}
 if(mission==='rootwatch'){c.drawImage(below45,772,686,760,333,-margin16,0,cv.width,270);rect(-margin16,0,cv.width,270,'#08051988');return}
 if(void29()){sky29(2);rect(-margin16,0,cv.width,270,'#050418b5');stars29(.45);return}
 if(hunt24)return skyH(hunt24.id)
 let stamp=zone+'/'+cv.width+'/'+copper15()
 if(deckKey16!==stamp){deckKey16=stamp;buildDeck16()}
 c.drawImage(deck16,-margin16,0)
 if(!reduce){
 for(let j=0;j<29;j++){
 let x=(j*173+Math.sin(t+j)*4)%cv.width-margin16
 let y=(j*41+t*(pier15()?105:12+j%4))%268
 if(orchard()||cathedral())y=270-y
 rect(x,y,1,pier15()?5:2,deckTone16+'7a')
 }
 }
}
function shadow16(x,y,w,focus,h){
 c.save()
 for(let j=0;j<3;j++){
 c.fillStyle=['#02031358','#03041696','#020311c9'][j]
 c.beginPath();c.ellipse(x,y,w*(.47-.09*j),w*(.087-.02*j),0,0,Math.PI*2);c.fill()
 }
 if(focus){
 ring(x,y,w*.39,h,1,.18)
 if(!reduce){let a=t*3;for(let i=0;i<2;i++){rect(x+Math.cos(a)*w*.39-1,y+Math.sin(a)*w*.07-1,3,2,'white');a+=Math.PI}}
 }
 c.restore()
}
function contact16(p,x=p.x,y=p.y){
 let foe=foes.includes(p),size=foe?(foes.length===1?123:76):p.i===1?48:68
 shadow16(x,y,size,p.hp&&(foe?p===chosen:p===active),foe?pink:aqua)
}
function sideEnemy16(p){
 let f=anim?(t-anim.time)/anim.len:0
 let hit=anim?.hits?.some(([u,d])=>u===p&&d>0)&&f>.44&&f<.71
 contact16(p)
 c.save()
 if(hit&&!reduce)c.filter='brightness(1.9)'
 body16(p,p.x+(hit&&!reduce?Math.sin(f*26)*4:0),p.y,79,-1,true)
 c.restore()
}
function impact16(){
 if(reduce||!anim)return
 let a=anim,f=(t-a.time)/a.len
 if(f<.41||f>.91)return
 let k=(f-.41)*2,enemyTurn=foes.includes(a.p)
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha=(1-k)**2
 for(let [q,d] of a.hits||[[a.q,a.d]]){
 let h=d<0?'#72ffad':enemyTurn?pink:swatches[a.p.i],y=q.y-35
 if(!d&&a.name!=='VEIL')continue
 ring(q.x,q.y,10+k*52,h,1,.19)
 if(d>0){
 for(let j=0;j<8;j++){
 let r=j*2.4+q.x,l=(j%3)*7+10+k*34
 beam(q.x+Math.cos(r)*l,y+Math.sin(r)*l,q.x+Math.cos(r)*(l+9),y+Math.sin(r)*(l+9),j%3?1:2,h)
 }
 }else for(let j=0;j<5;j++)ring(q.x,q.y-j*10-24*k,24,h,1,.28)
 }
 c.restore()
}
function guard16(p){
 c.save()
 let f=reduce?0:t*1.6
 c.strokeStyle='#d097ff99';c.lineWidth=1
 c.beginPath();c.ellipse(p.x,p.y-34,34,42,0,2.45,3.92);c.stroke()
 for(let j=0;j<Math.min(4,pulse);j++){
 let a=2.68+j*.28+.08*Math.sin(f)
 rect(p.x+34*Math.cos(a)-1,p.y-34+42*Math.sin(a)-1,3,3,'#efceff')
 }
 c.restore()
}
