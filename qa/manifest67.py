import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-gpu','--disable-accelerated-2d-canvas','--js-flags=--max-old-space-size=280'])
 p=b.new_page(viewport={'width':840,'height':480})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(os.getenv('GAME_URL','http://127.0.0.1:8765/'))
 E=p.evaluate
 p.wait_for_selector('nav button',timeout=75000)
 for width,height in [(1250,760),(390,844)]:
  p.set_viewport_size({'width':width,'height':height})
  print(width,E("""()=>{
   music=voices=fx=false;reduce=true
   const ok=(x,m)=>{if(!x)throw Error(m)}
   start();while(mode==='talk')shot17.advance()
   function skip(){for(let i=0;mode==='talk'&&i<80;i++)shot17.advance()}
   function press(s){
    const b=[...$('nav').children].find(x=>x.textContent.endsWith(s))
    ok(b&&!b.disabled,'missing '+s+' '+$('nav').textContent);b.click();skip()
   }
   function manifest(){
    bridgeOpen31(9);ok(page31===9&&bridge31.open,'open manifest')
    const list=entries67()
    for(let g=0;g<8;g++){
     filter67=g;paint31(9)
     const body=bridge31.querySelector('.body31')
     ok(body.scrollWidth<=body.clientWidth+2,'layout '+g)
     if(!flags.chapter2)ok(!/NÝR|BRIGGS|ATLAS|SENNA|KESH|ORRA|MOTHER|Peregrine|Glass Meridian|Orchard|Pier Nine|Redactor|Auction|Took a cab/i.test(body.textContent),'spoiler '+body.textContent)
    }
    bridge31.close()
    return list
   }
   const initial=manifest()
   ok(initial.filter(r=>r.group===1).reduce((s,r)=>s+r.max,0)===8,'crew count')
   ok(initial.filter(r=>r.group===5).reduce((s,r)=>s+r.max,0)===14,'hunts')
   Object.assign(flags,{senn:true,orra:true,chapter2:true,atlas:true,kesh:true,nyr:true})
   open22()
   function tile(j){
    const {w,h,cols}=grid67(),b=cv.getBoundingClientRect()
    cv.dispatchEvent(new PointerEvent('pointerdown',{clientX:b.left+(8+w*(j%cols+.5))*b.width/480,clientY:b.top+(30+h*(Math.floor(j/cols)+.5))*b.height/270,bubbles:true}))
   }
   drawDeck22();tile(6);ok(room22===7,'no briggs');deck22()
   Object.assign(flags,{briggs:true,bayStage:3,writ26:1})
   for(let i=0;i<8;i++){
    deck22();drawDeck22();tile(i)
    ok(room22===i,'portrait '+i)
    const a=arcs22[i]
    press(a[2]);press(a[5][(a[6]+1)%3]);ok(flags['arc22_'+i]===1,'wrong answer')
    press(a[5][a[6]]);press(a[10][i%2]);press('Afterward');press('Deck')
    ok(done22(i)&&flags['after67_'+i],'quest '+i)
   }
   for(const [j,k] of known67().entries()){
    bonds22();drawDeck22();tile(j)
    ok($('b').textContent.includes(pair22[k][0]),'pair '+k)
    press('Watch')
    if(k===4)for(const s of ['Inspect A2','Back','Read meter','Challenge','Took a cab'])press(s)
    ok(bonus22(k),'bonus '+k)
    press('Disable');ok(!bonus22(k),'off');press('Enable')
   }
   leave22()
   restore14(read14(0,'.auto'))
   const full=manifest()
   ok(full.filter(r=>[1,2,3].includes(r.group)).every(r=>r.n===r.max),'reload')
   ok(known67().length===13&&bonus22(14),'bond count')
   title();return [known67().length,full.length]
  }"""))
 assert not errors,errors
 b.close()
