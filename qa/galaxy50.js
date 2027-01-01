(fixtures)=>{
 const ok=(v,m)=>{if(!v)throw Error(m)}
 music=voices=fx=false;reduce=true
 let checks=0;const test=(v,m)=>{ok(v,m);checks++}
 for(let i=0;i<7;i++){
  const d=structuredClone(fixtures[i])
  if(i===6)Object.assign(d.flags,{signal29:true,echo29:7,mother29:1})
  restore14(d)
  test(chapter49()===i+1,'chapter '+i)
  test(valid50(flags),'legacy '+i)
  advance50()
  test(valid50(flags),'migration '+i)
  const before=galaxy50().clock,copy=JSON.parse(JSON.stringify(flags))
  advance50();test(galaxy50().clock===before,'save cannot advance')
  test(JSON.stringify(travellers50())===JSON.stringify(travellers50(copy)),'stable routes')
  test(incidents50().length===i+1,'region count')
  if(i<6){
   zone=stops49[i][0];X=stops49[i][1];Y=stops49[i][2];walk()
   for(let j=0;j<4;j++){
    const migrants=migrants50()
    for(const p of migrants){test(label(p)===p[5].name,'migrant label');test(pass(p[0],p[1]),'migrant tile')}
    refresh();field(0);tick50()
   }
   test(galaxy50().clock===before+4,'travel clock')
  }else{embark291();map29()}
  advance50()
  const e=incidents50()[0],cash=credits=500,stock=kit=5,ship=aboard291()
  openWorld49();test(bridge31.open,'world dialog')
  bridge31.close();resolveIncident50(0)
  const btn=$('nav').children[0];test(!btn.disabled,'transaction available');btn.click()
  test(incidents50()[0].done,'receipt')
  test(kit===stock+(e.kind?1:-1)&&credits===cash+(e.kind?-30:10),'exact economy')
  test(read14(0,'.auto')?.flags[e.key]===e.epoch+1,'persisted receipt')
  if(bridge31.open)bridge31.close()
  const previous=kit;resolveIncident50(0);test(kit===previous,'duplicate blocked')
  if(bridge31.open)bridge31.close()
  const s=pack30(snapshot14());restore14(parse30(s));test(incidents50()[0].done,'round trip')
 }
 for(let m=0;m<128;m++){
  const d=snapshot14();d.flags.fare49=Array.from({length:7},(_,i)=>1+(m>>i&1)).join('')
  test(!!parse30(pack30(d)),'fare combination '+m)
 }
 test(!valid50({clock50:-1,chapter50:1}),'bad epoch')
 test(!valid50({clock50:0,chapter50:1,birth50:'9'}),'bad arrival')
 return {checks,chapters:7,paths:128}
}