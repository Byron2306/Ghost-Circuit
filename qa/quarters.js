()=>{
 window.requestAnimationFrame=()=>{};music=voices=fx=false
 let checks=[]
 function ok(v,s){if(!v)throw Error(s+' '+mode+' '+$('b').innerText);checks.push(s)}
 function click(n=0){let b=$('nav').children[n];if(!b||b.disabled)throw Error('button '+n+' '+$('b').innerText);b.click()}
 function read(){for(let j=0;j<15&&mode==='talk';j++)click()}
 function chess(){
  ok(mode==='chess22'&&$('nav').children[4].disabled,'need both clues')
  click(0);click();click(2);click(1);click(2);click();click(1);read()
  ok(flags.bond22_4,'challenge succeeds after a mistake')
 }
 let before=JSON.stringify(localStorage)
 title();$('#open22').click();chess();click(1);click(3);click(8)
 ok(mode==='title'&&before===JSON.stringify(localStorage),'preview leaves storage alone')
 for(let j of [0,1]){
  start();read();walk();open22()
  ok($('nav').children[5].disabled&&$('nav').children[6].disabled,'missing Atlas')
  for(let i of j?[5,4,3,2,1,0]:[0,1,2,3,4,5]){
   if(i>1)flags[['','','orra','senn','kesh','atlas'][i]]=true
   deck22();click(i);click();read()
   let d=read14(0,'.auto')
   ok(d?.flags['arc22_'+i]===1,'resume puzzle '+i)
   restore14(d);open22();click(i);click((arcs22[i][6]+1)%3)
   ok(flags['arc22_'+i]===1,'retry '+i)
   click(arcs22[i][6]);read();click(j);read()
   ok(done22(i)&&flags['kept22_'+i]===j,'keeps decision '+i+' '+j)
   click(2)
  }
  click(6);chess();click(3);Object.assign(flags,{briggs:true,savedG:63,bayStage:3,writ26:1,arc22_6:3,kept22_6:1});deck22()
  for(let k of order22){
   click(7);click(order22.indexOf(k))
   if(k!==4){click();read()}
   ok(bonus22(k),'enabled '+k)
   click(1);ok(!bonus22(k),'disabled '+k)
   click(1);click(3)
  }
  let orig=[X,Y,zone].join()
  click(8);restore14(read14(0,'.auto'))
  ok([X,Y,zone].join()===orig&&order22.every(k=>bonus22(k)),'position and perks restored')
  for(let k of order22){
   let l=linksD[k];flags.order=l.ids.slice();battle(3)
   let [a,b]=team
   ok(a.g===83&&b.g===71,'initiative '+k)
   a.hp=b.hp=10;a.mp=b.mp=0;active=a;chargeB.fill(3);choose(enemy);enemy.g=49;team.forEach(u=>u.poison=1)
   ok(castD(l),'cast '+k)
   ok(k>=8?a.shieldD===20&&b.shieldD===20:[enemy.mark,enemy.g===29,a.shieldD===18&&b.shieldD===18,a.mp===1&&b.mp===1,team.every(u=>!u.poison&&u.shieldD===50),a.hp===Math.min(maxLife(a.i),30+Math.ceil(anim.d*.42))][k],'bonus '+k)
   anim=null;walk()
  }
 }
 start();read();zone=11;X=10;Y=7;flags.rescued=true;walk();interact();ok(mode==='deck22','physical entrance')
 leave22();ok(zone===11&&X===10&&Y===7,'lounge return')
 return checks
}
