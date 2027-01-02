import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':840,'height':480})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(os.getenv('GAME_URL','http://127.0.0.1:8765/'))
 E=p.evaluate
 p.wait_for_selector('nav button',timeout=75000)
 for width,height in [(1440,720),(390,844)]:
  p.set_viewport_size({'width':width,'height':height})
  print(width,E("""()=>{
   function check(ok,label){if(!ok)throw Error(label)}
   music=fx=voices=reduce=false
   start();for(let j=0;j<40&&mode==='talk';j++)shot17.advance()
   dock(1,36,48);display16();field(0);conflict('',[2,4,7]);display16()
   check(cut61?.to==='battle','entry')
   arena16();fight();cut61.at=t-.22;splice61()
   let main=c,buf=document.createElement('canvas'),cells=0,pairs=0
   buf.width=buf.height=144
   try{
    c=buf.getContext('2d',{willReadFrequently:true})
    for(let img of poses61){
     for(let y=0;y<img.height;y+=144)for(let x=0;x<img.width;x+=144){
      c.clearRect(0,0,144,144)
      c.drawImage(img,x,y,144,144,0,0,144,144)
      let a=c.getImageData(0,0,144,144).data,n=0,b=0
      for(let i=3;i<a.length;i+=4)if(a[i]>128){n++;b=Math.floor(i/576)}
      check(n>500&&n<19500&&b>=139,'crop '+cells+' '+n+' '+b)
      cells++
     }
    }
    check(cells===200,'cell count '+cells)
    function pair(f){
     function render(strike){
      c.clearRect(0,0,144,144)
      anim=strike?{p:f,q:team[0],time:t-.5,len:1,d:8}:{p:team[0],q:null,hits:[[f,8]],time:t-.63,len:1,d:8}
      check(acting59(f,72,136,100)===(strike?2:3),'pose')
      c.clearRect(0,0,144,144)
      body16(f,72,136,100,-1,true)
      return buf.toDataURL()
     }
     check(render(true)!==render(false),'same pose '+pairs)
     pairs++
    }
    for(let id=0;id<84;id++)pair({kind:roster[id],x:72,hp:50})
    for(let id=100;id<114;id++)pair({kind:{id},x:72,hp:50})
    for(let i of [4,5])pair({i,x:72,hp:50})
    for(let key of Object.keys(side61)){mission=key;pair(foes[0]);pair(foes[1])}
   }finally{c=main;mission='';anim=null}
   shutter61('win');mode='win';display16();splice61()
   check(cut61?.win,'victory')
   reduce=true;splice61();check(!cut61,'reduce')
   mode='title'
   return {cells,pairs}
  }"""))
 assert not errors,errors
 b.close()
