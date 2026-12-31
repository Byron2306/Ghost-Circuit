// Each row is a technique, two pairs of passives, then a capstone.
// Bits 1 → (2 → 8 | 4 → 16) → 32. Bit 64 selects the second discipline.
const paths24=[
 ['Cyber-assassin','#ff799e','Ghost Cut|58 power. +22 against marked prey.','Ambush|Start with a full turn.','Blood trail|Strike deals +12 below half enemy HP.','Ghost wire|Ghost Cut ignores guard.','Clean exit|Strike kills refill energy.','Zero trace|Ghost Cut kills refund energy and 65 turn.'],
 ['Neural saboteur','#64eeff','Null Route|36 power. Mark and delay by 38 turn.','Backdoor|Breach deals +12 damage.','Trace|Strike marks the target.','Packet loss|Breach drains 16 extra turn.','Feedback|Strike gains +10 against marks.','Blackout|Null Route also marks and delays other foes by 25.'],
 ['Combat support','#59ffcf','Hot Swap|Heal living crew by 30 and add 12 shield.','Debug|Patch cleanses poison.','Safety net|All allies start with 10 shield.','Overclock|Patch advances allies by 12 turn.','Smart foam|Hot Swap adds 14 more shield.','Free ride|Hot Swap restores 1 energy to other allies.'],
 ['Rogue artillery AI','#ffbd60','Road Rage|38 power against all foes.','Speed trap|Strike drains 12 turn.','Illegal mod|Strike hits for +8 damage.','Gridlock|Road Rage drains 18 turn from all.','Surge fare|Road Rage deals +17 to marks.','Dead end|Road Rage deals +35 to a lone foe.'],
 ['Machine prophet','#ffdd87','Sanctum|Give all living allies 22 shield and one shared Veil charge.','Anoint|Strike heals the most injured survivor by 14.','Pilgrim|Begin with one Veil charge.','Absolution|Strike cleanses the same ally.','Sacrament|Sanctum advances other allies by 16 turn.','Resurrection|Sanctum raises one ally at 40 HP before shielding.'],
 ['Technomantic destroyer','#ad9bff','Arc Flash|53 power. Consume mark for +36 damage.','Static|Strike marks targets.','Live wire|Storm deals +12 damage.','Fork|Arc Flash arcs to others for 25 power.','Conduit|Storm grants 12 turn.','Godkiller|Arc Flash ignores guard and leaves a mark.'],
 ['Psychic healer','#78efff','Recall|Restore 46 HP to living allies and cleanse poison.','Empathy|Mind Spike heals the weakest survivor by 16.','Sanity|Start everyone with 9 shield.','Shared dream|Mind Spike heals Senna by 10 too.','Refuge|Recall adds one Veil charge.','Homecoming|Recall also raises fallen allies at 34 HP.'],
 ['Nightmare weaver','#ed94ff','Night Terror|48 power. Drain 35 turn from the target.','Phobia|Mind Spike marks targets.','Insomnia|Mind Spike drains 10 turn.','Recurring|Night Terror deals +30 to marks.','Vertigo|Night Terror drains 25 more turn.','Sleepwalker|Night Terror marks every foe and gains 25 turn.'],
 ['Hive predator','#93ff83','Pounce|62 power. +18 below half enemy HP.','Frenzy|Strike gains 12 turn.','Razor limb|Rend gains +10 damage.','Pack hunt|Pounce deals +18 to marks.','Hunger|Rend restores another 16 HP to Kesh.','Apex|Pounce kills grant an immediate turn and 1 energy.'],
 ['Biological symbiote','#47f6af','Life Tap|43 power. Heal living allies by 20.','Graft|Strike heals Kesh by 14.','Spore|Rend adds 12 shield to Kesh.','Transfusion|Strike heals other survivors by 8.','Antibody|Life Tap cleanses poison.','Colony|Life Tap grants all survivors 18 shield.'],
 ['Walking fortress','#7abfff','Bulwark|Give every survivor 30 shield.','Plating|Atlas takes 6 less direct damage.','Escort|Allies begin with 15 shield.','Kinetic sink|Direct hits on Atlas give him 14 turn.','Repair bay|Bulwark also heals 18 HP.','Citadel|Bulwark adds two shared Veil charges.'],
 ['Siege platform','#ff906d','Railgun|68 power. Pierce guard.','Calibrate|Strike marks enemies.','Barrage|Salvo gains +8 damage per target.','Lock on|Railgun gains +24 against marks.','Recoil|Salvo drains 10 turn from every target.','Bunker buster|Railgun hits other foes for 32 power and strips guard.']
]
const milestones24=[0,200,400,700,1100],points24=x=>milestones24.filter(v=>v<=x).length
const spent24=m=>(m&63).toString(2).split('1').length-1
function valid24(m,x){
 return Number.isInteger(m)&&m>=0&&m<128&&(!m||!!(m&1))&&(!(m&8)||!!(m&2))&&(!(m&16)||!!(m&4))&&(!(m&32)||!!(m&24))&&spent24(m)<=points24(x)
}
const key24=i=>'spec24_'+i,mask24=i=>flags[key24(i)]||0
const path24=p=>p.spec24?2*p.i+Number(!!(p.spec24&64)):-1
const has24=(p,id,b)=>path24(p)===id&&!!(p.spec24&b)
const living24=()=>team.filter(u=>u.hp>0)
const heal24=(u,h)=>{if(u.hp)u.hp=Math.min(maxLife(u.i),u.hp+h)}
const ward24=(u,h)=>u.shieldD=Math.min(90,(u.shieldD||0)+h)
const advance24=(u,h)=>u.g=Math.min(100,Math.max(0,u.g+h))
function begin24(){
 for(let p of team){
  if(p.i===6)p.load26=100
  p.spec24=real22()?mask24(p.i):0;startB24(p)
  if(has24(p,0,2))p.g=100
  if(has24(p,4,4))pulse=Math.min(4,pulse+1)
  const h=has24(p,2,4)?10:has24(p,6,4)?9:has24(p,10,4)?15:has24(p,13,4)?18:0
  if(h)team.forEach(u=>ward24(u,h))
 }
}
function modify24(p,q,d,n){
 if(d<=0)return d
 if(foes.includes(p)){
  if(has24(q,13,2))d=Math.max(1,d-6)
  if(has24(q,10,8))advance24(q,14)
  return has24(q,10,2)?Math.max(1,d-6):d
 }
 if(n==='STRIKE')return d+(has24(p,0,4)&&q.hp<q.max/2?12:has24(p,1,16)&&q.mark?10:has24(p,3,4)?8:0)
 return d+(n==='BREACH'&&has24(p,1,2)||n==='STORM'&&has24(p,5,4)?12:n==='REND'&&has24(p,8,4)?10:0)
}
function after24(p,q,n){
 if(!p.spec24)return
 if(n==='STRIKE'&&has24(p,12,2))p.load26=Math.min(100,p.load26+25)
 if(n==='STRIKE'&&has24(p,12,16))q.mark=true
 if(n==='STRIKE'||n==='MIND SPIKE'){
  if(has24(p,0,16)&&!q.hp)p.mp=3
  if(has24(p,1,4)||has24(p,5,2)||has24(p,7,2)||has24(p,11,2))q.mark=true
  if(has24(p,3,2))advance24(q,-12)
  if(has24(p,7,4))advance24(q,-10)
  if(has24(p,4,2)||has24(p,6,2)){
   const u=living24().sort((a,b)=>a.hp/maxLife(a.i)-b.hp/maxLife(b.i))[0]
   heal24(u,p.i===2?14:16)
   if(has24(p,4,8))u.poison=0
   if(has24(p,6,8))heal24(p,10)
  }
  if(has24(p,8,2))advance24(p,12)
  if(has24(p,9,2))heal24(p,14)
  if(has24(p,9,8))for(const u of living24())if(u!==p)heal24(u,8)
 }
 if(n==='PATCH')for(const u of living24()){
  if(has24(p,2,2))u.poison=0
  if(has24(p,2,8))advance24(u,12)
 }
 if(n==='BREACH'&&has24(p,1,8))advance24(q,-16)
 if(n==='STORM'&&has24(p,5,16))advance24(p,12)
 if(n==='REND'){
  if(has24(p,8,16))heal24(p,16)
  if(has24(p,9,4))ward24(p,12)
 }
}
function options24(p){
 const row=paths24[path24(p)]
 return row?[[(armB24(p)===path24(p)%2&&awakeH(path24(p))?'★ ':bondB24(p)?'◆ ':'')+row[2].split('|')[0]+' −2',p.mp>=2?()=>cast24(p):null]]:[]
}
function cast24(p){
 const id=path24(p),row=paths24[id],on=b=>!!(p.spec24&b)
 if(!row||active!==p||p.mp<2||anim)return
 const name=row[2].split('|')[0],e=enemy,hits=[],support=[2,4,6,10,13,15].includes(id)
 active=null;p.mp-=2;p.g=0
 const link=primeB24(p,e),targetCount=alive().length
 if(id===5&&armB24(p)===1&&awakeH(id))e.guard=false
 function hit(u,d,pierce=false,echo=false){
  if(u===e||id===3)d+=link.bonus
  d=shield9(u,Math.ceil((d+(echo?0:power(p.i)))*(u.guard&&!pierce?.5:1)))
  u.guard=false;u.hp=Math.max(0,u.hp-d);hits.push([u,d])
 }
 const veil=n=>pulse=Math.min(4,pulse+n)
 switch(id){
 case 14:for(const u of alive()){hit(u,34+(on(8)?10:0));seedT(u,on(32)?3:2);if(on(16))advance24(u,-18)}break
 case 15:for(const u of living24()){heal24(u,on(8)?40:26);if(on(16))ward24(u,16);u.poison=0}if(on(32))veil(1);break
 case 12:hit(e,54+Math.floor(p.load26/2),true);p.load26=wear26(p.load26);if(on(8))advance24(e,-30);if(on(32))for(let u of alive())if(u!==e)hit(u,40,true);break
 case 13:p.load26=100;for(let u of living24())ward24(u,26);if(on(8))veil(1);if(on(32))interceptC=p;break
 case 0:hit(e,58+(e.mark?22:0),on(8));if(!e.hp&&on(32)){p.mp=3;p.g=65}break
 case 1:hit(e,36);for(const u of alive())if(u===e||on(32)){u.mark=true;advance24(u,u===e?-38:-25)}break
 case 2:for(const u of living24()){heal24(u,30);ward24(u,on(16)?26:12);if(on(32)&&u!==p)u.mp=Math.min(3,u.mp+1)}break
 case 3:{const pack=alive();for(const u of pack){hit(u,38+(on(16)&&u.mark?17:0)+(on(32)&&pack.length===1?35:0));if(on(8))advance24(u,-18)}break}
 case 4:{const down=team.find(u=>!u.hp);if(on(32)&&down)down.hp=40
  for(const u of living24()){ward24(u,22);if(on(16)&&u!==p)advance24(u,16)}veil(1);break}
 case 5:hit(e,53+(e.mark?36:0),on(32));e.mark=on(32);if(on(8))for(const u of alive())if(u!==e)hit(u,25);break
 case 6:for(const u of team){if(u.hp)heal24(u,46);else if(on(32))u.hp=34;if(u.hp)u.poison=0}if(on(16))veil(1);break
 case 7:hit(e,48+(on(8)&&e.mark?30:0));advance24(e,on(16)?-60:-35);if(on(32)){p.g=25;for(const u of alive())u.mark=true}break
 case 8:hit(e,62+(e.hp<e.max/2?18:0)+(on(8)&&e.mark?18:0));if(on(32)&&!e.hp){p.mp++;p.g=100}break
 case 9:hit(e,43);for(const u of living24()){heal24(u,20);if(on(16))u.poison=0;if(on(32))ward24(u,18)}break
 case 10:for(const u of living24()){ward24(u,30);if(on(16))heal24(u,18)}if(on(32))veil(2);break
 case 11:hit(e,68+(on(8)&&e.mark?24:0),true);if(on(32))for(const u of alive())if(u!==e)hit(u,32,true);break
 }
 resonateB24(link,p,e,hit)
 const awakened=awakenH(id,p,e,hit,targetCount)
 const relicName=awakened?'★ '+weaponH(id):link.id==null?null:itemB24(p.i,id%2)
 anim={relicName,p,q:support?p:e,d:hits[0]?.[1]||0,hits,name,time:t,len:reduce?.72:1.28,specFX:id,logged20:true}
 record20(anim)
 beep(180+id*23,.28,support?980:65)
 ui(p.n+'  /  '+name+(relicName?' ◆ '+relicName:''),(awakened?dossiers24[id][9]:relicName?relics[p.i].arms[id%2][2]:row[2].split('|')[1])+(anim.broken?.length?'  ◆ BREAK':''))
}
function fx24(a){
 const id=a.specFX,k=paths24[id][1],r=Math.min(1,(t-a.time)/a.len),targets=a.hits.length?a.hits.map(h=>h[0]):living24()
 c.save();c.globalAlpha=Math.sin(r*Math.PI)
 for(const u of targets){
  const x=u.x,y=u.y-28
  if(!reduce){
   if(a.hits.length&&r<.65)beam(a.p.x,a.p.y-26,x,y,2+id%4,k)
   for(let j=0;j<12;j++){
    const f=j*Math.PI/6+r*(id%2?4:-4),l=8+36*r
    if(id===0||id===8){if(j<3)beam(x-30,y+j*9,x+32,y-38+j*9,3,k)}
    else if(id===11||id===3)beam(x+Math.cos(f)*l,y+Math.sin(f)*l,x+Math.cos(f)*l*1.36,y+Math.sin(f)*l*1.36,3,k)
    else rect(x+Math.cos(f)*l,y+Math.sin(f)*l,3,5,k)
   }
  }
  ring(x,y,reduce?25:9+34*r,k,3,a.hits.length?1:.65)
  ring(x,y,reduce?21:30-16*r,'#fff',1)
 }
 rect(164,51,152,16,dark);txt(a.name.toUpperCase(),240,63,11,k);c.restore()
}

let lab24=false,preview24=false,hero24=0,draft24=[],side24=[],available24=[]
const tree24=$('#tree24'),names24=makeParty14().map(p=>p.n)
function open24(i=0,again=false){
 if(tour21||!['title','walk','crew'].includes(mode)||document.querySelector('dialog[open]'))return
 keys={};preview24=mode==='title'
 available24=preview24?[0,1,2,3,4,5,6,7]:members().map(u=>u.i)
 hero24=available24.includes(i)?i:0
 if(!again){
  trialGear=[];draft24=names24.map((_,j)=>preview24?0:mask24(j))
  side24=draft24.map(m=>m>>6)
  if(preview24)draft24[i]=47
 }
 paint24();tree24.showModal();tree24.scrollTop=0
}
function paint24(){
 const i=hero24,s=side24[i],row=paths24[2*i+s],m=draft24[i],x=preview24?1100:xp,free=points24(x)-spent24(m)
 const next=milestones24.find(n=>n>x)
 const button=(key,text,pressed=false,disabled=false)=>'<button data-key="'+key+'" aria-pressed="'+!!pressed+'" '+(disabled?'disabled':'')+'>'+text+'</button>'
 tree24.style.setProperty('--tint',row[1])
 tree24.innerHTML='<div class="bar24"><strong>◆ SPECIALISATIONS</strong><span>'+(preview24?'SIMULATOR':'LV '+level())+'</span>'+button('close','Close ×')+'</div>'+
 '<div class="crew24">'+names24.map((n,j)=>button('h'+j,'<canvas width="96" height="82"></canvas>'+n+(draft24[j]?' ◆':''),i===j,!available24.includes(j))).join('')+'</div>'+
 '<div class="panel24"><div class="paths24">'+[0,1].map(j=>button('s'+j,paths24[i*2+j][0]+(!preview24&&mask24(i)&&j===(mask24(i)>>6)?' • equipped':''),s===j)).join('')+'</div>'+
 '<div class="bar24"><strong>'+free+' / '+points24(x)+' SP FREE</strong><span>'+(next?'Next point at Lv '+(next/100+1)+' • '+(next-x)+' XP':'Max rank')+'</span></div>'+
 '<div class="nodes24">'+row.slice(2).map((line,j)=>{
  const [label,detail]=line.split('|'),bit=1<<j,taken=m&bit,ok=valid24(((m^bit)&63)?(m^bit)|(s<<6):0,x)
  const reason=taken?'✓':ok?'+':!j?'':!(m&1)?'Root':j===5&&!(m&24)?'Tier II':j===3&&!(m&2)||j===4&&!(m&4)?'Tier I':'0 SP'
  return button('n'+j,'<small>'+reason+'</small><strong>'+['◆','I','I','II','II','★'][j]+' '+label+(j?'':' · 2 EN')+'</strong><span>'+detail+'</span>',taken,!ok)
 }).join('')+'</div></div>'+
 '<div class="bar24">'+button('reset','Refund')+button('auto','Auto-fill',false,!free)+button('forge','Legends'+((preview24?trialGear[i]:gearB24(i))?' ◆':' · G'))+button('go',preview24?'Test build ▶':'Apply all ✓',false,preview24&&!m)+'</div>'+
 '<div id="hint24">'+(preview24?'Legends opens the armoury. Test the selected hero with a stock squad. Saves stay untouched.':'Switching paths refunds that hero. Apply saves all drafts to checkpoint. Close discards edits.')+' Finish either branch for ★.</div>'
 const old=c
 try{tree24.querySelectorAll('canvas').forEach((el,j)=>{c=el.getContext('2d');c.imageSmoothingEnabled=false;bustC(j,48,0,96)})}finally{c=old}
}
tree24.onclick=e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return
 const k=b.dataset.key,i=hero24,j=Number(k[1])
 beep(720,.06,1020)
 if(k==='close')return tree24.close()
 if(k==='forge')return armory24(hero24)
 if(k==='go'){
  if(preview24)return trial24()
  for(const h of available24)flags[key24(h)]=draft24[h]
  tree24.close();checkpoint14(true)
  if(mode==='crew')openMenu('Crew',available24.indexOf(i))
  return
 }
 if(k==='reset')draft24[i]=0
 if(k==='auto')for(const bit of (draft24[i]&16?[1,4,16,32,2,8]:[1,2,8,32,4,16])){
  const v=draft24[i]|bit|(side24[i]<<6)
  if(valid24(v,preview24?1100:xp))draft24[i]=v
 }
 if(k[0]==='h'){
  hero24=j
  if(preview24&&!draft24[j])draft24[j]=47|(side24[j]<<6)
 }
 if(k[0]==='s'&&side24[i]!==j){side24[i]=j;draft24[i]=preview24?47|(j<<6):0}
 if(k[0]==='n'){
  let v=(draft24[i]^(1<<j))|(side24[i]<<6)
  if(!(v&63))v=0
  if(valid24(v,preview24?1100:xp))draft24[i]=v
 }
 paint24();tree24.querySelector('[data-key="'+k+'"]')?.focus({preventScroll:true})
}
function trial24(){
 if(!preview24||!draft24[hero24])return
 tree24.close();reset();lab24=true;party=makeParty14();xp=1100;kit=3;route='';boost=0
 flags={orra:true,senn:true,kesh:true,atlas:true,briggs:hero24===6,nyr:hero24===7,order:[hero24],[slotB24(hero24)]:trialGear[hero24]||0,[key24(hero24)]:draft24[hero24]}
 pending=[15,5,2].map(i=>({...roster[i],hp:480}));wild=pending[0];battle(5);team[0].g=100;score()
}
function exit24(){
 lab24=false;reset();title();open24(hero24,true)
}
