// R24B. These are overlays on ordinary gear, so a shop upgrade never destroys a relic.
const relicArt=new Image()
stage30(relicArt,'{{assets/relics.webp}}')
const relics=[
 {set:'Afterimage',helm:'Blindspot',body:'Night Courier',tag:'A cab camera caught Vex in two districts in the same second.',
  pair:'Start with a Time Shield against one direct hit.',
  arms:[['Red Shift','Strike gains 10 turn.','Ghost Cut hits twice. The echo deals 23 damage.'],
        ['Dead Letter','Breach drains 15 extra turn.','Null Route strips guard and suppresses the target’s next heavy skill.']]},
 {set:'City Permit',helm:'Roof Light',body:'Crash Cage',tag:'Bit forged the licence. The city stamped it anyway.',
  pair:'Patch gives each survivor 10 shield.',
  arms:[['Meter Maid','Strike heals the lowest HP survivor by 14.','Hot Swap gives the lowest HP survivor a Time Shield.'],
        ['Tow Away','Strike strips guard before damage.','Road Rage gains 14 power against every target and marks survivors.']]},
 {set:'First Liturgy',helm:'Votive Halo',body:'Chapel Plate',tag:'The first prayer was a repair order. It is still open.',
  pair:'Storm adds one shared Veil charge.',
  arms:[['Bell of Ash','Strike gives the lowest HP survivor 12 shield.','Sanctum heals all survivors by 24 and cleanses poison.'],
        ['Schism','Storm ignores guard.','Arc Flash adds a 32-damage echo to a marked target.']]},
 {set:'Lucid Sea',helm:'Dreamglass',body:'Rain Mantle',tag:'The lining is stitched with names Senna refused to forget.',
  pair:'Veil heals every survivor by 15.',
  arms:[['Stillwater','Mind Spike cleanses the lowest HP survivor and heals 10.','Recall gives every survivor 16 turn and 12 shield.'],
        ['Pale Moon','Mind Spike deals +10 to marks.','Night Terror drains 22 turn from every other foe and suppresses the target’s next heavy skill.']]},
 {set:'Old Hunger',helm:'Brood Mask',body:'Last Moult',tag:'Inside the shell, six heartbeats. None of them hungry.',
  pair:'Rend shares 12 HP of healing with other survivors.',
  arms:[['Milk Teeth','Strike deals +12 below half enemy HP.','Pounce tears off guard and gains 24 power against wounded targets.'],
        ['Root Thread','Rend cleanses all allies.','Life Tap revives the first fallen ally at 32 HP.']]},
 {set:'Iron Parish',helm:'Gatehouse',body:'Citadel Hull',tag:'Someone painted a chessboard on the inside of the hatch.',
  pair:'Begin with 22 shield on Atlas.',
  arms:[['Rook','Strike gives Atlas 12 shield.','Bulwark sets Atlas to intercept the next direct hit at 20% damage.'],
        ['Long Division','Salvo ignores guard.','Railgun gains 15 power per other living foe, or 24 against a lone foe.']]}
]
const slotB24=i=>'relic24_'+i
const validB24=m=>Number.isInteger(m)&&m>=0&&m<=14&&(m&3)!==3
const gearB24=i=>flags[slotB24(i)]||0
const armB24=p=>(p.relic24&3)-1
const pairB24=p=>(p.relic24&12)===12
const bondB24=p=>pairB24(p)&&armB24(p)>=0&&path24(p)===2*p.i+armB24(p)
const weakB24=()=>living24().sort((a,b)=>a.hp-b.hp)[0]
function collectionB24(){
 return members().reduce((total,u)=>total+[0,1,2,3].filter(j=>unlockB24(u.i,j).ready).length,0)
}
const itemB24=(i,j)=>j<2?relics[i].arms[j][0]:j===2?relics[i].helm:relics[i].body
const fittedB24=(m,j)=>j<2?(m&3)===j+1:!!(m&(1<<j))
const stashB24=(i,j)=>'vault'+[1,3,2,4][j]+'_'+i
function lostB24(id){
 const i=Number(id.split('_')[1]),j=[0,1,2,3].find(n=>stashB24(i,n)===id)
 return j==null?'':' ◆ '+names24[i]+' / '+itemB24(i,j)+' • Legends'
}
function unlockB24(i,j){
 const type=['MECH','MECH','PSI','PSI','BIO','MECH','MECH','BIO'][i]
 const kills=roster.reduce((n,u)=>n+(traitD({kind:u,typeB:earlyType24(u.id)})===type?Number(flags['kill'+u.id])||0:0),0)
 const lv=[3,7,5,12][j],tier=[1,3,2,3][j],rank=equip[i][j<2?0:1],need=[3,6,4,10][j]
 const z=[1,3,2,4][j],cache=points[z].find(v=>v[3]===stashB24(i,j))
 const ready=j<2&&awakeH(2*i+j)||flags[stashB24(i,j)]||done22(i)||level()>=lv||rank>=tier||kills>=need
 return {ready,hint:'Lv '+lv+' or '+(j<2?'weapon':'armour')+' T'+tier+' or '+type+' kills '+Math.min(kills,need)+'/'+need+(cache?' • Stash in '+names[z]+' ('+cache[0]+', '+cache[1]+')':'')}
}
function startB24(p){
 p.relic24=real22()?gearB24(p.i):0
 if(p.relic24&4)advance24(p,9)
 if(p.relic24&8)ward24(p,14)
 if(pairB24(p)){
  if(p.i===0)p.wardC=true
  if(p.i===5)ward24(p,22)
 }
}
function baseB24(p,q,n,d){
 if(!p.relic24||!foes.includes(q))return d
 const w=armB24(p)
 if(n==='STRIKE'){
  if(p.i===7&&w===0)d+=10
  if(w===0&&p.i===6)d+=12
  if(w===1&&p.i===1)q.guard=false
  if(w===0&&p.i===4&&q.hp<q.max/2)d+=12
 }
 if(n==='STORM'&&p.i===2&&w===1)q.guard=false
 if(n==='MIND SPIKE'&&p.i===3&&w===1&&q.mark)d+=10
 return d
}
function procB24(p,n,q){
 if(!p.relic24)return
 const w=armB24(p)
 if(w===0&&(n==='STRIKE'||n==='MIND SPIKE')){
  const u=weakB24()
  if(p.i===0)advance24(p,10)
  if(p.i===1)heal24(u,14)
  if(p.i===2)ward24(u,12)
  if(p.i===3){u.poison=0;heal24(u,10)}
  if(p.i===5)ward24(p,12)
 }
 if(w===1&&p.i===0&&n==='BREACH')advance24(q,-15)
 if(w===1&&p.i===4&&n==='REND')for(const u of living24())u.poison=0
 if(p.i===7&&w===1&&n==="STRIKE")heal24(weakB24(),12)
 if(!pairB24(p))return
 if(p.i===7)ward24(p,10)
 if(n==='STORM')pulse=Math.min(4,pulse+1)
 for(const u of living24()){
  if(n==='PATCH')ward24(u,10)
  if(n==='REND'&&u!==p)heal24(u,12)
  if(n==='VEIL')heal24(u,15)
 }
}
// Snapshot before the technique consumes marks or applies its first hit.
function primeB24(p,e){
 if(!bondB24(p))return {bonus:0}
 const id=path24(p)
 if(id===1||id===8)e.guard=false
 const bonus=id===3?14:id===8&&e.hp<e.max?24:id===11?(alive().length-1)*15||24:0
 return {bonus,id,marked:e.mark}
}
function resonateB24(link,p,e,hit){
 switch(link.id){
 case 14:alive().forEach(u=>u.mark=true);break
 case 15:living24().forEach(u=>advance24(u,16));break
 case 12:if(e.hp)hit(e,27,true,true);break
 case 13:living24().forEach(u=>advance24(u,15));break
 case 0:if(e.hp)hit(e,23,false,true);break
 case 1:e.muteD=true;break
 case 2:weakB24().wardC=true;break
 case 3:for(const u of alive())u.mark=true;break
 case 4:for(const u of living24()){heal24(u,24);u.poison=0}break
 case 5:if(e.hp&&link.marked)hit(e,32,false,true);break
 case 6:for(const u of living24()){advance24(u,16);ward24(u,12)}break
 case 7:e.muteD=true;for(const u of alive())if(u!==e)advance24(u,-22);break
 case 9:{const u=team.find(u=>!u.hp);if(u)u.hp=32;break}
 case 10:interceptC=p;break
 }
}
const forge24=$('#forge24'),coloursB24=['#ff81ad','#ffd65d','#d2a8ff','#75ebff','#9df580','#ff995c']
let forgeHero=0,forgeDemo=false,forgeDraft=[],forgeSide=[],forgeFromTree=false,trialGear=[]
function iconB24(i,j){
 if(i===7)return '<div class="iconB24" style="font-size:32px;color:cyan">'+["♆","✧","♛","⚓"][j]+"</div>"
 if(i===6)return '<div class="iconB24" style="background-image:url(&quot;'+gearArt26.src+'&quot;);background-size:200% 200%;background-position:'+j%2*100+'% '+(j>>1)*100+'%"></div>'
 return '<div class="iconB24" style="background-image:url(&quot;'+relicArt.src+'&quot;);background-position:'+i*20+'% '+[0,33,65,98][j]+'%"></div>'
}
function armory24(i=0){
 if(tour21||!['title','crew','walk','shop'].includes(mode)||forge24.open)return
 keys={};forgeFromTree=tree24.open;forgeDemo=mode==='title';forgeHero=i
 if(forgeDemo&&!forgeFromTree){open24(i);tree24.close()}
 forgeSide=names24.map((_,h)=>forgeFromTree||forgeDemo?side24[h]:mask24(h)>>6)
 forgeDraft=names24.map((_,h)=>forgeDemo?trialGear[h]||0:gearB24(h))
 drawForge24();forge24.showModal();forge24.scrollTop=0
}
function drawForge24(){
 const i=forgeHero,r=relics[i],m=forgeDraft[i],s=forgeSide[i],paired=(m&12)===12
 const skill=forgeDemo||forgeFromTree?draft24[i]:mask24(i)
 const owned=j=>forgeDemo||unlockB24(i,j).ready
 const items=[0,1,2,3]
 const btn=(k,txt,on=false,disabled=false)=>'<button data-forge="'+k+'" aria-pressed="'+!!on+'" '+(disabled?'disabled':'')+'>'+txt+'</button>'
 const linked=paired&&(m&3)===s+1&&(skill||forgeDemo)
 const heroButtons=names24.map((n,h)=>btn('h'+h,n,i===h,!forgeDemo&&!present22(h))).join('')
 const gear=items.map(j=>{
  const ready=owned(j),w=j<2,held=fittedB24(m,j)
  const effect=w?r.arms[j][1]:j===2?'Start each battle with +9 turn.':'Start each battle with 14 shield.'
  return btn('i'+j,iconB24(i,j)+'<div><small>'+['WEAPON I','WEAPON II','HEAD','BODY'][j]+'  /  '+(held?'◆ FITTED':ready?'EQUIP':'LOCKED')+'</small><strong>'+itemB24(i,j)+'</strong>'+effect+(w&&!forgeDemo&&awakeH(2*i+j)?'<em>★ '+dossiers24[2*i+j][9]+'</em>':'')+(!ready?'<em>'+unlockB24(i,j).hint+'</em>':'')+'</div>',held,!ready)
 }).join('')
 const how=forgeDemo?'Test a full set or mix parts. Campaign saves stay untouched.':done22(i)?'Personal quest complete. All four pieces are yours.':'Finish “'+arcs22[i][1]+'” in Quarters to unlock all four, or meet any listed condition per piece.'
 forge24.style.setProperty('--metal',coloursB24[i])
 forge24.innerHTML='<div class="bar24"><strong>◆ LEGENDARY EQUIPMENT</strong>'+btn('close','Close ×')+'</div>'+
 '<div class="heroesB24">'+heroButtons+'</div><div class="headB24"><canvas width="108" height="94"></canvas><div><small>'+names24[i]+' / '+(forgeDemo?'SIMULATOR':'LV '+level()+'  •  '+items.filter(owned).length+'/4 FOUND')+'</small><strong>'+setName26(i,m)+'</strong>'+r.tag+'</div></div>'+
 '<div class="itemsB24">'+gear+'</div><div class="effectsB24"><div class="'+(paired?'litB24':'')+'"><small>ARMOUR  /  '+Number(!!(m&4)+!!(m&8))+'/2</small>'+(i===6&&(m&3)===2?'Rebuild adds 12 shield to each ally.':r.pair)+'</div>'+
 [0,1].map(j=>btn('p'+j,'<small>'+(s===j&&(skill||forgeDemo)?linked?'◆ LINKED':'SELECTED':'')+' '+paths24[2*i+j][0]+'</small>'+r.arms[j][0]+' + full set • '+r.arms[j][2],s===j&&(skill||forgeDemo),!forgeDemo)).join('')+'</div>'+
 '<div class="infoB24">'+how+'</div><div class="bar24">'+btn('clear','Strip')+btn('fit','Fit matching',false,!owned(s)&&!owned(2)&&!owned(3))+btn('apply',forgeDemo?'Test build ▶':'Apply all ✓')+'</div>'+
 '<div class="infoB24">'+(forgeDemo?'Select a path above to change the test specialisation.':'K changes paths. Gear stacks with shop upgrades. Apply saves gear only. Close discards gear edits.')+'</div>'
 const old=c
 try{c=forge24.querySelector('canvas').getContext('2d');c.imageSmoothingEnabled=false;bustC(i,54,0,108)}finally{c=old}
}
forge24.onclick=e=>{
 const b=e.target.closest('button')
 if(!b||b.disabled)return
 const k=b.dataset.forge,i=forgeHero,j=Number(k[1]),m=forgeDraft[i]
 if(k==='close')return forge24.close()
 if(k==='clear')forgeDraft[i]=0
 if(k==='fit'){
  let v=m
  for(const a of [forgeSide[i],2,3])if(forgeDemo||unlockB24(i,a).ready)v=a<2?(v&12)|(a+1):v|(1<<a)
  forgeDraft[i]=v
 }
 if(k[0]==='h')forgeHero=j
 if(k[0]==='p'&&forgeDemo)forgeSide[i]=j
 if(k[0]==='i')forgeDraft[i]=j<2?(m&12)|(fittedB24(m,j)?0:j+1):m^(1<<j)
 if(k==='apply'){
  forge24.close()
  if(forgeDemo){
   trialGear=forgeDraft.slice();hero24=i
   if(!draft24[i]||side24[i]!==forgeSide[i])draft24[i]=47|(forgeSide[i]<<6)
   side24[i]=forgeSide[i];trial24();return
  }
  for(const u of members())flags[slotB24(u.i)]=forgeDraft[u.i]
  checkpoint14(true);effect(3)
  if(forgeFromTree)paint24()
  else if(mode==='shop')beep(800,.1,1000)
  else if(mode==='crew')openMenu('Gear',members().findIndex(u=>u.i===i))
  return
 }
 beep(340,.12,720);drawForge24();forge24.querySelector('[data-forge="'+k+'"]')?.focus({preventScroll:true})
}
function glintB24(a){
 if(!a?.relicName)return
 const r=(t-a.time)/a.len,col=coloursB24[a.p.i]
 if(a.relicName.startsWith('★')&&!reduce){
  const u=a.p,theta=r*Math.PI*2
  c.save();c.globalAlpha=Math.max(0,Math.sin(r*Math.PI));ring(u.x,u.y-35,30+26*r,gold,2)
  for(let j=0;j<8;j++){let f=theta+j*Math.PI/4;beam(u.x+Math.cos(f)*28,u.y-35+Math.sin(f)*28,u.x+Math.cos(f)*48,u.y-35+Math.sin(f)*48,2,col)}
  c.restore()
 }
 c.save();c.globalAlpha=Math.min(1,Math.max(0,Math.sin(r*Math.PI)*2))
 rect(160,69,160,15,dark);txt('◆ '+a.relicName.toUpperCase()+' ◆',240,80,10,col)
 if(!reduce)for(let j=0;j<6;j++){
  const f=r*3+j*Math.PI/3,x=a.p.x+Math.cos(f)*34,y=a.p.y-30+Math.sin(f)*28
  beam(x-4,y,x+4,y,1,col);beam(x,y-5,x,y+5,2,'white')
 }
 c.restore()
}
