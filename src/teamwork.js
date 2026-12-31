// R20D. Ordered crew IDs determine the cut-in and palette, never the initiative cost.
const linksD=[
 [[0,1],'Return Fare','Reflect one attack. Skills hit harder.'],
 [[2,3],'Dead Air','Silence the selected enemy’s next skill.'],
 [[5,4],'Gravemouth','Pierce guard and pin the target at zero initiative. Extra damage against bosses.'],
 [[0,2],'Neon Plague','Arc through the line and mark every survivor for Storm or Choir.'],
 [[1,5],'Guardian Express','Shield the crew from 50 damage each and repair the weakest standing ally.'],
 [[3,4],'Blood Reversal','Drain life for the crew. Convert the target’s next draining skill into party healing.'],
 [[0,1,5],'Last Line','Bombard every foe. Nullify the next hostile hit, including its splash damage.'],
 [[2,3,4],'Eclipse Choir','Consume all enemy marks. Each mark adds 42 damage to every enemy.'],
 [[6,0],'Severance Pay','Rip off guard, mark and delay the target.'],
 [[6,1],'Roadside Repair','Rebuild the rig and revive one fallen ally.'],
 [[6,2],'Last Rites','Shock the line and silence the chosen foe.'],
 [[6,3],'Phantom Limb','Steal initiative and shield Senna.'],
 [[6,4],'Bone Riveter','Pierce armour and heal both partners.'],
 [[6,5],'Health and Safety Violation','Atlas launches Briggs. Crush every guard and pin the target.'],
 [[7,3],'Generational Trauma','Rewind a living target to a fish. Pin protected targets instead.']
].map(([ids,name,desc],k)=>({ids,name,desc,k,cost:ids.length,crew:ids.map(i=>makeParty14()[i].n).join(' + ')}))
let screenD=$('#linksD'),offerD=null,demoD=-1,domeD=false,preD=null
function traitD(f){
 if(hunt24&&f===enemy)return hunt24.r[3]
 let id=f.kind?.id
 if(id==null||id<24)return f.typeB
 if(id>=40&&id<56)return 'BIO'
 if(id>=72||['drain','delay'].includes(f.kind.trait))return 'PSI'
 return 'MECH'
}
function weakD(f){return {BIO:'◆ BIO · Strike',MECH:'⚙ MECH · Breach',PSI:'◉ PSI · Mind'}[traitD(f)]}
function phaseD(f){return !f.kind&&f.i===3&&f.hp>0&&f.hp<f.max*.45}
function drainD(f){return ['drain','leech'].includes(f.kind?.trait)||[68,82,83].includes(f.kind?.id)||mission==='rootheart'&&f===foes[1]}
function reasonD(l){
 if(mode!=='battle'||anim||!active||!team.includes(active))return 'Wait for a turn'
 for(let i of l.ids){
  let u=team.find(p=>p.i===i),n=party[i].n
  if(!u)return reserves.some(p=>p.i===i)?n+' in reserve':'Recruit '+n
  if(!u.hp)return 'Revive '+n
 }
 if(!l.ids.includes(active.i))return 'Wait for '+l.crew
 if(!chosen?.hp)return 'Select a target'
 if([0,1,2].includes(l.k)&&(chosen.recoverB||chosen.cut20))return 'Target recovering'
 if(l.k===1&&chosen.muteD)return 'Already silenced'
 if(l.k===6&&domeD)return 'Last Line active'
 for(let i of l.ids)if(chargeB[i]<l.cost)return party[i].n+' needs '+(l.cost-chargeB[i])+' more'
 return ''
}
function menuD(){
 if(!['title','battle'].includes(mode)||mode==='battle'&&(!active||anim||!team.includes(active)))return
 let lab=mode==='title'
 keys={};offerD=null
 $('#headingD').textContent=lab?'TEAMWORK  /  SHOWCASE':'TEAMWORK  /  '+active.n
 $('#noteD').textContent=lab?'Choose a sequence to watch. No saves or rewards.':chosen.n+'  •  '+weakD(chosen)+(firstB?' +20 Break':' +10 damage')+'   /   '+forecast20(chosen).move
 let box=$('#listD');box.replaceChildren()
 linksD.forEach(l=>{
  let b=document.createElement('button'),reason=lab?'':reasonD(l)
  b.style.setProperty('--hue',swatches[l.ids[0]])
  b.innerHTML='<strong>'+(l.k+1)+'  '+l.name.toUpperCase()+'</strong><span>'+l.crew+'</span><small></small>'
  b.querySelector('small').textContent=lab?l.desc:reason||'READY · '+l.cost+' each'
  b.classList.toggle('dim',!!reason)
  b.onclick=()=>lab?playD(l.k):inspectD(l)
  box.append(b)
 })
 $('#goD').hidden=true;$('#infoD').textContent=lab?'': 'Select a technique for effects and costs.'
 if(!screenD.open)screenD.showModal()
 screenD.scrollTop=0
}
function inspectD(l){
 let why=reasonD(l),f=chosen
 offerD=why?null:{l,p:active,f}
 for(let b of $('#listD').children)b.classList.toggle('sel',b===$('#listD').children[l.k])
 $('#infoD').textContent=l.desc+bonus22(l.k)+(l.k===5&&!drainD(f)?' No drain to reverse here.':'')+(l.k===7?' Marks ×'+alive().filter(u=>u.mark).length:'')+'\n'+l.ids.map(i=>party[i].n+' '+chargeB[i]+'/3').join('  ·  ')+'\n'+l.cost+' each • '+(why||active.n+' spends one turn')+' • No energy'
 $('#goD').hidden=!!why
 $('#infoD').parentElement.scrollIntoView({block:'nearest'})
}
function fireD(){
 let o=offerD;offerD=null
 if(!screenD.open||!o)return
 screenD.close()
 if(o.f===chosen&&o.p===active&&!reasonD(o.l))castD(o.l)
}
$('#goD').onclick=fireD;$('#backD').onclick=()=>screenD.close()
$('#openD').onclick=$('#keyD').onclick=menuD
function meterD(){
 let b=$('#keyD'),count=active&&team.includes(active)&&!anim?linksD.filter(l=>!reasonD(l)).length:0
 let label=(count?'◆ '+count+' READY':'Teamwork')+' [J]'
 if(b.textContent!==label)b.textContent=label
 b.classList.toggle('live',!!count)
}
function castD(l){
 if(reasonD(l))return false
 const {ids,k,cost}=l,p=active,f=chosen,units=ids.map(i=>team.find(u=>u.i===i)),hits=[],next=forecast20(f)
 const marks=alive().filter(u=>u.mark).length
 const powerD=Math.round(ids.reduce((s,i)=>s+power(i),0)/cost)
 for(let i of ids)chargeB[i]-=cost
 active=null;casting=false;p.g=0;choose(f)
 let targets=[3,6,7,10,13].includes(k)?alive():[f]
 for(let u of targets){
  let d=[next.big?108:76,91,112+(u.max>=300?42:0),55,56,88,119,128+42*marks,122,74,77,105,149,112,105][k]+(k?powerD:power(p.i))
  if(u.guard&&![2,8,12,13].includes(k))d=Math.ceil(d/2)
  u.guard=false
  let n=Math.min(u.hp,shield9(u,d));u.hp-=n;hits.push([u,n])
  if(k===7)u.mark=false
  if(!u.hp)continue
  if(k===0){u.cut20=true;u.brk=100}
  if(k===1)u.muteD=true
  if(k===2)u.g=0
  if(k===3)u.mark=true
  if(k===5&&drainD(u))u.reverseD=true
 }
 function mend(u,d){const n=Math.min(maxLife(u.i)-u.hp,d);if(n>0){u.hp+=n;hits.push([u,-n])}}
 if(k===4){
  let live=team.filter(u=>u.hp)
  live.forEach(u=>u.shieldD=50)
  mend(live.sort((a,b)=>a.hp/maxLife(a.i)-b.hp/maxLife(b.i))[0],50)
 }
 if(k===5)team.filter(u=>u.hp).forEach(u=>mend(u,Math.ceil(hits[0][1]*.42)))
 if(k===6)domeD=true
 if(k===14){rewindT(f,2);f.g=0;voiceT(6)}
 if(k>=8&&k<14){
  const b=units[0]
  if(k===8){f.mark=true;advance24(f,-48)}
  if(k===9){b.load26=100;mend(team.find(u=>!u.hp)||weakB24(),65)}
  if(k===10)f.muteD=true
  if(k===11){f.g=0;units[1].wardC=true;advance24(b,55)}
  if(k===12)units.forEach(u=>mend(u,42))
  if(k===13){f.g=0;callMetal(10)}
  else callMetal(k===9?13:14)
 }
 if(bonus22(k))apply22(k,units,f,mend)
 anim={p,q:f,d:hits.find(([u])=>u===f)[1],hits,name:l.name.toUpperCase(),sig:true,link:l,units,marks,time:t,len:(reduce?1.2:k===13?5.4:cost===3?3.4:2.8)/(fastC?2:1),logged20:true,reflectD:k===0?next.move:null}
 record20(anim)
 ui(l.crew+'  /  '+anim.name,l.desc+bonus22(k))
 return true
}
function playD(k){
 if(mode!=='title'&&demoD<0)return
 screenD.close();silence();reset();party=makeParty14()
 let l=linksD[k],order=[...l.ids,...[0,1,2,3,4,5].filter(i=>!l.ids.includes(i))]
 Object.assign(flags,{orra:true,senn:true,kesh:true,atlas:true,briggs:k>=8,nyr:k===14,order})
 kit=2;boost=0;route='';drill20=true;packB=false;demoD=k
 conflict('',[k===14?5:4,9,11])
 for(let u of foes){u.hp=u.max=340;u.mark=k===7;u.guard=k===2;u.count=1}
 for(let u of team)u.hp=Math.ceil(maxLife(u.i)*.54)
 choose(foes[k===14?0:1]);active=team[0];chargeB.fill(3)
 before20=new Map([...team,...foes].map(u=>[u,u.hp]))
 castD(l)
}
function finishD(){
 const k=demoD,l=linksD[k];mode='dead'
 ui(l.name.toUpperCase()+'  /  '+(k+1)+' OF 15',l.desc,['Next ›',()=>playD((k+1)%15)],['Replay',()=>playD(k)],['Teamwork',()=>{end20();menuD()}],['Title',end20])
}
function incomingD(p,q,big,move){
 preD=null
 if(big&&move!=='BLOCKED'){
  if(p.reverseD&&drainD(p)){
   p.reverseD=false
   for(let u of team)if(u.hp)u.hp=Math.min(maxLife(u.i),u.hp+34)
   act(q,0,'DRAIN REVERSED');return true
  }
  if(p.muteD){p.muteD=false;act(q,0,'SILENCED');return true}
 }
 preD=team.map(u=>[u,u.hp,u.mp,u.g,u.poison])
 return false
}
function protectD(q,d){
 let block=domeD&&d>0
 for(let [u,h,m,g,z] of preD||[]){
  if(block){u.hp=h;u.mp=m;u.g=g;u.poison=z}
  else if(h>u.hp&&u.shieldD){let n=Math.min(h-u.hp,u.shieldD);u.shieldD-=n;u.hp+=n}
 }
 preD=null
 if(block){domeD=false;return 0}
 if(d>0&&q.shieldD){let n=Math.min(d,q.shieldD);q.shieldD-=n;d-=n}
 return d
}
