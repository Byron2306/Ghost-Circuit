let slot='gc-selene-3'
const makeParty14=()=>['VEX','BIT','ORRA','SENNA','KESH','ATLAS','BRIGGS','NÝR'].map((n,i)=>({n,i,max:[118,92,108,96,128,162,151,115][i]}))
const files14=['Campaign','II • Ark','III • Meridian','IV • Orchard','V • Cathedral','VI • Pier Nine'],suffix14=['','-preview','-glass','-orchard','-cathedral','-pier9']
const bank14=f=>f.preview15?5:f.preview13?4:f.preview12?3:f.preview11?2:f.preview10?1:0
const key14=(b,type='')=>slot+suffix14[b]+type
let steps14=0,last14='',toast14='',until14=0,shelf14=0,home14=false,rows14=[],pending14=null
function deck30(){
 if(mode==='ark29'&&flags.signal29&&helm291){
  const {x,y,lead}=helm291
  return {x,y,lead}
 }
}
function snapshot14(){
 return JSON.parse(JSON.stringify({format:'Ghost Circuit',version:16,time:Date.now(),credits,xp,equip,smoke,ward,distance,boost,route,kit,flags,zone,X,Y,annex:zone===6&&annex33?annex33:undefined,deck:deck30()}))
}
// Detect accidental damage to otherwise valid JSON. Legacy saves remain readable.
function seal30(d){
 const body=JSON.stringify({...d,check:undefined})
 let h=0
 for(let i=0;i<body.length;i++)h=(Math.imul(h,31)+body.charCodeAt(i))>>>0
 return h
}
function pack30(d){
 const out={...d,format:'Ghost Circuit',version:16,time:d.time??0}
 out.check=seal30(out)
 return JSON.stringify(out)
}
function parse30(s){
 if(!s||s.length>262144)throw Error('Invalid record')
 const d=JSON.parse(s)
 if('check' in d&&d.version!==16)throw Error('Invalid version')
 if(d.version===16&&d.check!==seal30(d))throw Error('Damaged record')
 return check14(d)
}
function check14(d){
 const num=(n,m=1e7)=>Number.isInteger(n)&&n>=0&&n<=m
 const fail=()=>{throw Error('Invalid save')}
 if(!d||typeof d!=='object'||Array.isArray(d))fail()
 if(('version'in d||'format'in d)&&(d.format!=='Ghost Circuit'||![14,15,16].includes(d.version)||!num(d.time,9e14)))fail()
 if(![d.xp,d.credits,d.smoke,d.kit,d.boost].every(n=>num(n))||!['','hack','fight'].includes(d.route)||![d.ward,d.distance,d.X,d.Y].every(Number.isFinite)||d.ward<0||d.ward>1e8||Math.abs(d.distance)>1e5)fail()
 if(!num(d.zone,names.length-1)||d.X<0||d.Y<0||d.X>72||d.Y>54)fail()
 if(!Array.isArray(d.equip)||d.equip.length<3||d.equip.length>8||!d.equip.every(a=>Array.isArray(a)&&a.length===2&&a.every(i=>num(i,3))))fail()
 while(d.equip.length<8)d.equip.push([0,0])
 if(d.annex!==undefined&&(d.zone!==6||![2,3].includes(d.annex)))fail()
 const f=d.flags
 if(!f||typeof f!=='object'||Array.isArray(f))fail()
 if(d.deck!==undefined){
  const {x,y,lead}=d.deck
  if(!f.signal29||!num(lead,7)||!Number.isFinite(x)||!Number.isFinite(y)||!floor291(Math.round(x),Math.round(y)))fail()
  if(lead>1&&!f[['','','orra','senn','kesh','atlas','briggs','nyr'][lead]])fail()
 }
 for(const [k,max] of [['rides68',255],['verses68',7],['trial68',1]]){
  if(k in f&&(!f.home29||!num(f[k],max)))fail()
 }
 if('depart54' in f&&!Object.hasOwn(fare54,f.depart54))fail()
 if(!valid66(d)||!valid67(f))fail()
 if(!valid56(f)||!check45(f))fail()
 if(!valid46(f))fail()
 if(!valid47(f))fail()
 if(!valid52(f)||!valid51(f)||!valid49(f)||!valid48(f)||!valid50(f))fail()
 for(let [k,v] of Object.entries(f)){
 if(k==="nyr"&&v!==true||k.startsWith("geneT")&&(!f.nyr||!/^geneT[02346]$/.test(k)||!num(v,3)))fail()
 if(k==='echo29'&&(!num(v,7)||!f.signal29)||k==='mother29'&&(![1,2].includes(v)||f.echo29!==7)||k==='home29'&&(![1,2].includes(v)||!f.mother29))fail()
 if(['signal29','hull29','bell29','brass29','seen29'].includes(k)&&(v!==true||!f.end15))fail()
 if(k==='notes44'&&!num(v,134217727))fail()
 if(k.startsWith('seat44_')&&(!/^seat44_[0-8]$/.test(k)||![1,2,3].includes(v)||evidence44(+k.slice(-1),f)!==7))fail()
 if(k==='law44'){let a=votes44(f);if(![1,2,3,4].includes(v)||a.reduce((s,n)=>s+n)!==9||(v===4?Math.min(...a)!==3:a[v-1]!==Math.max(...a)))fail()}
 if(k==='find43'&&!num(v,4095))fail()
 if(k==='end43'&&(![1,2].includes(v)||(f.find43&281)!==281))fail()
 if(k==='echo43'&&(v!==true||!f.end43||!f.verdict))fail()
 if(['shift43','lung43','channel43','cot43'].includes(k)){
  const required={shift43:7,lung43:112,channel43:1792,cot43:128}[k]
  if(v!==true||(f.find43&required)!==required)fail()
 }
 if(k==='trace33'&&!num(v,15)||k==='paper33'&&!num(v,7)||k==='tapes33'&&!num(v,15)||k==='soup33'&&![1,2].includes(v))fail()
 if(k==='radio33'&&(![1,2].includes(v)||f.tapes33!==15)||k==='fare33'&&(v!==true||f.paper33!==7))fail()
 if(k==='grid33'&&![1,2,3,4].includes(v))fail()
 if(k.startsWith('incident50_')&&(!/^incident50_[0-6]$/.test(k)||!num(v,1000001)||v<1||v>(f.clock50||0)+1||+k.slice(-1)>=chapter49(f)))fail()
 if(!valid27(k,v))fail()
 if(!/^[a-zA-Z0-9_-]{1,48}$/.test(k)||k in Object.prototype||k==='prototype')fail()
 if(['bloomK','huskK'].includes(k)&&(!num(v,63)||k==='huskK'&&(v&~f.bloomK)))fail()
 if(k==='fateK'&&(![1,2,3].includes(v)||f.bloomK!==63||v===3&&f.huskK!==63))fail()
 if(k==='bayStage'&&(![1,2,3].includes(v)||(!f.chapter2&&f.savedG!==63)||(v===3)!==!!f.briggs))fail()
 if(k==='briggs'&&(v!==true||f.bayStage!==3||![1,2].includes(f.writ26)))fail()
 if(k==='writ26'&&!f.briggs)fail()
 if(['savedG','goldG'].includes(k)&&(!num(v,63)||k==='goldG'&&(v&~f.savedG)))fail()
 if(['sealF','mercyF','spentF'].includes(k)&&(!num(v,63)||k!=='sealF'&&(v&~f.sealF)))fail()
 if(k==='fateF'&&(![1,2,3].includes(v)||f.sealF!==63||v===3&&f.mercyF!==63))fail()
 if(['warA','medalA'].includes(k)&&(!num(v,63)||k==='medalA'&&(v&~f.warA)))fail()
 if(k==='recordA'&&(![1,2].includes(v)||f.warA!==63))fail()
 if(k==='orderP'&&(![1,2,3].includes(v)||!f.heardP||!f.senn))fail()
 if(['heardP','hushP'].includes(k)&&(!num(v,63)||k!=='heardP'&&(v&~f.heardP)))fail()
 if(['clearW','archiveW','ownedW','deckW'].includes(k)&&!num(v,k==='deckW'?3:k==='ownedW'?15:63))fail()
 if(k==='lead25'&&!num(v,7)||k==='ready25'&&![1,3,4,6,7,8].includes(v))fail()
 if(k.startsWith('case25_')&&(!/^case25_[0-5]$/.test(k)||![1,2].includes(v)))fail()
 if(k.startsWith('study25_')){
  if(!/^study25_[0-5]$/.test(k)||!num(v,511))fail()
  for(let j=0;j<3;j++)if(!!(v>>j&1)!==!!(v>>(3+j*2)&3))fail()
 }
 if(k.startsWith('tap25_')&&(!/^tap25_([0-9]|[1-3][0-9]|40)$/.test(k)||!num(v,8)||!v))fail()
 if(k.startsWith('awaken24_')&&(!/^awaken24_([0-9]|1[0-3])$/.test(k)||v!==true))fail()
 if(k.startsWith('relic24_')&&(!/^relic24_[0-7]$/.test(k)||!validB24(v)))fail()
 if(k.startsWith('spec24_')&&(!/^spec24_[0-7]$/.test(k)||!valid24(v,d.xp)))fail()
 if(k==='drive14'&&!num(v,1e7))fail();if(k==='order'){if(!Array.isArray(v)||!v.every(i=>num(i,7))||new Set(v).size!==v.length)fail()}
 else if(/^mod14[0-7]$/.test(k)){if(!num(v,3))fail()}
 else if(typeof v!=='boolean'&&!num(v,1e9)&&!(typeof v==='string'&&v.length<=100))fail()
 }
 if(['preview10','preview11','preview12','preview13','preview15'].filter(k=>f[k]).length>1)fail();if(f.end15&&!['rain','stay','both'].includes(f.end15))fail();if(d.zone>=35&&(!f.enter15||!f.senn||!f.end13))fail();let prior=flags
 try{flags=f;if(![1,2,3,6].includes(tile(Math.round(d.X),Math.round(d.Y),d.zone)))fail()}finally{flags=prior}
 return d
}
const types30=['','.auto','.old','.auto.old']
let damage30=[],next30=0,conflicts30=new Set()
function read14(b,type=''){
 try{
  const raw=localStorage.getItem(key14(b,type))
  if(!raw)return null
  const d=parse30(raw)
  return bank14(d.flags)===b?d:null
 }catch{return null}
}
function newest14(b){return types30.map(k=>read14(b,k)).filter(Boolean).sort((a,b)=>(b.time||0)-(a.time||0))[0]}
function saved(){return !!newest14(0)}
function loadGame(preview=false){let b=preview===true?1:preview?preview-1:0;let d=newest14(b);if(d){restore14(d);if(d.time!==read14(b)?.time&&d.time!==read14(b,'.auto')?.time)flash14('BACKUP RESTORED')}else vault14(true,b)}
function stamp14(){return JSON.stringify([X,Y,ward,distance,zone===6?annex33:0,deck30(),flags,zone,xp,credits,equip,smoke,kit,boost,route])}
function restore14(data){
 let d=check14(JSON.parse(JSON.stringify(data)))
 reset();flush15();party=makeParty14();stage=0;loot=false;x=dest=60
 ;({credits,xp,equip,smoke,ward,distance,boost,route,kit,flags,zone,X,Y}=d)
 annex33=d.annex||0;if(indoors33()&&Y<5)Y=5;conflicts30.delete(bank14(flags))
 keys={};silence();mode='walk'
 if(d.deck){
  embark291();Object.assign(helm291,d.deck);map29(nearest291(d.deck.x,d.deck.y))
 }else{last14=stamp14();walk()}
 steps14=(flags.miles51||0)/100;last14=stamp14();flash14('RESUMED');resumeCross56()
}
function flash14(msg){toast14=msg;until14=t+2.4}
function preview30(){return sim29||tour21||lab24||practiceH||preview22||drill20||demoD>=0||demoC>=0||runE>=0}
function write14(type=''){
 if(preview30())return false
 if(steps14>0)flags.miles51=Math.floor(steps14*100);else delete flags.miles51
 advance50()
 const d=check14(snapshot14()),b=bank14(flags),key=key14(b,type)
 if(conflicts30.has(b))throw Error('Other tab')
 const old=localStorage.getItem(key)
 // Make successive saves sortable even when clocks drift or two events share a tick.
 d.time=Math.max(d.time,(newest14(b)?.time||0)+1)
 const raw=pack30(d)
 parse30(raw)
 if(old&&read14(b,type)&&old!==localStorage.getItem(key+'.old')){
  localStorage.setItem(key+'.old',old)
  if(localStorage.getItem(key+'.old')!==old)throw Error('Backup failed')
 }
 localStorage.setItem(key,raw)
 if(localStorage.getItem(key)!==raw)throw Error('Save failed')
 last14=stamp14()
 return true
}
function checkpoint14(force=false){
 if(preview30())return
 let tag=stamp14()
 if(!force&&(!last14||last14===tag)){last14=tag;return}
 try{if(write14('.auto'))flash14('CHECKPOINT  ◆')}
 catch{flash14(conflicts30.has(bank14(flags))?'OTHER TAB • RELOAD SAVE':'SAVE FAILED • EXPORT FILE')}
}
function safe30(){
 if(last14&&(mode==='walk'||aboard291()))checkpoint14()
}
function auto30(ms){
 if(ms>=next30){next30=ms+15000;safe30()}
}
addEventListener('storage',e=>{
 for(let b=0;b<files14.length;b++)if(!e.key||types30.some(k=>e.key===key14(b,k)))conflicts30.add(b)
})
addEventListener('pagehide',safe30)
document.addEventListener('visibilitychange',()=>{
 keys={}
 if(document.hidden){safe30();trim30(2);clearFrames30();if(inTitle())quietNight()}
 else if(inTitle())playNight()
})
function saveGame(){let msg;try{if(!write14())throw Error();msg=files14[bank14(flags)]+' saved. The previous manual save is kept in Saves.'}catch{msg=conflicts30.has(bank14(flags))?'Another tab changed this slot. Export this run or reload the latest save.':'Storage unavailable. Use Saves → Export to keep a copy.'}talk(['BIT|'+msg],walk)}
function vault14(home=false,b=bank14(flags),note=''){
 silence();home14=home;shelf14=(b+6)%6;mode='vault';keys={};pending14=null
 damage30=types30.map(k=>{try{return localStorage.getItem(key14(shelf14,k))!==null}catch{return true}})
 rows14=types30.map(k=>read14(shelf14,k))
 ui('SAVE FILES  /  '+files14[shelf14],note||'Select a record to load or export. Keep a JSON copy when changing browsers or game files.',
 ['◀',()=>vault14(home,b-1)],['▶',()=>vault14(home,b+1)],...['Manual','Auto','Manual backup','Auto backup'].map((v,i)=>[v,rows14[i]?()=>confirm14(rows14[i],v):null]),
 ...(!home?[['Save now',shelf14===bank14(flags)?saveGame:null],['Export run',()=>export14(snapshot14())]]:[]),['Import',import14],['Back',home?title:walk],...(!home?[['Title',()=>ui('RETURN TO TITLE','Unsaved changes will be lost.',['Cancel',()=>vault14(false,shelf14)],['Title',title])]]:[]))
}
function savePlace73(d){
 return d.deck?'Peregrine • '+places29[nearest291(d.deck.x,d.deck.y)]:place33(d.zone,d.annex||0)
}
function confirm14(d,label){
 pending14=d
 ui(label.toUpperCase()+'  /  '+files14[bank14(d.flags)],journey56(d.flags).label+' / '+savePlace73(d)+' • LV '+(1+Math.floor(d.xp/100))+' • '+d.credits+' CR. Loading replaces the active run. Manual saves stay intact.',
 ['Cancel',()=>vault14(home14,shelf14)],['Load',()=>restore14(d)],['Export',()=>export14(d)])
}
function import14(){
 let input=document.createElement('input');input.type='file';input.accept='.json,application/json'
 input.onchange=async()=>{let file=input.files[0];if(!file)return
 try{if(file.size>262144)throw Error();let d=parse30(await file.text());if(mode==='vault')confirm14(d,'Import')}
 catch{if(mode==='vault')vault14(home14,shelf14,'Invalid or incompatible save. Nothing was changed.')}}
 input.click()
}
function export14(d){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([pack30(check14(d))],{type:'application/json'}))
 a.download='Ghost-Circuit-'+(bank14(d.flags)+1)+'-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function archiveArt14(){
 rect(0,0,480,270,'#070b20');txt('GHOST CIRCUIT   /   SAVE FILES',23,28,13,aqua,'left')
 txt('0'+(shelf14+1)+' / 06',456,28,12,gold,'right')
 rows14.forEach((d,i)=>{
 let y=38+i*52;rect(20,y,440,48,'#141f40');rect(20,y,3,48,[aqua,gold,pink,pink][i])
 txt(['MANUAL','CHECKPOINT','OLD MANUAL','OLD AUTO'][i],34,y+23,11,[aqua,gold,pink,pink][i],'left')
 if(!d)return txt(damage30[i]?'UNREADABLE • TRY ANOTHER SLOT':'—  EMPTY  —',285,y+34,12,damage30[i]?pink:'#8596be')
 txt(d.deck?places29[nearest291(d.deck.x,d.deck.y)]:place33(d.zone,d.annex||0),144,y+23,13,'white','left');txt('LV '+(1+Math.floor(d.xp/100)),443,y+23,12,gold,'right')
 txt(d.time?new Date(d.time).toLocaleString():'Legacy save',144,y+43,10,'#bdd1ed','left');txt(d.credits+' CR',443,y+43,10,aqua,'right')
 })
 txt('◆   '+(pending14?'CONFIRM  /  '+place33(pending14.zone,pending14.annex||0):files14[shelf14]),240,256,11,gold)
}

