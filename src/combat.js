function battle(i){shutter61('battle');stage28=0;start29();casting=false;mode='battle';if(!wild)vexLine(i===3?4:5);
mode='battle';anim=active=null;savedKit=kit;pulse=(flags.end15==='both'?1:0)+(flags.ending12==="door"?1:0)+(flags.veil11?2:flags.chime10?1:0);if(fare49(4)===2)pulse=Math.min(4,pulse+1);used9.clear();let lineup9=squad();team=lineup9.slice(0,4);reserves=lineup9.slice(4);team.forEach((p,j)=>Object.assign(p,{hp:maxLife(p.i),mp:3,poison:0,g:(flags.fast11?93:75)+(fare49(3)===2?6:0)-12*j,s:speed14(p.i),x:team.length>4?265+(j%3)*75+Math.floor(j/3)*22:team.length===4?266+j*56:288+j*69,y:team.length>4?148+(j%3)*9+Math.floor(j/3)*84:team.length===4?151+j*32:180+30*j}))
let hp=i===5?135:i===4?330:(route==='hack'?450:610)+(team.length-2)*105
enemy={i,n:['PORT AUTHORITY IX','MARROW HOUND','TOLL DRONE'][i-3],hp,max:hp,s:[58,49,40][i-3],g:0,x:110,y:216,count:0,mark:false}
if(wild)Object.assign(enemy,{hp:wild.hp,max:wild.hp,n:wild.n,s:wild.s});formation();arrange16();balance14();initFight15();beginE();begin20();ui(squad52?'CONTACT  /  '+squad52.shape.toUpperCase():wild?'AMBUSH':'CONTACT',plan52()||'Time pauses when a crew member is ready. Strike restores 1 energy.')}
function tick(dt){
if(anim){if(anim.endE||anim.castE)soundE(anim);else if(anim.link)soundD(anim);else if(anim.sig)soundTickC(anim)
else{if(!anim.wind){if(!anim.logged20)record20(anim);anim.wind=true;strikeSound(anim,true)}if(!anim.sounded&&t-anim.time>=anim.len*.44){anim.sounded=true;strikeSound(anim)}}
if(t-anim.time<anim.len)return
if(hunt24){if(transitionH())return}else if(!anim.endE&&outroE())return
anim=null
if(mission==='kinJaw'&&(!alive().length||!team.some(u=>u.hp)))return finish48(!alive().length)
if(void29()){
 if(!alive().length||!team.some(u=>u.hp))return finish29(!alive().length)
 if(!split29&&enemy.hp<=Math.ceil(enemy.max*.5))return erase29()
}
if(lab24&&(!alive().length||!team.some(u=>u.hp)))return exit24()
if(runE>=0&&(!alive().length||!team.some(u=>u.hp)))return resultE()
if(demoD>=0)return finishD()
if(demoC>=0)return finishC()
if(drill20&&(!alive().length||!team.some(u=>u.hp)))return result20()
if(!alive().length){if(wild)return reward();if(enemy.i===3)return ending()
if(enemy.i===5){boost+=7;route='fight';flags.relay=true;return talk(['SALVAGE|Pulse amplifier installed. Everyone gains +7 attack damage.'],walk)}
flags.beast=true;boost+=6;return talk(['BIT|Conductive claws installed. +6 attack. Please rate your journey so far.','VEX|I had to pull teeth out of my leg.','BIT|Four stars. Thank you!'],walk)}
if(!team.some(p=>p.hp)){
 mode='dead'
 const retreat=()=>{kit=savedKit;leaveFight()}
 const regroup=mission==='mind4'&&!preview30()&&!bank14(flags)
 ui('SIGNAL LOST',regroup?'Kits restored on retry or retreat. Workshop returns you to the platform. Upgrade your crew, then face the Promise again.':'Your supplies will be restored for the retry.',
  ['Retry',()=>{kit=savedKit;pending=foes.length>1?foes.map(f=>f.kind):[];battle(enemy.i)}],
  ['Retreat',retreat],...(regroup?[['Workshop',()=>{retreat();bridgeOpen31(1)}]]:[]))
 return
}}
if(active)return
if(mission==='mind4'&&(!duel54||duel54.phase===3)&&foes[1].hp>0&&foes[1].hp<foes[1].max*.5&&!foes[1].split15){split15();return}if(mission==='rootheart'&&!foes[0].hp&&!foes[2].hp)foes[1].s=35
if(mission==='gmcourt'&&!foes[0].hp&&!foes[2].hp)foes[1].s=29
if(!chosen.hp)chosen=alive().find(q=>shield9(q,100)===100)||alive()[0]
choose(chosen)
const next53=war53?.next
if(war53)war53.next=null
for(let p of next53?[next53,...team.filter(u=>u!==next53),...foes]:[...team,...foes])if(p.hp&&(p.g+=dt*speed53(p))>=100){p.g=100;if(hold52(p))continue;active=p
if(foes.includes(p)){enemy=p;wild=p.kind;let {q,big,move}=forecast20(p);p.count++;if(p.cut20){p.cut20=false;p.brk=0;p.recoverB=true;return act(q,0,'INTERRUPTED')}p.recoverB=false;if(incomingD(p,q,big,move))return;let d=wild?Math.round(wild.d*(foes.length===3?.68:foes.length===2?.81:1)):[34+3*(team.length-2),29,19][p.i-3];if(!wild&&enemy.i===3&&enemy.hp<enemy.max*.45){enemy.s=66;d+=5};if(combo52(p,q,d))return;if(phaseD(p)&&big){for(let u of team)if(u.hp&&u!==q)u.hp=Math.max(1,u.hp-12);return act(q,Math.floor(d*1.4),'SALVO')}
if(p.rewindT)return act(q,p.rewindT===2?0:Math.min(d,8),p.rewindT===2?"FLOP":"THROW ROCK")
if(hunt24){if(big&&p.anchored){p.anchored=false;return act(q,0,"ANCHORED")}return attackH(p,q,big,d)}
if(void29())return unname29(p,q,big,d);if(wild)return specialHit(p,q,big,d);return act(q,big?Math.floor(d*1.6):d,big?'CRUSH':'RIP')}
if(p.poison){p.poison--;p.hp=Math.max(1,p.hp-7)}
if(p.i===7)p.evoT=Math.min(5,p.evoT+1)
commands(p);return}}
function commands(p){casting=false;let skill=['Breach','Patch','Storm','Veil','Rend','Salvo','Rig'][p.i]
ui(p.n+'  /  ENERGY '+p.mp+' OF 3', (duel54?.left?tip54():order52()?plan52():hint55())||tip64(p)||plan52()||advice65(p)|| (hunt24&&forecastH(enemy).big?hunt24.r[7]:firstB&&p.i<2?hintsB(p):[''+(forecast20(enemy).open?'Breach cancels '+forecast20(enemy).move+' on '+forecast20(enemy).target+'.':'Breach delays and marks for Storm. Tap a target or press T.')+'','Patch heals every standing ally by '+patchG25()+' HP.','Storm consumes a mark for double lightning damage.',flags.enter15?'Anchor marks and delays. It also cancels the next witness skill. Veil grants '+(flags.end15==='stay'?3:2)+' charges.':'Veil halves two incoming hits. Mind Spike gains +18 against marked foes.',flags.reveal12?'Rend severs Recall and heals every standing ally by 22.':'Tear through guard and recover up to 22 HP.','Fire both cannons at every enemy.','Rig • '+p.load26+' T. Ram or Brace costs 1 energy. Rebuild is free.',hintT(p)][p.i]+(wild&&enemy.count%2&&!forecast20(enemy).stopped&&!forecast20(enemy).open?' '+wild.skill+' next. '+traits[wild.trait]:' Kits restore 65 HP or revive.')), [p.i===3?'Mind Spike':'Strike',()=>use(0)],[p.i===7?'Evolve '+p.evoT:p.i===6?'Rig '+p.load26+'t':skill+' −1',p.i===7?()=>evolveT(p):p.i===6?()=>rigMenu26(p):p.mp?()=>use(1):null],['Kit ×'+kit,kit?()=>use(2):null],['Spells',()=>book(pick65(p)??0)],...(war53?[['Tactics',warMenu53]]:[]),...(p.i===2&&vows13()?[['Invoke',invokeMenu13]]:[]),...(alive().length>1?[['Target ›',cycle]]:[]),...powers15(p),...tactics9(p),...options24(p),...options26(),...(canCall57()?[['CALL HOME',ask29]]:[]),...(drill52>=0?[['Exit drill',end20]]:void29()?[['Withdraw',()=>{kit=savedKit;exit29()}]]:hunt24?[[ 'Withdraw',()=>{kit=savedKit;boardH()}]]:lab24?[['Exit test',exit24]]:runE>=0?[['Exit practice',exitE]]:wild?[['Flee',leaveFight]]:[]));coach64(p)}
function use(k){let p=active
if(k===1&&p.i===4){const heal=tired55("REND")?4:22;p.mp--;enemy.guard=false;if(mission==='rootwatch')enemy.pruned=true;if(flags.reveal12){for(let u of team)if(u.hp)u.hp=Math.min(maxLife(u.i),u.hp+heal);enemy.pruned=true}else p.hp=Math.min(maxLife(4),p.hp+heal);voice8(0,4);return act(enemy,43+boost,'REND')}
if(k===1&&p.i===5)return salvo(p)
if(p.i===3&&k!==2){if(k)return veil();speak14(enemy.mark?9:7);p.mp=Math.min(3,p.mp+1);return act(enemy,20+boost+(flags.end15==='rain'?12:0)+(enemy.mark?18:0),'MIND SPIKE')}if(k===2){if(!p.i)vexLine(30);else callout(2);kit--;return act([...team].sort((a,b)=>a.hp-b.hp)[0],-65,'MEDKIT')}
if(k===0){p.mp=Math.min(3,p.mp+1);return act(enemy,[29,21,23,20,32,36,34,24][p.i]+boost,'STRIKE')}
p.mp--
if(!p.i){if(forecast20(enemy).open)enemy.cut20=true;if(!enemy.recoverB&&(!firstB||!enemy.cut20))enemy.g=Math.max(0,enemy.g-32);let result=act(enemy,19+boost,'BREACH');enemy.mark=true;enemy.vex64=true;return result}
if(p.i===1){team.forEach(q=>{if(q!==p&&q.hp)q.hp=Math.min(maxLife(q.i),q.hp+patchG25())});return act(p,-patchG25(),'PATCH')}
let d=enemy.mark?94:47;if(enemy.mark&&enemy.vex64)stamp64('storm64');enemy.mark=false;enemy.vex64=false;act(enemy,d+boost,'STORM')}
function act(q,d,name,fare=null){let p=active;
let amount=firstB&&foes.includes(q)?gainB(p,q,name):0;active=null;p.g=0;
if(d>0)d=p===enemy?Math.max(2,Math.round(d*(p.force14||1))-equip[q.i][1]*(wild?.trait==="shot"&&name===wild.skill?2:4)):d+power(p.i)-boost
if(!firstB&&team.includes(p)&&foes.includes(q)&&d>0&&({MECH:'BREACH',BIO:'STRIKE',PSI:'MIND SPIKE'})[traitD(q)]===name)d+=10
const parry52=name==='REND'&&stance52(q)==='Parry'
d=adaptT(p,q,d);d=baseB24(p,q,name,modify24(p,q,d,name));d=tune55(p,q,name,hit53(p,q,name,strike52(p,q,name,d)))
if(p===enemy){let wall=domeD&&d>0;d=protectD(q,d);if(wall)name+=' / LAST LINE'}
if(p===enemy&&d>0&&interceptC?.hp){q=interceptC;interceptC=null;d=Math.ceil(d*.2);name+=' / INTERCEPT'}
else if(p===enemy&&d>0&&q.wardC){q.wardC=false;d=0;name+=' / TIME SHIELD'}
if(p===enemy&&d>0&&pulse>0){pulse--;d=Math.ceil(d/2)}if(q===enemy&&q.guard){if(name!=='BREACH')d=Math.ceil(d/2);q.guard=false}
if(name==='BREACH')hack16();if(name==='STORM')say('ORRA',4);if(name==='PATCH'){if(p.mp===0)callout(4);else say('BIT',5)};
if(p===enemy&&d>0&&guard29){guard29--;d=0;name='MOTHER • SHELTER'}
d=shield9(q,d);q.hp=Math.max(0,Math.min(foes.includes(q)?q.max:maxLife(q.i),q.hp-d));after24(p,q,name);procB24(p,name,q);anim={p,q,d,name,fare,parry52,gainB:amount,time:t,logged20:true,len:fare?(reduce?.92:1.68):name==='INTERRUPTED'?.61:name==='STORM'?1.16:name==='STRIKE'?.78:.89};record20(anim);ui((fare?'VEX × BIT':p.n)+'  /  '+name,anim.tactics52||(fare?fare.attack+' reflected • '+d+' damage.':name==='INTERRUPTED'?'Attack cancelled.':anim.broken?.length?'BREAK • '+q.n+' loses its next action.':name==='BREACH'&&q.cut20?'Heavy attack blocked • Mark applied.':d<0?'Repair pulse received.':q.n+' takes '+d+' damage.'))}
function ending(){silence();if(flags.spell8&&!flags.finale){flags.finale=true;return talk(flags.market?['IRA|The market is open. Every shop has put a kettle on.','SOL|Six thousand cups. You were right to keep the big kettle.','VEX|Do you think they’ll recognise the city?','IRA|We left the old street names up for them.']:['SOL|I patched the recorder into the city radio. Listen.','RADIO|Mum? I’m at the tram stop. I’m wearing your red coat.','RADIO|We never sold the piano. It’s still out of tune.','BIT|I am receiving a great many requests to leave the meter off.'],ending)}mode='choice';ui('FLIGHT RECORDER  /  6,204 VOICES','The cab can hold one mind. Erase Bit’s navigation core to carry everyone, and he’ll never fly again.', ['Erase core',()=>epilogue(true)],['Take Mum',()=>epilogue(false)],...(flags.rescued?[['Board the ark',arkEnd]]:[]),...(flags.ledger&&flags.meter?[['Wake all • Keep Bit',home]]:[]))}
function epilogue(all){talk(all?['BIT|I have always wanted to try walking.','VEX|You don’t have legs.','BIT|I was hoping you could be involved.',(flags.orra?'ORRA':'VEX')+'|Six thousand voices are singing through the radio. One is asking you to put on a coat.']:['MOTHER|You came for me. Where are the others?','VEX|Still down there. Bit, turn us around.','BIT|Already on it. I have requested six thousand two hundred and three additional taxis.'],()=>departure54(all?'core':'mum'))}
