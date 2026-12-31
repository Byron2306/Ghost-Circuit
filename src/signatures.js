// Each charge slot belongs to a crew ID, independent of formation and turn order.
const sigNames=['Blackout Protocol','Emergency Fare','Hymn of the First Spark','Borrowed Tomorrow','Garden of Teeth','Orbital Foundry','Industrial Revolution','Four Billion Years']
const sigInfo=[
 'Pierce guard, mark the target and cancel one attack. Scripted threats are delayed instead.',
 'Blast one foe. Restore 45% HP to standing allies, clear poison and revive one ally at half health.',
 'Chain lightning across every foe. Consume marks for an extra 60 damage each.',
 'Turn back the target’s gauge. Shield the predicted victim against the next direct hit.',
 'Drain a foe to heal the crew. Bind organic prey and sever the Orchard’s Recall.',
 'Break enemy guards and bombard the entire line. Atlas intercepts the next direct hit.',
 'Disengage the governors. Crush all guards, stagger the line and rebuild to full load.',
 'Flood the line for 72 + 9 per evolution stage. Heal the crew by 30 and restart evolution.'
]
const sigPanel=$('#sigPanel'),sigKey=$('#sigKey'),sigLab=$('#sigLab')
let demoC=-1,planC=null,fastC=false,interceptC=null
try{fastC=localStorage.getItem('gc-fast-signatures')==='1'}catch{}
function speedC(){
 for(let e of document.querySelectorAll('.speedC')){
  e.textContent='Playback ×'+(fastC?'2':'1');e.setAttribute('aria-pressed',fastC)
  e.onclick=()=>{fastC=!fastC;try{localStorage.setItem('gc-fast-signatures',fastC?'1':'0')}catch{}speedC()}
 }
}
speedC()
function readyC(p){return mode==='battle'&&!anim&&p&&active===p&&p.hp&&team.includes(p)&&chosen?.hp&&chargeB[p.i]===3}
function meterC(){
 let p=active&&team.includes(active)?active:null
 let label=p?p.n+' '+chargeB[p.i]+'/3 · '+(chargeB[p.i]===3?'LIMIT':'Charge')+' [U]':'Signatures · U'
 if(demoC>=0)label='Showcase'
 if(sigKey.textContent!==label)sigKey.textContent=label
 sigKey.classList.toggle('charged',!!readyC(p));sigKey.style.setProperty('--hue',p?swatches[p.i]:aqua)
}
function previewC(){
 if(mode!=='battle'||anim||!active||!team.includes(active)||log20.open||farePanel.open||sigPanel.open||sigLab.open)return
 const p=active,f=chosen,i=p.i
 planC=readyC(p)?{p,f}:null
 const next=forecast20(f)
 $('#sigName').textContent=p.n+'  /  '+sigNames[i].toUpperCase()
 sigPanel.style.setProperty('--hue',swatches[i])
 $('#sigDesc').textContent=sigInfo[i]
 let detail=[2,5,6,7].includes(i)?'All standing enemies':f.n
 if(i===3)detail+=' • Protect '+(next.q?.n||p.n)
 if(i===1)detail+=' • '+(team.find(a=>!a.hp)?.n||'Crew')+' recovery'
 if(i===0&&(f.recoverB||f.cut20||next.stopped))detail+=' • No extra interrupt'
 if(i===0&&mission)detail+=' • Story protection'
 if(i===4)detail+=organicC(f)?' • Bind':' • Drain only'
 $('#sigCost').textContent=detail+'\n'+(planC?'Spend 3 charge and this turn. No energy cost.':chargeB[i]+'/3 charge. Gain one each action. Charge resets each fight.')
 $('#sigFire').hidden=!planC
 keys={};sigPanel.showModal()
}
function confirmC(){
 const action=planC;planC=null
 if(!sigPanel.open)return
 sigPanel.close()
 if(!action||!readyC(action.p)||chosen!==action.f)return
 castC(action.p,action.f)
}
sigPanel.onclose=()=>{if(!sigPanel.open)planC=null}
$('#sigFire').onclick=confirmC;$('#sigBack').onclick=()=>sigPanel.close();sigKey.onclick=previewC
function organicC(f){
 if(hunt24)return hunt24.r[3]==='BIO'
 const id=f.kind?.id
 return id==null?f.i===4:id<24?f.typeB==='BIO':id>=40&&id<56
}
function castC(p,f){
 if(!readyC(p)||f!==chosen)return false
 const i=p.i,targets=[2,5,6,7].includes(i)?alive():[f],victim=forecast20(f).q||p
 const hits=[],protectedC=f.cut20||f.recoverB
 // Commit everything here. Animation and sound never write to the combat state.
 chargeB[i]=0;active=null;casting=false;p.g=0;choose(f)
 const wasDead=team.find(q=>!q.hp)
 const heal=(q,d)=>{let n=Math.min(d,maxLife(q.i)-q.hp);if(n>0){q.hp+=n;hits.push([q,-n])}}
 for(const q of targets){
  let d=[94,48,72,88,115,87,99,72+9*(p.evoT||0)][i]+power(i)
  if(i===0||i===5||i===6)q.guard=false
  if(i===2&&q.mark){d+=60;q.mark=false}
  if(q.guard){d=Math.ceil(d/2);q.guard=false}
  let dealt=Math.min(q.hp,shield9(q,d));q.hp-=dealt;hits.push([q,dealt])
 }
 if(i===0&&f.hp){
  f.mark=true
  if(!protectedC&&!forecast20(f).stopped){
   if(mission)f.g=Math.max(0,f.g-50)
   else{f.cut20=true;f.brk=100}
  }
 }
 if(i===1){
  for(let u of team)if(u.hp||u===wasDead){
   heal(u,Math.ceil(maxLife(u.i)*(u.hp?.45:.5)));u.poison=0
  }
 }
 if(i===3){if(!protectedC)f.g=0;victim.wardC=true}
 if(i===4){
  if(organicC(f)&&!protectedC)f.g=0
  if(mission==='rootheart'&&f===foes[1])f.pruned=true
  for(let u of team)if(u.hp)heal(u,Math.ceil(hits[0][1]*.3))
 }
 if(i===5)interceptC=p
 if(i===7){p.evoT=0;for(const u of living24())heal(u,30);voiceT(7)}
 if(i===6){callMetal(9);p.load26=100;for(let u of alive())advance24(u,-35)}
 anim={p,q:f,d:hits.find(([u])=>u===f)[1],hits,name:sigNames[i].toUpperCase(),sig:true,victim,revived:i===1?wasDead:null,time:t,len:(reduce?1.2:i===7?4:2.48)/(fastC?2:1),logged20:true}
 record20(anim)
 ui(p.n+'  /  '+anim.name, hits.map(([u,d])=>u.n+' '+(d<0?'+':'−')+Math.abs(d)).join('   •   '))
 return true
}
function labC(){
 if(mode!=='title'||sigLab.open)return
 keys={};sigLab.showModal()
}
function playC(i){
 if(mode!=='title'&&demoC<0)return
 sigLab.close();silence();reset();party=makeParty14()
 const line=[i,...[0,1,2,3,4,5].filter(k=>k!==i)].slice(0,4)
 Object.assign(flags,{orra:true,senn:true,kesh:true,atlas:true,briggs:i===6,nyr:i===7,order:line})
 kit=2;boost=0;route='';demoC=i;drill20=true;packB=false
 conflict('',[4,9,11]);let f=foes[1]
 for(let u of foes){u.hp=u.max=180;u.mark=i===2;u.guard=i===5||i===6}
 for(let u of team)u.hp=i===1&&u===team[1]?0:Math.ceil(maxLife(u.i)*.58)
 f.count=1;f.g=84;choose(f);active=team[0];chargeB[i]=3
 before20=new Map([...team,...foes].map(u=>[u,u.hp]))
 castC(active,f)
}
function finishC(){
 let i=demoC;mode='dead'
 ui(sigNames[i].toUpperCase()+' / '+(i+1)+' OF 8',sigInfo[i],['Next ›',()=>playC((i+1)%8)],['Replay',()=>playC(i)],['Choose crew',()=>{end20();labC()}],['Title',end20])
}
$('#openC').onclick=labC
$('#leaveC').onclick=()=>sigLab.close()
for(let i=0;i<8;i++){
 let e=document.createElement('button'),n=makeParty14()[i].n
 e.style.setProperty('--hue',swatches[i])
 e.innerHTML='<strong>'+(i+1)+' / '+n+'</strong><span>'+sigNames[i]+'</span>'
 e.onclick=()=>playC(i);$('#choicesC').append(e)
}
