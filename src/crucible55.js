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
 const side=/^(atlas|kesh|helm|audit|gmfire|rootbell|rootbone|rootorgan|cat[012]|mind[123]|kinJaw)$/.test(mission)
 if(!duel54&&!squad52&&!side)return
 const i=duel54?.i
 crucible55={last:new Map(),spark:null,heat:0,repeat:[0,0],open:0,report:new Set(),surges:0,
  limit:i===0?5:i===6?4:duel54?3:side?4:5}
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
 if(read65(p,n)&&!s.open){
  k*=.58;s.report.add('PATTERN READ')
 }
 if(s.spark&&s.spark!==p){
  k+=induction66(p.i)/100;s.report.add('SPARK')
 }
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
  const repeat=read65(a.p,n),spell=a.spell65!=null,spec=a.specFX!=null
  s.last.set(a.p,n)
  const support=!attack&&(spec&&a.gains63?.some(([,h,w])=>h||w)||spell&&a.hits.some(([,d])=>d<0))
  const paid=s.report.has('SPARK')&&attack
  if(paid){
   s.cashed66=true
   const lead=s.spark
   if(tune66(lead.i)===3&&lead.hp){advance24(lead,feedback66(lead.i));s.report.add(lead.n+' +'+feedback66(lead.i)+' TURN')}
   if(lead.mp<3){lead.mp++;s.report.add(lead.n+' +1 EN')}
   s.spark=null
  }
  if(!paid&&!s.spark&&(support||attack&&(spec||spell&&!repeat))){
   s.spark=a.p;s.report.add('SPARK READY')
  }
  if(attack||support){
   if(s.open&&s.report.has('OPEN'))s.open--
   if(repeat||j>=0||basic55(n))s.heat=Math.min(s.limit,s.heat+1)
   else{
    s.heat=0;s.repeat=[0,0]
    s.surges=0
    if(was)s.report.add('READ BROKEN')
   }
  }
  if(repeat)s.report.add('VARY ATTACK')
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
 if(s.spark&&s.spark!==active&&!hot55())return 'Spark from '+s.spark.n+' • Next ally hit adds '+(active?induction66(active.i):25)+'% base damage and restores 1 energy to the caster.'
 if(s.open)return 'Open ×'+s.open+' • +35% damage. Use a direct hit, Salvo or a damage spell.'
 if(hot55())return 'PUNISH • Use a tactic, a different damage spell or a specialist skill to reset.'
 if(s.heat===s.limit-1)return 'Punish next • Vary your attack with Spells or Tactics.'
 if(s.repeat.some(x=>x>=2))return 'Adapted to '+['Salvo','Rend'].filter((_,j)=>s.repeat[j]>=2).join(' + ')+'. Use an offensive tactic to reset.'
 if(!s.open&&active&&active.mp&&read65(active,s.last.get(active)))return s.last.get(active)+' read • Switch to a different spell or tactic.'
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
 }).join('\n')+'\nStrike, Mind Spike, Salvo and Rend build pressure. At full pressure they hit softer and foes punish with stronger direct hits. Bosses after I also accelerate. Repeat Breach, Storm or the same damage spell on that character’s next turn and it builds pressure at 58% power outside Open. Fresh offensive skills, tactics and effective specialist or spell healing and shields reset pressure. Patch and kits keep it.\nSPARK • A fresh damaging spell, specialist hit or effective spell / specialist recovery sets up another ally. Their next regular, tactical, spell or specialist hit adds 25 percentage points and returns 1 energy to the lead. One refund per command. No chaining. Limits and links bypass the spark. After two volleys or rends, that move loses 65% damage and Rend loses most healing. A mark or status bypasses type resistance. Counter a phase threat for two boosted attacks.\n\n'
}
function draw55(){
 const s=crucible55
 if(!s)return
 const col=s.open?aqua:hot55()?pink:gold
 if(s.spark&&s.spark.hp){
  const u=s.spark,x=u.x-18,y=u.y-39
  c.save()
  if(!reduce)ring(x,y,5+2*Math.sin(t*5),aqua,1,.75)
  rect(x-1,y-5,3,11,dark);rect(x-5,y-1,11,3,dark)
  rect(x,y-4,1,9,aqua);rect(x-4,y,9,1,aqua);rect(x-1,y-1,3,3,'#fff')
  c.restore()
 }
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

// Only the last command per actor matters. A team-mate cannot clear a read.
function read65(p,n){
 if(!n||!crucible55||crucible55.last.get(p)!==n)return false
 return n==='BREACH'||n==='STORM'||[0,2,3,4,6,7].some(j=>spells[j][0].toUpperCase()===n)
}
function spellTip65(p,j){
 const s=crucible55
 if(!s)return ''

 const hit=![1,5,8].includes(j),read=read65(p,spells[j][0].toUpperCase())
 if(hit&&s.spark&&s.spark!==p)return (read&&!s.open?' Read.':'')+' Spark +'+induction66(p.i)+'%.'
 if(read)return s.open?' Repeat builds pressure.':' Read • 58% power.'
 return s.spark?'':hit?' Sets up Spark.':' Healing sets up Spark.'
}
function pick65(p){
 if(!crucible55)return null
 const f=enemy,group=alive(),s=duel54
 const options=[
  team.some(u=>!u.hp)?5:null,
  s?.left?[0,6,2,2,3,null,null][s.i]:null,
  team.some(u=>u.hp&&u.hp<maxLife(u.i)*.35)?8:null,
  group.some(u=>u.guard)?2:null,
  f.mark?7:null,f.g>=75&&!f.cut20&&!f.recoverB?4:null,
  group.length>1&&group.some(u=>u.g>=60)?0:null,
  group.length>1&&!group.some(u=>u.mark)?6:null,
  group.length>1||f.tag53?3:null,2,0,4,3]
 return options.find(j=>j!=null&&knows(j)&&p.mp>=spells[j][1]&&!read65(p,spells[j][0].toUpperCase()))
}
function advice65(p){
 const j=pick65(p)
 if(j==null||p.i===2&&enemy.mark||p.i===0&&forecast20(enemy).open)return ''
 if(!help64)return ''
 if(!duel54&&alive().length<2&&j!==4&&j!==5&&j!==7&&j!==8)return ''
 return 'Spells → '+spells[j][0]+' • '+spells[j][4]
}
