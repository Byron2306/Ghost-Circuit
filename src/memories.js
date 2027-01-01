// VI — Two recollections share the same coordinates. Only the geometry and testimony change.
const station15=new Image
stage30(station15,'data:image/png;base64,{{assets/station.webp}}')

let art15,ripple15=-1
const lines15=[[0.5,3.8,"Bit, play both calls. Put one in each ear."],[5,8.8,"That little cough before I speak? I still do that."],[10,13,"There were two of us on the night shift."],[14,17.8,"I remember the rain. He remembers the smell of hot pennies."],[19,22.7,"We used to leave each other notes inside the clock."],[24,27,"I wrote this one tomorrow."],[28.2,32.9,"I made a copy of myself to stay with the people behind the doors."],[34,37.5,"I told him it would only be eleven minutes."],[39,43,"He spent thirty years counting to six hundred and sixty."],[44.5,47.5,"I know what you did. I was there."],[49,52,"My turn. You can let go now."],[53.2,57,"I don't want forgiveness. I want to take the next shift."],[58.2,61,"Two cups, please. He takes sugar."],[62.2,65.8,"For the first time in years, I can hear the rain."],[67,70,"Tell me when you're ready. I'll wait."],[71.3,74,"Nobody gets left on the platform."]]
const S15=i=>'SENNA|'+lines15[i][2],pier15=()=>zone>=35,room15=()=>zone-35
const copper15=()=>!!flags.copper15,hue15=()=>copper15()?'#ff856d':'#79eaff'
const nightmares15=[
 ['Dial Tone','Wrong number','drain'],['Empty Coat','Cold shoulder','rush'],['Hour Spider','Lost minute','delay'],['Ticket Moth','Fine print','venom'],
 ['Left Luggage','Excess weight','heavy'],['Last Usher','Blackout','guard'],['Tape Hound','Rewind','leech'],['Still Life','Exposure','shot'],
 ['Timekeeper','Dock pay','delay'],['Eavesdropper','Overhear','drain'],['Stand-in','Imitate','leech'],['The Promise','Start again','heavy']]
nightmares15.forEach(([n,skill,trait],i)=>roster.push({id:72+i,n:n.toUpperCase(),skill:skill.toUpperCase(),trait,hp:i<8?345+12*i:[905,950,1020,1620][i-8],s:i<8?42+i%4*4:56,d:i<8?42+i%4*3:57}))
const districts15=['Platform Zero','Lost Minutes','Switchboard','Cab Seven','Last Departure','Staff Kitchen']
const layout15=[
 [[36,47,14,'out','Nave'],[14,32,12,'d1','Clock'],[36,13,13,'d2','Exchange'],[58,32,14,'d3','Taxi'],[14,12,15,'d5','Kitchen'],[58,12,15,'d4','Departure'],[36,27,12,'log','Roster'],[52,44,4,'shop','Kiosk']],
 ...[1,2,3].map(i=>[[36,47,15,'back','Platform'],[15,33,[0,12,13,14][i],'rain',['','Timecard','Receiver','Meter'][i]],[57,33,[0,12,13,14][i],'dry',['','Watch','Cable','Mirror'][i]],[36,12,7+i,'trial',['','Clock face','Operator','Driver'][i]],[15,12,13,'phone','Payphone'],[57,12,4,'bag','Case'],[36,26,15,'sign','Notice']]),
 [[36,47,15,'back','Platform'],[36,11,11,'last','Senna'],[15,28,1,'coat','Raincoat'],[57,28,12,'count','Clock'],[36,32,13,'call','Line 2']],
 [[36,47,15,'back','Platform'],[36,14,12,'tea','Tea break'],[16,32,13,'book','Diary'],[56,32,14,'chair','Window']]]
layout15.forEach((row,i)=>{
 names.push(districts15[i]);points.push(row.map(([a,b,k,id,n])=>{let key='m'+i+'_'+id;labels[key]=n;return [a,b,k+120,key]}))
 regions[35+i]=[[0,1,2],[1,2,3,4],[0,3,5,7],[1,4,6,7],[4,5,6],[2,3,7]][i].map(j=>72+j)
})
const count15=key=>[1,2,3].filter(i=>flags[key+i]).length
const seals15=()=>count15('truth15'),phones15=()=>count15('phone15')
function flush15(){for(let z=35;z<41;z++)delete plans[z];ripple15=-1}
function tiles15(i,j,g){
 if(i<6||i>66||j<6||j>50)return 9
 let x=Math.abs(i-36)
 if(g>=1&&g<=3&&j===21)return Math.abs(i-(copper15()?50:22))<=2?6:9
 if(x<=2||[12,26,32,33,44,47,20,22].some(y=>Math.abs(y-j)<=1)||[14,15,16,22,50,56,57,58].includes(i))return 6
 return [x%10<6&&j%8<6,x%8<5,x%11<7&&j%5!==0,(x+j)%10<5,x%7<4&&j%6<5,j%8<5&&x%12<9][g]?9:6
}
function shift15(){
 if(mode!=='walk')return
 let prior=flags.copper15;flags.copper15=!prior
 if(!pass(...round())){flags.copper15=!!prior;return flash14('STEP OFF THE BRIDGE')}
 flush15();ripple15=t;linkTone();walk()
}
function jump15(i){distance=70;dock(35+i,36,i?44:40)}
function hint15(){
 let i=room15()
 if(!i)return flags.end15?'The shift is over. Visit the Kitchen or take the cab to the Nave.':seals15()===3?'All three memories restored. Departure is northeast. The Kitchen is northwest.':'Investigate Clock, Exchange and Taxi in any order. Map sets a path. R switches memories.'
 if(i===4)return flags.end15?'Visit the platform to go home.':'Hear the second call, then face Senna in the north. Use Anchor before Start Again.'
 if(i===5)return 'Two cups are cooling on the table. Ask about the missing shift.'
 if(flags['truth15'+i])return 'Truth restored. Optional payphone northwest. Return south.'
 if(!flags['rain15'+i])return 'Read the western clue in Rain. R switches memories. Map sets a path.'
 if(!flags['dry15'+i])return 'Read the eastern clue in Copper. Try R to switch.'
 return 'Cross the lit bridge and confront the witness in the north. Notes holds both clues.'
}
function map15(){
 mode='map';ui(districts15[room15()]+'  /  '+(copper15()?'COPPER':'RAIN'),hint15(),...visible().map(p=>[label(p),()=>go11(p[3])]),['Back',walk])
}
const clues15=[
 [],
 ['The lift broke at 02.09. Back by 02.20, in my own hand.','A watch stopped at 660 seconds. Hot copper on the strap.'],
 ['Mum rang twice. Bit picked up on the second ring.','One ring for yes. Two to ask permission to come in.'],
 ['Rain on the glass. Vex marked with a yellow star.','A star drawn in the steam on the inside of the window.']]
function journal15(i=room15()>=1&&room15()<=3?room15():1){
 mode='map';ui('FIELD NOTES  /  '+districts15[i]+'   •   '+phones15()+'/3 CALLS','RAIN • '+(flags['rain15'+i]?clues15[i][0]:'West clue missing.')+'   COPPER • '+(flags['dry15'+i]?clues15[i][1]:'East clue missing.'),...[1,2,3].map(j=>[districts15[j]+(flags['truth15'+j]?' ✓':''),()=>journal15(j)]),['Objective',()=>talk(['BIT|'+hint15()],walk)],['Close',walk])
}
function quick15(){
 mode='memory';ui('VI  /  THE WAR OF MEMORIES','Quick start • LV 14, six crew. Choose Orra’s decision. For your own Chapter V run, load its save and choose Pier Nine.',
 ...['Watch','Rupture','Release'].map((n,i)=>[n,()=>{
 start();xp=1340;equip=party.map(()=>[2,2]);boost=i===1?23:14;kit=11;credits=1800;smoke=2
 Object.assign(flags,{preview15:true,chapter2:true,verdict:'names',cleared9:true,rescued:true,boarded:true,finish10:true,landed11:true,done11:'choice',arr12:true,reveal12:true,ending12:'door',bell12:true,bone12:true,organ12:true,silenced12:true,enter13:true,birth13:true,won13:true,saint13:i===2,end13:['chair','break','open'][i],god0:'Free',god1:'Free',god2:'Free',atlas:true,kesh:true,orra:true,senn:true,teaDone:true,prayer9Done:true,star9Done:true,brace9Done:true,bloom9Done:true,order:[3,0,2,1,4,5]});silence();approach15()
 }]),['Resume VI',newest14(5)?()=>loadGame(6):null],['Title',title])
}
function approach15(){
 if(crossingNeeded56(5,approach15))return
 mode='memory';silence();ui('VI  /  THE WAR OF MEMORIES','The first call has been waiting thirty years. The second is coming from inside the cab. Both callers ask to speak to Senna alone.',
 ['Answer',()=>{
 if(flags.enter15)return jump15(0)
 let absent=!flags.senn;flags.senn=flags.enter15=true
 if(!flags.order)flags.order=[3,...squad().filter(u=>u.i!==3).map(u=>u.i)]
 jump15(0)
 talk([...(absent?['BIT|I traced the first call to the ticket window in Sable. He asked us to pick him up.','SENNA|You have my ticket. I think I have yours.']:[]),
 S15(0),'LEFT EAR|This is Senna at Pier Nine. Please send a relief operator.','RIGHT EAR|This is Senna at Pier Nine. Please don’t send him back.',S15(1),
 'BIT|I can hear the rain on the left. The right microphone is in somebody’s mouth.',
 flags.end13==='chair'?'ORRA|I know that sound. It’s a person counting the seconds until someone else takes the chair.':flags.end13==='break'?'ORRA|We cut power to the Cathedral. Why can I still hear a clock?':'ORRA|The gods have gone. Someone has been doing their work by hand.',
 'SENNA|Will you come in with me? You can leave whenever you like.','VEX|Yes. Give me your hand.',
 'VEX|Senna? Whose other hand am I holding?',S15(2),
 'PIER NINE|Shift between Rain and Copper with R. Investigate the three stations in any order. Map lets you walk to a landmark.'],walk)
 }],['Nave',()=>go13(0)])
}
function say15(...v){talk(v,walk)}
function use15(id){
 if(id==='stray')return find47()
 if(id==='booth')return room47()
 let i=room15(),f=flags
 if(id==='out')return go13(0)
 if(id==='back')return jump15(0)
 if(id==='shop')return shop(2)
 if(id==='log')return say15('ROSTER|On duty • Senna. Relief • Senna. Next of kin • Please leave this line blank.',S15(3),'BIT|The paper is wet on one side. It’s warm on the other.')
 if(/^d[1-5]$/.test(id)){
 let n=+id[1]
 if(n===4&&seals15()<3)return say15('TURNSTILE|'+seals15()+'/3 memories. Find the Clock, Exchange and Taxi.')
 if(n===5&&phones15()<3)return say15('STAFF ONLY|Someone is ringing the payphone in each of the three memories. Answer all three. '+phones15()+'/3')
 return jump15(n)
 }
 if(id==='sign')return say15('NOTICE|In Rain the west bridge stands. In Copper, take the east bridge. The booths agree on one detail. Consult Notes.', ['','CLOCK|Your watch is running backwards. Your pulse has politely agreed to keep up.','EXCHANGE|Every receiver in the building is breathing. Hold your breath and they all stop.','BIT|I just saw my own wreck go past. The customer gave me five stars.'][i])
 if(id==='bag'){f['m'+i+'_bag']=true;credits+=125;kit+=2;smoke++;return say15('LEFT LUGGAGE|Two kits, mist and 125 credits. The tag has your name and tomorrow’s date.')}
 if(id==='phone'){
 if(f['phone15'+i])return say15('RECEIVER|You can hear a kettle coming to the boil.')
 f['phone15'+i]=true
 return say15(...[[''],['CALLER|I’m on my break. If I hang up they’ll know I can hear them. Will you stay on the line?','SENNA|Of course.','BIT|Eleven minutes pass. My clock records eleven years.'],['CALLER|I forgot his favourite song. Could you hum the noise the meter makes?','BIT|I was designed specifically to avoid making that noise.','THE LINE|Bit hums until the shaking stops.'],['CALLER|There are two mugs by the sink. Do you think it means he was going to come back?','VEX|I think he still is.']][i],'BREAK ROOM  /  '+phones15()+' OF 3|'+(phones15()===3?'The staff door opens northwest of Platform Zero.':'Answer the other payphones.'))
 }
 if(id==='rain'||id==='dry'){
 let b=id==='dry'
 if(b!==copper15())return say15('NO SIGNAL|Shift to '+(b?'Copper':'Rain')+' with R and try again.')
 f[id+'15'+i]=true
 return say15((b?'COPPER|':'RAIN|')+clues15[i][+b],...[
 [],[b?'VEX|The watch is ticking inside my wrist. I took it off two minutes ago.':S15(4),b?'SENNA|That’s an old trick. It’s counting you now.':S15(5)],
 [b?'OTHER SENNA|You can come in. Just don’t let him see me looking out through your eyes.':'MOTHER|Say something only my child would know.',b?'VEX|I blinked with my eyes open.':'VEX|Mum, you’re on the wrong end of the call.'],
 [b?'BIT|That mark is on the inside of my windscreen. I have never had an inside.':'VEX|I remember trying to rub it off.',b?'OTHER SENNA|I kept drawing it whenever the glass cleared.':'SENNA|I made the ink waterproof so you could find your way back.']][i])
 }
 if(id==='trial')return trial15(i)
 if(id==='book')return say15('DIARY|Day 1. Eleven minutes.','DIARY|Day 2. Eleven minutes.','DIARY|Day 10,957. Today I washed his cup as well as mine.','SENNA|He even put it upside down. I hate finding dust in my tea.')
 if(id==='chair')return say15('WINDOW|The cab pulls up outside. A man gets out and hurries toward the door.','WINDOW|He walks past the window again. And again. He is wearing through the soles of his shoes.')
 if(id==='tea'){
 if(f.tea15)return say15('BIT|The spoons are touching. Neither of them has to eat alone.')
 f.tea15=true;return say15(S15(12),'OTHER SENNA|You remembered.','SENNA|I remembered how you take it. I forgot that you get thirsty.','OTHER SENNA|If we get out, I want a name of my own.','VEX|Pick one.','OTHER SENNA|Eleven. I want it to mean me whenever he hears it.','TWO CUPS|A third answer is available at the last departure.')
 }
 if(id==='coat')return say15('POCKET|A yellow star, hundreds of times, until the pen ran out. Underneath the ink someone kept writing with the point.')
 if(id==='count')return say15('CLOCK|657. 658. 659.','BIT|The last second has thirty years of fingerprints on it.')
 if(id==='call')return second15()
 if(id==='last')return last15()
}
function trial15(i){
 if(flags['truth15'+i])return say15('WITNESS|The glass has cleared. Your reflection takes a moment to catch up.')
 if(!flags['rain15'+i]||!flags['dry15'+i])return say15('WITNESS|Bring me both accounts. The western booth speaks in Rain. The eastern booth speaks in Copper.')
 const [question,options,answer]=[[],['How long was your break?',['Nine minutes','Eleven minutes','Twenty minutes'],1],['What did you hear before the door opened?',['Two rings','One ring','Silence'],0],['What did you draw to find her again?',['A cab','A face','A star'],2]][i]
 mode='choice';ui('CROSS-EXAMINATION  /  '+districts15[i],question,...options.map((n,j)=>[n,()=>{
 if(j!==answer)return talk(['WITNESS|'+n+'. Shall I put that in your head instead?','BIT|I made a copy of the original statements. Check Notes.'],walk)
 talk([['','TIMEKEEPER|Eleven minutes. You have accrued a little overtime.','EAVESDROPPER|The first ring was a question. The second one was your voice pretending to be hers.','STAND-IN|Let me show you what she looked like from the wrong side of the glass.'][i]],()=>offer15(i))
 }]),['Notes',()=>journal15(i)],['Leave',walk])
}
function offer15(i){
 mode='choice';ui(nightmares15[7+i][0].toUpperCase()+'  /  MEMORY FIGHT','Senna’s Anchor cancels the next central enemy skill and marks it. Each witness acts twice per skill. Strike to regain energy.',
 ['Engage',()=>conflict('mind'+i,[[ ],[74,80,75],[72,81,79],[78,82,73],[77,83,74]][i])],['Formation',()=>lineup()],['Leave',walk])
}
function won15(i){
 if(i===4){flags.free15=true;checkpoint14();return ending15()}
 flags['truth15'+i]=true
 let v=[[],
 ['TIME CARD|Relief overdue. Operator may leave once relieved.','SENNA|My replacement used to knock on the glass with a coin. I could hear it in my sleep.','VEX|What did he look like?','SENNA|I never turned around.'],
 ['MOTHER|Senna, can you hear me? I’m at your door.','OTHER SENNA|You came yesterday. And the day before. I can’t keep making you a house to walk into.','ORRA|I saw her come in.','VEX|And he saw her stay outside. Both recordings are real.'],
 ['VEX|I remember the star. I don’t remember sitting in the cab twice.','BIT|You only rode once. Someone stayed behind and practised getting you out.','OTHER SENNA|I got very good at waving.']][i]
 if(seals15()===3)v.push(S15(6),S15(7),S15(8),'KESH|What happened when he reached the last number?','OTHER SENNA|Someone told me to start again.','BIT|Departure is open. There’s another call waiting on Line 2.')
 v.push('MEMORY  /  '+seals15()+' OF 3|'+(phones15()<3?'The payphone is northwest. Return south when ready.':'The staff kitchen is open on Platform Zero.'))
 checkpoint14();talk(v,walk)
}
function second15(){
 flags.call15=true
 say15('OTHER SENNA|I know what you did. I was there.','SENNA|I came back to the window. There was nobody there.','OTHER SENNA|Yes. I could see you. You read the little sign I made.','VEX|What did it say?','OTHER SENNA|Back in eleven minutes.',
 flags.ending12==='door'?'KESH|I planted a door. If he wants it, we can give him somewhere to go.':flags.ending12==='keep'?'KESH|There is room in the garden. I know how to carry a second voice.':'KESH|I cut the roots. I can still hear every pilot when I close my eyes.',
 'OTHER SENNA|You can stop the clock. Don’t stop me.')
}
function last15(){
 if(flags.end15)return epilogue15()
 if(!flags.call15)return say15('BIT|Someone is on Line 2. The red booth is just south of here.')
 if(flags.free15)return ending15()
 talk(['THE PROMISE|You promised those people someone would stay. Shall I play it back?','SENNA|All the passengers are home.','THE PROMISE|Someone. Will. Stay.','ORRA|An order without an ending. It grew a face so you’d obey it.',S15(15)],()=>offer15(4))
}
function ending15(){
 mode='memory'
 ui('SIX HUNDRED AND FIFTY-NINE','The clock needs one last second. Both men reach for it. Who gets the morning?',
 ['Share the rain',()=>finish15('rain')],['Trade places',()=>finish15('stay')],[flags.tea15?'Two tickets':'Locked • Tea for two',flags.tea15?()=>finish15('both'):null],['Decide later',walk])
}
function finish15(k){
 if(flags.end15)return epilogue15()
 flags.end15=k;checkpoint14()
 let v=k==='both'?[S15(14),'ELEVEN|I would like to finish my tea.','BIT|The meter is off.','THE CLOCK|Six hundred and sixty.','ELEVEN|Does the sky always make that noise?','SENNA|Only when it rains.','BIT|Passenger count increased by one. For once, the paperwork is immaculate.']:
 k==='rain'?['SENNA|We could keep both memories. You get to say no.','OTHER SENNA|Will I still know which ones were mine?','SENNA|I don’t know.','OTHER SENNA|Then tell me which hand you’re holding.','SENNA|My left.','OTHER SENNA|My right. All right.',S15(13),'VEX|He reaches up with both hands to check that he has one face.']:
 [S15(11),'OTHER SENNA|You know you don’t have to.','SENNA|I know. That’s how I know this time it’s me asking.',S15(10),'VEX|The man who gets into the cab looks exactly like Senna. He asks where we keep the sugar.','BIT|I set a timer for eleven minutes. I will go back myself.']
 talk(v,epilogue15)
}
function epilogue15(){
 mode='memory'
 let k=flags.end15
 ui('VI COMPLETE  /  '+({rain:'ONE PAIR OF EYES',stay:'RELIEF OPERATOR',both:'TWO TICKETS'})[k],({rain:'Mind Spike gains 12 damage.',stay:'Veil adds three charges.',both:'Begin each battle with one extra shield charge.'})[k]+' The clock advances. Somewhere in Sable, every ticket machine prints the same destination. EARTH.',
 ['Chapter VII',enter29],['Platform',()=>jump15(0)],['Nave',()=>go13(0)],['Save',saveGame])
}
function initFight15(){if(!pier15())return
 if(mission.startsWith('mind'))foes[1].anchored=false
}
function powers15(p){
 if(p.i!==3||!flags.enter15)return []
 let q=mission.startsWith('mind')&&foes[1].hp?foes[1]:enemy
 return [['Anchor −1',p.mp?()=>{
 choose(q);p.mp--;q.guard=false;q.mark=true;if(!q.cut20&&!q.recoverB)q.g=Math.max(0,q.g-32);if(q.kind?.id>=80)q.anchored=true
 speak14(9);act(q,42+boost+(pair47(0)?18:0),'ANCHOR')
 }:null]]
}
function attack15(p,q,d){
 if(p.anchored){p.anchored=false;return act(q,0,'ANCHORED')}
 switch(p.kind.id){
 case 80:team.forEach(u=>u.g=Math.max(0,u.g-38));break
 case 81:team.forEach(u=>u.mp=Math.max(0,u.mp-1));break
 case 82:p.hp=Math.min(p.max,p.hp+65);break
 case 83:for(let u of team)if(u.hp&&u!==q)u.hp=Math.max(1,u.hp-13);p.hp=Math.min(p.max,p.hp+56);break
 }
 act(q,Math.round(d*1.28),p.kind.skill)
}
function split15(){
 let p=foes[1];p.split15=true;p.s=61
 for(let u of [foes[0],foes[2]]){u.hp=Math.max(112,u.hp);u.g=0}
 let keep=chosen
 talk(['THE PROMISE|Back in eleven minutes. Back in eleven minutes. Back in eleven minutes.','OTHER SENNA|It’s wearing my face. Please don’t let it use my voice.',S15(9),'SECOND SHIFT|The attendants return. Anchor the Promise to stop it healing.'],()=>{silence();mode='battle';choose(keep.hp?keep:p);ui('SECOND SHIFT','The clock runs faster.')})
}
function battleHud15(){
 if(mission==='mindFare'&&foes[1].hp){let p=foes[1];if(p.last47&&!p.anchored&&(foes[0].hp||foes[2].hp)){rect(98,69,125,14,dark);txt('REWIND '+p.last47+' HP',160,79,10,pink)}}
 if(!mission.startsWith('mind')||!foes[1].hp)return
 let p=foes[1];rect(91,52,167,16,dark);txt(p.anchored?'◆ ANCHORED':p.kind.skill+(p.count%2?' NEXT':' IN 2'),174,64,10,p.anchored?aqua:gold)
 if(anim?.name==='ANCHOR'&&!reduce){let q=anim.q,r=(t-anim.time)/anim.len;for(let j=0;j<3;j++)ring(q.x,q.y-44,Math.max(1,55*(1-r)+j*5),hue15(),1)}
}
function prop15(i,x,y,w){
 let box=[[0,0,311,310],[314,0,310,309],[629,0,310,307],[942,0,311,310],[0,314,311,285],[315,313,309,298],[628,312,313,294],[943,312,310,286],[0,601,312,338],[315,610,300,328],[619,614,304,325],[925,599,329,341],[0,944,312,310],[317,945,245,309],[566,986,366,260],[941,943,313,311]][i]
 let [a,b,u,v]=box.map(n=>Math.round(n*art15.width/1254))
 let h=w*v/u
 c.drawImage(art15,a,b,u,v,Math.round(x-w/2),Math.round(y-h),w,h)
}
function rain15(){
 if(reduce)return
 for(let j=0;j<67;j++){
 let y=(j*53+t*(80+28*(j%6)))%270
 rect((j*73+cv.width-y*.11)%cv.width-margin16,y,1,2+j%6,'#beeaff51')
 }
}
function opening15(){
 c.drawImage(station15,0,0,480,270);rain15()
 rect(0,187,480,83,'#070921ca')
 txt('C H A P T E R    V I     /     P I E R    0 9',240,207,10,gold)
 txt('THE WAR OF MEMORIES',240,235,24,'#f1f6ff')
 txt('0 2 : 0 9     •     0 2 : 2 0',240,255,10,aqua)
}
function scene15(){
 c.drawImage(station15,0,0,480,270);rect(0,0,480,270,copper15()?'#36051e94':'#05082586')
 let i=['VEX','BIT','ORRA','SENNA','KESH','ATLAS'].indexOf(speaker),other=['ELEVEN','OTHER SENNA','RIGHT EAR'].includes(speaker)
 if(i===3||other||speaker==='LEFT EAR'){
 for(let j=0;j<2;j++){
 c.save();if(j){c.translate(480,0);c.scale(-1,1);c.filter='hue-rotate(110deg)'}
 c.globalAlpha=j===Number(other)?1:.28;psi(j?2:3,136,238,184);c.restore()}
 for(let j=0;j<16;j++)rect(239+Math.sin(j*18)*3,j*17,2,17,'#f5d8b586')
 }else if(i>=4)draw8(i,240,225,179)
 else if(i>=0)sprite(i,240,222,162)
 else prop15(({'THE PROMISE':11,'TIMEKEEPER':8,'EAVESDROPPER':9,'STAND-IN':10,'BIT':14,'VEX':14,'CALLER':13,'MOTHER':13,'WITNESS':5,'CLOCK':12,'WINDOW':14})[speaker]??12,240,218,144)
 rain15();rect(0,248,480,22,dark);txt('PIER NINE     /     '+(other?'LINE 02':districts15[room15()].toUpperCase()),240,263,11,other?pink:aqua)
}
function floor15(x,y,i,j,k,r){
 let g=room15(),h=hue15(),u=x-12,v=y-12,red=copper15()
 if(k===9){
 rect(u,v,24,24,'#050616')
 if(i<6||j<6||i>66||j>50){if(r>.6)rect(x,y,2,1,h+'66');return}
 rect(u+1,v+1,22,22,red?'#401329':'#19253d')
 rect(u+2,v+3,20,15,'#080c20')
 for(let z=0;z<4;z++)rect(u+4+4*z,v+5,2,9,r>.68?gold+'88':h+'38')
 rect(u,v+20,24,2,h+'63')
 if(j===21&&g>=1&&g<=3){rect(u,v+2,24,16,'#080515');rect(u,v+6,24,2,pink);rect(u,v+15,24,1,pink)}
 else if(i%3===0&&j%3===0&&r>.35){c.save();c.globalAlpha=.68;prop15([15,12,13,14,1,12][g],x,y+10,32);c.restore()}
 return}
 rect(u,v,24,24,red?'#2c1129':['#101e36','#22183c','#101e31','#112437','#1d1636','#241b31'][g])
 rect(u+1,v+1,23,22,red?'#401c2c':'#203554')
 rect(u+1,v+1,23,1,h+'34');rect(u+1,v+3,22,17,'#05031b47')
 if(r>.45)rect(u+3,v+10,14,2,h+'19')
 if(i===34||i===38){rect(x-2,v,4,24,'#080b22');rect(x,v,1,24,gold);rect(x-3,v+3,7,2,gold)}
 if(j===21&&g>=1&&g<=3){rect(u,v,24,24,h+'66');rect(u,v+10,24,2,h)}
 if(g===1&&(i+j)%5===0)txt(red?'659':'660',x,y+3,8,h+'70')
 if(g===2&&j%6===0)for(let q=0;q<3;q++)rect(u,y+q*3,24,1,h+'60')
 if(g===3&&j%4===0&&i%2===0)rect(u+4,y,16,2,'#ffdc7366')
 if(g===4&&r>.75)txt('11',x,y+4,10,'#ee699862')
 if(g===5&&(i+j)%2)rect(u,v,24,24,'#ed925927')
}
function lead15(x,y){
 c.save();c.globalAlpha=.33;c.translate(x+4,2*y+14);c.scale(-1,-1);explorer59(3,0,y+10,43,face,stride,walking);c.restore()
 ring(x,y+4,13,hue15(),1,.32)
 explorer59(3,x,y+11,43,face,stride,walking)
}
function atmos15(){
 if(mode!=='walk')return
 if(!copper15())rain15()
 else if(!reduce)for(let j=0;j<38;j++)rect(j*101%cv.width-margin16,270-((t*22+j*61)%270),2,2,'#ff975e99')
 if(!reduce&&t-ripple15<.74&&t>=ripple15)for(let j=0;j<4;j++)ring(240,135,12+j*13+(t-ripple15)*380,hue15()+'99',1)
 rect(151,4,179,16,dark);txt((copper15()?'COPPER':'RAIN')+'   /   '+seals15()+' OF 3   •   R',240,16,10,hue15())
 if(!flags.end15&&!reduce&&Math.sin(t*.52)>.94){c.save();c.globalAlpha=.34;psi(3,480-(X*9)%430,193,71);c.restore()}
}
// The station is reflected under the glass floor. The second passenger follows past positions.
let footprints15=[],lastStep15='',lastRoom15=-1
function glass15(ox,oy){
 let g=room15(),red=copper15(),h=hue15()
 c.save()
 c.globalCompositeOperation='screen'
 c.globalAlpha=red?.29:.24
 let a=Math.floor(ox*.09),b=Math.floor(oy*.1)
 c.drawImage(station15,a-margin16,b,642+2*margin16,416)
 c.restore()
 let start=Math.max(6,Math.floor(-oy/24)),end=Math.min(50,start+12)
 for(let i of [11,27,45,61]){
 let x=ox+i*T;if(x< -32||x>512)continue
 for(let j=start;j<=end;j++){
 if(j%4!==0||tile(i,j)!==9)continue
 let y=oy+j*T
 rect(x-10,y-7,21,14,'#0a101e');rect(x-9,y-5,19,2,h);rect(x-1,y-27,2,21,'#14162f')
 rect(x-9,y-29,19,4,h);rect(x-11,y-30,23,2,'#061627')
 for(let n=0;n<4;n++)rect(x-11+n*2,y-25,22-n*4,11+n*4,h+'15')
 }}
 if(g>0&&g<4){
 let x=ox+36*T,y=oy+21*T
 if(y>0&&y<270){rect(x-62,y-9,124,17,dark);txt(red?'COPPER BRIDGE  →':'←  RAIN BRIDGE',x,y+3,10,h)}
 }
 if(reduce||mode!=='walk'||flags.end15)return
 let key=round().join()
 if(lastRoom15!==zone){lastRoom15=zone;footprints15=[];lastStep15=''}
 if(key!==lastStep15){lastStep15=key;footprints15.push(here());if(footprints15.length>6)footprints15.shift()}
 if(footprints15.length===6){
 let [u,v]=footprints15[0],x=ox+u*T,y=oy+v*T
 c.save();c.globalAlpha=.32+.12*Math.sin(t*3)
 if(red)prop15(1,x,y+10,41);else psi(3,x,y+10,43)
 c.restore()
 }
}
