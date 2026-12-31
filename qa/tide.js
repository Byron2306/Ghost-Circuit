()=>{
 let passed=[]
 function ok(b,n){if(!b)throw Error(n);passed.push(n)}
 function press(i=0){let b=$('nav').children[i];if(!b||b.disabled)throw Error('locked '+i+' '+$('b').innerText);b.click()}
 title();open27();press(6)
 for(let n=0;n<auctionT.length;n++){ok(op27.n===n,'rehearsal '+n);draw27();press()}
 ok(op27.sim&&!op27.f.nyr,'no save');close27()
 start();walk();cityDock(4)
 let old=structuredClone(snapshot14());old.equip.length=7
 ok(check14(old).equip.length===8,'seven to eight')
 open27();press(6)
 for(let n=0;n<30&&op27.n<auctionT.length;n++){draw27();press()}
 ok(flags.nyr&&squad()[0].i===7,'recruit')
 close27();crewMenuT();menuDraw();geneT();press(members().filter(p=>[0,2,3,4,6].includes(p.i)).length+2)
 restore14(read14(0,'.auto'))
 ok(flags.geneT0===2&&squad()[0].i===7,'restore')
 changeLead25(7);open25();drawField25();support25()
 ok(flags.ready25===8,'field')
 open22();cabin22(7);drawDeck22();press()
 for(let i=0;i<10&&mode==='talk';i++){scene();press()}
 press(1);press();press(0);press()
 ok(done22(7),'castle')
 leave22()
 for(let side of [0,1]){
  xp=1200;flags.spec24_7=47+side*64;flags.relic24_7=13+side
  checkpoint14(true);restore14(read14(0,'.auto'))
  wild=roster[5];battle(5);enemy.hp=enemy.max=600
  let p=team[0];ok(bondB24(p),'gear '+side)
  if(!side)ok(enemy.colonyT===2,'seed')
  for(let i of [1,2]){
   active=p;commands(p);press(1);press(1);fight();effectsT(anim)
   ok(enemy.rewindT===i,'devolution '+i);anim=null
  }
  active=p;p.mp=3;cast24(p);fx24(anim);ok(anim.specFX===14+side,'path '+side)
  reset();party=makeParty14();flags={nyr:true,order:[7]}
 }
 reset();title();playC(7);drawSigC(anim);bannerC(anim,.18);ok(anim.hits.every(a=>Number.isFinite(a[1])),'limit')
 reset();title();playD(14);drawSigC(anim);bannerD(anim.link,.18);ok(anim.q.rewindT===2,'duet')
 localStorage.clear();reset();title();return passed
}
