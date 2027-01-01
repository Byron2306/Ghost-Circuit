// Tactical state is local to one ordinary encounter. Only victories teach regional patrols.
let squad52=null,drill52=-1
const letter52=f=>String.fromCharCode(65+foes.indexOf(f))
const ready52=f=>f?.hp>0&&!isolated53(f)&&!f.cut20&&!f.rewindT&&!f.anchored&&!f.muteD
const key52=()=>'patrol52_'+chapter25()
function valid52(f){
 return Object.keys(f).every(k=>!k.startsWith('patrol52')||/^patrol52_[0-5]$/.test(k)&&typeof f[k]==='string'&&/^[0-3]{2}$/.test(f[k]))
}
function begin52(){
 squad52=null
 if(!wild||mission||hunt24||postal||lab24||runE>=0||demoC>=0||demoD>=0||tour21||drill20&&drill52<0||!drill20&&preview30())return
 const key=key52(),prior=drill52<0?flags[key]||'00':['00','30','03','00','00'][drill52]
 const role=f=>({guard:'Shield',heavy:'Hammer',rush:'Flank',leech:'Flank',drain:'Jammer',delay:'Jammer',shot:'Gunner',fire:'Gunner',venom:'Flank'})[f.kind.trait]||'Hunter'
 for(const f of foes)f.role52=role(f)
 const ranked=foes.slice().sort((a,b)=>b.hp-a.hp)
 const wall=ranked.find(f=>f.role52==='Shield')
 const shape=foes.length===1?'Duel':wall?'Bastion':foes.some(f=>f.role52==='Jammer')?'Relay':'Pincer'
 const lead=wall||ranked.find(f=>f.role52==='Jammer')||ranked[0]
 const wing=ranked.find(f=>f!==lead&&f.role52==='Gunner')||ranked.find(f=>f!==lead)
 squad52={key,prior,shape,lead,wing,seen:[0,0],read:[...prior].map(Number),last:null,order:null,serial:0,cool:0,damage:new Map(),note:'',flash:null}
 if(wing){
  // Rear ranks and firing lanes keep the original lower and upper floor bounds.
  const coords=foes.length===2?[[155,222],[62,154]]:
   shape==='Bastion'?[[159,192],[57,146],[57,240]]:
   shape==='Relay'?[[54,193],[155,146],[155,240]]:[[57,145],[154,193],[57,240]]
  const line=[lead,wing,...foes.filter(f=>f!==lead&&f!==wing)]
  line.forEach((f,i)=>{[f.x,f.y]=coords[i]})
 }
}
function finish52(){
 const s=squad52
 if(!s||drill52>=0||preview30())return
 const data=s.seen.map((v,i)=>clamp(+s.prior[i]+(v>=2?2:v?1:-1),0,3)).join('')
 if(data==='00')delete flags[s.key]
 else flags[s.key]=data
 squad52=null
}
function stance52(f){
 const s=squad52
 if(!s||!ready52(f)||f.mark)return ''
 if(s.read[0]>=2&&alive().length>1&&f!==s.lead)return 'Scatter'
 if(s.read[1]>=2&&f===s.lead)return 'Parry'
 return ''
}
function screen52(f){
 const s=squad52
 return s?.shape==='Bastion'&&s.lead!==f&&ready52(s.lead)&&!s.lead.mark&&!f.mark
}
function strike52(p,q,n,d){
 if(!squad52||!team.includes(p)||!foes.includes(q)||d<=0)return d
 if(n==='REND'&&stance52(q)==='Parry')return Math.ceil(d*.55)
 if(n==='STRIKE'&&screen52(q))return Math.ceil(d*.75)
 return d
}
function order52(){
 const o=squad52?.order
 return o&&ready52(o.a)&&ready52(o.b)&&!o.a.mark&&!o.b.mark&&o.q.hp>0?o:null
}
function target52(f,base){
 const s=squad52
 if(!s||!base.q||base.stopped||f.cut20||f.rewindT||!f.hp)return base
 const o=order52()
 if(o&&o.b===f)return {...base,q:o.q,target:o.q.n,move:o.move,big:true,open:!f.recoverB,combo:true}
 if(base.big||f.role52==='Shield')return base
 const live=team.filter(u=>u.hp)
 // Prefer a charged or dangerous opponent. Avoid repeated focus on a wounded character.
 const score=u=>(s.damage.get(u)||0)*.25+(f.role52==='Jammer'?u.mp*9:u.g*.23)+
  (s.read[0]>=2&&u.i===5||s.read[1]>=2&&u.i===4?23:0)+(base.q===u?9:0)-(s.last===u?42:0)
 const q=live.reduce((a,b)=>score(a)>=score(b)?a:b)
 return {...base,q,target:q.n}
}
function regroup52(s){
 const survivors=alive()
 if(!survivors.length)return
 if(s.lead.hp){
  if(survivors.length===1&&s.shape!=='Duel'){
   s.shape='Duel';s.wing=null;s.order=null;s.note='LAST STAND • '+letter52(s.lead)
  }else if(!s.wing?.hp)s.wing=survivors.find(f=>f!==s.lead)
  return
 }
 s.lead=survivors.reduce((a,b)=>a.hp>=b.hp?a:b)
 s.wing=survivors.find(f=>f!==s.lead)
 s.shape=s.wing?'Pincer':'Duel'
 s.order=null;s.cool=1
 // Keep the physical slots stable for taps, particles and existing attack animations.
 s.note='REGROUP • '+letter52(s.lead)+' leads '+s.shape
}
function observe52(a){
 const s=squad52
 if(!s)return
 const p=a.p,ally=team.includes(p)
 s.note=''
 if(ally){
  s.serial++
  const hits=a.hits||[[a.q,a.d]]
  let total=0
  for(const [f,d] of hits)if(foes.includes(f)&&d>0)total+=d
  if(total)s.damage.set(p,Math.min(250,total))
  const i=a.name==='SALVO'?0:a.name==='REND'?1:-1
  if(i>=0){
   s.seen[i]++
   if(a.scatter52||a.parry52){
    s.note=a.scatter52?'SCATTER • wings evaded 45%':'PARRY • Rend reduced 45%'
    s.flash={kind:i,at:t,targets:a.scatter52||[a.q]}
   }
   const prior=s.read[i]
   s.read[i]=Math.min(3,prior+1)
   if(prior<2&&s.read[i]===2)s.note=i?'PARRY ready • mark the leader':'SCATTER ready • mark the wings'
  }
  for(let j=0;j<2;j++){
   // Only changing the specialist's own command cools their read.
   if(j!==i&&p.i===[5,4][j]&&s.read[j])s.read[j]=Math.max(0,s.read[j]-2)
  }
  if(s.order&&(!order52()||a.name==='BREACH'&&[s.order.a,s.order.b].includes(a.q))){
   s.note='LINK BROKEN • '+s.order.move
   s.order=null;s.cool=2
  }
  regroup52(s)
  return
 }
 if(!foes.includes(p))return
 s.last=a.q
 if(s.order&&(!order52()||p===s.order.b)){s.order=null;s.cool=2;return}
 if(s.cool){s.cool--;return}
 if(s.order||!ready52(p)||p.mark||a.d<=0||!a.q?.hp||a.name!=='RIP'||team.length<3)return
 // Reserve one ordinary enemy turn for a linked strike. The player gets a full command window.
 const priority=f=>f.g+(f===s.wing?30:0)+(f.role52==='Hammer'?15:0)
 const b=alive().filter(f=>f!==p&&ready52(f)&&!f.mark&&!f.recoverB).sort((u,v)=>priority(v)-priority(u))[0]
 if(!b)return
 s.order={a:p,b,q:a.q,move:({Bastion:'SHIELD RAM',Relay:'JAM LINK',Pincer:'CROSSFIRE'})[s.shape],serial:s.serial}
 s.note=letter52(p)+' → '+letter52(b)+' • '+s.order.move+' on '+a.q.n
}
function hold52(f){
 const s=squad52,o=order52()
 return o&&o.b===f&&o.serial===s.serial
}
function combo52(p,q,d){
 const s=squad52,o=order52()
 if(!o||o.b!==p)return false
 const scale=s.shape==='Relay'?1.25:s.shape==='Pincer'?1.65:1.45
 if(s.shape==='Relay')q.g=Math.max(0,q.g-24)
 if(s.shape==='Bastion')o.a.guard=true
 act(q,Math.round(d*scale),o.move)
 anim.partner52=o.a
 return true
}
function plan52(){
 const s=squad52
 if(!s)return ''
 const o=order52()
 if(o)return o.move+' → '+o.q.n+'. Breach '+letter52(o.a)+' or '+letter52(o.b)+' to break the link. '+({Bastion:'Guards the opener.',Relay:'−24 initiative.',Pincer:'165% base damage.'}[s.shape]||'')
 const f=enemy,stance=stance52(f)
 if(stance==='Parry')return 'Parry cuts Rend by 45%. Mark '+letter52(f)+' or Strike with Kesh to reset.'
 if(stance==='Scatter'||s.read[0]>=2&&alive().some(u=>stance52(u)==='Scatter'))return 'Scatter cuts Salvo on wings by 45%. Mark a wing or Strike with Atlas.'
 if(screen52(f))return 'Shield '+letter52(s.lead)+' covers this target against Strike. Mark either, or Rend through it.'
 return ''
}
function art52(){
 const s=squad52
 if(!s)return
 const o=order52(),z=reduce?0:t
 c.save()
 if(o){
  const a=o.a,b=o.b,q=o.q
  beam(a.x,a.y-29,b.x,b.y-29,2,gold)
  for(let i=0;i<9;i++){
   const r=(i+z*2)%9/9
   rect(b.x+(q.x-b.x)*r-1,b.y+(q.y-b.y)*r-31,3,3,pink)
  }
  ring(q.x,q.y-29,19+2*Math.sin(z*6),pink,1,.86)
 }
 if(anim?.partner52){
  const r=clamp((t-anim.time)/anim.len,0,1),q=anim.q
  for(const f of [anim.partner52,anim.p]){
   const u=reduce?1:Math.min(1,r*2.4)
   beam(f.x,f.y-31,f.x+(q.x-f.x)*u,f.y-31+(q.y-f.y)*u,reduce?1:3,gold)
  }
 }
 for(const f of foes)if(f.hp){
  const stance=stance52(f),col=stance?gold:f===s.lead?aqua:'#b99aff'
  if(stance||screen52(f))ring(f.x,f.y-33,31,col,1,.33)
  if(stance==='Scatter')for(const k of [-1,1])txt(k===1?'›':'‹',f.x+k*(32+Math.sin(z*6)*3),f.y-25,17,col)
 }
 if(s.flash&&t-s.flash.at<.72){
  const k=reduce ? .5 : (t-s.flash.at)/.72
  for(const f of s.flash.targets){
   ring(f.x,f.y-35,23+16*k,aqua,2,.8)
   txt(s.flash.kind?'PARRY':'SCATTER',f.x,f.y-42-14*k,10,gold)
  }
 }
 if(!anim){
  rect(3,50,178,15,'#070b21ed')
  txt(s.shape.toUpperCase()+'  /  '+(o?letter52(o.a)+' → '+letter52(o.b)+' LINK':letter52(enemy)+' '+(stance52(enemy)||enemy.role52)),9,61,10,o?pink:aqua,'left')
 }
 c.restore()
}
function drillStart52(n){
 if(mode!=='title'&&drill52<0)return
 silence();reset();party=makeParty14();kit=4;boost=4;route='';drill20=true;drill52=n;packB=false
 Object.assign(flags,drill52===3?{orra:true,senn:true,order:[2,3,0,1]}:
  drill52===4?{atlas:true,kesh:true,briggs:true,nyr:true,order:[6,7,4,5]}:
  {kesh:true,atlas:true,order:[5,4,0,1]})
 xp=520;equip=party.map(()=>[1,1])
 pending=[[15,5,0],[3,5,13],[4,0,11],[3,13,5],[15,4,11]][n].map(i=>({...roster[i],hp:540,d:29,s:68}))
 wild=pending[0];battle(5)
}
function report52(){
 const s=squad52
 return s.shape.toUpperCase()+' • SALVO '+s.read[0]+'/3 • REND '+s.read[1]+'/3\n'+
  ({Bastion:'Shield protects allies against Strike. Shield Ram guards its partner.',Relay:'Jam Link drains 24 initiative.',Pincer:'Crossfire hits one crew member for 165% base damage.',Duel:'No partner left to link.'}[s.shape])+
  '\nAt 2/3, wings scatter against Salvo and the leader parries Rend. Mark to bypass. Change the specialist’s action to cool their read. Breach either linked foe to cancel.\n\n'
}
function patrolReport52(){
 return 'Local reports • Salvo / Rend. A score of 2 prepares a counter. Win without the move to lower it.\n'+
 ['Selene','Ark','Meridian','Orchard','Cathedral','Pier Nine'].map((n,i)=>n+' '+[...(flags['patrol52_'+i]||'00')].join('/')).join('   •   ')
}
