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
   music=voices=fx=false;reduce=false
   start();while(mode==='talk')shot17.advance()
   Object.assign(flags,{orra:true,kesh:true,senn:true,atlas:true,briggs:true,nyr:true,chapter2:true})
   let walls=0,variants=new Set()
   function paint(){
    display16();field(0)
    if(mode==='shop')variants.add(store58)
   }
   for(let k=0;k<=40;k++){
    dock(k,k===11?10:36,k===11?8:28)
    paint()
    if(large()&&k!==11){
     const plan=plan58()
     for(let [x,y,w,h] of plan.blocks){
      for(let a=x+12;a<x+w;a+=24)for(let b=y+12;b<y+h;b+=24)
       if(pass(a/24,b/24))throw Error('facade on path '+k)
      walls++
     }
    }
    if(pier15()){flags.copper15=true;paint();flags.copper15=false}
    if(metro()){buy11(district());paint();walk()}
    if(k===12){flags.verdict='names';paint();flags.open10=true;paint()}
   }
   for(let i=0;i<4;i++){enter33(i);paint();leave33()}
   for(let i=0;i<8;i++){shop(0,i);paint();shop(1,i);paint()}
   shop(2);paint();academy();paint()
   if(variants.size!==8)throw Error('shops')
   for(let i=0;i<7;i++){embark291(i);drawShip291();flags.mother29=1;drawShip291();delete flags.mother29}
   return {walls,shops:variants.size}
  }"""))
 assert not errors,errors
 b.close()
