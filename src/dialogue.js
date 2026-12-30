const cast=['{{assets/14-cast.mp3}}','{{assets/15-qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg.mp3}}','{{assets/16-VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ.mp3}}'].map(a=>audio20(a))
function say(n,j){
 if(j<0){silence();return}
 const a=cast[n==='BIT'?0:1],cuts=[0,4.85,11.82,17.85,20.86,23.09,25.34,27.81,30]
 clip7(a,cuts[j],cuts[j+1]-.015)
}
$('#voices').onclick=e=>{voices=!voices;silence();if(mode==='talk'&&shot17){if(voices)perform17();else setStatus23(shot17,'MUTED')};e.target.textContent=voices?'Voice ON':'Voice OFF'}
function voiceLine(n,msg){if(playRole18(n,msg))return;let who=shipRoles.indexOf(n);if(who>=0)return voice8(who,shipLines[who].indexOf(msg));if(n==='DISPATCH'){if(msg.startsWith('Cab'))clip7(dispatch7,1.19,6.04);else if(msg.startsWith('Six')&&!msg.startsWith('Six letters.'))clip7(dispatch7,8,11.75);else if(msg.startsWith('Special request'))clip7(dispatch7,11.89,13.40);return}if(n==='SENNA'){let j=speech14.findIndex(a=>a[2]===msg);if(j>=0)return speak14(j);silence();if(msg.startsWith('I’m Senna'))intro();return}if(n==='VEX'){let j=cuts16.findIndex(a=>a[2]===msg);if(j>=0)return vexLine(j);silence();return}if(n==='MOTHER'&&mother.includes(msg)){
let j=mother.indexOf(msg),cuts=[0,4.8,9.85,15.78,20.78,24.8,27.2,29.9];clip7(cast[2],cuts[j],cuts[j+1]-.015);return}
let list=n==='BIT'?['Good evening','A fare','New passenger','Then we']:n==='ORRA'?['You have','She taught','I have four','Follow the signal']:[]
say(n,list.findIndex(a=>msg.startsWith(a)))}

let psiSheet,psiSource=new Image,speaker='',pulse=0
psiSource.pending16='data:image/png;base64,{{assets/17-media.webp}}'
function psi(k,x,y,w){let u=psiSheet.width/2;c.drawImage(psiSheet,k%2*u,Math.floor(k/2)*u,u,u,Math.round(x-w/2),Math.round(y-w+Math.sin(t*3)*3),w,w)}
const mother=['Vex? Oh, sweetheart. You came.','I saved everyone I could in the flight recorder.','You were six when I put you in that yellow taxi.','I promised I would take the next one.','Tell the driver I’m sorry.','You can stop counting now.','I’m coming home.']
const mum=i=>'MOTHER|'+mother[i]
function invite(){talk(['BIT|I challenge the gentleman at the ticket window to a game of chess.','SENNA|Three moves ahead, Bit. Try to keep up.','BIT|I have reconsidered.','SENNA|I’m Senna. I used to take tickets on Pier Nine.','VEX|You stamped my hand once. I cried because the ink wouldn’t wash off.','SENNA|A little yellow star. I remember. I hear every passenger dreaming the same dream.','SENNA|There’s a little girl on the platform, counting yellow cabs. She never gets past one.','VEX|That was me. I was waiting for the next one.','SENNA|I can take you into that memory. But I need your permission.'],()=>{
mode='choice';ui('SENNA  /  PSIONIC','Recruit Senna to shield the crew and trace two memories. He only enters minds by invitation.', ['Take my hand',()=>{flags.senn=true;talk(['SENNA|Let me carry the noise.','CREW +1|Veil halves the next two enemy hits. Mind Spike hits harder against a marked enemy and leaves the mark intact.','SENNA|Find the cab at our landing site, then the log inside Pier Nine. Either memory can come first.'],walk)}],['Later',walk])})}
function memory(id){
let cab=id==='taxi',key=cab?'meter':'ledger'
if(flags[key])return talk([cab?'BIT|Fare 0001. One little passenger. I kept the receipt.':'SENNA|All 6,204 tickets are still valid.'],walk)
flags[key]=true
let lines=cab?['BIT|I found my first receipt. No driver signature. Just a little yellow star.',mum(2),mum(3),'VEX|Bit, how long did you wait outside my house?','BIT|My shift is still in progress.']:['SENNA|The company sold the evacuation seats twice. Six thousand people got on board and the doors never opened.','VEX|Mum hid their minds in the recorder. Where are the bodies?','SENNA|The cold berths. Every single one still drawing power. The loader thinks we’re here to repossess them.']
lines.push(flags.meter&&flags.ledger?'SENNA|I have both ends of the link. When the loader falls, I can wake them. Ask them first.':cab?'VEX|We need the log in the east wing of Pier Nine.':'VEX|Let’s check the yellow cab where we landed.')
talk(lines,walk)}
function home(){talk(['VEX|Pier Nine, this is the driver of Cab Seven. If you want to go home, press the call button.','BIT|One request received.','BIT|Two.','BIT|Oh.','SENNA|Six thousand two hundred and four little lights.','VEX|Senna, open the link. Bit, open the doors.',mum(5),mum(6),'BIT|Passenger number two has entered the vehicle. Would you like me to start a new shift?','VEX|Give us a minute.'],()=>{mode='end';silence();ui('END OF CHAPTER 01  /  THE SECOND CAB','The cold berths open. For the first time in thirty years, Bit turns off the meter.',['Play again',title])})}
function teamMissing(){return !flags.orra&&!flags.senn}function lead(){if(pier15())return hint15();if(cathedral())return hint13();if(orchard())return hint12();if(metro())return track11();if(flags.finish10)return 'Lounge receiver • Glass Meridian.';if(zone===12)return guide10();if(flags.chapter2&&!flags.briggs&&!flags.cleared9&&!flags.verdict)return 'Bay 13 distress call • southwest lounge receiver.';if(flags.chapter2)return flags.verdict?'Use lounge receiver • Deck 12.':'Use the lounge receiver.';if(flags.rescued)return 'Board the ark at Pier Nine.';return !flags.senn?'Meet Senna north of the shops in Sable City.':!flags.meter?'Inspect the yellow cab at the landing site.':!flags.ledger?'Read the east terminal in Pier Nine.':'Wake the passengers after the boss.'}
function tableau17(){if(pier15())return scene15();if(cathedral())naveArt13();if(orchard()&&echoArt12())return;if(orchard())vista12();else if(metro())c.drawImage(cityBG,0,0,480,270);else if(zone===12)art10();
let i=['VEX','BIT','ORRA','SENNA','KESH','ATLAS'].indexOf(speaker)
c.fillStyle='#05061ba9';c.fillRect(0,0,480,270)
for(let j=0;j<42;j++)rect((j*97+t*8)%480,(j*31+270-t*5%270)%270,2,2,'#c68aff88')
if(i===3||speaker==='MOTHER'){for(let j=0;j<5;j++)ring(240,134,50+((t*13+22*j)%110),'#b376ff66',1,.73)}
if(cathedral()&&saints.includes(speaker)){halo13(240,133,gold,95);divine13(12+saints.indexOf(speaker),240,227,190)}else if(cathedral()&&i<0&&speaker!=='MOTHER')icon(speaker==='SAINT ZERO'?5:10,240,212,140,icons13);else if(orchard()&&i<0)icon(speaker==='CHILD'?3:speaker.includes('MOUTH')?15:speaker.includes('BIT')?12:grove()===1?10:grove()===3?8:0,240,219,162,trees12);else if(speaker==='IRA')icon(13,240,216,155);else if(speaker==='SOL')icon(11,240,216,144);else if(i>=4)draw8(i,240,225,192);else if(i===3)psi(3,240,231,196)
else if(i>=0)sprite(i,240,223,179)
else if(speaker==='MOTHER'){for(let j=0;j<52;j++){let h=5+Math.abs(Math.cos(j*.3+t*4)*Math.sin(j*1.4+t*6))*47;rect(85+j*6,128-h,3,h*2,aqua)}}
else if(speaker==='IRA')icon(13,240,216,155);else if(speaker==='SOL')icon(11,240,216,144);else icon(11,240,207,126)
rect(143,231,194,23,dark);txt(speaker,240,247,13,clr[i]||aqua)}
function veil(){speak14(8);procB24(active,'VEIL');
let p=active;p.mp--;pulse=Math.min(4,pulse+(flags.end15==="stay"?3:2));active=null;p.g=0;anim={p,q:p,d:0,name:'VEIL',time:t,len:.95}
ui('SENNA  /  VEIL','Veil active. Up to four charges. Direct hits deal half damage.')}
function psiFX(a,r){
for(let j=0;j<7;j++){
let f=(r+j/7)%1
if(a.name==='VEIL'){for(let u of team)if(u.hp)ring(u.x,u.y-36,10+36*f,'#d58aff',1,1.15)}
else{let x=a.p.x-(a.p.x-a.q.x)*f,y=a.p.y-52+Math.sin(f*6.28)*25
ring(x,y,5+f*15,'#c583ff',2);rect(x-3,y-3,6,6,'white')}}
}

