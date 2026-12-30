()=>{
 const checks=[],ok=(v,s)=>{if(!v)throw Error('Legendary '+s);checks.push(s)}
 const click=k=>{
  const b=forge24.querySelector('[data-forge="'+k+'"]')
  if(!b||b.disabled)throw Error('Unavailable '+k)
  b.click()
 }
 const before=JSON.stringify(localStorage)
 title()
 ok(relicArt.complete&&relicArt.naturalWidth>0,'atlas')
 for(let id=0;id<14;id++){
  const i=id>>1,s=id%2
  open24(i);armory24(i);click('p'+s);click('fit')
  ok(forgeDraft[i]===13+s,'fit '+id)
  click('apply');tick(.01)
  const p=team[0],u=team[1],e=enemy,b=foes[1]
  ok(active===p&&bondB24(p)&&pairB24(p)&&path24(p)===id,'matched '+id)
  const saved=p.relic24;p.relic24=14-s
  ok(!bondB24(p)&&pairB24(p),'cross-path '+id)
  p.relic24=s+1;ok(!bondB24(p),'single '+id);p.relic24=saved
  ok(p.shieldD>=(i===5?36:14),'body '+id)
  if(!i)ok(p.wardC,'afterimage '+id)
  e.hp=e.max=900;e.mark=true;e.g=b.g=90;u.g=0;u.hp=5;u.poison=2
  if(id===9)u.hp=0
  if(id===8){e.hp--;e.guard=true}
  cast24(p)
  const result=[anim.hits.length===2&&anim.hits[1][1]===23,e.muteD,u.wardC,
   alive().every(v=>v.mark)&&anim.d===52+power(i),u.hp===29&&!u.poison,
   anim.hits.length===4&&anim.hits.at(-1)[1]===32,u.g===16&&u.shieldD>=12,
   b.g===68&&e.muteD,anim.d===104+power(i),u.hp===32,interceptC===p,anim.d===122+power(i),anim.hits.at(-1)?.[1]===27,u.g===15]
  ok(result[id],'effect '+id+' '+anim.d)
  ok(events20.at(-1).action.includes(itemB24(i,s)),'log '+id)
  glintB24(anim);exit24();tree24.close()
 }
 ok(JSON.stringify(localStorage)===before,'no test saves')
 start();walk()
 const legacy=structuredClone(snapshot14())
 restore14(legacy)
 ok(!gearB24(0)&&!collectionB24(),'legacy')
 armory24()
 ok(forge24.querySelector('[data-forge=i0]').disabled,'locked')
 click('close')
 for(let i=0;i<7;i++)for(let j=0;j<4;j++){
  const k=stashB24(i,j)
  flags[k]=true
  ok(unlockB24(i,j).ready&&lostB24(k).includes(itemB24(i,j)),'stash '+k)
  delete flags[k]
 }
 flags.kill4=10;ok(unlockB24(0,3).ready,'hunt');delete flags.kill4
 flags.arc22_1=3;ok(unlockB24(1,3).ready,'quest')
 equip[0]=[3,3];ok(unlockB24(0,3).ready,'shop')
 armory24();click('fit');click('h1');click('i1');click('apply')
 ok(read14(0,'.auto').flags.relic24_0===13,'checkpoint')
 write14();restore14(read14(0))
 ok(gearB24(0)===13&&gearB24(1)===2&&equip[0][0]===3,'save round trip')
 armory24();click('clear');click('close');ok(gearB24(0)===13,'cancel')
 for(const m of [3,7,15,16,-1,1.5,'1',true]){
  let bad=false
  try{check14({...legacy,flags:{relic24_0:m}})}catch{bad=true}
  ok(bad,'invalid '+m)
 }
 xp=1100;flags={orra:true,senn:true,kesh:true,atlas:true}
 for(let i=0;i<6;i++){
  flags.order=[i];flags[slotB24(i)]=13
  battle(5)
  const p=team[0],u=team[1]
  ok(p.g===84&&!bondB24(p),'head without skill '+i)
  u.hp=1;active=p;enemy.g=80
  use(1)
  ok([enemy.g===48,u.shieldD>=10,pulse>=1,u.hp===16,u.hp===13,!!anim.hits][i],'base set '+i)
  flags[slotB24(i)]=0
 }
 localStorage.clear();reset();title()
 return checks
}
