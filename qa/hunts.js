()=>{
 const checks=[],ok=(v,k)=>{if(!v)throw Error(k+' / '+mode+' / '+entryH);checks.push(k)}
 const prior=JSON.stringify(localStorage)
 const click=i=>$('nav').children[i].click()
 title();huntsH()
 for(let i=0;i<14;i++){
  boardH(i>>2);click(i%4)
  ok(mode==='briefH'&&entryH===i,'contract '+i)
  click(0)
  const a=mazeH
  for(const k of a.order){
   const [x,y]=a.seals[k],b=cv.getBoundingClientRect()
   travelH({clientX:b.left+(x*24+24)*b.width/cv.width,clientY:b.top+(y*24+15)*b.height/270})
   while(a.path.length)stepH(...a.path.shift())
   ok(a.x===x&&a.y===y&&mode==='lairH','reachable '+i+' / '+k)
  }
  ok(a.n===3,'seals '+i)
  click(0)
  ok(mode==='introD'&&shotD.index===0,'intro '+i)
  reduce=false
  for(let step=0;step<duetsD[i].length;step++){
   t+=1.3;drawIntroD()
   ok(shotD.index===step&&(i>=12&&step===0||shotD.cue?.[0] instanceof Audio),'voice '+i+'/'+step)
   click(0)
  }
  reduce=true
  const f=enemy
  ok(f.max===Math.round((1820+230*(i>>1)+110*(i%2))*.8),'discount '+i)
  let phase=false,heavy=false,end=false
  for(let k=0;k<8000&&mode==='battle';k++){
   if(anim?.huntCast||anim?.huntRise||anim?.huntEnd){
    if(!heavy&&anim.huntCast||!phase&&anim.huntRise||!end&&anim.huntEnd){
     reduce=false;arena16();fight();huntFX();reduce=true
    }
    if(anim.huntCast)heavy=true
    if(anim.huntRise)phase=true
    if(anim.huntEnd)end=true
   }
   if(active&&team.includes(active)){
    const p=active
    if(!p.i&&forecastH(f).big&&p.mp&&!f.mark)use(1)
    else if(p.i===1&&p.mp&&team.some(u=>u.hp&&u.hp<maxLife(u.i)*.72))use(1)
    else if(p.i===3&&p.mp&&!pulse)use(1)
    else if(chargeB[p.i]===3)castC(p,enemy)
    else if(p.i===(i>>1)&&p.mp>=2)cast24(p)
    else if(kit&&team.some(v=>!v.hp))use(2)
    else use(0)
   }
   t+=.1;tick(.1)
  }
  ok(phase&&end&&heavy,'animations '+i)
  ok(mode==='wonH'&&!awakeH(i),'simulation win '+i)
 }
 closeH();ok(prior===JSON.stringify(localStorage),'practice isolation')
 start();walk();const old=structuredClone(snapshot14())
 huntsH();briefH(11);ok($('nav button').disabled,'recruitment')
 closeH();xp=1400;Object.assign(flags,{orra:true,senn:true,kesh:true,atlas:true,briggs:true,savedG:63,bayStage:3,writ26:1})
 for(let id=0;id<14;id++){
  const i=id>>1
  flags.order=[i];flags[key24(i)]=1|((id%2)<<6);flags[slotB24(i)]=1+id%2
  const location=[zone,X,Y,kit,credits,xp].join()
  huntsH();briefH(id);enterH(id);stepH(9,2);click(2)
  if(!id){
   team.forEach(u=>u.hp=0);kit=0;anim={p:enemy,q:team[0],time:t-3,d:1,len:1,wind:true,sounded:true}
   tick(.01);ok(mode==='lostH'&&!awakeH(id)&&kit===savedKit,'loss');click(0)
   team[0].g=100;tick(.01);click($('nav').children.length-1)
   ok(mode==='hunts'&&kit===savedKit&&!awakeH(id),'withdraw')
   briefH(id);enterH(id);startH()
  }
  enemy.hp=1;team[0].g=100;tick(.01);use(0)
  t+=3;tick(.01);t+=3;tick(.01)
  ok(mode==='wonH'&&awakeH(id)&&read14(0,'.auto').flags['awaken24_'+id],'saved '+id)
  closeH()
  ok(mode==='walk'&&location===[zone,X,Y,kit,credits,xp].join(),'return '+id)
  pending=[roster[4],roster[2]];wild=pending[0];battle(5)
  const p=team[0],u=team[1],e=enemy,b=foes[1]
  p.hp=40;u.hp=id===2||id===13?0:10;u.poison=1;u.g=0;u.mp=1;e.g=b.g=80;e.mark=true;e.hp=e.max=700;e.guard=true
  active=p;cast24(p)
  const effects=[p.mp===2,b.g===55,u.hp===30,p.g===36,u.mp===2,b.hp<b.max&&anim.d===89+power(i),u.hp===80&&u.shieldD===15,pulse>0&&e.g===25,p.hp===72&&p.g===20,u.hp===46&&!u.poison,u.g===18&&!u.poison,anim.hits.length===2&&anim.hits[1][1]===35,p.load26===100,u.hp===45]
  ok(anim.relicName?.startsWith('★')&&effects[id],'awakened '+id)
  leaveFight()
 }
 write14();restore14(read14(0))
 ok(dossiers24.every((_,id)=>awakeH(id)),'all trophies')
 restore14(old);ok(!awakeH(0),'old save')
 localStorage.clear();reset();title()
 return checks
}
