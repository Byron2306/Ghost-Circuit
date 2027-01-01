// Forecast and resolution use the same living party, initiative order and skill clock.
const strip20=$('#intents'),log20=$('#log20')
let drill20=false,events20=[],before20=new Map(),start20=0
function forecast20(f){return target52(f,baseForecast52(f))}
function baseForecast52(f){
 if(f.rewindT&&!f.cut20){let q=living24()[0];return {big:false,q,move:f.rewindT===2?"FLOP":"THROW ROCK",target:q?.n||"—"}}
 if(hunt24)return forecastH(f)
 const live=team.filter(u=>u.hp),k=f.kind,id=k?.id,big=(f.count+1)%(k?2:3)===0
 let q=live[(f.count+(f.slot||0))%live.length]
 if(big&&(id===69||k?.trait==='rush'&&!(id>=68&&id<=71||id>=80)))q=live.slice().sort((a,b)=>a.hp-b.hp)[0]
 const core=f===foes[1],root=mission==='rootheart'&&core,watch=mission==='rootwatch'&&core,tithe=mission==='tithe46'&&core
 const stopped=f.cut20||(void29()||mission==='kinJaw'&&core)&&big&&f.mark||big&&(id>=80&&f.anchored||tithe&&(f.rest||f.mark)||id===71&&f.rest||(root||watch)&&(f.mark||f.pruned)||(id===68||mission==='erase10'&&core)&&f.mark)
 const muted=big&&!stopped&&(f.muteD||f.reverseD&&drainD(f))
 const open=!f.recoverB&&!firstB&&big&&!stopped&&(!k||k.trait==='heavy'&&!mission)
 const splash=big&&(root||watch||tithe||mission==='kinJaw'&&core&&f.hp*2<=f.max||[68,70,71,80,81,83].includes(id)||k?.trait==='fire')
 return {big,q,open:open&&!muted,stopped:stopped||muted,move:muted?(f.reverseD?'REVERSE':'SILENCE'):stopped?'BLOCKED':!big?'RIP':root?'RECALL':k?k.skill:phaseD(f)?'SALVO':'CRUSH',target:muted||stopped?'SAFE':(q?.n||'—')+(splash||big&&phaseD(f)?' + ALL':'')}
}
function begin20(){
 begin52();begin53();begin54()
 begin26()
 domeD=false;preD=offerD=null;for(let u of team)u.shieldD=0;beginB();begin55();begin24();beginT();ambush25();if(real22())for(let u of team)if(done22(u.i))u.g=Math.min(99,u.g+8);start20=t;events20=[];before20=new Map([...team,...foes].map(u=>[u,u.hp]))
 strip20.replaceChildren()
 foes.forEach((f,i)=>{
  let b=document.createElement('button');b.onclick=()=>{if(mode==='battle'&&active&&!anim){switchTo(f);show20()}}
  b.append(document.createElement('strong'),document.createElement('span'),document.createElement('small'))
  b.append(document.createElement('em'))
  strip20.append(b)
 })
 let b=document.createElement('button');b.textContent='LOG\n[L]';b.onclick=open20;strip20.append(b)
 show20()
}
function show20(){
 meterD();meterC()
 paintB()
 foes.forEach((f,i)=>{
  const b=strip20.children[i];b.hidden=!f.hp;if(!f.hp)return
  const a=forecast20(f),pct=Math.min(100,Math.floor(f.g)),sel=f===chosen
  const values=[(sel?'▶ ':'')+String.fromCharCode(65+i)+' · '+f.n,(a.big&&!a.stopped?'! ':'')+a.move+' › '+a.target,(a.open?'BREACH • ':a.stopped?'SAFE • ':a.big?'SKILL • ':'')+pct+'%']
  values.push(phaseD(f)?'II • '+trackB(f):firstB?trackB(f):weakD(f))
  if(squad52){
   const stance=stance52(f)
   if(!a.stopped&&!a.open&&(stance||screen52(f)))values[2]=(stance||'Cover')+' • '+pct+'%'
   if(!firstB)values[3]=f.role52+' / '+traitD(f)
  }
  if(war53&&f.tag53)values[3]=status53(f)+(active&&match53(active,f)?" ◆":"")
  const sig=values.join(' ');if(b.title===sig)return
  b.title=sig;b.setAttribute('aria-pressed',sel);b.className=a.stopped?'safe':a.big?'danger':''
  b.style.setProperty('--fill',pct+'%')
  values.forEach((v,j)=>b.children[j].textContent=v)
 })
}
function record20(a){
 feed29(a)
 if(post26&&team.includes(a.p))post26.wait=false
 cueE(a);resolveT(a);resolveB(a);observe52(a);if(squad52?.note)a.tactics52=squad52.note
 const prior55=duel54?.clears
 tick53(a);resolve54(a);resolve55(a,prior55)
 const changes=[]
 for(const u of [...team,...foes]){
  const diff=u.hp-before20.get(u)
  if(diff)changes.push(u.n+' '+(diff>0?'+':'')+diff)
  before20.set(u,u.hp)
 }
 events20.push({sec:+(t-start20).toFixed(1),actor:a.link?.crew||(a.fare?'VEX + BIT':a.p.n),action:a.name+(a.tactics52?' / '+a.tactics52:'')+(a.relicName?' ◆ '+a.relicName:''),charge:[...chargeB],broken:a.broken||[],reflected:a.reflectD||a.fare?.attack,signature:!!a.sig,target:a.q?.n,changes})
 if(events20.length>200)events20.shift()
}
function open20(){
 if(log20.open||mode!=='battle'&&!events20.length)return
 keys={}
 $('#history20').textContent=intel54()+intel55()+guide53()+(squad52?report52():'')+(events20.slice().reverse().map((a,i)=>(events20.length-i)+'   '+a.actor+' · '+a.action+(a.reflected?' ['+a.reflected+']':'')+' → '+a.target+'\n     '+(a.changes.join('   ')||'No HP change')).join('\n\n')||'Waiting for first action…')
 $('#changeB').hidden=drill52>=0||!drill20||demoC>=0||demoD>=0
 $('#changeB').textContent=packB?'Boss drill':'Pack drill'
 $('#exit20').hidden=!drill20&&runE<0
 log20.showModal();$('#history20').scrollTop=0
}
$('#close20').onclick=()=>log20.close()
$('#exit20').onclick=()=>{log20.close();runE>=0?exitE():end20()}
$('#download20').onclick=()=>{
 const link=document.createElement('a');link.download='Ghost-Circuit-Combat-'+Date.now()+'.json'
 link.href=URL.createObjectURL(new Blob([JSON.stringify(events20,null,2)],{type:'application/json'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
$('#practice20').onclick=()=>practice20()
$('#changeB').onclick=()=>{log20.close();practice20(!packB)}
function practice20(pack=false){
 if(mode!=='title'&&!drill20)return
 silence();reset();party=makeParty14();kit=2;boost=0;route='';drill20=true;packB=pack
 if(pack){conflict('',[4,11]);foes[0].count=1;foes[0].g=45}
 else{battle(3);enemy.count=2;enemy.g=48}
 chosen.brk=40;show20()
 ui('FIRST BREAK  /  DRILL','Press B or tap Return Fare on your turn. L opens the log and switches drills.')
}
function end20(){
 drill52=-1;squad52=null;war53=null
 demoD=-1;demoC=-1;drill20=false;active=anim=null;wild=null;title()
}
function result20(){
 if(drill52>=0){
  mode='dead'
  return ui('SQUAD DRILL  /  '+(alive().length?'SIGNAL LOST':'CLEAR'),squad52.shape+' • Review the log or try a different patrol.',['Retry',()=>drillStart52(drill52)],['Next squad',()=>drillStart52((drill52+1)%5)],['Combat log',open20],['Title',end20])
 }
 mode='dead';ui('TRAINING  /  '+(alive().length?'SIGNAL LOST':'CLEAR'),'Practice only. Saves and rewards unchanged.',['Retry',()=>practice20(packB)],['Combat log',open20],['Title',end20])
}
