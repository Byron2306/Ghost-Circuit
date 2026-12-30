()=>{
 const checks=[],ok=(v,m)=>{if(!v)throw Error(m+' '+w25?.i+' '+w25?.page+' '+w25?.pos);checks.push(m)}
 const click=i=>{let b=$('nav').children[i];ok(b&&!b.disabled,'button '+i);b.click()}
 const before=JSON.stringify(localStorage)
 title();openW25();drawW25();click(6);drawW25()
 for(let i of [1,2,3,0]){click(i);ok(w25.f.deckW===i,'fitted')}
 click(4)
 function traverse(i){
 click(i)
 let w=w25
 ok(w.map.length===77,'size')
 drawW25()
 const fight=()=>{
 let n=0
 while(w.page==='duel'&&n++<16){
 drawW25()
 let action=intentW25()[0]
 click(w.life<=10?0:w.ram>=3&&w.life<=23?1:action==='Crush'?w.ram>=2?2:3:action==='Leech'?3:w.ram>=3?1:3)
 }
 ok(w.hp>0&&w.trace<100&&n<16,'survived')
 }
 for(let target of 'KA+G'){
 if(target==='A'&&w.read)continue
 let q=[[w.pos,[]]],seen=new Set(),path
 while(q.length){
 let [p,steps]=q.shift()
 if(seen.has(p))continue
 seen.add(p)
 if(w.map[p]===target){path=steps;break}
 for(let d of dirsW25){
 let n=p+d,a=w.map[n]
 if(a&&(target==='+'||a!=='+'||target==='G')&&a!=='#'&&Math.abs(p%11-n%11)<=1&&(a!=='G'||target==='G'))q.push([n,steps.concat(d)])
 }
 }
 ok(path,'reachable '+target)
 for(let d of path){
 if(w.i===5&&w.map[w.pos+d]==='!'&&w.ram>=3)click(4)
 moveW25(d)
 if(w.page==='duel')fight()
 }
 if(target==='K'){
 ok(w.page==='lock','puzzle')
 click($('nav').children.length-2);drawW25();click($('nav').children.length-3)
 for(let n of ['28','122333','4789','24568','136313','412569'][i])click(n-1)
 ok(w.solved,'solved')
 }
 if(target==='A')ok(w.read,'archive')
 }
 ok(w.page==='end'&&w.win,'freed');drawW25();click(0)
 }
 for(let i=0;i<6;i++)traverse(i)
 ok(w25.f.archiveW===63&&w25.f.clearW===63,'all roots')
 click(0);w25.trace=90;w25.pos=5;moveW25(1);ok(!w25.win&&w25.page==='end','trace')
 exitW25();ok(before===JSON.stringify(localStorage),'isolated')
 start();walk();let at=[zone,X,Y].join();credits=240;openW25();click(6);click(3);click(4)
 ok(credits===0,'charged')
 traverse(0);traverse(0);ok(credits===165,'unique')
 exitW25();restore14(read14(0,'.auto'))
 ok(flags.deckW===3&&flags.archiveW===1&&flags.clearW===1&&credits===165&&at===[zone,X,Y].join(),'saved')
 wild=roster[0];battle(5);ok(team.every(p=>p.shieldD>=12),'shield');leaveFight()
 localStorage.clear();reset();title()
 return checks
}
