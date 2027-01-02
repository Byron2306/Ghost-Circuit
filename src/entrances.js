// Boss transmissions and the parking citation share the dialogue mixer.
const partsD=[
 ["VESPER|Nice coat, Vex. Check the inside pocket.",audio20('{{assets/entrance0.mp3}}')],
 ["THE SWITCHBOARD|Please hold, Vex. Your mother has been waiting eighteen years.",audio20('{{assets/entrance1.mp3}}')],
 ["COLLECTOR 07|Nine million dead passengers!",audio20('{{assets/entrance2.mp3}}')],
 ["ROADKILL REX|Get off my road! I’ve nearly got the sun on the hook!",audio20('{{assets/entrance3.mp3}}')],
 ["SAINT NOBODY|Give me your wrist, Orra. We kept your little bracelet.",audio20('{{assets/entrance4.mp3}}')],
 ["THE UNMAKER|I forged the first god.",audio20('{{assets/entrance5.mp3}}')],
 ["MOTHER BRINE|Hush, Senna. You’ll wake the names sleeping under the water.",audio20('{{assets/entrance6.mp3}}')],
 ["THE SLEEPLESS|I counted every night you slept. Who do you think kept watch?",audio20('{{assets/entrance7.mp3}}')],
 ["CROWN OF LARVAE|One egg remains, Kesh. Kneel, and I shall let it hatch.",audio20('{{assets/entrance8.mp3}}')],
 ["THE FIRST MOUTH|Six graves. Six little seeds. I know your real name, Kesh.",audio20('{{assets/entrance9.mp3}}')],
 ["THE WHITE ROOK|Checkmate, Atlas. And Bit? Your taxi is impounded.",audio20('{{assets/entrance10.mp3}}')],
 ["APHELION|Target acquired. Listen, Atlas. That’s your voice giving the order.",audio20('{{assets/entrance11.mp3}}')],
 ["BIT|WHAT?! You can’t impound my taxi! That’s my HOUSE! Atlas, I’m calling a lawyer!",audio20('{{assets/entrance12.mp3}}')],
 ["INSPECTOR|White rook, illegally parked on B6. I’m impounding the taxi.",audio20('{{assets/entrance13.mp3}}')],
],envelopeD=["22008999999599999545999489841111110101010119984399999889994399964524210000000000", "10000000000000000179999999999976997434776320000000059999999899758854999899955876532059995679999999996654213543210000000000", "1000027999999789999987977639994135996445436753223210000000000", "0002999999999999985499999999999999998765533311000000000000000000000399856998776558533864334599999999799979984211100000000000000", "0000000000000000000009999999999999995999988643210000000199287993779999998599876365326212000000000000", "1003899976324999996675379966238997742126999998752201000000000", "10000009999788533200000469999999555410100000699999889985543699999977778678654889845998963899989979988987446333211110000000000000", "30245623899999977797678799997587799996998442497542000000000000000000699999767766665447799974367734776999985424788765321000000000000", "1025699999865326999657697557899754422122785433311000000000368999997775310000000286999755776679997595424896410035543100000000000", "201489994992999999866885342000025999598996897999988965875332100000000002999999999999854989667999996679999874378997999998642000000000000", "10189999569996599643554653210000000000000698979986733100000000000000001799666986587755322796777499997667542110000000000000", "2117668999679995659999876432100000000039999999974205997455533443100000000014998577999669998535654210000698998799999877663110000000000", "0035999999514410000000000000562378999469999843698376779633687656999897876844788622225822998999558639799688741110000000000"]
const duetsD=[
 [partsD[0][0],"VEX|I never told anyone about that."],
 [partsD[1][0],"VEX|Mum? How long have you been waiting?"],
 [partsD[2][0],"BIT|I have issued ticket number one.","VEX|Let them go."],
 [partsD[3][0],"BIT|My insurance only covers emotional damage."],
 [partsD[4][0],"ORRA|When I dream, I still see the room from the ceiling."],
 [partsD[5][0],"VEX|Orra, your hands.","ORRA|Good. You remember how."],
 [partsD[6][0],"SENNA|Will I still know which ones were mine?"],
 [partsD[7][0],"SENNA|You remembered."],
 [partsD[8][0],"KESH|You speak the language of my hive.","KESH|My claws are yours."],
 [partsD[9][0],"KESH|I am Kesh, keeper of the garden."],
 [partsD[10][0],partsD[12][0],"ATLAS|You put your rook in a taxi."],
 [partsD[11][0],"VEX|That’s your voice.","ATLAS|I will stop it."],
]
for(const [i,[key,a]] of partsD.entries()){
 if([7,9,11].includes(i))envelopeD[i]='00'+envelopeD[i]+'0000'
 cueIndex18.set(key18(...key.split('|')),[a,0,envelopeD[i]?.length/20||6])
 if(envelopeD[i])levels17.set(a,envelopeD[i])
}
// Short cuts of the original cast play even on servers without byte ranges.
const repliesD=new Map()
for(const [key,a,levels] of [
 ["VEX|I never told anyone about that.",audio20('{{assets/reply0.mp3}}'),'0000039999996983599997999999999499940699992420000000'],
 ["VEX|Mum? How long have you been waiting?",audio20('{{assets/reply1.mp3}}'),'0004999999100000000000016999999999959967989999776542000000'],
 ["BIT|I have issued ticket number one.",audio20('{{assets/reply2.mp3}}'),'000599996994514998879966300569515960159997999769999952211100'],
 ["VEX|Let them go.",audio20('{{assets/reply3.mp3}}'),'111136999511199989952899999965421111111111'],
 ["BIT|My insurance only covers emotional damage.",audio20('{{assets/reply4.mp3}}'),'0001344899975466675599999965626999979942699599699659975547778625984544214541000000'],
 ["ORRA|When I dream, I still see the room from the ceiling.",audio20('{{assets/reply5.mp3}}'),'000001998999972479999998642000000002999963320799998343467764699678999976531000001389854893334665556532100000000'],
 ["VEX|Orra, your hands.",audio20('{{assets/reply6.mp3}}'),'000499999984100002898799997564542000000'],
 ["ORRA|Good. You remember how.",audio20('{{assets/reply7.mp3}}'),'000000999984110000000002799898999857986999764210000000'],
 ["SENNA|Will I still know which ones were mine?",audio20('{{assets/reply8.mp3}}'),'0010089999998829999999999974111111111128969518999999777999999999875411111111'],
 ["SENNA|You remembered.",audio20('{{assets/reply9.mp3}}'),'01112369999989999999966532221111110'],
 ["KESH|You speak the language of my hive.",audio20('{{assets/reply10.mp3}}'),'000000289999996774079999711457799977889987887699756547999976999999997669999998777654445421000000'],
 ["KESH|My claws are yours.",audio20('{{assets/reply11.mp3}}'),'000026999751459999999979999987799998998754478841100000'],
 ["KESH|I am Kesh, keeper of the garden.",audio20('{{assets/reply12.mp3}}'),'000029999999999999444776654554444432100013999925899867987899999459994999987653665544433443111'],
 ["ATLAS|You put your rook in a taxi.",audio20('{{assets/reply13.mp3}}'),'00029999720679919971699999867995157443314979981109899619997877631000'],
 ["VEX|That’s your voice.",audio20('{{assets/reply14.mp3}}'),'011111699946499999648999975334333111111111'],
 ["ATLAS|I will stop it.",audio20('{{assets/reply15.mp3}}'),'000029999999877543378876547999919995357764105610000000']
]){
 repliesD.set(key,[a,0,levels.length/20])
 levels17.set(a,levels)
}
function cueD(key){
 return cueIndex18.get(key18(...key.split('|')))||repliesD.get(key)
}
let shotD=null
function introD(preview=false){
 mode='introD';keys={}
 if(!preview)mazeH.path=[]
 if(!reduce)beep(75+entryH*9,.38,32)
 takeD(0,preview)
}
function endD(fight){
 const preview=shotD.preview
 silence();shotD=null
 if(preview)return briefH(entryH)
 if(fight)return startH()
 mode='lairH';keys={};lairUI()
}
function takeD(index,preview){
 silence()
 const lines=duetsD[entryH],key=lines[index]
 if(!key)return endD(true)
 const [name,msg]=key.split('|'),cue=cueD(key)
 const s=shotD={index,preview,name,msg,beat:beat32(msg),cue,start:t,born:t,last:t,read:Math.max(2.4,msg.length/15+.8)}
 startLine23(s);s.entry.location=dossiers24[entryH][1]
 setStatus23(s,voices?'TEXT':'MUTED')
 if(voices&&cue)clip7(...cue)
 ui(name+'   /   '+(index+1)+' OF '+lines.length,msg,
 [index+1<lines.length?'Next':preview?'Done':'Fight',()=>takeD(index+1,preview)],
 ['Replay',()=>takeD(index,preview)],[preview?'Back':'Skip intro',()=>endD(true)],
 ...(preview?[]:[['Lair',()=>endD(false)]]))
 $('b').style.color=index?tones17[id17(name)]:dossiers24[entryH][4]
}
$('#voices').addEventListener('click',()=>{if(mode==='introD')takeD(shotD.index,shotD.preview)})
function panicD(x,v,u){
 for(let j=-1;j<=1;j+=2){
  let y=93+Math.sin(u*25)*v
  txt('!',x+77*j,y,23+v,gold)
  for(let k=0;k<3;k++)beam(x+j*74,107+k*5,x+j*(86+v),98+k*13,2,pink)
 }
}
// A different event in the space behind each silhouette.
function omenD(i,x,y,h,u,p){
 const tau=Math.PI*2
 c.save();c.translate(x,y)
 for(let j=0;j<16;j++){
  let a=j*tau/16+u*.45,b=(j*.617+u*.65)%1,v=Math.sin(a),w=Math.cos(a),z=h+'ac'
  switch(i){
   case 0:{
    const d=b*490-245
    if(j%4===0){beam(d-100,126,d+100,-126,6,'#a41137');beam(d-100,126,d+100,-126,1,'#ffebed')}
    break
   }
   case 1:{
    const q=44*Math.sin(j*7+u*2)
    beam(j*20-150,-140,j*20-150,q,2,h+'67')
    rect(j*20-154,q,8,17,h);rect(j*20-152,q+4,4,6,dark)
    break
   }
   case 2:{
    c.save();c.translate(142*w,83*v);c.rotate(a)
    rect(-10,-15,20,30,gold);rect(-8,-12,16,24,dark)
    for(let k=0;k<5;k++)rect(-6+k*3,3,1,7,gold)
    txt('07',0,0,9,gold);c.restore();break
   }
   case 3:
    if(!j){ring(0,-25,75,gold,24);ring(0,-25,93,h,3)}
    beam(0,0,(j-8)*40,136,2,z)
    rect((j-8)*39*b,131*b,4+11*b,3,gold);break
   case 4:
    ring(w*91,v*91,17,z,2)
    beam(58*w,58*v,145*w,145*v,2,gold+'82')
    if(!j)ring(0,0,95,gold,3);break
   case 5:{
    let k=Math.floor(u*9)+j
    beam(0,0,84*w,84*v,4,z);beam(84*w,84*v,98*w+Math.sin(k)*16,96*v,2,h)
    beam(98*w+Math.sin(k)*16,96*v,145*w,145*v,1,'white');break
   }
   case 6:
    ring(123*Math.sin(j*4+u),124-b*260,3+12*b,z,1)
    ring(0,120-b*245,155,h+'51',1,.09);break
   case 7:
    if(j%3===0){ring(0,0,174-j*4,z,2,.16+p*.37);ring(139*w,93*v,9,z,2,.47);rect(139*w-1,93*v-5,3,10,gold)}
    break
   case 8:{
    let r=120+14*Math.sin(j+u*3)
    for(let k=0;k<6;k++)beam(r*w+21*Math.cos(k*tau/6),r*v+21*Math.sin(k*tau/6),r*w+21*Math.cos((k+1)*tau/6),r*v+21*Math.sin((k+1)*tau/6),2,z)
    break
   }
   case 9:{
    let l=(j-8)*17,r=l+Math.sin(j+u)*17,q=145-220*p*(.6+j%4/7)
    beam(l,150,r,q,6,'#821d54');beam(r,q,r+14,q-32,2,h);beam(r,q,r-21,q-16,2,z)
    ring(r+14,q-33,4,gold,2);break
   }
   case 10:
    piece22(j<8?-121:121,((j%8)*32+u*23)%256-128,j%5,j>=8)
    if(j===0){c.save();c.translate(135-270*((u*.32)%1),79);c.scale(.66,.66);cab21(0,0,1,gold,false);piece22(0,-22,1,true);c.restore()}
    break
   case 11:
    c.save();c.rotate(a);rect(106,0,12,3,h)
    if(j%4===0){beam(70,0,201,0,1,h);ring(0,0,106,z,1);ring(0,0,132,z,1,.36)}
    c.restore()
  }
 }
 c.restore()
}
function drawIntroD(){
 const s=shotD,i=entryH,[name,place,power,,h]=dossiers24[i],age=t-s.start
 const crew=s.index>0,u=reduce?0:t,p=reduce?1:Math.min(1,age/.78),q=(1-p)**3
 const level=signal17(s),v=reduce?0:level,x=crew?128-margin16*.52:240,y=123
 skyH(i);rect(-margin16,0,cv.width,270,'#05062278')
 let halo=c.createRadialGradient(x,y,12,x,y,167)
 halo.addColorStop(0,h+'bc');halo.addColorStop(1,h+'00')
 rect(-margin16,0,cv.width,270,halo)
 omenD(i,x,y,h,u,p)
 c.save()
 if(!crew){
  c.translate(x,y)
  c.rotate(q*[.24,0,-.65,.2,0,-.3,0,0,1,0,0,-.45,.25,-.16][i])
  c.translate(-x,-y)
  c.beginPath();c.rect(x-160*p,y-146*(i===7?p:1),320*p,292*(i===7?p:1));c.clip()
  if(i===1&&p<.84)c.translate(14*Math.sin(72*u),0)
 }
 const w=crew?186:211+Math.sin(u*2)*3+v*.74
 titanH(i,x+(crew?0:q*[130,0,-100,-210,0,0,0,0,0,0,0,105,90,-110][i]),y+w/2+(crew?0:q*[0,0,0,0,-180,-200,170,0,0,145,-180,0,-60,-30][i]),w)
 c.restore()
 if(crew){
  rect(240,0,240+margin16,270,'#060b20bd');beam(240,0,240,270,2,h)
  let z=360+margin16*.52+q*115
  c.save();c.translate(z-240*.84,19);c.scale(.84,.84)
  face17(s.name,1,true,s,v)
  c.restore()
  if(!reduce&&i===10&&s.name==='BIT')panicD(z,v,u)
 }
 rect(-margin16,0,cv.width,23,dark);rect(-margin16,22,cv.width,1,h)
 txt('HUNT  '+String(i+1).padStart(2,'0')+'   /   '+place.toUpperCase(),12,15,11,h,'left')
 txt(s.status,468,15,10,aqua,'right')
 rect(-margin16,222,cv.width,48,dark);rect(-margin16,222,cv.width,2,h)
 txt(name.toUpperCase(),crew?120-margin16*.52:240,244,crew?15:19,h)
 txt(power.toUpperCase(),crew?120-margin16*.52:240,260,10,gold)
 if(crew)txt(s.name,360+margin16*.52,248,17,aqua)
 for(let j=-8;j<=8;j++){
  let d=1+v*Math.abs(Math.cos(u*12+j*2))
  rect((crew?360+margin16*.52:94)+j*4,258-d/2,2,d,h)
 }
 if(!document.hidden&&!playing&&age>s.read*opts23.pace&&t-s.last>.38)takeD(s.index+1,s.preview)
}
