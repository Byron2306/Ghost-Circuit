()=>{
 let checks=[]
 const ok=(v,m)=>{if(!v)throw Error(m+' '+hiveK25?.i+' '+hiveK25?.page+' '+JSON.stringify(hiveK25?.s));checks.push(m)}
 const click=i=>{let b=$('nav').children[i];ok(b&&!b.disabled,'button '+i);b.click();if(mode==='hive25')drawK25()}
 const paths=['dswdqdss','qssqdwdds','dsdwdqsasadd','ssdqwdwdss','dsdwdasasqadqdd','dddasaasddd']
 const answers=['12132','112222333','124','2314354','3','11222']
 function solve(i){
 click(i);let w=hiveK25
 ok(w.d.nodes.length===12,'shape')
 click(0);click(4);click(4);ok(w.forecast,'pulse');click(4)
 for(let k of paths[i]){
 ok(w.page==='walk','ready')
 click('wdsa'.includes(k)?'wdsa'.indexOf(k):5)
 if(w.page==='organ'){
 let m=$('nav').children.length
 click(m-2);ok(w.hint,'hint');click(m-3)
 if(i===4){click(0);ok(w.page==='organ','reject')}
 for(let n of answers[i])click(n-1)
 ok(w.s.solved,'puzzle')
 }
 if(w.page==='husk')click(0)
 }
 ok(w.page==='won'&&w.s.hp>=2&&w.s.husk,'extracted')
 click(1)
 }
 title();let before=JSON.stringify(localStorage)
 openK25();click(6);click(0)
 click(0);click(0);click(4);click(5);click(1);click(6);click(6)
 ok(hiveK25.s.p===0&&hiveK25.s.moult===2,'undo')
 hiveK25.s.hp=1;hiveK25.s.tick=2;click(1);click(1)
 ok(hiveK25.page==='lost','lost');click(0);ok(hiveK25.s.hp===1,'revive');click(8)
 for(let i=0;i<6;i++)solve(i)
 for(let j=0;j<3;j++){click(8);click(j);ok(hiveK25.f.fateK===j+1,'ending');click(0)}
 click(7);ok(before===JSON.stringify(localStorage),'isolated')
 start();walk();openK25();ok(mode==='walk','gate')
 flags.kesh=true;let cash=credits,at=[X,Y,zone].join()
 openK25();ok(lead25()===4&&$('nav').children[1].disabled,'chapter lock')
 for(let i of [0,0,1,2,3,4,5])solve(i)
 click(8);click(2);click(1)
 restore14(read14(0,'.auto'))
 ok(flags.bloomK===63&&flags.huskK===63&&flags.fateK===3&&credits===cash+360&&[X,Y,zone].join()===at,'saved once')
 wild=roster[0];battle(5);ok(foes[0].mark&&team[0].g===81&&team.every(p=>p.shieldD===8),'ambush');leaveFight()
 localStorage.clear();reset();title()
 return checks
}
