let last=0
function frame(ms){gamepad21();humTick28(ms);if(forge24.open||tree24.open||mix23.open||notes21.open||ringE.open||screenD.open||log20.open||farePanel.open||sigPanel.open||sigLab.open){last=ms;requestAnimationFrame(frame);return}if(playing&&(playing.ended||playing.currentTime>=playing.stopAt))silence();let dt=Math.min(.05,(ms-last)/1000);last=ms;t+=dt;blendNight(dt);balance23(dt);display16();c.imageSmoothingEnabled=false
if(mode==="opening"){reel19();requestAnimationFrame(frame);return}
c.drawImage(bg,-Math.round(12),-14,536,302)
if(aboard291())move291(dt)
if(mode==='battle')tick(dt)
if(mode==='ark29'||mode==='call29')draw29();else if(mode==='battle'){show20();arena16();if(!wild&&enemy.i===3){rect(-margin16,0,cv.width,270,'#60073544');for(let i=0;i<5;i++)rect(-margin16,(t*65+i*54)%270,cv.width,1,'#ff469855')}else if(zone===3||zone===4)rect(-margin16,0,cv.width,270,'#30074859');if(anim?.castE||anim?.endE)drawE(anim);else if(anim?.sig)drawSigC(anim)
else{fight();impact16();effectsT(anim);if(anim?.specFX!=null)fx24(anim);glintB24(anim);if(pier15())battleHud15();hudE();if(hunt24)huntFX()}}
else if(mode==='crown27')draw27();else if(mode==='bay26')draw26();else if(mode==='med25')drawG25();else if(mode==='rite25')drawF25();else if(mode==='hive25')drawK25();else if(mode==='siege25')drawA25();else if(mode==='psy25')drawP25();else if(mode==='wire25')drawW25();else if(mode==='field25')drawField25();else if(mode==='introD')drawIntroD();else if(mode==='lairH')drawLairH();else if(['hunts','briefH','lostH','wonH'].includes(mode))paintBoardH();else if(mode==='deck22')drawDeck22();else if(mode==='chess22')board22();else if(mode==='bossResult'){arena16();summaryE()}
else if(mode==='dead'&&demoD>=0){arena16();bannerD(linksD[demoD],.17);txt('TEAMWORK   /   '+(demoD+1)+' OF 15',240,24,12,aqua)}
else if(mode==='dead'&&demoC>=0){arena16();bannerC({p:team[0]},.18);txt('SIGNATURE   /   0'+(demoC+1)+'   OF   08',240,25,12,swatches[demoC]);txt('DAMAGE   '+foes.reduce((n,f)=>n+f.max-f.hp,0)+'     /     '+team[0].n,240,257,12,'#ffffff')}
else if(mode==='dead'){arena16();drawE({loss:true,time:t-1,len:1});if(coreE)txt(briefE?'Try a different formation.':finaleE[indexE][4],240,211,11,gold)}
else if(mode==='memory')opening15();else if(mode==='cathedral')naveArt13();else if(mode==='orch')vista12();else if(mode==='transit')grid11();else if(mode==='glass')c.drawImage(cityBG,0,0,480,270);else if(mode==='choir'||mode==='preview')art10();else if(mode==='approach')c.drawImage(ark,0,0,480,270);else if(mode==='title')titleArt();else if(mode==='gallery')galleryArt();else if(mode==='end'){rect(0,0,480,270,'#06062444');psi(3,128,239,121);sprite(2,350,243,134);sprite(1,203,230,88);sprite(0,262,257,143);txt('GHOST CIRCUIT',240,76,50,pink);txt('GHOST CIRCUIT',238,73,50,'#ecffff');rect(137,84,206,18,dark);txt('T H E   L A S T   F A R E',240,97,11,aqua)}
else if(mode==='vault')archiveArt14();else if(mode==='formation')roster9();else if(mode==='crew'||mode==='module')menuDraw();else if(mode==='talk')scene();else field(dt)
dust(dt);rail29();if(mode!=='title')score();if(mode==='walk'&&flags.senn&&!flags.ledger&&zone===5){rect(104,250,275,19,dark);txt('MEMORY  /  East terminal  •  52, 35',241,263,10,gold)}
if(mode==='walk'){weather14();postcard21();shiftHud21();if(t<until14){rect(144,4,168,15,dark);txt(toast14,228,15,10,aqua)}if(metro()){let n=names[zone],col=hues[district()];rect(316+margin16,4,159,17,dark);txt(n+' '+(safe11(district())?'◆':'!'),396+margin16,16,11,col)}rect(4-margin16,4,119,16,dark);txt(credits+' CR  LV '+level()+(ward>0?'  MIST':''),10-margin16,16,10,gold,'left')}
if(!reduce&&(['title','end'].includes(mode)||mode==='battle'&&zone===5))for(let j=0;j<115;j++){let y=(j*73+t*(136+j%5*32))%272;rect((j*119-y/6+cv.width)%cv.width-margin16,y,1,5,'#bcecff55')}
requestAnimationFrame(frame)}
bg.src='data:image/png;base64,{{assets/42-media.webp}}';atlas.pending16='data:image/png;base64,{{assets/43-media.webp}}'

async function init16(){
 // Let the parser and initial media requests settle before decoding the atlases.
 await new Promise(done=>setTimeout(done,350))
 // Read each atlas only once. Drop its unkeyed source as soon as the battle or field texture is ready.
 function release(im){URL.revokeObjectURL(im.src);im.removeAttribute('src')}
 // Keyed sprite textures are generated once, then decoded by the browser as needed.
 function texture(url){
  const im=new Image()
  sheets.push(new Promise((resolve,reject)=>{im.onload=resolve;im.onerror=reject}))
  im.src=url
  return im
 }
 const sheets=[]
 iceW25=texture('{{assets/tex291-0.webp}}')
 faces17[0]=texture('{{assets/tex291-1.webp}}')
 faces17[1]=texture('{{assets/tex291-2.webp}}')
 faces17[2]=texture('{{assets/tex291-3.webp}}')
 faces17[3]=texture('{{assets/tex291-4.webp}}')
 faces17[4]=texture('{{assets/tex291-5.webp}}')
 art15=texture('{{assets/tex291-6.webp}}')
 icons13=texture('{{assets/tex291-7.webp}}')
 gods13=texture('{{assets/tex291-8.webp}}')
 trees12=texture('{{assets/tex291-9.webp}}')
 maw12=texture('{{assets/tex291-10.webp}}')
 skyline=texture('{{assets/tex291-11.webp}}')
 swarm=texture('{{assets/tex291-12.webp}}')
 art6=texture('{{assets/tex291-13.webp}}')
 recruits=texture('{{assets/tex291-14.webp}}')
 psiSheet=texture('{{assets/tex291-15.webp}}')
 poses=texture('{{assets/tex291-16.webp}}')
 monsters=texture('{{assets/tex291-17.webp}}')
 atlas3=texture('{{assets/tex291-18.webp}}')
 land=texture('{{assets/tex291-19.webp}}')
 person=texture('{{assets/tex291-20.webp}}')
 await Promise.all(sheets)
 const queue=[
 [peopleSheet22,slice22],
 [atlas,(src=atlas)=>{for(let i=0;i<6;i++){let s=document.createElement('canvas');s.width=s.height=512;let g=s.getContext('2d',{willReadFrequently:true});g.drawImage(src,-512*(i%3),i<3?0:-512);let im=g.getImageData(0,0,512,512),d=im.data;for(let j=0;j<d.length;j+=4){let m=Math.max(d[j],d[j+2]);if(d[j+1]>m+42)d[j+3]=0;else d[j+1]=Math.min(d[j+1],m+10)}g.putImageData(im,0,0);S.push(s)}}],
 ]
 for(let [i,[im,prepare]] of queue.entries()){
 const source29=im.pending16
 if(location.protocol==='file:'&&!source29.startsWith('blob:')){
  im.src=source29; await im.decode();prepare();release(im)
 }else{
  const response=await fetch(source29)
  const bitmap=await createImageBitmap(await response.blob())
  try{prepare(bitmap)}finally{bitmap.close();URL.revokeObjectURL(source29)}
 }
 $('b').textContent='GHOST CIRCUIT   /   SPRITES   '+(i+1)+' OF '+queue.length
 await new Promise(done=>setTimeout(done,8))
 }
 // Decode other chapter backdrops on demand. Only these are drawn during initialisation.
 await Promise.all([cover,bg].map(im=>im.decode()))
 await Promise.all([metal26,titans24,tilesC24].map(im=>im.complete?Promise.resolve():new Promise((ok,fail)=>{im.onload=ok;im.onerror=fail})))
 await preload291();title();requestAnimationFrame(frame)
}
init16().catch(e=>{console.error(e);$('b').textContent='ASSET LOAD FAILED';$('p').textContent='Close other game tabs and reload the complete offline file.'})
