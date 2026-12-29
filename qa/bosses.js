()=>{
 window.requestAnimationFrame=()=>{};music=voices=fx=false
 let checks=[],runs=[],save=JSON.stringify(localStorage)
 function ok(v,n){if(!v)throw Error(n+' '+mode+' '+$('b').innerText);checks.push(n)}
 function step(){t+=.05;tick(.05)}
 function settle(){for(let n=0;n<220&&anim;n++)step()}
 for(let i=0;i<6;i++)for(let quick of [false,true])for(let low of [false,true]){
  title();reduce=low;fastC=quick;labE();$('#rosterE').children[i].click()
  let label=i+' '+quick+' '+low
  ok(coreE===foes[+!!i]&&runE===i&&indexE===i,label+' setup')
  coreE.count=i===0?2:1;coreE.g=100;team.forEach(u=>u.g=0);step()
  ok(anim.castE&&anim.len===(low?.74:1.95)/(quick?2:1),label+' major')
  let hp=team.map(u=>u.hp).join();settle()
  ok(team.map(u=>u.hp).join()===hp&&events20.length===1,label+' once')
  active=team[0];coreE.hp=1;choose(coreE);use(0);t+=1;tick(.05)
  ok(anim.endE&&anim.p===coreE&&anim.len===(low?.48:2.5)/(quick?2:1),label+' shatter')
  settle()
  ok(downE&&events20.length===2&&mode===(i?'battle':'bossResult'),label+' escorts')
  if(i){
   active=team[0];for(let f of alive())f.hp=1
   active=team.find(u=>u.i===2)||team[0]
   for(let f of alive()){choose(f);active=team[0];use(0);settle()}
   ok(mode==='bossResult'&&events20.length===4,label+' clean finish')
  }
  exitE()
 }
 for(let i=0;i<6;i++){
  enterE(i);let n=coreE.n,old=credits
  team.forEach(u=>u.hp=0);active=coreE;act(team[0],8,'RIP');settle()
  ok(mode==='bossResult'&&credits===old,n+' defeat')
  $('nav button').click();ok(mode==='battle'&&coreE.hp===coreE.max&&team.every(u=>u.hp)&&!downE,n+' retry')
  exitE()
 }
 reduce=true;fastC=false
 for(let i=0;i<6;i++){
  enterE(i);let n=coreE.n,actions=0,kits=kit
  for(let k=0;k<12000;k++){
   if(mode==='talk'){$('nav button').click();continue}
   if(mode!=='battle')break
   step()
   if(!active)continue
   let p=active;actions++
   if(kit&&team.some(u=>!u.hp)){use(2);continue}
   if(i===5&&p.i===3&&p.mp&&coreE.hp&&!coreE.anchored){powers15(p)[0][1]();continue}
   if(i===4&&p.i===2&&p.mp>=2&&coreE.hp&&coreE.count%2&&!coreE.rest&&!used9.has('h1')){invoke13(p,1,2,false);continue}
   let f=alive().find(u=>u!==coreE)||coreE
   if([1,3].includes(i)&&coreE.hp&&coreE.count%2&&[0,4].includes(p.i))f=coreE
   choose(f)
   if(readyC(p)){castC(p,f);continue}
   use(p.mp&&p.i!==3&&(p.i!==1||team.some(u=>maxLife(u.i)-u.hp>33))?1:0)
  }
  runs.push({n,actions,kits:kits-kit,standing:team.filter(u=>u.hp).length,result:mode,enemies:alive().length})
  exitE()
 }
 for(let r of runs)ok(!r.enemies&&r.standing>0&&r.result==='bossResult',r.n+' victory')
 for(let i of [1,3,4,5]){
  enterE(i)
  let f=coreE;f.count=1;f.g=100;team.forEach(u=>u.g=0)
  if(i===1)f.mark=true
  if(i===3)f.pruned=true
  if(i===4)f.rest=true
  if(i===5)f.anchored=true
  let h=team.map(u=>u.hp).join();step()
  ok(anim.castE&&anim.negatedE&&team.map(u=>u.hp).join()===h,f.n+' countered')
  exitE()
 }
 ok(save===JSON.stringify(localStorage),'no practice writes')
 return {checks,runs}
}
