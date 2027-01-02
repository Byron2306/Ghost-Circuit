const lounge=new Image
stage30(lounge,'data:image/png;base64,{{assets/30-media.webp}}')
names.push('Starboard Lounge')
points[8].push([36,39,52,'lounge'])
points[10].push([36,26,52,'lounge'])
points.push([[3,6,21,'tea'],[6,6,22,'prayer9'],[14,6,29,'star9'],[17,6,53,'bloom9'],[17,9,51,'brace9'],[3,9,11,'radio9'],[10,10,12,'out9']])
Object.assign(labels,{lounge:'Lounge',tea:'Bit',prayer9:'Orra',star9:'Senna',bloom9:'Kesh',brace9:'Atlas',radio9:'Receiver',out9:'Hangar'})
const visits9={
tea:['BIT|I made a pot of tea.','VEX|You can’t drink tea.','BIT|I know. Nobody had asked me to do anything for eleven minutes.','VEX|Sit with me. We can do twelve.'],
prayer9:['ORRA|Your meter ticks in the rhythm of our oldest prayer.','BIT|It is a fault in the relay.','ORRA|May I record it?','BIT|May I sing the second part?'],
star9:['SENNA|At the pier I used to draw a star on every child’s hand.','VEX|So we could get back in?','SENNA|So if I lost one of you in the crowd, I could find you with my eyes closed.','ATLAS|Will it work on steel?'],
bloom9:['KESH|Put your hand here. Gently.','VEX|That seed is humming the tune Mum sang when she fixed the cab.','KESH|Yes. Your hand is the second half of the song.'],
brace9:['ATLAS|I have been trying to sit down.','VEX|Worried the floor won’t hold?','ATLAS|I keep getting up to check the ceiling.','VEX|I’ll watch it. Take five.']}
const links9=[
[0,4,'Root Circuit','bloom9','Break guard and drain 32 HP for both.'],
[1,2,'Machine Choir','tea','Strike one foe and heal the line by 28.'],
[3,5,'Psi Artillery','star9','Pierce all targets and delay them by 35.']]
function bonded(j){return j===0?flags.bloom9Done:j===1?flags.teaDone&&flags.prayer9Done:flags.star9Done&&flags.brace9Done}
function loungeTalk(id){
 if(id==='quarters22')return open22()
 if(id==='out9')return dock(8,36,41)
 if(id==='radio9')return receiver()
 let j=['tea','prayer9'].includes(id)?1:id==='bloom9'?0:2
 let key=id+'Done',first=!flags[key],lines=first?[...visits9[id]]:[party[points[11].findIndex(q=>q[3]===id)+1].n+'|'+({tea:'Twelve minutes. A personal best.',prayer9:'Listen. He found a harmony.',star9:'I had to use a paint roller.',bloom9:'It knows your touch now.',brace9:'The ceiling is still there.'})[id]]
 flags[key]=true
 let [a,b,n,,desc]=links9[j]
 if(bonded(j))lines.push('DUET  /  '+n+'|'+party[a].n+' + '+party[b].n+'. '+desc+' Costs 2 energy each, once per battle. Both must be active.')
 else lines.push('DUET  /  '+n+'|Talk to both '+party[a].n+' and '+party[b].n+' here to unlock their duet. Find Orra at the temple and Senna in Sable City.')
 talk(lines,walk)
}
function receiver(){
 if(!flags.chapter2)return talk(['BIT|No signal until we leave orbit. Return to Pier Nine, defeat the loader and choose Board the ark.'],walk)
 if(!flags.briggs&&!flags.cleared9&&!flags.verdict){
  const board=()=>{mode='walk';enter26();bay26.receiver=true}
  if(flags.bayStage)return board()
  return talk([
   'DISPATCH|Crown Recovery. Three employees trapped in the press hall. Value of salvage exceeds value of rescue.',
   'VEX|That bill is a work order. It says to scrap the whole bay.',
   'BRIGGS|Darius Briggs. I used to sign those. I need a cab at Bay 13.',
   'VEX|And if I say no?',
   'BRIGGS|Take the three of them. I can walk.',
   'BIT|His left knee just sent a second opinion. I’m turning us around.'
  ],board)
 }
 if(flags.verdict){channel10=-1;return flags.finish10?enter10():board10()}
 if(flags.cleared9)return verdict9()
 talk([...(flags.briggs?[
  flags.writ26===1?'RADIO|Union hall here. We have the names. Patching you into the collections line.':'DISPATCH|Public disclosure detected. All recovery warrants transferred to the Collector.',
  'BRIGGS|Hear the little click before it says your name? That’s when it decides what you’re worth.'
 ]:[]),'DISPATCH|One unpaid fare. Debtor aged six. Identifier, yellow star.','VEX|That’s me.','CUSTODIAN|Your mother purchased thirty years of safekeeping. The first payment is due.','BIT|I have the receipt. She paid in full.','CUSTODIAN|For transport. Storage is billed separately.','KESH|The flowers are closing. It is taking their names.'],()=>{mode='choice';ui('CHAPTER II  /  COLLECTIONS','Two escorts protect the Collector. Destroy its escorts to drop its shield.',['Sever uplink',()=>conflict('audit',[21,23,22])],['Prepare',walk])})
}
function verdict9(){mode='choice';ui('WHO OWNS A MEMORY?','Broadcast the ledger so families can find each other, or hide the passengers from the company?',['Broadcast • +3 attack',()=>resolve9(true)],['Go dark • +16 HP',()=>resolve9(false)])}
function resolve9(pub){flags.verdict=pub?'names':'silence';if(pub)boost+=3
talk(pub?['RADIO|If anyone knows Mara Vale, her father is still at the old tram stop.','RADIO|Dad? You promised you’d wait inside.','BIT|I should warn you. The company can hear us too.']:['BIT|All passengers removed from the register.','KESH|How will their families find them?','VEX|One door at a time. We have a cab.'],()=>talk(['CUSTODIAN|Correction recorded. One passenger remains in storage.','MOTHER|Vex, someone is using my voice.','BIT|The signal comes from Glass Meridian. Population zero.','CHAPTER II  /  THE SLEEPING ARK|Return to the lounge receiver. Your decision has opened a route into Deck 12.'],walk))}
function begin9(){flags.chapter2=true;dock(11,10,8);checkpoint14(true);talk(['CHAPTER II  /  THE SLEEPING ARK|Forty minutes after departure, the Peregrine receives its first bill.','BIT|Vex? The receiver in the southwest corner is printing something.','VEX|How long is it?','BIT|So far it reaches the hangar.',...(flags.briggs?[]:['BIT|Wait. Someone’s tapping on the line. Three short, three long. Bay 13.'])],walk)}
function room9(){
 c.drawImage(lounge,0,0,480,270)
 for(let j=0;j<23;j++)rect(60+(j*97)%350,14+(j*41)%73,1,1,'rgba(210,255,255,'+(.55+.43*Math.sin(t*2+j))+')')
 for(let p of visible()){let [i,j,k,id]=p,x=i*T,y=j*T+9
 if(k===51||k===53)draw8(k===51?5:4,x,y,54);else if(k===29)psi(0,x,y,52);else if(k>19)sprite(k-20,x,y,46);else if(k===11)icon(11,x,y,34)
 let s=label(p)+(flags[id+'Done']?' ✓':id==='radio9'&&flags.chapter2&&!flags.finish10?' !':'')
 let h=k===12?y+7:y-51;rect(x-s.length*3-4,h-10,s.length*6+8,13,dark);txt(s,x,h,10,near===p?gold:aqua)}
 fieldLead25(X*T,Y*T+10,42)
}
let reserves=[],used9=new Set
function squad(){return [...members()].sort((a,b)=>(flags.order?.indexOf(a.i)??-1)<0?((flags.order?.indexOf(b.i)??-1)<0?a.i-b.i:1):(flags.order?.indexOf(b.i)??-1)<0?-1:flags.order.indexOf(a.i)-flags.order.indexOf(b.i))}
function lineup(pick=-1){
 mode='formation';let list=squad()
 ui('FORMATION  /  '+(pick<0?'SELECT TWO TO SWAP':'SWAP '+party[pick].n+' WITH…'),'First four fight. Reserves assist once. Briggs can operate his rig repeatedly from reserve. Duets need both partners up front and 2 Resonance each.',...list.map((p,j)=>[(j<4?'◆ ':'◇ ')+p.n,()=>{if(pick<0)return lineup(p.i);let ids=list.map(q=>q.i),k=ids.indexOf(pick);[ids[k],ids[j]]=[ids[j],ids[k]];flags.order=ids;lineup()}]),['Done',walk])}
function roster9(){
 rect(0,0,480,270,dark);txt('F I E L D   T E A M',240,24,13,aqua)
 squad().forEach((p,j)=>{let x=j<4?72+112*j:72+(j-4)*112,y=j<4?110:209
 if(p.i>=4)draw8(p.i,x,y,78);else if(p.i===3)psi(0,x,y,78);else sprite(p.i,x,y,72)
 txt(p.n,x,y+13,11,j<4?aqua:gold)})
 txt('R E S E R V E',240,147,10,gold)
 txt(links9.map((l,j)=>bonded(j)?l[2]:'···').join('   /   '),240,253,11,aqua)}
function tactics9(p){
 let opts=reserves.filter(q=>q.i!==6&&!used9.has(q.n)).map(q=>['Assist • '+q.n,()=>{
 used9.add(q.n)
 if(q.i===1||q.i===2){for(let a of team)if(a.hp)a.hp=Math.min(maxLife(a.i),a.hp+32)}
 if(q.i===3){pulse=Math.max(3,pulse);speak14(6)}
 if(q.i===0)enemy.mark=true
 if(q.i===4)enemy.guard=false
 act(enemy,[49,16,24,21,62,72,0,54][q.i]+boost,'ASSIST • '+q.n);anim.partner=q
 }])
 links9.forEach(([a,b,name],j)=>{
 if(!bonded(j)||used9.has(j)||![a,b].includes(p.i))return
 let q=team.find(u=>u.i===(p.i===a?b:a))
 if(q)opts.unshift([name+' −2',q.hp&&p.mp>=2&&q.mp>=2?()=>duet9(j,p,q):null])
 })
 return opts.length?[['Team',()=>ui('LINK  /  '+p.n,'Uses this turn. Duets cost 2 each. Bit and Orra heal, Senna shields, Vex marks, Kesh breaks guard, Atlas hits hard.',...opts,['Back',()=>commands(p)])]]:[]
}
function shield9(q,d){return mission==='audit'&&q===foes[1]&&(foes[0].hp||foes[2].hp)&&d>0?Math.ceil(d*.15):d}
function duet9(j,p,q){
 used9.add(j);p.mp-=2;q.mp-=2;active=null;p.g=0
 for(let u of j===0?[p,q]:j===1?team:[])if(u.hp)u.hp=Math.min(maxLife(u.i),u.hp+(j?28:32))
 let hits=(j===2?alive():[enemy]).map(u=>{
 let d=shield9(u,[106,85,75][j]+Math.round((power(p.i)+power(q.i))*.7));u.guard=false
 if(j===2)u.g=Math.max(0,u.g-35)
 u.hp=Math.max(0,u.hp-d);return [u,d]})
 anim={p,q:enemy,d:hits.find(a=>a[0]===enemy)[1],name:links9[j][2],hits,j:3,partner:q,time:t,len:1.48}
 ui(p.n+' + '+q.n+'  /  '+anim.name,links9[j][4])
}
function linkArt9(){
 let a=anim
 if(mission==='erase10'&&foes[1].hp){let u=foes[1],h=u.mark?aqua:pink
ring(u.x,u.y-43,47,h,1);for(let i=0;i<8;i++){let k=i*Math.PI/4+(reduce?0:t*.75);rect(u.x+47*Math.cos(k)-2,u.y-45+47*Math.sin(k),4,4,h)}
rect(119,64,78,14,dark);txt(u.mark?'JAMMED':u.count%2?'ERASE NEXT':'REDACTOR',158,74,10,h)}
if(mission==='audit'&&shield9(foes[1],100)<100){ring(158,137,44,gold);txt('LIEN',158,85,10,gold)}
 if(!a?.partner)return
 let q=a.partner,f=(t-a.time)/a.len,col=swatches[q.i],x=q.x,y=q.y
 if(reserves.includes(q)){x=229;y=235;if(!reduce)limitPose62(q.i,f,x,y,71);else if(q.i>=4)draw8(q.i,x,y,66,2);else if(q.i===3)psi(2,x,y,65);else sprite(q.i,x,y,56)}
 for(let h of [q,a.p]){let u=h===q?x:h.x,v=h===q?y:h.y
 ring(u,v,29,col,2,.3)
 if(!reduce)for(let [target] of a.hits||[[a.q]])for(let k=0;k<24;k++){
 let l=f*2.2-k*.021;if(l<0||l>1)continue
 rect(u+(target.x-u)*l,v-33+(target.y-v)*l+Math.sin(l*Math.PI)*(h===q?-60:45),4,4,h===q?col:aqua)}}
 rect(126,248,228,18,dark);txt(a.name.toUpperCase(),240,261,12,col)
}

