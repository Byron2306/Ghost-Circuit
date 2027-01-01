const ark=new Image
stage30(ark,'data:image/png;base64,{{assets/26-media.webp}}')

let recruits,mission='',introVoice
const shipRoles=['KESH','ATLAS'],shipLines=[['You speak the language of my hive.','I am Kesh, keeper of the garden.','These flowers carry our memories.','Take one with you.','My claws are yours.','We grow together.'],['Cargo unit Atlas reporting for duty.','I have been holding this ceiling up for thirty years.','Would you mind pressing the button?','Oh, that feels better.','Cannons ready.','I love this job.']]
const arrivals=['{{assets/29-VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU.mp3}}'].map(src=>audio20(src))
function voice8(i,j){if(j<0)return silence();playRole18(shipRoles[i],shipLines[i][j])}
function quote(i,j){return shipRoles[i]+'|'+shipLines[i][j]}
function draw8(i,x,y,w,k=0){
if(i===7)return bowlT(x,y,w,k)
if(i===6)return rig26(x,y,w,k)
let start=[0,443,810,1330,1774],a=start[k],b=start[k+1],h=443
c.drawImage(recruits,a,(i-4)*h,b-a,h,Math.round(x-w/2),Math.round(y-w+2*Math.sin(t*4)),w,w)}
function addVoice(){
let input=document.createElement('input');input.type='file';input.accept='audio/*'
input.onchange=()=>{let file=input.files[0];if(!file)return
let v=new Audio(URL.createObjectURL(file));v.onloadedmetadata=()=>{introVoice=v;selectHero(3)};v.onerror=()=>{$('p').textContent='Cannot play that file. Try an MP3 or WAV.'}}
input.click()}
function intro(){if(introVoice)clip7(introVoice,0,introVoice.duration);else linkTone()}
names.push('Hangar 12','The Seed Vault','Command Spire')
points[0].push([30,20,50,'ark'])
points.push([[36,49,12,'depart'],[27,39,51,'atlas'],[46,36,11,'jack'],[36,22,52,'garden'],[54,20,52,'bridge'],[17,25,11,'manifest']],
[[36,47,52,'back'],[36,35,53,'kesh'],[18,17,54,'root'],[52,18,11,'seedlog']],
[[36,47,52,'down'],[36,19,54,'helm'],[25,28,11,'blackbox'],[46,28,11,'port']])
Object.assign(labels,{ark:'Peregrine',depart:'Cab 07',atlas:'Atlas',jack:'Lift jack',garden:'Seed Vault',bridge:'Spire',manifest:'Manifest',back:'Hangar',kesh:'Kesh',root:'Root Bell',seedlog:'Nursery',down:'Hangar',helm:'Helm',blackbox:'Recorder',port:'Nav log'})
const inArk=()=>zone>=8
function deckTile(a,b,z){if(z===12)return tile10(a,b);if(z===11)return a>=2&&a<=18&&b>=5&&b<=10?6:9;
if(a<8||a>64||b<7||b>51||Math.abs(a-36)+Math.abs(b-29)>43)return 9
if(points[z].some(p=>dist(p,[a,b])<2.4)||Math.abs(a-36)<3||b%10===0)return 6
if(z===9)return (a%13>=4&&a%13<=8&&b%10>=3&&b%10<=7)?9:6
if(z===10)return Math.abs(a-36)%12<3&&b%12<7?9:6
return a%12>=3&&a%12<9&&b%10>3&&b%10<8?9:6}
function deckGround(a,b,i,j,k,r){if(pier15())return floor15(a,b,i,j,k,r);if(cathedral())return marble13(a,b,i,j,k,r);if(orchard())return soil12(a,b,i,j,k,r);if(metro())return ground11(a,b,i,j,k,r);if(zone===12)return floor10(a,b,i,j,k,r);
let u=a-12,v=b-12,col=[gold,aqua,'#db96ff'][zone-8]
if(k===9){
rect(u,v,24,24,'#090f24')
if(i<8||i>64||j<7||j>51||Math.abs(i-36)+Math.abs(j-29)>43){if(r>.4)rect(u+r*22,v+random(j,i)*21,1,1,'#d0e4ff');return}
rect(u+1,v+1,22,22,'#26334c');rect(u+2,v+2,20,2,col)
return}
let ix=zone===9?8:zone===10?5:4
icon(ix+(r>.87?1:0),a,b+12,24,floor6)
rect(u,v,24,24,zone===9?'#14584955':zone===10?'#602f7055':'#12183844')
if(i===34||i===38)rect(u,v,2,24,col)
if(i===36&&j%2===0)txt('⌃',a,b+6,13,col)}
function dock(z,x,y){zone=z;X=x;Y=y;face=3;effect(4);walk()}
function guide8(){if(pier15())return hint15();if(cathedral())return hint13();if(orchard())return hint12();if(metro())return track11();if(zone===12)return guide10();if(zone===11&&flags.verdict)return flags.finish10?'Receiver • fly to Glass Meridian.':'Use the southwest receiver to open Deck 12.';if(zone===11)return flags.chapter2&&!flags.briggs&&!flags.cleared9?'SOS • Bay 13. Answer the southwest receiver.':flags.chapter2?'Southwest receiver • Chapter II. Talk to your crew to unlock duets.':'Talk to the crew to unlock duets. Return to Pier Nine via the hangar.'
if(flags.rescued&&zone!==9)return zone===8?'Lounge straight north of the cab. South for Selene.':'Lounge south of the helm. South lift for the hangar.'
if(zone===8)return !flags.atlas?'West • Atlas. East • lift jack. North • Seed Vault.':!flags.kesh?'Head north to the Seed Vault.':'Take the northeast lift to Command Spire.'
if(zone===9)return flags.kesh?'Return to the hangar via the south lift.':'Meet Kesh, then find the Root Bell northwest.'
return flags.rescued?'Return south to the hangar.':'Find the helm north of the two recorders.'}
function conflict(id,list){mission=id;pending=list.map(i=>roster[i]);wild=pending[0];battle(5)}
function arkStory(id){if(pier15())return use15(id.split("_")[1]);if(cathedral())return visit13(id.split("_")[1]);if(orchard())return visit12(id.slice(2));if(metro())return do11(id);if(zone===12)return deck10(id);if(id==='lounge')return dock(11,10,8);if(zone===11)return loungeTalk(id);
let story=(...lines)=>talk(lines,walk)
if(id==='ark'){mode='approach';return ui('THE PEREGRINE   /   ORBITAL ARK','A ship the length of Sable City has just requested a cab. The meter says the trip began thirty years ago.', ['Board',()=>{if(flags.boarded)return dock(8,36,46)
flags.boarded=true;talk([flags.senn?'SENNA|I hear a garden growing inside the hull. Two voices are keeping it alive.':'BIT|Two crew signatures. One is breathing. The other is complaining about his back.','VEX|Those windows look like the ones in Mum’s photographs.','PEREGRINE|Passenger boarding extended by thirty years. We regret the delay.'],()=>dock(8,36,46))}],['Stay',walk])}
if(id==='depart')return dock(0,30,21)
if(id==='garden')return dock(9,36,45)
if(id==='bridge')return dock(10,36,45)
if(id==='back')return dock(8,36,24)
if(id==='down')return dock(8,54,22)
if(id==='manifest')return story('LOG|Destination • Pier Nine. Empty berths • 6,204. Departure cancelled by order of the owners.','VEX|The seats were here all along.')
if(id==='atlas'){flags.metA=true;return story(quote(1,0),quote(1,1),'BIT|I would like to withdraw my complaint about the length of my shift.',quote(1,2),'VEX|East side of the hangar. The lift jack. On it.')}
if(id==='jack'){
if(!flags.metA)return story('JACK|Override requires authorisation from Atlas in the west bay.')
if(flags.atlas)return story('JACK|Ceiling secured. Atlas is off duty.')
mode='choice';return ui('HANGAR 12  /  THE LONG SHIFT','The jack can support the roof. Three salvage units are stripping its power supply.', ['Defend Atlas',()=>conflict('atlas',[12,13,5])],['Later',walk])}
if(id==='kesh'){flags.metK=true;return story(quote(0,1),quote(0,2),'KESH|They bloomed every time a passenger dreamed. Then the bells stopped.','VEX|What if we can make them ring again?','KESH|The Root Bell lies northwest. Something has nested in it.')}
if(id==='seedlog')return story('NURSERY|Seed 0001. A child in a yellow cab. The same dream, every night.','VEX|I never told anyone about that.')
if(id==='root'){
if(flags.kesh)return story('BELL|A garden full of voices hums in harmony.')
if(!flags.metK)return story('BELL|The petals are sealed. Find the keeper near the south lift.')
mode='choice';return ui('ROOT BELL  /  A GARDEN OF NAMES','Clear the nest so the garden can sing again.', ['Free the bell',()=>conflict('kesh',[20,6,19])],['Later',walk])}
if(id==='blackbox')return story('CAPTAIN|I refused to leave without the passengers. They disconnected the bridge. If anyone finds this, tell them I waited.')
if(id==='port')return story('LOG|An empty transport earns a refund. A rescue earns nothing. The owners sent a repossession crew.')
if(id==='helm'){
if(flags.rescued)return story('PEREGRINE|Course set for Pier Nine. Your family has a seat.')
if(!flags.kesh||!flags.atlas)return story('HELM|Two signatures required. Recruit Atlas in the hangar and Kesh in the Seed Vault.')
mode='choice';return ui('COMMAND SPIRE  /  EMPTY SEATS','The owners’ last three collectors hold the bridge. Free the ark to unlock a new ending at Pier Nine.', ['Take the bridge',()=>conflict('helm',[15,13,14])],['Later',walk])}}
function shipWin(key){if(key==='mindFare')return receipt47();if(key==='tithe46')return paid46();if(key.startsWith("mail21_"))return collect21(+key.slice(7));if(key.startsWith("mind"))return won15(+key.slice(4));if(key.startsWith('cat'))return won13(+key.slice(3));if(key.startsWith('root'))return win12(key.slice(4));if(key.startsWith('gm'))return won11(key.slice(2));if(key==='erase10')return finish10();if(key==='cell10')return anchorWin10();if(key==='trace10')return traceWin10();if(key==='audit'){flags.cleared9=true;return verdict9()}
if(key==='atlas'){flags.atlas=true;return talk([quote(1,3),'VEX|We could use someone who can carry a little weight.','ATLAS|I would like to carry something that is going somewhere.',quote(1,5),'ATLAS JOINED|Salvo fires at every enemy. A direct hit from Atlas also charges the next volley when he uses Strike.'],walk)}
if(key==='kesh'){flags.kesh=true;return talk(['VEX|I’m hearing my mother sing. I don’t know the words, but I know the tune.',quote(0,0),quote(0,3),quote(0,4),'KESH JOINED|Rend tears through guard and restores Kesh’s health.'],walk)}
flags.rescued=true;checkpoint14(true);if(flags.chapter2)return talk(['ATLAS|All decks secure. I can feel the engines turning beneath my feet.',quote(0,5)],begin9);return talk(['ATLAS|All decks secure. I can feel the engines turning beneath my feet.',quote(0,5),'BIT|Would you like me to tell the people at Pier Nine their ride is here?','VEX|Let’s tell them in person.','COURSE LOCKED|Visit the lounge to unlock duets, then take the cab to Selene. Defeat the loader at Pier Nine and choose Board the ark.'],walk)}
function arkEnd(){talk(['VEX|Mum, bring everyone up. We found the ship.','MOTHER|You were six when I put you in that yellow taxi.','VEX|You promised you’d take the next one.','ATLAS|One passenger is asking whether the roof is safe.','KESH|Tell her who is standing beneath it.',flags.senn?'SENNA|For the first time, they’re dreaming different dreams.':'BIT|All 6,204 passengers accounted for.','BIT|I have a small bookkeeping question. Who pays for thirty years of parking?'],()=>departure54('ark'))}
function salvo(p){const scatter=alive().filter(q=>stance52(q)==='Scatter');p.mp--;p.g=0;active=null;voice8(1,4)
let hits=alive().map(q=>{if(armB24(p)===1)q.guard=false;if(has24(p,11,16))advance24(q,-10);let d=Math.round((31+power(5)+(has24(p,11,4)?8:0))*(q.guard?.5:1));q.guard=false;if(scatter.includes(q))d=Math.ceil(d*.55);d=shield9(q,tune55(p,q,"SALVO",d));q.hp=Math.max(0,q.hp-d);return [q,d]})
anim={p,q:enemy,d:31,name:'SALVO',hits,scatter52:scatter.length?scatter:null,j:3,time:t,len:1.02,logged20:true};record20(anim);ui('ATLAS  /  SALVO',anim.tactics52||'Twin cannons hit every target.')}

