()=>{
 let checks=[]
 const ok=(v,msg)=>{if(!v)throw Error(msg+' '+psy25?.i+' '+psy25?.page+' '+psy25?.state);checks.push(msg)}
 const click=i=>{let b=$('nav').children[i];ok(b&&!b.disabled,'button '+i);b.click();if(mode==='psy25')drawP25()}
 title()
 const prior=JSON.stringify(localStorage)
 openP25();click(6);click(0)
 const solutions=['rlDDlllu','luluulrddrr','urUrddlddlrU','ulUrrrlDdrruld','lldddrrrrrdldUU','rddrrrurrruurrLL']
 function solve(i,choice){
 click(i);click(0)
 let w=psy25,d=w.d
 ok(w.b.length===35&&d.length===13,'shape')
 let h=routeP25(w)
 ok(h&&h[1]===solutions[i].length,'hint')
 click(6);click(4);click(4);click(7)
 for(let k of solutions[i]){
 if(k===k.toUpperCase())click(4)
 click('urdl'.indexOf(k.toLowerCase()))
 if(w.page==='recall')click(0)
 }
 ok(w.page==='question','arrived')
 click((d[9]+1)%3);ok(w.page==='false','false');click(0)
 click(d[9])
 if(i%2){
 ok(w.page==='knot','intrusion')
 if(i===3){click(0);ok(w.nodes.join()==='0,0,0,0','unsafe')}
 for(let n of ({1:'12',3:'2412342',5:'1123'})[i])click(n-1)
 }
 ok(w.page==='choice','suggestion')
 click(choice)
 ok(w.page==='end'&&(w.f.hushP>>i&1)===choice,'choice')
 if(w.f.heardP===63){click(0);ok(w.page==='coda','coda')}
 click(0)
 }
 for(let i=0;i<6;i++)solve(i,i%2)
 click(7);ok(JSON.stringify(localStorage)===prior,'isolation')
 start();walk();openP25();ok(mode==='walk','recruit gate')
 flags.senn=true;flags.clearW=1;let at=[zone,X,Y].join()
 openP25();ok(lead25()===3&&$('nav').children[1].disabled,'lead + locks')
 solve(0,0);click(8);click(2);click(7)
 restore14(read14(0,'.auto'))
 ok(flags.heardP===1&&flags.orderP===3&&[zone,X,Y].join()===at,'persist')
 wild=roster[0];battle(5);ok(team[0].g===87&&team.every(u=>u.shieldD>=12),'stacked rewards');ok(!flags.orderP&&(foes[2]||foes[0]).cut20,'interrupt');leaveFight()
 openP25();solve(0,1);click(7)
 wild=roster[0];battle(5);ok(pulse===1&&!foes.some(f=>f.cut20),'veil no repeat');leaveFight()
 localStorage.clear();reset();title()
 return checks
}
