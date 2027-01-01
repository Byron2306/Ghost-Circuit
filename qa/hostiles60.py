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
   music=fx=voices=false
   const check=(v,m)=>{if(!v)throw Error(m)}
   check(slot60.size===76&&roster.length>=84,'roster')
   let buf=document.createElement('canvas'),g=buf.getContext('2d',{willReadFrequently:true})
   buf.width=buf.height=160
   let cells=0
   for(let sheet of [...plates60,...rulers60,hunters60]){
    for(let y=0;y<640;y+=160)for(let x=0;x<sheet.width;x+=160){
     g.clearRect(0,0,160,160)
     g.drawImage(sheet,x,y,160,160,0,0,160,160)
     const d=g.getImageData(0,0,160,160).data
     let n=0,b=0
     for(let j=3;j<d.length;j+=4)if(d[j]>120){n++;b=j/640|0}
     check(n>900&&n<24500&&b>153,'bad crop '+sheet.src+' '+x+' '+y+' '+n+' '+b)
     cells++
    }
   }
   check(cells===128,'cells')
   for(let quiet of [true,false]){
    reduce=quiet
    mode='title';hunt24=null;practiceH=false;runE=-1
    for(let i=0;i<=6;i++){
     if(i<6)enterE(i);else fight29()
     display16();arena16()
     check(duel54,'missing duel '+i+' '+quiet);let f=duel54.f
     check(ruler60(f)===i,'chapter '+i)
     for(let phase=1;phase<=3;phase++){
      duel54.phase=phase
      if(i===6&&phase===3)check(ruler60(f)===7,'ascension')
      for(let r of [.18,.48,.74]){
       anim={p:f,q:team[0],castE:i<6,d:10,time:t-r,len:1,name:'CAST'}
       if(i<6)drawE(anim);else fight()
       anim={p:team[0],q:f,d:10,time:t-r,len:1,name:'HIT'}
       fight()
      }
     }
     if(i<6)drawE(anim={p:f,endE:true,time:t-.5,len:1})
     anim=null
    }
    for(let i=0;i<84;i++){
     let f={kind:roster[i],x:105,y:190,hp:100}
     check(slot60.has(i)!==(monster59[i]!==undefined),'coverage '+i)
     for(let r of [.19,.5,.72]){
      anim={p:f,q:team[0],time:t-r,len:1,d:10}
      body16(f,105,190,79,-1,true)
     }
    }
    mode='title';hunt24=null;practiceH=false;runE=-1;huntsH();prepareH()
    for(let i=0;i<14;i++){
     entryH=i;mazeH={n:3};startH()
     check(enemy.kind.id===100+i,'hunt '+i)
     for(let k of ['huntCast','huntRise','huntEnd']){
      anim={p:enemy,q:team[0],name:'TEST',time:t-.47,len:1,d:12,[k]:true}
      fight();huntFX()
     }
     anim=null
    }
   }
   mode='title';hunt24=null
   return {cells,bosses:7,hunts:14}
  }"""))
 assert not errors,errors
 b.close()
