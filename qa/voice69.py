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
 print(E("""async()=>{
  const ok=(x,label)=>{if(!x)throw Error(label)}
  const wait=async fn=>{for(let i=0;i<140;i++){if(fn())return;await new Promise(r=>setTimeout(r,50))}throw Error('playback '+$('b').textContent+' '+playing?.currentTime)}
  const tap=s=>{const b=[...$('nav').children].find(b=>b.textContent.endsWith(s));ok(b&&!b.disabled,s);b.click()}
  const sound=async (n,line)=>{
   const [bank,a,b]=cue69(n,line).cue
   await wait(()=>playing===bank&&!bank.paused&&bank.currentTime>=a&&bank.currentTime<b&&bank.stopAt===b)
   ok(bank.volume>0&&bank.volume<=1,'gain')
  }
  const bytes=await (await fetch('assets/home69.mp3')).arrayBuffer()
  const ctx=new AudioContext()
  const data=await ctx.decodeAudioData(bytes)
  const x=data.getChannelData(0)
  let last=0
  for(let [n,m,a,b] of homeLines69){
   ok(a>=last&&b<=data.duration&&(n==='ATLAS'?cue69(n,m).cue[0]===atlas77:n==='SENNA'?cue69(n,m).cue[0]===senna76:cue69(n,m).cue[1]===a),m)
   const segment=x.subarray(Math.floor(a*data.sampleRate),Math.floor(b*data.sampleRate))
   const mx=q=>q.reduce((v,s)=>Math.max(v,Math.abs(s)),0)
   ok(mx(segment)>.04&&mx(segment.subarray(0,300))<.01&&mx(segment.slice(-300))<.01,'bounds '+m)
   last=b
  }
  await ctx.close()
  reset();party=makeParty14();music=fx=false;voices=opts23.reader=true
  Object.assign(flags,{chapter2:true,senn:true,nyr:true,home29:1,arc22_3:3,arc22_7:3,kept22_3:0,kept22_7:0})
  station68(true);tap('Take the fare');tap('Alone')
  tap('Next ›');await sound('VEX',$('p').textContent)
  tap('Next ›');await sound('MOTHER',$('p').textContent)
  tap('Replay');await sound('MOTHER',$('p').textContent)
  tap('Skip to turn');await sound('MOTHER',$('p').textContent)
  tap('Take the long way');await sound('VEX',$('p').textContent)
  await wait(()=>!playing)
  voices=false;tap('Replay');ok(!playing,'mute')
  voices=true;opts23.reader=false;tap('Next ›');ok(!playing,'reader mute')
  opts23.reader=true;tap('Replay');await sound('D',$('p').textContent)
  tap('Next ›');await sound('MOTHER',$('p').textContent)
  tap('Next ›');await sound('D',$('p').textContent);tap('Roll credits');tap('Cab Seven');ok(!playing,'stop')
  for(let k of order22)for(let line of pair22[k][2]){
   const [n,m]=line.split('|');ok(cueIndex18.has(key18(n,m))||match32(n,m)||repliesD.has(line),line)
  }
  for(let msg of aftermath67.flat())ok(cue69('D',msg),msg)
  for(let l of bonds68.filter(Boolean))ok(cue69('D',l),l)
  for(let cup56 of [1,2])for(let home29 of [1,2]){
   Object.assign(flags,{cup56,home29})
   for(let [,n,l] of coda56())ok(cue69(n,l)||cueIndex18.has(key18(n,l)),l)
  }
  mode='walk';open22();pairMenu22(14);tap('Watch')
  for(const line of pair22[14][2]){
   const [n,m]=line.split('|')
   await sound(n,m);ok(shot17.hadAudio&&levels17.has(playing),m);shot17.advance()
  }
  silence()
  return [homeLines69.length,data.duration,'coda, stops, Nyr and Senna, voice/reader mute, seek, replay OK']
 }"""))
 assert not errors,errors
 b.close()
