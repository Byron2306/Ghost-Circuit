()=>{
 let checks=[]
 function ok(test,m){if(!test)throw Error(m+' '+riteF25?.i+' '+riteF25?.page);checks.push(m)}
 function click(i){
 let b=$('nav').children[i];ok(b&&!b.disabled,'button '+i);b.click()
 if(mode==='rite25')drawF25()
 }
 function seal(i,listen=true){
 click(i);let w=riteF25
 ok(cueIndex18.has(key18('ORRA',litanyF25[i][2])),'voice')
 click(0);if(listen)click(0);click([1,2,2,1,2,1][i]);ok(w.bond===listen,'consent');click(0)
 let path=['2012302','0343034','0134','125','013045013243013','032110333011230'][i]
 click(+path[0]);keyF25('u');ok(w.hist.length===1,'undo')
 click($('nav').children.length-2);ok(w.note,'hint')
 for(let k of path)click(+k)
 ok(w.page==='seal','solved');click(1)
 }
 title();let before=JSON.stringify(localStorage)
 openF25();for(let i=0;i<6;i++)seal(i,false)
 click(6);ok($('nav').children[2].disabled,'witness gate');click(0);click(0);click(7)
 ok(before===JSON.stringify(localStorage),'isolated')
 start();walk();openF25();ok(mode==='walk','recruit gate')
 flags.orra=true;let cash=credits,at=[X,Y,zone].join()
 openF25();ok(lead25()===2&&$('nav').children[1].disabled,'locked')
 for(let i of [0,0,1,2,3,4,5])seal(i)
 click(6);click(2);click(0);click(7)
 restore14(read14(0,'.auto'))
 ok(flags.sealF===63&&flags.mercyF===63&&flags.fateF===3&&credits===cash+450&&[X,Y,zone].join()===at,'save')
 distance=ward=0;X=17;Y=17;danger(1);ok(flags.spentF===1&&mode==='walk','passage')
 zone=2;X=36;Y=7;walk();interact();ok(mode==='choice','relay');click(3);ok(route==='hack'&&flags.relay,'absolve')
 walk();wild=roster[0];battle(5);ok(team.every(u=>u.shieldD===14&&u.g>=15),'gift');leaveFight()
 localStorage.clear();reset();title()
 return checks
}
