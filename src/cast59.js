// Foot anchors are baked at row 159. Each strip shares a scale across all four poses.
const cast59=[
 stage30(new Image(),'{{assets/crew59.webp}}'),
 stage30(new Image(),'{{assets/reserve59.webp}}'),
 stage30(new Image(),'{{assets/street59.webp}}'),
 stage30(new Image(),'{{assets/beasts59.webp}}'),
 stage30(new Image(),'{{assets/night59.webp}}')
]
function frame59(row,k,x,y,w,h=w){
 w=Math.round(w);h=Math.round(h)
 c.drawImage(cast59[row>>2],160*k,160*(row%4),160,160,Math.round(x-w/2),Math.round(y)-h,w,h)
}
function explorer59(i,x,y,w,dir,step,moving){
 moving=moving&&!reduce
 let z=reduce?0:t,f=moving?Math.floor(step)%4:1
 if(!i&&(dir===0||dir===3))return icon(dir*4+f,x,y,w,person)
 let size=w*[.89,.58,.91,.87,.99,1.1,.98,.83][i]
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(dir===2?-1:1,1)
 c.imageSmoothingEnabled=false
 let r=size*.28
 ring(0,0,r, i?swatches[i]+'99':'#071027aa',1,.25)
 if(i===1){
  f=moving?f:[1,0,1,3][Math.floor(z*2)%4]
  y=-6-Math.round(Math.sin(z*4)*2)
  rect(-3,y+1,6,1,aqua)
 }else y=0
 if(i===7&&!moving)f=[1,1,1,2,3,3,2,1][Math.floor(z*3)%8]
 if(!reduce&&moving&&(i===5||i===6)&&f%2===0){
  for(let j=0;j<3;j++)rect(r+j*2,-j,3-j,1,j?'#add4df88':gold)
 }
 frame59(i,f,0,y,size,size+(reduce||moving||i===7?0:Math.sin(z*3+i)*.65))
 if(!reduce&&i===7)for(let j=0;j<2;j++){
  let u=(z*1.2+j*.5)%1
  rect(2+Math.sin(z*5+j)*2,-size*(.28+u*.57),1,1,'#baffff')
 }
 c.restore()
}
// Recurrent pedestrians use the same look in every district, including return visits.
const citizen59={5:8,3:9,7:10,10:11}
function pedestrian59(a,row){
 let z=reduce?0:t+a.id,k=reduce||!a.moving?1:Math.floor(a.step*1.1)%4
 if(row===10)c.globalAlpha*=.77+.12*Math.cos(z*5)
 frame59(row,k,0,0,row===11?32:37,37+(reduce||a.moving?0:Math.sin(z*3)*.75))
 if(!reduce&&row===10)rect(-12,-3-(z*17)%30,22,1,'#a9ffff99')
 if(!reduce&&row===11&&Math.sin(z*5)>.75)rect(5,-28,2,1,gold)
}
const monster59={0:12,1:13,12:14,40:15,59:16,56:17,74:18,73:19}
const tell59={rush:'#ff638c',shot:'#5eeaff',guard:'#68adff',delay:'#c69aff',leech:'#fc4993',drain:'#d283ff',venom:'#b2ef58',heavy:'#ffc558',fire:'#ff8037'}
function acting59(p,x,y,w){
 let a=mode==='battle'&&!reduce?anim:null
 let r=a?clamp((t-a.time)/a.len,0,1):0
 let turn=a&&(a.p===p||a.partner52===p)&&!a.endE&&!a.huntEnd&&a.name!=='INTERRUPTED'
 let hit=a&&r>.44&&r<.73&&((a.q===p&&a.d>0)||a.hits?.some(([q,d])=>q===p&&d>0))
 let frame=hit?3:turn&&r<.8?(r<.34||r>.65?1:2):0
 let trait=p.kind?.trait,colour=tell59[trait]||pink
 if(turn&&r<.44){
  let u=r/.44,cy=y-w*.44
  c.save();c.globalAlpha*=Math.sin(Math.PI*u)
  for(let k=0;k<8;k++){
   let v=k*Math.PI/4+u*1.5,d=w*(.54-.31*u)
   rect(x+Math.cos(v)*d,cy+Math.sin(v)*d,2,2,colour)
  }
  if(['delay','drain','shot','leech'].includes(trait))ring(x,cy,w*(.54-.3*u),colour,1)
  c.restore()
 }
 return frame
}
function enemy59(p,x,y,w,frame){
 let row=monster59[p.kind?.id]
 if(row===undefined)return false
 let z=reduce?0:t*3.6+(p.x||0),air=row===13||row===14||row===19
 let lift=air?w*.09+(reduce?0:Math.sin(z)*3):0
 let size=w*(air?.85:.9)
 frame59(row,frame,x,y-lift,size,size+(reduce||frame?0:Math.sin(z)*size*.024))
 if(!reduce&&row===16)for(let j=0;j<3;j++){
  let u=(z*.47+j*.33)%1
  rect(x+Math.sin(j*2+u)*size*.13,y-size*(frame===1?.66:.82)-u*10,1,2,gold)
 }
 return true
}
// Small idle gestures behind the combatants. Keep attack silhouettes clear.
function stance59(p,x,y,w){
 if(reduce||mode!=='battle'||!p.hp||!team.includes(p))return
 let i=p.i,z=t*3+i,u=z%4
 c.save()
 c.translate(Math.round(x),Math.round(y))
 if(i===0&&u<.32){
  let k=u/.32
  rect(-w*(.1+.33*k),-w*(.43+.12*k),3,1,'#e7ffff')
 }else if(i===1){
  ring(0,-5,5+Math.sin(z*2)*2,'#69faff99',1,.25)
 }else if(i===2){
  for(let j=0;j<3;j++){
   let a=z*.62+j*2.094
   rect(12*Math.cos(a),-w*.78+6*Math.sin(a),2,2,gold)
  }
 }else if(i===3){
  for(let j of [-1,1]){
   let a=j*w*.29,b=-w*(.45+.13*Math.sin(z+j))
   rect(a,b-3,1,7,'#be76ff');rect(a-1,b-1,3,3,'#f0deff')
  }
 }else if(i===4&&u<1){
  rect(-w*.31,-w*.4-6*u,1,3,'#ffe480')
 }else if(i===5&&u<1.4){
  for(let j of [-1,1])for(let k=0;k<3;k++){
   let a=(u*.7+k/3)%1
   rect(j*(w*.25+4*a),-w*.7-12*a,3,2,'#9bced988')
  }
 }else if(i===6&&u<.42){
  for(let k=0;k<4;k++)rect(-w*.27-k*3,-w*.45+k*k*u,2,1,k%2?gold:aqua)
 }
 c.restore()
}
