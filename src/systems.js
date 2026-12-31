const sen14=audio20('data:audio/mpeg;base64,{{assets/41-media.mp3}}')
const speech14=[[0.4,1.9,"Let me carry the noise."],[2.9,5.7,"He can hear us. Let him speak first."],[6.8,10.8,"For the first time, they’re dreaming different dreams."],[12,16.4,"Give the voices a sound they’ve never heard. See which one notices."],[17.6,21.4,"I hear a garden growing inside the hull. Two voices are keeping it alive."],[22.6,25.6,"Those bells are still ringing, even here."],[26.8,28,"Behind me!"],[29.2,30.4,"Mind spike!"],[31.6,33,"Veil is up."],[34.2,35.9,"I saw that coming."],[37,40,"Three moves ahead, Bit. Try to keep up."]]

function speak14(j){let [s,e]=speech14[j];clip7(sen14,s-.14,e+.18)}
function reel14(j=10){
 gallery=3;mode='gallery';speak14(j)
 ui('SENNA  /  PSIONIC    ◆    '+(j+1)+' OF 11','“'+speech14[j][2]+'”',['◀',()=>reel14((j+10)%11)],['Replay',()=>reel14(j)],['▶',()=>reel14((j+1)%11)],['Crew',()=>selectHero(3)],['Title',title])
}
const mod14=i=>flags['mod14'+i]||0
const speed14=i=>[38,35,31,34,40,26,29,33][i]+[0,6,-3,0][mod14(i)]
const mods14=['Standard','Reflex','Bulwark','Grounded']
function tune14(){
 let i=members()[sel].i;mode='module'
 ui(party[i].n+'   /   '+mods14[mod14(i)].toUpperCase(),'Reflex +6 speed, −16 HP. Bulwark +24 HP, −3 speed. Grounded resists poison and drain, −4 attack. Swap freely.',
 ...mods14.map((name,j)=>[(j===mod14(i)?'◆ ':'')+name,()=>{flags['mod14'+i]=j;tune14()}]),['Back',()=>openMenu('Gear',sel)],['Done',walk])
}
const gain14=()=>Math.min(level()-1,10)+Math.floor(Math.max(0,level()-11)/3)
function balance14(){
 const ch=zone>=35?5:zone>=28?4:zone>=22?3:zone>=13?2:zone===12||flags.chapter2?1:0
 const ordinary=wild&&!mission&&!postal
 const lead=Math.max(0,gain14()-[2,4,6,9,12,14][ch])
 for(let f of foes){
 let hp=1
 if(ordinary){
 hp=[.94,1,1.02,1.04,1.06,1.05][ch]
 if(team.length===2)hp*=.88
 if(foes.length>1)f.s*=team.length===2?.92:1.12
 }else if(!wild&&f.i===3&&team.length===2)hp=.87
 else if(foes.length===3&&f===foes[1])hp=[1,1.04,1.06,1.08,1.1,1][ch]
 f.hp=f.max=Math.round(f.max*hp*(1+Math.min(.3,lead*.023)))
 f.force14=1+Math.min(.36,lead*.032)
 }
 tuneE(ch,ordinary)
}
function weather14(){if(pier15())return;
 if(reduce)return
 let k=zone>=28?4:zone>=22?3:zone>=13?2:zone>=8?1:0
 if(zone===6||zone===7||zone===11)return
 let color=['#96dfff66','#bfeeff66','#ff80ca66','#fee3a977','#ffd78388'][k]
 for(let j=0;j<(k===2?57:31);j++){
 let v=1+j%3,y=(j*91+1080-Y*4+t*[14,5,70,6,13][k]*v)%270
 let x=(j*127+1440-X*5+(k===2?-y*.24:Math.sin(j+t*.8)*v*5))%cv.width-margin16
 if(k===4||k===3)y=270-y
 if(k===2)beam(x,y,x-1,y+4,color,1)
 else if(k===4&&j%4===0){rect(x,y,1,6,color);rect(x-1,y+2,3,1,color)}
 else{rect(x,y,v===3?2:1,1,color);if(k===3&&v===3)ring(x,y,2+Math.sin(t+j),'#e3ffaa47',1)}
 }
}

