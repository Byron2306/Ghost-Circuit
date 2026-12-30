()=>{
window.requestAnimationFrame=()=>{};music=voices=fx=false;reduce=true
let seed=242,files={},battles=[],trail=[],steps=0,chapter=1,seen=new Set(),back=0
Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const save=n=>files[n]=JSON.parse(JSON.stringify(check14(snapshot14())))
function pick(i=0){let b=$('nav').children[i];if(!b||b.disabled)throw Error('locked '+i);b.click()}
function skip(){for(let i=0;i<80&&mode==='talk';i++)pick()}
function fight(){
 skip();let r={chapter,steps,back,zone,credits,xp,kit,t,pack:foes.map(u=>u.n),turns:{},damage:0,healed:0};battles.push(r)
 for(let i=0;i<16000;i++){
  skip();if(mode!=='battle')break
  t+=.05;tick(.05)
  if(active&&mode==='battle'){
   let a=active;r.turns[a.n]=(r.turns[a.n]||0)+1
   pick(a.mp&&(a.i!==1||team.some(x=>x.hp&&maxLife(x.i)-x.hp>=30))&&a.i!==3?1:0)
  }
 }
 r.duration=+(t-r.t).toFixed(2)
 for(let a of events20)for(let x of a.changes){let [name,hp]=x.split(' ');if(party.some(p=>p.n===name))hp>0?r.healed+=+hp:r.damage-=hp}
 if(mode==='dead'||mode==='battle')throw Error('battle '+mode)
 if(mode==='win')pick();skip()
}
function v(id){
 skip();let key=chapter===4?'o_'+id:chapter===5?'c'+aisle()+'_'+id:chapter===6?'m'+room15()+'_'+id:id
 trail.push([key,zone,mode,credits,xp,t])
 for(let retry=0;retry<25;retry++){
  if(mode!=='walk')throw Error('heading '+key)
  let p=visible().find(q=>q[3]===key);if(!p)throw Error('missing '+key+' '+visible().map(q=>q[3]))
  navigate(p[0],p[1],p)
  for(let i=0;i<1600&&mode==='walk'&&(path.length||focusTarget);i++){
   let cell=()=>[zone,Math.round(X),Math.round(Y)].join('/'),old=cell();live21(.04);move(.04);t+=.04
   if(cell()!==old){steps++;if(seen.has(cell()))back++;seen.add(cell())}
  }
  skip()
  if(mode==='battle'&&!mission){fight();continue}
  return
 }
 throw Error('route '+key)
}
const tram=i=>{hub11();pick(i);v('core'+i)}
try{
start();skip();save('I-no-recruits');v(1);v('senn');pick();skip();v('weapons');pick(members().length);skip();if(mode==='shop')pick($('nav').children.length-1);skip();save('I-budget')
v('exit');v('taxi');v(3);v('orra');v('exit');v(2);v('relay');pick();skip();v('exit');v('ark');pick();skip();v('atlas');v('jack');pick();fight();v('garden');v('kesh');v('root');pick();fight();v('back');v('bridge');v('helm');pick();fight();v('lounge');for(let id of ['tea','prayer9','star9','bloom9','brace9'])v(id)
v('out9');v('depart');v(5);v('record');save('I-port');v('boss');pick();fight();pick(2);skip();pick();skip()
chapter=2;save('II');v('radio9')
if(mode!=='bay26'||flags.savedG)throw Error('missing distress call')
const nextBay=n=>{while(n--)pick()}
nextBay(9)
for(let k of '0030332334112500116')pick(+k)
nextBay(6)
for(let k of '1203101')pick(+k)
nextBay(6);pick(0);pick(2)
skip()
if(!flags.briggs||flags.savedG||mode!=='walk')throw Error('Bay 13 crew transfer')
save('II-Briggs')
v('radio9');pick();fight();pick();skip();v('radio9');pick();skip();v('hatch10');v('relay10');if(mode==='choice'){pick();if(mode==='battle')fight()}skip();v('locker10');v('trace10');if(mode==='choice'){pick();fight()}v('lock10');v('cradle10');pick(2);pick();pick(1);pick(4);skip();pick();fight();pick(2);skip();pick();skip()
chapter=3;save('III');tram(4);tram(5);pick(1);skip();tram(3);tram(2);pick();fight();for(let j of [0,2,4]){hub11();pick(j);v('job'+j);hub11();pick(jobs11[j][3]);v('task'+j);if(mode==='choice'){pick();fight()}hub11();pick(j);v('job'+j)}tram(1);pick();fight();pick(2);skip();tram(0);pick();skip()
chapter=4;save('IV');v('west');v('petal1');v('toll');v('bell');pick();pick(1);pick();pick();fight();v('exit');v('north');v('baton');v('petal3');v('organ');pick();fight();v('exit');v('east');v('eggs');v('petal2');v('bone');pick();fight();v('exit');v('cradle');v('bed');v('exit');v('stump');save('IV-decision');v('heart');pick();fight();pick(2);skip();pick(2);skip();pick();skip()
chapter=5;save('V');v('wing1');v('wick1');v('cot');v('god');pick();fight();pick();skip();v('back');v('wing3');v('score');v('bell');for(let n of [1,3,0,2])pick(n);skip();v('wick3');v('god');pick();fight();pick();skip();v('back');v('wing2');v('sin');v('wick2');v('god');pick();fight();pick(1);skip();v('back');v('ward');v('birth');v('secret');v('saint');v('lower');v('back');v('throne');save('V-decision');v('vicar');pick();fight();pick(2);skip();pick(2);skip();pick();skip()
chapter=6;save('VI');v('d1');v('rain');shift15();v('dry');v('phone');v('trial');pick(1);skip();pick();fight();v('back');for(let j of [2,3]){v('d'+j);v('dry');shift15();v('rain');v('phone');v('trial');pick(j===2?0:2);skip();pick();fight();shift15();v('back')}
v('d5');v('tea');v('back');v('d4');v('call');v('last');pick();fight();save('VI-decision')
for(let j of [0,1,2]){if(j){restore14(files['VI-decision']);v('last')}pick(j);skip();pick();save('VI-'+flags.end15)}
for(let j=3;j<=7;j++){title();pick(j);pick(0);skip();if(mode!=='walk'){pick();skip()}save('shortcut-'+(j-1))}
return {files,battles,trail,steps,back}
}catch(e){return {error:String(e),trace:e.stack.slice(0,150),mode,zone,trail:trail.slice(-3),battles:battles.slice(-1),menu:$('b').innerText+' '+$('nav').innerText}}
}
