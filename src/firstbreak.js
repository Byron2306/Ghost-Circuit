// R20B. Encounter-local gauges only. Nothing here is serialized into a save.
const fareButton=$('#fare'),farePanel=$('#pair20')
let firstB=false,chargeB=[0,0],offerB=null,packB=false
const earlyType24=id=>[1,3,10,14,16,17,19].includes(id)?'PSI':[0,2,6,7,8,9,20,21,22,23].includes(id)?'BIO':'MECH'
function beginB(){
 firstB=drill20||(!mission&&!postal&&zone<=5&&(!wild||foes.every(u=>u.kind.id<24)))
 chargeB=Array(8).fill(drill20?2:1);offerB=null;planC=null;interceptC=null
 for(let u of team)u.wardC=false
 fareButton.hidden=!firstB
 for(let f of foes){
  f.brk=0;f.recoverB=false;f.cut20=false
  f.typeB=!f.kind?(f.i===4?'BIO':'MECH'):earlyType24(f.kind.id)
 }
}
function gainB(p,q,name){
 if(!firstB||!p||!q||q.recoverB||q.cut20||!q.hp)return 0
 let amount=name==='BREACH'?55:name==='MIND SPIKE'?30:name==='STRIKE'?(p.i===1?40:25):20
 if(name==='BREACH'&&q.typeB==='MECH'||name==='MIND SPIKE'&&q.typeB==='PSI'||name==='STRIKE'&&q.typeB==='BIO')amount+=20
 return amount+(q.mark?20:0)
}
function resolveB(a){
 if(!team.includes(a.p))return
 if(!a.fare&&!a.sig)chargeB[a.p.i]=Math.min(3,chargeB[a.p.i]+1)
 if(!firstB)return
 if(a.link?.k===0){a.broken=a.q.hp?[a.q.n]:[];return}
 let broken=[]
 for(const [f,d] of a.hits||[[a.q,a.d]]){
  if(!foes.includes(f)||!f.hp||d<=0||f.cut20||f.recoverB)continue
  f.brk=Math.min(100,f.brk+(a.fare?100:a.gainB??gainB(a.p,f,a.name)))
  if(f.brk===100){
   f.cut20=true;broken.push(f.n)
  }
 }
 a.broken=broken
}
function availabilityB(){
 if(!firstB||mode!=='battle')return 'Outside encounter'
 for(let i of [0,1]){
  let u=team.find(p=>p.i===i)
  if(!u)return (i?'Bit':'Vex')+' in reserve'
  if(!u.hp)return 'Revive '+u.n
 }
 if(!active||anim)return 'Waiting for turn'
 if(active.i>1)return 'Wait for Vex or Bit'
 if(!chosen?.hp)return 'Select a live target'
 if(chosen.cut20)return 'Already broken'
 if(chosen.recoverB)return 'Recovering'
 if(chargeB[0]<2||chargeB[1]<2)return 'Act to charge'
 return ''
}
function paintB(){
 if(!firstB)return
 let note=availabilityB(),label='VEX '+chargeB[0]+'/3 ◆ BIT '+chargeB[1]+'/3'
 if(fareButton.dataset.note===label+note)return
 fareButton.dataset.note=label+note
 fareButton.children[0].textContent=label
 fareButton.children[1].textContent=note||'▶ RETURN FARE  [B]'
 fareButton.classList.toggle('lit',!note)
 fareButton.title=note?'Open First Break guide':'Preview Return Fare'
}
function previewB(){
 if(!firstB||mode!=='battle'||farePanel.open||log20.open)return
 const reason=availabilityB(),f=chosen
 let a=forecast20(f)
 offerB=reason?null:{p:active,f,attack:a.move,victim:a.target,base:a.big?108:76}
 $('#fireB').hidden=!!reason
 $('#pairTitle').textContent=reason?'FIRST BREAK  /  '+reason.toUpperCase():'VEX × BIT  /  RETURN FARE'
 $('#costB').textContent=reason?'Each starts with one charge and gains one per action. Both need at least 2/3 and must be standing in front.':f.n+'  •  '+a.move+' → '+a.target+'\nReflect for '+Math.max(1,Math.ceil((offerB.base+power(active.i))*(f.guard?.5:1)))+' damage and cancel this attack. Spend 2 charge each. Only '+active.n+' uses a turn.'
 $('#helpB').textContent='Fill Break to cancel one action. The enemy then gets one protected turn. Marks add 20 Break. Breach beats MECH, Strike beats BIO, Mind Spike beats PSI. Return Fare hits harder against a skill.'
 keys={};farePanel.showModal()
}
function confirmB(){
 let o=offerB;offerB=null
 if(!o||!farePanel.open)return
 if(o.p!==active||o.f!==chosen||availabilityB()){farePanel.close();return}
 farePanel.close()
 castD(linksD[0])
}
fareButton.onclick=previewB
$('#fireB').onclick=confirmB
$('#backB').onclick=()=>farePanel.close()
farePanel.onclose=()=>{if(!farePanel.open)offerB=null}
function hintsB(p){
 let f=enemy,move=p.i===0?'Breach':p.i===1?'Strike':''
 if(f.cut20)return 'Broken • '+f.n+' loses its next attack. Strike restores 1 energy.'
 if(f.recoverB)return 'Recovery • This enemy must act before it can be interrupted again.'
 let v=gainB(p,f,move.toUpperCase())
 return (p.i===0&&!p.mp?'Strike restores energy. ':move+' +'+v+' Break. ')+(availabilityB()?'Fill 100 to cancel. Act to charge Vex and Bit.':'B • Return Fare reflects the next hit.')
}
function trackB(f){
 return f.cut20?'BREAK 100':f.recoverB?'RECOVERY':({BIO:'◆',MECH:'⚙',PSI:'◉'})[f.typeB]+f.typeB+' · '+f.brk+'/100'
}
// Reflected projectile travels from the enemy into Bit's gate, then back to the source.
function returnArtB(a,r){
 const v=team.find(u=>u.i===0),b=team.find(u=>u.i===1),q=a.q
 const tx=q.x,ty=q.y-(foes.length>1?38:68),gx=Math.round((tx+Math.min(v.x,b.x))/2)+11,gy=142
 c.save()
 rect(120,52,240,24,'#080d26ee')
 rect(120,52,3,24,aqua);rect(357,52,3,24,gold)
 txt('VEX  ×  BIT   /   RETURN FARE',240,68,12,r<.44?aqua:gold)
 if(!reduce){
  c.globalCompositeOperation='lighter'
  let fade=Math.min(1,(1-r)*4)
  c.globalAlpha=.72*fade
  for(let [p,col] of [[v,aqua],[b,gold]]){
   beam(p.x,p.y-33,gx,gy,1.5,col)
   for(let j=0;j<5;j++){
    let u=(r*3+j*.2)%1
    rect(p.x+(gx-p.x)*u-2,p.y-33+(gy-p.y+33)*u-2,4,4,col)
   }
  }
  for(let j=0;j<12;j++){
   let z=j*Math.PI/6+r*8
   rect(gx+15*Math.cos(z)-2,gy+38*Math.sin(z)-2,4,5,j%2?aqua:gold)
  }
  ring(gx,gy,16,r<.26?aqua:gold,2,2.5)
  if(r<=.46){
   let back=r>.26,u=back?1-clamp((r-.26)/.18,0,1):r/.26
   let h=clamp(u+(back?.45:-.19),0,1),col=back?gold:pink
   const X=s=>tx+(gx-tx)*s,Y=s=>ty+(gy-ty)*s
   beam(X(h),Y(h),X(u),Y(u),back?9:4,col)
   beam(X(h),Y(h),X(u),Y(u),2,'white')
   ring(X(u),Y(u),back?9:5,col,3)
  }else{
   let z=(r-.46)/.54
   for(let j=0;j<3;j++)ring(tx,ty,9+z*(60+j*23),j%2?aqua:gold,3-j,.55+j*.24)
  }
 }else{beam(tx,ty,gx,gy,2,gold);ring(gx,gy,16,aqua,2)}
 c.restore()
}
