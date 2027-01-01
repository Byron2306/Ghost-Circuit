import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':840,'height':480})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(os.getenv('GAME_URL','http://127.0.0.1:8765/'))
 E=p.evaluate
 p.wait_for_selector('nav button',timeout=18000)
 for width,height in [(1440,720),(390,844)]:
  p.set_viewport_size({'width':width,'height':height})
  print(width,E("""()=>{
   music=voices=fx=false
   start();while(mode==='talk')shot17.advance()
   const check=(v,msg)=>{if(!v)throw Error(msg)}
   let g=document.createElement('canvas').getContext('2d',{willReadFrequently:true})
   g.canvas.width=g.canvas.height=160
   for(let sheet of cast59){
    check(sheet.naturalWidth===640,'sheet')
    for(let i=0;i<16;i++){
     g.clearRect(0,0,160,160)
     g.drawImage(sheet,i%4*160,(i>>2)*160,160,160,0,0,160,160)
     let pixels=g.getImageData(0,0,160,160).data,n=0,base=0
     for(let j=3;j<pixels.length;j+=4)if(pixels[j]>100){n++;base=(j/640)|0}
     check(n>1200&&base>=156,'frame '+sheet.src+' '+i+' '+n+' '+base)
    }
   }
   const saved=t
   mode='battle'
   for(let quiet of [false,true]){
    reduce=quiet
    for(let step=0;step<4;step++){
     for(let dir=0;dir<4;dir++)for(let i=0;i<8;i++)explorer59(i,80,120,42,dir,step,true)
     for(let id=0;id<12;id++)walker21({id,flip:1,step,moving:true},70,120)
    }
    for(let id=0;id<84;id++){
     let f={x:90,y:160,hp:80,kind:{id,trait:'shot'}}
     for(let k=0;k<4;k++){
      anim=k?{p:k===3?{}:f,q:k===3?f:{},d:4,time:t-(k===1?.2:.51),len:1}:null
      check(acting59(f,90,160,79)===(quiet?0:k),'action '+id)
      body16(f,90,160,79,-1,true)
     }
    }
    anim=null
    abyss29(130,180,144)
   }
   t=saved;mode='title'
   return {frames:cast59.length*16,enemyIDs:84}
  }"""))
 assert not errors,errors
 b.close()
