// R37A • Atlas coordinates are in source pixels. Only static scenery enters the wall plan.
const walls58=stage30(new Image(),'{{assets/walls58.webp}}')
const counters58=stage30(new Image(),'{{assets/counters58.webp}}')
const props58=stage30(new Image(),'{{assets/objects58.webp}}')
const picks58={sxSoup:0,song:1,sxSlip:2,sxCold:3,sxWard:4,sxCot:5,sxTape:6,sxAir:7,sxDesk:8,sxCat:9,sxClock:10,sxTicket:11,sxRail:12,sxBench:13,chef:14,medic:15}
let cutouts58,store58=0,buyer58=0
function object58(id,x,y){
 // Key the neutral backing at load size. Preserve whites enclosed by sprite outlines.
 if(!cutouts58){
  const a=document.createElement('canvas');a.width=a.height=512
  const g=a.getContext('2d');g.drawImage(props58,0,0,512,512)
  const im=g.getImageData(0,0,512,512),d=im.data
  const queue=[]
  function add(i){
   const n=i*4
   if(d[n+3]&&Math.min(d[n],d[n+1],d[n+2])>176&&Math.abs(d[n]-d[n+2])<22){
    d[n+3]=0;queue.push(i)
   }
  }
  for(let i=0;i<512;i++){add(i);add(511*512+i)}
  for(let k=0;k<queue.length;k++){
   let i=queue[k];add(i+512);add(i-512);if(i%512)add(i-1);if(i%512!==511)add(i+1)
  }
  g.putImageData(im,0,0);cutouts58=a
 }
 const n=picks58[id],w=[28,41,25,38,35,52,27,32,38,33,41,27,42,51,46,46][n]
 rect(x-w*.36,y-4,w*.72,5,'#04051cb0')
 icon(n,x,y,w,cutouts58)
 return w
}
function counter58(){
 const k=store58,h=['#ff9c66','#8ee7ff','#ff91b2','#df99ff','#7fffe3','#ffc779','#ffab7c','#ff85ed'][k]
 const u=reduce?0:t
 const shopNames=['Edge','Bastion','Drift','Lumen','Nursery','Salvage','Noodles','Spell ROMs']
 const name=metro()?stores[district()]:shopNames[k]
 rect(0,0,480,270,'#080a1c')
 c.drawImage(counters58,836*(k%2)+5,235*(k>>1)+5,826,224,0,38,480,132)
 rect(0,36,480,2,h);rect(0,170,480,1,h)
 txt(name.toUpperCase(),16,24,16,h,'left')
 txt(names[zone].toUpperCase(),462,23,10,'#d3deff','right')
 if(!reduce)for(let i=0;i<15;i++){
  const y=(i*23+u*(5+i%7))%88
  rect((i*103+Math.sin(u+i)*4+22)%480,162-y,1,2,h+'ab')
 }
 // The counter reflects the display in broken strips.
 c.save();c.globalAlpha=.19
 for(let j=0;j<16;j++)c.drawImage(counters58,836*(k%2)+5,235*(k>>1)+222-j*6,826,5,Math.round(Math.sin(u*2+j)*2),172+j*2,480,2)
 c.restore()
 if(k<2){
  const i=buyer58,l=equip[i][k]
  body16({i,x:0},47,254,62)
  txt(party[i].n.toUpperCase()+'   /   '+(k?'DEFENCE':'ATTACK'),89,211,10,h,'left')
  txt(gearName(i,k),89,231,13,'white','left')
  txt(l<3?'Next   '+wares[k][i][l]:'Fully upgraded',89,251,10,'#b5c8ed','left')
  for(let j=0;j<3;j++)rect(374+j*25,220,21,5,j<l?h:'#373c60')
 }else if(k===3||k===7){
  txt(spells[buyer58][0],18,222,16,'white','left')
  txt(spells[buyer58][1]+' ENERGY   /   '+(knows(buyer58)?'LEARNED':'AVAILABLE'),18,247,11,h,'left')
  for(let i=0;i<28;i++)rect(297+i*6,248,3,-5-38*Math.abs(Math.sin(i*.73+u*2)*Math.cos(i*.23-u)),h)
 }else{
  for(const [i,s] of [kit+'  KITS',smoke+'  MIST',Math.ceil(ward)+'  SAFE STEPS'].entries()){
   rect(18+155*i,211,3,32,h);txt(s,30+155*i,232,11,'white','left')
  }
 }
}
let layout58
// Partition solid runs into bounded rectangles once per active area. Each rectangle
// gets a single continuous facade, including when the camera cuts across its edge.
function plan58(){
 const key=[zone,flags.verdict,!!flags.open10,copper15()].join('/')
 if(layout58?.key===key)return layout58
 const mask=new Uint8Array(73*55),blocks=[]
 layout58={key,mask,blocks}
 if(!large()||zone===11||[2,3,16,19].includes(zone))return layout58
 function solid(i,j){
  if(i<1||i>71||j<1||j>53||mask[j*73+i])return false
  if(zone>=8&&zone<=10&&(i<8||i>64||j<7||j>51||Math.abs(i-36)+Math.abs(j-29)>43))return false
  if(zone===12&&(j<7||j>49||(i-36)*side10() < -6||(i-36)*side10()>27||j===24))return false
  if(zone>=22&&(i<(orchard()?5:6)||i>(orchard()?67:66)||j<6||j>50||pier15()&&j===21))return false
  return tile(i,j)===9
 }
 const variants=zone<13?[[],[0,1,10,0,1,11],[2,11],[3],[4,12],[5,11],[0],[2],[5,11],[7,6],[6,8],[],[6,5]][zone]:
  metro()?[[7,3],[9],[11,5],[],[8,9],[10,1],[],[8,1],[0,10]][district()]:
  orchard()?[12,13]:cathedral()?[14,14,9]:[15,15,copper15()?11:8]
 for(let j=1;j<=53;j++)for(let i=1;i<=71;i++){
  if(!solid(i,j))continue
  let w=1,h=1
  while(w<9&&solid(i+w,j))w++
  outer:while(h<8){
   for(let a=0;a<w;a++)if(!solid(i+a,j+h))break outer
   h++
  }
  if(w*h<4||w===1||h===1||zone===1&&(w<3||h<2))continue
  const r=random(i+zone*37,j+9)
  let k=variants[Math.floor(r*variants.length)]
  if(zone===1&&j===42)k=i===27?11:i===39?1:k
  for(let dy=0;dy<h;dy++)mask.fill(1,(j+dy)*73+i,(j+dy)*73+i+w)
  blocks.push([i*24-12,j*24-12,w*24,h*24,k,r])
 }
 return layout58
}
function fronts58(plan,ox,oy){
 for(const [a,b,w,h,k,r] of plan.blocks){
  const x=a+ox,y=b+oy
  if(x+w< -margin16||x>480+margin16||y+h<0||y>270)continue
  const sw=Math.min(305,Math.round(365*w/h)),sh=Math.min(305,Math.round(365*h/w))
  const sx=Math.round((k%4)*313.5+4+(305-sw)*r),sy=Math.round((k>>2)*313.5+4+(305-sh)*(1-r))
  rect(x,y,w,h,'#080c21')
  c.drawImage(walls58,sx,sy,sw,sh,x+1,y+1,w-2,h-3)
  rect(x,y,w,h,pier15()&&copper15()?'#8b1a234f':cathedral()?'#130d3040':'#070a2445')
  const hue=metro()?hues[district()]:orchard()?tint12[grove()]:cathedral()?lights[aisle()]:pier15()?hue15():zone===1&&state33()===4?aqua:['#ff9267','#53e2ff','#ffb958','#6efcea','#ce76fe','#b7ccff','#6fe6ff','#a1ffc1','#5cdcff','#ffcf88','#ec80fe','#ff773d'][k]||gold
  rect(x+1,y+1,w-2,1,hue+'77')
  rect(x,y+h-3,w,3,'#040619')
  if(!orchard()&&zone!==4){
   rect(x+3,y+h-4,w-6,1,hue+'98')
   if(w>49)for(let n=0;n<3;n++)rect(x+6+n*5,y+h-8,3,2,n===1||reduce||Math.sin(t*2+a)>0?hue:'#423557')
  }
  for(let i=0;i<w;i+=24){
   if(!pass((a+12+i)/24,(b+12+h)/24))continue
   rect(x+i,y+h,24,7,'#05071c91')
   if(!orchard()&&zone!==4)for(let n=0;n<4;n++)rect(x+i+2+n,y+h+3+n*3,19-3*n,2,hue+'26')
  }
 }
}

// Long shadows, embedded paths and pools of light belong below actors and labels.
function pools58(ox,oy){
 const u=reduce?0:t,mid=ox+36*T
 if(cathedral()){
  const h=lights[aisle()]
  for(let j=6;j<=50;j++){
   const y=oy+j*24
   if(y< -25||y>295)continue
   rect(mid-49,y-12,98,24,'#210f32aa')
   for(const s of [-1,1]){
    rect(mid+s*47,y-12,2,24,h+'b0')
    rect(mid+s*41,y-12,1,24,h+'88')
    rect(mid+s*38,y-4,3,8,h+'bd')
   }
   if(j%5===0){
    ring(mid,y,34,h+'88',1,.56);ring(mid,y,28,h+'55',2,.56)
    for(let m=0;m<8;m++){
     const a=m*Math.PI/4
     beam(mid,y,mid+Math.cos(a)*28,y+Math.sin(a)*15,1,h+'78')
    }
   }
  }
  for(let j=9;j<50;j+=9){
   const y=oy+j*24
   if(y< -50||y>380)continue
   for(const d of [-1,1]){
    c.save();c.globalAlpha=.075
    for(let i=0;i<3;i++)beam(mid+d*(94+9*i),y-113,mid+d*(10+16*i),y+15,11,[h,'#ae84ff','#ffcd77'][i])
    c.restore()
    rect(mid+d*57-4,y-6,9,10,'#21112e')
    rect(mid+d*57-3,y-9,7,3,h)
    rect(mid+d*57-1,y-15,3,6+Math.sin(j+u*5),gold)
   }
  }
 }else if(orchard()||zone===4){
  const h=zone===4?'#de95ff':tint12[grove()]
  for(const [a,b,w,l] of layout58.blocks){
   const x=a+ox,y=b+oy+l
   if(x>490+margin16||x+w< -margin16||y<0||y>280)continue
   for(let j=0;j<w;j+=13){
    let px=x+j,py=y-8
    for(let m=0;m<6;m++){
     const dx=Math.sin(a+j+m*.71)*4
     beam(px,py,px+dx,py+4,6-m,'#170e25')
     if(m<4)beam(px,py,px+dx,py+4,1,h+'7d')
     px+=dx;py+=4
    }
    if(j%3===0)rect(px,py-4+Math.sin(u+j),2,2,h)
   }
  }
 }else if(pier15()||zone===5){
  const h=pier15()?hue15():gold
  for(let j=5;j<=50;j++){
   const y=oy+j*24
   if(y< -15||y>285||tile(36,j)===9)continue
   rect(mid-27,y-12,54,24,'#060d2080')
   for(let k=-9;k<12;k+=8)rect(mid-22,y+k,45,3,'#06091b')
   for(const s of [-1,1]){
    rect(mid+15*s,y-12,3,24,'#41455f')
    rect(mid+15*s,y-12,1,24,h+'af')
    if(j%4===0)rect(mid+24*s,y-8,2,13,h)
   }
  }
 }else if(zone===2||zone===3||zone>=8&&zone<=10||zone===12){
  const h=zone===3?'#81ffde':zone===9?'#8affab':zone===12&&!public10()?aqua:gold
  for(let i=6;i<=50;i++){
   const y=oy+i*24
   if(y< -15||y>285||tile(36,i)===9)continue
   for(const d of [-1,1]){
    const x=mid+d*29
    rect(x-3,y-12,7,24,'#030e22aa')
    rect(x,y-12,1,24,h+'a8')
    if(i%3===0){
     rect(x-2,y-2,5,5,h)
     rect(x-6,y-6,13,13,h+'25')
    }
   }
   if(zone===3&&i%4===0)ring(mid,y,23,h+'88',2,.51)
  }
 }
 if(!zone){
  for(const [i,j,,id] of points[0]){
   if(typeof id!=='number'&&id!=='ark')continue
   const x=ox+i*T,y=oy+j*T
   ring(x,y+6,28,'#092035',6,.34);ring(x,y+6,27,'#89ddd3',1,.34)
   for(let m=0;m<6;m++)rect(x+Math.cos(m*1.047)*29,y+5+Math.sin(m*1.047)*10,2,2,gold)
  }
 }
}
function deckArt58(i,x,y,h,u){
 // Radial console inlays align with the three non-walkable fixtures in each bay.
 const phase=flags.mother29?1:0
 const pulse=reduce?.5:.5+.5*Math.sin(u*2.1)
 for(const side of [-1,1]){
  const a=x+side*140
  for(let dy=0;dy<100;dy+=5){
   const r=phase?6*Math.sin(dy*.09+u):0
   rect(a-7,y-40+dy,15,5,'#08092186')
   rect(a+r,y-40+dy,2,5,h+'89')
   if(dy%20===0)rect(a-3+r,y-39+dy,7,2,h)
  }
  for(let j=0;j<5;j++){
   const dx=side*(42+j*17)
   rect(x+dx-5,y+65,11,3,h+'77')
   rect(x+dx-4,y+70,8,1,h+'44')
  }
 }
 const r=62+3*pulse
 ring(x,y+9,r,h+'88',1,.52);ring(x,y+9,54,h+'55',2,.52)
 const count=[8,6,9,12,5,16,7][i]
 for(let j=0;j<count;j++){
  const a=j*Math.PI*2/count+(phase?u*.08:0)
  const dx=Math.cos(a),dy=Math.sin(a)*.52
  if(i===1||i===2||i===4)ring(x+dx*35,y+9+dy*35,16,h+'49',1,.55)
  else beam(x+dx*24,y+9+dy*24,x+dx*52,y+9+dy*52,2,h+'58')
  rect(x+dx*r-2,y+9+dy*r-1,5,3,h)
 }
 if(phase)ring(x,y+9,39+8*pulse,gold+'aa',1,.52)
}

// Relay towers and temple gates sit on pairs of piers, leaving the passage open.
function pier58(x,y,i,j){
 if(zone===2){
  rect(x-12,y-12,24,24,'#101329')
  for(const s of [-1,1]){
   rect(x+s*8,y-12,3,24,'#435678')
   rect(x+s*8,y-12,1,24,'#918398')
  }
  rect(x-9,y-10,20,3,'#675573')
  beam(x-6,y-6,x+7,y+10,2,'#78637a')
  if(j%10===3){
   rect(x-11,y-9,22,18,'#142039')
   for(let n=0;n<3;n++)rect(x-8+n*6,y-6,3,11,n===2?gold:aqua)
  }
 }else{
  rect(x-12,y-12,24,24,'#181432')
  rect(x-8,y-11,16,22,'#425463')
  rect(x-6,y-10,12,20,'#133754')
  rect(x-3,y-8,6,15,'#79f5cb')
  rect(x-10,y+7,20,4,gold)
 }
}
function shrine58(ox,oy){
 for(let j=5;j<54;j+=10)for(let i=3;i<72;i+=12){
  const x=ox+i*T,y=oy+j*T
  if(x< -margin16-90||x>570+margin16||y< -90||y>370)continue
  if(zone===2){
   if(tile(i,j)!==9||tile(i,j+1)!==9)continue
   const k=random(i,j)>.45?2:11
   c.drawImage(walls58,k%4*313.5+5,(k>>2)*313.5+5,303,303,x-26,y-51,53,75)
   rect(x-26,y+22,53,3,'#111126')
  }else{
   if(tile(i+1,j+2)!==9||tile(i+5,j+2)!==9||tile(i+1,j-2)!==9||tile(i+5,j-2)!==9)continue
   c.drawImage(walls58,946,4,300,165,x+9,y-97,127,52)
   rect(x+9,y-46,127,3,'#102431')
   for(let s of [24,120]){
    rect(x+s-6,y-46,12,84,'#0d1227');rect(x+s-4,y-46,8,84,'#315463');rect(x+s-3,y-46,2,84,'#6cd1bc');rect(x+s+2,y-46,1,84,'#c79556')
    rect(x+s-6,y-46,12,9,'#897764')
    rect(x+s-3,y-46,6,7,gold)
   }
  }
 }
}

// Keep the canal water unobstructed. Reflections use world coordinates and follow the tide.
function canal58(x,y,i,j,r){
 const h=hues[district()],u=reduce?0:t
 rect(x-12,y-12,24,24,zone===16?'#0a3053':'#16153d')
 const reflection=[h,'#fb83cc','#f7cd80','#9383ff'][Math.floor(random(i,zone)*4)]
 for(let n=0;n<5;n++){
  const dx=Math.round(Math.sin(j*2+n+u*1.5+i)*3),w=2+Math.floor(10*random(i+n,j))
  rect(x+dx-w/2,y-10+n*5,w,1+n%2,reflection+(r>.66?'8a':'37'))
 }
 const top=tile(i,j-1)!==9,bottom=tile(i,j+1)!==9
 if(top||bottom){
  const b=top?y-12:y+7
  rect(x-12,b,24,5,'#070b22');rect(x-12,b+2,24,1,h)
  if(i%3===0){rect(x-4,b-8,7,13,'#100c2c');rect(x-3,b-7,5,3,gold)}
 }
 for(const s of [-1,1])if(tile(i+s,j)!==9){
  rect(x+s*10-2,y-12,4,24,'#101734');rect(x+s*10,y-12,1,24,h)
 }
}
