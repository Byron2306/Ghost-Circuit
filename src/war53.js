// A single setup per enemy. Durations use resolved actions, never wall time.
const arts53=[
 ['Wiretap','Static','Stops links • −20 initiative','Blackout','Break links and delay all foes by 30'],
 ['Quarantine','Isolate','Stops links • cures Bit','Clean Room','Cure poison and heal 30 across the crew'],
 ['Bell toll','Resonance','Hit −30% • strips guard','Requiem','Give every survivor 24 shield'],
 ['Nightmare','Dread','Hit −30% • speed −15%','Waking Dream','Drain 45 initiative and give allies 18'],
 ['Blood trail','Bleed','12 damage after acting','Feeding Frenzy','Heal every survivor by 25'],
 ['Barrage','Pinned','Speed −35%','Kill Box','Strip guard and delay all foes by 20'],
 ['Pile driver','Fracture','Strike +35%','Demolition','Strip guard and shield the weakest for 50'],
 ['Spore cloud','Blight','10 damage after acting','Cambrian Bloom','Give standing allies 1 energy']
]
const lines53=['Balanced','Rush','Bulwark']
let war53=null
function begin53(){
 war53=null
 if(demoC>=0||demoD>=0||tour21||drill20&&drill52<0)return
 war53={line:0,left:0,next:null}
 for(const f of foes)f.tag53=null
}
function speed53(u){
 if(!war53)return u.s
 if(foes.includes(u))return u.s*pace55(u)*(u.tag53?.id===5 ? .65 : u.tag53?.id===3 ? .85 : 1)
 return u.s*[1,1.25,.85][war53.line]
}
function hit53(p,q,n,d){
 if(!war53||d<=0)return d
 if(foes.includes(p)){
  const id=p.tag53?.id
  return Math.ceil(d*[1,1.2,.7][war53.line]*(id===2||id===3 ? .7 : 1))
 }
 return q.tag53?.id===6&&(n==='STRIKE'||n==='MIND SPIKE')?Math.ceil(d*1.35):d
}
function tick53(a){
 if(!war53||!foes.includes(a.p))return
 const f=a.p,h=f.tag53,notes=[]
 if(h){
  // Residual damage leaves a finishing action for scripted phase transitions.
  const dot=Math.min(Math.max(0,f.hp-1),shield9(f,h.id===4?12:h.id===7?10:0))
  if(dot){f.hp-=dot;notes.push(arts53[h.id][1]+' −'+dot)}
  if(!--h.left){f.tag53=null;notes.push(arts53[h.id][1]+' ended')}
 }
 if(war53.left&&!--war53.left){war53.line=0;notes.push('Balanced')}
 if(notes.length)a.tactics52=[a.tactics52,...notes].filter(Boolean).join(' • ')
}
function isolated53(f){return !!war53&&f.tag53?.id<=1}
function match53(p,f){return f.tag53?.id===(p.i^1)}
function status53(f){
 const h=f.tag53
 return h?arts53[h.id][1]+' ×'+h.left:''
}
function queue53(){
 const list=[...team,...foes].filter(u=>u.hp&&u!==active)
 const eta=u=>hold52(u)?Infinity:(100-u.g)/speed53(u)
 return list.sort((a,b)=>eta(a)-eta(b)).slice(0,4).map(u=>team.includes(u)?u.n:letter52(u)+(hold52(u)?'⚠':'')).join(' › ')
}
function guide53(){
 if(!war53)return ''
 return lines53[war53.line]+' '+(war53.left||'')+' • Next by initiative  '+queue53()+'\n'+
 alive().filter(f=>f.tag53).map(f=>letter52(f)+' '+status53(f)+' • '+arts53[f.tag53.id][2]+' • finish with '+party[f.tag53.id^1].n+'\n').join('')+
 'Tactics cost 1 energy and a turn. Set up a target for two of its actions. The paired crew member’s tactic consumes the setup for +34 damage and a team effect. Another tactic replaces it. Bleed and Blight leave at least 1 HP.\n'+
 team.map(p=>{const [n,h,e,k,r]=arts53[p.i];return p.n+' / '+n+' → '+h+' • '+e+'\n   After '+party[p.i^1].n+' → '+k+' • '+r}).join('\n')+'\n\n'
}
function warMenu53(){
 const p=active,f=chosen,i=p.i,[n,h,e,k,r]=arts53[i],combo=match53(p,f)
 casting=false
 const partner=team.find(u=>u.i===(i^1)&&u.hp)
 const hint=combo?r:(status53(f)?'Replace '+status53(f)+'. ':'')+h+' ×2 • '+e+'. '+(partner?partner.n+' can finish.':'Partner off field.')
 ui('TACTICS  /  '+letter52(f)+' • '+lines53[war53.line]+(war53.left?' ×'+war53.left:''),hint+' Next • '+queue53(),
 [ (combo?'◆ '+k:n)+' −1',p.mp?artOrder53:null],
 ['Cover −1',p.mp?()=>allyMenu53(false):null],['Relay −1',p.mp&&team.some(u=>u!==p&&u.hp&&u.g<100)?()=>allyMenu53(true):null],
 ['Formation',lineMenu53],['Intel',open20],['Back',()=>commands(p)])
}
function allyMenu53(pass){
 const p=active
 ui(pass?'RELAY  /  1 ENERGY':'COVER  /  1 ENERGY',pass?'Give your turn to an ally. They act next.':'Clear poison and grant 45 shield, up to 90. Choose a survivor.',
 ...team.filter(u=>u.hp&&(!pass||u!==p&&u.g<100)).map(u=>[u.n+' '+(pass?Math.floor(u.g)+'%':u.hp+' HP'),()=>{
  if(pass){u.g=100;war53.next=u}else{u.poison=0;ward24(u,45)}
  support53(p,u,pass?'RELAY':'COVER',pass?u.n+' acts next':u.n+' • '+u.shieldD+' shield')
 }]),['Back',warMenu53])
}
function lineMenu53(){
 ui('FORMATION  /  1 ENERGY','Next 3 enemy actions. Rush • +25% speed, +20% direct damage taken. Bulwark • −15% speed, −30% direct damage taken.',
 ...[1,2].map(i=>[lines53[i],active.mp?()=>{
  war53.line=i;war53.left=3
  support53(active,active,lines53[i].toUpperCase(),'Formation set • 3 hostile actions')
 }:null]),['Back',warMenu53])
}
function support53(p,q,name,note){
 p.mp--;p.g=0;active=null
 anim={p,q,name,d:0,time:t,len:.72,logged20:true,war53:true}
 record20(anim);ui(p.n+' / '+name,note)
}
function artOrder53(){
 const p=active,f=chosen,i=p.i,a=arts53[i],combo=match53(p,f)
 if(!p.mp||!f.hp)return
 p.mp--
 f.tag53=combo?null:{id:i,left:2}
 const crew=team.filter(u=>u.hp)
 if(!combo){
  if(i===0)advance24(f,-20)
  if(i===1)p.poison=0
  if(i===2)f.guard=false
 }
 if(combo){
  switch(i){
   case 0:for(const u of alive())advance24(u,-30);break
   case 1:for(const u of crew){u.poison=0;heal24(u,30)}break
   case 2:for(const u of crew)ward24(u,24);break
   case 3:advance24(f,-45);for(const u of crew)if(u!==p)advance24(u,18);break
   case 4:for(const u of crew)heal24(u,25);break
   case 5:for(const u of alive()){u.guard=false;advance24(u,-20)}break
   case 6:f.guard=false;ward24(crew.sort((a,b)=>a.hp-b.hp)[0],50);break
   case 7:for(const u of crew)u.mp=Math.min(3,u.mp+1);break
  }
 }
 const o=squad52?.order
 const broken=o&&i<2&&(o.a===f||o.b===f)
 if(broken){squad52.order=null;squad52.cool=2}
 act(f,boost+(combo?62:28),a[combo?3:0].toUpperCase())
 anim.war53=true;anim.finish53=combo
 if(broken)events20.at(-1).action+=' / LINK BROKEN'
 ui(p.n+' / '+anim.name,(broken?'LINK BROKEN • ':'')+(combo?a[4]:status53(f)+' • '+a[2])+' • '+anim.d+' DMG')
}
function paint53(){
 if(!war53)return
 c.save()
 if(war53.left&&!crucible55)txt(lines53[war53.line]+' ×'+war53.left,242,62,10,gold)
 for(const f of alive())if(f.tag53){
  const y=Math.max(75,f.y-(foes.length===1?126:80))
  rect(f.x-37,y-10,74,13,dark)
  txt(status53(f),f.x,y,10,swatches[f.tag53.id])
 }
 if(anim?.war53){
  const {p,q,finish53:duo}=anim,col=swatches[p.i],r=reduce ? .6 :clamp((t-anim.time)/anim.len,0,1)
  const x=q.x,y=q.y-35
  for(const u of duo?[p,team.find(u=>u.i===(p.i^1)&&u.hp)].filter(Boolean):[p]){
   const k=Math.min(1,r*2)
   beam(u.x,u.y-35,u.x+(x-u.x)*k,u.y-35+(y-u.y+35)*k,2,swatches[u.i])
  }
  for(let j=0;j<(duo?12:6);j++){
   const z=j*Math.PI/(duo?6:3)+r*3,d=18+30*Math.sin(r*Math.PI)
   beam(x+d*Math.cos(z),y+d*Math.sin(z),x+(d+7)*Math.cos(z),y+(d+7)*Math.sin(z),2,j%2?gold:col)
  }
 }
 c.restore()
}
