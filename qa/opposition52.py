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
 E("()=>{music=voices=fx=false;reduce=true;bridgeOpen31()}")
 p.get_by_text('Bastion • fresh',exact=True).click()
 print(E("""()=>{
 const ok=(b,n)=>{if(!b)throw Error(n+' '+JSON.stringify([mode,mission,anim?.name]))}
 const saves=JSON.stringify(localStorage)
 const cast=(i,k,f)=>{anim=null;choose(f);active=team.find(u=>u.i===i);active.mp=3;use(k);return anim}
 const turn=f=>{anim=active=null;for(let p of [...team,...foes])p.g=0;f.g=100;tick(0);return anim}
 ok(squad52.shape==='Bastion'&&team[0].i===5,'title drill')
 const l=squad52.lead,w=squad52.wing
 ok(screen52(w),'cover')
 const a=cast(5,1,w),b=cast(5,1,w),c=cast(5,1,w)
 ok(a.hits[1][1]===b.hits[1][1]&&c.scatter52.length===2&&c.hits.find(h=>h[0]===w)[1]<a.hits[1][1],'scatter')
 ok(events20.length===3,'once')
 cast(5,0,l);ok(!stance52(w),'change')
 drillStart52(2)
 let f=squad52.lead
 const parry=cast(4,1,f).d
 cast(0,1,f)
 ok(cast(4,1,f).d>parry,'mark beats parry')
 for(let i=0;i<3;i++){
  drillStart52(i)
  const s=squad52
  const hit=turn(s.lead),o=order52()
  ok(o&&o.q===hit.q&&hold52(o.b),'link')
  ok(!turn(o.b),'window')
  cast(1,0,o.a)
  ok(!hold52(o.b)&&forecast20(o.b).combo,'forecast')
  const chain=turn(o.b)
  ok(chain.name===o.move&&chain.q===o.q&&chain.partner52===o.a&&!order52(),'resolve')
  show20();fight()
  for(let side of ['a','b']){
   drillStart52(i);turn(squad52.lead);let old=order52()
   cast(0,1,old[side]);ok(!order52()&&events20.at(-1).action.includes('LINK BROKEN'),'interrupt')
  }
 }
 const trials=[]
 for(let i=0;i<3;i++)for(let style of [0,1]){
  drillStart52(i)
  let commands=0
  for(let n=0;n<6000&&mode==='battle';n++){
   if(anim)anim.time=t-5
   tick(.1)
   if(active&&team.includes(active)){
    const p=active
    if(style&&p.i===0&&order52())choose(order52().b)
    else if(style&&p.i===4)choose(alive().find(f=>!stance52(f))||alive()[0])
    let skill=p.i>=4||style&&(p.i===0||team.some(u=>u.hp&&u.hp<80))
    if(style&&p.i===5&&squad52.read[0]>=2)skill=false
    use(p.mp&&skill?1:0);commands++
   }
  }
  ok(mode==='dead','turn loop')
  trials.push([i,style,commands,team.reduce((v,u)=>v+u.hp,0),events20.filter(e=>/SHIELD RAM|CROSSFIRE|JAM LINK/.test(e.action)).length])
  ok(!alive().length,'lost')
 }
 for(let i=0;i<3;i++)ok(trials[i*2+1][3]>=trials[i*2][3],'mixed tactics')
 drillStart52(0)
 const out=squad52.lead
 out.hp=1;cast(4,1,out)
 ok(squad52.shape==='Pincer'&&squad52.lead!==out,'regroup')
 const next=squad52.lead
 next.hp=1;cast(4,1,next)
 ok(squad52.shape==='Duel'&&!order52(),'last enemy')
 drillStart52(0)
 for(const f of foes.filter(f=>f!==squad52.lead)){f.hp=1;cast(4,1,f)}
 ok(squad52.shape==='Duel'&&!squad52.wing,'leader alone')
 end20();ok(saves===JSON.stringify(localStorage),'drill isolation')
 reset();party=makeParty14();route='';zone=0;X=27;Y=20;xp=600;flags={atlas:true,kesh:true,order:[0,1,4,5]}
 const start=()=>{pending=[4,5,0].map(i=>({...roster[i],hp:640}));wild=pending[0];battle(5)}
 start();cast(5,1,enemy);cast(5,1,enemy);cast(4,1,enemy);finish52()
 ok(flags.patrol52_0==='21','memory')
 checkpoint14(true);restore14(read14(0,'.auto'));start()
 ok(squad52.read.join('')==='21'&&stance52(squad52.wing)==='Scatter','restore')
 finish52();ok(flags.patrol52_0==='10','fade')
 start();cast(4,1,enemy);leaveFight();ok(flags.patrol52_0==='10','retreat')
 ok(!valid52({patrol52_2:'99'})&&!valid52({patrol52_6:'10'}),'bad flags')
 conflict('audit',[4,5,0]);ok(!squad52,'boss isolation')
 return trials
 }"""))
 assert not errors,errors
 b.close()
