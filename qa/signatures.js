()=>{
 window.requestAnimationFrame=()=>{};music=voices=fx=false
 const report=[]
 function ok(v,k){if(!v)throw Error(k+' '+mode+' '+$('b').innerText);report.push(k)}
 function next(){for(let k=0;k<500&&!active&&mode==='battle';k++){t+=.05;tick(.05)}}
 for(let i=0;i<8;i++)for(let speed of [false,true])for(let low of [false,true]){
  title();fastC=speed;reduce=low;playC(i)
  const a=anim,f=foes[1],n=a.name+' '+speed+' '+low
  ok(a.p.i===i&&a.len===(low?1.2:i===7?4:2.48)/(speed?2:1)&&chargeB[i]===0,n+' cost')
  ok([f.mark&&f.cut20,a.revived?.hp===Math.ceil(maxLife(0)/2),foes.every(q=>!q.mark&&q.hp<60),!f.g&&a.victim.wardC,!f.g&&team.every(q=>q.hp>maxLife(q.i)*.58),interceptC===a.p&&foes.every(q=>!q.guard&&q.hp<100),a.p.load26===100&&f.g===49&&foes.every(q=>!q.guard&&q.hp<100),foes.every(q=>q.hp===108)&&a.p.evoT===0][i],n+' effect')
  let before=foes.map(q=>q.hp).join()
  confirmC();castC(a.p,f);next()
  ok(mode==='dead'&&events20.length===1&&before===foes.map(q=>q.hp).join(),n+' once')
  end20()
 }
 fastC=reduce=false
 function battleC(i){
  title();start();walk();Object.assign(flags,{atlas:true,kesh:true,senn:true,orra:true,order:[i,...[0,1,2,3,4,5].filter(k=>k!==i)]})
  conflict('',[4,9,11]);next()
  ok(active.i===i&&!readyC(active)&&chargeB[i]===1,'unready '+i)
  chargeB[i]=3;previewC();$('#sigBack').click()
  ok(readyC(active)&&!sigPanel.open,'cancel '+i)
 }
 for(let i=0;i<6;i++){
  battleC(i)
  if(i===1){team[1].hp=0;team[2].poison=2;team[2].hp=5}
  if(i===2)foes.forEach(f=>f.hp=1)
  previewC();confirmC();confirmC()
  let a=anim
  ok(a?.sig&&events20.length===1&&!chargeB[i],'confirm '+i)
  if(i===1)ok(team[1].hp&&!team[2].poison&&team[2].hp>5,'rescue')
  if(i===2){next();ok(mode==='win','victory')}
  if(i===3||i===5){
   anim=null;active=enemy=foes[0];wild=enemy.kind
   let victim=i===3?a.victim:team[1],hp=victim.hp
   act(victim,40,'RIP')
   ok(victim.hp===hp&&(i===3?!victim.wardC:!interceptC&&anim.q===a.p&&anim.d>0),'protection '+i)
  }
 }
 battleC(0)
 conflict('audit',[0,1,2]);next();chargeB[0]=3;switchTo(foes[1])
 const core=chosen;core.hp=core.max=450;core.g=84
 previewC();confirmC()
 ok(anim.d===Math.ceil((94+power(0))*.15)&&!core.cut20&&core.g===34,'shield and protected delay')
 battleC(3)
 conflict('mind4',[74,83,75]);next();chargeB[3]=3;switchTo(foes[1])
 const boss=chosen;boss.hp=boss.max=600;boss.hp=301;boss.anchored=true;foes[0].hp=foes[2].hp=0
 previewC();confirmC();next()
 ok(mode==='talk'&&boss.split15&&boss.anchored&&alive().length===3,'split and anchor')
 battleC(0)
 const old=chosen;previewC();choose(foes.find(f=>f!==old));confirmC()
 ok(!anim&&chargeB[0]===3,'stale target')
 let reserve=reserves[0];chargeB[reserve.i]=3;reserve.hp=44;active=reserve
 ok(!readyC(reserve),'reserve locked')
 title();return report
}
