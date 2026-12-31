// Standard-mapped controller. Keyboard and pointer continue to work between polls.
let axis21=[0,0],held21=[],cursor21=0,old21=null
function poll21(pad){
 axis21=[0,0]
 if(!pad){held21=[];return}
 const down=pad.buttons.map(b=>b.pressed),edge=i=>down[i]&&!held21[i]
 const stick=v=>Math.abs(v)>.35?Math.sign(v):0
 const dx=(+!!down[15]-+!!down[14])||stick(pad.axes[0]),dy=(+!!down[13]-+!!down[12])||stick(pad.axes[1])
 const modal=forge24.open?forge24:document.querySelector('dialog[open]')
 let box=modal||$('nav'),opts=[...box.querySelectorAll('button')].filter(b=>!b.disabled&&!b.hidden&&b.getClientRects().length)
 if(old21!==opts[0]){cursor21=0;old21=opts[0]}
 let nav=dy||dx
 if(!modal&&on48()&&ark48.field){
  if(nav&&!held21[20])move48(dx?dx>0?1:3:dy>0?2:0)
  else if(edge(0))inspect48()
  else if(edge(1))map29()
  else if(edge(2))shift48()
  held21=down;held21[20]=!!nav;return
 }
 if(!modal&&mode==='echo47'){
  if(edge(1)){key47('escape');held21=down;return}
  if(!echo47.page){
   if(nav&&!held21[20])advance47(dx?dx>0?1:3:dy>0?2:0)
   else if(edge(0))key47('e')
   else if(edge(2))advance47(4)
   else if(edge(3))key47('z')
   held21=down;held21[20]=!!nav;return
  }
 }
 if(!modal&&mode==='vespers46'){
  if(edge(1)){key46('escape');held21=down;return}
  if(!rite46.page){
   if(nav&&!held21[20])key46(dx?dx>0?'d':'a':dy>0?'s':'w')
   else if(edge(0))rotate46(rite46.at)
   else if(edge(2))test46()
   held21=down;held21[20]=!!nav;return
  }
 }
 if(!modal&&mode==='burrow45'){
  if(edge(1)){key45('escape');held21=down;return}
  if(!dive45.page){
   if(nav&&!held21[20])step45(dx?dx>0?1:3:dy>0?2:0)
   else if(edge(0))touch45()
   else if(edge(2))step45(4)
   else if(edge(3))sense45()
   held21=down;held21[20]=!!nav;return
  }
 }
 if(!modal&&mode==='civic44'&&!room44.page){
  if(nav&&!held21[20])key44(dx?dx>0?'d':'a':dy>0?'s':'w')
  else if(edge(0))key44('e')
  else if(edge(1))walk()
  held21=down;held21[20]=!!nav;return
 }
 if(!modal&&mode==='coach43'){
  if(nav&&!held21[20])step43(dx?dx>0?1:3:dy>0?2:0)
  else if(edge(0))bell43()
  else if(edge(1))walk()
  held21=down;held21[20]=!!nav;return
 }
 if(!modal&&mode==='crown27'&&op27.page==='floor'&&nav&&!held21[20])step27(dx?dx>0?1:3:dy>0?2:0)
 else if(!modal&&mode==='hive25'&&hiveK25.page==='walk'&&nav&&!held21[20])stepK25(dx?dx>0?1:3:dy>0?2:0)
 else if(!modal&&mode==='siege25'&&siege25.page==='field'&&nav&&!held21[20])driveA25(dx?dx>0?1:3:dy>0?2:0)
 else if(!modal&&mode==='psy25'&&psy25.page==='walk'&&nav&&!held21[20])moveP25(dx?dx>0?1:3:dy>0?2:0)
 else if(!modal&&mode==='wire25'&&w25.page==='map'&&nav&&!held21[20])moveW25(dx||11*dy)
 else if(!modal&&mode==='lairH'&&nav&&!held21[20])stepH(mazeH.x+dx,mazeH.y+(dx?0:dy))
 else if(!modal&&(mode==='walk'||aboard291()))axis21=[dx,dy]
 else if(nav&&!held21[20]&&opts.length){cursor21=(cursor21+Math.sign(nav)+opts.length)%opts.length;opts[cursor21].focus()}
 let fire=edge(0),back=edge(1),log=edge(2),map=edge(3),left=edge(4),right=edge(5),stomp=edge(10)
 held21=down;held21[20]=!!nav
 if(!modal&&aboard291()){
  if(back)exit29()
  else if(fire)inspect291()
  else if(map)chart291()
  else if(left||right)switch291()
  return
 }
 if(!modal&&mode==='crown27'&&op27.page==='floor'){
  if(back)board27()
  else if(fire)step27(4)
  else if(log)$('nav').children[5].click()
  return
 }
 if(!modal&&edge(9)&&!tour21&&['walk','title'].includes(mode))return open22()
 if(!modal&&mode==='hive25'){
  if(back)return keyK25('escape')
  if(hiveK25.page==='walk'){
   if(fire)senseK25()
   else if(log)shedK25()
   else if(map)undoK25()
   return
  }
 }
 if(!modal&&mode==='siege25'){
  if(back)return keyA25('escape')
  if(siege25.page==='field'){
   if(fire)keyA25('r')
   else if(log)keyA25('h')
   else if(map)keyA25('u')
   else if(stomp)keyA25('k')
   else if(left)keyA25('l')
   else if(right)keyA25('j')
   return
  }
 }
 if(!modal&&mode==='psy25'){
  if(back)return keyP25('escape')
  if(psy25.page==='walk'){
   if(fire)holdP25()
   else if(log)undoP25()
   else if(map)hintP25()
   return
  }
 }
 if(!modal&&back&&mode==='wire25')return keyW25('escape')
 if(!modal&&mode==='wire25'&&w25.page==='map'&&fire)return document.querySelector("nav").children[4]?.click()
 if(!modal&&back&&mode==="introD")return endD(false)
 if(!modal&&back&&['lairH','briefH','hunts','lostH','wonH'].includes(mode))return mode==='hunts'?closeH():boardH()
 if(!modal&&back&&['deck22','chess22'].includes(mode))return mode==='deck22'&&room22===-1?leave22():deck22()
 if(modal===bridge31&&mode==='walk'&&!tour21&&(left||right))return paint31((page31+(right?1:pages31.length-1))%pages31.length)
 if(modal){
  if(back)modal.close()
  else if(fire)(opts.includes(document.activeElement)?document.activeElement:opts[cursor21])?.click()
 }else if(mode==='walk'){
  if(left&&!tour21)cycle25()
  else if(right&&!tour21)open25()
  else if(fire)interact()
  else if(log||tour21&&map)log21()
  else if(map)showMap()
  else if(back&&!tour21)crew()
 }else if(log&&mode==='title')tourStart21()
 else if(mode==='battle'&&active&&(left||right))cycle(left?-1:1)
 else if(fire)opts[cursor21]?.click()
 else if(back)opts.find(u=>/\b(back|cancel|goodbye|leave|return|title)\b/i.test(u.textContent))?.click()
}
function gamepad21(){
 let pad
 try{pad=Array.from(navigator.getGamepads?.()||[]).find(p=>p?.mapping==='standard')}catch{}
 if(pad||held21.length)poll21(pad)
}
