()=>{
 let checks=[]
 const ok=(v,m)=>{if(!v)throw Error(m+' '+medG25?.i+' '+medG25?.page);checks.push(m)}
 function click(j){
 let b=$('nav').children[j]
 ok(b&&!b.disabled,'button '+j);b.click()
 if(mode==='med25')drawG25()
 }
 const triage=['010212112121','0011110222220102','0022221111120201','012110210201121112','020011122122220101','11222221001211020102']
 const threads=['1223303321','00033332111','0010333222','3322101211030','301100332322','12332112110003']
 function play(i,hints=false){
 click(i);let w=medG25,d=callsG25[i]
 ok(cueIndex18.has(key18('BIT',d[4]))||reels17.BIT[1].some(row=>row[2]===d[4]),'cue')
 click(0)
 if(hints)click(7)
 for(let [j,k] of triage[i].match(/../g)){
 click(+j);click(k==='0'?5:2+Number(k))
 }
 ok(w.page==='banter'&&w.hist.at(-1).left===0,'stabilised')
 click(0)
 if(hints){click(5);click(+threads[i][0]);keyG25('u');ok(w.trail.length===1,'unpick')}
 for(let k of threads[i])click(+k)
 ok(w.page==='win'&&w.clean!==hints,'survived')
 click(1)
 }
 title();let before=JSON.stringify(localStorage)
 openG25();click(0);click(0);click(4);click(4);click(4)
 ok(medG25.page==='lost','flatline');click(0);ok(medG25.hist.at(-1).hp[0]===1,'rewind');click(9)
 for(let i=0;i<6;i++)play(i,true)
 ok(!medG25.f.goldG,'assisted');click(7);ok(before===JSON.stringify(localStorage),'practice')
 start();walk();let cash=kit
 openG25();ok(lead25()===1&&$('nav').children[1].disabled,'lock')
 for(let i of [0,0,1,2,3,4,5])play(i)
 click(6);for(let j=0;j<5;j++){ok(medG25.line===j,'radio');click(0)}
 click(7);restore14(read14(0,'.auto'))
 ok(flags.savedG===63&&flags.goldG===63&&kit===cash+6&&patchG25()===40,'save')
 wild=roster[0];battle(5);active=team.find(p=>p.i===1)
 for(let p of team)p.hp=10
 use(1);ok(team[0].hp===50&&anim.d===-40,'upgraded patch');leaveFight()
 localStorage.clear();reset();title()
 return checks
}
