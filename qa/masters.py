exec(open("qa/performance.py").read().split(' print(E(')[0]+"""
 print(E('''async()=>{music=false;quietNight();voices=true;let count=0
 for(let [bank,rows] of masters38){
 if(![...Object.values(roleAudio18),audio23.V,audio23.W,vex,reels17.VEX[0]].includes(bank))continue
 for(let [a,g] of rows){
  let end=rows[rows.findIndex(r=>r[0]===a)+1]?.[0]||levels17.get(bank).length/20
  clip7(bank,a,end)
  let start=performance.now()
  while(playing&&(playing.paused||playing.currentTime<a+.02)&&performance.now()-start<3500)await new Promise(r=>setTimeout(r,24))
  if(!playing||playing.paused||playing.currentTime<a||playing.currentTime>=end||mixGain32!==g)throw Error([a,end,g,playing?.currentTime])
  count++
 }}
 return count}'''))
 assert not errors,errors
 b.close()
""")
