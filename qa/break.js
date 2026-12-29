()=>{
 window.requestAnimationFrame=()=>{};music=voices=fx=false
 let report=[]
 function ok(v,label){if(!v)throw Error(label+' '+mode+' '+$('b').innerText);report.push(label)}
 function frameB(){t+=.05;tick(.05)}
 function turn(){for(let i=0;i<2000&&mode==='battle'&&!active;i++)frameB()}
 function press(i=0){$('nav').children[i].click()}
 title();practice20();turn()
 let [v,b]=team,f=chosen,g=b.g,h=f.hp
 previewB();$('#backB').click();ok(active===v&&chargeB.slice(0,2).join()==='2,2'&&b.g===g&&f.hp===h,'cancel free')
 previewB();confirmB();confirmB()
 ok(!active&&v.g===0&&b.g===g&&chargeB.slice(0,2).join()==='0,0'&&h-f.hp===108&&f.cut20&&events20.length===1,'Vex leads one redirect')
 turn()
 ok(active===b&&f.recoverB&&!f.cut20&&f.brk===0&&events20.filter(a=>a.action==='INTERRUPTED').length===1,'single interrupt, Bit keeps turn')
 let hp=team.reduce((s,p)=>s+p.hp,0)
 use(0);turn()
 ok(f.brk===0&&chargeB[1]===1,'recovery protected')
 for(let i=0;i<8&&f.recoverB;i++){use(0);turn()}
 ok(!f.recoverB&&team.reduce((s,p)=>s+p.hp,0)<hp,'enemy acted after Break')
 practice20(true);turn();let left=foes[0],right=foes[1];switchTo(right);use(0);turn()
 ok(left.brk===40&&right.brk===25&&active.i===1,'per-enemy meter')
 switchTo(left);let keep=team[0].g;previewB();confirmB()
 ok(team[0].g===keep&&events20.at(-1).actor==='VEX + BIT'&&events20.at(-1).reflected==='SMASH','Bit leads redirect')
 practice20();turn();team[1].hp=0;previewB()
 ok(!offerB&&$('#fireB').hidden&&availabilityB()==='Revive BIT','KO blocks combo')
 farePanel.close();end20()
 start();walk();flags.atlas=flags.kesh=flags.senn=flags.orra=true;flags.order=[0,2,3,4,5,1];battle(3);turn()
 ok(availabilityB()==='Bit in reserve','reserve excluded')
 start();walk();battle(3);turn();use(1);turn()
 ok(chosen.mark&&chosen.brk===75&&chargeB.slice(0,2).join()==='2,1','machine weakness')
 use(0);ok(chosen.cut20&&chargeB.slice(0,2).join()==='2,2','Bit breaks marked target')
 start();walk();conflict('',[4,11]);turn();let a=chosen
 previewB();ok(!offerB&&$('#fireB').hidden,'insufficient charge');farePanel.close()
 use(1);turn();use(0);turn()
 for(let i=0;i<12&&mode==='battle'&&alive().length>1;i++){if(active)use(0);turn()}
 ok(alive().length===1&&chosen.hp>0,'automatic retarget')
 if(availabilityB()){chargeB.fill(2);chosen.recoverB=chosen.cut20=false}
 chosen.hp=1
 let cr=credits;previewB();confirmB();confirmB();turn()
 let after=credits;confirmB()
 ok(mode==='win'&&after>cr&&credits===after&&events20.filter(a=>a.action==='RETURN FARE').length===1,'one lethal reward')
 start();walk();battle(3);turn();chargeB.fill(0);chosen.brk=90;team.forEach(u=>u.hp=0);use(0);turn()
 ok(mode==='dead','defeat');press()
 ok(chargeB.slice(0,2).join()==='1,1'&&!chosen.brk&&!chosen.cut20&&!chosen.recoverB,'clean retry')
 start();walk();conflict('audit',[0,1,2])
 ok(!firstB&&fareButton.hidden,'story mission isolated')
 return report
}
