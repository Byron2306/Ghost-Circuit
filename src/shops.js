function setup(){plans[12]=null;channel10=-1;mission='';pending=[];postal=false;credits=200;xp=0;equip=Array.from({length:8},()=>[0,0]);ward=0;smoke=0;distance=12+Math.random()*9;wild=null}
function members(){return party.filter(p=>p.i<2||flags[["","","orra","senn","kesh","atlas","briggs","nyr"][p.i]])}
function shop(k,i=0,msg=''){if(mode!=='shop')clip7(market7,3.9,7.92);mode='shop';store58=k;buyer58=i
let heading=['EDGE / WEAPONS','BASTION / ARMOUR','DRIFT / ITEMS'][k]+'   •   '+credits+' CR'
if(k===2)return ui(heading,msg||'Medkits heal or revive. Mist prevents encounters for 100 tiles. Overdrive +1 attack • '+(flags.drive14||0)+'/8 installed.',...stock66().map(([n,c,d],j)=>[n+' '+c,credits>=c&&(j!==2||(flags.drive14||0)<8)?()=>{credits-=c;if(!j)kit++;else if(j===1)smoke++;else{boost++;flags.drive14=(flags.drive14||0)+1}checkpoint14(true);effect(3);shop(k,0,n+' purchased. '+d)}:null]),['Leave',walk])
let tier=equip[i][k],price=gearPrice51(tier),obj=wares[k][i]
ui(heading,party[i].n+' • '+(tier?obj[tier-1]:'Standard issue')+' equipped. '+(tier===3?'Fully upgraded.':obj[tier]+' adds '+(k?'4 defence':'8 damage')+'. Auto-equips. Tune in Equipment.'),...members().map(p=>[p.n,()=>shop(k,p.i)]),[tier===3?'Max':'Buy '+price+' CR',tier<3&&credits>=price?()=>{equip[i][k]++;credits-=price;checkpoint14(true);effect(3);shop(k,i)}:null],['Workshop',()=>{walk();bridgeOpen31(1);who31=i;paint31(1)}],['Legends',()=>armory24(i)],['Leave',walk])}

// R38C. Stored as ordinary campaign flags. Older saves start with no salvage
// but have access to every completed chapter's unclaimed freight.
const scrap66=()=>flags.scrap66||0
const tune66=i=>flags['tune66_'+i]||0
const rank66=i=>flags['rank66_'+i]||0
const induction66=i=>tune66(i)===1?45+5*rank66(i):25
const feedback66=i=>18+4*rank66(i)
const barrier66=i=>24+6*rank66(i)
const stock66=()=>items.map(([n,c,d],j)=>[n,j===2?c+25*Math.min(8,flags.drive14||0):c,d])
const freight66=['Cab 07 • spare fuses','Ark • pressure valves','Meridian • blank permits','Orchard • glass seeds','Cathedral • votive wire','Pier Nine • stopped watches','MOTHER • the first note']
const cargo66=[
 ['Transit pass','100 safe tiles and 2 mist capsules',()=>{ward+=100;smoke+=2}],
 ['Trauma locker','5 medkits and 100 safe tiles',()=>{kit+=5;ward+=100}],
 ['Academy key','Learn Static Bloom',()=>flags.spell6=true,6],
 ['Hollow seed','Learn Oblivion',()=>flags.spell7=true,7],
 ['Votive silver','9 salvage',()=>flags.scrap66=Math.min(9999,scrap66()+9)],
 ['Returned luggage','4 medkits and 4 mist capsules',()=>{kit+=4;smoke+=4}],
 ['First light','12 salvage',()=>flags.scrap66=Math.min(9999,scrap66()+12)]
]
const pending66=()=>freight66.filter((_,j)=>freightReady66(j)&&!(flags.freight66&(1<<j))).length
const freightReady66=(j,f=flags)=>!!f[j===6?'mother29':cleared56[j]]
const circuits66=[
 ['Induction',i=>'Cash in another crew member’s Spark for +'+(45+5*rank66(i))+'% base damage.'],
 ['Capacitor',i=>'Start each battle with '+barrier66(i)+' shield.'],
 ['Feedback',i=>'Gain '+feedback66(i)+' initiative when a teammate spends your Spark.']
]
function valid66(d){
 const f=d.flags
 for(const [k,v] of Object.entries(f)){
  if(k==='scrap66'||k==='dry66'||k==='freight66'){
   if(!Number.isInteger(v)||v<0||v>({scrap66:9999,dry66:4,freight66:127})[k])return false
  }
  if(k.startsWith('rank66_')){
   const i=+k.at(-1)
   if(!/^rank66_[0-7]$/.test(k)||![1,2].includes(v)||!f['tune66_'+i]||!d.equip[i].every(t=>t>v))return false
  }
  if(k.startsWith('tune66_')&&(!/^tune66_[0-7]$/.test(k)||![1,2,3].includes(v)||!d.equip[+k.at(-1)].every(Boolean)))return false
 }
 return true
}
function haul66(){
 const fresh=foes.some(f=>!flags['kill'+f.kind.id])
 const spark=!!crucible55?.cashed66
 const count=1+Number(fresh)+Number(spark)+Number(!!mission)
 flags.scrap66=Math.min(9999,scrap66()+count)
 return '+'+count+' salvage'+(spark?' ◆ Spark':'')+(fresh?' ◆ Discovery':'')
}
function work66(i,card,act,title,redraw){
 const stock=scrap66(),fit=tune66(i),parts=equip[i]
 if(pending66())act('Freight ◆ '+pending66(),()=>bridge31.querySelector('.body31 .freight66').scrollIntoView({block:'start'}))
 // Rebuilding the modal invalidates previous quotes and disables stale clicks.
 const purchase=(name,cost,units,apply,ready=true)=>{
  const enabled=ready&&credits>=cost&&stock>=units
  const button=act(name+(cost?' • '+cost+' CR':'')+(units?(cost?' + ':' • ')+units+' salvage':''),enabled?()=>{
   if(!button.isConnected||!bridge31.open||page31!==1||who31!==i||credits<cost||scrap66()<units)return
   const y=button.parentNode.scrollTop
   credits-=cost;flags.scrap66=scrap66()-units;apply()
   checkpoint14(true);effect(3);redraw()
   bridge31.querySelector('.body31').scrollTop=y
  }:null)
  return button
 }
 for(let k=0;k<2;k++){
  const t=parts[k]
  if(t===3)continue
  const name=wares[k][i][t]+'  +'+(k?'4 DEF':'8 ATK')
  const cost=gearPrice51(t),units=[2,4,7][t],apply=()=>parts[k]++
  purchase('Buy '+name,cost,0,apply)
  purchase('Build '+name,Math.ceil(cost*.55),units,apply)
 }
 title('Circuit socket',fit?'Socket installed. Switch freely between battles.':parts.every(Boolean)?'Install one circuit to unlock all three. Switching is free.':'Requires a weapon and armour of at least tier 1.')
 circuits66.forEach(([n,h],j)=>{
  const on=fit===j+1
  card(n,h(i),on?'ACTIVE':'')
  const b=purchase((on?'Fitted • ':fit?'Switch to ':'Install ')+n,fit?0:225,fit?0:5,()=>flags['tune66_'+i]=j+1,!on&&parts.every(Boolean))
  b.setAttribute('aria-pressed',String(on))
 })
 if(fit){
  const r=rank66(i),tier=r+2,ch=r?5:3
  const ready=leg54()+1>=ch&&parts.every(t=>t>=tier)
  card('Socket rank '+(r+1),r===2?'Fully calibrated.':'Next rank adds 5 points to Induction’s percentage, 6 shield to Capacitor or 4 initiative to Feedback. Requires Chapter '+roman56[ch-1]+' and both slots at tier '+tier+'.','ALL CIRCUITS')
  if(r<2)purchase('Calibrate',r?740:380,r?14:8,()=>flags['rank66_'+i]=r+1,ready)
 }
 title('Freight', 'Each shipment pays once for the whole crew. Finish a chapter or awaken MOTHER.')
 bridge31.querySelector('.body31').lastChild.classList.add('freight66')
 freight66.forEach((name,j)=>{
  const bit=1<<j,done=flags.freight66&bit
  if(!freightReady66(j))return
  let [item,detail,give,spell]=cargo66[j]
  if(spell&&knows(spell)){item='Tuition refund';detail='7 salvage';give=()=>flags.scrap66=Math.min(9999,scrap66()+7)}
  card(name,done?'Delivered to the crew.':'Choose one reward. '+item+' • '+detail+(j===4||j===6?'. Field pack • 4 kits and 2 mist.':'.'),done?'CLAIMED':roman56[j])
  if(done)return
  for(const [label,fn] of [[j===4||j===6?'Field pack':'5 salvage',j===4||j===6?()=>{kit+=4;smoke+=2}:()=>flags.scrap66=Math.min(9999,scrap66()+5)],[(100+j*30)+' CR',()=>credits+=100+j*30],[item,give]]){
   purchase('Claim '+label+' · '+roman56[j],0,0,()=>{flags.freight66=(flags.freight66||0)|bit;fn()})
  }
 })
 title('Recycling','A victory yields one salvage. Earn one extra each for a new species, spending Spark and completing a mission battle.')
 purchase('Fabricate medkit',0,1,()=>kit++)
 purchase('Sell for 60 CR',0,3,()=>credits+=60)
}
