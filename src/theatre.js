const faces17=[]
const reels17={
 VEX:[audio20('{{assets/mix39vex17.mp3}}'),[[0.5,3.6,"That was me. I was waiting for the next one."],[4.8,7.6,"Bit, how long did you wait outside my house?"],[8.8,12.6,"Mum hid their minds in the recorder. Where are the bodies?"],[13.7,16.7,"We need the log in the east wing of Pier Nine."],[18,20.6,"Let’s check the yellow cab where we landed."],[21.8,28,"Pier Nine, this is the driver of Cab Seven. If you want to go home, press the call button."],[29.2,32.3,"Senna, open the link. Bit, open the doors."],[33.6,35,"Give us a minute."],[36.3,38.4,"The seats were here all along."],[39.6,42.9,"East side of the hangar. The lift jack. On it."],[44.1,46.3,"What if we can make them ring again?"],[47.5,49.6,"I never told anyone about that."],[50.8,53.9,"We could use someone who can carry a little weight."],[55,60,"I’m hearing my mother sing. I don’t know the words, but I know the tune."],[61.2,63.4,"I thought I brought you home from Pier Nine."],[64.6,66.7,"Still down there. Bit, turn us around."]]],
 BIT:[audio20('{{assets/bit17.mp3}}'),[[0.4,5.9,"I challenge the gentleman at the ticket window to a game of chess."],[7,8.9,"I have reconsidered."],[10,14.9,"Fare 0001. One little passenger. I kept the receipt."],[16,21.9,"I found my first receipt. No driver signature. Just a little yellow star."],[23,25.7,"My shift is still in progress."],[27,29.2,"One request received."],[30.4,31.2,"Two."],[32.5,33.3,"Oh."],[34.6,41.6,"Passenger number two has entered the vehicle. Would you like me to start a new shift?"],[43,49.5,"Two crew signatures. One is breathing. The other is complaining about his back."],[51,56.8,"I would like to withdraw my complaint about the length of my shift."],[58,63.4,"Would you like me to tell the people at Pier Nine their ride is here?"],[65,69.3,"All 6,204 passengers accounted for."],[70.5,77.3,"I have a small bookkeeping question. Who pays for thirty years of parking?"],[78.5,82.4,"I was never angry. Your fare was paid in advance."],[83.7,87.3,"My insurance only covers emotional damage."],[88.5,94,"Found a medkit! I checked the expiry date and chose optimism."],[95.3,102,"Congratulations! You are now a municipal toilet. All security exemptions apply."]]]
}
const faceNames17=['VEX','ORRA','SENNA','BIT','KESH','ATLAS','MOTHER','DISPATCH','MARA','IRA','SOL','COPY','MAKER','KEEPER','REGISTRAR','BRIGGS','NÝR']
const tones17=[pink,gold,'#e3a0ff',aqua,'#98f6ad','#ff906d',gold,pink,'#caa6ff','#ffc57a',aqua,'#91ceff',gold,aqua,pink,'#ffb254',aqua]
function id17(name){return faceNames17.indexOf(({'OTHER SENNA':'SENNA','ELEVEN':'SENNA','LEFT EAR':'SENNA','RIGHT EAR':'SENNA','RADIO':'DISPATCH','CUSTODIAN':'REGISTRAR'})[name]||name)}
let shot17=null,auto17=false
function perform17(){
 const s=shot17
 silence();s.live39=null;s.reader39=false;s.direction39=score39(s);s.start=t;s.last=t;s.beat=beat32(s.msg);s.hadAudio=false
 setStatus23(s,voices?'TEXT':'MUTED')
 if(!voices)return

 if(speaker==='SENNA'&&introVoice&&s.msg.startsWith('I’m Senna'))return intro()
 if(playRole18(speaker,s.msg))return
 if(speaker==='KIO'&&s.msg.startsWith('The spell shop'))return clip7(market7,9.38,11.82)
 let [reel,lines]=reels17[speaker]||[null,[]],row=lines.find(a=>a[2]===s.msg)

 if(row)clip7(reel,row[0]-.23,row[1]+.25)
 else {voiceLine(speaker,s.msg);if(!playing)read39(speaker,s.msg)}
}
function talk(lines,next,screen=false){
 let lines17=lines.map(l=>{let j=l.indexOf("|");return j<0?["TRANSMISSION",l]:[l.slice(0,j),l.slice(j+1)]}),idx=0,previous=null
 auto17=screen
 function advance(){
  silence()
  if(idx===lines17.length){shot17=null;auto17=false;next();return}
  mode='talk'
  let [n,msg]=lines17[idx++]
  speaker=n
  const known=x=>x!==n&&id17(x)>=0
  let partner=previous&&known(previous.name)?previous.name:[previous?.partner,...lines17.slice(idx).map(l=>l[0])].find(known)
  if(!partner&&id17(n)>0&&n!=='OTHER SENNA'&&!pier15()&&lines17.some(l=>l[0]==='VEX'))partner='VEX'
  let side=previous?.name===n?previous.side:previous?.partner===n?1-previous.side:previous?1-previous.side:0
  const s=shot17=previous={name:n,msg,side,partner,screen,reverse:previous?.partner===n&&previous.name===partner,cut:previous&&previous.name!==n&&previous.partner!==n,chess:lines===dispute32,index:idx,total:lines17.length,born:t,advance,read:Math.max(1.6,msg.length/16+.6)}
  document.body.style.setProperty("--actor",tones17[id17(n)]||aqua);startLine23(s);perform17()
  if(crossing56)s.entry.location=titles56[crossing56.n-1]
  ui(n,msg,['Continue ›',advance],['Replay',()=>{if(s===shot17){s.born=t;s.reverse=s.cut=false;perform17()}}],['Auto '+(auto17?'ON':'OFF'),()=>{
   auto17=!auto17;s.last=t;$('nav').children[2].textContent='3 Auto '+(auto17?'ON':'OFF')
  }],...(screen?[["Exit reel",exitReel32]]:crossing56&&(crossing56.n!==1||crossing56.replay||flags.cup56)?[["Skip crossing",finishCross56]]:[]))
  $('b').style.color=tones17[id17(n)]||aqua
 }
 advance()
}
function signal17(s){
 const age=t-s.start
 if(playing||document.hidden)s.last=t
 let data=levels17.get(playing)
 if(playing&&data)return +data[Math.floor(playing.currentTime*20)]||0
 if(!playing&&(age>s.read-.5||s.hadAudio))return 0
 return 4+Math.round(3*Math.sin(age*24)+1.3*Math.sin(age*13))
}
function face17(name,side,lead,s,level){
 const k=id17(name),col=tones17[k],time=reduce?0:t
 let blink=!reduce&&(time+k*.71+side*1.2)%(3.35+k*.08)<.135
 if(!reduce&&lead&&s.beat==='quiet'&&t-s.born>.36&&t-s.born<.74)blink=true
 let open=lead&&level>=(k===3?1:4)&&!reduce
 let pose=blink?2:open?1:0
 let entry=reduce?0:Math.pow(Math.max(0,1-(t-s.born)*4.7),3)
 let nod=!reduce&&!lead&&t-s.born<.68?Math.sin((t-s.born)*4.62)**2*4:0
 let d=side?1:-1
 let offset=s.partner?Math.min(200,cv.width*.248):0
 let x=Math.round(240+d*(offset+entry*11)),w=Math.round((lead?255:213)*(k===3?.86:1))
 let bob=reduce?0:Math.sin(time*2.5+k)*(k===3?4:1.45)
 let y=Math.round(252+bob+nod+(lead?entry*6:0))
 c.save();c.translate(x,y);focus38(s,lead,d);pose32(s,k,lead,d,level);blocking32(s,k,lead,d);act39(k,s,lead,d)
 if((k===0)!==!!side)c.scale(-1,1)
 if(!lead)c.globalAlpha=reduce?.72:.68+.19*Math.sin(Math.min(Math.PI,Math.max(0,t-s.born-.35)*3))
 // Atlas's cropped armour starts 17 source pixels inside the cell. Keep
 // that hard edge beyond the screen even during zoom, lean and reversal.
 if(k===5&&(mode==='talk'&&s===shot17||mode==='introD'||mode==='siege25')){
  const m=c.getTransform(),edge=-Math.floor(w/2)+w*18/276
  const outside=side?Math.min:Math.max
  const border=outside(m.e+m.a*edge,m.e+m.a*edge-m.c*w)
  const inset=mode==='siege25'?margin16:0
  const dx=(side?cv.width-inset+1:inset-1)-border
  m.e+=dx;c.setTransform(m);x+=dx
 }
 if(name==="NÝR"){bowlT(0,0,w,open?2:0);c.restore();return x}
 if(name==="BRIGGS"){bustC(6,0,-w,w,open?1+Math.floor(t*9)%2:0);act32(k,w,w,s,lead,level,blink);c.restore();return x}
 if(name==='OTHER SENNA'||name==='RIGHT EAR')c.filter='hue-rotate(104deg)'
 let sheet=faces17[k<3?0:k<6?1:2],row=k<6?k%3:Math.floor((k-6)/3),column=k<6?pose:(k-6)%3
 let top=[14,431,850,26,431,863][k]??row*418+2,bottom=[395,815,1232,384,801,1219][k]??row*418+418
 let h=Math.round(w*(bottom-top)/414)
 if(k===9||k===10){let cell=faces17[4].width/2;c.drawImage(faces17[4],open?cell:0,k===9?0:cell,cell,cell,-Math.floor(w/2),-w,w,w)}else c.drawImage(sheet,(column*418+2)*2/3,top*2/3,276,(bottom-top)*2/3,-Math.floor(w/2),-h,w,h)
 if(k>=6&&k!==9&&k!==10&&open){
  // Only change the lips or voice panel. Keep the rest of each relay frame still.
  let [cx,cy]=[[271,199],[272,222],[286,209],[292,171],[269,185],[306,181],[298,181],[272,184],[260,164]][k-6]
  let a=k===14?52:39,b=k===14?41:26
  c.drawImage(faces17[3],(column*418+cx-a)*2/3,(row*418+cy-b)*2/3,4*a/3,4*b/3,Math.round(-w/2+(cx-a-2)*w/414),Math.round(-h+(cy-b-2)*w/414),Math.ceil(2*a*w/414),Math.ceil(2*b*w/414))
 }
 act32(k,w,h,s,lead,level,blink)
 if(k>=6){
  // Relay traffic has a scan raster and animated carrier.
  let start=Math.round(-h+(time*50)%h)
  c.globalCompositeOperation='source-atop'
  for(let j=-h;j<0;j+=4)rect(-w/2,j,w,1,'#06133b32')
  rect(-w/2,start,w,2,'#a8ffff35')
 }
 c.restore()
 
 return x
}
// Blend the fixed-width card into its location art, without reading pixels
// back from the active canvas or stretching the central illustration.
function extendCard77(){
 const pan=pier15()?station15:cathedral()?rose13:orchard()?black12:metro()?cityBG:zone===12?choir10:inArk()?ark:bg
 const h=cv.width*9/16
 for(const right of [false,true]){
  c.save()
  c.beginPath();c.rect(right?480:-margin16,0,margin16,270);c.clip()
  c.drawImage(pan,-margin16,(270-h)/2,cv.width,h)
  rect(-margin16,0,cv.width,270,'#04071fc4')
  c.restore()
  const x=right?480:0,sign=right?1:-1
  const shade=c.createLinearGradient(x-sign*72,0,x+sign*margin16,0)
  shade.addColorStop(0,'#060a2000')
  shade.addColorStop(72/(72+margin16),'#060a20')
  shade.addColorStop(1,'#060a201c')
  rect(right?480-72:-margin16,0,72+margin16,270,shade)
 }
}
function scene(){
 const s=shot17
 if(!s)return
 const k=id17(speaker),col=tones17[k]||aqua,level=signal17(s),time=reduce?0:t
 if(k<0){
  c.save();c.translate(240,0);c.scale(cv.width/480,1);c.translate(-240,0)
  c.drawImage(bg,0,0,480,270);c.restore()
  rect(-margin16,0,cv.width,270,'#070d29bf')
  if(speaker==='INSPECTOR'&&aboard22){board22();rect(108,98,264,53,dark);txt('PARKING VIOLATION',240,119,17,pink);txt('B6   /   CAB 07   /   IMPOUNDED',240,139,11,gold)}
  else tableau17()
  if(margin16)extendCard77()
 }else{
  let pan=crossing56?lounge:pier15()?station15:cathedral()?rose13:orchard()?black12:metro()?cityBG:zone===12?choir10:inArk()?ark:bg
  let w=cv.width+18,h=Math.round(w*9/16)
  if(aboard22&&room22>=0)image22(room22,-margin16-9,Math.round((270-h)*.45),w,h);else c.drawImage(aboard22?lounge:pan,-margin16-9+Math.round(Math.sin(time*.32)*6),Math.round((270-h)*.45),w,h)
  rect(-margin16,0,cv.width,270,'#040721a6')
  let focus=240+(s.partner?(s.side?1:-1)*Math.min(200,cv.width*.248):0)
  let halo=c.createRadialGradient(focus,147,12,focus,147,181)
  halo.addColorStop(0,col+'83');halo.addColorStop(1,col+'00')
  rect(-margin16,0,cv.width,270,halo)
  for(let j=0;j<58;j++)rect((j*157+time*(3+j%8))%cv.width-margin16,270-(j*47+time*(7+j%11))%270,1+j%2,1,col+'93')
  if(k===2||k===1)for(let j=0;j<3;j++)ring(focus,144,82+((time*8+23*j)%69),col+'55',1)
  let otherX=s.partner?face17(s.partner,1-s.side,false,s,0):0
  let x=face17(speaker,s.side,true,s,level)
  token39(s)
  if(s.chess)meter32(s)
  rect(-margin16,240,cv.width,30,'#070b20')
  if(!reduce&&s.msg===partsD[12][0].slice(4))panicD(x,level,time)
  rect(-margin16,240,cv.width,1,'#394364')
  rect(x-58,239,116,2,col)
  txt(speaker,x,260,13,col)
  if(s.partner)txt(s.partner,otherX,259,11,'#a3aaca')
  let mx=s.partner?240:240+cv.width*.32
  for(let j=-8;j<=8;j++){
   let a=reduce?2:1+Math.round(level*Math.abs(Math.cos(time*13+j*4.3))*(1-Math.abs(j)/11))
   rect(mx+j*4,255-a,2,a*2,col)
  }
  if(!aboard22&&pier15()&&!reduce)rain15()
 }
 rect(-margin16,0,cv.width,16,'#070b20eb')
 txt((crossing56?roman56[crossing56.n-1]+' → '+roman56[crossing56.n]+'  /  '+titles56[crossing56.n-1]:aboard22?'PEREGRINE  /  '+(room22===-2?'STARBOARD LOUNGE':arcs22[room22][0]):names[zone]||'CAB SEVEN').toUpperCase(),10-margin16,11,9,'#bfcbea','left')
 txt((s.reader39&&s.status==='VOICE'?'SHIP READER':s.status||'TEXT')+'   '+(auto17?'AUTO   ':'')+String(s.index).padStart(2,'0')+' / '+String(s.total).padStart(2,'0'),470+margin16,11,9,col,'right')
 stage32(s,col)
 if(crossing56)paintCross56(s)
 if(auto17&&!document.hidden&&!playing&&t-s.start>s.read*opts23.pace&&t-s.last>(s.chess&&s.index===10?1.12:s.hadAudio?.34:.53)&&s.index<s.total)s.advance()
}

