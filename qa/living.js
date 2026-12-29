()=>{
 window.requestAnimationFrame=()=>{};music=voices=fx=false
 let before=JSON.stringify(localStorage),checks=[],routes=[],walked=0
 function ok(v,s){if(!v)throw Error(s+' '+zone+' '+here()+' '+mode+' '+$('b').innerText);checks.push(s)}
 function press(i=0){let b=$('nav').children[i];if(!b||b.disabled)throw Error('button '+i);b.click()}
 function skip(){for(let i=0;i<15&&mode==='talk';i++)press()}
 function advance(){
  for(let j=0;j<1000&&mode==='walk'&&(path.length||focusTarget);j++){
   live21(.04);move(.04);t+=.04;walked++
  }
 }
 function get(i,battle=false){
  let r=mail21[i],q=drop21(i)
  log21();$('#routes21 button').click();advance()
  ok(mode==='post21'&&flags['clue21_'+i],'clue '+i)
  press();navigate(...q);advance();ok(dist(q,here())<.2,'drop '+i)
  interact();ok(mode==='post21','open seal '+i)
  press(battle?1:0)
  if(battle){
   ok(mode==='battle'&&mission==='mail21_'+i,'optional fight '+i)
   for(let j=0;j<3000&&mode==='battle';j++){t+=.05;tick(.05);if(active)use(0)}
   ok(mode==='win','battle won '+i);press()
  }
  skip();ok(mode==='walk'&&read21(i),'claimed '+i)
  let prev=[credits,kit,xp].join();collect21(i);ok(prev===[credits,kit,xp].join(),'one payout '+i)
 }
 title();tourStart21()
 for(let z of [1,13,14,15,16,17,18,19,20,21]){
  zone=z;X=36;Y=z===1?50:33;walk()
  let exits=visible()
  for(let a of actors21)for(let n=0;n<=a.n;n++){
   let p=[a.x0+n*a.dx,a.y0+n*a.dy]
   if(!pass(...p)||points[z].some(u=>dist(p,u)<2.9))throw Error('lane '+z+' '+p)
  }
  ok(actors21.length>5,'residents '+z)
  for(let u of exits){
   X=36;Y=z===1?50:33;path=[];focusTarget=null
   navigate(u[0],u[1]);advance()
   ok(dist(here(),u)<.2,'route '+z+' '+u[3])
  }
  routes.push({z,residents:actors21.length,exits:exits.length})
 }
 visit21(0)
 for(let j=0;j<3;j++){
  clock21=j*30
  for(let n=0;n<200;n++)live21(.04)
  let a=actors21[0];ok(Math.abs(a.x-[33,35,38][j])<.01,'shift '+j)
  tap21(a.x,a.y);advance();ok(mode==='post21'&&$('b').textContent.startsWith('Toma'),'talk '+j);press();X=36;Y=48
 }
 for(let i=0;i<6;i++){visit21(i);get(i,!!mail21[i][10])}
 ok(total21()===6&&JSON.stringify(localStorage)===before,'all tour letters and no writes')
 quit21()
 let fake=(...idx)=>({axes:[0,0],buttons:Array.from({length:16},(_,j)=>({pressed:idx.includes(j)}))})
 poll21(fake(2));poll21(fake());ok(tour21,'pad tour')
 let xx=X;poll21(fake(15));move(.05);poll21(fake());ok(X>xx,'pad right')
 poll21(fake(2));poll21(fake());ok(notes21.open,'pad log');poll21(fake(1));poll21(null);ok(!notes21.open,'pad close');quit21()
 start();walk();Object.assign(flags,{senn:true,orra:true,atlas:true,kesh:true,enter15:true,end13:'watch',verdict:'silence',copper15:true})
 for(let i=0;i<6;i++){
  zone=mail21[i][0];[X,Y]=box21(i);X+=2;Y++;walk()
  get(i)
  let data=read14(0,'.auto');ok(data?.flags['letter21_'+i]===true,'autosave '+i)
  restore14(data);ok(total21()===i+1,'reload '+i)
 }
 title()
 return {checks,routes,walked}
}
