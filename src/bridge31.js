// One modal shell, sharing live campaign values with the field and combat.
const bridge31=$('#bridge31'),pages31=['Crew','Equipment','Inventory','Skills','Quests','Bonds','Archive','System','World','Manifest']
let page31=0,who31=0,pick31=-1,savedFocus31,paused31
function guide31(){
 if(mode==='walk'&&first64())return target64().slice(1).join(' • ')+' Open Dispatch to walk there.'
 if(mode==='battle'&&tip64(active))return tip64(active)
 if(mode==='title')return 'New shift begins the campaign. Chapter practice runs separately. Use Continue to keep your crew and rewards.'
 if(aboard291())return course72()+'   M opens the deck map. E inspects.'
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
 filter67=0;missing67=false;hints67=false
 savedFocus31=document.activeElement
 keys={};axis21=[0,0];pressed=false
 if(mode==='walk'){path=[];focusTarget=null}
 paused31=playing
 if(paused31){paused31.pause();clearTimeout(stopTimer18)}
 who31=mode==='walk'?lead25():0;pick31=-1
 bridge31.showModal();paint31(mode==='walk'&&!tour21||aboard291()&&[1,8,9].includes(page)?page:7)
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
 if(field&&[0,4,5].includes(page)){
  const invite=invitation72()
  if(invite){
   const box=card(invite.name,invite.hint,'OFF DUTY')
   button31(box,'Visit',()=>go31(()=>{open22();invite.open()}))
  }
 }
 if(page===9)manifest67(rail,body,title,card,act,launch,redraw)
 else if(page===8&&file51>=0)casebook51(rail,title,card,launch,redraw)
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
  button31(rail,'Passenger manifest',()=>paint31(9))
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
  button31(rail,'Manifest',()=>{filter67=2;paint31(9)})
  tip('Personal stories','Finish both cabin stories to open a bond. Bit and Atlas only need a chessboard.')
  list.forEach(({n,i})=>button31(rail,(done22(i)?'◆ ':'◇ ')+n,()=>go31(()=>{open22();cabin22(i)})))
  title('Crew bonds','Open a cabin from the roster. '+known67().filter(k=>ready22(k)&&!flags['bond22_'+k]).length+' scenes ready.')
  for(const k of order22){
   const link=linksD[k],pair=pair22[k]
   if(!pair||!link||!link.ids.every(present22))continue
   const got=flags['bond22_'+k],ready=ready22(k)
   let box=card(pair[0]+'   /   '+link.crew,link.name+'   •   '+pair[1],got?flags['off22_'+k]?'OFF':'ACTIVE':ready?'READY':'LOCKED')
   button31(box,got?'Replay or toggle':k===4?'Play chess':ready22(k)?'Watch':'View bond',()=>go31(()=>{open22();k===4&&!got?chess22():pairMenu22(k)}))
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

// Read the live campaign on each redraw. The manifest never advances a quest.
let filter67=0,missing67=false,hints67=false
function valid67(f){
 for(const [k,v] of Object.entries(f)){
  if(k.startsWith('after67_')&&(!/^after67_[0-7]$/.test(k)||v!==true||f['arc22_'+k.at(-1)]!==3))return false
 }
 return true
}
function entries67(){
 const f=flags,ch=leg54(),ship=aboard291(),field=mode==='walk',rows=[]
 const add=(group,name,n,max,note='',button='',run=null,tip='')=>{
  rows.push({group,name,n:Number(n)||0,max,note,button,run,tip})
 }
 const bits=starsA25
 const here=id=>field&&visible().some(q=>q[3]===id)
 const leads=[
  [2,0,'Temple of Static','Look for a signal inside the temple.',zone===0?3:'orra'],
  [3,0,'Sable City','The ticket window north of the shops is occupied.',zone===0?1:'senn'],
  [5,1,'Hangar 12',f.metA?'Look for a lift jack on the east side.':'Someone is holding up the west bay.',f.metA?'jack':'atlas'],
  [4,1,'Seed Vault',f.metK?'Follow the sound to the root bell.':'Check the south lift in the garden.',zone===8?'garden':f.metK?'root':'kesh'],
  [6,1,'A call for help',f.bayStage?'Continue the interrupted rescue.':'Listen to the southwest receiver in the lounge.','radio9'],
  [7,2,'An unusual lot','Check the resistance board in Glass Meridian. Look for an auction.']
 ]
 for(const [i,min,place,hint,id] of leads){
  if(present22(i)||ch<min&&!(min===1&&f.boarded))continue
  let go,action
  if(i===6&&field&&f.chapter2){go=enter26;action=f.bayStage?'Resume rescue':'Answer distress call'}
  else if(i===7&&field&&metro()){go=()=>{open27();sceneT(0)};action='Attend auction'}
  else if(i===7&&field&&f.landed11){go=()=>cityDock(7);action='Return to Meridian'}
  else if(id!=null&&here(id)){go=()=>ride64(id);action='Walk to signal'}
  else if(i<4&&field&&ch>0&&zone>5&&!indoors33()){go=()=>dock(0,27,20);action='Return to Selene'}
  add(1,place,0,1,hint,action,go)
 }
 const unknown=8-members().length-rows.length
 if(unknown>0)add(1,'Further signals',0,unknown,'Keep travelling. New leads appear as the journey unfolds.')
 // One tick per recruited member even when later chapters are concealed.
 for(const p of members())add(1,p.n,1,1,'Aboard')
 for(const {i,n} of members()){
  const a=arcs22[i],s=f['arc22_'+i]||0
  const visit=()=>{open22();cabin22(i)}
  add(2,n+' • '+a[1],s,3,['Inspect the '+a[2].toLowerCase()+'.','The cabin puzzle is waiting.','A decision remains.','+8 starting initiative.'][s],
   s===3?'Revisit':'Visit cabin',field?visit:null,s===1?a[7]:'')
  add(2,n+' • Afterward',!!f['after67_'+i],1,s===3?'See what changed in the cabin.':'Finish the personal story.',s===3?'Read note':'',field&&s===3?()=>{visit();after67(i)}:null)
 }
 const vacant=8-members().length
 if(vacant)add(2,'Unoccupied cabins',0,vacant*4,'Cabin stories become available on recruitment.')
 const pairs=known67()
 for(const k of pairs){
  const link=linksD[k],got=f['bond22_'+k],ready=ready22(k)
  const needs=link.ids.filter(i=>!done22(i)).map(i=>party[i].n).join(' + ')
  add(3,link.crew,!!got,1,got?pair22[k][0]+' • '+pair22[k][1]+(f['off22_'+k]?' Bonus disabled.':''):ready?k===4?'There is a disputed move on the chessboard.':'A conversation is ready.':'Finish cabin stories for '+needs+'.',
   got?'Replay or toggle':k===4?'Play chess':'Meet pair',field&&ready?()=>{open22();if(k===4&&!got)chess22();else pairMenu22(k)}:null)
 }
 if(pairs.length<order22.length)add(3,'Future pairings',0,order22.length-pairs.length,'Meet more crew to reveal these connections.')
 const ops=[
  ['clearW','Netrun',openW25],['savedG','Clinic',openG25],['sealF','Rites',openF25],
  ['heardP','Mindwalk',openP25],['bloomK','Hive',openK25],['warA','Siege',openA25]
 ]
 ops.forEach(([key,label,fn],i)=>{
  const seen=present22(i),ready=seen&&(i!==5||f.kesh)
  add(4,seen?party[i].n+' • '+label:'Unknown discipline',bits(f[key]),6,!ready?'Another crew member is needed.':i===1&&f.briggs?rating26(f)+'. Each distinct rescue fits a part.':'Field operation • some routes require a later region.',
   'Open '+label,ready&&field?fn:null)
 })
 for(let id=0;id<dossiers24.length;id++){
  const i=id>>1,done=awakeH(id),present=present22(i),front=squad().slice(0,4).some(u=>u.i===i)
  if(!present)continue
  add(5,party[i].n+' • '+weaponH(id),done,1,done?'Awakened':front?'The owner is in the field team.':'Put the owner in the first four.',
   front?'Scout lair':'Formation',field?front?()=>{huntsH();briefH(id)}:()=>lineup():null)
 }
 const locked=dossiers24.filter((_,j)=>!present22(j>>1)).length
 if(locked)add(5,'Unidentified weapons',0,locked,'Their owners have yet to join.')
 const region=(i,label,checks,hint)=>{
  const labels=[
   ['Fare','Licence','Power','Radio','Soup','Transfer'],
   ['Shift','Lung','Channel','Car Seven','Echo'],
   [...wards.map(w=>w+' job'),...wards.map(w=>w+' seat'),'Charter',...sites27.map(a=>a[0]+' operation')],
   ['Wake','Watch'],['Hour','Idol'],['Reply','Punch card'],['Jaw','Dawn']
  ][i]
  const pending=labels.filter((_,j)=>!checks[j])
  if(pending.length)hint+=' Remaining • '+pending.join(' · ')
  const show=ch>=i
  add(6,roman56[i]+' • '+(show?label:'Uncharted'),checks.filter(Boolean).length,checks.length,show?hint:'Continue the campaign.')
 }
 region(0,'Sable City',[f.fare64>=3,f.licence64,f.grid33===4,f.radio33,f.soup33===2,f.fare33],'Check the cab and neighbourhood interiors.')
 region(1,'Derelict Ark',[f.shift43,f.lung43,f.channel43,f.end43,f.echo43],'Check the hangar, garden, spire, Car Seven and return signal.')
 region(2,'Glass Meridian',[...wards.map((_,j)=>f['q'+j]===3),...wards.map((_,j)=>f['seat44_'+j]),f.law44,...sites27.map((_,j)=>done27(f,j))],'District jobs, council seats, a charter and resistance operations.')
 region(3,'Orchard',[f.wake45,f.watch45],'Search below the roots. Revisit the receiver.')
 region(4,'Cathedral',[f.hour46,f.idol46],'Light the chapels and return at midnight.')
 region(5,'Pier Nine',[f.reply47,f.punch47],'Synchronise the booths, then check the first stop.')
 region(6,'Peregrine',[f.jaw48,f.dawn48],'Revisit Kin after your final confrontation.')
 if(field&&zone===0&&!(f.fare64>=3))add(0,'Lost fare',0,1,'The cab has an undelivered message.','Trace fare',()=>{mode='map';offer64()})
 if(field&&!f.licence64)add(0,'Cab licence',0,1,'Two combat stamps pay 80 CR.','Check stamps',()=>{mode='map';stamps64()})
 if(field&&metro())add(0,'District work',0,1,'Check the status of local jobs.','City jobs',journal11)
 if(ship&&f.mother29)add(0,'Kin',0,1,'Trace the other vessels.','Open Kin',menu48)
 add(6,'Field cases',files25.filter((_,i)=>closed25(i)).length,files25.length,'Three study sites per region.','Field files',field?open25:null)
 add(6,'Unfinished Business',files51.filter((_,i)=>stage51(i)>=2).length,files51.length,'Follow each case through its second location.','Casebook',()=>desk51(first51()))
 add(6,'The long fare',next49(),7,'Check World for incoming calls.','World',()=>openWorld49())
 const marks=[
  ['Selene caches',points.slice(1,6).flat().filter(p=>String(p[3]).startsWith('vault')).map(p=>!!f[p[3]])],
  ['Ark records','find43',12],['District exhibits','notes44',27],['Orchard reels','reels45',12],['Chapel lamps','lamps46',7],['Memory traces','trace47',12],['Ship scans','scan48',8]]
 marks.forEach(([name,key,total],i)=>add(7,ch>=i?name:roman56[i]+' • Uncharted',i?bits(f[key]):key.filter(Boolean).length,total||key.length,ch>=i?'Explore Chapter '+roman56[i]+'.':'Keep travelling.'))
 return rows
}
function manifest67(rail,body,title,card,act,launch,redraw){
 const rows=entries67(),ship=aboard291()
 const groups=['Overview','Recruitment','Cabins','Bonds','Field ops','Hunts','Side quests','Discoveries']
 body.classList.add('manifest67')
 const choose=j=>{filter67=j;redraw()}
 const total=j=>rows.filter(r=>r.group===j).reduce(([a,b],r)=>[a+r.n,b+r.max],[0,0])
 groups.forEach((name,j)=>{
  const [a,b]=total(j)
  button31(rail,name+(j?'  '+a+'/'+b:''),()=>choose(j),filter67===j)
 })
 title('Passenger manifest',ship?'Deck view • Disembark for cabin visits and field operations.':'This save only • Future identities stay hidden. Hints are optional.')
 const controls=node31(body,'div','','actions67')
 button31(controls,missing67?'Show all':'Unfinished only',()=>{missing67=!missing67;redraw()},missing67)
 button31(controls,hints67?'Hide hints':'Show hints',()=>{hints67=!hints67;redraw()},hints67)
 const meter=(parent,a,b)=>{
  const bar=node31(parent,'progress');bar.max=b;bar.value=a
  bar.setAttribute('aria-label',a+' of '+b)
 }
 if(!filter67){
  if(flags.home29&&!sim29){
   const count=starsA25(flags.rides68),stops=starsA25(flags.verses68)
   const box=card('Cab Seven',count+' / '+members().length+' rides • '+stops+' / 3 stops • '+(flags.trial68?'Last service clear':'Rematch available'), 'AFTER VII')
   if(ship)button31(box,'Return tickets',()=>go31(()=>station68()))
   else if(mode==='walk')button31(box,'Board Peregrine',()=>go31(enter29))
  }
  const ready=rows.filter(r=>r.group>=1&&r.group<=3&&r.run&&r.n<r.max)
  title('Available now',ready.length?'Crew leads and conversations within reach.':'Explore the categories to find your next lead.')
  for(const r of ready.slice(0,3)){
   const box=card(r.name,hints67?r.note:groups[r.group],r.n+' / '+r.max)
   button31(box,r.button,()=>go31(r.run))
  }
  for(let j=1;j<groups.length;j++){
   const [a,b]=total(j)
   if(missing67&&a===b)continue
   const box=card(groups[j],['','Crew aboard','Three steps and a follow-up per cabin','Watched scenes count even if switched off','Six assignments per discipline','Weapons awakened','Local jobs, field cases and returning contacts','Caches, records and traces'][j],a+' / '+b)
   meter(box,a,b)
   button31(box,'Review '+groups[j].toLowerCase(),()=>choose(j))
  }
  return
 }
 const [n,max]=total(filter67)
 title(groups[filter67]+'   /   '+n+' of '+max)
 meter(body,n,max)
 const list=rows.filter(r=>r.group===filter67&&(!missing67||r.n<r.max))
 if(!list.length)card('All clear','Everything tracked here is complete.')
 for(const r of list.sort((a,b)=>Number(a.n===a.max)-Number(b.n===b.max))){
  const done=r.n===r.max
  const box=card(r.name,(hints67||done||filter67>=2&&filter67<=5?r.note:'')+(hints67&&r.tip?' '+r.tip:''),done?'◆ DONE':r.n+' / '+r.max)
  if(done)box.classList.add('cleared67')
  if(r.max>1)meter(box,r.n,r.max)
  if(r.run)button31(box,r.button,()=>go31(r.run))
 }
 if(filter67===6)for(const r of rows.filter(r=>!r.group))launch(r.button,r.run)
 if(filter67===4&&flags.briggs&&!ship)launch('Service record • '+starsA25(flags.savedG)+'/6',()=>{enter26();bench26(flags,hub26)})
 if(filter67===4&&flags.nyr&&!ship)launch('Gene lab',()=>{mode='crew';tab='Crew';sel=members().findIndex(p=>p.i===7);geneT()})
}
