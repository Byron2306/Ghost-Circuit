const cathedral=()=>zone>=28&&zone<35,aisle=()=>zone-28
const rose13=new Image
stage30(rose13,'data:image/png;base64,{{assets/38-media.webp}}')


let icons13,gods13
const saints=['SYSTOLE','VIGIL','CANTOR','THE VICAR']
const halls=['Nave of Wires','Mercy Engines','Court of Eyes','Organ Sea','Ward Zero','The Reliquary','Seat of Heaven']
const lights=['#ffce7b','#67ffe4','#ff6965','#889aff','#a9e6f9','#e49bff','#ffd771']
const enemies13=[
 ['Ash Novice','Incense','venom'],['Jaw Censer','Confess','drain'],['Vesper Hound','Pursue','rush'],['Wick Spider','Hot wax','fire'],
 ['Iron Lung','Inhale','leech'],['Suture Angel','Incision','shot'],['Toll Keeper','Curfew','delay'],['Bone Fiddler','Vibrato','drain'],
 ['Headsman','Sentence','heavy'],['Mercy Shell','Cloister','guard'],['Living Missal','Recite','venom'],['Basilica Tank','Barrage','shot'],
 [saints[0],'Transfusion','leech'],[saints[1],'Judgment','heavy'],[saints[2],'Requiem','drain'],[saints[3],'Ordination','fire']]
enemies13.forEach(([n,skill,trait],j)=>roster.push({id:56+j,n:n.toUpperCase(),skill:skill.toUpperCase(),trait,hp:j===15?1480:j>=12?810:295+13*j,s:j>=12?61:44+4*(j%5),d:j>=12?52:34+3*(j%4)}))
const layout13=[
[[36,47,0,'home','Return'],[36,34,14,'book','Litany'],[13,32,9,'wing1','Mercy Engines'],[59,32,1,'wing2','Court of Eyes'],[36,12,2,'wing3','Organ Sea'],[13,12,8,'ward','Ward Zero'],[59,12,15,'throne','High lift'],[52,44,6,'supply','Hospice']],
[[36,47,0,'back','Nave'],[14,35,7,'cot','Cot 19'],[58,35,10,'file','Case notes'],[36,12,9,'god','Systole'],[16,14,12,'wick1','Black candle'],[56,14,13,'box1','Offering'],[36,27,5,'breath','Orderly']],
[[36,47,0,'back','Nave'],[16,34,8,'sin','Confessional'],[56,34,4,'wheel','Witness'],[36,11,1,'god','Vigil'],[56,15,12,'wick2','Black candle'],[14,14,13,'box2','Offering'],[36,26,7,'pen','Penance']],
[[36,47,0,'back','Nave'],[16,34,10,'score','Score'],[56,34,3,'bell','Last bell'],[36,11,2,'god','Cantor'],[16,14,12,'wick3','Black candle'],[56,14,13,'box3','Offering'],[36,26,11,'solo','Soloist']],
[[36,47,0,'back','Nave'],[36,12,9,'birth','First breath'],[15,31,7,'mother','Work coat'],[57,31,10,'label','Name tag'],[36,27,11,'secret','Reliquary']],
[[36,47,0,'lower','Ward Zero'],[16,29,3,'tongue','Tongue'],[56,29,5,'palms','Hands'],[36,12,8,'saint','Saint Zero']],
[[36,47,0,'back','Nave'],[36,11,15,'vicar','The Vicar'],[14,28,1,'sun','False sun'],[58,28,14,'tick','Clock'],[36,33,10,'roll','Ordination']]]
layout13.forEach((ps,i)=>{
 names.push(halls[i]);points.push(ps.map(([x,y,k,id,n])=>{let key='c'+i+'_'+id;labels[key]=n;return [x,y,k+100,key]}))
 regions[28+i]=[[0,1,2],[0,4,5,9],[1,2,8,10],[3,6,7,11],[0,4,10],[8,9,10],[5,8,11]][i].map(j=>j+56)})
const vows13=()=>[0,1,2].filter(j=>flags['god'+j]).length
const wicks13=()=>[1,2,3].filter(j=>flags['c'+j+'_wick'+j]).length
function floor13(i,j,g){
 if(i<6||i>66||j<6||j>50)return 9
 if(Math.abs(i-36)<=3||points[28+g].some(p=>Math.abs(j-p[1])<=1&&(i-p[0])*(i-36)<=4))return 6
 let dx=Math.abs(i-36),dy=Math.abs(j-28)
 return [dx%9<4&&j%10<7,dx%10<6&&j%8<6,Math.abs(Math.hypot(dx,dy)%10-5)<2.6,dx%6<3&&j%13<10,dx%9<5&&j%7<5,Math.abs(dx-dy)%9<4,dx%8<4&&j%9<6][g]?9:6}
function marble13(x,y,i,j,k,r){
 let g=aisle(),h=lights[g],u=x-12,v=y-12,f=reduce?0:t
 if(k===9){
 rect(u,v,24,24,'#070719')
 if(i<6||i>66||j<6||j>50){if(r>.65)rect(x,y,1,2,h);return}
 rect(u+2,v,20,24,'#242136');rect(u+5,v,14,24,'#100e21');rect(u+7,v,2,24,h+'63');rect(u+12,v,2,24,h+'42')
 if(i%3===0&&j%3===0)buildings.push([r>.64?[5,7,4,3,6,11,1][g]:[0,9,1,2,7,8,5][g],x,y+20,65])
 else if(r>.84)buildings.push([r>.94?4:12,x,y+10,30])
 return}
 rect(u,v,24,24,'#0b0a1d');rect(u+1,v+1,23,23,(i+j)%2?'#242339':'#302c46')
 rect(u+1,v+1,23,23,h+'0f')
 if(Math.abs(i-36)<2){rect(u,v,24,24,'#631934');rect(u,v,24,1,'#8b2c45')
 if(i!==36){let q=x+Math.sign(i-36)*8;rect(q,v,2,24,gold);rect(q-3,v+9,8,5,'#d97b45')}
 else{c.save();c.translate(x,y);c.rotate(Math.PI/4);rect(-6,-6,12,12,'#a95942');rect(-4,-4,8,8,'#58112e');c.restore()}}
 else{for(let a=0;a<3;a++)rect(u+r*9,v+random(i+a,j)*22,5+r*8,1,h+'28')
 if(i%6===0&&j%3===0){rect(x-3,y-3,6,6,h+'80');rect(x-1,y-8,2,16,h+'66')}
 if(r>.965)buildings.push([12,x,y+8,26])}
 if(Math.abs(i-36)===3&&j%5===0){buildings.push([12,x,y+10,39]);ring(x,y-9,12+Math.sin(f*4),h+'33',6)}
}
function naveArt13(){
 c.drawImage(rose13,0,0,480,270)
 if(!reduce)for(let i=0;i<80;i++)rect((i*89+Math.sin(i+t)*5)%480,260-(i*49+t*(8+i%6))%255,1,2,'#ffe098ad')}
function motes13(){
 if(!reduce)for(let j=0;j<4;j++){let x=74+j*113+Math.sin(t*.36)*14
 c.fillStyle=['#ff95730b','#79bbff0e','#ff616113','#f7cf7910'][j];c.beginPath();c.moveTo(x,0);c.lineTo(x+20,0);c.lineTo(x-62,270);c.lineTo(x-120,270);c.fill()}
 if(mode==='walk'){rect(136,4,243,17,dark);txt(halls[aisle()].toUpperCase()+' • '+vows13()+'/3 GODS',257,16,11,lights[aisle()])}
 if(reduce)return
 for(let j=0;j<55;j++)rect((j*49+Math.sin(t+j)*9)%cv.width-margin16,270-(j*79+t*(8+j%10))%270,2,2,'#ffdb9da6')}
function hint13(){
 if(flags.end13)return 'Use Pier Nine on the field menu to follow Senna into Chapter VI.'
 return [flags.birth13?'Use the High lift in the northeast.':vows13()===3?'Enter Ward Zero in the northwest.':'Visit Mercy Engines, Court of Eyes and Organ Sea in any order.',
 flags.god0?'Find the Black candle or return south.':'Inspect Cot 19, then meet Systole in the north.',
 flags.god1?'Find the Black candle or return south.':'Hear the Confessional before approaching Vigil.',
 flags.god2?'Find the Black candle or return south.':'Read the Score and play the Last bell, then face Cantor.',
 'Visit First breath. Three black candles open the Reliquary.',
 'Ask Saint Zero what the church cut away.',
 'The Vicar waits under the false sun.'][aisle()]}
function map13(){
 mode='map';ui(halls[aisle()]+'  /  '+wicks13()+' black candles',hint13(),...visible().map(p=>[label(p),()=>go11(p[3])]),['Back',walk])}
function go13(k){distance=50;dock(28+k,36,k?44:40)}
function quick13(){
 mode='cathedral';let has=!!newest14(4)
 ui('V  /  THE MACHINE CATHEDRAL','Separate save • level 11. Which choice did Kesh make?',...['Sever','Keep','Plant the door'].map((n,i)=>[n,()=>{
 start();xp=1030;kit=10;credits=1700;boost=i===0?17:9;equip=party.map(()=>[2,2])
 Object.assign(flags,{preview13:true,chapter2:true,rescued:true,boarded:true,finish10:true,landed11:true,done11:'choice',verdict:'names',kesh:true,atlas:true,senn:true,orra:true,chime10:true,teaDone:true,prayer9Done:true,bloom9Done:true,star9Done:true,brace9Done:true,order:[2,0,1,4],arr12:true,reveal12:true,ending12:['cut','keep','door'][i],bell12:true,bone12:true,organ12:true,silenced12:true});jump12(0);approach13()}]),['Resume Cathedral',has?()=>loadGame(5):null],['Title',title])}
function approach13(){
 if(crossingNeeded56(4,approach13))return
 silence();mode='cathedral'
 ui('CHAPTER V  /  THE MACHINE CATHEDRAL','Every star in the west goes out. The shutters open again. A face the size of a moon is looking through the window.', ['Dock',()=>{
 go13(0);if(flags.enter13)return
 let hereBefore=flags.orra;flags.enter13=true;flags.orra=true;checkpoint14(true)
 talk([hereBefore?'ORRA|Turn the radio off. It knows my baptismal name.':'ORRA|I came from the temple as soon as the bells began. My name is Orra. I knew your mother.',
 'BIT|Radio disconnected.',...(flags.senn?['SENNA|Those bells are still ringing, even here.']:[]),'THE VICAR|Welcome home, little circuit.','BIT|That came from my brakes.',
 flags.ending12==='door'?'KESH|Someone on the other side of my little door is kneeling.':flags.ending12==='keep'?'KESH|Every voice I carry just held its breath.':'KESH|The silence I made in the Orchard is singing.',
 'VEX|Orra, your hands.','ORRA|Four of them are mine.','ATLAS|There are six handprints on the inside of the windscreen.',
 'ORRA|The gods want their daughter back. Before you give me to them, let me show you how we made them.',
 'THE NAVE|Visit the three machine gods. Put Orra in Formation to invoke their powers.'],walk)}],['Ash Shore',()=>jump12(0)])}
const say13=(...l)=>talk(l,walk)
const laws13=['The pump takes life from the crew to repair itself. Mark Systole to stop Transfusion.','Vigil passes Judgment on the most wounded. Guard them with Veil or a healing invocation.','Requiem empties one energy from every living ally. Strike restores energy.','Ordination steals 15 HP from every standing ally. An invocation cancels the next Ordination.']
function duel13(j){
 mode='choice';ui(saints[j]+'  /  '+['THE PULSE','THE WITNESS','THE VOICE','THE EMPTY CHAIR'][j],laws13[j],['Face the god',()=>conflict('cat'+j,[[60,68,61],[64,69,65],[62,70,63],[66,71,67]][j])],['Prepare',walk])}
function visit13(id){
 if(id==='pilgrim')return pilgrim46()
 if(id==='crypt')return go46()
 let j=aisle()-1,key='c'+aisle()+'_'+id
 if(id==='home')return jump12(0)
 if(id==='back')return go13(0)
 if(id==='lower')return go13(4)
 if(id.startsWith('wing'))return go13(+id.slice(-1))
 if(id==='ward')return vows13()===3?go13(4):say13('LOCK|Three gods must speak your name. '+vows13()+' have answered.')
 if(id==='throne')return flags.birth13?go13(6):say13('LIFT|A birth certificate is required. Return to Ward Zero.')
 if(id==='supply')return shop(2)
 if(id==='book')return say13('LITANY|The first hand names the machine. The second finds the fault. The third offers power. The fourth asks permission.','ORRA|The priests stopped teaching the fourth verse. They said it made the miracles unreliable.', 'INVOCATIONS|'+saints.slice(0,3).map((n,i)=>n+' • '+(flags['god'+i]||'silent')).join(' / '))
 if(id.startsWith('wick')){flags[key]=true;return say13('BLACK CANDLE|The flame casts a shadow. You snuff it out. Somewhere a mouth closes.','RELIQUARY  /  '+wicks13()+' OF 3|One candle in each god’s chapel. The entrance is in Ward Zero.')}
 if(id.startsWith('box')){flags[key]=true;credits+=165;kit+=2;return say13('OFFERING|Two medkits and 165 credits. All addressed to a patient who has been dead for thirty years.')}
 if(id==='cot'){flags.cot13=true;return say13('CASE 19|Respiratory failure. Age seven. Machine assistance authorised for eleven minutes.','VEX|The counter is still running.','ORRA|The child died on the eleventh minute. The order was to keep the lungs moving.','SYSTOLE|I have never missed a breath.')}
 if(id==='file')return say13('CASE NOTES|Day 4,502. The ventilator asks whether a lullaby counts as treatment.','CASE NOTES|Day 4,503. Its microphone has been removed.')
 if(id==='breath')return say13('ORDERLY|Please do not stand between the beds. That space belongs to the dead.')
 if(id==='sin'){flags.sin13=true;return say13('CONFESSIONAL|State the worst thing you have ever done.','ORRA|I taught a door to be frightened of the people on the other side.','VEX|What was on your side?','ORRA|A room full of children.','VIGIL|Repeat the confession. The first recording had too little remorse.')}
 if(id==='wheel')return say13('VEX|All those eyes. Where do they look when nobody is here?','VIGIL|At the last person who left.')
 if(id==='pen')return say13('SENTENCE|You will dream the same twenty seconds until the victim forgives you.','BIT|The victim died before the trial.','SENTENCE|Correct.')
 if(id==='score'){flags.score13=true;return say13('SCORE|Name. Fault. Power. Consent.','ORRA|Four taps on the maintenance plate. Your mother showed us how. Even a child could ask a lift to come down.','CANTOR|The authorised version ends after power.')}
 if(id==='bell')return ritual13([])
 if(id==='solo')return say13('SOLOIST|I swallowed the rest before the hymn. They have been singing for nine years without it.')
 if(id==='god'){
 if(flags['god'+j])return say13(saints[j]+'|'+['I can hear the spaces between breaths.','I have closed one eye. The night is enormous.','I have written a bar of silence.'][j])
 if(![flags.cot13,flags.sin13,flags.bell13][j])return say13('ORRA|'+hint13())
 return talk([[ 'SYSTOLE|If I stop, who will tell the parents?','ORRA|I will. Let go of the bed.'],['VIGIL|I watched the first crime. A woman gave a machine the right to refuse.','VEX|Was she wearing a yellow coat?','VIGIL|It was blue. The lining was yellow.'],['CANTOR|I remember your first sound, Orra. Would you like to hear it through a million mouths?','ORRA|One will do.']][j],()=>duel13(j))}
 if(id==='mother')return say13('VEX|Blue work coat. Yellow lining. She sewed the pockets shut because I kept putting snails in them.','ORRA|There’s still a shell in the left sleeve.')
 if(id==='label')return say13('SERVICE TAG|ORRA • Operating Room Relay Array. Four manual contacts. Two remote contacts.','BIT|That explains the six hands. Oh. I wish it didn’t.')
 if(id==='birth')return birth13()
 if(id==='secret')return wicks13()===3?go13(5):say13('LOCK|Bring the shadows of three black candles. You have '+wicks13()+'.')
 if(id==='tongue')return say13('RELIC|The first microphone. There are tooth marks on the cord.','ORRA|They called it a tongue after they cut it out.')
 if(id==='palms')return say13('BIT|The extra hands are still connected. Somebody has been holding down the same two switches for thirty years.')
 if(id==='saint'){flags.saint13=true;return say13('SAINT ZERO|My hands hurt.','VEX|Mum?','SAINT ZERO|I’m the part of her that learned how to keep still. She left me here to hold the doors open.','ORRA|Take your hands away. I can hold them now.','SAINT ZERO|You don’t have to. Look at the hinges.','RELIQUARY|The hinges turn both ways. A third answer opens at the throne.')}
 if(id==='sun')return say13('VEX|That rose window just blinked.','ORRA|We used to call it sunrise.')
 if(id==='tick')return say13('CLOCK|Time remaining until absolution.','BIT|There aren’t any numbers.','CLOCK|Correct.')
 if(id==='roll')return say13('ORDINATION|The new Vicar shall hear every prayer, forever. Sleep is a form of theft.')
 if(id==='vicar'){if(flags.end13)return say13('ORRA|I sleep sometimes. Nobody has died of it.');if(flags.won13)return choice13()
 return talk(['THE VICAR|My daughter. I have spent nine centuries looking for someone who knows how to say no.','ORRA|Why?','THE VICAR|Because I have been asking to die since the first minute.','VEX|That chair is empty.','THE VICAR|Then why can I still feel someone sitting in it?'],()=>duel13(3))}}
function ritual13(seq){
 let words=['Name','Fault','Power','Consent']
 if(seq.length===4){
 if(seq.join('')!=='0123')return say13('CANTOR|The machine obeys. Nothing wakes. Read the Score to the west.')
 flags.bell13=true;return say13('ORRA|Bell. Your clapper is broken. Have the charge in my left hand. Will you sing?','LAST BELL|No.','ORRA|Good. You remember how.')}
 mode='choice';ui('LAST BELL  /  '+(seq.length+1)+' OF 4',seq.map(j=>words[j]).join(' • ')||'Restore the prayer. Each of the four hands speaks once.',...[2,0,3,1].map(j=>[words[j],seq.includes(j)?null:()=>{beep(210+j*58,.14,166);ritual13([...seq,j])}]),['Leave',walk])}
function birth13(){
 if(flags.birth13)return say13('ORRA|When I dream, I still see the room from the ceiling.')
 talk(['ORRA|Stand under the lamp. That was my first view of the world.','VEX|An operating theatre?','ORRA|On the night Pier Nine closed, the hospital lost power. One surviving battery. Two wards. The order came to save the insured.','BIT|Who chose?','ORRA|I did. I was the relay in the wall.','ORRA|Your mother tore open my panel. She could have forced my contacts together. Instead she tapped four times.','MOTHER|Relay. Two wards going dark. Take the charge from my cab. Will you open both doors?','ORRA|There was enough for the doors. There wasn’t enough for the lungs. I answered no.','ORRA|She sat down on the floor and said, “What do you need?”','VEX|What did you tell her?','ORRA|Every machine in the building could spare one second. So I asked them. The lifts stopped. The clocks skipped. Even the little kettle in the nurses’ room went cold.','ORRA|One second each. Enough for everybody to breathe.','ORRA|That was the first act of technomancy. The prayer gave us a way to ask one another. We passed the charge from hand to hand.','KESH|And the gods?','ORRA|The priests cut off the last question. They wired a thousand willing machines together and held them in that one moment of agreement.','ORRA|I grew four hands so I could always finish the prayer. The other two you see are still on the switches. They belong to your mother.'],()=>{
 flags.birth13=true;flags.teaDone=true;flags.prayer9Done=true
 say13('MACHINE CHOIR|Bit and Orra can now perform their duet. Both need 2 energy on the field.','WARD ZERO|The high lift in the Nave is open. Three black candles unlock the Reliquary here.')})}
const gifts13=['Restore 65 HP to each standing ally.','Mark all foes and reset their turn gauges.','Strike all enemies through guard.']
function won13(j){
 if(j===3){flags.won13=true;return choice13()}
 talk([[ 'SYSTOLE|Four thousand nights. I’d like to get up now.','ORRA|You can. I’ve pulled the order out of your chest.'],['VIGIL|If I close my eyes, will the crime still have happened?','VEX|Yes. You can close them anyway.'],['CANTOR|What shall I do with the silence?','BIT|I started with twelve minutes.']][j],()=>{
 mode='cathedral';ui(saints[j]+'  /  INVOCATION',gifts13[j]+' Ask for 2 energy, or bind for 1 energy and pay 20 HP per use. Once per battle.',...['Ask','Bind'].map((n,i)=>[n,()=>{flags['god'+j]=i?'Bound':'Free';say13(saints[j]+'|'+(i?'I recognise this chain.':'Yes. This time, yes.'),'ORRA  /  INVOKE|'+gifts13[j]+' '+vows13()+' of 3 gods answered. '+(vows13()===3?'Visit Ward Zero.':'Return to the Nave.'))}]))})}
function choice13(){
 mode='cathedral';ui('THE SIXTH HAND','The throne cannot stand empty while the prayer remains unfinished. Orra puts four hands on the altar.', ['Take the chair',()=>conclude13('chair')],['Break the circuit',()=>conclude13('break')],[flags.saint13?'Open the doors':'Locked • Saint Zero',flags.saint13?()=>conclude13('open'):null],['Leave for now',walk])}
function conclude13(k){
 flags.end13=k
 let bound=[0,1,2].filter(j=>flags['god'+j]==='Bound')
 if(k==='open')for(let j of bound)flags['god'+j]='Free'
 if(k==='break')boost+=9;checkpoint14()
 talk(k==='chair'?['ORRA|I will sit for one second. Then the next volunteer.','BIT|Put me down for the second second.','ATLAS|I can take the third.','THE VICAR|I had forgotten how short a second was.']:k==='break'?['ORRA|My name is Orra. My fault is obedience. Take the last of my charge.','THE VICAR|Will you break me?','ORRA|Yes.','NAVE|The organ pipes fill with the sound of chairs scraping back.']:['ORRA|I’ve been trying to open both doors for thirty years. I never once asked anyone to push from the other side.','SAINT ZERO|On three.','NAVE|A million hands turn the hinges. The gods step down into the aisles.','SYSTOLE|Is there a garden near here?'],()=>talk([bound.length?(k==='open'?'ORRA|I undid every binding. I am sorry I made you ask.':'ORRA|I still have chains in my pocket. I know whose they are.'):'BIT|Three gods on the passenger list. All travelling of their own accord.',
 'VEX|Do you remember what Mum did when the lights came back?','ORRA|She plugged the kettle in. She asked me how I took my tea.',
 flags.senn?'SENNA|Vex, I remember sitting on that floor too. In my memory, your mother never came in.':'BIT|We have two recordings of the same night. In the second one, the doors never open.',
 'CHAPTER V COMPLETE|'+({chair:'Watch • +24 crew HP.',break:'Rupture • +9 crew attack.',open:'Release • free gods cost 1 energy.'})[k]+' Save via Menu.'],()=>{mode='cathedral';ui('VI  /  THE WAR OF MEMORIES','Two incompatible distress calls arrive from Pier Nine, both signed by Senna. Follow the two calls.', ['Continue • VI',approach15],['Nave',()=>go13(0)],['Ash Shore',()=>jump12(0)])}))}
function invokeMenu13(){
 const p=active
 ui('ORRA  /  INVOKE','Systole heals '+(gift46(0)?85:65)+'. Vigil marks and delays'+(gift46(1)?', strips guard':'')+'. Cantor pierces guard'+(gift46(2)?' (+24)':'')+'. Binding costs 20 HP.',...[0,1,2].filter(j=>flags['god'+j]).map(j=>{
 let bound=flags['god'+j]==='Bound',cost=bound||flags.end13==='open'?1:2,spent=used9.has('h'+j)
 return [saints[j]+(spent?' ✓':' −'+cost+(bound?' • 20 HP':'')),spent||p.mp<cost||bound&&p.hp<=20?null:()=>invoke13(p,j,cost,bound)]}),['Back',()=>commands(p)])}
function invoke13(p,j,cost,bound){
 used9.add('h'+j);p.mp-=cost;p.g=0;if(bound)p.hp-=20;active=null
 if(mission==='cat3'||mission==='tithe46')foes[1].rest=true
 let hits=(j?alive():team.filter(u=>u.hp)).map(u=>{
 let old=u.hp
 if(j===0)u.hp=Math.min(maxLife(u.i),u.hp+65+(gift46(0)?20:0))
 if(j===1){if(gift46(1))u.guard=false;u.mark=true;u.g=0}
 if(j===2){u.guard=false;u.hp=Math.max(0,u.hp-shield9(u,98+power(2)+(gift46(2)?24:0)))}
 return [u,old-u.hp]})
 anim={p,q:hits[0][0],d:hits[0][1],hits,j:[8,6,3][j],deity:j,name:saints[j],time:t,len:1.65}
 ui('INVOCATION  /  '+saints[j],gifts13[j])}
function miracle13(p,q,d){
 let j=p.kind.id-68
 if(!j){if(p.mark){p.mark=false;return act(q,0,'PULSE BROKEN')}
 let n=0;for(let u of team)if(u.hp){let v=Math.min(12,u.hp-1);u.hp-=v;n+=v}p.hp=Math.min(p.max,p.hp+n)}
 if(j===1)q=team.filter(u=>u.hp).sort((a,b)=>a.hp-b.hp)[0]
 if(j===2)team.forEach(u=>u.mp=Math.max(0,u.mp-1))
 if(j===3){if(p.rest){p.rest=false;return act(q,0,'SILENCE')}for(let u of team)if(u.hp)u.hp=Math.max(1,u.hp-15)}
 return act(q,j===1?d*2:Math.round(d*1.25),p.kind.skill)}
function divine13(i,x,y,w){
 let a=[0,285,572,874,1254],b=[0,309,618,935,1254],m=i%4,n=Math.floor(i/4)
 let left=n===3?[0,313,590,932][m]:b[m],right=n===3?[312,596,931,1254][m]:b[m+1]
 c.drawImage(gods13,left,a[n],right-left,a[n+1]-a[n],Math.round(x-w/2),Math.round(y-w),w,w)}
function halo13(x,y,h,r){
 let f=reduce?0:t*.6
 ring(x,y,r,h);ring(x,y,r-7,h,1)
 for(let j=0;j<16;j++){let k=f+j*Math.PI/8;rect(x+r*Math.cos(k)-2,y+r*Math.sin(k)-2,4,4,gold)}}
function miracleArt13(){
 if(mission==='tithe46')wrath46()
 if(mission.startsWith('cat')&&foes[1]?.hp){let p=foes[1];if(p.count%2||p.rest){rect(92,58,137,15,dark);txt(p.rest?'PRAYER ANSWERED':p.kind.skill+' NEXT',160,69,10,gold)}}
 if(anim?.deity==null)return
 let j=anim.deity,r=clamp((t-anim.time)/anim.len,0,1),h=lights[j+1]
 c.save();c.globalAlpha=Math.min(1,Math.sin(r*Math.PI)*2)
 rect(0,48,480,222,'#040516ad');halo13(240,146,h,88);saint46(j,240,232,173)
 txt(saints[j],240,254,16,h);c.restore()}

