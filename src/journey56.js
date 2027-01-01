// Story milestones describe arrivals. Location still selects the six regional
// encounter tables, including when the crew goes back for unfinished business.
const roman56=['I','II','III','IV','V','VI','VII']
const titles56=['The chipped cup','Sundays','A table for eight','The fourth hand','Relief operator','One more passenger']
const landed56=['chapter2','landed11','arr12','enter13','enter15','signal29']
const cleared56=['depart54','finish10','done11','ending12','end13','end15']
function journey56(f=flags){
 let i=6
 while(i&&!f[landed56[i-1]]&&!f[cleared56[i]])i--
 const next=i<6&&f[cleared56[i]]?i+1:0
 return {i,next,label:roman56[i]+' • '+arcs54[i]}
}
function region56(z,f){
 return z>=35?5:z>=28?4:z>=22?3:z>=13?2:z===12||z>=8&&z<=11&&f.chapter2?1:0
}
function valid56(f){
 const j=journey56(f)
 if('cup56' in f&&![1,2].includes(f.cup56))return false
 if('passage56' in f&&(!Number.isInteger(f.passage56)||!j.next||f.passage56!==j.next))return false
 return !('reels56' in f)||Number.isInteger(f.reels56)&&f.reels56>0&&f.reels56<(1<<(j.next||j.i))
}
let crossing56=null
function scene56(n,f=flags){
 const reserved=f.cup56===1
 switch(n){
 case 1:return [
  f.depart54==='core'?'BIT|Vex, I know what left means. I just can’t find it anymore.':
  f.depart54==='mum'?'BIT|Cab Forty has room for one more. They’ve put a baby in the glove compartment.':
  f.depart54==='ark'?'BIT|Six thousand two hundred and four fares and precisely one tip. It’s a radish.':
  'BIT|The other cab has turned its meter off too. I think we’ve started a union.',
  f.depart54==='core'?'VEX|Then you read the street names. I’ll steer.':'VEX|You can put the meter back on when we’re out of sight.',
  'BIT|Something’s rolling under your seat.',
  'VEX|Mum’s cup. Look at that chip. I bit it when I was four.',
  'BIT|Your dental records suggest you won.',
  'VEX|When she worked nights she’d put it out with mine. Handles touching. So I’d know she’d come in while I was asleep.',
  'BIT|Vex. The other handle just moved.',
  'VEX|We’re in free fall. Everything moves.',
  'BIT|It moved against the spin.']
 case 2:return [
  'COPY|Could you turn me round? I’ve seen the back of your head for thirty years.',
  'VEX|Sorry. I didn’t know you could see out of the fare display.',
  'COPY|Only when somebody pays. Your robot’s been feeding it the same coin since we left.',
  'BIT|My retirement fund.',
  f.verdict==='names'?'COPY|Mara’s been reading me the names on your list. She got to mine twice.':'COPY|You hid the passenger list. How do I prove I was ever on board?',
  !f.cup56?'VEX|We’ve got a spare seat.':reserved?'VEX|I kept Mum’s place. I didn’t think there’d be two of you.':'VEX|I left a seat for whoever got here first. It’s yours.',
  'COPY|I don’t want her seat. I want a Sunday.',
  'VEX|What would you do with it?',
  'COPY|Burn the toast. Open the windows. Spend the rest of the morning deciding whether to get dressed.',
  'BIT|Glass Meridian traffic control wants to know what we’re carrying.',
  'VEX|A woman on her day off.']
 case 3:return [
  f.done11==='shell'?'COPY|They fitted my hands yesterday. I’ve broken three cups. Let me hold the cheap one.':
  f.done11==='net'?'COPY|I rented the kettle for ten minutes. I can feel the water getting hot.':
  'COPY|My hearing’s on Thursday. I’ve practised saying “I haven’t decided yet.”',
  'KESH|Will you ask them to stop cutting the trees?',
  'COPY|Those are municipal speakers. They don’t grow.',
  'KESH|Then why are there rings inside them?',
  'VEX|Bit. Kill the sound.',
  'BIT|I pulled the whole bloody plug.',
  'KESH|When I was small, my mother tapped the table once for each of us. We tapped back so she could count us in the dark.',
  'VEX|I heard seven.',
  'KESH|There were eight.',
  'VEX|Give me your hand.',
  'KESH|Please don’t make me answer alone.',
  'VEX|On three. One. Two.',
  'ATLAS|That eighth knock was mine. I hope the table can be repaired.',
  ...(f.briggs?['BRIGGS|Give me a clamp and ten minutes. You lot keep tapping.']:[])]
 case 4:return [
  f.ending12==='cut'?'KESH|I have spent an hour trying to remember what she carried home from the market.':
  f.ending12==='keep'?'KESH|They’re asleep in me. If I cough, a thousand children turn over.':
  'KESH|One of the children came back through the door. He wanted to know if he could leave again.',
  'VEX|I used to ring Mum at work. I’d hang up as soon as I heard her breathe.',
  'KESH|Did she know?',
  'VEX|She’d call straight back and hang up on me.',
  f.orra?'ORRA|May I borrow that cup? My fourth hand has started doing something I didn’t ask it to do.':'BIT|Look at the cup. Something’s tapping on the inside.',
  'KESH|That isn’t our knock.',
  f.orra?'ORRA|Name. Fault. Power. Three beats. At the Cathedral we used to stop there.':'BIT|Three knocks, then a gap. It’s coming from the Cathedral.',
  'VEX|What happens if I tap back?',
  f.orra?'ORRA|You give the machine a chance to refuse. Your mother was the first person who ever waited for my answer.':'BIT|A temple relay just answered. Her name is Orra. She wants to know who taught you the fourth beat.']
 case 5:return [
  f.end13==='chair'?'ORRA|My turn lasted one second. I spent it wondering whether the next person would come.':
  f.end13==='break'?'ORRA|I cut the circuit. My hand still reaches for the switch every time somebody takes a breath.':
  'ORRA|Systole sent a postcard. It’s a picture of a chair with absolutely nobody in it.',
  'BIT|There’s a call on the old dispatch line. Someone’s been holding for eleven minutes.',
  'VEX|Put him through.',
  'OTHER SENNA|Is the relief operator there yet?',
  'ORRA|Who told you somebody was coming?',
  'OTHER SENNA|You did. You said you only needed a second.',
  'ORRA|I gave every bed in that ward a second. I never asked whose clock it came off.',
  ...(f.senn?['SENNA|Vex, I’m sitting beside you. Please ask the man on the phone what he’s holding.']:[]),
  'VEX|What have you got in your hand?',
  'OTHER SENNA|A little yellow cup. There’s a tooth mark on the rim.',
  'BIT|Vex. I’m looking at it right now.']
 case 6:return [
  f.end15==='both'?'SENNA|Eleven won’t go to bed. He thinks if he falls asleep somebody will put him back on shift.':
  f.end15==='stay'?'SENNA|I know where the sugar is now. I don’t know which of us used to take it.':
  'SENNA|I remember both sides of that phone call. On one side you were crying. On the other I was too busy listening for my replacement to hear you.',
  'VEX|I owe you a cup of tea.',
  'SENNA|You brought me one every night.',
  'VEX|I was six.',
  'SENNA|Then who was it that came down the corridor humming your song?',
  'BIT|There’s a maintenance request from the galley. It predates the galley.',
  'VEX|Read it.',
  reserved?'BIT|“Please keep my place. I’m still bringing the others in.”':'BIT|“Leave the spare seat free. There’s always one more.”',
  'SENNA|The note you hum at the end. You always go up.',
  'VEX|Mum used to sing the other half.',
  'BIT|I’ve switched every speaker off.',
  'VEX|I know. Put your hand on the wall.']
 }
}
function finishCross56(){
 const s=crossing56
 if(!s)return
 crossing56=null;shot17=null;auto17=false;silence()
 if(!s.replay){
  flags.reels56=(flags.reels56||0)|1<<(s.n-1)
  delete flags.passage56
  checkpoint14(true)
 }
 s.after()
}
function runCross56(n,after,replay=false){
 crossing56={n,after,replay}
 talk(scene56(n),()=>{
  if(n!==1)return finishCross56()
  if(flags.cup56)return reply56(flags.cup56)
  if(replay)return finishCross56()
  mode='choice'
  ui('CAB SEVEN  /  THE EMPTY SEAT','Bit opens the passenger door. Vex sets down the cup.',
   ['Keep Mum’s place',()=>chooseCup56(1)],['Leave it open',()=>chooseCup56(2)])
 })
}
function chooseCup56(k){
 flags.cup56=k
 checkpoint14(true)
 reply56(k)
}
function reply56(k){
 talk([k===1?'VEX|Leave it there. She’ll know I waited up.':'VEX|Whoever gets here first. That’s how a taxi works.',
 'BIT|The ship just flashed its headlights.',
 'VEX|Flash ours back.'],finishCross56)
}
function crossingNeeded56(n,after){
 if(preview30()||bank14(flags)||journey56().next!==n||((flags.reels56||0)&1<<(n-1)))return false
 flags.passage56=n
 checkpoint14(true)
 runCross56(n,after)
 return true
}
function resumeCross56(){
 const n=flags.passage56
 if(n)runCross56(n,[null,depart54,arrival11,arrive12,approach13,approach15,enter29][n])
}
function replay56(n){
 if(mode!=='walk'||!(flags.reels56&1<<(n-1)))return
 runCross56(n,walk,true)
}
function coda56(){
 if(!flags.cup56)return []
 return [[0,'BIT','There are two cups on the dashboard. I put the chipped one in the sink.'],
 [3,'MOTHER',flags.cup56===1?'Thank you for keeping my place, Vex. I came in every night. You were always asleep.':'You left a seat for a stranger. That was how I knew it was safe to ask for a ride.'],
 [1,'VEX',flags.home29===1?'Let them hear the other half, Mum. I’ll take the high part.':'We can wait up together this time.'],
 [0,'CAB SEVEN','In the dark, two handles touch.']]
}

// Six short legs between seven lights. The handles meet on the final line.
function paintCross56(s){
 const n=crossing56.n,u=(s.index-1+(reduce?1:Math.min(1,(t-s.born)*2)))/s.total
 rect(185,18,110,23,'#060b22dc')
 rect(192,35,96,1,'#495478')
 rect(192,35,Math.round(16*(n-1+u)),1,aqua)
 for(let k=0;k<7;k++)rect(190+16*k,34,4,3,k<n?aqua:k===n?gold:'#777d9e')
 const gap=Math.round(10*(1-u))
 for(const d of [-1,1]){
  const x=d<0?227-gap:244+gap,col=d<0?gold:aqua
  const h=d<0?x+9:x-4
  rect(h,23,4,5,col);rect(h+1,24,2,3,dark)
  rect(x,21,9,8,col);rect(x+1,29,7,1,col);rect(x+1,22,7,1,dark)
  rect(x+1,24,1,4,'#fff9db')
  if(d<0)rect(x+6,21,2,2,dark)
 }
}
