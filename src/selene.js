function start(){silence();reset();mode='talk';score();x=dest=60;stage=boost=0;route='';loot=false;kit=2;party=makeParty14();talk(['VEX|Name’s Vex. I fix things that don’t want to be fixed.','VEX|That includes the taxi.','BIT|Good evening, passenger! Please fasten your organs.','VEX|Bit, why did you land us on a quarantined moon?','BIT|A fare came in from Pier Nine. They paid in advance.','VEX|That pier went vacuum thirty years ago. Show me the booking.','DISPATCH|Cab Seven, your next fare is waiting. Pickup at Pier Nine.','DISPATCH|Six thousand, two hundred and four passengers.','DISPATCH|Special request. Bring my daughter, Vex.'],()=>{walk();checkpoint14(true)})}
let zone=0,X=27,Y=21,face=0,stride=0,steps=[],flags={},near=null,walking=false,pressed=false,mapOpen=false,areas=[],path=[],focusTarget=null
const W=56,H=40,T=24,dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),here=()=>[X,Y],round=()=>here().map(Math.round),clamp=(n,l,h)=>Math.max(l,Math.min(h,n))
const names=['Selene Expanse','Sable City','Relay Station','Temple of Static','The Hollow','Pier Nine','Noodle House','Clinic']
const points=[
[[19,17,4,1],[11,26,15,2],[38,11,6,3],[39,29,7,4],[47,20,5,5],[27,22,12,'taxi'],[8,14,10,'cache'],[30,32,10,'cell'],[26,6,14,'echo']],
[[5,4,8,6],[15,4,9,7],[10,6,13,'vendor'],[3,8,10,'junk']],
[[10,4,11,'relay'],[5,6,10,'wire']],
[[10,4,22,'orra'],[15,7,14,'prayer']],
[[10,4,24,'beast'],[4,5,10,'bone']],
[[10,4,23,'boss'],[16,6,11,'record']],
[[10,4,13,'chef'],[4,6,11,'song']],
[[10,4,13,'medic']]]
const labels={taxi:'Cab 07',cache:'Salvage',cell:'Power cell',echo:'Echo',vendor:'Kio',junk:'Parcel',relay:'Security',wire:'Supply',orra:'Orra',prayer:'Inscription',beast:'Hound',bone:'Cache',boss:'Loader IX',record:'Log',chef:'Chef',song:'Jukebox',medic:'Medic',exit:'Leave'}
function random(a,b){let n=Math.sin(a*23.31+b*71.47)*47121;return n-Math.floor(n)}
function tile(a,b,z=zone){if(z>=35)return tiles15(a,b,z-35);if(z>=28)return floor13(a,b,z-28);if(z>=22)return road12(a,b,z-22);if(z>=13)return road11(a,b,z-13);if(z>=8)return deckTile(a,b,z);if(z>=1&&z<=5)return bigTile(a,b,z);if(z){if(a<1||b<2||a>19||b>10)return 9
if(b===3&&(a<4||a>16)||z===4&&b===7&&[6,7,13,14].includes(a))return 1
return 6}
let r=Math.hypot((a-27)/26,(b-20)/18)+.052*Math.sin(a*.76+b*.44)+.046*Math.cos(b*1.2)
if(r>1||Math.hypot(a-22,b-27)<3.8||Math.hypot(a-33,b-16)<3.4)return 8
if(points[0].some(p=>dist(p,[a,b])<2.6))return 6
let v=Math.sin(a*.49)+Math.cos(b*.71)+Math.sin(a*.35+b*.62)
return v>2.19?0:v< -1.45?1:random(a,b)>.964?2+((a+b)%2):6}
function pass(a,b){if(indoors33()&&b<5)return false;return [1,2,3,6].includes(tile(a,b))}
function visible(){if(indoors33())return hall33();if(zone===12)return route10();let ps=points[zone].filter(p=>!flags[p[3]]&&(p[3]!=='lounge'||flags.rescued)&&(p[3]!=='brace9'||flags.atlas)&&(p[3]!=='bloom9'||flags.kesh)&&(p[3]!=='star9'||flags.senn)&&(p[3]!=='prayer9'||flags.orra)&&(p[3]!=='boss'||!flags.chapter2));if(cathedral())hidden46(ps);if(pier15())shadows47(ps);if(zone>5&&!inArk())ps.push([10,10,-1,'exit']);let v=visitor49();if(v)ps.push(v);ps.push(...migrants50());let clue=signal51();if(clue)ps.push(clue);return ps}
function label(p){if(p[2]===167)return sites51[p[4]][3];if(p[2]===166)return p[5]?.name||stops49[p[4]][4];return names[p[3]]||labels[p[3]]}
function reset(){crossing56=null;crucible55=null;duel54=null;war53=null;drill52=-1;squad52=null;file51=-1;car43=null;nextSound43=0;annex33=0;sim29=false;cut29=null;answered29=false;aboard22=preview22=false;rain21=arrival21=-99;if(rainBus21){rainBus21.disconnect();rainBus21=null}tour21=false;clock21=0;spot21=null;local21=-1;actors21=[];runE=-1;coreE=null;demoD=-1;demoC=-1;drill20=false;lastHack16=-20;nextHack16=0;lastRoom15=-1;flush15();last14='';until14=steps14=0;setup();zone=0;X=27;Y=20;flags={};face=0;mapOpen=false;path=[];keys={};active=anim=null}
function walk(){silence();lanes21();mode='walk';path=[];focusTarget=null;near=null;notice='';refresh();checkpoint14()}
function refresh(){near=visible().sort((a,b)=>dist(a,here())-dist(b,here()))[0];if(near&&dist(near,here())>1.65)near=null
if(tour21)near=null
let site=near25()
spot21=near?null:site>=0?{kind:'case25',j:site,name:'Scan '+file25().sites[site][2]}:nearest21()
let s=near?label(near):spot21?.name||'Explore'
if(notice===s)return;notice=s
if(streetUI21())return
if(first64())return fieldMenu64(s)
fieldBar72((indoors33()?venues33[room33()]:names[zone]).toUpperCase()+'  /  '+members().map(p=>p.n).join(' • '),near||spot21?'Nearby • '+s+'   —   Enter or tap to interact.':pier15()?'Map • '+loops47[room15()][2]+' booth. '+hint15():cathedral()?'Map • '+cells46[aisle()][2]+' service chapel. '+hint13():orchard()?'Map • '+roots45[grove()][2]+' leads below. '+hint12():inArk()?guide8():indoors33()?'Inspect markers. South exit returns to Sable.':zone===1&&state33()<4?'The Light Tax • '+(state33()?'Command Deck → Quests for breaker locations.':'Find the meter at 39,48 near the south gate.'):zone?'M opens the district map. Leave through the south gate.':'The Peregrine is east of your starting point. Board it to recruit Atlas and Kesh.',[[near||spot21?s:'Use',interact],['Map',showMap],['Command deck',crew],['Formation',()=>lineup()],...(route54()&&!flags.end15?[route54()]:[]),...(pier15()?[['Shift • R',shift15],['Notes',journal15]]:[]),...(flags.end13&&flags.enter15&&cathedral()?[['Pier Nine',approach15]]:[]),...(orchard()||cathedral()||pier15()?[['Save',saveGame]]:[]),...(zone===22&&flags.ending12&&flags.enter13?[['Cathedral',approach13]]:[]),...(metro()?[['Tram',hub11],['Jobs',journal11],['Crown · R',open27],['Save',saveGame]]:[]),...(flags.rescued&&[8,10].includes(zone)?[['Lounge',()=>dock(11,10,8)]]:[]),['Saves',()=>vault14()],['Night Post',log21],['Quarters',open22],...(flags.end15?[['Chapter VII',enter29]]:[])])}
function showMap(){if(indoors33()){mode='map';return ui(venues33[room33()],'South door to Sable. Gold marks the nearest object.',['Back',walk])}if(pier15())return map15();if(cathedral())return map13();if(orchard())return index12();if(metro())return map11();if(original43()){
 mode='map';return ui(names[zone]+'   /   SALVAGE MAP','Choose a destination to walk there. Three brass tags open Car Seven at 41,25 in the hangar.',['Back',walk],...areas43.flatMap(([z,a,b,,name],i)=>z===zone?[[name,()=>{walk();navigate(a,b,points[z].find(p=>p[3]==='ark43_'+i))}]]:[]))
}if(inArk()){mode="map";return ui(names[zone]+" / PEREGRINE",guide8(),["Back",walk])}if(large()){mode='map';return ui(names[zone]+' / DISTRICT MAP','Gold • crew   /   Cyan • stashes   /   Pink • landmarks. The south lift returns you to the entrance.',['Back',walk])}mode='map';ui('SELENE  /  FIELD MAP','Gold marks your position. Find Orra northeast, security southwest and the pier east. Purple woods are passable. Mountains and water block travel.',['Back',walk])}
function change(z){if(z===1&&indoors33())return leave33();annex33=0;effect(4);if(!z||z===1&&zone>5){let p=points[z].find(q=>q[3]===zone);X=p[0];Y=p[1]+1}else if(z<=5){X=36;Y=50}else{X=10;Y=9}zone=z;face=3;walk();if(z===1)clip7(market7,2.17,3.91);if(!z&&X===19)clip7(market7,13.89,15.95)}
function interact(){if(mode!=='walk')return
refresh();if(spot21)return take21(spot21);if(!near)return
if(near[2]===166||near[2]===167)return contact51(near);let id=near[3];if(typeof id==='number')return change(id)
if(String(id).startsWith('ark43_'))return visit43(+id.slice(6))
if(String(id).startsWith('sx'))return inspect33(id)
if(zone===1&&String(id).startsWith('fuse33'))return use33(Number(id.slice(-1)))
if(['school','ira','post','chime','tower'].includes(id))return postStory(id);if(id==="ark"||inArk())return arkStory(id);if(id==='exit')return change(zone>5?1:0)
let line=m=>talk([m],walk)
if(['weapons','armour','items'].includes(id))return shop(['weapons','armour','items'].indexOf(id))
if(message64(id))return
if(id==='lift'){const south=()=>{X=36;Y=50;effect(4);walk()};if(zone>=2&&zone<=5&&flags.fare33)return note33('SERVICE LINE','Transfer valid.',['South lift',south],['Last Tram',()=>enter33(3)]);return south()}
if(id==='courier')return line('RIN|Six stashes in every district. Bring me the six from Sable for a bonus.' )
if(id.startsWith('vault')){flags[id]=true;const report=lostB24(id);let pay=30+zone*5;credits+=pay;if(city()&&points[1].filter(p=>String(p[3]).startsWith('vault')).every(p=>flags[p[3]])){credits+=200;return line('RIN|All six recovered. Here’s your 200 credit bonus.'+report)}return line('BIT|Recovered '+pay+' credits.'+report)}
if(id==='relay'){vexLine(2);mode='choice';return ui('VEX  /  NETWORK BREACH','Spoof your ID to disable the pier mech’s shields, or fight the sentry for +7 attack.', ['Forge ID',()=>{route='hack';flags.relay=true;line('BIT|Congratulations! You are now a municipal toilet. All security exemptions apply.')}],['Fight drone',()=>battle(5)],['Trace signal',()=>trace64([])],['Leave',walk],...(flags.orra&&flags.sealF&1?[['Orra • Absolve',()=>{route='hack';flags.relay=true;checkpoint14(true);line('ORRA|Take your hands away. I can hold them now.')}]]:[]))}
if(id==='senn')return invite();if(flags.senn&&['taxi','record'].includes(id))return memory(id);if(id==='orra'){flags.orra=true;return talk(['ORRA|You have her pulse. I can hear it through the steel.','VEX|You knew my mother?','ORRA|She taught my people how to pray to broken machines. Now she lives in one.','BIT|New passenger detected. Please keep all six hands inside the vehicle.','ORRA|I have four.','BIT|Then we have a problem.','CREW +1|Orra joined. Use Breach before Storm for double damage.'],walk)}
if(id==='boss'&&flags.depart54)return depart54()
if(id==='beast'||id==='boss'){mode='choice';return ui(id==='boss'?'PIER NINE  /  FINAL ENCOUNTER':'MARROW HOUND',id==='boss'?'Free the passengers now? '+(teamMissing()?'Recruit Senna in Sable or Orra at the temple first. ':!flags.orra?'Orra can join you at the temple. ':'')+(!route?'The relay station can weaken this mech.':'The crew is ready.'):'Hunt the creature to salvage its conductive claws for +6 attack.', ['Engage',()=>id==='beast'?battle(4):talk([mum(0),mum(1),'VEX|Mum? I kept the porch light on. Even when they knocked the house down.',mum(4),'BIT|I was never angry. Your fare was paid in advance.','LOADER IX|Unlicensed retrieval. Disengage from the recorder.'],()=>battle(3))],['Leave',walk])}
let lore={taxi:'BIT|My insurance only covers emotional damage.',vendor:'KIO|There’s a power cell south of the inland sea. It still holds a charge.',prayer:'ORRA|To wake the dead, speak into the wire.',record:'LOG 09|Backup complete. 6,204 neural signatures stored. Evacuation cancelled.',song:'JUKEBOX|Insert one memory to play your favourite song.',echo:'MOTHER|Little spark, if you hear this, follow the coastline east.'}
if(id==='vendor'){return line('KIO|The spell shop is just across the road.')}if(lore[id])return line(lore[id])
flags[id]=true;effect(3)
if(id==='cell'||id==='chef'){boost+=4;return line(id==='chef'?'CHEF|Ion broth. One bowl gives everyone +4 attack. Do not microwave.':'VEX|Charged cell fitted. +4 attack for everyone.')}
kit++;line(id==='medic'?'MEDIC|One free medkit. Don’t tell my supervisor.':'BIT|Found a medkit! I checked the expiry date and chose optimism.')}
function camera(){if(zone===11)return [0,0];return zone>5&&!inArk()?[0,0]:[240-X*T,135-Y*T]}
function navigate(a,b,target){let queue=[[...round(),[]]],seen=new Set()
for(let k=0;k<queue.length;k++){let [i,j,r]=queue[k],id=i+','+j;if(seen.has(id))continue;seen.add(id)
if(i===a&&j===b){if(target&&r.length>1)r.pop();path=r;focusTarget=target;return}
for(let [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]])if(pass(i+dx,j+dy))queue.push([i+dx,j+dy,[...r,[i+dx,j+dy]]])}}
cv.onpointerdown=e=>{if(mode==='echo47')return tap47(e);if(mode==='vespers46')return tap46(e);if(mode==='burrow45')return tap45(e);if(mode==='civic44')return tap44(e);if(mode==='crown27')return tap27(e);if(mode==='bay26')return tap26(e);if(mode==='med25')return tapG25(e);if(mode==='rite25')return tapF25(e);if(mode==="hive25")return tapK25(e);if(mode==="siege25")return tapA25(e);if(mode==="psy25")return tapP25(e);if(mode==='wire25')return tapW25(e);if(mode==='lairH')return travelH(e);if(mode==='hunts'){const b=cv.getBoundingClientRect();return briefH(bookH*4+clamp(Math.floor((e.clientX-b.left)*4/b.width)-(bookH===3?1:0),0,bookH===3?1:3))}if(mode==='battle'&&active){let b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*cv.width/b.width-margin16,y=(e.clientY-b.top)*270/b.height;switchTo(alive().find(p=>Math.abs(p.x-x)<45&&Math.abs(p.y-36-y)<48));return}if(mode!=='walk')return
let box=cv.getBoundingClientRect(),[cx,cy]=camera(),a=((e.clientX-box.left)*cv.width/box.width-margin16-cx)/T,b=((e.clientY-box.top)*270/box.height-cy)/T
if(!tour21&&zone===file25().z){
 let j=file25().sites.findIndex(([x,y])=>Math.abs(a-x)<.7&&b>=y-1.55&&b<=y+.5)
 if(j>=0){if(near25()===j)return inspect25(j)
 let [u,v]=file25().sites[j];return navigate(u,v,[u,v,-2,'case25',j])}
}
if(indoors33()&&Math.abs(a-10)<1.45&&b>10.32){const door=[10,10,-1,'exit'];if(dist(door,here())<1.65)return leave33();return navigate(10,10,door)}
if(tap21(a,b))return
let p=tour21?null:visible().find(q=>Math.abs(q[0]-a)<.95&&b>=q[1]-1.95&&b<q[1]+.58)
if(p&&dist(p,here())<1.65){if(p[2]===166||p[2]===167)return contact51(p);near=p;return interact()}
navigate(...(p?p.slice(0,2):[Math.round(a),Math.round(b)]),p)}
function move(dt){let dx=Number(!!(keys.arrowright||keys.d))-Number(!!(keys.arrowleft||keys.a)),dy=Number(!!(keys.arrowdown||keys.s))-Number(!!(keys.arrowup||keys.w))
dx=dx||axis21[0];dy=dy||axis21[1]
if(dx||dy){path=[];focusTarget=null}
else if(path.length){dx=path[0][0]-X;dy=path[0][1]-Y;if(Math.hypot(dx,dy)<.16){[X,Y]=path.shift();dx=dy=0}}
else if(focusTarget){let pick=focusTarget;focusTarget=null
 if((pick[2]===166||pick[2]===167)&&dist(pick,here())<=1.65)return contact51(pick)
 if(pick[3]==='case25'&&near25()===pick[4])return inspect25(pick[4])
 if(pick[3]==='post21'&&dist(here(),pick)<1.65)return take21(pick[4]||{kind:'box',i:index21()})
 if(indoors33()&&pick[3]==='exit'&&dist(pick,here())<=1.65)return leave33()
 if(String(pick[3]).startsWith('ark43_')&&dist(pick,here())<=1.65)return visit43(+pick[3].slice(6))
 if(String(pick[3]).startsWith('sx')&&dist(pick,here())<=1.65)return inspect33(pick[3]);interact();return}
let n=Math.hypot(dx,dy),v=Math.min(n,dt*5.7)/(n||1),old=here()
if(n)face=Math.abs(dx)>Math.abs(dy)?dx>0?2:1:dy>0?0:3
if(pass(Math.round(X+dx*v),Math.round(Y)))X+=dx*v
if(pass(Math.round(X),Math.round(Y+dy*v)))Y+=dy*v
walking=dist(old,here())>0;if(walking){stride+=dt*10;travel51(dist(old,here()));danger(dist(old,here()));if(mode!=="walk")return}
refresh()}
let team=[],savedKit
