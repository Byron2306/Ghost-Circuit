import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-accelerated-2d-canvas','--js-flags=--max-old-space-size=280','--disable-gpu','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
 p=b.new_page(viewport={'width':720,'height':480})
 errors=[]
 p.on('pageerror',lambda e:(errors.append(str(e)),print(e.stack)))
 url=os.getenv('GAME_URL')
 if not url:url='http://127.0.0.1:8765/'
 p.goto(url,wait_until='domcontentloaded')
 p.wait_for_selector('nav button',timeout=30000)
 E=p.evaluate
 # Real local audio assets, including all legacy loops. No intercepted requests.
 print(E("""async()=>{
  const ok=(v,msg)=>{if(!v)throw Error(msg)}
  const wait=async (fn,msg)=>{for(let i=0;i<250;i++){if(fn())return;await new Promise(r=>setTimeout(r,40))}throw Error(msg)}
  const tap=s=>[...$('nav').children].find(b=>b.textContent.endsWith(s)).click()
  reset();party=makeParty14();music=fx=false;voices=true
  Object.assign(flags,{chapter2:true,senn:true,nyr:true,home29:1,dawn48:1})
  for(const i of [0,1,2]){
   flags.arc22_3=i?3:0;flags.kept22_3=i===2?1:0
   ride68(3)
   for(let k=0;k<4;k++)tap('Next ›')
   const line=rides68[3][i], [bank,start,end]=cue69('SENNA',line).cue
   ok($('p').textContent===line&&!$('b').textContent.includes('TEXT'),line)
   const active=()=>playing===bank&&!bank.paused&&bank.currentTime>start&&bank.currentTime<end
   await wait(active,line);tap('Replay');await wait(active,'Replay '+line)
  }
  voices=false;silence();quietNight();stopScore70()
  for(const song of [...songs,...hums28,theme19]){
   song.volume=0;await song.play()
   await wait(()=>song.currentTime>0&&song.duration>1,'media clock')
   song.pause();song.currentTime=0
  }
  stop68(3,false,true);music=true;score()
  await wait(()=>current===reprise68&&songs[current].volume>.1,'title reprise')
  for(let i=0;i<3;i++){
   last68(3,false,true,i);ok(pick28(0)===meter71,'ending '+i)
  }
  const song=songs[meter71]
  await wait(()=>current===meter71&&song.volume>.2&&!tail70,'fade')
  const x=song.currentTime
  credits68(0);tap('Next ›');tap('Back')
  await wait(()=>song.currentTime>x+.2,'continuous credits')
  ok(current===meter71&&songs.filter(s=>!s.paused).length===1,'solo')
  await wait(()=>song.currentTime>1.2,'first phrase')
  $('#music').click()
  const pos=song.currentTime
  ok(song.paused,'pause during credits')
  $('#music').click()
  ok(song.currentTime>=pos-.1,'lost position on unmute')
  await wait(()=>song.currentTime>pos+.1&&!song.paused,'resume')
  song.currentTime=song.duration-.3
  await wait(()=>song.ended,'final silence')
  $('#music').click();$('#music').click()
  await new Promise(r=>setTimeout(r,250))
  ok(song.paused,'restarted finished performance')
  tap('Replay score')
  await wait(()=>!song.paused&&song.currentTime>0,'audible replay')
  ok(song.currentTime<.5,'replay')
  $('#music').click();ok(song.paused,'mute')
  return [songs.length,hums28.length,'prologue, Senna x3, endings x3, credits, replay, mute OK']
 }"""))
 assert not errors,errors
 b.close()
