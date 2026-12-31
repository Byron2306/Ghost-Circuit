import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ['CHROME'],args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--disable-accelerated-2d-canvas','--autoplay-policy=no-user-gesture-required'])
 p=b.new_page(viewport={'width':1024,'height':640})
 p.set_default_timeout(10000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(os.environ['GAME_URL'])
 p.wait_for_selector('nav button')
 E=p.evaluate
 print(E("""()=>{music=false;quietNight();voices=true;enter26()
 let gaps=[]
 for(const lines of [story26,warrant26,confession26,quarters26]){
  for(let i=0;i<lines.length;i++){
   scene26(lines,()=>{},i);draw26()
   if(!playing)gaps.push(lines[i][0])
  }
 }
 scene26(story26,()=>{},5);return [relay39.size,gaps]}"""))
 if os.getenv('SHOTS'):p.screenshot(path='/tmp/bay39.jpg')
 E("""()=>{silence();title();screen32(1,reels32.find(r=>r[0]==='A Cup for Nobody')[2]);auto17=false;shot17.live39=t-2;scene()}""")
 if os.getenv('SHOTS'):p.screenshot(path='/tmp/tea39.jpg')
 E("""()=>{silence();openMix23();document.querySelector('#sliders23 button').click();if(opts23.reader)throw Error('reader');document.querySelector('#sliders23 button').click();mix23.close()}""")
 print(E("""async()=>{let hits=0
 for(let [key,[bank,a,b]] of relay39){
   const [n,m]=key.split('|');talk([key],walk)
   const st=performance.now()
   while(playing===bank&&(bank.paused||bank.currentTime<a+.025)&&performance.now()-st<3500)await new Promise(r=>setTimeout(r,25))
   if(playing!==bank||bank.paused||bank.currentTime<a||bank.currentTime>b)throw Error(key+' '+shot17.status)
   hits++
 }
 return hits+' reader playback checks'}"""))
 print(E("""()=>{let checks=0;for(let [i,r] of jobs11.entries()){
 for(let [n,m] of [[r[1],r[4]],[r[0],'Find '+r[2]+' in '+wards[r[3]]+'. Open Jobs to travel there.'],[r[2],'Someone at '+wards[i]+' is looking for this. Ask the '+r[1]+'.'],[r[2],r[7]?'The way is clear. You retrieve the '+r[2]+'.':r[5]],[r[1],r[6]]]){
 if(!relay39.has(key18(n,m)))throw Error(m);checks++
 }}return checks}"""))
 assert not errors,errors
 b.close()
