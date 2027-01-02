// R26B • Full Metal
const metal26=new Image(),gearArt26=new Image()
stage30(metal26,'{{assets/metal.webp}}')
stage30(gearArt26,'{{assets/gear26.webp}}')
const voiceMetal=audio20('{{assets/voice26.mp3}}')
const scriptMetal=["They closed payroll. Look up. Every one of those hands is still clocking in.","Kit. I know you. You used to turn the brass bushes for these arms.","I remember. He put his trousers over the back of a chair. Asked if I could leave him the screws.","Old rack and pinion. See that little brass pin? Pull it.","Cancels the meeting.","Those were mine. Voluntary overtime. I wanted the better hands.","I want a seat on that cab. I know where the parts went. I can put some of them back.","It still is.","Leave the little vice. Kit sent me a bag of screws. I’m sorting them by thread.","Governors off. Industrial revolution!","Atlas. Throw me.","I said throw me, not file me as ammunition!","Stand clear.","Get behind me.","Bring it down!"]
const timesMetal=[0,6,12,20,25,28,34,42,45,52,56,59,64,67,70,73]
scriptMetal.forEach((msg,j)=>cueIndex18.set(key18('BRIGGS',msg),[voiceMetal,timesMetal[j],timesMetal[j+1]-.04]))
function callMetal(j){playRole18('BRIGGS',scriptMetal[j])}
wares[0].push(['Brass knuckle','Pile hammer','Twin jack'])
wares[1].push(['Shop apron','Flak harness','Drop cage'])
paths24.push(
 ['Breaker','#ffb254','Pile Driver|Piercing strike. 54 plus half current load. Uses rig capacity.','Ratchet|Strike recovers 25 T.','Burr|Ram strips guard.','Backlash|Pile Driver delays 30 turn.','Fault line|Strike marks the target.','Demolition|Pile Driver splinters for 40 on other foes.'],
 ['Bulwark','#69caff','Jack Stand|Rebuild to 100 T and shield the party for 26.','Baffles|Reduce direct damage by 6.','Outriggers|Open with 18 shield each.','Counterweight|Jack Stand grants one Veil.','Grease|Brace restores 16 HP each.','Load bearing|Intercept the next direct hit at 20% damage.'])
relics.push({set:'Union Made',helm:'Third Shift',body:'Deadweight',tag:'Each rivet carries the initials of a worker who went home.',
 pair:'Rebuild adds 22 shield to Briggs.',arms:[['Overtime','Strike adds 12 damage.','Pile Driver echoes for 27.'],['Shop Steward','Brace adds 10 shield per ally.','Jack Stand gives each ally 15 turn.']]})
coloursB24.push(amber26)
function setName26(i,m){return i===6&&(m&3)===2?'Picket Line':relics[i].set}
function rigMenu26(p){
 const load=p.load26,ram=Math.round(load)+gain14()*2+(flags.writ26===2?12:0),shield=10+Math.round(load*.16)+(flags.writ26===1?6:0)+(armB24(p)===1?10:0),ok=load>=25&&p.mp
 ui('BRIGGS   /   '+load+' T','Ram or Brace → '+wear26(load)+' T. '+keep26(flags)+'% retained. Rebuild restores 100 T and one energy.',
 ['Ram '+ram,ok?()=>{
 p.mp--;p.load26=wear26(p.load26);if(flags.writ26===2||has24(p,12,4))enemy.guard=false
 callMetal(12);act(enemy,ram+boost,'PISTON RAM')
 }:null],['Brace '+shield,ok?()=>{
 p.mp--;p.load26=wear26(p.load26)
 for(let u of living24()){ward24(u,shield);if(has24(p,13,16))heal24(u,16)}
 callMetal(13);act(p,0,'SHORING');ui('BRIGGS   /   SHORING','Crew shield +'+shield)
 }:null],['Rebuild',()=>{
 p.load26=100;p.mp=Math.min(3,p.mp+1)
 if(pairB24(p)){if(armB24(p)===1)living24().forEach(u=>ward24(u,12));else ward24(p,22)}
 act(p,0,'REBUILD');ui('BRIGGS   /   REBUILD','Full load • 100 T')
 }],['Back',()=>commands(p)])
}
arcs22.push(['MACHINE SHOP','Nine Minutes','Paper parcel',
 ['BRIGGS|Kit sent the knee back. There’s a note. “He likes to dance.”','BIT|Is that a specification?','BRIGGS|Best one I ever got.'],
 'The knee jams on the return step. The cam binds only under weight. Which part needs clearance?',
 ['Lock the joint','Relieve the cam','Increase preload'],1,'He needs to bend it on the way down.',
 'BRIGGS|Nine minutes. Now the rest of my life waiting for him to say if it fits.',
 'An envelope arrives. Two tickets to a dance. Where do they go?',['Give to Kit','Keep one'],
 ['BRIGGS|Take him somewhere with a wooden floor. He likes the noise.','BRIGGS|I’ll wait by the door. He gets to decide if I come in.']])
const bondsMetal=[
 ['Paper trail','VEX','You signed your full name on every order.','I didn’t want anyone else getting my bonus. Now it means they know where to find me.'],
 ['House call','BIT','Do you want a receipt for the elbow?','No. Put the money in the parts box.'],
 ['Grace period','ORRA','I asked your left hand what it wanted.','If it said a holiday, there are two of us.'],
 ['Quiet work','SENNA','I can make the sound of that press go away.','Leave it. Sit with me till it stops.'],
 ['Shed skin','KESH','We bury the shells we outgrow.','Got room for half a tonne of brass?'],
 ['Incident report','ATLAS','I have classified you as a guided projectile.','I said throw me, not file me as ammunition!']]
bondsMetal.forEach(([title,n,line,reply],j)=>{
 pair22[8+j]=[title,'Both gain 20 shield.',[n+'|'+line,'BRIGGS|'+reply]]
 order22.push(8+j)
})
dossiers24.push(
 ['The Picker','Teeth of the Mill','Piecework','MECH','#ff9250',2,'The sorting arms still recognise Briggs by touch. They offer him a bin of fingers and a promotion.','Mark it before Piecework. Each missed quota permanently raises damage.','Kit tips the bin onto the payroll desk. The clerk starts writing names.','Pile Driver restores full load after impact.'],
 ['Bailiff Zero','Pension Vault','Garnishment','MECH','#74cfff',4,'Crown built a bailiff big enough to repossess a street. The brass badge carries his old number.','Brace before Garnishment. An unshielded target feeds the bailiff.','Briggs puts the badge through a rolling mill. It comes out a key.','Jack Stand revives one ally with 45 HP.'])
phaseH.push('Double quota penalty','Unprotected crew lose turn')
echoesH.push(['A tray of wedding rings.','The sorter asks for a thumb.','Piece rate cancelled.'],['A street under seal.','The brass is warm.','Rent suspended.'])
duetsD.push([ 'THE PICKER|Agent Briggs. Your replacement hands are ready.', 'BRIGGS|Stand clear.' ],['BAILIFF ZERO|Everything behind you belongs to Crown.', 'BRIGGS|Get behind me.' ])
function metalBanner26(l){
 rect(0,39,480,175,'#061225ed')
 bustC(l.ids[0],118,40,166,1);bustC(l.ids[1],362,40,166,1)
 rect(0,169,480,47,dark);txt(l.crew,240,185,10,aqua)
 txt(l.name.toUpperCase(),240,206,17,amber26)
}
function metalSound26(a){
 let r=(t-a.time)/a.len
 for(let [i,at] of [0,.24,.38,.57,.64,.72,.82].entries()){
 if(r<at||a['press'+i])continue
 a['press'+i]=true
 if(a.link.k===13&&i===5&&a.len>5)callMetal(11)
 if(fx&&context()){
 air(i<3?480:3800,i<3?4000:92,.22,.17)
 swoop(i<3?90:250,i<3?550:29,.21,.12)
 }
 }
}
function metalFX26(a){
 let r=unitC((t-a.time)/a.len),l=a.link,k=l?.k??7,other=l?.ids[1],h=k===13,col=swatches[other]||amber26
 c.save()
 if(!reduce&&r<.21){if(l)metalBanner26(l);else bannerC(a,r);c.restore();return}
 let f=reduce?.76:r,q=a.q,x=q.x,y=q.y-41
 if(!reduce&&h&&f>.29&&f<.48){
 let z=204+(f-.29)*390
 rect(-margin16,0,cv.width,270,dark)
 c.drawImage(metal26,768,384,384,384,240-z/2,135-z/2,z,z)
 for(let j=0;j<16;j++)beam(0,j*17,110*Math.abs(Math.sin(j+t*9)),j*17,2,amber26)
 }else{
 rect(-margin16,0,cv.width,270,'#08071ebb')
 for(let j=0;j<19;j++){
 let b=j*29-27
 beam(b,0,b+12,12,12,j%2?amber26:dark);beam(b,258,b+12,270,12,j%2?amber26:dark)
 }
 let launch=easeC((f-(h?.48:.29))/(h?.13:.27))
 if(l)body16(a.units.find(u=>u.i===other),376,211,h?151:113,launch>.1?2:1)
 let X=320+(x+55-320)*launch,Y=187+(q.y-187)*launch-52*Math.sin(Math.PI*launch)
 if(h&&f<.3)Y=121
 for(let j=0;j<10;j++){
 let v=(j*53+f*500)%180
 beam(X+v,Y-49+j*4,X+v+32,Y-49+j*4,2,j%2?col:amber26)
 }
 if(reduce)rig26(X,Y,114,2);else limitPose62(6,r,X,Y,114)
 if(f>.54){
 for(let [u,d] of a.hits){
 let m=u.x,b=u.y-35
 for(let j=0;j<3;j++){
 let z=(f*4+j/3)%1
 ring(m,b,4+z*51,j%2?col:amber26,2)
 if(!reduce)boltC(m,b,m+Math.cos(f*22+j*2)*66,b+Math.sin(f*22+j*2)*66,j,col,2)
 }
 txt((d<0?'+':'−')+Math.abs(d),m,b-40,18,d<0?aqua:'white')
 }
 if(h){
 c.save();c.translate(317,74);c.rotate(-.13);rect(-110,-20,220,40,'#a72c21')
 txt('INCIDENT  #0001',0,-2,15,'white');txt('DAYS WITHOUT ACCIDENT  0',0,13,11,'white');c.restore()
 }
 }
 }
 rect(0,227,480,30,dark)
 txt(a.name,240,246,15,amber26)
 if(h)txt(r<.72?'BRIGGS   /   Atlas. Throw me.':'BRIGGS   /   I said throw me, not file me as ammunition!',240,28,11)
 c.restore()
}
