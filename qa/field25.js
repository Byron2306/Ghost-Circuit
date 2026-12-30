()=>{
 const checks=[],ok=(v,msg)=>{if(!v)throw Error(msg+' '+zone+' '+here()+' '+mode+' '+$('b').innerText);checks.push(msg)}
 const click=n=>{let b=$('nav').children[n];ok(b&&!b.disabled,'enabled '+n);b.click()}
 const before=JSON.stringify(localStorage)
 title();open25();click(6);click(1)
 for(let v of [50,25,12.5]){click(4);ok(lab25.load===v,'load '+v)}
 ok($('nav').children[4].disabled,'lockout');click(5);ok(lab25.load===100,'rebuild');click(7)
 click(0);click(1);ok(lab25.mask===1,'overload blocked');click(6)
 click(1);click(0);click(5);ok(lab25.mask===7&&lab25.load===12.5,'rescue')
 click(7);click(4)
 for(let i=0;i<6;i++){
  click(i)
  for(let j=0;j<3;j++){
   click(j);click(1);drawField25();click(0)
  }
  click(3);drawField25()
  for(let n of files25[i].order)click((n-lab25.offset+4)%4)
  click(5);click(0);click(2)
 }
 ok(before===JSON.stringify(localStorage),'practice isolation')
 start();walk();cycle25();cycle25();ok(lead25()===0,'recruit lock')
 const old=structuredClone(snapshot14())
 for(let branch of ['names','silence']){
  restore14(old);Object.assign(flags,{verdict:branch,enter15:true,end13:'chair',order:[0,1]})
  for(let i=0;i<6;i++){
   if(i===5)flags.senn=true
   const f=files25[i];zone=f.z;X=i?36:27;Y=[20,45,33,40,40,40][i];ward=1e5;walk()
   if(branch==='names')Object.assign(flags,{orra:true,atlas:true,kesh:true,senn:true})
   const teamBefore=squad().map(p=>p.i).join()
   for(let p of members()){changeLead25(p.i);ok(lead25()===p.i&&squad().map(p=>p.i).join()===teamBefore,'switch '+i+'/'+p.i);field(0)}
   for(let j=0;j<3;j++){
    let [a,b]=f.sites[j]
    ok(pass(a,b),'pass '+i+'/'+j)
    open25();case25();site25(j);click(2)
    for(let k=0;k<1600&&path.length;k++)move(.045)
    ok(near25()===j,'reach '+i+'/'+j)
    interact();ok(mode==='field25'&&lab25.page==='site','scan '+i+'/'+j)
    click(branch==='names'?1:0);click(2)
    restore14(read14(0,'.auto'));ok(study25()>>j&1,'save evidence')
   }
   open25();case25();click(3)
   const cash=credits,bags=kit
   for(let n of [...f.order].reverse())click((n-lab25.offset+4)%4)
   click(5);ok(!closed25(i)&&!lab25.seq.length,'deny wrong order')
   for(let n of f.order)click((n-lab25.offset+4)%4)
   click(5);click(branch==='names'?0:1)
   ok(closed25(i)&&credits===cash+(branch==='names'?160:0)&&kit===bags+(branch==='names'?0:2),'payment '+i)
   click(0);click(3);ok(lab25.choice===closed25(i),'report');click(2)
   restore14(read14(0,'.auto'));ok(closed25(i),'persist '+i)
  }
 }
 for(let i=0;i<6;i++){
  restore14(old);Object.assign(flags,{orra:true,atlas:true,kesh:true,senn:true});changeLead25(i)
  open25();click(6);ok(flags.tap25_0===i+1,'use '+i)
  const previous=kit;support25();ok(kit===previous,'spent')
  if(i===1)ok(kit===old.kit+1,'medkit')
  else if(i===4)ok(ward===85,'scent')
  else if(i===3){distance=0;danger(1);ok(!flags.ready25&&mode==='walk','divert')}
  else{wild=roster[0];battle(5);ok(!flags.ready25&&(i===0?foes[0].mark:i===2?pulse>0:team.every(p=>p.shieldD>=24)),'prep '+i);leaveFight()}
 }
 restore14(old);ok(lead25()===0&&!study25(),'old save')
 localStorage.clear();reset();title()
 return checks
}
