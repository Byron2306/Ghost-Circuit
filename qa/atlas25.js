()=>{
 let checks=[]
 const ok=(v,m)=>{if(!v)throw Error(m+' '+siege25?.i+' '+siege25?.page+' '+siege25?.s?.p);checks.push(m)}
 const click=i=>{let b=$('nav').children[i];ok(b&&!b.disabled,'button '+i);b.click();if(mode==='siege25')drawA25()}
 const paths=["ssdwwjddrddddwsdd","dlwdlddddrddd","dlwdwdldraslssddrdlswdddws","dwwddddsswrddsswwrkwwd","wkrwkddrjdddddrkarjsjsssrjdddd","wksdrlwdlddddlslwrdskwwrddsswww"]
 function solve(i){
 let w=siege25
 click(i)
 while(w.page==='story')click(0)
 ok(w.s.b.length===54&&w.s.hp===100,'deployed')
 click(9);click(0)
 for(let k of paths[i]){
 let turn=w.s.turn
 keyA25(k);drawA25()
 ok(w.s.turn===turn+Number(!'jl'.includes(k)),'command '+k)
 if(w.page==='jack'){
 click(0);ok(w.load[0]===48,'tilt lock')
 click(1);click(0);click(1);ok(w.load[0]===24,'pin lock')
 click(2);click(1);click(0);click(3);click(0)
 }
 }
 ok(w.page==='story'&&w.after&&w.star&&w.s.hp>0,'cleared at par')
 while(w.page==='story')click(0)
 click(2)
 }
 title();const prior=JSON.stringify(localStorage)
 openA25();click(6);click(0)
 let w=siege25
 click(0);click(2);let startState=JSON.stringify(w.s)
 keyA25('a');ok(!w.s.turn,'boundary')
 keyA25('d');keyA25('u');ok(JSON.stringify(w.s)===startState,'undo')
 w.s.heat=10;keyA25('d');ok(!w.s.turn,'overheat')
 keyA25('r');ok(!w.s.heat,'vent')
 click(10);click(11)
 click(4);click(2);w.s.hp=1;keyA25('w')
 if(w.page==='field')keyA25('w')
 if(w.page==='field')keyA25('s')
 ok(w.page==='loss','loss')
 click(0);ok(w.s.hp===1,'loss recovery');click(11)
 for(let i=0;i<6;i++)solve(i)
 ok(w.f.medalA===63&&w.f.warA===63,'all medals')
 click(8);click(0);click(1)
 ok(prior===JSON.stringify(localStorage),'sim isolated')
 start();walk();openA25();ok(mode==='walk','recruit gate')
 Object.assign(flags,{atlas:true,kesh:true,order:[0,1,4,5]})
 const at=[zone,X,Y].join(),cash=credits
 openA25();ok(lead25()===5&&$('nav').children[1].disabled,'lead and lock')
 for(let i of [0,0,1,2,3,4,5])solve(i)
 click(8);click(1);click(1)
 restore14(read14(0,'.auto'))
 ok(credits===cash+450&&flags.recordA===2&&flags.medalA===63&&at===[zone,X,Y].join(),'persist once')
 wild=roster[0];battle(5)
 ok(team.filter(p=>p.i>=4&&p.shieldD===18).length===2,'pair shield');leaveFight()
 localStorage.clear();reset();title()
 return checks
}
