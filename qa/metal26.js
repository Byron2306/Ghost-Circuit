()=>{
 let checks=[]
 function ok(v,m){if(!v)throw Error(m+' '+mode);checks.push(m)}
 function click(j=0){let b=$('nav').children[j];ok(b&&!b.disabled,'button '+j);b.click()}
 function read(){for(let j=0;j<12&&mode==='talk';j++)click()}
 title();start();read();walk()
 const old=structuredClone(snapshot14());old.equip.length=6
 ok(check14(old).equip.length===8,'migration')
 Object.assign(flags,{briggs:true,bayStage:3,chapter2:true,writ26:1,orra:true,senn:true,kesh:true,atlas:true,order:[6,5,0,1]})
 changeLead25(6);open25();drawField25();support25()
 ok(flags.ready25===7,'dismantle')
 open22();drawDeck22();click(9);drawDeck22();click();read();click(1);read();click(1);read()
 ok(done22(6)&&[0,1,2,3].every(j=>unlockB24(6,j).ready),'Nine Minutes')
 click(2);leave22()
 for(let side of [0,1]){
  xp=1400;flags.spec24_6=47+64*side;flags.relic24_6=13+side
  checkpoint14(true);restore14(read14(0,'.auto'))
  ok(lead25()===6&&done22(6),'save')
  wild=roster[0];battle(5);enemy.hp=enemy.max=800
  let p=team[0];ok(p.i===6&&bondB24(p)&&!post26,'front')
  if(!side)ok(enemy.mark&&!flags.ready25,'pins')
  active=p;commands(p);click(1);click(0);ok(p.load26===50&&enemy.hp<800,'ram')
  anim=null;active=p;commands(p);click(1);click(2)
  ok(p.load26===100&&(side?team[1].shieldD>=30:p.shieldD===36),'rebuild')
  anim=null;active=p;choose(enemy);cast24(p);ok(anim&&path24(p)===12+side,'special')
  anim=null;active=p;chargeB.fill(3);enemy.guard=true;choose(enemy)
  ok(castC(p,enemy)&&!enemy.guard&&chargeB[6]===0,'signature')
  anim=null;walk()
 }
 localStorage.clear();reset();title();return checks
}
