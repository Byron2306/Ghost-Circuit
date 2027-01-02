// Triggered by HP crossings after damage resolves. Every new threat allows two crew commands.
const trials54=[
 ['Toll lock','Breach, Arc Net or break the loader','Delay all allies by 24','Overload'],
 ['Whiteout','Mark, isolate or Frost Wire the core','Drain 1 energy from each ally','Missing pages'],
 ['Majority','Hit both living wings or destroy them','Surviving wings gain guard and 35 charge','Veto'],
 ['Graft','Rend, Bleed, Blight or Breakwater','Drain 9 HP per survivor into the root','Hatching'],
 ['Tithe','Spend 3 energy across the party or Invoke','The Vicar drains 1 energy and gains guard','Absolution'],
 ['Déjà vu','Use different actions twice or Anchor','The ushers gain 30 charge and heal 32','Second shift'],
 ['Dead air','Act with two different survivors','Lose 20 resonance and 18 initiative','Erasure']
]
const finales54=[
 'Overload • each Strike vents 8 loader charge',
 'Missing pages • marked hits restore 1 energy',
 'Veto • each surviving wing gives the court 6 charge',
 'Hatching • each sentry feeds the Mouth 6 HP',
 'Absolution • zero energy grants 12 shield',
 'Second shift • Anchor delays both ushers by 20',
 'Erasure • only CALL HOME can end this fight'
]
let duel54=null
function begin54(){
 duel54=null
 if(briefE||drill20||hunt24||demoC>=0||demoD>=0||lab24||tour21)return
 const i=void29()?6:indexE
 if(i<0)return
 const f=i===6?foes[0]:coreE
 duel54={i,f,phase:1,left:0,hit:new Set(),acts:new Set(),actors:new Set(),spent:0,energy:team.map(u=>u.mp),flash:-10,clears:0}
 if(i<6){
  // Understaffed crews face smaller cores and lighter incoming pressure.
  const short=Math.max(0,(i?4:3)-team.length)
  f.max=f.hp=Math.round(f.max*[1,1.09,1.14,1.12,1.1,1.17][i]*(1-short*.1))
  for(const u of foes)u.force14*=[.94,.96,1.06,1.05,.97,1.04][i]*(1-short*.08)
 }
}
function tip54(){
 const s=duel54
 if(!s?.f.hp)return ''
 const [n,h,,last]=trials54[s.i]
 if(!s.left)return s.phase===3?finales54[s.i]:'P'+s.phase+' • '+n+' / '+h
 let progress=s.i===4?' '+s.spent+'/3':s.i===2?' '+foes.filter(u=>u!==s.f&&u.hp&&!s.hit.has(u)).map(letter52).join(''):''
 return n+' ×'+s.left+' • '+h+progress
}
function resolve54(a){
 const s=duel54
 if(!s||a.home29||(!s.f.hp&&s.phase===3&&!s.left))return
 const {i,f}=s,own=team.includes(a.p),row=trials54[i],wings=foes.filter(u=>u!==f&&u.hp)
 const log=msg=>{a.tactics52=[a.tactics52,msg].filter(Boolean).join(' • ')}
 const energy=team.map(u=>u.mp)
 if(s.phase===3&&own&&f.hp){
  if(i===0&&a.name==='STRIKE')advance24(f,-8)
  if(i===1&&f.mark&&a.q===f&&a.d>0)a.p.mp=Math.min(3,a.p.mp+1)
  if(i===2)advance24(f,6*wings.length)
  if(i===3&&wings.length&&!f.pruned&&!f.mark)f.hp=Math.min(f.max,f.hp+6*wings.length)
  if(i===4&&!a.p.mp&&a.p.hp)ward24(a.p,12)
  if(i===5&&a.name==='ANCHOR')for(const u of wings)advance24(u,-20)
 }
 if(own&&s.left){
  for(const [u,d] of a.hits||[[a.q,a.d]])if(d>0)s.hit.add(u)
  s.acts.add(a.name);s.actors.add(a.p)
  s.spent+=energy.reduce((v,m,j)=>v+Math.max(0,s.energy[j]-m),0)
  const ok=[f.cut20||a.spell65===0||a.name==='BREACH',f.mark||isolated53(f)||(a.spell65===4&&a.q===f)||(a.name==='BREACH'&&a.q===f),
   wings.every(u=>s.hit.has(u)),f.pruned||a.spell65===2||(a.name==='REND'&&a.q===f)||[4,7].includes(f.tag53?.id),
   s.spent>=3||a.deity!=null||f.rest,s.acts.size>=2||f.anchored,s.actors.size>=2][i]
  if(ok){
   s.left=0;s.clears++;f.guard=false;advance24(f,-32)
   if(i===6)res29=Math.min(100,res29+15)
   log(row[0]+' stopped • −32 initiative')
  }else if(!--s.left){
   const crew=team.filter(u=>u.hp)
   if(i===0)crew.forEach(u=>advance24(u,-24))
   if(i===1||i===4)crew.forEach(u=>u.mp=Math.max(0,u.mp-1))
   if(i===2)for(const u of wings){u.guard=true;advance24(u,35)}
   if(i===3&&f.hp)for(const u of crew){const n=Math.min(9,u.hp-1);u.hp-=n;f.hp=Math.min(f.max,f.hp+n)}
   if(i===4)f.guard=true
   if(i===5)for(const u of wings){advance24(u,30);u.hp=Math.min(u.max,u.hp+32)}
   if(i===6){res29=Math.max(0,res29-20);crew.forEach(u=>advance24(u,-18))}
   log(row[2])
  }
 }
 s.energy=team.map(u=>u.mp)
 if(s.phase===3){if(s.left)f.hp=Math.max(f.hp,1);return}
 const threshold=Math.ceil(f.max*(s.phase===1?(i===6 ? .76 : .68):(i===6 ? .5 : i===5 ? .49 : .34)))
 if(f.hp>threshold)return
 // Preserve one answer window per threshold, even for a lethal signature.
 f.hp=threshold
 if(s.left){if(i===6)f.hp++;return}
 s.phase++;s.flash=t;s.hit.clear();s.actors.clear();s.acts.clear();s.spent=0
 if(i!==6||s.phase!==3)s.left=2
 if(s.phase===3&&i<5)f.s*=1.12
 log('PHASE '+s.phase+' • '+(s.phase===3?row[3]:row[0]))
}
function intel54(){
 const s=duel54
 if(!s)return ''
 const [n,h,r]=trials54[s.i]
 return s.f.n+' / '+tip54()+'\n'+finales54[s.i]+'\n'+n+' • '+h+' within two crew commands to delay the boss by 32. If missed • '+r+'. Phase boundaries stop excess damage.\n\n'
}
function paint54(){
 const s=duel54
 if(!s?.f.hp)return
 const f=s.f,col=s.i===6?aqua:finaleE[s.i][5],r=t-s.flash
 c.save()
 if(r>=0&&r<1&&!reduce){
  for(let j=0;j<3;j++)ring(f.x,f.y-48,18+80*r+9*j,col,2,1-r)
 }
 if(!anim||s.left){
  const msg=s.left||s.phase===3?tip54():'P'+s.phase+' / '+trials54[s.i][s.phase===3?3:0]
  const w=Math.min(462,Math.max(100,msg.length*6.5+18))
  rect(240-w/2,70,w,16,dark);txt(msg,240,82,10,s.left?gold:col)
 }
 c.restore()
}
