()=>{
 const checks=[]
 const ok=(test,label)=>{if(!test)throw Error(label);checks.push(label)}
 const click=k=>{const b=tree24.querySelector('[data-key="'+k+'"]');if(!b||b.disabled)throw Error('Disabled '+k);b.click()}
 const before=JSON.stringify(localStorage)
 title()
 for(let id=0;id<12;id++){
  const i=id>>1
  open24(i)
  click('s'+(id%2))
  click('reset')
  for(const j of [0,2,4,5,1])click('n'+j)
  ok(spent24(draft24[i])===5&&valid24(draft24[i],1100),'right branch '+id)
  click('go')
  const p=team[0]
  tick(.02)
  ok(active===p&&path24(p)===id,'initiative '+id)
  const q=team[1],e=enemy
  q.hp=1;q.poison=2;q.mp=0
  if(id===4||id===6)q.hp=0
  if(id===0||id===8)e.hp=1
  e.g=70;e.guard=true;e.mark=true
  const hp=e.hp
  options24(p)[0][1]()
  ok(anim.specFX===id&&events20.at(-1).action===anim.name,'record '+id)
  const result=[p.mp===3&&p.g===65,foes[1].mark&&e.g===32,q.shieldD===36&&q.mp===1,q.hp===1&&anim.hits.length===3,q.hp===40&&q.shieldD===22,e.mark&&hp-e.hp>=89,q.hp===34&&!q.poison,p.g===25&&e.g===10,p.g===100&&p.mp===2,q.shieldD===18&&!q.poison,q.shieldD===45&&pulse===2,anim.hits.length===3&&!e.guard]
  ok(result[id],'technique '+id)
  fx24(anim)
  exit24();click('reset');click('auto');click('go')
  ok(has24(team[0],id,8),'left branch '+id)
  for(let j=0;j<5000&&lab24;j++){
   if(active&&team.includes(active)){
    if(active===team[0]&&active.mp>=2)cast24(active)
    else use(0)
   }
   t+=.1;tick(.1)
  }
  ok(!lab24&&tree24.open&&mode==='title','return '+id)
  click('close')
 }
 ok(before===JSON.stringify(localStorage),'no simulation writes')
 ok([0,199,200,400,700,1100].map(points24).join()==='1,1,2,3,4,5','progression')
 ok(![2,9,17,33,63,64,128,-1,'1',true].some(m=>valid24(m,1100))&&!valid24(3,0),'bad nodes')
 start();walk()
 const legacy=structuredClone(snapshot14())
 restore14(legacy);crew();open24()
 ok(!draft24.some(Boolean)&&tree24.querySelector('[data-key=h5]').disabled,'legacy save + recruitment')
 click('n0');click('h1');click('s1');click('n0');click('go')
 const d=read14(0,'.auto')
 ok(d.flags.spec24_0===1&&d.flags.spec24_1===65,'auto checkpoint')
 restore14(d);open24();click('s1');click('close')
 ok(mask24(0)===1,'discard draft')
 xp=1100;open24();click('s1');click('auto');click('go');write14()
 restore14(read14(0))
 ok(mask24(0)===111&&mask24(1)===65,'manual save')
 let rejected=false
 try{check14({...d,flags:{...d.flags,spec24_0:33}})}catch{rejected=true}
 ok(rejected,'corrupt save')
 localStorage.clear();reset();title()
 return checks
}
