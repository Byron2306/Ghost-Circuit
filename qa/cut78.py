"""Render indexed scene families in an isolated browser. Optional contact sheets via FRAMES."""
import os,base64,json
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'),args=['--disable-gpu','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':int(os.getenv('WIDTH','2560')),'height':1080})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(os.getenv('GAME_URL','http://127.0.0.1:8765/'))
 p.wait_for_function("mode==='title'")
 p.keyboard.press('f')
 p.wait_for_function("!!document.fullscreenElement")
 dest=os.getenv('FRAMES')
 if dest:Path(dest).mkdir(exist_ok=True,parents=True)
 def capture(row):
  k,v=row
  if dest:(Path(dest)/(k+'.jpg')).write_bytes(base64.b64decode(v.split(',')[1]))
 p.expose_function('capture78',capture)
 print(p.evaluate("""async keep=>{
 const stats={},bad=[],lost=[],thumb=document.createElement('canvas')
 thumb.width=260;thumb.height=90
 const g=thumb.getContext('2d',{willReadFrequently:true})
 const ok=(v,m)=>{if(!v)throw Error(m)}
 const press=i=>$('nav').children[i].click()
 const cast=()=>{reset();party=makeParty14();Object.assign(flags,{senn:true,orra:true,kesh:true,atlas:true,briggs:true,nyr:true,rescued:true,home29:1,dawn48:1});music=voices=fx=false}
 cast();quietNight();stopScore70();reduce=true
 const capture=(group,fn,save=true)=>{
  resize16();display16()
  c.save();c.setTransform(1,0,0,1,margin16,0)
  const f=framed78()
  if(f){wings78();c.save();c.beginPath();c.rect(0,0,480,270);c.clip()}
  fn();if(f)c.restore();c.restore()
  const k=group+'-'+String(stats[group]||0).padStart(3,'0')
  stats[group]=(stats[group]||0)+1
  g.drawImage(cv,0,0,260,90)
  let pix=g.getImageData(0,0,260,90).data
  for(let x of [0,259]){
   let whites=0,clear=0
   for(let i=x*4;i<pix.length;i+=1040){
    if(pix[i+3]<248)clear++
    if(Math.min(pix[i],pix[i+1],pix[i+2])>244)whites++
   }
   if(clear>4||whites>72)bad.push([k,x,whites,clear])
  }
  if(cv.width<480||Math.abs(cv.getBoundingClientRect().width-stage16.clientWidth)>2)bad.push([k,cv.width])
  if(keep&&save)capture78([k,thumb.toDataURL('image/jpeg',.79)])
 }
 const talkset=(label,lines)=>{
  if(!lines.length)return
  talk(lines,()=>{})
  for(let j=0;j<lines.length;j++){
   const n=speaker,m=shot17.msg
   if(id17(n)>=0&&!cueIndex18.has(key18(n,m))&&!match32(n,m)&&!repliesD.has(n+'|'+m))lost.push([n,m])
   capture(label,scene)
   if(j+1<lines.length)shot17.advance()
  }
 }
 const keys=new Set([...cueIndex18.keys(),...relay39.keys(),...repliesD.keys()])
 for(const k of keys){
  talk([k],()=>{})
  capture('indexed',scene,false)
 }
 ok(keys.size>=1161,'Missing indexed lines')
 for(const actor of Object.values(arkCast78)){
  const rows=[...cueIndex18].filter(([key])=>key.startsWith(actor+'|'))
  ok(rows.length&&rows.every(([,cue])=>castBanks78.has(cue[0])),actor+' has a legacy cue')
 }
 mode='opening';ui('PROLOGUE','',['Skip',()=>{}]);resize16()
 for(let i=0;i<cuts19.length-1;i++)for(let frac of [.16,.5,.84])capture('prologue',()=>paint19(cuts19[i]+(cuts19[i+1]-cuts19[i])*frac))
 for(let i=0;i<4;i++){enter33(i);capture('interior',()=>field(0))}
 for(let i=0;i<clues33.length;i++){outlook33(i);capture('vista',vista33)}
 annex33=0;zone=8
 for(let i=0;i<dossiers24.length;i++){
  entryH=i;enterH(i);capture('lair',drawLairH)
  const bounds=cv.getBoundingClientRect()
  travelH({clientX:bounds.left+(margin16+12+24*2.5)*bounds.width/cv.width,clientY:bounds.top+(3+24*8.5)*bounds.height/270})
  ok(mazeH.path.at(-1)?.join(',')==='2,8','Seal coordinates '+i)
  introD(true)
  for(let j=0;j<duetsD[i].length;j++){
   takeD(j,true);ok(shotD.cue,duetsD[i][j]);capture('hunt',drawIntroD)
  }
 }
 shotD=null;zone=11;aboard22=preview22=true
 for(let [label,room,lines] of reels32){room22=room;talkset('reel',lines)}
 for(let [i,a] of arcs22.entries()){
  cabin22(i);capture('cabin',drawDeck22)
  talkset('arc',[...a[3],a[8],...a[11]])
 }
 for(let i of order22)talkset('bond',pair22[i][2])
 chess22();capture('chess',board22)
 aboard22=preview22=false;room22=-1
 mode='title';open27()
 for(let i=0;i<auctionT.length;i++){sceneT(i);capture('auction',drawT)}
 for(let i=0;i<sites27.length;i++){file27(i);capture('crown',draw27)}
 mode='title';enter26()
 for(let lines of [story26,warrant26,confession26,quarters26])for(let i=0;i<lines.length;i++){scene26(lines,()=>{},i);capture('bay',draw26)}
 mode='title';openA25()
 for(let i=0;i<opsA25.length;i++){
  for(let after of [false,true]){
   storyA25(i,after)
   for(let n=0;n<siege25.lines.length;n++){siege25.n=n;lineA25();capture('siege',drawA25)}
  }
  deployA25();capture('operation',drawA25)
 }
 mode='title';open25()
 for(let i=0;i<files25.length;i++){
  lab25.clue=i;lab25.sample=0;case25()
  for(let j=0;j<files25[i].sites.length;j++){site25(j);capture('site',drawField25)}
 }
 for(let [open,list,step,draw,name] of [[openW25,sectorsW25,runW25,drawW25,'wire'],[openP25,dreamsP25,beginP25,drawP25,'dream'],[openK25,chambersK25,enterK25,drawK25,'hive'],[openG25,callsG25,briefG25,drawG25,'medic'],[openF25,litanyF25,i=>{naveF25();press(i)},drawF25,'relic']]){
  mode='title';open()
  for(let i=0;i<list.length;i++){step(i);capture(name,draw)}
 }
 for(let [i,a] of areas43.entries()){zone=a[0];visit43(i);capture('derelict',archiveArt43)}
 for(let [z,count,open,draw,name] of [[13,9,enter44,draw44,'civic'],[22,6,down45,draw45,'grove'],[28,7,go46,draw46,'chapel'],[35,6,room47,draw47,'platform']]){
  for(let i=0;i<count;i++){zone=z+i;open();capture(name,draw)}
 }
 zone=11;cast()
 for(let i=0;i<4;i++){enter48(i);capture('ark',draw29)}
 for(let [msg,[a,b,r]] of Object.entries(lines291)){
  room29('story',3,arkCast78[r]||'PEREGRINE',msg,['Next',()=>{}]);capture('memory',draw29)
 }
 mode='ark29';page29='request';used29=false;reduce=false
 invoke29(party[0],false)
 let orig=t
 for(let u of [...cut29.at,...[2,5,8,10,11.6].map(s=>cut29.at.at(-1)+s)]){t=orig+u+.01;capture('summon',cinema29)}
 t=orig;cut29=null;reduce=true
 for(let alt of [false,true])for(let i=0;i<8;i++)for(let choice=0;choice<3;choice++){
  flags['arc22_'+i]=choice?3:0;flags['kept22_'+i]=Number(choice===2)
  ride68(i,alt)
  for(let j=0;j<22;j++){
   capture('cab',draw68,j===4||!i&&!choice)
   if(!$('nav').children[0].textContent.includes('Next'))break
   press(0)
  }
 }
 for(let alt of [false,true])for(let k=0;k<3;k++){
  last68(0,alt,!alt,k)
  for(let j=0;j<8;j++){
   capture('ending',draw68)
   if(!$('nav').children[0].textContent.includes('Next'))break
   press(0)
  }
 }
 for(let i=0;i<members().length+3;i++){credits68(i);capture('credits',draw68)}
 mode='title';film68=null
 for(let i=0;i<8;i++){playC(i);capture('signature',()=>{arena16();bannerC(anim,.18)});end20()}
 for(let i=0;i<linksD.length;i++){playD(i);capture('duet',()=>{arena16();bannerD(linksD[i],.18)});end20()}
 console.log(JSON.stringify([stats,bad.slice(0,8),lost.slice(0,8)]))
 ok(!bad.length&&!lost.length,JSON.stringify([bad.length,bad.slice(0,3),bad.slice(-3),lost.slice(0,5)]))
 return [stats,lost]
 }""",bool(dest)),flush=True)
 p.wait_for_timeout(300)
 assert not errors,errors
 b.close()
