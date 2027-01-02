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
   music=voices=fx=false
   function check(ok,label){if(!ok)throw Error(label)}
   let observed=new Set(),samples=0
   const draw=cel62,seen=new Set()
   cel62=function(i,a,k,...args){seen.add(i);observed.add([i,a,k].join('/'));draw(i,a,k,...args)}
   try{
    let buf=document.createElement('canvas');buf.width=buf.height=160
    let g=buf.getContext('2d',{willReadFrequently:true})
    let unique=new Set();for(let img of crew62){
     check(img.width===640&&img.height===640,'sheet')
     for(let j=0;j<16;j++){
      g.clearRect(0,0,160,160);g.drawImage(img,j%4*160,(j>>2)*160,160,160,0,0,160,160)
      let d=g.getImageData(0,0,160,160).data,n=0,last=0
      for(let k=3;k<d.length;k+=4)if(d[k]>128){n++;last=k>>2}
      check(n>900&&n<24500&&last>155*160,'crop '+img.src+' '+j+' '+n)
      unique.add(buf.toDataURL())
     }
    }
    check(unique.size===96,"duplicate pose")
    for(let quiet of [false,true]){
     for(let k=0;k<23;k++){
      mode='title';reduce=quiet;demoD=demoC=-1
      if(k<8)playC(k);else playD(k-8)
      display16();arena16()
      let a=anim
      check(a?.sig&&(!a.link?k===a.p.i:a.link.k===k-8),'demo '+k)
      seen.clear()
      for(let r of [.07,.26,.36,.42,.495,.53,.6,.81,.97]){
       a.time=t-r*a.len;drawSigC(a);crescendo62(a);samples++
      }
      check(quiet?!seen.size:(a.link?.ids||[k]).every(i=>seen.has(i)),'cast '+k+' '+quiet)
      if(k>=8||quiet)continue
      let u=a.p
      for(let name of ['STRIKE','SPELL','HIT']){
       const hit=name==='HIT'
       for(let r of (hit?[.47,.54,.66,.8]:[.12,.28,.48,.72])){
        anim={p:hit?enemy:u,q:hit?u:enemy,d:10,name,len:1,time:t-r}
        arena16();fight()
       }
      }
     }
    }
    check(observed.size===96,'frames '+observed.size)
    return {samples,cells:observed.size}
   }finally{cel62=draw;anim=null;mode='title'}
  }"""))
 assert not errors,errors
 b.close()
