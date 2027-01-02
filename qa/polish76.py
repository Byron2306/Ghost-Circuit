"""Check actual Senna cue sources, cut boundaries, recruitment and ultrawide Hangar 12."""
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--autoplay-policy=no-user-gesture-required'])
 p=b.new_page(viewport={'width':2560,'height':1080})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(os.getenv('GAME_URL','http://127.0.0.1:8765/'))
 p.wait_for_function("mode==='title'")
 p.keyboard.press('f')
 print(p.evaluate("""async()=>{
  const ok=(v,label)=>{if(!v)throw Error(label)}
  const ctx=new AudioContext()
  const data=await ctx.decodeAudioData(await (await fetch('assets/senna77.mp3')).arrayBuffer())
  const track=data.getChannelData(0)
  const peak=x=>x.reduce((v,s)=>Math.max(v,Math.abs(s)),0)
  let prev=0
  for(const [m,a,b] of takes76){
   const cue=cueIndex18.get(key18('SENNA',m))
   ok(cue[0]===senna76&&cue[1]===a&&cue[2]===b&&match32('SENNA',m)===cue,m)
   ok(a>=prev&&b<=data.duration,m)
   const y=track.subarray(Math.floor(a*data.sampleRate),Math.floor(b*data.sampleRate))
   ok(peak(y)>.04&&peak(y.slice(0,300))<.01&&peak(y.slice(-300))<.01,'cut '+m)
   prev=b
  }
  for(const [k,cue] of cueIndex18)if(k.startsWith('SENNA|'))ok(cue[0]===senna76,k)
  for(const k of repliesD.keys())if(k.startsWith('SENNA|'))ok(cueD(k)[0]===senna76,k)
  for(const k of relay39.keys())ok(!k.startsWith('SENNA|')||cueIndex18.has(k),k)
  for(const [m,row] of homeText69)if(row.name==='SENNA')ok(row.cue[0]===senna76,m)
  const mech=await ctx.decodeAudioData(await (await fetch('assets/atlas77.mp3')).arrayBuffer())
  const samples=mech.getChannelData(0)
  prev=0
  ok(atlasTakes77.length===61&&takes76.length===122,'cast counts')
  for(const [msg,a,b] of atlasTakes77){
   const cue=cueIndex18.get(key18('ATLAS',msg))
   ok(cue[0]===atlas77&&cue[1]===a&&cue[2]===b&&match32('ATLAS',msg)===cue,msg)
   ok(a>=prev&&b<=mech.duration,msg)
   const y=samples.subarray(Math.floor(a*mech.sampleRate),Math.floor(b*mech.sampleRate))
   ok(peak(y)>.04&&peak(y.slice(0,300))<.01&&peak(y.slice(-300))<.01,'cut '+msg)
   prev=b
  }
  for(const [k,cue] of cueIndex18)if(k.startsWith('ATLAS|'))ok(cue[0]===atlas77,k)
  for(const k of repliesD.keys())if(k.startsWith('ATLAS|'))ok(cueD(k)[0]===atlas77,k)
  for(const [m,row] of homeText69)if(row.name==='ATLAS')ok(row.cue[0]===atlas77,m)
  await ctx.close()
  music=fx=false;voices=true;start();walk();zone=1;X=35;Y=42;walk()
  await kiosks76.decode()
  ok(kiosks76.naturalWidth>0,'market')
  invite()
  let heard=0
  for(let i=0;i<9;i++){
   if(speaker==='SENNA'){
    for(let j=0;j<2;j++){
     if(j)$('nav').children[1].click()
     const [bank,a,b]=cueIndex18.get(key18(speaker,shot17.msg))
     for(let n=0;n<100&&(bank.paused||bank.currentTime<=a||bank.currentTime>=b);n++)await new Promise(r=>setTimeout(r,30))
     ok(playing===senna76&&!bank.paused&&bank.currentTime>a&&bank.currentTime<b&&bank.stopAt===b,shot17.msg)
    }
    heard++
   }
   if(i<8)shot17.advance()
  }
  ok(heard>=4,'recruitment')
  for(const [m,row] of Object.entries(lines291))if(row[2]==='S'){
   narrate291(m);ok(playing===senna76,m)
  }
  for(const [m,row] of Object.entries(lines291))if(row[2]==='A'){
   narrate291(m);ok(playing===atlas77,m)
  }
  silence();walk();zone=8;X=27;Y=39;walk();arkStory('atlas')
  ok(speaker==='ATLAS'&&shot17.partner==='BIT','Hangar 12')
  for(let i=0;i<2;i++){
   if(i)$('nav').children[1].click()
   const [bank,a,b]=cueIndex18.get(key18('ATLAS',shot17.msg))
   for(let n=0;n<100&&(bank.paused||bank.currentTime<=a||bank.currentTime>=b);n++)await new Promise(r=>setTimeout(r,30))
   ok(playing===atlas77&&!bank.paused&&bank.currentTime>a&&bank.currentTime<b&&bank.stopAt===b,shot17.msg)
  }
  return [takes76.length,heard,atlasTakes77.length]
 }"""))
 for i in range(5):
  p.wait_for_timeout(350)
  assert p.evaluate("""cv.width>700&&mode==='talk'&&[speaker,shot17.partner].includes('ATLAS')""")
  if i<4:p.evaluate('shot17.advance()')
 assert not errors,errors
 b.close()
