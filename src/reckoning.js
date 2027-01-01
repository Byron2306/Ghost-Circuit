// Practice entries are independent of campaign progression. Do not write a bank.
const finaleE=[
 ['PORT AUTHORITY IX','',null,5,'Break before Salvo. Recovery lasts one enemy turn.','#ff9253','CUSTOMS OFFLINE'],
 ['THE REDACTOR','erase10',[14,16,3],12,'Mark the Redactor before Erase. Save the mark for defence.','#6afaff','RECORD RESTORED'],
 ['THE QUORUM','gmcourt',[38,39,37],21,'Destroy both wings to slow the Quorum.','#d399ff','COURT ADJOURNED'],
 ['FIRST MOUTH','rootheart',[52,55,54],27,'Breach or Rend the Mouth before Recall. Cut both sentries.','#67ffae','ROOT SEVERED'],
 ['THE VICAR','cat3',[66,71,67],34,'Use Orra’s Invoke to silence the Vicar’s next skill.','#ffcf62','THE LAST BELL'],
 ['THE PROMISE','mind4',[77,83,74],39,'Anchor the Promise before Start Again. The ushers return at half HP.','#ff719e','ELEVEN MINUTES']
]
const ringE=$('#bossLab'),sideE=['audit','cat0','cat1','cat2','mind1','mind2','mind3']
let runE=-1,coreE=null,indexE=-1,downE=false,briefE=false
function beginE(){
 indexE=!wild&&enemy.i===3?0:mission?finaleE.findIndex(b=>b[1]===mission):-1
 briefE=sideE.includes(mission)
 if(briefE)indexE=mission==='audit'?1:mission.startsWith('cat')?4:5
 coreE=indexE<0?null:indexE===0?enemy:foes[1]
 downE=false
}
function tuneE(ch,ordinary){
 // Slow early packs for a duo. Shorten long trips without changing encounter rolls.
 let factor=[.95,.98,.96,.92,.92,.9][ch]
 for(const u of foes){
  u.rewardE=u.max
  if(ordinary){
   u.max=u.hp=Math.max(1,Math.round(u.hp*factor))
   if(team.length===2&&ch===0)u.force14*=.85
   continue
  }
  let id=mission?finaleE.findIndex(b=>b[1]===mission):!wild&&u.i===3?0:-1
  if(id<0){
   if(sideE.includes(mission)){u.force14*=.94;u.hp=u.max=Math.round(u.hp*.96)}
   continue
  }
  const main=id===0||u===foes[1]
  let scale=main?[team.length===2?.94:1,1.06,.96,.93,.92,.89][id]:[1,1,.97,.94,.94,.91][id]
  u.hp=u.max=Math.round(u.hp*scale)
  u.force14*=[team.length===2?.91:1,1.03,.96,.88,.85,.84][id]
  if(main)u.s*=[1,1.04,.98,.94,.94,.95][id]
 }
}
function labE(){
 if(mode!=='title'||ringE.open)return
 keys={};ringE.showModal()
}
function enterE(i){
 if(mode!=='title'&&runE<0)return
 ringE.close();silence();reset();party=makeParty14();runE=i
 let [n,m,pack,z]=finaleE[i]
 zone=z;kit=4+i;boost=[3,6,7,10,14,16][i];xp=[190,360,620,930,1240,1640][i];route='fight'
 equip=party.map(()=>Array(2).fill(i<1?0:i<3?1:2))
 Object.assign(flags,{order:[[0,1],[0,1,2,3],[0,1,3,5],[4,0,1,2],[2,3,1,5],[3,0,1,4]][i],orra:i>0,senn:i>0,atlas:i>1,kesh:i>2,chapter2:i>0,reveal12:i>=3,enter15:i===5})
 if(i>=4)Object.assign(flags,{god0:'Freed',god1:'Freed',god2:'Freed'})
 if(pack)conflict(m,pack);else battle(3)
 ui('BOSS PRACTICE  /  '+n,finaleE[i][4]+' L • Resistances and pressure.')
}
function exitE(){
 runE=-1;coreE=null;mission='';postal=false;pending=[];wild=null;anim=active=null;drill20=false;title()
}
function resultE(){
 const i=runE,win=!alive().length
 mode='bossResult'
 ui((win?'CLEAR  /  ':'SIGNAL LOST  /  ')+finaleE[i][0],events20.length+' actions • '+team.filter(u=>u.hp).length+' standing • '+kit+' kits left. Practice only.',
 [win?'Next boss':'Retry',()=>enterE(win?(i+1)%6:i)],...(win?[['Retry',()=>enterE(i)]]:[]),['Log',open20],['Bosses',()=>{exitE();labE()}],['Title',exitE])
}
$('#openE').onclick=labE;$('#backE').onclick=()=>ringE.close()
finaleE.forEach(([n,m,p,z,h,col],i)=>{
 let b=document.createElement('button');b.style.setProperty('--hue',col)
 b.innerHTML='<strong>0'+(i+1)+'  /  '+n+'</strong><span>'+h+'</span>';b.onclick=()=>enterE(i);$('#rosterE').append(b)
})
function cueE(a){
 if(!coreE||a.p!==coreE||a.name==='RIP'||a.name==='INTERRUPTED')return
 a.castE=true;a.negatedE=a.d===0
 a.len=(reduce?.74:a.negatedE?1.08:briefE?1.46:1.95)/(fastC?2:1)
}
function outroE(){
 const loss=!team.some(u=>u.hp)
 if(!loss&&(!coreE||coreE.hp||downE))return false
 if(!loss)downE=true
 anim={endE:true,loss,p:loss?team[0]:coreE,time:t,len:(reduce?.48:loss?1.55:briefE?1.6:2.5)/(fastC?2:1)}
 ui(loss?'SIGNAL LOST':coreE.n+'  /  DEFEATED',loss?'Crew telemetry offline.':alive().length?'The remaining enemies are still active.':briefE?'Channel closed.':finaleE[indexE][6])
 return true
}
const interval54=document.createElement('button')
interval54.innerHTML='<strong>07 / THE INTERVAL</strong><span>Alternate survivors. Break the silence and CALL HOME.</span>'
interval54.onclick=()=>{ringE.close();rehearsal29(true)}
$('#rosterE').append(interval54)
