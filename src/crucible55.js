// Shared across the enemy formation. A change of target or a healer's turn
// shouldn't erase the attack pattern. Specials still work while under pressure.
let crucible55=null
const families55={
 MECH:['REND','BREACH','STORM','ARC NET','FROST WIRE'],
 BIO:['SALVO','STRIKE','REND','BREAKWATER'],
 PSI:['STRIKE','MIND SPIKE','SALVO','OBLIVION']
}
const basic55=n=>n==='STRIKE'||n==='MIND SPIKE'
function begin55(){
 crucible55=null
 if(!duel54&&!squad52)return
 const i=duel54?.i
 crucible55={heat:0,repeat:[0,0],open:0,report:new Set(),surges:0,
  limit:i===0?5:i===6?4:duel54?3:5}
 if(duel54&&i!==6){
  for(const u of foes)u.force14*=[.92,1.08,1.18,1.16,1.08,1.14][i]
 }
}
function exposed55(f){
 return f.mark||f.cut20||f.anchored||f.tag53||f.pruned||isolated53(f)
}
function hot55(){return crucible55&&crucible55.heat>=crucible55.limit}
function tired55(n){
 const j=n==='SALVO'?0:n==='REND'?1:-1
 return j>=0&&crucible55?.repeat[j]>=2
}
function tune55(p,q,n,d){
 const s=crucible55
 if(!s||d<=0)return d
 if(foes.includes(p)){
  if(!hot55())return d
  const boss=duel54?.f===p
  s.report.add('PUNISH')
  const escalation=boss?Math.min(4,s.surges)*8:0
  return Math.ceil(d*(boss?1.5:1.18))+(boss?7:3)+escalation
 }
 if(!foes.includes(q)||!team.includes(p))return d
 const [resist,...weak]=families55[traitD(q)]
 const simple=basic55(n)||n==='REND'||n==='SALVO'
 let k=1
 if(s.open){k=1.35;s.report.add('OPEN')}
 else if(simple&&hot55()){k=duel54 ? .32 : .72;s.report.add('READ')}
 else if(!exposed55(q)&&n===resist){k=.65;s.report.add('RESIST')}
 else if(weak.includes(n)){k=1.2;s.report.add('WEAK')}
 if(tired55(n)&&!s.open){k=Math.min(k,.35);s.report.add('ADAPTED')}
 return Math.max(1,Math.ceil(d*k))
}
function resolve55(a,prior){
 const s=crucible55
 if(!s)return
 const own=team.includes(a.p),n=a.name,was=hot55()
 if(own){
  const j=n==='SALVO'?0:n==='REND'?1:-1
  const attack=(a.hits||[[a.q,a.d]]).some(([u,d])=>foes.includes(u)&&d>0)
  if(j>=0)s.repeat[j]=Math.min(2,s.repeat[j]+1)
  if(attack){
   if(s.open&&s.report.has('OPEN'))s.open--
   if(j>=0||basic55(n))s.heat=Math.min(s.limit,s.heat+1)
   else{
    s.heat=0;s.repeat=[0,0]
    s.surges=0
    if(was)s.report.add('READ BROKEN')
   }
  }
  if(duel54&&duel54.clears>prior){
   s.heat=0;s.repeat=[0,0];s.surges=0;s.open=2;s.report.add('OPEN ×2')
  }
  if(!was&&hot55()){
   s.report.add('PUNISH READY')
   // Court and Orchard otherwise remain very slow after losing both wings.
   if(duel54?.f.hp&&[2,3].includes(duel54.i))advance24(duel54.f,25)
  }
  if(j>=0&&s.repeat[j]===2)s.report.add(n+' read')
 }else if(s.report.has('PUNISH'))s.surges++
 if(s.report.size){
  a.tactics52=[a.tactics52,...s.report].filter(Boolean).join(' • ')
  s.report.clear()
 }
}
function hint55(){
 const s=crucible55
 if(!s)return ''
 if(s.open)return 'Open ×'+s.open+' • +35% damage. Use a direct hit, Salvo or a damage spell.'
 if(hot55())return 'PUNISH • Attack with Tactics, Breach or a spell to reset. Strike, Salvo and Rend are read.'
 if(s.heat===s.limit-1)return 'One more basic, Salvo or Rend triggers Punish. Use an offensive tactic now.'
 if(s.repeat.some(x=>x>=2))return 'Adapted to '+['Salvo','Rend'].filter((_,j)=>s.repeat[j]>=2).join(' + ')+'. Use an offensive tactic to reset.'
 const resist=families55[traitD(enemy)][0]
 if(!exposed55(enemy)&&active&&((resist==='REND'&&active.i===4)||(resist==='SALVO'&&active.i===5)||(resist==='STRIKE'&&active.i!==3)))return traitD(enemy)+' resists '+resist+'. Mark it or set up a tactic. L shows weaknesses.'
 return ''
}
function intel55(){
 const s=crucible55
 if(!s)return ''
 return 'THE CRUCIBLE  /  Pressure '+s.heat+'/'+s.limit+'\n'+alive().map(f=>{
  const [res,...weak]=families55[traitD(f)]
  return letter52(f)+' '+traitD(f)+' • '+(exposed55(f)?'Exposed':'Resists '+res)+' • Weak to '+weak.join(', ')
 }).join('\n')+'\nStrike, Mind Spike, Salvo and Rend build pressure. At full pressure they hit softer and foes punish with stronger direct hits. Bosses after I also accelerate. Change attack type to stop escalation. Other damaging moves clear pressure. Healing keeps it. After two volleys or rends, that move loses 65% damage and Rend loses most healing. A mark or status bypasses type resistance. Counter a phase threat for two boosted attacks.\n\n'
}
function draw55(){
 const s=crucible55
 if(!s)return
 const col=s.open?aqua:hot55()?pink:gold
 c.save()
 rect(182,49,116,16,dark)
 const line=war53?.left?(war53.line===1?'RUSH ':'WALL ')+war53.left+' / ':''
 const label=s.open?'OPEN ×'+s.open:hot55()?'PUNISH':(s.heat===s.limit-1?'! ':line?'':'PRESSURE ')+s.heat+'/'+s.limit
 txt(line+label,240,60,10,col)
 for(let k=0;k<s.limit;k++)rect(183+114*k/s.limit,64,112/s.limit-2,2,k<s.heat?col:'#374461')
 c.restore()
}

function pace55(u){
 if(!duel54||duel54.f!==u||!hot55()||duel54.i===0)return 1
 return 1.2+Math.min(4,crucible55.surges)*.2
}
