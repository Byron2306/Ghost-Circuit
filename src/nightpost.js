// Night Post. Index by chapter, with no implication that previous letters were found.
const mail21=[
 [1,34,46,23,38,'Tin roof','From the Noodle House walk four tiles south, then one west. Listen for rain under the awning.',
 'I stuck a spoon under the leak. When the tin sings, put your bowl out. I made enough for two.',
 'VEX|That dent in the spoon. Mum used to crack eggs with it.','BIT|I have marked the spoon as a musical instrument.',[0,3]],
 [12,34,43,0,28,'The unsent minute','Follow the lit outer corridor past the Anchor. Go twelve tiles north of the Anchor, then four farther toward the outer wall.',
 'They gave us one minute each on the antenna. I spent mine breathing so you would know I still could.',
 'BIT|There are sixty seconds of static.','VEX|Play it again. There. Someone turns a page.',null],
 [17,40,33,24,39,'Hands wanted','From the Pharmacy go south nine tiles. The puddle is paying people to stand in it.',
 'My first pair of hands arrived today. I carried a hot cup all the way home just to feel it cool.',
 'VEX|No return address?','BIT|A thumbprint. Their first one.',[26,28]],
 [22,34,41,26,30,'A smaller mouth','Walk ten tiles west of the Black stump, along the path to Bell Thicket. Find the root that taps twice.',
 'The tree grew a mouth for me to speak through. The first thing it asked for was a name of its own.',
 'BIT|It has chosen Pip.','VEX|Tell Pip the mail is free. Tell the other mouths nothing.',null],
 [28,33,42,46,32,'Rest day','From the Court of Eyes walk thirteen tiles west. A loose brass key is humming in the aisle.',
 'I taught a pump to skip one beat on Sundays. Today it asked if I would sit with it for that beat.',
 'VEX|How long did they sit there?','BIT|The pump has yet to start counting again.',[56,57]],
 [35,34,42,22,32,'Platform rain','Eight tiles east of the Clock, look under the bench. The envelope is dry on both shifts.',
 'I was going to ask you to remember my voice. Then it rained on the tin roof, and you started laughing.',
 'SENNA|I can hold that sound for you.','BIT|No need. It is falling all around us.',null]
]
const notes21=$('#notes21'),tone21=['#67f4e8','#ffd580','#eb98ff'],period21=['First light','Market rush','Last tram']
let tour21=false,clock21=0,spot21=null,actors21=[],local21=-1
const phase21=()=>Math.floor(clock21/30)%3,city21=()=>zone===1||metro(),index21=()=>mail21.findIndex(row=>row[0]===zone)
const read21=i=>flags['letter21_'+i]===true,total21=()=>mail21.filter((_,i)=>read21(i)).length
const box21=i=>mail21[i].slice(1,3),drop21=i=>i===1?[36+22*side10(),28]:mail21[i].slice(3,5)
function tourStart21(){
 if(mode!=='title')return
 silence();reset();tour21=true;party=makeParty14();kit=5;boost=4;route=''
 Object.assign(flags,{senn:true,orra:true,atlas:true,kesh:true,enter15:true,end13:'watch',verdict:'names'})
 visit21(0)
}
function visit21(i){
 if(!tour21)return
 close21()
 zone=mail21[i][0];[X,Y]=box21(i);X+=2;Y++
 face=3;xp=[100,300,600,900,1200,1600][i];equip=party.map(()=>[Math.min(2,i),Math.min(2,i)])
 walk()
}
function quit21(){close21();silence();reset();title()}
function close21(){notes21.close();keys={}}
function log21(){
 if(mode!=='walk'||notes21.open)return
 path=[];focusTarget=null;keys={}
 let i=index21(),p=phase21(),l=$('#letters21'),extra=$('#routes21')
 $('#station21').textContent=(tour21?'TOUR • ':'')+total21()+' / 6   •   '+names[zone]+'   /   '+period21[p]
 l.replaceChildren();extra.replaceChildren()
 for(let [j,r] of mail21.entries()){
  let d=document.createElement('div')
  d.className=j===i?'here21':''
  let h=document.createElement('strong'),s=document.createElement('span')
  h.textContent=(read21(j)?'◆ ':'◇ ')+(j+1)+'  '+names[r[0]]+'  /  '+r[5]
  s.textContent=read21(j)?r[7]:flags['clue21_'+j]?r[6]:j===i?'Look for the gold postbox at '+box21(j).join(', ')+'.':'Uncollected'
  d.append(h,s)
  if(tour21&&i!==j){let b=document.createElement('button');b.textContent='Visit';b.onclick=()=>visit21(j);d.append(b)}
  l.append(d)
 }
 function add(label,cb){let b=document.createElement('button');b.textContent=label;b.onclick=cb;extra.append(b)}
 if(i>=0&&!read21(i))add('Walk to postbox',()=>{close21();navigate(...box21(i),[...box21(i),-2,'post21'])})
 if(zone===1)$('#station21').textContent+=' • Toma → '+['Soup','Parts','Tea'][p]+' stall, row 42'
 if(city21())add('Wait for next shift',()=>{clock21=((p+1)%3)*30;close21();flash14(period21[phase21()].toUpperCase());notice=''})
 if(total21()===6)add('Play rain',playRain21)
 if(tour21)add('End tour',quit21)
 $('#end21').textContent=total21()===6?'All six delivered • The weather is playing on Cab Seven.':tour21?'Free roam • Walk to gold postboxes and follow the clues. Story locations and saving are off.':'A gold envelope means there is mail nearby. Stories can be found in any order.'
 notes21.showModal();notes21.scrollTop=0;$('#close21').focus()
}
$('#open21').onclick=tourStart21;$('#close21').onclick=close21
function boxRead21(i){
 if(read21(i))return log21()
 flags['clue21_'+i]=true;mode='post21'
 ui('NIGHT POST  /  '+mail21[i][5].toUpperCase(),mail21[i][6],['Search',walk],['Read log',()=>{walk();log21()}])
}
function collect21(i){
 if(read21(i))return walk()
 const r=mail21[i];flags['letter21_'+i]=true
 let amount=65+i*25;credits+=amount;kit++
 let lines=['NIGHT POST|'+r[7],r[8],r[9]]
 if(total21()===6){
  lines.push('DISPATCH|Six letters. One address. Cab Seven, you may play the attachment.','BIT|It is raining inside my speakers.','VEX|Leave it on, Bit. Let’s take the long way home.')
  credits+=300;amount+=300
 }
 if(fx&&context()){swoop(380,1510,.18,.08);air(2800,400,.47,.18,.08)}
 talk(lines,()=>{walk();arrival21=t;if(total21()===6)playRain21();flash14('MAIL '+total21()+'/6   +'+amount+' CR   +1 KIT')})
}
function found21(i){
 if(read21(i))return log21()
 let r=mail21[i]
 mode='post21'
 ui('SEALED  /  '+r[5].toUpperCase(),r[10]?'Two scavengers have the envelope. Distract them for a quiet pickup, or fight for extra salvage.':'The gold seal is warm. The address is in your handwriting.',[r[10]?'Distract':'Open',()=>collect21(i)],...(r[10]?[['Fight',()=>conflict('mail21_'+i,r[10])]]:[]),['Leave',walk])
}
function take21(s){
 if(mode!=='walk'||!s)return
 path=[];focusTarget=null;keys={}
 if(s.kind==='gate27'){open27();return s.i<0?den27():contact27()}
 if(s.kind==='case25')return inspect25(s.j)
 if(s.kind==='box')return boxRead21(s.i)
 if(s.kind==='drop')return found21(s.i)
 const i=index21(),p=phase21(),a=s.actor
 let chat=zone===1?[
  ['I carry breakfast to the night-shift nurses. They tip in clean socks.','Armour shop is east. Boots are cheaper if you bring your own feet.','Last tram left a parcel near the noodle shop. The roof is still singing.'],
  ['I sweep the runway before the cabs wake up.','The spare wheels stall is selling legs again.','That little robot waits for the last tram. Nobody’s told it the line closed.'],
  ['Gold postbox by the south gate. My sister used to sort the rain.','Don’t buy the blue broth. It remembers being a fish.','I left a spoon under the awning. That counts as an orchestra here.']
 ]:[
  ['I rented a shadow for the morning. It keeps pointing home.','You need two tickets if your reflection has plans of its own.','The last tram takes names instead of fares.'],
  ['The first tram is full of empty coats.','Work all day in someone else’s hands. Come home with their calluses.','We dim the skyline for people who still dream in the dark.'],
  ['Central Exchange has a gold postbox past the tram.','A courier left something south of the Pharmacy.','When it rains, the whole city borrows a pair of ears.']
 ]
 mode='post21'
 ui(a.name+'  /  '+period21[p].toUpperCase(),chat[a.id%3][p],['Goodbye',walk],...(i>=0&&!read21(i)?[['Ask about mail',()=>boxRead21(i)]]:[]))
}
function sites21(){
 let i=index21(),out=[]
 const gate=local27();if(gate)out.push(gate)
 if(i>=0){
  out.push({kind:'box',i,pos:box21(i),name:read21(i)?'Mail log':'Night Post'})
  if(!read21(i)&&dist(here(),drop21(i))<=4.25)out.push({kind:'drop',i,pos:drop21(i),name:mail21[i][5]})
 }
 if(city21())for(let a of actors21)if(a.talk)out.push({kind:'npc',actor:a,pos:[a.x,a.y],name:a.name})
 return out
}
function nearest21(){
 if(mode!=='walk'||!city21()&&index21()<0)return null
 return sites21().filter(s=>dist(s.pos,here())<1.6).sort((a,b)=>dist(a.pos,here())-dist(b.pos,here()))[0]
}
function tap21(x,y){
 const s=sites21().find(s=>Math.abs(s.pos[0]-x)<.61&&y>=s.pos[1]-1.25&&y<s.pos[1]+.43)
 if(!s)return false
 if(dist(s.pos,here())<1.6){take21(s);return true}
 let p=s.pos.map(Math.round)
 navigate(...p,[...p,-2,'post21',s]);return true
}
function streetUI21(){
 if(!tour21)return false
 ui(names[zone].toUpperCase()+'   /   NIGHT POST TOUR',spot21?'Nearby • '+spot21.name:'Follow the gold envelope. N opens the tour guide. Campaign saves stay untouched.',[spot21?.name||'Use',interact],['Night Post',log21],['Next stop',()=>visit21((index21()+1)%6)],['Title',quit21])
 return true
}
// The sixth letter contains a sound postcard. Replay it wherever the cab has taken you.
let rain21=-99,rainBus21=null,arrival21=-99
function playRain21(){
 close21();rain21=t
 if(rainBus21){rainBus21.disconnect();rainBus21=null}
 if(!fx||!context())return
 let buf=ac.createBuffer(1,ac.sampleRate*6,ac.sampleRate),v=buf.getChannelData(0),seed=6021
 const roll=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 for(let i=0;i<v.length;i++)v[i]=(roll()-.5)*.075
 for(let j=0;j<270;j++){
  let start=Math.floor(roll()*v.length),f=(430+roll()*2100)*turnC/ac.sampleRate
  for(let i=0;i<ac.sampleRate*.048&&start+i<v.length;i++)v[start+i]+=.054*Math.sin(f*i)*Math.exp(-100*i/ac.sampleRate)
 }
 let src=ac.createBufferSource(),g=rainBus21=ac.createGain(),s=ac.currentTime
 src.buffer=buf;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.75,s+.48)
 g.gain.setValueAtTime(.75,s+4.6);g.gain.linearRampToValueAtTime(0,s+6)
 src.connect(g).connect(mixer);src.start()
}
function postcard21(){
 let r=t-rain21
 if(!fx&&rainBus21){rainBus21.disconnect();rainBus21=null}
 if(r<6){
  if(!reduce){
   c.save();c.globalAlpha=Math.min(1,r*2,6-r)
   for(let j=0;j<138;j++){
    let y=(j*71+r*(125+j%5*28))%287,x=(j*177+cv.width-y*.21)%cv.width-margin16
    beam(x,y,x+2,y-9,1,j%4?'#a5deff99':'#ffda9399')
    if(y>208&&j%3===0)ring(x,y,4+j%7,'#c8ffff88',1,.25)
   }
   c.restore()
  }
  rect(129,229,222,21,dark);txt('CAB 07   /   RAIN ON TIN',240,243,12,gold)
 }
 let g=(t-arrival21)/1.5
 if(!reduce&&g>=0&&g<1){
  c.save();c.globalAlpha=1-g
  for(let j=0;j<26;j++){
   let a=j*2.4,d=(28+j%6*10)*easeC(g)
   flashC(240+Math.cos(a)*d,116+Math.sin(a)*d-g*38,3+j%4,j%2?gold:aqua)
  }
  c.restore()
 }
}
