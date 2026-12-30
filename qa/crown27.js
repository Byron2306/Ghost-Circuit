()=>{
 let checks=[]
 const ok=(v,msg)=>{if(!v)throw Error(msg+' '+mode+' '+op27?.page);checks.push(msg)}
 function click(j){let b=$('nav').children[j];if(!b||b.disabled)throw Error('locked '+j+' '+$('b').innerText);b.click()}
 function solve(j){
  let w=op27,g=w.goal
  let seq=[[[0,1,2],[1],[0]][w.shift],g,g.slice().reverse(),g,g.map((a,k)=>(a+2*k)%3),[0,1,2],g][j]
  for(let k of seq){if(w.page!=='lock')break;draw27();click(k)}
  ok(w.page==='floor'&&has27(j),'challenge '+j)
 }
 function route(tx,ty){
  let w=op27,{x,y,turn}=w,queue=[[x,y,'']],seen=new Set(),route
  for(let [a,b,s] of queue){
   if(a===tx&&b===ty){route=s;break}
   let id=[a,b,s.length%12].join()
   if(seen.has(id))continue
   seen.add(id);w.turn=turn+s.length+1
   let {rays}=security27()
   for(let [j,[dx,dy]] of delta27.entries()){
    let u=a+dx,v=b+dy
    if(!wall27(u,v)&&!rays.has(u+v*13))queue.push([u,v,s+j])
   }
  }
  w.turn=turn
  ok(route!=null,'path '+w.i+'/'+w.lead+' from '+x+','+y+' to '+tx+','+ty)
  for(let k of route)step27(+k)
 }
 title();let before=JSON.stringify(localStorage)
 for(let i=0;i<3;i++)for(let j=0;j<7;j++){
  open27();draw27();click(i);draw27();click(0);draw27();click(j);solve(j);draw27()
  route(6,3);click(5);click((j+1)%7);solve((j+1)%7)
  route(11,1);route(1,7)
  ok(op27.proof&&op27.page==='verdict'&&!op27.scans,'zero alarm')
  click(j%2);ok(op27.cash===(j%2?480:580),'payout');click(2);draw27();ok(op27.page==='file','evidence');click(0);click(0);click(5)
 }
 ok(JSON.stringify(localStorage)===before,'isolated')
 start();walk();cityDock(4);open27();click(1);click(0)
 ok($('nav').children[6].disabled,'unrecruited')
 click(1);click(0);ok(flags.heat27===1,'failed triage')
 board27();den27();let money=credits;click(1);click(2)
 ok(credits===money-100&&flags.pass27&&flags.coat27,'market')
 click(3);click(2);click(0);click(1);click(5)
 ok(!flags.pass27&&op27.page==='floor','pass')
 alert27(flags,5);draw27();ok(security27().eyes.some(u=>u.kind===3),'hunter')
 board27();den27();click(0);click(0);click(0);ok(!flags.heat27,'cool')
 board27();click(0);click(0);click(0);solve(0)
 route(11,1);route(1,7);click(1);click(1)
 restore14(read14(0,'.auto'))
 ok(done27(flags,0)===2&&flags.route27_0===1&&flags.coat27,'restore')
 cityDock(6,36,35);interact();ok(mode==='crown27'&&op27.page==='den','physical den');close27()
 cityDock(2,36,35);interact();ok(mode==='crown27'&&op27.page==='contact','physical contact');close27()
 flags.coat27=0;flags.heat27=0;ward=0;X=30;Y=30;streetArt27(-480,-590);X++;streetArt27(-480,-590)
 ok(flags.heat27===1,'street alert')
 open27();op27.i=1;select27(false);click(0);solve(0)
 for(let k=0;k<3;k++){op27.x=4;op27.y=4;op27.turn=0;step27(4)}
 ok(op27.page==='caught','extraction failure');click(0);ok(op27.page==='pick','retry')
 close27();localStorage.clear();reset();title();return checks
}
