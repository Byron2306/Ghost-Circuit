// The long fare. A digit records a signed reply, in order, never an inferred choice.
const stops49=[
 [1,33,50,0,'Kio','The spare key','Sable City'],
 [8,33,46,9,'Ada','No fixed address','Hangar 12'],
 [20,33,32,4,'Mara Vale','The tram stop','Cab Terminal'],
 [22,33,40,7,'Copy','Proof of life','Ash Shore'],
 [28,33,40,4,'Mara Vale','The answering tree','Nave of Wires'],
 [35,33,39,9,'Ada','A minute to spare','Platform Zero'],
 [null,0,0,4,'Mara Vale','One fare still open','Peregrine']
]
const replies49=[
 [['Cut spare keys','Kio honours the brass key. Weapons and armour cost 10% less.'],['Stock the clinic','Bit gets a steriliser. Patch heals 5 more HP.']],
 [['Light the route','The convoy picks up the beacon. +2 kits and 120 tiles of cover.'],['Go dark','Ada hides the convoy in a waste run. +2 Mist and a spare guard on Crown infiltrations.']],
 [['Publish the proof','Crown traces the broadcast. +2 heat. Union armour adds 8 HP to everyone.'],['Move the witnesses','Burn the paper trail. −2 heat and +2 Mist.']],
 [['Build a shelter','The first room becomes a clinic. +3 kits and +3 Patch.'],['Build a transmitter','Copy sends the crew a timing signal. +6 starting battle gauge.']],
 [['Send a warning','The convoy scatters. +180 tiles of cover and 250 CR salvage.'],['Answer the call','A stranger joins the convoy. +1 opening pulse, up to 4.']],
 [['Spend the minute','The last ferry makes the crossing. +4 kits and 300 CR.'],['Save the minute','The Peregrine keeps sixty seconds of dawn. +10 starting resonance.']],
 [['Leave the light on','The terminus stays open. CALL HOME absorbs one extra hit.'],['Give back the keys','Every family chooses its own stop. +15 starting resonance.']]
]
const fare49=(i,f=flags)=>+(f.fare49||'')[i]||0
function chapter49(f=flags){
 // Keep already unlocked early Ark content on legacy saves.
 const legacy=f.boarded&&(f.chapter50===2||f.fare49?.length>=2||f.case51_1||f.incident50_1)
 return Math.max(legacy?2:1,journey56(f).i+1)
}
function valid49(f){
 return !('fare49' in f)||typeof f.fare49==='string'&&/^[12]{1,7}$/.test(f.fare49)&&f.fare49.length<=chapter49(f)
}
const next49=()=>flags.fare49?.length||0
const waiting49=()=>next49()<chapter49()
function visitor49(){
 const i=stops49.findIndex(s=>s[0]===zone)
 return i<0||tour21?null:[stops49[i][1],stops49[i][2],166,'fare49_'+i,i]
}
function drawVisitor49(p,x,y){
 if(p[5]){walker21({id:p[5].sprite,step:reduce?1:1+.38*Math.sin(t*2),flip:X<p[0]?-1:1},x,y);return}
 const i=p[4],live=i===next49(),col=live?gold:aqua
 glowC(x,y-14,29,col,.24)
 walker21({id:stops49[i][3],step:reduce?1:1+.38*Math.sin(t*2),flip:X<p[0]?-1:1},x,y)
 rect(x-12,y+1,25,2,col)
 if(live)txt('◆',x,y-43+(reduce?0:Math.sin(t*3)*2),12,gold)
}
function history49(f){
 const rows=[]
 const add=(k,v)=>rows.push([k,v])
 if(f.soup33===2)add('Night Shift','Bed 4 has returned the bowl. Ada saved the little packet of salt.')
 if(f.grid33===4)add('The Light Tax','Sable has power. Kio leaves his shop sign lit for the night ferry.')
 if(f.radio33)add('Radio Zero',f.radio33===1?'Names went out with the weather.':'The families kept a private line.')
 if(f.verdict)add('Ark register',f.verdict==='names'?'The families and Crown heard the names.':'The passengers came off the register.')
 if(f.end43)add('Car Seven',f.end43===1?'The porter’s passenger rides with you.':'You sealed the last carriage.')
 if(f.briggs)add('Briggs',f.writ26===1?'The union holds the names.':'Dispatch knows the old machinery still works.')
 if(f.done11)add('Glass Meridian',({shell:'Bodies for the copies.',net:'A network for the copies.',choice:'A hearing for each person.'})[f.done11])
 if(f.law44)add('Charter',laws44[f.law44-1][0])
 if(f.ending12)add('Kesh',({door:'A door opens both ways.',cut:'The last root is severed.',keep:'Kesh carries the voices.'})[f.ending12])
 if(f.wake45)add('Receiver',choice45[f.wake45-1][0])
 if(f.end13)add('Orra',({break:'The wire is cut.',chair:'Volunteers share the chair.',open:'The gods go free.'})[f.end13])
 if(f.hour46)add('Saint Zero',endings46[f.hour46-1][0])
 if(f.end15)add('Senna',({rain:'Two memories share the rain.',stay:'A relief operator remained.',both:'A second ticket for Eleven.'})[f.end15])
 if(f.reply47)add('Night school',replies47[f.reply47-1][0])
 if(f.mother29)add('MOTHER',f.mother29===1?'Shelter':'Listen')
 if(f.home29)add('The Interval',f.home29===1?'The song went out.':'The crew kept watch.')
 if(f.dawn48)add('The Empty Cradle',fates48[f.dawn48-1][0])
 return rows
}
function scenes49(i,f=flags){
 const a=j=>fare49(j,f)===1
 switch(i){
 case 0:return [
 'KIO|There’s a man at the tram stop. Every morning he buys a key to the flat above my shop.',
 'VEX|How often does he lose it?',
 'KIO|Never. Every night he gives it back. Says somebody else might need a room till his daughter gets home.',
 'BIT|We’ve got one drawer left in the cab. Keys or medical supplies?']
 case 1:return [
 'ADA|Night nurse. You took my seat. Good. I wanted to lie down.',
 'ADA|'+(f.soup33===2?'Bed Four made me swear I’d pay you for the soup. Here. One slightly damp packet of salt.':'We ran out of beds on Tuesday. On Thursday we ran out of Tuesdays.'),
 'VEX|'+(a(0)?'The flat above Kio’s is yours. Give him the key back in the morning.':'Open the drawer under your knees. Bit wrapped everything twice.'),
 'ADA|There are six more boats behind us. Turn on the light and they’ll follow. So will Crown.']
 case 2:return [
 'MARA|Dad waited outside. I distinctly remember telling him to wait inside.',
 'MARA|'+(f.verdict==='names'?(f.radio33===2?'We kept the calls private on Radio Zero. Then my name came out of every tram on the line.':'I heard him on the Ark broadcast. So did the man who came to repossess me.'):(f.radio33===1?'You wiped the register. Crown still had a recording of the Sable weather report.':'No register. Dad knocked on doors till somebody recognised my laugh.')),
 'VEX|'+(a(1)?'They followed Ada’s light. I told her to leave it on.':'Ada got the boats out through the rubbish chutes. How did they find you?'),
 'MARA|They own the tram stop. I’ve got the camera spool. We can air it or use the time to move everyone.']
 case 3:return [
 'COPY|'+({shell:'I cut my finger on the spool. I sat and watched it bleed for an hour.',net:'I’m on the local network. I appear to be a kettle. Please take me off the boil.',choice:'My hearing took five seconds. They asked what I wanted to be. I said late for work.'}[f.done11]||'I have the plans for the first room.'),
 'COPY|'+(a(2)?'The union printed Mara’s evidence on every payslip. Crown paid the printing bill.':'I drove the last family out. The little one slept all the way.'),
 'BIT|'+(['We salvaged a battery. One outlet.','Free beds. I can finally prescribe eight hours of sleep.','The workers sent the mint’s generator. Still smells of hands.','No cameras. Our address is officially a weather condition.','Nine signatures on one building permit. I’m framing it.'][f.law44||0]),
 'COPY|There’s a voice coming out of the soil. Shall we build somewhere to hide or something to talk back with?']
 case 4:return [
 'MARA|'+(a(3)?'Every bed in the shelter just sat up. The beds, Vex.':'Your transmitter has started growing teeth. It wants to pronounce something.'),
 'VEX|'+({door:'Kesh left a door. Someone’s learnt to knock.',cut:'We cut that root. How is it calling us?',keep:'Kesh knows that voice. It sings when he tries to sleep.'}[f.ending12]||'Turn the gain down.'),
 'MARA|'+(['It sounds like my father. He’s sitting right here.','Forty reversing lights. One of them is coming straight at us.','It keeps asking about the onions. Dad’s started chopping.','There’s a whole forest hanging upside down over the convoy.'][f.wake45||0]),
 'MARA|Dad just got a message from me. It says don’t let me in.']
 case 5:return [
 'ADA|'+(a(4)?'The boats scattered. One is a minute behind us. I can see myself waving from its deck.':'The stranger you let aboard is sixty seconds younger than me. In a minute she’ll know why I’m scared.'),
 'VEX|'+({chair:'Orra’s volunteers found a spare minute between shifts.',break:'The clock ran on after Orra cut the wire.',open:'One of the freed gods brought us a minute in a paper bag.'}[f.end13]||'The clock has stopped.'),
 'ADA|'+(['I can spend it on the ferry. Or leave it for your ship.','I found it folded behind the last photograph.','Bit paid the meter. The bloody thing gave us change.','They sent it through the glass. We get to choose this time.'][f.hour46||0]),
 'BIT|For the record, I hate doing triage on the same person twice at once.']
 case 6:return [
 'MARA|'+(a(5)?'The last ferry docked. Ada stepped off twice. They’re arguing about who gets Sunday off.':'That minute you saved? It’s morning in the engine room. There are birds.'),
 'VEX|'+({rain:'Senna remembers both skies.',stay:'Someone has stayed behind to keep the line open.',both:'Eleven wants to know if the birds take sugar.'}[f.end15]||'I can hear them.'),
 'MARA|'+(['Dad’s going home.','A man came by with the night folded up in his pocket.','A little girl got off the train and knew my name.','The passenger walked Dad home. He didn’t have to ask.'][f.reply47||0]),
 'MARA|'+(a(0)?'Dad kept the very first key. He’s putting it in your hand.':'Dad used your last bandage to tie the key to the rail.'),
 'PEREGRINE|I could keep a room for everyone who comes after. Or I could give each of them a way to go home.']
 }
}
function memory49(i,f=flags){
 const n=[0,1,5,5,4,3,2,6][i],a=fare49(n,f)
 if(!a)return ''
 return [
 ['I still hear the keys when I brake. Every one of them fits the same door.','I kept the drawer for Bit. He labels the bandages in every language he knows.'],
 ['Ada lit six boats with a bulb I stole from the glove box. Medical necessity.','I wrote LIVE HUMANS on the waste manifest. Nobody at Crown reads the bloody things.'],
 ['I spent an entire minute on strangers. For once the machine did not ask for another.','I keep the minute in my sleeve. It ticks when I pray.'],
 ['Both Adas remember deciding to save the other. Neither remembers being saved.','I took my tea down to the engine room. I wanted to be awake when the sun came up.'],
 ['I warned them in the voice I used to hunt them with. They listened.','She asked how many teeth she needed to say my name. I told her to try without.'],
 ['I put my shield over the clinic. Someone painted a sky on the underside.','I carried the transmitter. First time anyone put a mouth on my shoulder instead of a gun.'],
 ['I used to take those spools out of cameras. Tonight I helped put one back.','I drove the witness van. Same route I used to drive for collections. Other direction.'],
 ['The lamp is beneath my dignity. I shall tend it personally. Glub.','They gave me a key. I have neither a door nor a hand. I am having it mounted. Glub.']
 ][i][a-1]
}
function visitorTalk49(i){
 if(i!==next49())return openWorld49()
 call49(i,false)
}
function call49(i,ship,replay=false){
 const s=stops49[i],lines=scenes49(i),back=()=>ship?map29():walk()
 const close=()=>{back();openWorld49()}
 const choose=()=>{
  if(replay||i!==next49())return close()
  const opts=replies49[i].map(([label],j)=>[label,()=>confirm(j)])
  panel(s[5],replies49[i].map(([n,v])=>n+' • '+v).join('  /  '),...opts,['Later',back])
 }
 function panel(name,msg,...opts){
  if(ship)return room29('story',1,name,msg,...opts)
  mode='fare49';ui(name,msg,...opts)
 }
 function confirm(j){
  const [label,desc]=replies49[i][j]
  panel(label,desc+' Your reply stays with this save.',['Send reply',()=>{
   if(i!==next49()||!waiting49())return close()
   flags.fare49=(flags.fare49||'')+(j+1)
   if(i===1){if(j)smoke+=2;else{kit+=2;ward+=120}}
   if(i===2){alert27(flags,j?-2:2);if(j)smoke+=2}
   if(i===3&&!j)kit+=3
   if(i===4&&!j){ward+=180;credits+=250}
   if(i===5&&!j){kit+=4;credits+=300}
   if(ship){map29();store29()}else{checkpoint14(true);walk()}
   effect(3)
   openWorld49(i)
  }],['Back',choose])
 }
 if(ship)return story29(lines.map(l=>[1,...l.split('|')]),choose)
 talk(lines,choose)
}
let slot49=-1
function openWorld49(i=-1){
 file51=-1
 slot49=i<0?Math.min(next49(),chapter49()-1):i
 bridgeOpen31(8)
}
function world49(rail,title,card,launch,redraw){
 const ship=aboard291(),n=next49(),ch=chapter49()
 if(slot49<0||slot49>=ch)slot49=Math.min(n,ch-1)
 const i=slot49,s=stops49[i],picked=fare49(i)
 button31(rail,'Unfinished Business',()=>desk51(first51()))
 node31(rail,'small','THE LONG FARE   '+n+' / 7')
 stops49.forEach((r,j)=>button31(rail,(j<n?'◆ ':j===n&&j<ch?'◈ ':'◇ ')+(j+1)+'  '+(j<ch?r[4]:'Unheard'),j<ch?()=>{slot49=j;redraw()}:null,j===i))
 title(s[5],s[6]+'   /   '+(picked?'Reply delivered':i===n?'Incoming call':'Answer the earlier calls first'))
 if(n===7&&i===6&&flags.home29)card('MOTHER',fareEnd49(),'THE LAST STOP')
 if(picked){
  const [name,detail]=replies49[i][picked-1]
  card(name,detail,'SIGNED  /  '+s[4])
  launch('Replay call',()=>call49(i,ship,true))
 }else if(i===n){
  card(s[4],scenes49(i)[0].split('|')[1],'OPEN LINE')
  launch('Answer call',()=>call49(i,ship))
  if(!ship&&zone===s[0])launch('Walk to '+s[4],()=>{const p=visitor49();navigate(p[0],p[1],p)})
 }else launch('First unanswered call',()=>openWorld49(n))
 for(const p of members()){
  const m=memory49(p.i)
  if(m)card(p.n,m,'CREW MEMORY')
 }
 const galaxy=galaxy50()
 card('Galaxy clock','Campaign epoch '+galaxy.clock+' • '+Math.ceil(90-steps14)+' tiles to next shift','LIVING GALAXY')
 for(const r of settlement50())card(r.name,r.condition+' • '+r.age+' epochs since arrival • '+['Initial','Relief station','Outpost','Established hub'][r.stage],'REGIONAL STATE')
 for(const r of travellers50())card(r.name,r.job+' • '+regions50[r.region],'TRAVELLING CIVILIAN')
 for(const e of incidents50()){card(e.name,e.detail+' • '+e.reaction.split('|')[1],regions50[e.region]+' / '+(e.done?'RESOLVED':'REGIONAL INCIDENT'));if(!e.done&&!preview30())launch(e.kind?'Trade supplies':'Offer relief',()=>resolveIncident50(e.region))}
 const rows=history49(flags)
 if(rows.length)for(const [k,v] of rows.reverse())card(k,v,'WORLD RECORD')
 else card('First shift','Decisions from your campaign will appear here.')
}
function fareEnd49(){
 if(fare49(6)===1)return flags.home29===1?
  'The light went out with the song. Something on the far side of the gulf has just drawn a moth on my window.':
  'We kept the lamp on. In the morning there were two wet umbrellas in the hall. I have no record of rain.'
 return flags.home29===1?
  'The song came back as the sound of keys in locks. Each door opened on a different morning.':
  'I gave back the last key. Someone slipped it under my door with a note. “You live here too.”'
}

// R34B.1: deterministic campaign clock, independent of wall time.
const regions50=['Sable City','Sleeping Ark','Glass Meridian','Black Orchard','Machine Cathedral','Pier Nine','Intergalactic Void']
function valid50(f){
 if(('clock50' in f)!==('chapter50' in f))return false
 if('clock50' in f&&(!Number.isInteger(f.clock50)||f.clock50<0||f.clock50>1000000||!Number.isInteger(f.chapter50)||f.chapter50<1||f.chapter50>chapter49(f)))return false
 if('birth50' in f){
  if(!('clock50' in f)||typeof f.birth50!=='string'||!/^\d{1,7}(,\d{1,7}){0,6}$/.test(f.birth50))return false
  const a=f.birth50.split(',').map(Number)
  if(a.length!==f.chapter50||a.some((v,i)=>v>f.clock50||(i&&v<a[i-1])))return false
 }
 return true
}
function advance50(f=flags){
 const ch=chapter49(f),prior=f.chapter50||1,old=f.clock50||0
 const birth=f.birth50?f.birth50.split(',').map(Number):Array.from({length:prior},(_,i)=>Math.min(i,old))
 f.clock50=Math.min(1000000,old+Math.max(0,ch-prior))
 while(birth.length<ch)birth.push(Math.min(f.clock50,old+birth.length-prior+1))
 f.chapter50=ch;f.birth50=birth.join(',')
}
function tick50(){
 if(preview30()||mode!=='walk'&&!aboard291())return
 advance50()
 flags.clock50=Math.min(1000000,flags.clock50+1)
 local21=-1
}
function galaxy50(f=flags){
 const ch=chapter49(f),clock=Math.min(1000000,(f.clock50||0)+Math.max(0,ch-(f.chapter50||1)))
 const birth=f.birth50?f.birth50.split(',').map(Number):[]
 const conditions=[
 f.grid33===4?'Power restored':f.soup33===2?'Clinic supplied':'Recovery pending',
 f.verdict==='names'?'Public refugee register':f.verdict?'Protected passengers':'Convoy forming',
 f.done11==='shell'?'Embodied citizens':f.done11==='net'?'Network citizens':f.done11?'Individual hearings':'Corporate control',
 fare49(3,f)===1?'Shelter established':fare49(3,f)===2?'Transmitter established':'Settlement forming',
 f.end13==='break'?'Wire severed':f.end13==='chair'?'Shared stewardship':f.end13==='open'?'Gods released':'Pilgrimage',
 f.end15?'Temporal crossing resolved':'Temporal instability',
 f.home29?'Homeward signal':f.mother29?'MOTHER awakened':'Uncharted'
 ]
 return {clock,regions:regions50.slice(0,ch).map((name,i)=>({name,condition:conditions[i],age:Math.max(0,clock-(birth[i]??(f.birth50?Math.min(clock,(f.clock50||0)+i-(f.chapter50||1)+1):Math.min(i,clock))))}))}
}

// R34B.2: deterministic civilian migration, independent of Long Fare actors.
const routes50=[
 ['Iona','Relief courier',1,[0,1,2,3,4,5]],
 ['Tavi','Salvage merchant',9,[1,2,3,4,5]],
 ['Merrin','Pilgrim',4,[0,2,4,5]]
]
function travellers50(f=flags){
 const g=galaxy50(f)
 return routes50.map(([name,job,sprite,route],i)=>{
  const open=route.filter(r=>r<g.regions.length)
  const region=open.length?open[(g.clock+i)%open.length]:-1
  return {name,job,sprite,region}
 }).filter(r=>r.region>=0)
}
function migrants50(){
 if(tour21||indoors33())return []
 const i=stops49.findIndex(s=>s[0]===zone)
 if(i<0)return []
 const residents=travellers50().filter(r=>r.region===i)
 if(!residents.length)return []
 const [_,x,y]=stops49[i]
 const occupied=points[zone].map(p=>p.slice(0,2).join(','))
 occupied.push([x,y].join(','))
 const spots=[]
 for(const [dx,dy] of [[2,0],[-2,0],[0,-2],[2,-2],[-2,-2],[0,2]]){
  const a=x+dx,b=y+dy
  if([1,2,3,6].includes(tile(a,b,zone))&&!occupied.includes([a,b].join(',')))spots.push([a,b])
 }
 return residents.slice(0,spots.length).map((r,j)=>[...spots[j],166,'migrant50_'+j,7+j,r])
}
function migrantTalk50(r){
 const condition=galaxy50().regions[r.region].condition
 mode='fare49'
 ui(r.name,r.job+' • '+condition+'. '+({Iona:'The relief ships follow the lights. I carry the names of everyone still waiting.',Tavi:'Every port has something another port needs. Even the broken ones.',Merrin:'I used to follow the gods. Now I follow the people who survived them.'}[r.name]),['Follow lead',()=>{walk();desk51(routes50.findIndex(row=>row[0]===r.name))}],['Back',walk])
}

// Settlement dressing follows signed decisions and elapsed campaign epochs.
function settlement50(f=flags){
 const g=galaxy50(f)
 return g.regions.map((r,i)=>({ ...r,stage:Math.min(3,Math.floor(r.age/2)+(i===0&&f.grid33===4||i===3&&fare49(3,f)?1:0))}))
}
function drawSettlement50(ox,oy){
 if(tour21||indoors33())return
 const i=stops49.findIndex(s=>s[0]===zone),r=settlement50()[i]
 if(!r||!r.stage)return
 const [,x,y]=stops49[i],a=ox+x*T,b=oy+y*T+10
 if(a< -100||a>580||b< -100||b>370)return
 const col=['#68d8d0','#e9c77b','#c7a3ff'][r.stage-1]
 for(let j=0;j<r.stage;j++){
  const u=a-42+j*28,v=b-25
  rect(u,v,19,15,'#18283e');rect(u,v,19,3,col)
  rect(u+3,v+5,5,5,col);rect(u+11,v+5,5,5,'#53677b')
  rect(u+7,v+15,5,3,'#101929')
 }
 txt(['','RELIEF','OUTPOST','HUB'][r.stage],a,b-50,9,col)
}

// R34B.3: one deterministic incident per unlocked region and epoch.
const incidentTable50=[
 [['Clinic shortage','Iona needs sterile supplies.','BIT|I can spare a kit.'],['Blackout relief','Volunteers are restoring the street lights.','VEX|Keep the lights on.']],
 [['Refugee convoy','A transport needs emergency provisions.','BIT|Nobody should travel hungry.'],['Salvage ferry','A ferry offers surplus medical stock.','ATLAS|Cargo manifest received.']],
 [['Witness evacuation','Crown is tracking civilian witnesses.','BRIGGS|I know the collection routes.'],['Union relief','Workers are distributing supplies.','BRIGGS|Finally, a useful payroll.']],
 [['Root fever','A settlement reports strange symptoms.','KESH|The roots remember their names.'],['Seed exchange','Growers are trading surplus provisions.','KESH|Something new is growing.']],
 [['Pilgrim rescue','Travellers are stranded beneath the nave.','ORRA|Faith should not require starvation.'],['Machine surplus','The workshops offer spare medical stock.','ORRA|A miracle with an invoice.']],
 [['Displaced ferry','Passengers arrived without their luggage.','SENNA|They remember a different departure.'],['Tomorrow market','A trader has supplies from tomorrow.','SENNA|Check the expiry dates twice.']],
 [['Ark distress','A distant Ark requests provisions.','VEX|Nobody gets left in the dark.'],['Quiet transmission','A friendly Ark offers supplies.','NÝR|I demand a shipping fee in gravel. Glub.']]
]
function incidents50(f=flags){
 const g=galaxy50(f)
 return g.regions.map((r,i)=>{
  const kind=(g.clock+i)%2,key='incident50_'+i,entry=incidentTable50[i][kind]
  return {region:i,epoch:g.clock,kind,key,name:entry[0],detail:entry[1],reaction:entry[2],done:f[key]===g.clock+1}
 })
}
function resolveIncident50(i){
 const ship=aboard291()
 if(preview30()||(!ship&&mode!=='walk'))return
 advance50()
 const e=incidents50()[i]
 if(!e||e.done)return openWorld49()
 const price=30+5*i
 const back=()=>{if(ship)map29();else walk();openWorld49()}
 const affordable=e.kind?credits>=price:kit>=1
 const confirm=()=>{
  const now=incidents50()[i]
  if(preview30()||!now||now.done||now.epoch!==e.epoch||(e.kind?credits<price:kit<1))return back()
  if(e.kind){credits-=price;kit++}else{kit--;credits+=10+i*5}
  flags[e.key]=e.epoch+1
  if(ship){map29();store29()}else{walk();checkpoint14(true)}
  openWorld49()
 }
 const detail=e.detail+' '+e.reaction.split('|')[1]+(affordable?'':e.kind?' • Not enough credits.':' • No medkits available.')
 const options=[[e.kind?'Buy 1 kit • '+price+' CR':'Donate 1 kit',affordable?confirm:null],['Later',back]]
 if(ship)return room29('story',1,e.name,detail,...options)
 mode='fare49';ui(e.name,detail,...options)
}
