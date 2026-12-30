()=>{
 let checks=[]
 function ok(v,m){if(!v)throw Error(m+' '+mode+' '+bay26?.page);checks.push(m)}
 function click(k=0){
 let btn=$('nav').children[k];ok(btn&&!btn.disabled,'action '+k)
 btn.click();if(mode==='bay26')draw26()
 }
 function next(n){while(n--)click()}
 function rescue(){
 next(9);ok(bay26.page==='floor','plant')
 click(8);ok(bay26.note.startsWith('Next'),'hint')
 click(0);key26('u');ok(bay26.hist.length===1,'undo')
 for(let k of '0030332334112500116')click(+k)
 ok(bay26.page==='clear'&&bay26.hist.at(-1).load===12.5,'safe')
 }
 function duel(){
 next(6);ok(bay26.page==='duel','press')
 for(let k of '1203101')click(+k)
 ok(bay26.phase===2&&!bay26.armour,'victory')
 }
 function join(k){
 next(6);click(k);ok(bay26.f.briggs&&bay26.f.writ26===k+1,'signed')
 click(1);next(4);ok(bay26.page==='hub','bunk');click(3)
 }
 title();let before=JSON.stringify(localStorage)
 enter26();rescue();duel();join(0)
 ok(mode==='title'&&before===JSON.stringify(localStorage),'isolated')
 start();walk();enter26();ok($('nav').children[0].disabled,'locked');click(2)
 flags.savedG=63;openG25();click(6);next(4);click(2)
 rescue();click(1);click(2);ok(mode==='med25','clinic return')
 restore14(read14(0,'.auto'));ok(flags.bayStage===1&&!flags.briggs,'saved press')
 enter26();duel();click(1);click(2)
 restore14(read14(0,'.auto'));ok(flags.bayStage===2&&!flags.briggs,'saved testimony')
 enter26();join(1);restore14(read14(0,'.auto'))
 ok(flags.briggs&&flags.writ26===2,'saved recruit')
 open22();click(10);click(3);ok(mode==='deck22','quarters');leave22()
 flags.senn=flags.orra=flags.atlas=true;wild=roster[0];battle(5);enemy.hp=enemy.max=800
 function call(k){
 active=team[0];commands(active)
 let b=Array.from($('nav').children).find(b=>b.textContent.includes('Briggs'))
 ok(b&&!b.disabled,'crew command');b.click();click(k)
 ok(anim.rig===k&&events20.at(-1).actor==='BRIGGS','log')
 motion();anim=null;active=team[1];ok(!options26()[0][1],'cooldown')
 use(0);anim=null
 }
 enemy.guard=true;call(0);ok(!enemy.guard&&enemy.hp<690&&post26.load===50,'ram')
 call(1);ok(team.every(p=>p.shieldD===18)&&post26.load===25,'brace')
 call(0);ok(post26.load===12.5,'fatigue')
 call(2);ok(post26.load===100,'rebuild')
 leaveFight();localStorage.clear();reset();title()
 return checks
}
