function motion(){
let a=anim,r=a?clamp((t-a.time)/a.len,0,1):0,h=clamp((r-.44)/.56,0,1),hit=h>0&&h<.22
const ease70=v=>{v=clamp(v,0,1);return v*v*(3-2*v)}
let surge=reduce?0:ease70((r-.15)/.26)-ease70((r-.63)/.34)
let magic=a&&['STORM','BREACH','PATCH'].includes(a.name)
if(magic)rect(-margin16,0,cv.width,270,'rgba(5,3,37,'+.54*Math.sin(Math.PI*r)+')')
c.save()
if(!reduce&&hit&&a.d>0)c.translate(Math.round(3*Math.sin(h*90)),Math.round(2*Math.cos(h*80)))
for(let p of [enemy,...team]){
let acting=a?.fare?p.i<2&&p!==enemy:a?.p===p,foe=p===enemy,damage=wound61(a,p)
let kick=damage&&!reduce?Math.sin(Math.PI*Math.min(1,h*2.3)):0;let x=p.x+(foe?-1:1)*kick*(p.hp?10:19),y=p.y-kick*7+(damage&&!p.hp&&!reduce?Math.round(h*18):0)
if(damage&&!p.hp&&h>0&&!reduce){for(let z=0;z<13;z++)rect(x+Math.cos(z*5)*h*44,y-34+Math.sin(z*5)*h*44,2,2,z%2?pink:gold)}if(!p.hp&&(!damage||h>.55))c.globalAlpha=.25
if(damage&&hit&&!reduce)c.filter='brightness(1.65)'
if(!foe)x=Math.min(x,480+margin16-(acting?52:39))
if(foe){
x=Math.max(x,(foes.length>1?40:82)-margin16)
let ranged=wild?['shot','drain','delay','fire'].includes(wild.trait):p.i!==4
if(acting&&!reduce&&a.name!=='INTERRUPTED'){x+=surge*(ranged?25:a.q.x-x-73);y-=Math.sin(surge*Math.PI)*24}
contact16(p,x,p.y);body16(p,x,y,hunt24?164:foes.length>1?79:wild?144:[156,148,110][p.i-3],-1,true)
if(p.guard)ring(x,y-40,43,aqua,2)
}else if(p.i>=4){let k=acting?(r<.25?1:r<.65?2:3):0
x-=acting?surge*(close62(a)?p.x-enemy.x-54:15):0;contact16(p,x,p.y);body16(p,x,y,acting?94:76,acting?k:-1)
}else if(p.i===3){x-=acting?surge*22:0;contact16(p,x,p.y);body16(p,x,y,acting?88:76,acting?(r<.32?1:r<.73?(a.name==='VEIL'?3:2):0):-1)
}else if(acting&&a.name!=='MEDKIT'){
let k=r<.18?0:r<.38?1:r<.62?2:3
let size=[102,78,103][p.i]
if(!a.fare)x-=surge*[close62(a)?Math.max(47,p.x-enemy.x-65):22,24,27][p.i];y-=Math.sin(surge*Math.PI)*12
if(!reduce&&close62(a)&&!a.fare&&!p.i&&r>.2&&r<.56){c.globalAlpha=.24;for(let j=1;j<=3;j++)cel62(0,0,1,x+j*24,y+9,size);c.globalAlpha=1}
contact16(p,x,p.y);body16(p,x,y,size,k)
}else{contact16(p,x,p.y);body16(p,x,y,[76,64,85][p.i])}
c.filter='none';c.globalAlpha=1
if(p.hp&&!foe&&pulse&&p===active)guard16(p);if(active===p)txt('▼',p.x,p.y-84,14,gold)
if(p.poison)txt('TOX ×'+p.poison,x,y+10,10,'#bdff7a')
}
if(a?.name==='INTERRUPTED'){
 const x=enemy.x,y=Math.max(76,enemy.y-(foes.length>1?47:82))
 if(!reduce){
  c.globalAlpha=1-r
  for(let i=0;i<12;i++){
   let z=i*Math.PI/6,dx=Math.cos(z),dy=Math.sin(z),k=22+r*47
   beam(x+dx*k,y+dy*k,x+dx*(k+10),y+dy*(k+10),3,i%2?gold:aqua)
  }
  c.globalAlpha=1
 }
 rect(x-44,y-11,88,21,dark);txt('B R E A K',x,y+4,13,aqua)
}else if(a?.rig!=null){supportFX26(a)}else if(a){
let {p,q,d,name}=a,x=q.x,y=q.y-(q===enemy?62:37),col=d<0?aqua:p===enemy?pink:[aqua,gold,'#cd8dff','#dd85ff','#76ffb8','#ff8855',gold,aqua][p.i]
c.save();c.globalCompositeOperation='lighter'
if(a.fare){c.globalCompositeOperation="source-over";returnArtB(a,r)}else if(a.hits)spellFx(a,r);else if(p!==enemy&&p.i===3&&d>=0)psiFX(a,r);else if(d<0){
for(let u of team)if((name==='PATCH'&&u.hp)||q===u){
ring(u.x,u.y-43*r,32*Math.sin(r*Math.PI),aqua,2,.36)
for(let j=0;j<7;j++)txt('+',u.x+24*Math.sin(j*13+r*5),u.y-(j*13+r*64)%83,13,aqua)}
}else if(name==='STORM'){
ring(x,211,79*Math.sin(Math.PI*r),col,3,.3)
for(let j=0;j<12;j++)rect(x+68*Math.cos(j*.524+3*r),210+19*Math.sin(j*.524+3*r),4,4,gold)
if(r>.3&&r<.81)for(let j=0;j<4;j++){
let u=x+Math.sin(j*4)*65,v=34
for(let k=1;k<=10;k++){let xx=x+(k===10?0:Math.random()*54-27),yy=34+(y-15)*k/10;beam(u,v,xx,yy,j?2:5,j?col:'white');u=xx;v=yy}}
}else if(name==='BREACH'){
for(let j=0;j<6;j++){let w=18+j*8;ring(x,y,w*(1-r*.5),j%2?aqua:pink,1);if(r<.72)txt((j+Math.floor(t*20)).toString(16),x+Math.sin(j*8+r)*50,y+j*18-48,13,aqua)}
if(hit)for(let k=0;k<20;k++)rect(x-75+Math.random()*110,y-56+Math.random()*112,42,2,aqua)
}else if(p.i===0||p.i===4||p===enemy&&wild&&['rush','venom','heavy'].includes(wild.trait)){
if(r>.32&&r<.72)for(let j=0;j<3;j++){let b=x+j*12-12;beam(b-44,y+44,b+44,y-44,8-j*2,col);beam(b-45,y+47,b+45,y-47,2,'white')}
}else if(r>.28&&r<.69){
let u=p.x+(p===enemy?55:-54),v=p.y-39
for(let j=0;j<3;j++){let f=clamp((r-.28-j*.052)/.18,0,1),g=Math.max(0,f-.25)
beam(u+(x-u)*g,v+(y-v)*g,u+(x-u)*f,v+(y-v)*f,5,col)
ring(u+(x-u)*f,v+(y-v)*f,5+j,col,2)}
}
if(!reduce&&h>0&&!a.hits){c.globalAlpha=1-h;ring(x,y,65*h,col,3)
for(let i=0;i<31;i++){let u=Math.sin(8*i)*(50+i),v=Math.cos(8*i)*(50+i)
beam(x+u*h,y+v*h,x+u*h*1.2,y+v*h*1.2,i%3+1,col)}}
c.restore()
if(h>0&&d!==0&&!a.hits)txt((d<0?'+':'')+Math.abs(d),x,y-8-32*h,hit?26:20,col)
}
c.restore()}
