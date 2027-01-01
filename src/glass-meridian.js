const cityBG=new Image
stage30(cityBG,'data:image/png;base64,{{assets/32-media.webp}}')


let skyline,swarm
const metro=()=>zone>=13&&zone<22, district=()=>zone-13
const wards=['Bell Gardens','High Court','Halo Foundry','Tideglass','Central Exchange','Jade Arcade','Undertow','Cab Terminal','Night Market']
const hues=['#8bffc4','#ffe6a2','#ff9566','#6ceaff','#ffcc6a','#ff85e2','#869fff','#65ffff','#ff936d']
const towers=[4,15,6,5,0,2,7,3,1]
const pools=[[8,9,5],[0,13,14],[12,2,0],[10,11,1],[1,2,0],[4,6,7],[11,13,10],[1,2,3],[3,4,7]]
const spec11=[
['Gavel Marshal',30,'Guilty','heavy'],['Dial Tone',22,'On hold','delay'],['Curb Hound',23,'Pursuit','rush'],['Silent Extra',24,'Mime','drain'],
['Coin Crab',26,'Cashbox','guard'],['Shearwing',28,'Paper cut','shot'],['Disco Virus',24,'Strobe','delay'],['Last Orders',30,'Nightcap','venom'],
['Spore Hart',26,'Hay fever','venom'],['Lily Coil',25,'Nectar','leech'],['Reef Pilot',28,'Harpoon','shot'],['Voltage Eel',26,'Brownout','drain'],
['Kiln Knight',32,'Slag','fire'],['Roof Warden',30,'Stone skin','guard'],['Appeals Angel',32,'Contempt','heavy'],['The Quorum',44,'Eviction','fire']]
spec11.forEach(([n,d,skill,trait],i)=>roster.push({n:n.toUpperCase(),d,skill:skill.toUpperCase(),trait,id:24+i,hp:i===15?820:206+13*(i%5),s:44+i%4*5}))
const jobs11=[
['First Rain','Gardener','Rain jar',3,'My daughter has never had a body. Bring her the sound of rain hitting a tin roof.','A roof floats upside down under the canal. You bottle its last storm.','She wore her best coat to hear it. It’s a drawing of a coat.'],
['Jury Duty','Clerk','Empty robe',6,'The court keeps counting an empty robe as a vote. Find the thing before it passes another law.','Two watchdogs guard the stolen robe.','Motion to make Tuesdays illegal has been withdrawn.',[13,14]],
['Hands for Two','Welder','Dance reel',5,'I built a pair of hands. Now I need to teach them a waltz.','A machine has kept the same couple dancing for 30 years. You copy their steps.','One hand always leads. They argue about it now.'],
['Deep Light','Diver','Lens',2,'The lighthouse went blind. My brother is still guiding ships by shouting.','A furnace crew has melted the spare lens into a shield.','Look. Every window on the water just blinked back.',[12,0,2]],
['Dead Letter','Courier','Blue door',8,'A letter to a woman who moved into a song. Try the blue door in the market.','You slip the letter under the door. A single note escapes with a reply.','She said yes. I have to buy a ring. Can you marry a key change?'],
['High Score','Player 2','Cabinet',7,'Someone beat my sister’s score after the terminal shut down. Go see who.','A coin parasite has grown teeth around the reset button.','That last score is hers. I’ll leave it up.',[4,6,7]],
['Bell Below','Ferryman','Bell rope',0,'The drowned tram still stops for us. It needs a bell to warn the kids.','A rope of living vines coils round your wrist, eager to travel.','Hear that? The six o’clock is early.'],
['One Last Fare','Dispatcher','Old meter',4,'A cab returned empty, still charging for a passenger. Find its meter.','The passenger is asleep in the fare counter. Bit transfers him to a waiting room.','Thirty years of overtime. I owe this man a sandwich.'],
['The Taste Test','Soup seller','Salt code',1,'The court classified salt as a luxury sensation. Recover the recipe.','Two bailiffs demand proof that you own a tongue.','Taste that? Everyone on this street can.',[0,14]]]
const stores=['Nursery','Robes','Hot Steel','Tonic Bar','Pharmacy','Spell ROMs','Salvage','Cab Pantry','Noodles']
const stops=['Orchard','Tribunal','Furnace','Lighthouse','Census','Stage','Floodgate','Peregrine','Kitchen']
const pins=[[12,10],[60,40],[24,20],[48,10],[12,40],[60,20],[24,40],[48,30],[60,10]]
function pin(z,x,y,k,id,n){points[z+13].push([x,y,k+60,id]);labels[id]=n}
wards.forEach((name,z)=>{
 names.push(name);points.push([]);regions[13+z]=pools[z].map(i=>i+24)
 pin(z,36,30,8,'rail','Tram')
 let [a,b]=pins[z];pin(z,a,b,towers[z],'core'+z,stops[z])
 pin(z,24,30,[4,9,10,14,11,2,12,11,14][z],'store'+z,stores[z])
 pin(z,48,20,13,'job'+z,jobs11[z][1])
 pin(z,12,20,12,'stamp'+z,'Postcard')
 pin(z,60,30,3,'echo'+z,'Window')
 pin(z,48,40,12,'box'+z,'Cache')
 if(z%3)pin(z,3,30,8,'way'+(z-1),wards[z-1])
 if(z%3!==2)pin(z,69,30,8,'way'+(z+1),wards[z+1])
 if(z>=3)pin(z,36,3,8,'way'+(z-3),wards[z-3])
 if(z<6)pin(z,36,51,8,'way'+(z+3),wards[z+3])
})
jobs11.forEach((r,i)=>pin(r[3],24,10,14,'task'+i,r[2]))
function road11(i,j,z){
 if(i<1||j<1||i>71||j>53)return 9
 let a=i%12,b=j%10,g=Math.floor(i/12),h=Math.floor(j/10)
 if(a<2||a>=11||b<2||b>=9)return 6
 if(z===0)return Math.hypot(a-6,b-5)<3.6?9:6
 if(z===1)return a===3||a===9||b===4&&a!==6?9:6
 if(z===2)return h%2?a<8&&b<7?9:6:a>4&&b>3?9:6
 if(z===3||z===6)return (z===3?b>=3&&b<=7:a>=4&&a<=8)?9:6
 if(z===4&&g>=2&&g<=3&&h>=2&&h<=3)return 6
 if(z===5)return (a<6||a>7)&&(b<5||b>6)?9:6
 if(z===8)return b===3||b===7?9:6
 return a>=3&&a<=9&&b>=3&&b<=7?9:6}
function ground11(x,y,i,j,k,r){
 let z=district(),a=x-12,b=y-12,h=hues[z],u=i%12,v=j%10
 if(k===9){
 if(i<1||j<1||i>71||j>53){rect(a,b,24,24,'#060923');if(r>.5)rect(a+r*22,b+6,1,1,h);return}
 if(z===3||z===6){rect(a,b,24,24,z===3?'#144976':'#171d4e');rect(a+3+Math.sin(t*2+i)*3,b+r*19,13,2,h+'77');if(r>.86)buildings.push([z===3?5:7,x,y+15,57]);return}
 rect(a,b,24,24,['#174339','#382b55','#452332','#223a53','#23244a','#371748','#101739','#162e50','#532538'][z])
 rect(a+1,b+1,22,20,'#0b102375');rect(a,b,24,2,h+'93');for(let w=0;w<3;w++){rect(a+2+w*7,b+5,5,9,'#080f28');if(random(i+w,j)>.38)rect(a+3+w*7,b+6,3,6,h+'92')}rect(a,b+19,24,2,'#070f21')
 if(z===8&&u%3===0||z===1&&v===4&&u%3===0||z===5&&u%5===3&&v%4===0||z!==8&&z!==1&&z!==5&&u%4===2&&v%4===1)buildings.push([r>.68?[13,1,3,5,15,14,7,0,14][z]:r<.26?[4,7,10,5,3,2,7,1,2][z]:towers[z],x,y+24,z===8?56:z===5?68:91])
 else if(r>.6)rect(a+4,b+8,14,4,h+'66')
 return}
 rect(a,b,24,24,'#101328');rect(a+1,b+1,23,23,r>.6?'#2c3450':'#252c48');rect(a,b,24,24,h+'13')
 if(i===36||j===30){rect(a,b,24,24,'#171d33');if(i===36)rect(x-1,b+3,2,13,h+'66');if(j===30)rect(a+5,y-1,13,2,h+'66')}
 if(u===1||u===11)rect(a+(u===1?21:1),b,2,24,h+'9a')
 if(v===1||v===9)rect(a,b+(v===1?21:1),24,2,h+'9a')
 street11(x,y,i,j,z,h,r);if(r>.94){let dx=x+Math.sin(t+r*50)*4;c.save();c.globalAlpha=.35+.18*Math.sin(3*t+i);rect(dx-3,y-13,6,6,h);rect(dx-5,y-6,10,11,h);rect(dx-2,y+5,4,6,h);c.restore()}}
const safe11=z=>[4,7,8].includes(z)
function cityDock(z,x=36,y=33){flags['been'+z]=true;distance=42+Math.random()*22;dock(z+13,x,y)}
function hub11(){
 mode='transit';ui('GLASS MERIDIAN   /   FREE TRAM','◆ visited • Select a stop. Open Map and follow the first door to contest a seat in the Night Census.',...wards.map((n,i)=>[(flags['been'+i]?'◆ ':'')+n,()=>cityDock(i)]),['Back',walk])}
function cityTitle(){
 mode='glass';let has=!!newest14(2)
 ui('CHAPTER III  /  THE CITY WITHOUT BODIES','Quick start • level 5, six crew, separate save. Choose your Chapter II ledger outcome.', ['Broadcast',()=>seed11(true)],['Go dark',()=>seed11(false)],['Resume city',has?()=>loadGame(3):null],['Back',title])}
function seed11(pub){start();xp=410;credits=1100;kit=6;boost=pub?3:0;equip=party.map(()=>[1,1]);Object.assign(flags,{preview11:true,finish10:true,chapter2:true,boarded:true,rescued:true,cleared9:true,chime10:true,verdict:pub?'names':'silence',orra:true,senn:true,atlas:true,kesh:true});arrival11()}
function arrival11(){
 if(crossingNeeded56(2,arrival11))return
 silence();mode='glass'
 ui('GLASS MERIDIAN  /  POPULATION 0','Nine districts. Eight million doorbells. Somebody has pressed every one of them.', ['Land',()=>{
 cityDock(7);if(flags.landed11)return
 flags.landed11=true;checkpoint14(true);talk([...(flags.senn?['BIT|I was just about to suggest we count the doorbells.','SENNA|Three moves ahead, Bit. Try to keep up.']:[]),'BIT|The landing fee is calculated per heartbeat. I have entered a very reasonable zero.','COPY|I can see people in the windows. Why is every street empty?',public10()?'MARA|Your list reached us. They’re calling the roll tonight. Anyone without a body gets erased.':'COURIER|We kept your passengers off the books. Our own census is tonight. Anyone without a body gets erased.','VEX|Then we’ll bring the city a witness.','COPY|You brought eight million. Ask them to speak.','CAB TERMINAL|Take the tram to Central Exchange. Find Census. Use Map to walk to a landmark.'],walk)}],['Lounge',()=>dock(11,10,8)])}
function line11(...v){talk(v,walk)}
function track11(){
 if(flags.done11)return 'Chapter complete • '+jobs11.filter((q,i)=>flags['q'+i]===3).length+'/9 jobs. Chapter IV • Orchard in Bell Gardens.'
 if(!flags.roll11)return 'Find Census in Central Exchange.'
 if(!flags.cho11||!flags.lamp11||!flags.fire11)return 'Witnesses • '+[!flags.cho11?'Stage in Jade Arcade':'',!flags.lamp11?'Lighthouse in Tideglass':'',!flags.fire11?'Furnace in Halo Foundry':''].filter(Boolean).join(' / ')
 return 'Take the three witnesses to the Tribunal in High Court.'}
function journal11(){
 mode='transit';ui('CITY JOURNAL  /  '+count11()+' OF 9 POSTCARDS',track11(),...jobs11.map(([n],i)=>[(flags['q'+i]===3?'✓ ':flags['q'+i]?'◆ ':'')+n,()=>jobInfo11(i)]),['Night Census',census44],['Close',walk])}
function jobInfo11(i){
 let r=jobs11[i],s=flags['q'+i]||0,j=s===1?r[3]:i,id=s===1?'task'+i:'job'+i
 ui(r[0],s===3?r[6]:(s===1?'Find '+r[2]:s===2?'Return to '+r[1]:'Meet '+r[1])+' in '+wards[j]+'. '+r[4],...(s===3?[]:[[district()===j?'Walk there':'Tram + walk',()=>{if(district()!==j)cityDock(j);go11(id)}]]),['Jobs',journal11],['Night Census',census44],['Close',walk])}
function go11(id){walk();let p=visible().find(q=>q[3]===id);if(p)navigate(p[0],p[1],p)}
function map11(offset=0){
 mode='map';let ps=visible()
 ui(names[zone]+'  /  '+(liberated44(district())?blocs44[owner44(district())]:safe11(district())?'SAFE':'PATROLS'),'Choose a landmark to walk there. '+track11(),...ps.slice(offset,offset+7).map(p=>[label(p),()=>go11(p[3])]),...(ps.length>7?[[offset?'Previous':'More',()=>map11(offset?0:7)]]:[]),['Back',walk])}
function grid11(){
 rect(0,0,480,270,'#060c21');txt('G L A S S   M E R I D I A N',240,22,14,aqua)
 for(let i=0;i<9;i++){let x=91+149*(i%3),y=62+72*Math.floor(i/3)
 if(i%3<2)rect(x,y,149,2,'#7697ab');if(i<6)rect(x,y,2,72,'#7697ab')}
 wards.forEach((n,i)=>{let x=91+149*(i%3),y=62+72*Math.floor(i/3),h=hues[i];rect(x-66,y-28,132,60,i===district()?h:'#344567');rect(x-64,y-26,128,56,'#101632');icon(towers[i],x-43,y+15,40,skyline);txt(n,x+18,y,n.length>12?9:10,h);txt(blocs44[owner44(i)],x+17,y+16,9,'white')})
 txt('◆   '+track11().slice(0,66),240,258,10,gold)}
const count11=()=>wards.filter((n,i)=>flags['stamp'+i]).length
const windows11=['The tree leaves have the fingerprints of all the people who watered them.','A judge practises saying “I was wrong” to her reflection.','A pair of new knees runs laps without an owner.','Fish gather at the glass to watch a woman pretending to drown.','A queue of umbrellas waits outside the weather office. It has been sunny for twelve years.','An eight-year-old beats his grandfather at a game they wrote together. The grandfather is eight too.','The last train is still underwater. A little light moves from seat to seat.','A sign reads “Please retrieve your shadow before leaving the platform.”','Someone has set a place for every person who used to eat here.']
function do11(id){
 let i=Number(id.slice(-1)),z=district()
 if(id.startsWith('ward44_'))return enter44()
 if(id==='rail')return hub11()
 if(id.startsWith('way'))return cityDock(i,i===z+1?5:i===z-1?67:36,i===z+3?5:i===z-3?49:30)
 if(id.startsWith('store'))return buy11(z)
 if(id.startsWith('core'))return main11(z)
 if(id.startsWith('echo'))return line11('WINDOW  /  '+wards[z]+'|'+windows11[z])
 if(id.startsWith('stamp')){flags[id]=true;if(count11()===9){boost+=6;return line11('BIT|Nine postcards! I have mailed them to the cab.','VEX|You live in the cab.','BIT|I’ve always wanted to get mail.','SET COMPLETE|Every crew member gains +6 attack.')}return line11('POSTCARD  /  '+count11()+' OF 9|'+wards[z]+'. Complete the set for +6 crew attack.')}
 if(id.startsWith('box')){flags[id]=true;kit++;credits+=70;return line11('CACHE|70 credits and one medkit recovered.')}
 let r=jobs11[i],key='q'+i,s=flags[key]||0
 if(id.startsWith('job')){
 if(s===3)return line11(r[1]+'|'+r[6])
 if(s===2){flags[key]=3;credits+=210;xp+=55;return line11(r[1]+'|'+r[6],r[0]+'  /  COMPLETE|210 credits and 55 XP. Check Jobs for other leads.')}
 flags[key]=1;return line11(r[1]+'|'+r[4],r[0]+'|Find '+r[2]+' in '+wards[r[3]]+'. Open Jobs to travel there.')}
 if(!s)return line11(r[2]+'|Someone at '+wards[i]+' is looking for this. Ask the '+r[1]+'.')
 if(s>=2)return line11('BIT|Already collected. '+(s===2?'Return to '+r[1]+' in '+wards[i]+'.':'Case closed.'))
 if(r[7])return offer11(r[0],r[5],'job'+i,r[7])
 jobDone11(i)}
function jobDone11(i){let r=jobs11[i];flags['q'+i]=2;line11(r[2]+'|'+(r[7]?'The way is clear. You retrieve the '+r[2]+'.':r[5]),'BIT|Return to '+r[1]+' in '+wards[i]+'.')}
function buy11(z,msg=''){
 if(z===1||z===2||z===4)return shop(z===1?1:z===2?0:2)
 if(z===5)return academy()
 let stock={
 0:[['Pollen • 150 safe steps',42,()=>ward+=150],['Lifeseed • +12 max HP',320,()=>flags.life11=true,'life11']],
 3:[['Four medkits',76,()=>kit+=4],['Mirror tonic • 2 shields at battle start',400,()=>flags.veil11=true,'veil11']],
 6:[['Tuning fork • +4 attack',330,()=>{boost+=4;flags.fork11=true},'fork11'],['Three mist capsules',75,()=>smoke+=3]],
 7:[['Emergency kit',24,()=>kit++],['Mist capsule',35,()=>smoke++]],
 8:[['Dinner • 2 kits and 75 safe steps',55,()=>{kit+=2;ward+=75}],['Rocket broth • faster opening turn',300,()=>flags.fast11=true,'fast11']]
 }[z]
 mode='shop';store58=[4,1,0,2,2,7,5,5,6][z];ui(stores[z]+'  /  '+credits+' CR',msg||'Upgrades apply to the whole crew. Supplies stack.',...stock.map(([n,c,fn,key])=>[n+(key&&flags[key]?' ✓':' • '+c+' CR'),credits<c||key&&flags[key]?null:()=>{credits-=c;fn();effect(3);buy11(z,n+' purchased.')}]),['Leave',walk])}
function offer11(n,msg,k,ids){mode='choice';ui(n,msg,['Engage',()=>conflict('gm'+k,ids.map(i=>i+24))],['Later',walk])}
function main11(z){if(z===0&&flags.done11)return arrive12();
 if(z===7)return arrival11()
 if(z===0)return line11('KESH|These trees all grew from the same seed. The roots spell out a set of coordinates.',flags.done11?'KESH|The Black Orchard. I thought we burned it all.':'BIT|I’ll keep them with the maps.')
 if(z===6)return flood11()
 if(z===8)return offer11('THE NIGHT SHIFT','Free kitchen brawl. Three hungry regulars. Earn two extra medkits for a win.','pit',[7,4,3])
 if(z===4&&!flags.roll11){flags.roll11=true;return line11('REGISTRAR|The city is empty. The city can therefore be sold.','COPY|I would like to object.','REGISTRAR|You are listed as kitchen equipment.','VEX|What would it take to stop the sale?','REGISTRAR|Proof of work, of art and of care. A maker. A singer. A keeper. Bring all three to court.', 'THE ROLL|Find the Furnace, Stage and Lighthouse in any order. Jobs tracks your progress.')}
 if(!flags.roll11||z===4||flags.done11)return line11('BIT|'+track11())
 if(z===3){
 if(flags.lamp11)return line11('KEEPER|I can see your ship from here. You left the lights on.')
 if(public10()){flags.lamp11=true;return line11('KEEPER|You published the ledger. My daughter called me yesterday.','KEEPER|She asked who lights the beacon while I sleep. Well, I don’t sleep.','WITNESS  /  CARE|The keeper will testify.')}
 return offer11('THE KEEPER','The private channel kept the keeper hidden. Clear the listening drones before she speaks.','lamp',[10,11,1])}
 if(z===2){
 if(flags.fire11)return line11('MAKER|I’ve got my best hands on for the hearing.')
 if(!public10()){flags.fire11=true;return line11('MAKER|You hid the passenger list. Those of us with borrowed names owe you.','ATLAS|Did you build this hand?','MAKER|I recognise that dent. You held up a roof.','WITNESS  /  WORK|The maker will testify.')}
 return offer11('THE MAKER','The published ledger exposed the foundry. Break the company picket.','fire',[12,0,5])}
 if(z===5){
 if(flags.cho11)return line11('SINGER|Nobody asked for an encore until I stopped singing.')
 mode='choice';return ui('THE SINGER','“I sold them my voice. Before I agree to sing for you, prove I still own the silence between the notes.”',['Play recording',()=>line11('SINGER|That’s what they do. Try again.')],['Wait in silence',()=>{flags.cho11=true;line11('SINGER|Thank you. I want to speak at the hearing.','WITNESS  /  ART|She takes the stage without a microphone.')}],['Leave',walk])}
 if(!flags.lamp11||!flags.fire11||!flags.cho11)return line11('REGISTRAR|'+track11())
 if(flags.trial11)return verdict11()
 talk(['THE QUORUM|Do any of you occupy a body?','MAKER|I made yours.','KEEPER|I brought the ship that delivered it safely into port.','SINGER|I sang while they fitted your lungs.','COPY|And I would like my Sundays back.'],()=>offer11('HIGH COURT  /  EVICTION','Every second turn the Quorum scorches the party. Silence both wings to slow its gauge.','court',[14,15,13]))}
function verdict11(){
 mode='choice';ui('THE CITY WITHOUT BODIES','The city can register the right to a physical shell or the right to remain digital. Who gets to choose?', ['Offer shells',()=>end11('shell')],['Protect the network',()=>end11('net')],['Let each decide',jobs11.filter((r,i)=>flags['q'+i]===3).length>=3?()=>end11('choice'):null],['Return • 3 jobs unlock choice',walk])}
function end11(k){flags.done11=k;checkpoint14()
 talk(k==='choice'?['REGISTRAR|Eight million individual hearings?','COPY|We have time. I’ll take the first shift.','BIT|I have issued ticket number one.']:k==='shell'?['MAKER|First order is a pair of knees. The customer wants to kneel to propose.','COPY|I want a mouth. Somebody promised me soup.']:['KEEPER|I’m staying in the light. I can see my daughter’s ship every Thursday.','COPY|I might try living in a song.'],()=>talk(['KESH|Vex. The trees in Bell Gardens are calling me by my childhood name.','VEX|Where are they calling from?','KESH|Home. The Black Orchard.','CHAPTER III COMPLETE|The orchard signal is locked.'],()=>{mode='glass';ui('IV / THE BLACK ORCHARD','The voice in Bell Gardens is coming from the other side of the galaxy.',['Continue • IV',arrive12],['Stay in Meridian',walk])}))}
function won11(key){
 if(key.startsWith('job'))return jobDone11(+key.slice(-1))
 if(key==='court'){flags.trial11=true;return verdict11()}
 if(key==='pit'){kit+=2;return line11('CHEF|Next time, try the noodles. They’re less violent. Two kits on the house.')}
 flags[key+'11']=true;line11(key==='lamp'?'KEEPER|I never stopped lighting the way. Even when there was no one to see it.':'MAKER|They came for my hands, so I built more.','WITNESS|I’ll testify. '+track11())}
function flood11(){
 if(flags.dry11)return line11('FERRYMAN|The old platform is dry. I found my lost shoes.')
 mode='choice';let v=flags.valves11??5
 ui('FLOODGATE  /  '+[1,2,4].map(k=>v&k?'◆':'◇').join('  '),'Light all three sluices. Each wheel also flips its neighbours.',...[3,7,6].map((mask,j)=>[['Left','Middle','Right'][j],()=>{flags.valves11=v^mask;if(flags.valves11!==7)return flood11();flags.dry11=true;credits+=260;line11('FERRYMAN|A cashbox washes ashore. 260 credits inside.')}]),['Leave',walk])}
function street11(x,y,i,j,z,h,r){
 let u=i%12,v=j%10
 if(i<=0||j<=0||i>=72||j>=54)return
 if(u===0&&v===0){
 for(let n=-2;n<=2;n++){rect(x+18,y+n*5,9,2,'#c7eaff77');rect(x-26,y+n*5,9,2,'#c7eaff77')}
 rect(x-5,y-5,10,10,'#081429');rect(x-3,y-3,6,6,h+'88')
 }else if(u===0||v===0){if(r>.57)rect(x-6,y+6,12,1,'#c1e1fc44')
 if(r>.84)for(let n=0;n<4;n++)rect(x-6,y-6+n*3,11,2,'#172137')}
 else{
 if(r>.65)for(let n=0;n<4;n++)rect(x-10+random(n,i)*11,y-9+random(j,n)*17,4+n,1,h+'40')
 if((u===2||u===10)&&v===2){
 let a=x-5,b=y-6;rect(a-2,b,15,8,'#081220');rect(a,b,11,5,'#546077')
 for(let n=0;n<3;n++)rect(a+1+n*3,b+1,2,3,'#162138')
 rect(a+8,b+1,2,1,h)}
 if(u===1&&v===8||u===11&&v===3){
 if(z===0){buildings.push([4,x,y+12,38]);return}
 rect(x-4,y+4,9,4,'#080d19');rect(x-2,y-19,4,23,'#101329');rect(x,y-18,1,21,'#718da2')
 rect(x-6,y-21,13,5,'#121526');rect(x-5,y-20,10,3,h)
 for(let n=1;n<=4;n++)rect(x-5-n,y-20-n,10+n*2,3+n*2,h+'12')
 for(let n=0;n<4;n++)rect(x-4,y+9+n*3,8-n,1,h+'66')}
 if(u===2&&v===7){let l=['BLOOM','LAW','HEAT','WAVE','BANK','PLAY','DIVE','TAXI','OPEN'][z]
 rect(x-13,y-7,28,12,'#050d27');rect(x-13,y-8,28,1,h);txt(l,x+1,y+1,8,h)}
 }}
function cityWeather(ox,oy){
 let z=district(),h=hues[z]
 if(!reduce){
 for(let n=0;n<52;n++){let x=((n*183+ox-t*10)%cv.width+cv.width)%cv.width-margin16,y=((n*67+oy+t*(z===0?-16:90))%287+287)%287
 rect(x,y,z===0?3:1,z===0?2:5,h+'47')}
 let x=ox+((t*102+z*195)%2180)-190,y=oy+30*T+8
 if(y>0&&y<308&&x> -150-margin16&&x<540+margin16){
 c.save();c.globalAlpha=.72
 for(let j=0;j<3;j++){let u=x+j*43;rect(u,y-21,42,21,'#050c26');rect(u+2,y-19,38,15,'#324168');rect(u+2,y-20,38,2,h)
 for(let n=0;n<5;n++)rect(u+4+n*7,y-16,5,7,n%2?gold:aqua)
 rect(u+1,y-5,40,2,h)}
 rect(x+126,y-11,6,4,'white');c.restore()}}
}

