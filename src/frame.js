let last=0
function frame(ms){if(document.hidden){last=ms;requestAnimationFrame(frame);return}auto30(ms);gamepad21();humTick28(ms);if(bridge31.open||forge24.open||tree24.open||mix23.open||notes21.open||ringE.open||screenD.open||log20.open||farePanel.open||sigPanel.open||sigLab.open){balance23(clamp((ms-last)/1000,0,.05));last=ms;requestAnimationFrame(frame);return}if(playing&&(playing.ended||!playing.paused&&playing.currentTime>=playing.stopAt))silence();let dt=clamp((ms-last)/1000,0,.05);last=ms;t+=dt;blendNight(dt);balance23(dt);display16();c.imageSmoothingEnabled=false
if(mode==="opening"){reel19();requestAnimationFrame(frame);return}
if(aboard291())move291(dt)
if(mode==='battle')tick(dt)
const framed=margin16>0&&framed78()
if(framed){wings78();c.save();c.beginPath();c.rect(0,0,480,270);c.clip()}
if(mode!=='title')c.drawImage(bg,-Math.round(12),-14,536,302)
if(mode==='ark29'||mode==='call29')draw29();else if(mode==='battle'){show20();arena16();if(!wild&&enemy.i===3){rect(-margin16,0,cv.width,270,'#60073544');for(let i=0;i<5;i++)rect(-margin16,(t*65+i*54)%270,cv.width,1,'#ff469855')}else if(zone===3||zone===4)rect(-margin16,0,cv.width,270,'#30074859');if(anim?.castE||anim?.endE)drawE(anim);else if(anim?.sig){drawSigC(anim);crescendo62(anim)}
else{fight();impact16();effectsT(anim);if(anim?.specFX!=null)fx24(anim);glintB24(anim);if(pier15())battleHud15();hudE();if(hunt24)huntFX()}}
else if(mode==='crown27')draw27();else if(mode==='bay26')draw26();else if(mode==='med25')drawG25();else if(mode==='rite25')drawF25();else if(mode==='hive25')drawK25();else if(mode==='siege25')drawA25();else if(mode==='psy25')drawP25();else if(mode==='wire25')drawW25();else if(mode==='field25')drawField25();else if(mode==='introD')drawIntroD();else if(mode==='lairH')drawLairH();else if(['hunts','briefH','lostH','wonH'].includes(mode))paintBoardH();else if(mode==='deck22')drawDeck22();else if(mode==='chess22')board22();else if(mode==='bossResult'){arena16();summaryE()}
else if(mode==='dead'&&demoD>=0){arena16();bannerD(linksD[demoD],.17);txt('TEAMWORK   /   '+(demoD+1)+' OF 15',240,24,12,aqua)}
else if(mode==='dead'&&demoC>=0){arena16();bannerC({p:team[0]},.18);txt('SIGNATURE   /   0'+(demoC+1)+'   OF   08',240,25,12,swatches[demoC]);txt('DAMAGE   '+foes.reduce((n,f)=>n+f.max-f.hp,0)+'     /     '+team[0].n,240,257,12,'#ffffff')}
else if(mode==='dead'){arena16();drawE({loss:true,time:t-1,len:1});if(coreE)txt(briefE?'Try a different formation.':finaleE[indexE][4],240,211,11,gold)}
else if(mode==='memory')opening15();else if(mode==='cathedral')naveArt13();else if(mode==='orch')vista12();else if(mode==='transit')grid11();else if(mode==='glass')c.drawImage(cityBG,0,0,480,270);else if(mode==='choir'||mode==='preview')art10();else if(mode==='approach')c.drawImage(ark,0,0,480,270);else if(mode==='title')titleArt();else if(mode==='gallery')galleryArt();else if(mode==='end'){rect(0,0,480,270,'#06062444');psi(3,128,239,121);sprite(2,350,243,134);sprite(1,203,230,88);sprite(0,262,257,143);txt('GHOST CIRCUIT',240,76,50,pink);txt('GHOST CIRCUIT',238,73,50,'#ecffff');rect(137,84,206,18,dark);txt('T H E   L A S T   F A R E',240,97,11,aqua)}
else if(mode==='echo47')draw47();else if(mode==='vespers46')draw46();else if(mode==='burrow45')draw45();else if(mode==='civic44')draw44();else if(mode==='coach43')coachArt43();else if(mode==='archive43')archiveArt43();else if(mode==='vista33')vista33();else if(mode==='vault')archiveArt14();else if(mode==='formation')roster9();else if(mode==='crew'||mode==='module')menuDraw();else if(mode==='talk')scene();else field(dt)
dust(dt);rail29();if(mode!=='title')score();if(mode==='walk'&&flags.senn&&!flags.ledger&&zone===5){rect(104,250,275,19,dark);txt('MEMORY  /  East terminal  •  52, 35',241,263,10,gold)}
if(aboard291()&&t<until14){rect(130,24,220,16,dark);txt(toast14,240,35,10,aqua)}
if(mode==='walk'){weather14();postcard21();shiftHud21();if(t<until14){rect(144,4,168,15,dark);txt(toast14,228,15,10,aqua)}if(metro()){let n=names[zone],col=hues[district()];rect(316+margin16,4,159,17,dark);txt(n+' '+(safe11(district())||liberated44(district())?'◆':'!'),396+margin16,16,11,col)}rect(4-margin16,4,119,16,dark);txt(credits+' CR  LV '+level()+(ward>0?'  MIST':''),10-margin16,16,10,gold,'left')}
if(!reduce&&(['title','end'].includes(mode)||mode==='battle'&&zone===5))for(let j=0;j<115;j++){let y=(j*73+t*(136+j%5*32))%272;rect((j*119-y/6+cv.width)%cv.width-margin16,y,1,5,'#bcecff55')}
field64()
if(mode==='battle'&&first64()&&t<until14&&toast14?.startsWith('◆ ')){
 rect(132,225,216,18,dark);txt(toast14,240,238,12,gold)
}
if(framed)c.restore()
splice61()
requestAnimationFrame(frame)}
stage30(bg,'data:image/png;base64,{{assets/42-media.webp}}')

async function init16(){
 const texture=url=>stage30(new Image(),url)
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
 group30=texture('{{assets/group30-0.webp}}')
 street30=texture('{{assets/group30-1.webp}}')
 const total=sheets30.length
 let done=0
 const status=$('section b'),message=$('section p')
 async function batch(queue){
  const failed=[]
  async function worker(){
   while(queue.length){
    const job=queue.shift()
    try{await load74(job)}
    catch{
     await new Promise(resolve=>setTimeout(resolve,500))
     try{await load74(job)}catch{failed.push(job);continue}
    }
    if(job.im===cover)c.drawImage(cover,0,0,480,270)
    status.textContent='LINKING  /  '+Math.floor(++done*100/total)+'%'
   }
  }
  await Promise.all([worker(),worker()])
  return failed
 }
 // No concurrent workers survive into a retry. Keep successful images.
 const first=sheets30.findIndex(job=>job.im===cover)
 sheets30.unshift(...sheets30.splice(first,1))
 let pending=sheets30
 for(;;){
  pending=await batch(pending)
  if(!pending.length)break
  status.textContent='SIGNAL LOST'
  message.textContent='Some artwork could not load. Check your connection or offline files.'
  const retry=document.createElement('button')
  retry.textContent='Retry missing artwork'
  $('nav').replaceChildren(retry)
  await new Promise(resolve=>retry.onclick=resolve)
  retry.remove();message.textContent='';status.textContent='RECONNECTING…'
 }
 // A successful load can still reject decode under memory pressure.
 // Leave decoding to the first draw in that case.
 await Promise.allSettled([cover,bg].map(im=>im.decode()))
 title();requestAnimationFrame(frame)
}
cv.addEventListener('contextrestored',()=>{layout16=true;pan16=null})
init16().catch(e=>{console.error(e);$('section b').textContent='STARTUP INTERRUPTED';$('section p').textContent='Reload to reconnect.'})
