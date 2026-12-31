// The Light Tax. A district loses power unless the player isolates the ad grid.
const grid33=[[39,48,'Meter'],[13,18,'Aerial'],[57,28,'Marquee'],[12,38,'Drain']]
grid33.forEach(([x,y,n],i)=>{labels['fuse33'+i]=n;points[1].push([x,y,11,'fuse33'+i])})
const state33=()=>flags.grid33||0
const feeds33=['Aerial 13,18 • roof +72 m','Marquee 57,28 • canopy +14 m','Drain 12,38 • gutter −2 m']
function brief33(){
 const k=state33()
 return k===4?'The clinic owns its own power. +160 CR and two medkits.':!k?'Read the meter at 39,48 by the south gate.':'Route the rain from high to low. Keep the clinic live. '+(k-1)+'/3   •   '+feeds33.join('   /   ')
}
function use33(i,scan=false){
 const k=state33()
 if(k===4){mode='choice';return ui('SABLE  /  GRID FREE','Crown has disconnected its ads. The clinic is still lit.',['Return',walk])}
 if(!k&&i===0){
  flags.grid33=1
  return talk(['VEX|Three breakers. One live cable. Someone left us a route.','VEX|Follow the rain. It hits the highest roof first.'],()=>use33(0))
 }
 mode='choice'
 if(!i||!k||i<k)return ui('THE LIGHT TAX   /   '+(i?feeds33[i-1]:'METER'),brief33(),['Return',walk])
 const leads=[[],['Blue','Amber'],['Blue','Amber'],['White','Amber']]
 const signal=['','Blue pulses at 72 per minute. Amber flashes every 15 seconds.','Blue flashes once per advert. Amber pulses at 72 per minute.','White pulses with the ward. Amber pulses with the sign.']
 const ad=['','Amber','Blue','Amber']
 ui('THE LIGHT TAX  /  '+feeds33[i-1],(scan?'BIT • '+signal[i]:'Clinic power follows a heartbeat. Cut the ad cable. Follow the rain downhill.')+'  '+(k-1)+'/3 offline.',
 ['Bit • Scan',()=>{beep(730,.12,460);use33(i,true)}],...leads[i].map(v=>['Cut '+v,()=>{
  if(k!==state33())return
  if(v!==ad[i])return talk(['VEX|That one feeds the clinic. Leave it alone.'],walk)
  if(k!==i){flags.grid33=1;return talk(['VEX|That feedback woke up the entire street. Let’s start again.'],walk)}
  flags.grid33=k+1;effect(3)
  if(k<3)return walk()
  credits+=160;kit+=2
  talk(['VEX|Listen. The city’s breathing again.','VEX|Crown sends you a bill for the light at the end of the tunnel.'],()=>{
   mode='choice';ui('THE LIGHT TAX   /   COMPLETE',brief33(),['Return',walk])
  })
 }]),['Leave',walk])
}
function street33(ox,oy){
 const power=state33()===4,sec=reduce?0:t
 for(let j=0;j<5;j++)for(let i=0;i<6;i++){
  const x=ox+(i*12+5)*24,y=oy+(j*10+6)*24
  if(x< -95-margin16||x>575+margin16||y< -45||y>420)continue
  const hue=power?'#62ffcd':['#ff69a7','#54dcff','#ffd269','#ae98ff'][(i+3*j)%4]
  // Clip each facade to actual wall tiles so doorways stay visible.
  for(let u=-2;u<=3;u++)for(let v=-4;v<=0;v++){
   const a=i*12+5+u,b=j*10+6+v
   if(tile(a,b)!==9)continue
   const l=x+24*u-12,h=y+24*v-12
   rect(l,h,24,24,v===-4?'#2d3658':u%2?'#171932':'#232647')
   rect(l,h,24,2,'#4b5470')
   if(v===-4){
    rect(l+3,h+5,17,14,'#101832')
    for(let m=0;m<4;m++)rect(l+5,h+7+m*3,12,1,'#414663')
   }else{
    for(let m=0;m<3;m++){
     rect(l+m*7+2,h+6,6,12,'#080d25')
     if(random(a*7+m,b)>.45||power)rect(l+m*7+3,h+7,4,8,m===1?hue+'aa':'#ffcf89b0')
    }
    rect(l,h+20,24,1,hue+'55')
   }
   if(!v){
    rect(l,h+21,24,3,hue)
    for(let m=0;m<6;m++)rect(l+Math.sin(m+sec*2)*3,h+26+m*4,20-m*3,2,hue+'30')
   }
  }
  if(tile(5+i*12,6+j*10)===9&&tile(6+i*12,6+j*10)===9){
   const sign=power?'FREE':['LUX','ION','¥24','VOLT','AIR','KAI'][i]
   rect(x-10,y-15,44,17,'#080e21');rect(x-10,y-15,44,1,hue)
   txt(sign,x+12,y-3,12,hue)
   if(!reduce)rect(x-9+(sec*19)%40,y-13,2,13,'#ffffff45')
  }
 }
 for(let i=0;i<4;i++){
  const [a,b,n]=grid33[i],x=ox+a*T,y=oy+b*T
  if(x< -55-margin16||x>535+margin16||y<0||y>335)continue
  const hue=state33()>i?aqua:gold
  ring(x,y+4,16+Math.sin(sec*3),hue,1)
  rect(x-25,y-54,50,14,dark);txt(n,x,y-44,10,hue)
 }
}
