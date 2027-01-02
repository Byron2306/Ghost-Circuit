// One modal shell, sharing live campaign values with the field and combat.
const bridge31=$('#bridge31'),pages31=['Crew','Equipment','Inventory','Skills','Quests','Bonds','Archive','System','World']
let page31=0,who31=0,pick31=-1,savedFocus31,paused31
function guide31(){
 if(mode==='walk'&&first64())return target64().slice(1).join(' • ')+' Open Dispatch to walk there.'
 if(mode==='battle'&&tip64(active))return tip64(active)
 if(mode==='title')return 'New shift begins the campaign. Chapter practice runs separately. Use Continue to keep your crew and rewards.'
 if(aboard291())return $('p').textContent+'  •  E inspect   Q switch   M deck map'
 if(mode==='battle'&&crucible55)return 'Pressure rises with Strike, Mind Spike, Salvo and Rend. Clear it with a damaging tactic, Breach or spell. L shows each resistance and counter.'
 if(mode==='battle')return 'Read enemy intent above the commands. Use ← → to target. Breach marks an enemy for Storm. L opens the battle log.'
 if(mode==='talk')return 'Enter advances. Replay repeats this line. Auto follows the performance. I opens the dialogue history.'
 if(mode!=='walk')return $('p').textContent||'Select an action below the scene.'
 if(indoors33())return ['Check the receipt and thermos.','Look for the cut bracelet at Ward 7.','Check Tape 07. The mixer accepts four field recordings.','Punch your transfer here. Visit the platform to travel.'][room33()]+' South door to Sable.'
 if(flags.end15)return flags.home29?'CALL HOME unlocked. Revisit the far side from Chapter VII.':'Choose Chapter VII to follow the Peregrine’s signal.'
 if(zone>=8)return guide8()
 if(zone===0)return !flags.orra?'Meet Orra at the Temple of Static, northeast at 38, 11.':!flags.relay?'Reach Relay Station at 11, 26. Decide how to handle security.':'Follow the east road to Pier Nine at 47, 20.'
 return ['','Find Kio at the market or visit the clinic.','Approach the security relay.','Meet Orra inside the temple.','Track the hound in the Hollow.','Find the recorder and investigate the pier.','Visit the chef.','Speak to the medic.'][zone]+' Use the south exit to return.'
}
function node31(parent,tag,str='',cls=''){
 const el=document.createElement(tag);el.className=cls;el.textContent=str;parent.append(el);return el
}
function button31(parent,label,fn,active=false){
 const b=node31(parent,'button',label)
 b.disabled=!fn;b.onclick=fn
 if(active)b.setAttribute('aria-pressed','true')
 return b
}
function go31(fn){bridge31.close();fn()}
// Nested equipment and skill screens should return to the selected dossier.
function detail31(dialog,fn){
 const origin=page31,crew=who31
 go31(fn)
 if(dialog.open)dialog.addEventListener('close',()=>{
  if(mode!=='walk'&&!aboard291()||document.querySelector('dialog[open]'))return
  bridgeOpen31(origin);who31=crew;paint31(origin)
 },{once:true})
}
function bridgeOpen31(page=0){
 if(document.querySelector('dialog[open]')||!$('nav').children.length)return
 savedFocus31=document.activeElement
 keys={};axis21=[0,0];pressed=false
 if(mode==='walk'){path=[];focusTarget=null}
 paused31=playing
 if(paused31){paused31.pause();clearTimeout(stopTimer18)}
 who31=mode==='walk'?lead25():0;pick31=-1
 bridge31.showModal();paint31(mode==='walk'&&!tour21||aboard291()&&[1,8].includes(page)?page:7)
}
bridge31.onclose=()=>{
 keys={};last=performance.now()
 if(paused31&&paused31===playing&&!mix23.open){
  const ticket=ticket18
  playing.play().then(()=>{if(ticket===ticket18){if(mode==='talk')setStatus23(shot17,'VOICE');watch23?.()}}).catch(()=>{if(ticket===ticket18)silence()})
 }
 paused31=null
 if(!document.querySelector('dialog[open]'))savedFocus31?.focus({preventScroll:true})
}
function paint31(page){
 if(page!==page31){pick31=-1;if(page!==8){slot49=-1;file51=-1}}
 page31=page
 const field=mode==='walk'&&!tour21
 const list=field||aboard291()?squad():[],i=who31
 bridge31.replaceChildren()
 let head=node31(bridge31,'div','','head31')
 node31(head,'strong',flags.mother29?'◈  MOTHER':'◈  PEREGRINE')
 node31(head,'span',field||aboard291()&&page===1?(field?place33():'PEREGRINE')+'   /   LV '+level()+'   /   '+credits+' CR':'GHOST CIRCUIT   /   '+(mode==='title'?'FLIGHT CONTROL':'ASSIST'))
 button31(head,'Close  ×',()=>bridge31.close())
 if(field){
  const tabs=node31(bridge31,'div','','tabs31')
  pages31.forEach((n,j)=>button31(tabs,j===8&&waiting49()?'World ◆':j===1&&pending66()?'Equipment ◆':n,()=>{if(j===8){slot49=-1;file51=-1};paint31(j)},j===page))
 }
 const grid=node31(bridge31,'div','','grid31'),rail=node31(grid,'div','','rail31'),body=node31(grid,'div','','body31')
 const title=(label,hint='')=>{node31(body,'h2',label);if(hint)node31(body,'div',hint,'hint31')}
 function card(name,detail,tag=''){
  let box=node31(body,'article')
  if(tag)node31(box,'small',tag)
  node31(box,'strong',name);node31(box,'div',detail);return box
 }
 const act=(name,fn)=>button31(body,name,fn)
 const launch=(name,fn)=>act(name,()=>go31(fn))
 const tip=(n,d)=>{node31(rail,'strong',n);node31(rail,'div',d,'hint31')}
 if(field&&page===7)tip("Navigation","Q / E or controller shoulders change tabs. Select a crew member from the roster.")
 const redraw=()=>paint31(page)
 const save=()=>{checkpoint14();redraw()}
 if(page===8&&file51>=0)casebook51(rail,title,card,launch,redraw)
 else if(page===8)world49(rail,title,card,launch,redraw)
 else if([0,1,3].includes(page)){
  list.forEach((p,j)=>{
   if(!j||j===4)node31(rail,'small',j?'RESERVE':'FIELD TEAM')
   const b=button31(rail,(lead25()===p.i?'◆ ':'')+p.n,()=>{
    if(pick31>=0){
     const order=list.map(x=>x.i),from=order.indexOf(pick31)
     ;[order[from],order[j]]=[order[j],order[from]]
     flags.order=order;pick31=-1;checkpoint14()
    }
    who31=p.i;redraw()
   },i===p.i)
   b.style.setProperty('--voice',clr[p.i])
  })
  body.style.setProperty('--voice',clr[i])
  const m=mask24(i),spec=m?paths24[2*i+(m>>6)][0]:'Undeclared'
  if(page===0){
   if(memory49(i))card('The long fare',memory49(i),'CREW MEMORY')
   const pic=node31(body,'canvas','','portrait31')
   pic.width=pic.height=164
   const ctx=c
   try{c=pic.getContext('2d');c.imageSmoothingEnabled=false
    if(i>=4)draw8(i,82,155,145);else if(i===3)psi(0,82,155,142);else sprite(i,82,155,146)
   }finally{c=ctx}
   title(names24[i],jobs[i]+'   /   '+spec)
   const metrics=node31(body,'div','','metrics31')
   for(let [k,v] of [['HP',maxLife(i)],['SPD',speed14(i)],['ATK',[29,21,23,20,32,36,34,24][i]+power(i)+(i===3&&flags.end15==='rain'?12:0)],['DEF',equip[i][1]*4]])node31(metrics,'span',k+' '+v)
   node31(body,'div',xp%100+' / 100 XP   •   '+(100-xp%100)+' to next level','hint31')
   const bar=node31(body,'progress');bar.max=100;bar.value=xp%100
   card(skills25[i][0]+'   /   '+skills25[i][1],skills25[i][2],lead25()===i?'FIELD LEAD':'FIELD SKILL')
   card(sigNames[i],sigInfo[i],'SIGNATURE')
   if(i===6)card('Mechanical augments',rating26(flags))
   act('Lead in field',lead25()===i?null:()=>{changeLead25(i);redraw()})
   act(pick31<0?'Swap position':'Cancel swap',()=>{pick31=pick31<0?i:-1;redraw()})
   if(pick31>=0)node31(body,'div','Select a teammate to swap with '+names24[i]+'. The first four fight.','hint31')
   launch('Field skills',open25)
   if(flags.nyr)launch('Gene lab',()=>{mode='crew';tab='Crew';sel=members().findIndex(p=>p.i===7);geneT()})
  }else if(page===1){
   title(names24[i]+'  /  Workshop',spec+'  •  '+scrap66()+' salvage  /  Upgrades auto-equip.')
   for(let k=0;k<2;k++){
    const tier=equip[i][k]
    card(gearName(i,k),'+'+tier*(k?4:8)+(k?' DEF':' ATK')+(tier===3?'   •   Max tier':'   →   '+wares[k][i][tier]+'   /   '+gearPrice51(tier)+' CR'),(k?'ARMOUR':'WEAPON')+'  '+tier+'/3')
   }
   const g=gearB24(i)
   card(setName26(i,g),[0,1,2,3].filter(j=>fittedB24(g,j)).map(j=>itemB24(i,j)).join('  ·  ')||'No relics fitted.',(g&12)===12?'SET ACTIVE':'LEGENDARY')
   act('Fit legendary gear',()=>detail31(forge24,()=>armory24(i)))
   title('Upgrades','Build with salvage for 45% off the credit price, rounded up.')
   work66(i,card,act,title,redraw)
   title('Modules')
   card('Module  /  '+mods14[mod14(i)],'Reflex +6 SPD, −16 HP. Bulwark +24 HP, −3 SPD. Grounded resists poison and drain, −4 ATK.')
   mods14.forEach((n,j)=>button31(body,n,()=>{flags['mod14'+i]=j;save()},mod14(i)===j))
  }else{
   title('Specialisations',names24[i]+'   /   '+(points24(xp)-spent24(m))+' points available')
   const next=milestones24.find(v=>v>xp)
   card('Progression',next?'Next skill point in '+(next-xp)+' XP.':'All skill points earned. Spend them separately for each crew member.',points24(xp)+' / 5')
   act('Open skill tree',()=>detail31(tree24,()=>open24(i)))
   for(let side=0;side<2;side++){
    const row=paths24[i*2+side],active=m&&(m>>6)===side
    card(row[0],row.slice(2).map((s,j)=>(active&&(m>>j&1)?'◆ ':'◇ ')+s.split('|')[0]).join('   '),active?'ACTIVE':'PATH '+(side+1))
   }
   title('Party spells')
   spells.forEach(([n],j)=>card(n,spellInfo(j).slice(n.length+3),knows(j)?'READY':'LOCKED'))
  }
 }else if(page===2){
  tip('Supplies',credits+' CR  •  '+Math.ceil(ward)+' tiles of mist left')
  title('Inventory','Medkits are used in battle. Mist takes effect immediately.')
  card('Salvage',scrap66()+' held • Equipment → Workshop. Discovery, Spark and mission bonuses stack.')
  card('Medkit drops',(flags.dry66||0)+' / 5 battles since a kit. The fifth victory guarantees one.')
  stock66().forEach(([n,price,d],j)=>card(n,d+'  /  '+price+' CR',[kit+' HELD',smoke+' HELD',(flags.drive14||0)+'/8 INSTALLED'][j]))
  act('Use mist capsule',smoke?()=>{smoke--;ward+=100;save()}:null)
  title('Relics')
  list.forEach(({i,n})=>card(n,[0,1,2,3].filter(j=>unlockB24(i,j).ready).map(j=>itemB24(i,j)).join('   ·   ')||'None unlocked'))
 }else if(page===4){
  campaign54(rail,card)
  card('The long fare',waiting49()?'World → '+stops49[next49()][4]+' is calling.':'Calls resume as the story advances.',next49()+' / 7')
  const ch=chapter25(),f=file25()
  tip('Region '+roman25[ch],place33()+'   /   '+round().join(' · '))
  button31(rail,'Unfinished Business',()=>desk51(first51()))
  button31(rail,'Local map',()=>go31(showMap))
  button31(rail,'Field files',()=>go31(open25))
  button31(rail,'Night Post',()=>go31(log21))
  button31(rail,'Legendary hunts',()=>go31(huntsH))
  if(metro())button31(rail,'City jobs',()=>go31(journal11))
  if(metro())button31(rail,'Night Census',()=>go31(census44))

  title('Mission log')
  card('Local signal',guide31(),'FIELD')
  if(metro()||flags.notes44)cards44(card)
  if(flags.mother29)log48(card)
  if(pier15()||flags.sync47)notes47(card)
  if(cathedral()||flags.lamps46)journal46(card)
  if(orchard()||flags.reels45||flags.young45)log45(card)
  if(zone>=8&&zone<=12||flags.find43)journal43(card)
  if(zone<8||flags.paper33||flags.soup33||flags.tapes33)journalCards33(card)
  if(zone===1||flags.grid33)card('The Light Tax',brief33(),state33()===4?'RESTORED':'SABLE')
  card(f.title,closed25(ch)?outcome25(closed25(ch)):f.brief+'   '+f.sites.map(([x,y,n],j)=>(study25()>>j&1?'◆ ':'◇ ')+n+' '+x+', '+y).join('  •  '),closed25(ch)?'CLOSED':names[f.z])
  card('Night Post',mail21.map((r,j)=>(read21(j)?'◆ ':'◇ ')+r[5]).join('   '),total21()+' / 6')
  card('Weapon awakenings',dossiers24.map((r,j)=>(awakeH(j)?'◆ ':'◇ ')+r[0]).join('   '),dossiers24.filter((_,j)=>awakeH(j)).length+' / '+dossiers24.length)
  if(flags.signal29)card('The Things Between Galaxies',['Cradle','Orchard','Voiceprint'].map((v,j)=>(bit29(j)?'◆ ':'◇ ')+v).join('   '),flags.home29?'COMPLETE':'VII')
 }else if(page===5){
  tip('Personal stories','Finish both cabin stories to open a bond. Bit and Atlas only need a chessboard.')
  list.forEach(({n,i})=>button31(rail,(done22(i)?'◆ ':'◇ ')+n,()=>go31(()=>{open22();cabin22(i)})))
  title('Crew bonds','Open a cabin from the roster to continue a personal story.')
  for(const k of order22){
   const link=linksD[k],pair=pair22[k]
   if(!pair||!link||!link.ids.every(present22))continue
   const got=flags['bond22_'+k],ready=ready22(k)
   let box=card(pair[0]+'   /   '+link.crew,link.name+'   •   '+pair[1],got?flags['off22_'+k]?'OFF':'ACTIVE':ready?'READY':'LOCKED')
   button31(box,k===4?'Play chess':got?'Replay or toggle':'View bond',()=>go31(()=>{open22();k===4&&!got?chess22():pairMenu22(k)}))
  }
 }else if(page===6){
  tip('Bestiary','Search by threat or trait. Combat records are taken from this save.')
  title('Field archive')
  card('Patrol reports',patrolReport52(),'INTELLIGENT OPPOSITION')
  const input=node31(body,'input');input.placeholder='Search hostiles';input.setAttribute('aria-label',input.placeholder)
  const results=node31(body,'div')
  input.oninput=()=>{
   results.replaceChildren()
   roster.forEach((r,j)=>{
    if(!(r.n+' '+r.trait).toLowerCase().includes(input.value.toLowerCase()))return
    const box=node31(results,'article');node31(box,'small',flags['kill'+j]?flags['kill'+j]+' DEFEATED':'NEW • +1 SALVAGE')
    node31(box,'strong',r.n+'   /   '+r.trait);node31(box,'div',r.skill+'   •   HP '+r.hp+'   ATK '+r.d+'   SPD '+r.s)
   })
   if(!results.children.length)node31(results,'div','No matching threats.')
  };input.oninput()
 }else{
  tip(flags.mother29?'MOTHER  /  Awake':'Onboard assist',guide31())
  title(mode==='title'?'Simulation library':'Flight controls')
  if(mode==='title'){
   title('The Art of War','Choose Tactics on your turn. Use a partner’s tactic on the same foe within two enemy actions. ◆ means a finisher is ready. L opens Intel.')
   launch('Orra + Senna',()=>drillStart52(3))
   launch('Briggs + Nýr',()=>drillStart52(4))
   title('Intelligent Opposition','Atlas, Kesh, Vex and Bit. Test a fresh formation or face a patrol that knows your habits. Open Log to inspect tactics or exit.')
   ;['Bastion • fresh','Relay • Salvo read','Pincer • Rend read'].forEach((label,n)=>launch(label,()=>drillStart52(n)))
   title('Director’s Cut','Watch crew scenes with Auto enabled. The ship reads selected logs and transcripts. Toggle Ship reader in Mix. Contains story spoilers. Exit reel returns here.')
   for(const [label,room,lines] of reels32)launch(label,()=>screen32(room,lines))
   title('Training')
   for(const id of ['open25','open24','open22','open21','openE','openD','openC','practice20']){
    let b=$('#'+id);launch(b.textContent,()=>b.click())
   }
   card('Practice freely','Simulation rewards stay separate from the campaign. Chapter shortcuts have their own save banks.')
  }
  if(field){
   if(first64())launch('Dispatch',dispatch64)
   launch('Save now',saveGame);launch('Saves & export',()=>vault14())
   launch('Crew quarters',open22)
   card('Continuity','Exploration autosaves when progress changes. The previous manual and automatic records are kept in Saves.')
  }
  if(mode!=='opening')launch('Audio & dialogue history',openMix23)
  card('Shortcuts','?  Assistance   •   Esc  Close   •   F  Fullscreen   •   I  Audio'+(field?'   •   C  Command Deck   •   Q  Switch lead   •   V  Field skills   •   M  Map':''))
  if(field)card('Formation','Choose Crew → Swap position, then select a teammate. Reserves support the first four in combat.')
 }
 const foot=node31(bridge31,'div','','foot31')
 node31(foot,'span',field?'Q / E   Change tab    ·    Esc   Return':'Esc   Return')
 node31(foot,'span',field?names24[lead25()]+'   /   '+skills25[lead25()][0]:'PEREGRINE   /   07')
 const selected=rail.querySelector('[aria-pressed=true]')
 selected?.scrollIntoView({block:'nearest',inline:'nearest'})
 bridge31.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})
}
$('#assist31').onclick=()=>bridgeOpen31(7)
$('#deck31').onclick=()=>bridgeOpen31()
addEventListener('keydown',e=>{
 if(bridge31.open){
  e.stopImmediatePropagation()
  if(e.key==='Escape'||e.key==='?'&&e.target.tagName!=='INPUT'){e.preventDefault();bridge31.close();return}
  if(e.target.tagName!=='INPUT'&&mode==='walk'&&!tour21&&['q','e'].includes(e.key.toLowerCase())){
   e.preventDefault();paint31((page31+(e.key.toLowerCase()==='q'?pages31.length-1:1))%pages31.length)
  }
 }else if(e.key==='?'&&!document.querySelector('dialog[open]')&&mode!=='opening'){
  e.preventDefault();e.stopImmediatePropagation();bridgeOpen31(7)
 }
},true)
