async ()=>{
 let results=[],wait=ms=>new Promise(r=>setTimeout(r,ms))
 function ok(v,s){if(!v)throw Error(s+' '+mode+' '+shot17?.status);results.push(s)}
 async function ready(){
  for(let i=0;i<50;i++){
   if(shot17.status==='VOICE'&&playing&&!playing.paused&&playing.readyState>=2)return
   await wait(50)
  }
  throw Error('No playback '+speaker+' '+shot17.msg+' '+shot17.status)
 }
 let saved=JSON.stringify(localStorage)
 music=false;voices=true;fx=false
 title();open22();$('nav').children[6].click()
 ok(auto17,'automatic argument preview')
 auto17=false
 for(let i=0;i<11;i++){
  await ready()
  const n=i===8?'INSPECTOR':i%2?'BIT':'ATLAS',a=i===8?partsD[13][1]:i===9?partsD[12][1]:audio23[n[0]]
  ok(playing===a&&speaker===n&&shot17.index===i+1,'cast '+i)
  ok(playing.currentTime<playing.stopAt&&playing.stopAt===cueIndex18.get(key18(n,shot17.msg))[2],'stop '+i)
  if(i===0){
   openMix23();let at=a.currentTime;await wait(150)
   ok(a.paused&&Math.abs(a.currentTime-at)<.08,'pause in mixer')
   mix23.close();await wait(160);await ready();ok(a.currentTime>at,'resume in place')
   $('#voices').click();ok(!playing&&shot17.status==='MUTED','mute')
   $('#voices').click();await ready()
  }
  $('nav').children[0].click()
 }
 ok(mode==='chess22'&&!flags.bond22_4,'preview no reward')
 leave22()
 const prior=clip7
 let cue
 try{
  clip7=(...a)=>{cue=a}
  for(let [n,m,k,a,b] of rows23){
   speaker=n;shot17={msg:m};cue=null
   perform17()
   ok(cue?.[0]===audio23[k]&&cue[1]===a&&cue[2]===b&&b>a&&levels17.get(cue[0])?.length>(b-.1)*20,n+' / '+m)
  }
  speaker='SENNA';shot17={msg:'You put your rook in a taxi.'};cue=null;perform17();ok(!cue&&shot17.status==='TEXT','no wrong role')
  speaker='DISPATCH';shot17={msg:'Six letters. One address. Cab Seven, you may play the attachment.'};cue=null;perform17();ok(!cue,'unrelated dispatch cue excluded')
 }finally{clip7=prior;shot17=null;speaker=''}
 ok(!flags.bond22_4,'no campaign reward carried over')
 voices=music=fx=false
 return results
}
