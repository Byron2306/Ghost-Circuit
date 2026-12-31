()=>{
 window.requestAnimationFrame=()=>{};music=voices=fx=false
 let checks=[]
 function ok(v,n){if(!v)throw Error(n+' '+mode+' '+$('b').innerText);checks.push(n)}
 function step(){t+=.05;tick(.05)}
 function settle(){for(let n=0;n<160&&anim;n++)step()}
 for(let l of linksD)for(let quick of [false,true])for(let low of [false,true]){
  title();fastC=quick;reduce=low;menuD();$('#listD').children[l.k].click()
  let a=anim,h=foes.map(f=>f.hp).join(),label=l.name+' '+quick+' '+low
  ok(a.link===l&&a.len===(low?1.2:l.k===13?5.4:l.cost===2?2.8:3.4)/(quick?2:1),label+' timing')
  ok(chargeB.every((n,i)=>n===(l.ids.includes(i)?3-l.cost:3)),label+' debit')
  fireD();castD(l);settle()
  ok(mode==='dead'&&events20.length===1&&h===foes.map(f=>f.hp).join(),label+' single resolution')
  end20()
 }
 fastC=reduce=false
 function setupD(l,lead=l.ids[0],missionName='',list=[4,1,11]){
  title();start();walk();Object.assign(flags,{orra:true,senn:true,kesh:true,atlas:true,briggs:l.k>=8,nyr:l.k===14,order:[lead,...l.ids.filter(i=>i!==lead)]})
  conflict(missionName,list)
  for(let u of foes){u.hp=u.max=600;u.g=63;u.count=1}
  active=team[0];chargeB.fill(3);choose(foes[1])
 }
 for(let l of linksD)for(let i of l.ids){
  setupD(l,i)
  let p=active,g=team.slice(1).map(u=>u.g).join(),label=l.name+' / '+p.n
  menuD();inspectD(l);$('#backD').click();fireD()
  ok(p===active&&chargeB.every(n=>n===3)&&!events20.length,label+' cancel')
  menuD();inspectD(l);choose(foes[0]);fireD()
  ok(!anim&&chargeB.every(n=>n===3),label+' retarget')
  choose(foes[1]);menuD();inspectD(l);fireD();fireD()
  if(l.k===11&&p.i===3)g=g.split(',').map((v,j)=>team[j+1].i===6?Math.min(100,+v+55):v).join()
  ok(!active&&p.g===(l.k===11&&p.i===6?55:0)&&g===team.slice(1).map(u=>u.g).join()&&events20.length===1,label+' initiative')
  ok([chosen.cut20,chosen.muteD,!chosen.g,foes.every(f=>f.mark),team.every(u=>u.shieldD===50),chosen.reverseD,domeD,foes.every(f=>f.hp<=472),chosen.mark,team.find(u=>u.i===6)?.load26===100,chosen.muteD,team.some(u=>u.wardC),chosen.hp<=451,!chosen.g,chosen.rewindT===2&&!chosen.g][l.k],label+' effect')
 }
 function forceD(f){
  anim=active=null;for(let u of [...team,...foes])u.g=0
  f.g=100;f.count=1;step()
 }
 setupD(linksD[1]);castD(linksD[1]);forceD(chosen)
 ok(anim.name==='SILENCED'&&!chosen.muteD,'silence consumed')
 setupD(linksD[5]);team.forEach(u=>u.hp=1);castD(linksD[5]);let hp=team[0].hp;forceD(chosen)
 ok(anim.name==='DRAIN REVERSED'&&!chosen.reverseD&&team[0].hp>hp,'convert drain')
 setupD(linksD[4]);castD(linksD[4]);let before=team.map(u=>u.hp).join();forceD(foes[0])
 ok(before===team.map(u=>u.hp).join()&&team.some(u=>u.shieldD<50),'absorb damage')
 setupD(linksD[6]);wild=null;battle(3);active=team[0];chargeB.fill(3);enemy.hp=Math.floor(enemy.max*.44);enemy.count=2
 ok(forecast20(enemy).move==='SALVO','phase cue')
 enemy.max=2000;enemy.hp=820;castD(linksD[6]);anim=active=null;team.forEach(u=>u.g=0);enemy.g=100;before=team.map(u=>u.hp).join();step()
 ok(anim.name==='SALVO / LAST LINE'&&!domeD&&before===team.map(u=>u.hp).join(),'salvo shield')
 anim=active=null;enemy.g=100;enemy.count=2;step()
 ok(anim.name==='SALVO'&&team.every((u,i)=>u.hp<+before.split(',')[i]),'unshielded salvo')
 setupD(linksD[7]);foes.forEach(u=>u.mark=true);castD(linksD[7])
 ok(foes.every(u=>!u.mark&&u.hp<=346),'consume three marks')
 setupD(linksD[7],2,'audit');castD(linksD[7]);ok(anim.d===Math.ceil(anim.hits[0][1]*.15),'audit shield')
 setupD(linksD[7],2,'mind4',[74,83,75]);chosen.hp=301;chosen.anchored=true;castD(linksD[7]);settle()
 ok(mode==='talk'&&foes[1].split15&&foes[1].anchored,'phase anchor')
 setupD(linksD[7]);foes.forEach(f=>f.hp=1);let cr=credits;castD(linksD[7]);settle();let pay=credits;fireD()
 ok(mode==='win'&&pay>cr&&pay===credits,'lethal once')
 title();start();walk();battle(3);active=team[0]
 ok(reasonD(linksD[6]).includes('Recruit'),'missing')
 chargeB.fill(3);team[1].hp=0;ok(reasonD(linksD[0]).includes('Revive'),'down')
 team[1].hp=3;chargeB[1]=1;ok(reasonD(linksD[0]).includes('needs'),'short')
 setupD(linksD[3]);ok(reasonD(linksD[2]).includes('reserve'),'reserve')
 title();return checks
}
