exec(open('qa/performance.py').read().split(' print(E(')[0]+"""
 print(E('''async()=>{
 music=false;quietNight();voices=true;opts23.reader=false
 for(const k of channels40){
  const [bank,a,b]=cueIndex18.get(k)
  talk([k],walk)
  const st=performance.now()
  while(playing===bank&&(bank.paused||bank.currentTime<a+.02)&&performance.now()-st<3500)await new Promise(r=>setTimeout(r,24))
  if(playing!==bank||bank.paused||bank.currentTime<a||bank.currentTime>b||shot17.reader39)throw Error(k)
 }
 return channels40.size}'''))
 assert not errors,errors
 b.close()
""")
