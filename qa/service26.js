()=>{
 const checks=[]
 function ok(v,l){if(!v)throw Error(l+' '+mode);checks.push(l)}
 function pick(j=0){const b=$('nav').children[j];if(!b||b.disabled)throw Error('locked '+j);b.click()}
 function read(){for(let i=0;i<20&&mode==='talk';i++)pick()}
 title();preview10();pick(4);read()
 ok(zone===11&&bank14(flags)===1&&flags.chapter2&&!flags.briggs,'distress quick start')
 receiver();read();ok(mode==='bay26'&&bay26.receiver&&!bay26.sim,'receiver')
 leave26();ok(mode==='walk'&&!flags.briggs,'can prepare')
 receiver();read();ok(mode==='bay26','rejoin')
 leave26();start();read();walk()
 const old=structuredClone(snapshot14())
 for(let stage=1;stage<=3;stage++){
  const d=structuredClone(old)
  Object.assign(d.flags,{savedG:63,bayStage:stage},stage===3?{briggs:true,writ26:2}:{})
  restore14(d);enter26()
  ok(bay26.phase===stage&&!$('nav').children[0].disabled,'legacy stage '+stage)
  leave26()
 }
 restore14(old);flags.savedG=63;enter26();ok($('nav').children[0].disabled,'no early recruitment');leave26()
 Object.assign(flags,{chapter2:true,briggs:true,writ26:1,bayStage:3,atlas:true,kesh:true,orra:true})
 openG25();pick(8);drawG25();pick(2);pick(1);pick(6);read()
 for(let j=0;j<5;j++){drawG25();pick()}
 pick(7)
 for(let n=0;n<=6;n++){
  flags.savedG=(1<<n)-1;checkpoint14(true);restore14(read14(0,'.auto'))
  ok(keep26(flags)===50+n*5,'retention '+n)
  for(let front of [false,true]){
   flags.order=front?[6,0,1,2]:[0,1,2,5]
   wild=roster[0];battle(5);enemy.hp=enemy.max=5000
   let p=team[0],load=()=>front?p.load26:post26.load
   ok(load()===100,'start '+n)
   for(let i=0;i<cycles26(flags);i++){
    const prev=load();active=p;p.mp=3;anim=null
    if(front)rigMenu26(p);else{post26.wait=false;order26()}
    pick(i%2)
    ok(load()===Math.floor(prev*(50+n*5)/50)/2,'load '+i)
   }
   ok(load()<25,'wear limit')
   active=p;anim=null;p.mp=3
   if(front)rigMenu26(p);else{post26.wait=false;order26()}
   ok($('nav').children[0].disabled&&$('nav').children[1].disabled,'locked')
   pick(2);ok(load()===100,'rebuild')
   anim=null;walk()
  }
 }
 ok(cycles26({})===3&&cycles26(flags)===7,'service life')
 enter26();pick(1);draw26();pick(1);draw26();pick(6);pick();pick(3)
 localStorage.clear();reset();title();return checks
}
